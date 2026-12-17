"""WEB-016A: Local guided pilot on pinned synthetic workflow, no AI/network."""
from pathlib import Path
import json,time,uuid,re
import runner as r
import workflow as w
import workflow_office as wo
from workflow_session import Session

PILOT_VERSION='0.4-draft'
CASES={
 'meeting':dict(title='Giao ban và theo dõi việc',goal='Tách ý kiến, kết luận, việc đã giao và câu hỏi còn thiếu.',focus='Chỉ M04 → NV-H; M05 và NV-G giữ lại; NV-C còn thiếu chủ trì/hạn.'),
 'dossier':dict(title='Tiếp nhận và đối chiếu hồ sơ',goal='Đối chiếu lượt nhận khai báo, bàn giao và dự thảo xác nhận.',focus='7 lượt khai báo gồm tên trùng; không tự xác nhận nhận thật hoặc ngày nhận.'),
 'source-dossier':dict(title='Danh mục nguồn tham khảo',goal='Chuyển danh mục nguồn dự kiến thành bảng theo dõi hồ sơ.',focus='2 nguồn dự kiến; 0 lượt nhận thật; hash tệp chưa biết; S03 giữ lại.'),
}
LABELS={'SK06:minutes':'Biên bản dự thảo','SK06:action-handoff':'Việc đã giao và đề xuất','SK07:tracker':'Theo dõi nhiệm vụ','SK10:clarify':'Câu hỏi làm rõ','SK09:compare':'Đối chiếu hồ sơ','SK09:handover':'Dự thảo bàn giao','SK10:acknowledge':'Dự thảo xác nhận','SK08:source-list':'Danh mục nguồn','SK09:inventory':'Danh mục hồ sơ'}
REVIEW_LABELS=dict(source='Đã đối chiếu nguồn và đoạn gốc.',facts='Đã kiểm giá trị, đơn vị và đối tượng chuyển.',scope='Đúng phạm vi; mục giữ lại không được chuyển.',draft='Chỉ chuyển dự thảo, không ký hoặc phát hành.')
ROLES=('operator','reviewer','trainer')
OFFICE_STATES=('NOT_CHECKED','OPENED_DECLARED','ERROR_DECLARED')
ISSUES=('NOT_ASSESSED','NONE_DECLARED','NEEDS_REVIEW','STOPPED')
SCHEMA='AICV-016A-PILOT-OBSERVATION-1'
COUNT_KEYS=('start','resume','handoff','export_new','export_reopen')
def display(v):
    if isinstance(v,str):return v
    return json.dumps(v,ensure_ascii=False,indent=2)
def mapping_text(p):
    if p is None:return 'Không có chuyển giao đang chờ.'
    rows=[f"{LABELS[p['source_task']]} → {LABELS[p['target_task']]}",'',
          'DỮ KIỆN ĐƯỢC CHUYỂN (giá trị theo hợp đồng):']
    for x in p['mapped_fields']:
        rows.extend([x['target_path'],display(x['value']),f"Cơ sở: {x['basis']}",''])
    rows.extend(['GIỮ LẠI, KHÔNG CHUYỂN: '+(', '.join(p['held_ids']) or '(không có ID giữ lại được khai báo)'),
                 'Các trường còn thiếu không được tự điền. Kiểm nguồn tại thẻ Nguồn.'])
    return '\n'.join(rows)

def observation_values(rating,office,issue):
    r.need(rating is None or (type(rating) is int and 1<=rating<=5),'PILOT_RATING')
    r.need(isinstance(office,dict) and set(office)=={'word','excel','pdf'}
           and all(v in OFFICE_STATES for v in office.values()),'PILOT_OFFICE_DECLARATION')
    r.need(issue in ISSUES,'PILOT_ISSUE')
    return dict(rating=rating,office=dict(office),issue=issue)

class Pilot:
    """Ephemeral UX state, immutable D snapshots, explicit per-edge attestation."""
    def __init__(self,root=r.ROOT,clock=time.monotonic):
        self.session=Session(root);self.clock=clock;self.workspace=None;self.reset_counts()
    def reset_counts(self):
        self.counts={k:0 for k in COUNT_KEYS};self.started=None;self.segment=None;self.bundle=None
    def confirm(self,allowed):
        self.session.confirm(allowed)
        if allowed is not True:self.workspace=None;self.reset_counts()
    def choose_workspace(self,path):
        w.gate(self.session.allowed);r.need(self.session.job is None,'PILOT_ACTIVE_JOB')
        self.workspace=self.session.directory(r.local_path(path).absolute())
        return self.workspace
    def directory(self):
        w.gate(self.session.allowed);r.need(self.workspace is not None,'PILOT_CHOOSE_FOLDER')
        return self.session.directory(self.workspace)
    def new_case(self):
        """Explicit UI action after user acknowledges the saved snapshot."""
        self.directory();self.session.job=None;self.session.path=None;self.session.proposed=None;self.reset_counts()
    def start(self,key):
        base=self.directory();r.need(key in CASES,'PILOT_RECIPE');r.need(self.session.job is None,'PILOT_ACTIVE_JOB')
        folder=base/f'pilot-{uuid.uuid4().hex}';folder.mkdir()
        began=self.clock()
        try:j=self.session.start(key,folder)
        except BaseException:
            # Do not erase any emitted user file; remove our empty folder only.
            try:folder.rmdir()
            except OSError:pass
            raise
        self.reset_counts();self.started=began;self.segment='NEW_SESSION';self.counts['start']=1
        return j
    def resume(self,path):
        base=self.directory();r.need(self.session.job is None,'PILOT_ACTIVE_JOB')
        p=r.local_path(path).absolute();folder=self.session.directory(p.parent)
        r.need(folder.parent==base and re.fullmatch(r'pilot-[a-f0-9]{32}',folder.name) is not None,'PILOT_PATH')
        began=self.clock();j=w.load(p,True,self.session.root)
        r.need(j['recipe_id'] in CASES and j['review_mode']=='OPERATOR_DECLARATION','PILOT_RECIPE_OR_MODE')
        r.need(p==self.session.output_name(j,folder),'PILOT_SNAPSHOT_NAME')
        # Refuse to fork an existing newer snapshot; no auto-select or scanning.
        if len(j['steps'])<len(w.RECIPES[j['recipe_id']][1]):
            for index in range(len(j['steps'])+1,len(w.RECIPES[j['recipe_id']][1])+1):
                nxt=folder/f'aicv-job-{j["job_id"]}-{index:02d}.json'
                r.need(not nxt.exists() and not nxt.is_symlink(),'PILOT_SELECT_LATEST')
        self.session.bind(j,p);self.reset_counts();self.started=began;self.segment='RESUMED_SEGMENT';self.counts['resume']=1
        return j
    def current(self):
        self.directory();j=self.session.job;r.need(j is not None,'NO_JOB')
        r.need(self.session.path.parent.parent==self.workspace,'PILOT_PATH')
        return j
    def present(self):
        j=self.current();step=j['steps'][-1];plan=w.RECIPES[j['recipe_id']][1]
        p=self.session.proposal() if j['state']=='WAIT_REVIEW' else None
        sources=dict(source_refs=step['source_refs'],input=r.parse(step['input_json'].encode()))
        if p is not None:sources['transfer_source_refs']=p['source_refs']
        return dict(recipe=j['recipe_id'],state=j['state'],index=len(j['steps']),total=len(plan),steps=[LABELS[t] for t in plan],
                    draft=next(a['text'] for a in step['artifacts'] if a['name']=='draft.md'),mapping=mapping_text(p),
                    proposal_sha256=p['proposal_sha256'] if p else None,
                    queue='\n'.join(f"{q['task']} · {q['item']} · {q['reason']} · {q['state']}" for q in j['queue']) or '(không có mục trong hàng đợi hiện tại; vẫn là dự thảo)',
                    sources=json.dumps(sources,ensure_ascii=False,indent=2),snapshot=self.session.path.name,
                    can_review=p is not None,can_export=j['state']=='DRAFT_COMPLETE')
    def advance(self,shown_sha,role,checks):
        j=self.current();r.need(j['state']=='WAIT_REVIEW','NOT_WAITING_REVIEW')
        result=self.session.next(shown_sha,role,checks);self.counts['handoff']+=1
        return result
    def checked_bundle(self,path):
        j=self.current();r.need(j['state']=='DRAFT_COMPLETE','PILOT_INCOMPLETE')
        r.need(w.load(self.session.path,True,self.session.root)['job_sha256']==j['job_sha256'],'SAVED_JOB_CHANGED')
        path=self.session.directory(path);man=wo.verify_bundle(path)
        r.need(man['job_sha256']==j['job_sha256'] and man['review_mode']=='OPERATOR_DECLARATION','PILOT_OFFICE_BINDING')
        r.need(r.read_limited(path/'job.json',w.MAX_JOB)==r.canon(j),'PILOT_OFFICE_JOB')
        # Bundle hashes alone are not proof; rebuild projection and check actual files.
        reg=r.registry()
        models={'tong-hop':wo.summary(j),**{f'buoc-{i+1:02d}':wo.step_model(j,s,reg) for i,s in enumerate(j['steps'])}}
        for name,model in models.items():
            sub=path/name
            r.need(r.read_limited(sub/'report.json',r.MAX_RESULT)==r.canon(model),'PILOT_OFFICE_REPLAY')
            wo.c.guard_zip(sub/'du-thao.docx');wo.c.guard_zip(sub/'so-lieu.xlsx')
            checks=dict(docx_cells=wo.c.render.verify_docx(model,sub/'du-thao.docx'),
                        xlsx_cells=wo.c.render.verify_xlsx(model,sub/'so-lieu.xlsx'),
                        pdf=wo.c.render.verify_pdf(model,sub/'du-thao.pdf'))
            r.need(checks==man['packs'][name]['checks'],'PILOT_OFFICE_CHECKS')
        return man
    def export(self,renderer='auto'):
        j=self.current();r.need(j['state']=='DRAFT_COMPLETE','PILOT_INCOMPLETE')
        r.need(renderer in ('auto','word','libreoffice'),'RENDERER_CHOICE')
        path=self.session.path.parent/f'aicv-workflow-office-{j["job_id"]}-{len(j["steps"]):02d}'
        if path.exists() or path.is_symlink():
            man=self.checked_bundle(path);kind='export_reopen'
        else:
            actual,generated=self.session.export(renderer);r.need(actual==path,'PILOT_OFFICE_PATH')
            man=self.checked_bundle(path);r.need(man==generated,'PILOT_OFFICE_MANIFEST');kind='export_new'
        self.bundle=path;self.counts[kind]+=1;return path,man
    def record(self,rating,office,issue):
        j=self.current();r.need(self.bundle is not None,'PILOT_EXPORT_FIRST')
        values=observation_values(rating,office,issue);man=self.checked_bundle(self.bundle)
        elapsed=round(max(0,self.clock()-self.started),2)
        obs=dict(schema=SCHEMA,pilot_version=PILOT_VERSION,recipe_id=j['recipe_id'],job_id=j['job_id'],job_sha256=j['job_sha256'],
                 bundle_manifest_sha256=r.sha(r.canon(man)),scope='synthetic-only',method='OFFLINE',mode='OPERATOR_SELF_DECLARATION',
                 observation_state='NEED_REVIEW',release_authorized=False,identity_verified=False,ai_api_requests=0,steps=len(j['steps']),
                 measurement_scope=self.segment,controller_operations=dict(self.counts),elapsed_session_seconds=elapsed,
                 manual_prompt_submissions=0,click_count=None,baseline_actions=None,baseline_seconds=None,action_reduction_percent=None,
                 native_verification='NOT_VERIFIED_BY_TOOL',**values)
        p=self.session.path.parent/f'pilot-observation-{uuid.uuid4().hex}.json';r.save_new(obs,p);return p,obs
