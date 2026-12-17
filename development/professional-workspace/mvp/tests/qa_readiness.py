"""WEB-015E local technical audit; no release decision and no AI calls."""
import argparse,json,sys,subprocess,shutil,time
from pathlib import Path
MVP=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(MVP))
import runner as r,office_export as o,workflow as w,workflow_office as wo

EXPECTED={'meeting':(4,3,'DRAFT_COMPLETE'),'dossier':(3,2,'DRAFT_COMPLETE'),
          'source-dossier':(2,1,'DRAFT_COMPLETE'),'source':(1,0,'BLOCKED_ROUTE'),'report':(0,0,'BLOCKED_ROUTE')}
def local_dir(path):
    p=r.local_path(path).absolute()
    r.need(p.is_dir() and not any(x.is_symlink() for x in (p,*p.parents)),'QA_DIR')
    return p
def read_model(path,expected,manifest):
    r.need(r.read_limited(path/'report.json',r.MAX_RESULT)==r.canon(expected),'QA_REPORT_REPLAY')
    r.need(manifest['task_id']==expected['task_id'] and manifest['source_result_sha256']==expected['result_sha256']
           and manifest['source_input_sha256']==expected['input_sha256'] and manifest['run_id']==expected['run_id']
           and manifest['method']=='OFFLINE' and manifest['release_authorized'] is False and manifest['review_required'] is True,'QA_BINDING')
    o.guard_zip(path/'du-thao.docx');o.guard_zip(path/'so-lieu.xlsx')
    checks=dict(docx_cells=o.render.verify_docx(expected,path/'du-thao.docx'),
                xlsx_cells=o.render.verify_xlsx(expected,path/'so-lieu.xlsx'),
                pdf=o.render.verify_pdf(expected,path/'du-thao.pdf'))
    r.need(checks==manifest['checks'],'QA_CHECKS')
    return dict(docx_cells=checks['docx_cells'],xlsx_cells=checks['xlsx_cells'],pdf_pages=checks['pdf']['pages'])
def audit(office_run,workflow_run,confirmed):
    w.gate(confirmed);a=local_dir(office_run);b=local_dir(workflow_run)
    reg=r.registry()
    tasks=[t for t in reg['tasks'] if t['mode']=='OFFLINE_CANDIDATE']
    r.need(len(tasks)==30 and len(reg['tasks'])==36 and all(t['skill']!='SK04' for t in reg['tasks']),'QA_ROUTE_COUNT')
    r.need(reg['release_authorized'] is False and next(x for x in reg['skills'] if x['id']=='SK04')['route_mode']=='BLOCKED_RECOVERY','QA_LOCK')
    names={t['id'].replace(':','-') for t in tasks}
    r.need({p.name for p in local_dir(a/'packs').iterdir()}==names and {p.name for p in local_dir(a/'results').iterdir()}=={n+'.json' for n in names},'QA_PACKS')
    single=[]
    for t in tasks:
        name=t['id'].replace(':','-');path=local_dir(a/'packs'/name)
        env,route=o.verified(a/'results'/(name+'.json'),True)
        r.need(env['request']['task_id']==t['id'],'QA_TASK')
        m=o.verify_manifest(path);model=o.model.build(env,route)
        checks=read_model(path,model,m)
        single.append(dict(task=t['id'],state='TECHNICAL_OK',**checks,source_result_sha256=m['source_result_sha256'],files=m['files']))
    workflows=[]
    r.need(set(w.RECIPES)==set(EXPECTED),'QA_RECIPE_COUNT')
    r.need({p.name for p in b.iterdir() if p.is_dir()}==set(EXPECTED),'QA_RECIPE_DIRS')
    for name,(steps,edges,state) in EXPECTED.items():
        folder=local_dir(b/name)
        if not steps:
            r.need(not list(folder.iterdir()),'QA_BLOCKED_HAS_OUTPUT')
            try:w.start(name,'0'*32,True,review_mode='QA_SYNTHETIC')
            except r.Block as e:r.need(str(e)=='NOT_CONNECTED','QA_BLOCK_REASON')
            else:raise r.Block('QA_UNEXPECTED_ROUTE')
            workflows.append(dict(recipe=name,steps=0,edges=0,state=state,packs=[]));continue
        r.need({p.name for p in folder.iterdir()}=={'office'}|{f'job-{i:02d}.json' for i in range(1,steps+1)},'QA_SNAPSHOT_LIST')
        job=w.load(folder/f'job-{steps:02d}.json',True)
        r.need(job['recipe_id']==name and len(job['steps'])==steps and job['state']==state and job['review_mode']=='QA_SYNTHETIC','QA_JOB_STATE')
        for i in range(1,steps+1):
            old=w.load(folder/f'job-{i:02d}.json',True)
            r.need(old['job_id']==job['job_id'] and old['steps']==job['steps'][:i] and old['review_mode']=='QA_SYNTHETIC','QA_PREFIX')
        dest=local_dir(folder/'office');manifest=wo.verify_bundle(dest)
        r.need((dest/'job.json').read_bytes()==r.canon(job),'QA_JOB_BINDING')
        models={'tong-hop':wo.summary(job),**{f'buoc-{i+1:02d}':wo.step_model(job,s,reg) for i,s in enumerate(job['steps'])}}
        packs=[]
        for pname,model in models.items():
            m=manifest['packs'][pname];checks=read_model(dest/pname,model,m)
            packs.append(dict(pack=pname,**checks,files=m['files']))
        workflows.append(dict(recipe=name,steps=steps,edges=edges,state=state,queue=len(job['queue']),job_sha256=job['job_sha256'],packs=packs))
    allpacks=single+[p for x in workflows for p in x['packs']]
    return dict(schema='AICV-015E-TECHNICAL-AUDIT-1',method='OFFLINE',release_authorized=False,ai_api_requests=0,
        acceptance='NOT_GRANTED',single=single,workflows=workflows,
        totals=dict(single=len(single),recipes=len(workflows),steps=sum(x['steps'] for x in workflows),edges=sum(x['edges'] for x in workflows),
            packs=len(allpacks),office_files=3*len(allpacks),**{k:sum(x[k] for x in allpacks) for k in ('docx_cells','xlsx_cells','pdf_pages')}))
def run_suite(out,renderer):
    logs=out/'logs';logs.mkdir()
    runs=[]
    def command(name,argv,required=True):
        begin=time.monotonic()
        with (logs/(name+'.txt')).open('xb') as stream:
            p=subprocess.run(argv,cwd=MVP,stdout=stream,stderr=subprocess.STDOUT,timeout=900,check=False)
        runs.append(dict(check=name,exit_code=p.returncode,elapsed_seconds=round(time.monotonic()-begin,2),state='TECHNICAL_OK' if p.returncode==0 else 'ERROR'))
        if required:r.need(p.returncode==0,'QA_SUBPROCESS_'+name.upper().replace('-','_'))
    cmd=[sys.executable,'-B']
    command('unit',cmd+['-m','unittest','discover','-s','tests','-p','test_*.py','-v'])
    if shutil.which('node'):
        command('make-cases',cmd+['tests/make_cases.py',str(out/'cases')])
        command('contract',['node','tests/test_contract.cjs',str(out/'cases')])
        command('ui-mock',['node','tests/test_ui.cjs',str(out/'cases')])
    else:runs.append(dict(check='js-mock-and-contract',state='NOT_RUN_NODE_MISSING'))
    command('office',cmd+['tests/qa_office.py','--out',str(out/'office'),'--renderer',renderer])
    command('workflow',cmd+['tests/qa_workflow.py','--out',str(out/'workflow'),'--renderer',renderer])
    data=audit(out/'office',out/'workflow',True);data['runs']=runs
    return data
def main(argv=None):
    p=argparse.ArgumentParser(description='QA kỹ thuật giả lập; không phê duyệt phát hành.')
    p.add_argument('--confirm-synthetic',action='store_true');p.add_argument('--out',type=Path,required=True)
    p.add_argument('--office-run',type=Path);p.add_argument('--workflow-run',type=Path)
    p.add_argument('--renderer',choices=['auto','word','libreoffice'],default='auto')
    a=p.parse_args(argv)
    try:
        w.gate(a.confirm_synthetic)
        dest=r.local_path(a.out).absolute();local_dir(dest.parent)
        r.need(not dest.exists() and not dest.is_symlink(),'OUTPUT_EXISTS')
        r.need(bool(a.office_run)==bool(a.workflow_run),'QA_PAIR')
        dest.mkdir()
        if a.office_run:result=audit(a.office_run,a.workflow_run,True)
        else:result=run_suite(dest,a.renderer)
        r.save_new(result,dest/'readiness-audit.json')
        print('TECHNICAL_OK — RELEASE NOT GRANTED',result['totals']);return 0
    except r.Block as e:print('STOP:',str(e));return 2
    except (OSError,subprocess.SubprocessError,ValueError,KeyError,TypeError):print('STOP: QA_INPUT_OR_ENVIRONMENT');return 2
if __name__=='__main__':sys.exit(main())
