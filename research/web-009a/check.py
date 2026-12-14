"""Offline audit of the pinned Free batch. No model calls or result writes."""
from pathlib import Path
from hashlib import sha256
import re

root = Path(__file__).resolve().parents[2]
pilot = root / 'pilot'
audit = Path(__file__).parent


def read(path):
    return path.read_text(encoding='utf-8')


def blocks(text):
    return re.findall(r'^```text\n(.*?)^```', text, re.M | re.S)


def sections(text):
    return {part[:3]: part for part in re.split(r'^## (?=T\d\d)', text, flags=re.M)[1:]}


selected = read(pilot / 'teaching-priority-tests.md')
answers = read(pilot / 'TASK-006A/answer-key.md')
ids = [f'T{i:02}' for i in range(1, 16)]
rows = []
for folder in sorted((root / 'skills').glob('SK0*')):
    code = folder.name[:4]
    tests = folder / 'tests'
    core = read(folder / 'quickstart.md').split('## Hướng dẫn tự chứa')[1].split('## Phiếu nhập')[0].strip()
    assert core in read(folder / 'SKILL.md')
    cases = read(tests / 'TEST-CASES.md')
    prompts = next(tests.glob('prompts*.md'))
    parts = sections(read(prompts))
    first = code == 'SK01'
    assert list(parts) == (ids if first else ids[:-1])
    assert (re.findall(r'^\| (T\d\d) \|', cases, re.M) if first else list(sections(cases))) == ids
    key = answers.split('## ' + code)[1].split('## SK')[0]
    batch = re.findall(r'T\d\d', next(line for line in selected.splitlines() if line.startswith('| ' + code)))
    for case in ids:
        assert '| ' + case + ' |' in key
        if case == 'T15':
            continue
        prompt = blocks(parts[case])[0]
        data = blocks(parts[case])[1] if first else blocks(sections(cases)[case])[0]
        assert prompt.startswith(core) and data.strip() in prompt, (code, case)
        assert not re.search(r'Kỳ vọng:|Tiêu chí người chấm|Đáp án', prompt)
        if case not in batch or (first and case in ['T01','T03','T04','T05','T06']):
            continue
        if first:
            assert read(audit / (case + '.txt')) == prompt
        rows.append((code, case, sha256(prompt.encode()).hexdigest()))
    print(code, len(batch), 'priority cases, 14 Free blocks checked')
assert len(rows) == 31
for code, case, digest in rows:
    assert f'| {code} | {case} |' in read(audit / 'queue.md') and digest in read(audit / 'queue.md')
fixtures = pilot / 'TASK-006A/fixtures'
for name in ['f04.png', 'f05.docx', 'f05.pdf']:
    data = (fixtures / name).read_bytes()
    assert f'({name}) | {len(data)} | {sha256(data).hexdigest()} |' in read(fixtures / 'manifest.md')
print('31 queue entries, 4 isolated SK01 prompts and 3 fixture hashes checked')
