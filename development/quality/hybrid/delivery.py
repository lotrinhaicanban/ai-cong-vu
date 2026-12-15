"""Assemble a training-only distribution from a positive list. Never collect sessions or runtime."""
import sys, json, hashlib, zipfile, base64
from pathlib import Path
import inspector as i

J=Path(__file__).resolve().parent
L=J.parent/'automation/free-lite'
R=J.parents[2]
out=Path(sys.argv[1]).resolve()
out.mkdir(parents=True,exist_ok=True)
items={}

def add(name,b):
    assert name not in items and Path(name).name and not Path(name).is_absolute() and '..' not in Path(name).parts
    items[name]=b
def source(p):add(p.relative_to(R).as_posix(),p.read_bytes())
def digest(b):return hashlib.sha256(b).hexdigest()

for f in ['FREE-TEST-LITE.html','BAT-DAU.txt','HUONG-DAN.md']:add(f,(L/f).read_bytes())
for f in ['launch.cmd','setup-once.cmd']:add(f,(J/f).read_bytes().replace(b'\r\n',b'\n').replace(b'\n',b'\r\n'))
add('QA-REPORT.md',(R/'research/TASK-WEB-013J-qa.md').read_bytes())
source(J/'inspector.py')
for name in ['engine.py','visual.py','registry.json','pins.json']:source(i.SK/name)
for name in sorted(set(sum(i.OPTIONS.values(),()))):
    p=i.location(name)
    add(p.relative_to(R).as_posix(),i.authorized(p,True))
with i.tempfile.TemporaryDirectory() as td:
    example=i.export('G01',True,Path(td))
    assert json.loads((example/'evidence.json').read_bytes())==json.loads((J/'packet.json').read_bytes())
    for p in example.iterdir():
        assert p.suffix in ('.png','.json','.md')
        add('evidence-sample/'+p.name,p.read_bytes())

data=json.JSONDecoder().raw_decode(items['FREE-TEST-LITE.html'].decode().split('const D=',1)[1])[0]
assert len(set(data['hybrid']))==8
for n,k in enumerate(data['hybrid'],1):
    r=data['rows'][k]
    assert r['state']=='NOT RUN' and not k.startswith('SK04')
    prefix=f'regression-pack/{n:02}-{k}/'
    prompt,=r['prompts']
    assert [digest(prompt.encode())]==r['hashes']
    add(prefix+'prompt.txt',prompt.encode())
    add(prefix+'manifest.json',json.dumps({f:r[f] for f in ('id','version','state','hashes','files')},indent=2).encode())
    for name in r['files']:
        a=data['assets'][name]
        b=base64.b64decode(a['data'],validate=True)
        assert Path(name).name==name and digest(b)==a['hash']
        add(prefix+name,b)
add('sha256.txt',''.join(f'{digest(b)}  {name}\n' for name,b in sorted(items.items())).encode())
archive=out/'AI-Cong-Vu-WEB-013J.zip'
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
