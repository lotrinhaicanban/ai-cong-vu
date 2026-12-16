"""D Office bundle, reusing C renderer after replay of complete workflow snapshot."""
import tempfile,shutil,os
from pathlib import Path,PurePosixPath
import runner as r,workflow as w
import office_export as c

SCHEMA='AICV-015D-OFFICE-1'
PACK_FILES={'du-thao.docx','so-lieu.xlsx','du-thao.pdf','report.json','manifest.json'}
def val(path,value,label=None):return dict(path=path,value=value,label=label)
def table(title,headers,rows):return dict(title=title,headers=headers,rows=rows)
def summary(job):
    title,planned=w.recipe(job['recipe_id']);steps=job['steps']
    data=dict(recipe_id=job['recipe_id'],state=job['state'],completed=len(steps),planned=len(planned),queue_count=len(job['queue']),review_mode=job['review_mode'],
              release_authorized=False,review_required=True)
    step_rows=[];review_rows=[];mapping_rows=[];queue_rows=[]
    for i,s in enumerate(steps):
        base=f'steps/{i}'
        step_rows.append([val(base+'/index',i+1),val(base+'/request/task_id',s['request']['task_id']),val(base+'/state',s['state'])])
        if s['handoff']:
            h=s['handoff'];pr=h['proposal'];rv=h['review'];p=base+'/handoff'
            review_rows.append([val(p+'/proposal/source_task',pr['source_task']),val(p+'/proposal/target_task',pr['target_task']),
              val(p+'/review/decision',rv['decision']),val(p+'/proposal/held_ids',pr['held_ids'])])
            for k,m in enumerate(pr['mapped_fields']):
                v=m['value'];v=r.canon(v).decode() if isinstance(v,(dict,list)) else v
                q=p+f'/proposal/mapped_fields/{k}'
                mapping_rows.append([val(q+'/target_path',m['target_path']),val(q+'/value',v),val(q+'/basis',m['basis'])])
    for i,q in enumerate(job['queue']):
        queue_rows.append([val(f'queue/{i}/{k}',q[k]) for k in ('task','item','reason','state')])
    audit=dict(summary=data,steps=[{k:v for k,v in s.items() if k not in ('artifacts','input_json')} for s in steps],queue=job['queue'])
    refs=sorted({(x['ref'],x['source_sha256']) for s in steps for x in s['source_refs']})
    return dict(schema='AICV-015D-SUMMARY-1',task_id='WORKFLOW:'+job['recipe_id'],title='Hồ sơ quy trình — '+title,
        version=w.VERSION,state=job['state'],run_id=job['job_id'],input_sha256=steps[0]['input_sha256'],result_sha256=job['job_sha256'],
        method='OFFLINE',release_authorized=False,review_required=True,
        summary=[val('summary/'+k,data[k],label) for k,label in [('recipe_id','Quy trình'),('state','Trạng thái'),('completed','Bước đã chạy'),('planned','Bước kế hoạch'),('queue_count','Mục cần rà soát'),('review_mode','Loại phiếu chuyển giao')]],
        tables=[table('Các bước đã xử lý',['Bước','Tác vụ','Trạng thái'],step_rows),
                table('Phiếu chuyển giao khai báo',['Từ','Sang','Quyết định','Giữ lại'],review_rows),
                table('Dữ kiện chuyển giao',['Đường dẫn đích','Giá trị','Cơ sở'],mapping_rows),
                table('Hàng đợi rà soát (chưa duyệt)',['Tác vụ','Mục','Lý do','Trạng thái'],queue_rows)],
        message=None,source_refs=[dict(ref=a,source_sha256=b) for a,b in refs],ledger=list(c.model.flatten(audit,'workflow')),
        limitations=[val('limits/0',w.LIMITS[0]),val('limits/1',w.LIMITS[1]),val('limits/2','Chỉ xuất các bước đã chạy. BLOCKED_ROUTE không được thực thi. Đối chiếu chi tiết ở job.json và các thư mục bước.')],
        checklist=[val('checklist/0','Rà soát nguồn và logic chuyển giao; không xác nhận dữ kiện chưa có.'),
                   val('checklist/1','Người có thẩm quyền xem lại các dự thảo và các mục NEED_REVIEW; không ký/gửi tự động.')])
def step_model(job,s,reg):
    m=c.model.build(s,r.route(reg,s['request']['task_id']));m['schema']='AICV-015D-STEP-REPORT-1'
    m['workflow_job_sha256']=job['job_sha256'];m['workflow_job_id']=job['job_id'];m['handoff']=s['handoff']
    m['summary'] += [val('workflow/job_id',job['job_id'],'Job ID'),val('workflow/index',s['index']+1,'Bước quy trình'),val('workflow/review_mode',job['review_mode'],'Loại phiếu chuyển giao')]
    if s['handoff']:
        m['summary'].append(val('handoff/review/review_id',s['handoff']['review']['review_id'],'Phiếu chuyển giao khai báo'))
        m['limitations'].append(val('handoff/limit','Dữ kiện được map từ bước trước; phiếu chỉ là khai báo đào tạo, không nghiệm thu.'))
        m['ledger']+=list(c.model.flatten(s['handoff'],'handoff'))
    return m
def pack(m,path,choice,root):
    path.mkdir();report=path/'report.json';report.write_bytes(r.canon(m))
    doc=path/'du-thao.docx';xls=path/'so-lieu.xlsx';pdf=path/'du-thao.pdf'
    c.render.make_docx(m,doc,root);c.render.make_xlsx(m,xls)
    c.guard_zip(doc);c.guard_zip(xls)
    dc=c.render.verify_docx(m,doc);xc=c.render.verify_xlsx(m,xls)
    kind=c.render.render_pdf(doc,pdf,choice);pc=c.render.verify_pdf(m,pdf)
    man=dict(schema='AICV-015D-OFFICE-PACK-1',task_id=m['task_id'],run_id=m['run_id'],source_result_sha256=m['result_sha256'],
      source_input_sha256=m['input_sha256'],renderer=kind,method='OFFLINE',release_authorized=False,review_required=True,
      checks=dict(docx_cells=dc,xlsx_cells=xc,pdf=pc),files={n:r.sha(r.read_limited(path/n,32*1024*1024)) for n in sorted(PACK_FILES-{'manifest.json'})})
    (path/'manifest.json').write_bytes(r.canon(man));return man
def verify_bundle(path):
    m=r.parse(r.read_limited(path/'manifest.json',r.MAX_FILE))
    r.need(m['schema']==SCHEMA and m['release_authorized'] is False and m['method']=='OFFLINE','BUNDLE_SCHEMA')
    # Directory list derived only from the verified manifest, never interpreted as executable inputs.
    packs=m['packs'];names=['tong-hop']+[f'buoc-{i+1:02d}' for i in range(len(packs)-1)]
    r.need(set(packs)==set(names) and len(names)<=5,'BUNDLE_PACKS')
    expect={'job.json','manifest.json'}|set(names)
    r.need({x.name for x in path.iterdir()}==expect,'BUNDLE_NAMES')
    j=r.read_limited(path/'job.json',w.MAX_JOB);r.need(r.sha(j)==m['job_file_sha256'],'BUNDLE_JOB_HASH')
    job=r.parse(j);w.check_seal(job,'job_sha256','BUNDLE_JOB_SEAL')
    r.need(r.canon(job)==j and job['schema']==w.SCHEMA and job['release_authorized'] is False and
      job['job_sha256']==m['job_sha256'] and job['job_id']==m['job_id'] and job['state']==m['state'] and job['review_mode']==m['review_mode'] and
      len(job['steps'])==m['completed_steps']==len(names)-1,'BUNDLE_JOB_BINDING')
    for i,name in enumerate(names):
        p=path/name;r.need(p.is_dir() and not p.is_symlink() and {x.name for x in p.iterdir()}==PACK_FILES,'PACK_NAMES')
        q=r.parse(r.read_limited(p/'manifest.json',r.MAX_FILE))
        r.need(q==packs[name] and q['release_authorized'] is False and set(q['files'])==PACK_FILES-{'manifest.json'},'PACK_MANIFEST')
        source=job['steps'][i-1] if i else None
        r.need(q['source_result_sha256']==(source['result_sha256'] if source else job['job_sha256']) and
          q['source_input_sha256']==(source['input_sha256'] if source else job['steps'][0]['input_sha256']) and
          q['run_id']==(source['request']['run_id'] if source else job['job_id']) and
          q['task_id']==(source['request']['task_id'] if source else 'WORKFLOW:'+job['recipe_id']) and q['method']=='OFFLINE','PACK_SOURCE_BINDING')
        for n,d in q['files'].items():r.need(r.sha(r.read_limited(p/n,32*1024*1024))==d,'PACK_HASH')
    return m
def export(path,confirmed,out,choice='auto',root=r.ROOT):
    job=w.load(path,confirmed,root);dest=r.local_path(out)
    r.need(not dest.exists() and not dest.is_symlink() and dest.parent.is_dir(),'OUTPUT_EXISTS_OR_PARENT')
    for p in (dest.parent,*dest.parent.parents):r.need(not p.is_symlink(),'OUTPUT_SYMLINK')
    c.render.dependencies();reg=r.registry()
    with tempfile.TemporaryDirectory(prefix='.aicv-workflow-',dir=dest.parent) as t:
        stage=Path(t);raw=r.canon(job);(stage/'job.json').write_bytes(raw)
        packs={'tong-hop':pack(summary(job),stage/'tong-hop',choice,root)}
        for i,s in enumerate(job['steps']):
            name=f'buoc-{i+1:02d}';packs[name]=pack(step_model(job,s,reg),stage/name,choice,root)
        manifest=dict(schema=SCHEMA,job_id=job['job_id'],job_sha256=job['job_sha256'],job_file_sha256=r.sha(raw),state=job['state'],review_mode=job['review_mode'],
          method='OFFLINE',release_authorized=False,review_required=True,completed_steps=len(job['steps']),packs=packs)
        (stage/'manifest.json').write_bytes(r.canon(manifest));verify_bundle(stage)
        # Publish exclusively, and only from our newly created private staging.
        try:dest.mkdir()
        except FileExistsError:raise r.Block('OUTPUT_EXISTS') from None
        created=[];dirs=[]
        try:
            for item in sorted(stage.rglob('*')):
                rel=item.relative_to(stage);target=dest/rel
                if item.is_dir():target.mkdir();dirs.append(target)
                else:
                    with target.open('xb') as f:created.append(target);f.write(item.read_bytes())
            verify_bundle(dest)
        except BaseException:
            for f in created:f.unlink(missing_ok=True)
            for d in reversed(dirs):
                try:d.rmdir()
                except OSError:pass
            try:dest.rmdir()
            except OSError:pass
            raise
    return manifest
