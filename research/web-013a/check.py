"""Run at repository root with skills-ref 0.1.0 on PATH and PyYAML."""
import hashlib, io, json, posixpath, re, subprocess, sys, tempfile, zipfile
from pathlib import Path
import yaml

BASE = 'a8b2b54dfeb39a66ffab5e3d60492f1ac6f84ad2'
FIX = 'a7e9f929517ff5efd53de8e4c4dde6f566ebd7f7'
if not __debug__:
    sys.exit('Assertions required')


def git(*args):
    return subprocess.check_output(['git', *args])


def sha(data):
    return hashlib.sha256(data).hexdigest()


def links(name, text, names):
    for target in re.findall(r'\]\(([^)#\s]+)', text):
        if not target.startswith(('https://', 'http://')):
            dest = posixpath.normpath(posixpath.join(posixpath.dirname(name), target))
            assert dest in names or any(n.startswith(dest+'/') for n in names), (name, target)


def validate(root, name, files, version, source=None):
    assert all(p in files for p in ('SKILL.md','templates/input.md','templates/draft.md','checklist.md'))
    assert 'quickstart.md' in files or {'README.md','prompt.txt'} <= files.keys()
    assert re.fullmatch('[a-z0-9]+(-[a-z0-9]+)*',name)
    for path, raw in files.items():
        assert re.fullmatch(r'[\w./-]+',path) and not path.startswith('/') and '..' not in path.split('/')
        out = root/name/path
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_bytes(raw)
        if path.endswith('.md'):
            if source:
                links(source[0]+path, raw.decode(), source[1])
            else:
                links(path, raw.decode(), files)
    header = yaml.safe_load(files['SKILL.md'].decode().split('---',2)[1])
    assert header['name'] == name and header['metadata']['version'] == version
    assert header['metadata']['status'] == 'draft'
    subprocess.run(['skills-ref','validate',str(root/name)],check=True)
    print(name, version, sha(files['SKILL.md']))


names = set(git('ls-files').decode().splitlines())
audit = {}
for ref, prefix in [(BASE,''),(FIX,'skills/SK04-so-hoa-trich-xuat/')]:
    paths = git('ls-tree','-r','--name-only',ref,'--',prefix or '.').decode().splitlines()
    data = {}
    for p in paths:
        if not prefix and not p.startswith(('skills/','development/','research/web-009','research/TASK-WEB-009','research/TASK-WEB-01','research/TASK-00','standards/VERSIONING','AGENTS','README','ROADMAP','CHANGELOG','pilot/teaching-priority')):
            continue
        raw = git('show',ref+':'+p) if prefix else Path(p).read_bytes()
        if not prefix:
            assert raw == git('show',ref+':'+p) or p in ('CHANGELOG.md','ROADMAP.md')
        if p in ('CHANGELOG.md','ROADMAP.md'):
            raw = git('show',ref+':'+p)
        audit[ref+'/'+p] = sha(raw)
        data[p] = raw
        if p.endswith(('.docx','.xlsx','.zip')):
            with zipfile.ZipFile(io.BytesIO(raw)) as z:
                assert z.testzip() is None
                for n in z.namelist():
                    if n.endswith(('.md','.xml')):
                        z.read(n).decode()
        elif p.endswith(('.md','.py','.txt','.json')):
            raw.decode()
    print(ref,len(data))
    for entry in sorted(data):
        if not re.fullmatch(r'skills/SK0[1-5]-[^/]+/SKILL.md',entry):
            continue
        folder = entry[:-8]
        files = {p[len(folder):]:v for p,v in data.items() if p.startswith(folder)}
        with tempfile.TemporaryDirectory() as tmp:
            validate(Path(tmp),folder.split('/')[1].lower(),files,'0.3' if prefix else '0.2' if 'SK01' in entry else '0.1',(folder,set(git('ls-tree','-r','--name-only',ref).decode().splitlines())))

for path in sorted(Path('development/candidates').glob('*/*/manifest.json')):
    m = json.loads(path.read_text(encoding='utf8'))
    assert m['regression']=='NOT RUN' and m['status']=='draft'
    archive = path.parent/'skill.zip'
    assert sha(archive.read_bytes()) == m['archive']
    assert sha(next(path.parent.glob('prompts*.md')).read_bytes()) == m['prompts']
    with zipfile.ZipFile(archive) as z, tempfile.TemporaryDirectory() as tmp:
        slug = z.namelist()[0].split('/')[0]
        files = {n.split('/',1)[1]:z.read(n) for n in z.namelist()}
        assert len(files)==len(z.namelist()) and all(n.startswith(slug+'/') for n in z.namelist())
        assert {k:sha(v) for k,v in files.items()} == m['files']
        assert files['quickstart.md']==(path.parent/'quickstart.md').read_bytes()
        validate(Path(tmp),slug,files,m['version'])
public = sorted(Path('website/public/toolkit').glob('*.zip'))
assert [p.stem for p in public] == ['sk01','sk02','sk03','sk05']
for path in public:
    with zipfile.ZipFile(path) as z, tempfile.TemporaryDirectory() as tmp:
        slug = z.namelist()[0].split('/')[0]
        files = {n.split('/',1)[1]:z.read(n) for n in z.namelist()}
        assert len(files)==len(z.namelist()) and all(n.startswith(slug+'/') for n in z.namelist())
        validate(Path(tmp),slug,files,'0.2' if path.stem=='sk01' else '0.1')
for path in Path('research').glob('TASK-WEB-013A-*.md'):
    links(path.as_posix(),path.read_text(encoding='utf8'),names)
links('research/web-013a/tests.md',Path('research/web-013a/tests.md').read_text(encoding='utf8'),names)
assert json.loads(Path('research/web-013a/run-form.json').read_bytes())['status']=='NOT RUN'
assert json.loads(Path('website/vercel.json').read_bytes())['git']['deploymentEnabled']['codex/web-013a-skill-foundation'] is False
assert sum(line.count('NOT RUN') for line in Path('research/TASK-WEB-012B-handover.md').read_text(encoding='utf8').splitlines() if line.startswith('| UD')) == 87
print('Inventory',len(audit),sha(json.dumps(audit,sort_keys=True).encode()))
