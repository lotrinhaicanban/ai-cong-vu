"""Build isolated candidates from immutable training sources. Run from repository root."""
from pathlib import Path
from hashlib import sha256
from tempfile import TemporaryDirectory
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED
import json
import re
import subprocess

ROOT = Path(__file__).resolve().parent


def digest(data):
    return sha256(data).hexdigest()


def write(path, data):
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_bytes(data.encode() if isinstance(data, str) else data)


def pack(files, slug, target):
    target.parent.mkdir(parents=True, exist_ok=True)
    with ZipFile(target, 'w') as archive:
        for name, value in sorted(files.items()):
            for link in re.findall(r'\]\(([^)#]+)', value):
                if not link.startswith('https://'):
                    assert (Path(name).parent / link).as_posix() in files, (name, link)
            info = ZipInfo(slug + '/' + name)
            archive.writestr(info, value.encode(), compress_type=ZIP_DEFLATED)
    with TemporaryDirectory() as tmp, ZipFile(target) as archive:
        assert archive.testzip() is None
        archive.extractall(tmp)
        for name, value in files.items():
            assert (Path(tmp)/slug/name).read_bytes() == value.encode()
        subprocess.run(['skills-ref', 'validate', str(Path(tmp)/slug)], check=True)


def read(path):
    return path.read_text(encoding='utf8')


def candidate(change):
    code = change.stem
    folder = next(Path('skills').glob(code + '-*'))
    slug = folder.name.lower()
    version, parts = read(change).strip().split('\n', 1)
    rule, fields, checks = parts.split('\n---\n')
    quick = read(folder/'quickstart.md')
    old = re.search(r'v(\d+\.\d+)', quick)[1]
    core = quick.split('## Hướng dẫn tự chứa')[1].split('## Phiếu nhập')[0].strip()
    updated = core + '\n' + rule
    dest = ROOT/'candidates'/code/('v'+version)
    files = {}
    for path in [folder/name for name in ('SKILL.md','quickstart.md','checklist.md','templates/input.md','templates/draft.md')]:
        name = path.relative_to(folder).as_posix()
        data = read(path).replace('v'+old, 'v'+version)
        if name in ('SKILL.md','quickstart.md'):
            assert data.count(core) == 1
            data = data.replace(core,updated)
        if name == 'SKILL.md':
            data = data.split('## Tài liệu theo nhu cầu')[0].replace('version: "'+old+'"','version: "'+version+'"')
            data += '\n## Tài liệu\n[Nhập](templates/input.md) · [Khung](templates/draft.md) · [Tự kiểm](checklist.md) · [Hướng dẫn](quickstart.md)\n\nỨng viên đào tạo, chưa nghiệm thu. Người phụ trách đối chiếu nguồn, mẫu, thẩm quyền và duyệt trước sử dụng.\n'
        elif name == 'quickstart.md':
            data = data.replace('[Ví dụ](examples/demo.md)', 'Ghi riêng nhận xét về từng trang')
            data = data.replace('## Sau khi nhận',fields+'\n## Sau khi nhận')
            data = re.sub(r'\[([^\]]+)\]\(references/[^)]+\)',r'\1 (xem hướng dẫn ngoài gói)',data)
        else:
            data += '\n## Bổ sung v'+version+'\n'+(fields if name.endswith('input.md') else checks)+'\n'
        files[name] = data
    source = next((folder/'tests').glob('prompts*.md'))
    original = read(source)
    assert original.count(core) == 14
    batch = original.replace(core,updated).replace('v'+old,'v'+version)
    assert batch.replace(updated,core).replace('v'+version,'v'+old) == original
    write(dest/source.name,batch)
    write(dest/'quickstart.md',files['quickstart.md'])
    pack(files,slug,dest/'skill.zip')
    manifest = dict(code=code, version=version, base=old, status='draft', regression='NOT RUN',
                    source=digest(original.encode()), core=digest(updated.encode()),
                    files={k:digest(v.encode()) for k,v in files.items()},
                    prompts=digest(batch.encode()), archive=digest((dest/'skill.zip').read_bytes()))
    write(dest/'manifest.json',json.dumps(manifest,indent=2)+'\n')
    print(code,version, '14 prompts, inputs and criteria preserved')


if __name__ == '__main__':
    if not __debug__:
        raise SystemExit('Do not disable assertions')
    for path in sorted((ROOT/'changes').glob('SK*.md')):
        candidate(path)
