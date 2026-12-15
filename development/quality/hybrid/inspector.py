"""Read-only Windows training inspector. Accept only exact authorized fixture bytes."""
from pathlib import Path
import json, re, sys, os, hashlib, zipfile, io, tempfile, uuid, shutil
from xml.etree import ElementTree as XML
from datetime import datetime
import docx, pymupdf

ROOT=Path(__file__).resolve().parents[2]
SK=ROOT/'sk05-professional'
sys.path.insert(0,str(SK))
import visual
from engine import inspect, word, F, RULES

VERSION='1.0'
TOOL='Inspector '+VERSION+' / python-docx '+docx.__version__+' / PyMuPDF '+pymupdf.VersionBind
PINS=json.loads((SK/'pins.json').read_bytes())
OPTIONS={'G01':('A2.docx','C.pdf'),'F01':('A1.docx','A2.docx'),
         'A2':('A2.docx','A2.pdf'),'A1':('A1.docx','A1.pdf'),
         'B':('B.docx','B.pdf'),'B2':('B2.docx','B2.pdf'),
         'D':('D.pdf',),'T09d':('de-nghi.pdf',),'Before':('A2.docx','after.docx')}
def check(ok):
    if not ok:raise ValueError('Nguồn ngoài phạm vi hoặc chưa đủ bằng chứng')

def zip_guard(raw):
    with zipfile.ZipFile(io.BytesIO(raw)) as z:
        files=z.infolist()
        check(len(files)<=256 and len(set(z.namelist()))==len(files))
        check(sum(i.file_size for i in files)<=16*1024*1024)
        for i in files:
            name=i.filename.lower()
            check(not name.startswith('/') and not re.search(r'\\|:|(?:^|/)\.\.(?:/|$)|vbaproject|activex|embeddings/|\.bin$',name))
            check(not i.flag_bits&1 and i.file_size<=max(1,i.compress_size)*160)
            if name.endswith(('.xml','.rels')):
                v=z.read(i)
                check(not re.search(rb'<!DOCTYPE|<!ENTITY|TargetMode\s*=\s*["\']External',v,re.I))
        check(z.testzip() is None)

def location(name):
    return ROOT/'sk01-professional/samples'/name if name=='de-nghi.pdf' else F/name

def authorized(path,permission):
    if permission is not True:raise PermissionError('Thiếu quyền')
    check(not path.is_symlink() and path.is_file() and path.stat().st_size<=5_000_000)
    key=path.relative_to(ROOT).as_posix()
    check(key in PINS and path.suffix in ('.docx','.pdf'))
    with path.open('rb') as f:raw=f.read(5_000_001)
    check(hashlib.sha256(raw).hexdigest()==PINS[key])
    if path.suffix=='.docx':zip_guard(raw)
    else:
        with pymupdf.open(stream=raw,filetype='pdf') as d:
            check(not d.needs_pass and 0<len(d)<=24 and not d.embfile_count())
            check(sum(p.rect.width*p.rect.height for p in d)<=24_000_000)
    return raw

def word_evidence(path,add):
    w=inspect(path,True)
    document=docx.Document(path)
    for i,sec in enumerate(document.sections,1):
        for tag in ('pgMar','pgSz'):
            node=sec._sectPr.find('{*}'+tag)
            if node is None:continue
            for q,val in node.attrib.items():
                if q.split('}')[-1] in ('w','h','left','right','top','bottom','header','footer'):
                    add('R01',f'word/document.xml sectPr[{i}]/{tag}/@'+q.split('}')[-1],val,'twip',round(int(val)*25.4/1440,3),'mm')
        add('R01',f'word/document.xml sectPr[{i}]',w['sections'][i-1],'orientation, mm, refs')
    for name,part in sorted(w['parts'].items()):
        with zipfile.ZipFile(path) as z:
            xml=XML.fromstring(z.read(name))
            code=' '.join((e.text or '') if e.tag.endswith('}instrText') else next((v for k,v in e.attrib.items() if k.endswith('}instr')),'') for e in xml.iter())
        add('R02',name+' / instrText|fldSimple',{'PAGE':bool(re.search(r'\bPAGE\b',code)),'instruction':code.strip(),'text':part['text']},'field')
    for i,(p,para) in enumerate(zip(document.paragraphs,w['paragraphs']),1):
        loc=f'word/document.xml body/p[{i}]'
        add('R07',loc,p.text,'text')
        for n,(v,origin) in para['props'].items():
            if v is None:continue
            item=loc+'/pPr/'+n+' · '+origin
            if n=='indent':add('R07',item,v,'twip',round(int(v)*25.4/1440,3),'mm')
            elif n in ('before','after'):add('R07',item,v,'twip',int(v)/20,'pt')
            elif n=='line':
                auto=para['props']['mode'][0] in ('auto',None)
                add('R07',item,v,'1/240 line' if auto else 'twip',int(v)/(240 if auto else 20),'line' if auto else 'pt')
            else:add('R07',item,v,'property')
        for j,(run,r) in enumerate(zip(p.runs,para['runs']),1):
            at=loc+f'/r[{j}]/rPr'
            add('R01',at,{k:r[k] for k in ['font','hAnsi','bold','italic']}|{'direct':run.font.name},'value, origin')
            size,origin=r['size']
            if size:add('R07',at+'/sz · '+origin,size,'half-pt',int(size)/2,'pt')
            for style,fn in [('direct',run.font),('character '+run.style.name,run.style.font),('paragraph '+p.style.name,p.style.font)]:
                if fn.color.rgb is not None:
                    add('R01',at+'/color · '+style,str(fn.color.rgb),'RGB')
                    break
    for i,t in enumerate(w['tables'],1):add('R07',f'word/document.xml tbl[{i}]',t,'mm, rows')
    return w

def pdf_evidence(path,add,out):
    v=visual.render(path,True)
    add('R02','PDF',len(v['pages']),'pages')
    with pymupdf.open(path) as doc:
        for page,r in zip(doc,v['pages']):
            loc='PDF p'+str(r['page'])
            pix=page.get_pixmap(matrix=pymupdf.Matrix(1.2,1.2))
            png=pix.tobytes('png')
            if out:(out/(path.stem+'-'+str(r['page'])+'.png')).write_bytes(png)
            add('R01',loc,r['size'],'pt',[round(x*25.4/72,2) for x in r['size']],'mm')
            add('R02',loc+' raster',dict(digest=r['raster'],blank=not r['spans'] and not r['drawings'] and not r['images'],drawings=r['drawings'],images=r['images']),'signal')
            for j,(text,font,sz,box) in enumerate(r['spans'],1):
                edge=box[0]<0 or box[1]<0 or box[2]>=page.rect.width-2 or box[3]>=page.rect.height-2
                add('R07',loc+f' span[{j}]',dict(text=text,font=font,size=sz,bbox=box,edge=edge),'pt')
    return v

def inspect_group(group,permission=False,out=None):
    if permission is not True:raise PermissionError()
    check(group in OPTIONS)
    sources=[];items=[];views={};findings=[]
    for name in OPTIONS[group]:
        path=location(name)
        raw=authorized(path,permission)
        sid=name.replace('.','-')
        digest=hashlib.sha256(raw).hexdigest()
        method='OOXML' if name.endswith('.docx') else 'PDF text + render'
        sources.append(dict(source=sid,filename=name,sha256=digest,bytes=len(raw),method=method))
        def add(rule,loc,value,unit,converted=None,to=None):
            items.append(dict(id=f'E{len(items)+1:03}',source=sid,hash=digest,method=method,rule=rule,
                location=loc,raw=value,unit=unit,converted=converted,to=to,status='OBSERVED',
                limit='Thuộc tính tệp, chưa xác minh hiển thị Word' if method=='OOXML' else 'Dấu hiệu, cần xem ảnh từng trang'))
        if method=='OOXML':
            views[name]=word_evidence(path,add)
            findings+=word(path,'Công văn' if name.startswith('A1') else 'Báo cáo',views[name])
        else:
            views[name]=pdf_evidence(path,add,out)
            findings+=visual.visual(path,'Công văn' if name.startswith('A1') else 'Báo cáo',views[name],views.get(OPTIONS[group][0]) if group!='D' and group!='T09d' else None)
        check(views[name]['sha']==digest)
    comparison={}
    if len(sources)==2:
        def lines(view):
            if 'pages' in view:return [s[0].strip() for p in view['pages'] for s in p['spans'] if s[0].strip()]
            return [p['text'].strip() for p in view['paragraphs'] if p['text'].strip()]
        a,b=views.values()
        comparison=dict(only_first=sorted(set(lines(a))-set(lines(b))),only_second=sorted(set(lines(b))-set(lines(a))),
            structure=[dict(sections=len(v.get('sections',[])) or None,tables=len(v['tables']) if 'tables' in v else None,
                            pages=len(v['pages']) if 'pages' in v else None) for v in (a,b)],
            limit='So khối chữ và cấu trúc, có thể khác cách tách. Không quy PDF về DOCX. Trang Word và chênh số trang chưa xác minh.')
    return dict(schema='AICV-E1',scope=group,tool=TOOL,review='NEED REVIEW',sources=sources,evidence=items,
                comparison=comparison,signals=findings,limits='Chỉ mẫu giả lập ghim. Không OCR, không duyệt pháp lý. Xem ảnh riêng.')

def export(group,permission,folder):
    if permission is not True:raise PermissionError()
    dest=folder/('AICV-'+group+'-'+uuid.uuid4().hex[:8])
    with tempfile.TemporaryDirectory(dir=folder) as td:
        out=Path(td)
        packet=inspect_group(group,permission,out)
        (out/'evidence.json').write_text(json.dumps(packet,ensure_ascii=False,indent=2),encoding='utf8')
        lines=['# '+group+' · Chờ duyệt',TOOL,packet['limits']]
        for s in packet['sources']:lines.append(f"## {s['filename']} · {s['bytes']} byte\n\n{s['sha256']}")
        lines+=['## So sánh',json.dumps(packet['comparison'],ensure_ascii=False),'## Chi tiết']
        for e in packet['evidence']:
            val=json.dumps(e['raw'],ensure_ascii=False)
            lines.append(f"- {e['id']} · {e['source']} · {e['rule']} · {e['location']} · {val} {e['unit']}"+
                         (f" → {e['converted']} {e['to']}" if e['converted'] is not None else ''))
        (out/'readme.md').write_text('\n\n'.join(lines),encoding='utf8')
        out.rename(dest)
    return dest

def main():
    import tkinter as tk
    from tkinter import ttk,messagebox,filedialog
    root=tk.Tk();root.title('AI Công Vụ · Document Inspector 1.0')
    frame=ttk.Frame(root,padding=24);frame.pack()
    ttk.Label(frame,text='Kiểm tra mẫu giả lập · Ngoại tuyến',font=('Segoe UI',15)).pack()
    ttk.Label(frame,text='Chỉ mở bộ mẫu đã ghim. Không gửi dữ liệu, không ký hoặc phê duyệt.').pack(pady=8)
    names={k+' · '+' / '.join(v):k for k,v in OPTIONS.items()}
    pick=ttk.Combobox(frame,values=list(names),state='readonly',width=48);pick.current(0);pick.pack()
    ok=tk.BooleanVar()
    pick.bind('<<ComboboxSelected>>',lambda _:ok.set(False))
    ttk.Checkbutton(frame,text='Tôi có quyền kiểm tra mọi tệp đã chọn để đào tạo.',variable=ok).pack(pady=12)
    def go():
        if not ok.get():return messagebox.showwarning('Quyền','Cần xác nhận quyền trước khi đọc.')
        folder=filedialog.askdirectory(title='Chọn nơi lưu kết quả mới')
        if not folder:return
        try:
            dest=export(names[pick.get()],ok.get(),Path(folder))
            os.startfile(dest)
        except Exception:messagebox.showerror('Dừng','Không thể đọc mẫu hoặc ghi kết quả. Kiểm tra phiên bản và thư mục.')
        finally:ok.set(False)
    ttk.Button(frame,text='Kiểm tra và xuất bằng chứng',command=go).pack()
    root.mainloop()

if __name__=='__main__':main()
