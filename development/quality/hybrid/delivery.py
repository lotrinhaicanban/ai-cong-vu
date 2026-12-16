"""Assemble a training-only distribution from a positive list. Never collect sessions or runtime."""
import sys, json, hashlib, zipfile, difflib
from pathlib import Path

J=Path(__file__).resolve().parent
L=J.parent/'automation/free-lite'
R=J.parents[2]
out=Path(sys.argv[1]).resolve()
out.mkdir(parents=True,exist_ok=True)
items={}

def add(name,b):
    assert name not in items and Path(name).name and not Path(name).is_absolute() and '..' not in Path(name).parts
    items[name]=b
def digest(b):return hashlib.sha256(b).hexdigest()

for f in ['FREE-TEST-LITE.html','BAT-DAU.txt','HUONG-DAN.md']:add(f,(L/f).read_bytes())
if any((out/name).exists() for name in ('AI-Cong-Vu-WEB-013J.zip','AI-Cong-Vu-WEB-013J-FIX01.zip')):raise ValueError('Keep the J delivery separate')
add('QA-REPORT.md',(R/'research/TASK-WEB-013J-FIX02-qa.md').read_bytes())
add('WEB-014-READINESS.md',(R/'research/TASK-WEB-014-readiness.md').read_bytes())
add('regression-pack/registry-013j-fix02.json',(J.parent/'registry-013j-fix02.json').read_bytes())
data=json.JSONDecoder().raw_decode(items['FREE-TEST-LITE.html'].decode().split('const D=',1)[1])[0]
assert data['fix02']==['SK03-D03@0.5-FIX02']
for n,k in enumerate(data['fix02'],1):
    r=data['rows'][k]
    assert r['state']=='NOT RUN' and not r['files'] and r['version']=='0.5'
    prefix=f'regression-pack/{n:02}-{k}/'
    prompt,=r['prompts']
    assert [digest(prompt.encode())]==r['hashes']
    add(prefix+'prompt.txt',prompt.encode())
    previous,=data['rows']['SK03-D03@0.5-FIX01']['prompts']
    diff=difflib.unified_diff(previous.splitlines(True),prompt.splitlines(True),'FIX01','FIX02')
    add(prefix+'prompt.diff',''.join(diff).encode())
    add(prefix+'manifest.json',json.dumps({f:r[f] for f in ('id','version','state','hashes','files')},indent=2).encode())
add('sha256.txt',''.join(f'{digest(b)}  {name}\n' for name,b in sorted(items.items())).encode())
archive=out/'AI-Cong-Vu-WEB-013J-FIX02.zip'
with zipfile.ZipFile(archive,'w') as z:
    for name,b in sorted(items.items()):
        path=out/name
        path.parent.mkdir(exist_ok=True,parents=True)
        path.write_bytes(b)
        z.writestr(zipfile.ZipInfo(name),b,compress_type=zipfile.ZIP_DEFLATED)
with zipfile.ZipFile(archive) as z:
    assert z.testzip() is None and len(z.namelist())==len(items)
    assert all(z.read(k)==(out/k).read_bytes()==b for k,b in items.items())
print(len(items),archive.stat().st_size,digest(archive.read_bytes()))
