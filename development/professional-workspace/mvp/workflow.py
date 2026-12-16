"""WEB-015D: local synthetic-only workflow, immutable replayable snapshots.

D envelopes intentionally differ from B. Only the fixed recipes and pinned
mappers below can derive engine inputs; there is no generic file/task adapter.
"""
import argparse,copy,json,os,re,subprocess,sys,tempfile,uuid
from pathlib import Path
import runner as r

SCHEMA='AICV-015D-JOB-1'
STEP='AICV-015D-STEP-1'
REVIEW='AICV-015D-REVIEW-1'
VERSION='0.3'
MAX_JOB=16*1024*1024
RECIPES={
 'meeting':('Giao ban → theo dõi việc',['SK06:minutes','SK06:action-handoff','SK07:tracker','SK10:clarify']),
 'report':('Số liệu → báo cáo → công văn',['SK02:report','SK01:letter','SK05:inspect']),
 'dossier':('Nhận hồ sơ → đối chiếu → xác nhận',['SK09:compare','SK09:handover','SK10:acknowledge']),
 'source':('Đối chiếu nguồn → tóm tắt → hỏi lại',['SK08:claim-check','SK03:summary','SK10:clarify']),
 'source-dossier':('Danh mục nguồn → hồ sơ tham khảo',['SK08:source-list','SK09:inventory']),
}
EDGES={
 ('SK06:minutes','SK06:action-handoff'):'SAME_MEETING',
 ('SK06:action-handoff','SK07:tracker'):'PINNED_SK06_SK07',
 ('SK07:tracker','SK10:clarify'):'MISSING_FIELDS_ONLY',
 ('SK09:compare','SK09:handover'):'SAME_DOSSIER',
 ('SK09:handover','SK10:acknowledge'):'DECLARED_RECEIPT_COUNT',
 ('SK08:source-list','SK09:inventory'):'REFERENCE_EXPECTED_ONLY',
 ('SK02:report','SK01:letter'):'BLOCKED_LEGACY',
 ('SK01:letter','SK05:inspect'):'BLOCKED_FIXTURE_ONLY',
 ('SK08:claim-check','SK03:summary'):'BLOCKED_SK03_DEBT',
 ('SK03:summary','SK10:clarify'):'BLOCKED_SK03_DEBT',
}
ADAPTER='development/sk07-professional/import_sk06.py'
BASE='development/sk07-professional/fixtures/plan-base.json'
PINS={ADAPTER:'1ba58ee2ec3f0c96fc1c69ec984da353158129e01b88c792e1cadec2bc73e771',
      BASE:'29773a5ff9f2e8ef5a03a355a688b439707dda576447f18cd487482ba2e1bea8'}
CHECKS=('source','facts','scope','draft')
REVIEW_MODES=('OPERATOR_DECLARATION','QA_SYNTHETIC')
LIMITS=['Dự thảo đào tạo, chưa nghiệm thu, không phát hành.',
        'Chỉ mẫu giả lập đã ghim; xác nhận là khai báo, không xác minh thẩm quyền hoặc danh tính.']
def hash_obj(x):return r.sha(r.canon(x))
def sealed(obj,key):
    return {**obj,key:hash_obj(obj)}
def check_seal(obj,key,code):
    r.need(isinstance(obj,dict) and isinstance(obj.get(key),str) and obj[key]==hash_obj({k:v for k,v in obj.items() if k!=key}),code)
def gate(confirmed):
    r.need(confirmed is True,'OPERATOR_PERMISSION')
def id32(s):
    r.need(isinstance(s,str) and re.fullmatch(r'[a-f0-9]{32}',s) is not None,'JOB_ID');return s
def task_route(reg,task):
    return r.route(reg,task)
def edge_policy(source,target):
    r.need(isinstance(source,str) and isinstance(target,str),'EDGE')
    r.need(not any(x.upper().startswith('SK04') for x in (source,target)),'BLOCKED_RECOVERY')
    r.need((source,target) in EDGES,'UNKNOWN_EDGE')
    return EDGES[source,target]
def recipe(name):
    r.need(isinstance(name,str) and name in RECIPES,'UNKNOWN_RECIPE')
    title,steps=RECIPES[name]
    r.need(not any(s.startswith('SK04') for s in steps),'BLOCKED_RECOVERY')
    return title,steps
def fixture(reg,tid,root):
    route=task_route(reg,tid);return r.parse(r.pinned(root,route['fixture'],route['fixture_hash']))
def obj_of(step):
    return r.parse(next(a['text'].encode() for a in step['artifacts'] if a['name']=='result.json'))
def doc_of(step):
    return r.parse(step['input_json'].encode())
def step_id(job_id,index):
    return r.sha((job_id+':'+str(index)).encode())[:32]
def safe_env():
    return {k:os.environ[k] for k in ('SystemRoot','WINDIR','TEMP','TMP','TMPDIR') if k in os.environ}
def run_proc(argv,tmp):
    try:p=subprocess.run(argv,cwd=tmp,env=safe_env(),shell=False,capture_output=True,timeout=20)
    except subprocess.TimeoutExpired:raise r.Block('ENGINE_TIMEOUT') from None
    r.need(p.returncode==0,'ENGINE_CLARIFY_OR_ERROR')
def pinned_scripts(root,route,folder):
    r.need(hash_obj(route['engine_files'])==route['engine_hash'],'ENGINE_PIN')
    folder.mkdir(parents=True,exist_ok=True)
    for rel,d in route['engine_files'].items():
        (folder/Path(rel).name).write_bytes(r.pinned(root,rel,d))
def run_derived(doc,route,root):
    r.need(doc.get('permitted') is True and doc.get('scope')=='synthetic-only' and doc.get('suspected_sensitive') is False and doc.get('schema')=='AICV-'+route['skill']+'-1','DERIVED_GATE')
    raw=r.canon(doc);r.need(len(raw)<=r.MAX_FILE,'DERIVED_LIMIT')
    with tempfile.TemporaryDirectory(prefix='aicv-015d-') as t:
        tmp=Path(t);pinned_scripts(root,route,tmp);inp=tmp/'input.json';inp.write_bytes(raw);out=tmp/'out'
        argv=[sys.executable,'-E','-s','-S','-B','-X','utf8',str(tmp/Path(route['entry']).name),'--confirm-synthetic']
        if route['skill']=='SK06':argv+=['run']
        argv+=[str(inp)]
        if route['skill']!='SK10':argv+=['--task',route['task']]
        argv+=['--out',str(out)];run_proc(argv,tmp)
        obj,arts=r.verify_engine_output(out,route)
    return obj,arts
def step(job_id,index,tid,reg,root,doc=None,initial_fields=None,handoff=None):
    route=task_route(reg,tid)
    rid=step_id(job_id,index)
    if doc is None:
        br=r.execute(r.make_request(tid,reg,rid,initial_fields),reg,root)
        raw=br['input_json'];doc=r.parse(raw.encode());obj=r.parse(next(a['text'].encode() for a in br['artifacts'] if a['name']=='result.json'))
        arts=br['artifacts'];bsha=br['result_sha256']
    else:
        raw=r.canon(doc).decode();obj,arts=run_derived(doc,route,root);bsha=None
    r.need(all(obj.get(k) is not True for k in ('dispatch','approved','dossier_accepted','legal_conclusion','actual_file_integrity_verified')),'NO_RELEASE_CLAIM')
    # Common projection attributes, not a B request/result. B exporter rejects this schema.
    payload=dict(schema=STEP,job_id=job_id,index=index,request=dict(run_id=rid,task_id=tid,skill_version=route['version'],
           registry_sha256=r.REGISTRY_SHA,engine_hash=route['engine_hash'],fixture_hash=route['fixture_hash']),
           input_json=raw,input_sha256=r.sha(raw.encode()),method='OFFLINE',state=obj['state'],artifacts=arts,
           source_refs=r.gather_refs([doc,obj]),review_required=True,release_authorized=False,
           source_b_result_sha256=bsha,handoff=handoff,limits=LIMITS)
    return sealed(payload,'result_sha256')
def fresh_target(reg,tid,root):
    return fixture(reg,tid,root)
def record(path,value,basis):
    return dict(target_path=path,value=value,basis=basis)
def adapter_input(source,job_id,reg,root):
    # Pinned prior adapter requires its exact fixed sample; all dates must match the quote.
    obj=obj_of(source);doc=doc_of(source)
    eligible=obj['view']['review_ready']
    r.need(len(eligible)==1 and eligible[0]['id']=='M04','ADAPTER_SELECTION_REQUIRED')
    a=eligible[0]
    r.need(a['due_text']=='16:00 ngày 20/12/2026' and a['owner']=='Tổ A','ADAPTER_LITERAL')
    rev=dict(schema='AICV-SK06-SK07-REVIEW-1',permitted=True,scope='synthetic-only',suspected_sensitive=False,
             meeting_sha256=hash_obj(doc),handoff_sha256=hash_obj(obj),
             rows=[dict(annotation_id='M04',task_id='NV-H',review_confirmed=True,due_date='2026-12-20',due_time='16:00')])
    # Invocation only AFTER the operator reviews the proposal. Files are exact pinned bytes.
    with tempfile.TemporaryDirectory(prefix='aicv-015d-adapter-') as t:
        tmp=Path(t);ap=tmp/ADAPTER;ap.parent.mkdir(parents=True)
        ap.write_bytes(r.pinned(root,ADAPTER,PINS[ADAPTER]))
        for tid in ('SK06:action-handoff','SK07:tracker'):
            route=task_route(reg,tid);pinned_scripts(root,route,tmp/Path(route['entry']).parent)
        m=tmp/'meeting.json';m.write_bytes(r.canon(doc))
        b=tmp/'base.json';b.write_bytes(r.pinned(root,BASE,PINS[BASE]))
        rv=tmp/'review.json';rv.write_bytes(r.canon(rev));out=tmp/'out'
        run_proc([sys.executable,'-E','-s','-S','-B','-X','utf8',str(ap),'--confirm-synthetic','--meeting',str(m),
                   '--base',str(b),'--review',str(rv),'--out',str(out)],tmp)
        r.need({x.name for x in out.iterdir()}=={'plan.json','import-review.json'},'ADAPTER_OUTPUT')
        target=r.parse(r.read_limited(out/'plan.json',r.MAX_FILE));receipt=r.parse(r.read_limited(out/'import-review.json',r.MAX_FILE))
        r.need(receipt['state']=='DRAFT_REVIEW' and receipt['dispatch'] is False and receipt['imported_ids']==['NV-H'] and receipt['wait_review']==['M05']
               and receipt['review_attestation_sha256']==hash_obj(rev) and receipt['handoff_sha256']==hash_obj(obj),'ADAPTER_RESULT')
    # Compare against already-pinned expected integrated fixture as second independent constraint.
    r.need(r.canon(target)==r.canon(fixture(reg,'SK07:tracker',root)),'ADAPTER_EXPECTED')
    return target,dict(adapter_review=rev,adapter_result=receipt)
def proposal(job,reg,root):
    title,steps=recipe(job['recipe_id']);i=len(job['steps'])-1
    r.need(i+1<len(steps),'WORKFLOW_COMPLETE')
    source=job['steps'][-1];a,b=steps[i:i+2]
    r.need(source['request']['task_id']==a,'SOURCE_TASK')
    kind=edge_policy(a,b);r.need(not kind.startswith('BLOCKED'),'EDGE_'+kind)
    task_route(reg,b)
    o=obj_of(source);d=doc_of(source);changes=[];held=[];target=None
    if kind=='SAME_MEETING':
        target=copy.deepcopy(d)
        changes=[record('/data','Giữ nguyên toàn bộ mẫu họp và trường đã chọn','source.input_json')]
        held=[x['id'] for x in o['view']['action_inputs'] if not x['operator_handoff_approved']]
    elif kind=='PINNED_SK06_SK07':
        items=o['view']['review_ready']
        r.need(len(items)==1 and items[0]['id']=='M04','ADAPTER_SELECTION_REQUIRED')
        item=items[0]
        changes=[record('/data/confirmed_tasks/NV-H',{'annotation_id':'M04','title':item['quote'],'owner':item['owner'],'due_date':'2026-12-20','due_time':'16:00',
                     'due_text':item['due_text'],'condition_text':item['condition_text'],'status':'unknown','ref':item['ref'],'source_sha256':item['source_sha256']},'view.review_ready/M04 + explicit normalized literal'),
                 record('/data/confirmed_tasks','Giữ plan-base đã ghim; chỉ nhập NV-H, không nhập trùng','pinned prior adapter')]
        held=[x['id'] for x in o['view']['held']]
        # Preview binds mapping and base pin, does not invoke adapter before review.
        r.pinned(root,ADAPTER,PINS[ADAPTER]);r.pinned(root,BASE,PINS[BASE])
    elif kind=='MISSING_FIELDS_ONLY':
        target=fresh_target(reg,b,root)
        fields=[]
        for item in o['view']['plan']:
            r.need(item['origin']!='SK03','SK03_DEBT')
            if item['owner'] is None:fields.append('Chủ trì của '+item['id'])
            if item['due_date'] is None:fields.append('Hạn của '+item['id'])
        r.need(0<len(fields)<=20 and len(set(fields))==len(fields),'NO_UNAMBIGUOUS_FIELDS')
        target['data']['confirmed_fields']['requested_fields']=fields
        changes=[record('/data/confirmed_fields/requested_fields',fields,'view.plan: exact missing owner/due_date'),
                 record('/data/confirmed_fields/sender','Tổ A','mẫu SK10 ghim; vai trò giả lập cần xác nhận'),
                 record('/data/confirmed_fields/recipient','Tổ B','mẫu SK10 ghim; đối tượng giả lập cần xác nhận')]
        held=[x['id'] for x in o['view']['held']]
    elif kind=='SAME_DOSSIER':
        target=copy.deepcopy(d)
        changes=[record('/data','Giữ nguyên metadata khai báo và ngày bàn giao','source.input_json')]
        held=[x['id'] for x in o['reconciliation']['missing']]
    elif kind=='DECLARED_RECEIPT_COUNT':
        target=fresh_target(reg,b,root);ids=o['handover_draft']['received_declared_ids']
        r.need(len(set(ids))==len(ids) and ids==[x['id'] for x in o['view']['inventory']],'RECEIPT_IDS')
        r.need(o['handover_draft']['real_receipt_verified'] is False and o['dossier_accepted'] is False,'NO_APPROVAL')
        f=target['data']['confirmed_fields'];f['document']='Hồ sơ '+o['dossier_id']+' (lượt nhận khai báo, kể cả trùng tên)';f['received']=len(ids)
        # Transfer date is NOT receipt date. Do not infer it.
        f.pop('date',None)
        changes=[record('/data/confirmed_fields/document',f['document'],'dossier_id + declared-entry label'),
                 record('/data/confirmed_fields/received',f['received'],'len(handover_draft.received_declared_ids)'),
                 record('/data/confirmed_fields/date',None,'không có ngày nhận đã xác nhận; không chuyển ngày bàn giao'),
                 record('/data/confirmed_fields/sender',f['sender'],'mẫu SK10 ghim; vai trò giả lập cần xác nhận'),
                 record('/data/confirmed_fields/recipient',f['recipient'],'mẫu SK10 ghim; vai trò giả lập cần xác nhận'),
                 record('/data/confirmed_fields/approval','not_reviewed','không suy chấp nhận hoặc duyệt')]
        held=list(o['handover_draft']['unchecked_ids'])+list(o['handover_draft']['missing_expected_ids'])+list(o['handover_draft']['unexpected_receipt_ids'])
    elif kind=='REFERENCE_EXPECTED_ONLY':
        rows=[];source_ids=set()
        for x in o['view']['source_register']:
            if x['source_state']!='DECLARED_METADATA_REVIEW' or not x['title']:
                held.append(x['source_id']);continue
            ev=x['evidence'];r.need(ev['location_state']=='EXACT_UNIQUE','AMBIGUOUS_SOURCE')
            rows.append(dict(name=x['title'],sha256=None,evidence={k:ev[k] for k in ('ref','source_sha256','quote')}));source_ids.add(ev['source_id'])
        r.need(rows and len({x['name'] for x in rows})==len(rows),'AMBIGUOUS_REFERENCE_NAMES')
        target=dict(schema='AICV-SK09-1',permitted=True,scope='synthetic-only',suspected_sensitive=False,
          data=dict(dossier_id='HS-REF-SK08',scope='Danh mục tham khảo đào tạo, tên nguồn khai báo; không phải tệp đã nhận',
             expected_manifest=rows,received_manifest=[],source_packet=[x for x in d['data']['source_packet'] if x['id'] in source_ids]))
        changes=[record('/data/expected_manifest',rows,'view.source_register: title, exact evidence; không chuyển hash đoạn thành hash file'),
                 record('/data/received_manifest',[],'không có bằng chứng tệp nhận'),
                 record('/data/source_packet',[x['id'] for x in target['data']['source_packet']],'original source packets unchanged')]
    else:raise r.Block('UNKNOWN_MAPPER')
    p=dict(source_task=a,target_task=b,rule=kind,source_result_sha256=source['result_sha256'],source_refs=source['source_refs'],
           mapped_fields=changes,held_ids=sorted(set(held)),target_input_sha256=hash_obj(target) if target is not None else None,
           target_engine_hash=task_route(reg,b)['engine_hash'],target_fixture_hash=task_route(reg,b)['fixture_hash'],adapter_pins=PINS if kind=='PINNED_SK06_SK07' else {},
           target_document=target,release_authorized=False)
    return sealed(p,'proposal_sha256')
def status(job):
    _,steps=recipe(job['recipe_id']);n=len(job['steps'])
    if n==len(steps):return 'DRAFT_COMPLETE'
    if n==0:return 'BLOCKED_ROUTE'
    k=edge_policy(steps[n-1],steps[n]);return 'BLOCKED_ROUTE' if k.startswith('BLOCKED') else 'WAIT_REVIEW'
def queue(job):
    _,planned=recipe(job['recipe_id']);rows=[]
    for step in job['steps']:
        o=obj_of(step);tid=step['request']['task_id'];bits=[]
        if tid=='SK06:action-handoff':bits=[(x['id'],','.join(x['reasons'])) for x in o['view']['held']]
        if tid=='SK07:tracker':bits=[(x['id'],x['reason']) for x in o['view']['held']]+[(x['id'],'MISSING_OWNER_OR_DUE') for x in o['view']['plan'] if x['owner'] is None or x['due_date'] is None]
        if tid.startswith('SK09:'):
            bits=[(x,'DECLARED_UNCHECKED') for x in o['handover_draft']['unchecked_ids']]+[(x,'MISSING_EXPECTED') for x in o['handover_draft']['missing_expected_ids']]+[(x,'UNEXPECTED_RECEIPT') for x in o['handover_draft']['unexpected_receipt_ids']]
        if tid.startswith('SK08:'):bits=[(x['source_id'],','.join(x['review_reasons'])) for x in o['source_register'] if x['review_reasons']]
        if tid.startswith('SK10:'):bits=[(x,'MISSING_DECLARATION') for x in o['missing_fields']]
        for ref,reason in bits:rows.append(dict(task=tid,item=ref,reason=reason,state='NEED_REVIEW'))
        rows.append(dict(task=tid,item=step['request']['run_id'],reason='DRAFT_HUMAN_REVIEW',state='NEED_REVIEW'))
    if len(job['steps'])<len(planned):
        rows.append(dict(task=planned[len(job['steps'])],item='next',reason=status(job),state=status(job)))
    return rows
def finish(job):
    job={k:v for k,v in job.items() if k not in ('job_sha256','state','queue')}
    job['state']=status(job);job['queue']=queue(job)
    r.need(len(r.canon(job))<MAX_JOB-200,'JOB_LIMIT')
    return sealed(job,'job_sha256')
def start(name,job_id,confirmed,fields=None,root=r.ROOT,review_mode='OPERATOR_DECLARATION'):
    gate(confirmed);id32(job_id);r.need(review_mode in REVIEW_MODES,'REVIEW_MODE');_,steps=recipe(name);reg=r.registry()
    route=task_route(reg,steps[0]) # blocked report is plan only; no job/engine files read
    fields={x['path']:x['default'] for x in route['fields']} if fields is None else fields
    s=step(job_id,0,steps[0],reg,root,initial_fields=fields)
    return finish(dict(schema=SCHEMA,version=VERSION,recipe_id=name,job_id=job_id,permission=True,scope='synthetic-only',suspected_sensitive=False,
      registry_sha256=r.REGISTRY_SHA,initial_fields=fields,review_mode=review_mode,method='OFFLINE',release_authorized=False,review_required=True,steps=[s],previous_job_sha256=None))
def make_attestation(job,p,confirmed,role,checks,review_id):
    gate(confirmed);id32(review_id);r.need(role in ('operator','reviewer','trainer'),'REVIEW_ROLE')
    r.need(isinstance(checks,dict) and set(checks)==set(CHECKS) and all(v is True for v in checks.values()),'REVIEW_INCOMPLETE')
    return sealed(dict(schema=REVIEW,review_id=review_id,job_id=job['job_id'],job_sha256=job['job_sha256'],source_result_sha256=p['source_result_sha256'],
       proposal_sha256=p['proposal_sha256'],target_task=p['target_task'],reviewer_role=role,reviewed_fields=checks,decision='REVIEW_RECORDED',
       identity_verified=False,release_authorized=False,confirmed_synthetic=True,attestation_mode=job['review_mode']),'review_sha256')
def append(job,att,reg,root):
    r.need(job['state']=='WAIT_REVIEW','NOT_WAITING_REVIEW');p=proposal(job,reg,root)
    r.need(isinstance(att,dict),'REVIEW_MISSING')
    expected=make_attestation(job,p,att.get('confirmed_synthetic'),att.get('reviewer_role'),att.get('reviewed_fields'),att.get('review_id'))
    r.need(r.canon(att)==r.canon(expected),'REVIEW_BINDING')
    r.need(att['review_id'] not in [s['handoff']['review']['review_id'] for s in job['steps'] if s['handoff']],'DUPLICATE_REVIEW')
    extra=None;doc=p['target_document']
    if p['rule']=='PINNED_SK06_SK07':doc,extra=adapter_input(job['steps'][-1],job['job_id'],reg,root)
    r.need(doc is not None,'MAPPING_INPUT')
    handoff=dict(proposal={k:v for k,v in p.items() if k!='target_document'},review=att,derived_input_sha256=hash_obj(doc),adapter=extra)
    s=step(job['job_id'],len(job['steps']),p['target_task'],reg,root,doc=doc,handoff=handoff)
    updated=copy.deepcopy(job);updated['steps'].append(s);updated['previous_job_sha256']=job['job_sha256']
    return finish(updated)
def verify(job,confirmed,root=r.ROOT):
    gate(confirmed);r.need(isinstance(job,dict) and job.get('schema')==SCHEMA and job.get('method')=='OFFLINE' and job.get('release_authorized') is False and job.get('permission') is True and job.get('scope')=='synthetic-only' and job.get('suspected_sensitive') is False,'JOB_CONTRACT')
    check_seal(job,'job_sha256','JOB_HASH')
    _,tasks=recipe(job.get('recipe_id'));ss=job.get('steps');r.need(isinstance(ss,list) and 1<=len(ss)<=len(tasks),'STEP_COUNT')
    ids=[s.get('request',{}).get('task_id') for s in ss]
    for x in ids:r.need(isinstance(x,str) and not x.upper().startswith('SK04'),'BLOCKED_RECOVERY')
    r.need(ids==tasks[:len(ss)],'STEP_SEQUENCE')
    rebuilt=start(job['recipe_id'],job['job_id'],True,job['initial_fields'],root,job['review_mode']);reg=r.registry()
    for s in ss[1:]:rebuilt=append(rebuilt,s['handoff']['review'],reg,root)
    r.need(r.canon(rebuilt)==r.canon(job),'JOB_REPLAY')
    return rebuilt
def load(path,confirmed,root=r.ROOT):
    gate(confirmed);raw=r.read_limited(path,MAX_JOB);j=r.parse(raw);r.need(r.canon(j)==raw,'JOB_CANONICAL');return verify(j,True,root)
def preview(job,confirmed,root=r.ROOT):
    j=verify(job,confirmed,root);return proposal(j,r.registry(),root)
def advance(job,att,confirmed,root=r.ROOT):
    j=verify(job,confirmed,root);return append(j,att,r.registry(),root)
def save(job,path):
    r.save_new(job,path)
def cli(argv=None):
    p=argparse.ArgumentParser(description='AI Công Vụ workflow local; chỉ mẫu giả lập.')
    p.add_argument('--confirm-synthetic',action='store_true')
    sub=p.add_subparsers(dest='cmd',required=True)
    a=sub.add_parser('start');a.add_argument('recipe',choices=RECIPES);a.add_argument('--out',type=Path,required=True)
    a=sub.add_parser('review');a.add_argument('job',type=Path);a.add_argument('--out',type=Path,required=True)
    a=sub.add_parser('inspect');a.add_argument('job',type=Path)
    a=sub.add_parser('office');a.add_argument('job',type=Path);a.add_argument('--out-dir',type=Path,required=True);a.add_argument('--renderer',choices=['auto','word','libreoffice'],default='auto')
    a=p.parse_args(argv)
    try:
        gate(a.confirm_synthetic)
        if a.cmd=='start':j=start(a.recipe,uuid.uuid4().hex,True);save(j,a.out);print(j['state'])
        elif a.cmd=='inspect':
            j=load(a.job,True);print(json.dumps(dict(state=j['state'],queue=j['queue'],steps=[s['request']['task_id'] for s in j['steps']]),ensure_ascii=False,indent=2))
        elif a.cmd=='review':
            j=load(a.job,True);r.need(j['review_mode']=='OPERATOR_DECLARATION','QA_JOB_READ_ONLY');pr=preview(j,True)
            print(next(x['text'] for x in j['steps'][-1]['artifacts'] if x['name']=='draft.md'))
            print(json.dumps({k:v for k,v in pr.items() if k!='target_document'},ensure_ascii=False,indent=2))
            print('Cần đối chiếu nguồn, dữ kiện, phạm vi, người nhận giả lập và dự thảo chưa duyệt.')
            if input('Nhập XAC NHAN nếu đồng ý chuyển đúng các trường trên: ').strip()!='XAC NHAN':return 2
            att=make_attestation(j,pr,True,'operator',{k:True for k in CHECKS},uuid.uuid4().hex)
            j=advance(j,att,True);save(j,a.out);print(j['state'])
        else:
            import workflow_office
            workflow_office.export(a.job,True,a.out_dir,a.renderer);print('OFFICE DRAFT')
        return 0
    except r.Block as e:print('STOP: '+str(e));return 2
    except Exception:print('STOP: WORKFLOW_INPUT_OR_OUTPUT');return 2
if __name__=='__main__':sys.exit(cli())
