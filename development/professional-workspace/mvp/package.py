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
           'tests/test_runner.py','tests/make_cases.py','tests/test_contract.cjs','tests/test_ui.cjs',
           'office_export.py','office_launcher.py','EXPORT-OFFICE.cmd','requirements-office.txt','office/model.py','office/render.py','office/render-word.ps1','tests/test_office.py','tests/qa_office.py',
           'workflow.py','workflow_office.py','workflow_session.py','workflow_launcher.py','WORKFLOW.cmd','tests/test_workflow.py','tests/qa_workflow.py','QA-READINESS.cmd','tests/qa_readiness.py','tests/test_readiness.py',
           'pilot.py','pilot_launcher.py','pilot_cli.py','PILOT.cmd','PILOT-CLI.cmd','tests/test_pilot.py','tests/qa_pilot.py'}
    for x in allow:names[(d/x).as_posix()]=(m/x).read_bytes()
    names['development/professional-workspace/catalog.json']=(root/'development/professional-workspace/catalog.json').read_bytes()
    for t in reg['tasks']:
        if t['mode']!='OFFLINE_CANDIDATE':continue
        for rel,sha in {**t['engine_files'],t['fixture']:t['fixture_hash']}.items():
            raw=(root/rel).read_bytes()
            assert hashlib.sha256(raw).hexdigest()==sha,rel
            names[rel]=raw
    office=(root/'development/office.py').read_bytes()
    assert hashlib.sha256(office).hexdigest()=='f505c789717d9b7b98717d554d69dfbe6bb6e0f7f0ea3332416b2133eacc024f'
    names['development/office.py']=office
    for rel,sha in {'development/sk07-professional/import_sk06.py':'1ba58ee2ec3f0c96fc1c69ec984da353158129e01b88c792e1cadec2bc73e771','development/sk07-professional/fixtures/plan-base.json':'29773a5ff9f2e8ef5a03a355a688b439707dda576447f18cd487482ba2e1bea8'}.items():
        raw=(root/rel).read_bytes();assert hashlib.sha256(raw).hexdigest()==sha,rel;names[rel]=raw
    for name in ('START-WORKSPACE.cmd','RUN-REQUEST.cmd','EXPORT-OFFICE.cmd','WORKFLOW.cmd','QA-READINESS.cmd','PILOT.cmd','PILOT-CLI.cmd'):
        names[name]=('@echo off\r\ncall "%~dp0development\\professional-workspace\\mvp\\'+name+'"\r\n').encode()
    names['START-HERE.md']=(m/'README.md').read_bytes()
    for x in ['qa','handover','architecture','security']:
        name=f'research/TASK-WEB-015B-{x}.md';names[name]=(root/name).read_bytes()
    for x in ['qa','handover','architecture','security','qa-results.json']:
        name=f'research/TASK-WEB-015C-{x}' + ('' if x.endswith('.json') else '.md');names[name]=(root/name).read_bytes()
    for x in ['qa','handover','architecture','security','qa-results.json']:
        name=f'research/TASK-WEB-015D-{x}'+('' if x.endswith('.json') else '.md');names[name]=(root/name).read_bytes()
    for x in ['qa','handover','acceptance','uat','qa-results.json']:
        name=f'research/TASK-WEB-015E-{x}'+('' if x.endswith('.json') else '.md');names[name]=(root/name).read_bytes()
    for x in ['design','qa','uat','integration','handover','qa-results.json']:
        name=f'research/TASK-WEB-016A-{x}'+('' if x.endswith('.json') else '.md');names[name]=(root/name).read_bytes()
    assert not any('sk04-' in k.lower() for k in names)
    names['SHA256-MANIFEST.json']=(json.dumps({k:hashlib.sha256(v).hexdigest() for k,v in sorted(names.items())},indent=2)+'\n').encode()
    with zipfile.ZipFile(out,'w',compression=zipfile.ZIP_DEFLATED,compresslevel=9) as z:
        for n,b in sorted(names.items()):
            info=zipfile.ZipInfo(n,date_time=(2026,12,17,0,0,0));info.compress_type=zipfile.ZIP_DEFLATED;info.external_attr=0o100644<<16;z.writestr(info,b)
    return len(names)
if __name__=='__main__':
    p=argparse.ArgumentParser();p.add_argument('--root',type=Path,default=ROOT);p.add_argument('--out',required=True,type=Path);a=p.parse_args();print('ZIP entries:',build(a.root,a.out))
