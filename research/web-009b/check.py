"""Run at repository root with Python 3.10+, without -O. --history needs fetched Git objects."""
from hashlib import sha1, sha256
from pathlib import Path
import json
import re
import subprocess
import sys

if not __debug__:
    raise SystemExit("Run without -O")
here = Path(__file__).resolve().parent
report = (here.parent / 'TASK-WEB-009B-reconciliation.md').read_text('utf8')
index = (here / 'runs.md').read_text('utf8')
sources = (here / 'sources.md').read_text('utf8')
subprocess.run([sys.executable, 'research/web-009a/check.py'], check=True)


def blob(data):
    return sha1(b'blob %d\0' % len(data) + data).hexdigest()


def digest(value):
    return sha256(value.encode()).hexdigest()


def split(text):
    return {v[:3]: v for v in re.split(r'^## (?=T\d\d(?!-))', text, flags=re.M)[1:]}


def block(text):
    return re.search(r'^```text\n(.*?)^```', text, re.S | re.M)[1]


def core_of(text):
    return text.split('## Hướng dẫn tự chứa')[1].split('## Phiếu nhập')[0].strip()


def read(path):
    return Path(path).read_bytes().decode()


queue = re.findall(r'^\| (SK0\d) \| (T\d\d) \| ([a-f0-9]{64}) \|', report, re.M)
assert len(queue) == len(set((s, t) for s, t, _ in queue)) == 31
base = dict(re.findall(r'^\| ((?:skills|pilot)/[^ |]+) \| ([a-f0-9]{40}) \|$', sources, re.M))
assert len(base) == 31
for path, expected in base.items():
    assert blob(Path(path).read_bytes()) == expected, path
answers = read('pilot/TASK-006A/answer-key.md')
for code, case, expected in queue:
    folder = next(Path('skills').glob(code + '-*'))
    prompt = block(split(read(next((folder / 'tests').glob('prompts*.md'))))[case])
    assert digest(prompt) == expected
    assert any(row.startswith(f'| {code} | {case} |') and row.endswith(f'| {expected} |')
               for row in read(here.parent / 'web-009a/queue.md').splitlines())
    assert f'| {case} |' in answers.split('## ' + code)[1].split('## SK')[0]
    if code == 'SK05':
        assert (here / 'sk05' / (case + '.txt')).read_bytes() == prompt.encode()

runs = re.findall(r'^\| (SK0\d) \| (T\d\d) \| .*?/blob/(\w{40})/([^)]+)\) \| (\w{40}) \| (\d) \|', index, re.M)
assert len(runs) == len({r[2] for r in runs}) == 29
keys = [(s,t) for s,t,*_ in runs if (s,t) != ('SK03','T07')]
assert len(keys) == 28 and set(keys) == {(s,t) for s,t,_ in queue if s != 'SK05'}
assert {k for k in keys if keys.count(k)>1} == {('SK01','T09'), ('SK03','T04'), ('SK04','T04'), ('SK04','T11')}
assert json.loads(read('website/vercel.json'))['git']['deploymentEnabled']['codex/web-009b-evidence-reconciliation'] is False
print('31 pinned base files, 31 case hashes, 29 log entries including one outside queue, 7 SK05 inputs')
for case in ('T13','T11'):
    data = (here/'fix03'/(case+'.txt')).read_bytes()
    assert f'| a7e9f929517ff5efd53de8e4c4dde6f566ebd7f7 | {case} |' in sources
    assert sha256(data).hexdigest() in next(line for line in sources.splitlines()
        if line.startswith(f'| a7e9f929517ff5efd53de8e4c4dde6f566ebd7f7 | {case} |'))
if '--history' not in sys.argv:
    sys.exit()


cache = None
if '--cache' in sys.argv:
    cache = Path(sys.argv[sys.argv.index('--cache')+1])
    pins = json.loads(read(cache/'pins.json'))


def git(rev, path):
    if cache:
        key = pins[rev][path]
        data = (cache/key).read_bytes()
        assert blob(data) == key
        return data
    return subprocess.check_output(['git', 'show', rev + ':' + path])


for code, case, rev, path, expected, refs in runs:
    log = git(rev, path)
    assert blob(log) == expected and code in path
    section = log.decode().rsplit('## ' + case + ' ', 1)
    assert len(section) == 2
    hashes = set(re.findall(r'\b[a-f0-9]{40}\b', section[1].split('\n## ')[0]))
    assert len(hashes) == int(refs) and hashes <= set(base.values())
    if cache:  # GitHub trees checked separately against base before exporting the cache
        continue
    tree = subprocess.check_output(['git','ls-tree','-r',rev]).decode().splitlines()
    entries = {line.split('\t')[1]:line.split()[2] for line in tree}
    assert all(entries[p] == v for p,v in base.items())

skill = 'skills/SK04-so-hoa-trich-xuat/'
revs = ["e1d077b03c284f00504ea4b71ddbf4aaf0cbe912","45326ac3c72c1b914ea1e26166fcf05d976fe8b4","c8d6e0381ed13e896f8174f17fac83f1f5702e37","d73c9eedecfc63ba43a8ac41f23b4808c699b24e","a7e9f929517ff5efd53de8e4c4dde6f566ebd7f7"]
for rev in revs:
    def at(name):
        return git(rev, skill + name).decode()
    core = core_of(at('quickstart.md'))
    assert core in at('SKILL.md')
    prompts = split(at('tests/prompts-free.md'))
    assert len(prompts) == (19 if rev == revs[0] else 24)
    assert all(block(v).startswith(core) for v in prompts.values())
    tests = split(at('tests/TEST-CASES.md'))
    for case in ['T13','T11']:
        prompt = block(prompts[case])
        assert block(tests[case]).strip() in prompt
        assert f'| {rev} | {case} | {digest(core)} | {digest(prompt)} | {digest(block(tests[case]))} |' in sources
        if rev == revs[-1]:
            assert (here / 'fix03' / (case + '.txt')).read_bytes() == prompt.encode()
logs = re.findall(r'^\| ((?:results|regression)[^ |]*\.md) \| (\w{40}) \|$', sources, re.M)
assert len(logs) == 5
for name, expected in logs:
    assert blob(git(revs[-1],skill+'tests/'+name)) == expected
for sub in ['', 'variant-pre-fix01/']:
    folder = skill + 'tests/fixtures/t23-b/' + sub
    files = json.loads(git(revs[-1], folder+'manifest.json'))['files']
    assert len(files) == (7 if sub else 10)
    for name, spec in files.items():
        data = git(revs[-1],folder+name)
        assert sha256(data).hexdigest() == spec['sha256'] and len(data) == spec['size_bytes']
        assert blob(data) == spec['git_blob_sha']
print('History verified including SK04 revisions and both Unicode manifests')
