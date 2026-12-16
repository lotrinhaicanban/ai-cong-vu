"""State controller shared by the GUI and offline tests; no auto handoffs."""
from pathlib import Path
import uuid
import runner as r,workflow as w
class Session:
    def __init__(self,root=r.ROOT):
        self.root=root;self.revoke()
    def confirm(self,allowed):
        if allowed is not True:self.revoke()
        else:self.allowed=True
    def revoke(self):self.allowed=False;self.job=None;self.path=None;self.proposed=None
    def directory(self,d):
        w.gate(self.allowed);p=r.local_path(d)
        r.need(p.is_dir() and not any(x.is_symlink() for x in (p,*p.parents)),'LOCAL_DIRECTORY')
        return p
    def output_name(self,j,d):return d/f'aicv-job-{j["job_id"]}-{len(j["steps"]):02d}.json'
    def bind(self,j,p):
        self.job=j;self.path=p;self.proposed=None;return j
    def start(self,name,d,fields=None):
        folder=self.directory(d);j=w.start(name,uuid.uuid4().hex,self.allowed,fields,self.root)
        p=self.output_name(j,folder);w.save(j,p);return self.bind(j,p)
    def open(self,p):
        w.gate(self.allowed);p=r.local_path(p);self.directory(p.parent)
        j=w.load(p,self.allowed,self.root);return self.bind(j,p)
    def proposal(self):
        w.gate(self.allowed);r.need(self.job is not None,'NO_JOB')
        self.proposed=None;self.proposed=w.preview(self.job,self.allowed,self.root);return self.proposed
    def next(self,shown_sha,role,checks):
        w.gate(self.allowed);r.need(self.job is not None and self.proposed is not None and shown_sha==self.proposed['proposal_sha256'],'PROPOSAL_NOT_SHOWN')
        r.need(self.job['review_mode']=='OPERATOR_DECLARATION','QA_JOB_READ_ONLY')
        # The actual saved snapshot must be unchanged as well.
        r.need(w.load(self.path,True,self.root)['job_sha256']==self.job['job_sha256'],'SAVED_JOB_CHANGED')
        att=w.make_attestation(self.job,self.proposed,True,role,checks,uuid.uuid4().hex)
        j=w.advance(self.job,att,True,self.root);p=self.output_name(j,self.directory(self.path.parent));w.save(j,p)
        return self.bind(j,p)
    def export(self,choice='auto'):
        w.gate(self.allowed);r.need(self.job is not None,'NO_JOB')
        r.need(w.load(self.path,True,self.root)['job_sha256']==self.job['job_sha256'],'SAVED_JOB_CHANGED')
        import workflow_office
        out=self.directory(self.path.parent)/f'aicv-workflow-office-{self.job["job_id"]}-{len(self.job["steps"]):02d}'
        manifest=workflow_office.export(self.path,True,out,choice,self.root);return out,manifest
