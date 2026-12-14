from pathlib import Path
import sys,json
ROOT=Path(__file__).resolve().parent
sys.path.insert(0,str(ROOT.parent))
from build import pack,digest,write,read

def build(dest):
    p=ROOT/'recovery'
    t=read(p/'T11.txt')
    assert digest(t.encode())=='c28ba247a06da82f6bb1073d2106fbb38c7d7f46440043b407f26dbf3b3c617a'
    base=t.replace('giả lập hoặc công khai được phép đào tạo','giả lập được phép đào tạo').split('\n\n')[0].replace('GATE 02','GATE 02-X')
    assert base.endswith('thực tế.') and '--- NGUỒN' not in base
    core=read(ROOT/'rules.md')+'\n'+base+'\n'
    files={'templates/input.md':read(ROOT/'input.md'),'templates/output.md':base[base.index('OUTPUT CONTRACT —'):]+'\n',
           'references/data.md':base[base.index('GATE 03A'):base.index('OUTPUT CONTRACT —')],
           'platforms.md':read(ROOT/'platforms.md'),'checklist.md':'# Kiểm trước bàn giao\n'+base.split('\nE. ')[-1]+'\n'}
    files['quickstart.md']=core+'\n'+files['templates/input.md']
    files['SKILL.md']='''---
name: sk04-so-hoa-trich-xuat
description: Trích xuất và kiểm tra bảng dữ liệu giả lập có quyền, ghi nguồn và cách ly rủi ro TSV. Không dùng hồ sơ thật.
metadata:
  version: "0.4"
  status: "draft"
---
'''+core+'\n'+' · '.join(f'[{k}]({k})' for k in files)+'\n'
    for name,text in files.items():
        write(dest/name,text)
    pack(files,'sk04-so-hoa-trich-xuat',dest/'skill.zip')
    manifest=dict(status='draft',distribution=False,core=digest(core.encode()),files={k:digest(v.encode()) for k,v in files.items()},archive=digest((dest/'skill.zip').read_bytes()))
    write(dest/'manifest.json',json.dumps(manifest,indent=2)+'\n')

if __name__=='__main__':
    build(ROOT/'private-v0.4')
