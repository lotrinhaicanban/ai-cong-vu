from pathlib import Path
from tempfile import TemporaryDirectory
from zipfile import ZipFile
from candidate import ROOT,build
from recover import FIX
from engine import sha,json
import yaml,re,csv

if not __debug__:
    raise RuntimeError('Assertions required')
p=ROOT/'recovery'
manifest=json.loads((p/'manifest.json').read_text('utf8'))[FIX]
assert sha((p/'fix03.zip').read_bytes())==manifest['archive']
with ZipFile(p/'fix03.zip') as z:
    assert {k:sha(z.read(k)) for k in z.namelist()}==manifest['files']
with (p/'runs.csv').open(encoding='utf8') as stream:
    rows=list(csv.DictReader(stream))
assert len(rows)==6
for i,r in enumerate(rows):
    assert None not in r and None not in r.values()
    case='T13' if i<3 else 'T11'
    assert case==r['case'] and r['status']=='NOT RUN'
    assert r['prompt_sha256']==manifest[case]==sha((p/(case+'.txt')).read_bytes())
q=ROOT/'private-v0.4'
m=json.loads((q/'manifest.json').read_text('utf8'))
assert not m['distribution']
with TemporaryDirectory() as d:
    build(Path(d))
    for name in [*m['files'],'skill.zip','manifest.json']:
        assert (q/name).read_bytes()==(Path(d)/name).read_bytes()
assert sha((q/'skill.zip').read_bytes())==m['archive']
with ZipFile(q/'skill.zip') as z:
    prefix='sk04-so-hoa-trich-xuat/'
    assert len(z.namelist())==7
    assert {prefix+k:v for k,v in m['files'].items()}=={k:sha(z.read(k)) for k in z.namelist()}
skill=(q/'SKILL.md').read_text('utf8')
assert yaml.safe_load(skill.split('---')[1])['metadata']==dict(version='0.4',status='draft')
quick=(q/'quickstart.md').read_text('utf8')
core=quick.split('\n# Phiếu nhập')[0]
assert core in skill and sha(core.encode())==m['core']
assert not any(s in quick for s in ['T11','T13','S1-P2-L1','--- NGUỒN ---\nTrang'])
for file in [*ROOT.rglob('*.md'),*Path('research').glob('TASK-WEB-013E-*.md')]:
    for link in re.findall(r'\]\(([^)#]+)\)',file.read_text('utf8')):
        assert (file.parent/link).exists(),link
print('History, prompts, ledger, package, links OK')
