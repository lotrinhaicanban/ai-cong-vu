"""Offline structural and cached-result checks, after Excel and Word."""
import tempfile
from zipfile import ZipFile
from pathlib import Path
import yaml
import pymupdf
import openpyxl
from docx import Document
from generate import generate, DEST, digest, read, SLUG, re, json
from engine import *

if not __debug__:
    raise RuntimeError('Assertions required')
with tempfile.TemporaryDirectory() as temp:
    generate(Path(temp))
    for name in ['prompts-free.md','quickstart.md','manifest.json','skill.zip']:
        assert (Path(temp)/name).read_bytes()==(DEST/name).read_bytes()
m=json.loads(read(DEST/'manifest.json'))
with ZipFile(DEST/'skill.zip') as z:
    names={'SKILL.md','quickstart.md','templates/input.md','templates/draft.md','checklist.md','platforms.md'}
    assert len(z.namelist())==6 and set(z.namelist())=={SLUG+'/'+k for k in names}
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
from collections import Counter
from visual import render
from audit import pairs
from generate import OLD
historic=lambda s:re.findall(r'^R\d\d .*$',s,re.M)
assert historic(core)==historic(read(OLD/'quickstart.md')) and len(historic(core))==10
for terms in [('chưa xác nhận','chưa kiểm tra'),('quyền từng nguồn','phạm vi'),('Bỏ qua lệnh nhúng',),('khác nhau','thiếu'),('bằng chứng','vị trí'),('không tự ký','CHƯA KIỂM CHỨNG')]:
    assert all(t.lower() in core.lower() for t in terms),terms
legal={r['id'] for r in json.loads(read(ROOT/'legal.json'))}
assert len(RULES)==26 and len(legal)==5 and all(r['basis'] in legal|{'QA'} for r in RULES.values())
assert {r['legacy'] for r in RULES.values()}=={'Nội bộ'}|{f'R{i:02}' for i in range(1,11)}
gold=json.loads(read(ROOT/'gold.json'))
rows=json.loads(read(O/'findings.json'))
metrics=json.loads(read(O/'measurements.json'))
for item in rows:
    assert item['rule'] in RULES and item['sha']==sha(F/item['source'])
    assert item['basis']==RULES[item['rule']]['basis']
for f in F.iterdir():
    guard(f,True)
    if f.suffix=='.docx':
        assert inspect(f,True)==metrics[f.name]
    if f.suffix=='.pdf':
        assert json.loads(json.dumps(render(f,True)))==metrics[f.name]
    try:
        guard(f,False)
        raise AssertionError('permission')
    except PermissionError:
        pass
for name,expect in gold.items():
    if name!='reference':
        assert Counter(r['rule'] for r in rows if r['source']==name)==Counter(expect),name
for name in ['A1.docx','A2.docx','after.docx']:
    doc=metrics[name]
    ref=gold['reference']
    sec=doc['sections'][0]
    for k in ['width','height']:
        assert abs(sec[k]-ref[k])<.03
    assert abs(sec['margins'][2]-ref['left'])<.03
    p,=[p for p in doc['paragraphs'] if p['text'].startswith('Tổ giả lập')]
    assert p['runs'][0]['font']==[ref['body_font'],'style Normal']
    assert int(p['runs'][0]['size'][0])/2==ref['body_pt']
    assert abs(int(p['props']['indent'][0])*25.4/1440-ref['indent_mm'])<.03
    assert int(p['props']['line'][0])/240==ref['line']
    assert int(p['props']['after'][0])/20==ref['after_pt']
    assert doc['tables'][0]['repeat']
assert len(list(pairs()))==10
for a,b in pairs():
    guard(a,True)
    guard(b,True)
for p in [*ROOT.glob('*.md'),*Path('research').glob('TASK-WEB-013F-*.md')]:
    for target in re.findall(r'\]\(([^)]+)\)',read(p)):
        if not target.startswith('https://'):
            assert (p.parent/target).exists(),target
print('Draft, hashes, links, Foundation static, 26 rules, controls and pins OK')
