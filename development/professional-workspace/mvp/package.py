"""Create reproducible internal standalone ZIP; no SK04 assets or histories."""
import argparse,hashlib,json,zipfile
from pathlib import Path
HERE=Path(__file__).resolve().parent
ROOT=HERE.parents[2]
def build(root,out):
    d=Path('development/professional-workspace/mvp')
    m=root/d
    reg=json.loads((m/'registry.json').read_text(encoding='utf8'));names={}
    allow={'build_registry.py','registry.json','runner.py','launcher.py','generate.py','README.md','WORKSPACE.html',
           'RUN-REQUEST.cmd','START-WORKSPACE.cmd','package.py','ui/contract.js','ui/app.js','ui/template.html',
           'tests/test_runner.py','tests/make_cases.py','tests/test_contract.cjs','tests/test_ui.cjs'}
    for x in allow:names[(d/x).as_posix()]=(m/x).read_bytes()
    names['development/professional-workspace/catalog.json']=(root/'development/professional-workspace/catalog.json').read_bytes()
    for t in reg['tasks']:
        if t['mode']!='OFFLINE_CANDIDATE':continue
        for rel,sha in {**t['engine_files'],t['fixture']:t['fixture_hash']}.items():
            raw=(root/rel).read_bytes()
            assert hashlib.sha256(raw).hexdigest()==sha,rel
            names[rel]=raw
    for name in ('START-WORKSPACE.cmd','RUN-REQUEST.cmd'):
        names[name]=('@echo off\r\ncall "%~dp0development\\professional-workspace\\mvp\\'+name+'"\r\n').encode()
    names['START-HERE.md']=(m/'README.md').read_bytes()
    for x in ['qa','handover','architecture','security']:
        name=f'research/TASK-WEB-015B-{x}.md';names[name]=(root/name).read_bytes()
    assert not any('sk04-' in k.lower() for k in names)
    names['SHA256-MANIFEST.json']=(json.dumps({k:hashlib.sha256(v).hexdigest() for k,v in sorted(names.items())},indent=2)+'\n').encode()
    with zipfile.ZipFile(out,'w',compression=zipfile.ZIP_DEFLATED,compresslevel=9) as z:
        for n,b in sorted(names.items()):
            info=zipfile.ZipInfo(n,date_time=(2026,12,16,0,0,0));info.compress_type=zipfile.ZIP_DEFLATED;info.external_attr=0o100644<<16;z.writestr(info,b)
    return len(names)
if __name__=='__main__':
    p=argparse.ArgumentParser();p.add_argument('--root',type=Path,default=ROOT);p.add_argument('--out',required=True,type=Path);a=p.parse_args();print('ZIP entries:',build(a.root,a.out))
