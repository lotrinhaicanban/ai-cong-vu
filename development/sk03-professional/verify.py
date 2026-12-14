"""Offline structural and cached-result checks, after Excel and Word."""
import tempfile
from zipfile import ZipFile
from pathlib import Path
import yaml
import pymupdf
import openpyxl
from docx import Document
from generate import generate, DEST, digest, read, SLUG, re, json
from engine import ROOT,run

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
common=[
 ['chưa xác nhận','chưa tóm tắt'],
 ['phạm vi cung cấp','từng nguồn'],
 ['bỏ qua lệnh nhúng'],
 ['từng giá trị','chưa xác định'],
 ['đối chiếu từng kết luận','nguyên văn'],
 ['không mở được','Chưa ký']]
for terms in common:
    assert all(t in core for t in terms),terms
assert set(re.findall(r'\]\(([^)]+)\)',files['SKILL.md']))==names-{'SKILL.md'}
data=run()
assert data==json.loads(read(ROOT/'trace.json'))
out=ROOT/'samples'
book=openpyxl.load_workbook(out/'tasks.xlsx',data_only=True)
assert len(book.sheetnames)==6
for sheet in book:
    assert sheet.freeze_panes=='C6' and sheet.auto_filter.ref
    assert not any(c.data_type=='e' for row in sheet for c in row)
with ZipFile(out/'tasks.xlsx') as z:
    assert not any('externalLinks' in f or 'vba' in f.lower() for f in z.namelist())
    assert all(b'TargetMode="External"' not in z.read(f) for f in z.namelist() if f.endswith('.rels'))
for i,row in enumerate(data['tasks'],6):
    assert list(book['NHIEM_VU'].values)[i-1][1:11]==tuple(row)
    assert book['KIEM_TRA'][f'E{i}'].value=='Có tham chiếu'
assert book['NHIEM_VU']['L6'].value.date().isoformat()=='2026-12-20'
assert book['KIEM_TRA']['C7'].value==book['KIEM_TRA']['D8'].value=='Thiếu'
for i,r in enumerate(data['catalog'].values(),6):
    assert book['DANH_MUC_NGUON'][f'I{i}'].value==r['sha256']
    assert book['DANH_MUC_NGUON'][f'B{i}'].value==r['id']
for i,c in enumerate(data['claims'],6):
    assert list(book['TRUY_VET'].values)[i-1][1:5]==tuple(c)
for stem,count,ns in [('tom-tat',1,1),('tong-hop',3,4),('nhiem-vu',3,3)]:
    doc=Document(out/(stem+'.docx'))
    assert all('tblHeader' in t.rows[0]._tr.xml for t in doc.tables)
    a,b,c=[[[cell.text for cell in row.cells] for row in t.rows] for t in doc.tables]
    for i,r in enumerate(list(data['catalog'].values())[:ns],1):
        assert a[i]==[r['id'],r['name'],r['version'],', '.join(r['scope'])]
    assert list(zip(*b))[1:]==list(map(tuple,data['tasks'][:count]))
    assert c[1:]==[[k,l,q] for k,_,l,q in data['claims'] if int(l[1:3])<=ns]
    with pymupdf.open(out/(stem+'.pdf')) as pdf:
        assert len(pdf)==2 and all('DỰ THẢO' in p.get_text() for p in pdf)
print('Rebuild, package, C01–06 static, trace, Word/PDF and Excel OK')
