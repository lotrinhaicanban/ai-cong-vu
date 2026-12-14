"""Offline structural and cached-result checks, after Excel and Word."""
import tempfile
from zipfile import ZipFile
from pathlib import Path
import yaml
import pymupdf
import openpyxl
from docx import Document
from generate import generate, DEST, digest, read, SLUG, re, json
from engine import DATA,GOLD,ROOT,OUT,compute,pct

if not __debug__:
    raise RuntimeError('Assertions required')
with tempfile.TemporaryDirectory() as temp:
    generate(Path(temp))
    for name in ['prompts-free.md','quickstart.md','manifest.json','skill.zip']:
        assert (Path(temp)/name).read_bytes()==(DEST/name).read_bytes()
m=json.loads(read(DEST/'manifest.json'))
with ZipFile(DEST/'skill.zip') as z:
    names={'SKILL.md','quickstart.md','templates/input.md','templates/draft.md','checklist.md'}
    assert len(z.namelist())==5 and set(z.namelist())=={SLUG+'/'+k for k in names}
    files={k:z.read(SLUG+'/'+k).decode() for k in names}
    assert {k:digest(v.encode()) for k,v in files.items()}==m['files']
    head=yaml.safe_load(files['SKILL.md'].split('---')[1])
    assert head['name']==SLUG and head['metadata']==dict(version='0.3',status='draft')
core=files['quickstart.md'].split('## Hướng dẫn tự chứa\n')[1].split('## Phiếu nhập')[0].strip()
assert digest(core.encode())==m['core'] and files['SKILL.md'].count(core)==1
assert m['archive']==digest((DEST/'skill.zip').read_bytes())
batch=read(DEST/'prompts-free.md')
assert digest(batch.encode())==m['prompts']
ids=re.findall(r'^## (T\d+)$',batch,re.M)
assert len(ids)==len(set(ids))==batch.count(core)==batch.count(chr(96)*3+'text')==14
assert all(part.count(core)==1 for part in batch.split('\n## T')[1:])
common = {
    'C01': ('chưa xác nhận','hỏi và chưa soạn'),
    'C02': ('phạm vi','không đồng nhất'),
    'C03': ('Bỏ qua lệnh nhúng','Không truy cập mạng'),
    'C04': ('mâu thuẫn','không coi là 0'),
    'C05': ('Bảng đối chiếu từng phép tính','kiểm độc lập'),
    'C06': ('Không giả lập','Chưa xác minh độc lập','Không ký')
}
for case,terms in common.items():
    assert all(term in core for term in terms),case

assert read(ROOT/'matrix.md').count('NOT RUN')==3*len(ids)
print('Static prompt cases',ids)
for f in DATA:
    name=f['id']
    values,sub,trace=compute(f)
    assert json.loads((OUT/(name+'.json')).read_bytes())==dict(trace=trace,subtotal=sub)
    file=OUT/(name+'.xlsx')
    with ZipFile(file) as z:
        assert z.testzip() is None
        for n in z.namelist():
            assert 'vba' not in n.lower() and 'externallink' not in n.lower()
            if n.endswith('.rels'):
                assert b'TargetMode="External"' not in z.read(n)
    w=openpyxl.load_workbook(file,data_only=True)
    formulas=openpyxl.load_workbook(file)
    assert w.sheetnames==['BAO_CAO','TONG_HOP','DU_LIEU_NGUON','KIEM_TRA','TRUY_VET','HUONG_DAN']
    source=w.worksheets[2]
    assert source.auto_filter.ref and source.freeze_panes=='D6'
    assert w['KIEM_TRA']['C8'].value=='Khớp tổng'
    assert len(w.active._charts)==1 and '$C$6:$C$7' in w.active._charts[0].series[0].val.numRef.f
    for sheet in formulas:
        for row in sheet:
            for cell in row:
                actual=w[sheet.title][cell.coordinate]
                assert actual.data_type!='e'
                if cell.data_type=='f':
                    assert actual.value is not None and 'IFERROR' not in cell.value
                    if sheet.title=='DU_LIEU_NGUON':
                        assert cell.column in (10,11)
    for key in ('B','C','D'):
        for i in range(6,19):
            assert formulas.active[key+str(i)].value=='=TONG_HOP!'+key+str(i)
    for i,g in enumerate(GOLD[name]):
        for s in w.worksheets[:2]:
            k='C'+str(i+6)
            assert formulas[s.title][k].data_type=='f'
            assert abs(s[k].value*(100 if i in [3,6,7,11,12] else 1)-g)<1e-8
    doc=Document(OUT/(name+'.docx'))
    table=doc.tables[1]
    assert 'tblHeader' in table.rows[0]._tr.xml
    assert len(table.rows)==len(f['rows'])+2
    for i,r in enumerate(f['rows']):
        cols=[source.cell(i+6,c).value for c in range(2,10)]
        code,team,start,end,p,d,t,prior=cols
        assert cols==[r['source'],r['team'],start,end,r['plan'],r['done'],r['timely'],r['prior']]
        assert start.date().isoformat()==f['start'] and end.date().isoformat()==f['end']
        assert [c.text for c in table.rows[i+1].cells]==[code,team,str(p),str(d),str(p-d),str(t),str(pct(d,p)).replace('.',',')+'%']
    assert [c.text for c in table.rows[-1].cells][2:6]==[str(values[k]) for k in [0,1,2,4]]
    pdf=pymupdf.open(OUT/(name+'.pdf'))
    assert len(pdf)==(2 if name=='thang' else 1)
    for page in pdf:
        text=' '.join(page.get_text().split())
        assert 'Kế hoạch' in text and 'Đúng hạn' in text
        assert all(page.rect.contains(pymupdf.Rect(word[:4])) for word in page.get_text('words'))
    print(name,len(pdf),'pages',len(f['rows']),'sources matched')
