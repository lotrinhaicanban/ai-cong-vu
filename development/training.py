"""Rebuild public training bundles only from the five pinned baseline Skills."""
from build import Path, json, read, write, digest, pack, re

if not __debug__:
    raise SystemExit('Assertions required')
site = Path('website')
dest = site/'public/toolkit'
hashes = {}
for n, item in enumerate(json.loads(read(site/'content/skills.json')),1):
    code = f'SK{n:02}'
    slug = item['slug']
    assert slug.startswith(code.lower()+'-')
    folder = Path('skills')/(code + slug[4:])
    quick = read(folder/'quickstart.md')
    assert quick == item['prompt']
    prompt = quick.split('## Hướng dẫn tự chứa')[1].split('## Sau khi nhận')[0].strip()+'\n'
    form = read(folder/'templates/input.md')
    skill = read(folder/'SKILL.md').split('## Tài liệu theo nhu cầu')[0]
    assert prompt.split('## Phiếu nhập')[0].strip() in skill
    skill += '\n## Đào tạo · Chưa nghiệm thu\n[Phiếu nhập](templates/input.md) · [Khung](templates/draft.md) · [Tự kiểm](checklist.md) · [Hướng dẫn](README.md)\n'
    usage = read(Path('development/training-guide.md'))
    if code == 'SK04':
        caution = 'Chỉ dùng bản chép giả lập đã xác nhận quyền. Không nhập TSV vào Excel hoặc chuyển dữ liệu thật. Chưa nghiệm thu an toàn.\n'
        skill += caution
        usage += '\n'+caution
        prompt = caution + '\n'+prompt
    files = {'SKILL.md':skill,'templates/input.md':form,'templates/draft.md':read(folder/'templates/draft.md'),
             'checklist.md':read(folder/'checklist.md'),'README.md':usage,'prompt.txt':prompt}
    for value in files.values():
        assert not re.search(r'(?i)answer-key|đáp án|/tests/|/pilot/|T\d\d\b|results\.md|giáo án|FIX03',value)
    prefix = code.lower()
    pack(files,slug,dest/(prefix+'.zip'))
    write(dest/(prefix+'-prompt.txt'),prompt)
    write(dest/(prefix+'-form.md'),form)
    for path in sorted(dest.glob(prefix+'*')):
        assert path.name in (prefix+'.zip',prefix+'-prompt.txt',prefix+'-form.md')
        hashes[path.name]=digest(path.read_bytes())
assert len(hashes)==15
write(site/'scripts/toolkit-hashes.json',json.dumps(hashes,indent=2,sort_keys=True)+'\n')
