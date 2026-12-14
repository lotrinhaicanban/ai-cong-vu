"""Read-only inventory. Only pinned synthetic files are accepted."""
from pathlib import Path
import json,hashlib,re,zipfile
from docx import Document
from docx.oxml.ns import qn
from lxml import etree as ET

ROOT=Path(__file__).resolve().parent
F=ROOT/'fixtures'
O=ROOT/'samples'
RULES={r['id']:r for r in json.loads((ROOT/'registry.json').read_text('utf8'))}
OK,BAD,ASK,UNK,NA='ĐẠT','KHÔNG ĐẠT','CẦN XÁC NHẬN','CHƯA KIỂM CHỨNG','KHÔNG ÁP DỤNG'
def sha(p):
    return hashlib.sha256(p.read_bytes()).hexdigest()

def save(p,data):
    p.write_bytes((json.dumps(data,ensure_ascii=False,indent=2)+'\n').encode())

def guard(path,permission):
    if permission is not True:
        raise PermissionError()
    key=path.resolve().relative_to(ROOT.parent.resolve()).as_posix()
    if sha(path)!=json.loads((ROOT/'pins.json').read_text())[key]:
        raise ValueError('hash mismatch')

def issue(path,kind,rule,loc,value,status,method=None):
    r=RULES[rule]
    return dict(rule=rule,type=kind,source=path.name,sha=sha(path),location=loc,observed=str(value),
                required=r['requirement'],basis=r['basis'],method=method or r['method'],status=status,
                fix=r['fix'],evidence=f'{path.name} · {loc} · {value}',review='Xác nhận phiên bản, phạm vi và cách sửa')

def cascade(p,run=None):
    props=[]
    for obj,tag in ([(run,'rPr'),(p,'rPr')] if run is not None else [(p,'pPr')]):
        el=obj._element.find(qn('w:'+tag))
        if obj is run or run is None:
            props.append(('trực tiếp',el))
        style=obj.style
        seen=set()
        while style is not None and style.style_id not in seen:
            seen.add(style.style_id)
            props.append(('style '+style.style_id,style.element.find(qn('w:'+tag))))
            style=style.base_style
    tag='pPr' if run is None else 'rPr'
    props.append(('mặc định',p.part.styles.element.find('.//'+qn('w:'+tag+'Default')+'/'+qn('w:'+tag))))
    def resolve(name,attr='val',flag=False):
        for origin,el in props:
            if el is None:
                continue
            node=el.find(qn('w:'+name))
            if node is None:
                continue
            if name=='rFonts' and node.get(qn('w:asciiTheme')):
                return [None,'theme chưa giải']
            val=node.get(qn('w:'+attr))
            if flag:
                return [val not in ('0','false','off'),origin]
            if val is not None:
                return [val,origin]
        return [None,UNK]
    if run is not None:
        return dict(font=resolve('rFonts','ascii'),hAnsi=resolve('rFonts','hAnsi'),size=resolve('sz'),
                    italic=resolve('i',flag=True),bold=resolve('b',flag=True))
    return dict(align=resolve('jc'),indent=resolve('ind','firstLine'),line=resolve('spacing','line'),
                mode=resolve('spacing','lineRule'),before=resolve('spacing','before'),after=resolve('spacing','after'),
                keep=resolve('keepNext',flag=True),together=resolve('keepLines',flag=True),pageBreak=resolve('pageBreakBefore',flag=True))

def mm(n):
    return round(n.mm,2) if n is not None else None

def inspect(path,permission=False):
    guard(path,permission)
    with zipfile.ZipFile(path) as z:
        if any('vbaproject' in f.lower() for f in z.namelist()):
            raise ValueError('macro')
        parts={}
        for f in z.namelist():
            if re.fullmatch('word/(header|footer)[0-9]+.xml',f):
                xml=ET.fromstring(z.read(f),ET.XMLParser(resolve_entities=False,no_network=True))
                parts[f]=dict(text=''.join(xml.itertext()),page=bool(re.search(r'\bPAGE\b',z.read(f).decode())))
    doc=Document(path)
    sections=[]
    for s in doc.sections:
        sections.append(dict(width=mm(s.page_width),height=mm(s.page_height),orientation=str(s.orientation),
                             margins=[mm(n) for n in [s.top_margin,s.bottom_margin,s.left_margin,s.right_margin]],
                             first=s.different_first_page_header_footer,refs=[dict(e.attrib) for e in s._sectPr if 'Reference' in e.tag]))
    paras=[dict(text=p.text,props=cascade(p),runs=[dict(text=r.text,**cascade(p,r)) for r in p.runs],
                breaks=len(p._p.xpath('.//w:br[@w:type="page"]'))) for p in doc.paragraphs]
    tables=[dict(width=sum(mm(c.width) or 0 for c in t.columns),repeat=bool(t.rows[0]._tr.xpath('./w:trPr/w:tblHeader[not(@w:val="0" or @w:val="false")]')),
                 rows=[[c.text for c in r.cells] for r in t.rows]) for t in doc.tables if t.rows]
    return dict(sha=sha(path),sections=sections,parts=parts,paragraphs=paras,tables=tables)

def word(path,kind,inventory):
    findings=[]
    def flag(key,at,value,state=BAD):
        findings.append(issue(path,kind,key,at,value,state))
    if kind not in ('Công văn','Báo cáo'):
        flag('scope','Tệp',kind,NA)
        return findings
    for i,s in enumerate(inventory['sections'],1):
        at=f'Section {i}'
        w,h=s['width'],s['height']
        if None in (w,h):
            flag('paper',at,'Thiếu kích thước',UNK)
        elif abs(min(w,h)-210)>.1 or abs(max(w,h)-297)>.1:
            flag('paper',at,f'{w} × {h} mm')
        if 'LANDSCAPE' in s['orientation']:
            flag('orientation',at,'Ngang',ASK if inventory['tables'] else BAD)
        for side,val,lo in zip(['trên','dưới','trái','phải'],s['margins'],[20,20,30,15]):
            if val is None or not lo-.03<=val<=lo+5.03:
                flag('margin',at+' '+side,str(val)+' mm',UNK if val is None else BAD)
    if not any(p['page'] for p in inventory['parts'].values()):
        flag('page','Header/footer','Không thấy PAGE',ASK)
    for i,p in enumerate(inventory['paragraphs'],1):
        if not p['text'].startswith('Tổ giả lập'):
            continue
        at=f'Đoạn {i}'
        v=p['props']
        for key,prop,fn in [('align','align',lambda x:x=='both'),('indent','indent',lambda x:int(x) in (566,567,720)),
                            ('line','line',lambda x:240<=int(x)<=360),('space','after',lambda x:int(x)>=120)]:
            val,origin=v[prop]
            if val is None or key=='line' and v['mode'][0]!='auto':
                flag(key,at,'Chưa giải thuộc tính',UNK)
            elif not fn(val):
                unit=' twip' if key in ('indent','space') else ' /240 dòng' if key=='line' else ''
                flag(key,at,f'{val}{unit} ({origin})')
        for j,r in enumerate(p['runs'],1):
            for key,fn in [('font',lambda x:x=='Times New Roman'),('size',lambda x:26<=int(x)<=28),('italic',lambda x:not x)]:
                val,origin=r[key]
                if val is None or key=='font' and val!=r['hAnsi'][0]:
                    flag(key,at+f' run {j}','Chưa giải thuộc tính',UNK)
                elif not fn(val):
                    measure=str(int(val)/2)+' pt' if key=='size' else val
                    flag(key,at+f' run {j}',f'{measure} ({origin})')
    for i,t in enumerate(inventory['tables'],1):
        if not t['repeat']:
            flag('repeat',f'Bảng {i} hàng 1','Chưa bật lặp',ASK)
    if not any('Nơi nhận:' in p['text'] for p in inventory['paragraphs']):
        flag('receive','Toàn bản nháp','Không thấy Nơi nhận',ASK)
    return findings
