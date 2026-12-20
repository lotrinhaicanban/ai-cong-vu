"""Execute the pinned offline workflow for independent browser parity."""
import json
import sys
from pathlib import Path
ROOT=Path(__file__).resolve().parents[2]
sys.path.insert(0,str(ROOT/'development/professional-workspace/mvp'))
import workflow as w

def main():
    out=Path(sys.argv[1]).resolve()
    if out.is_relative_to(ROOT):raise SystemExit('Use a temporary directory outside repository')
    data={}
    for name in ('meeting','dossier','source-dossier'):
        job=w.start(name,'1'*32,True,review_mode='QA_SYNTHETIC')
        edges=[]
        while job['state']=='WAIT_REVIEW':
            p=w.preview(job,True)
            a=w.make_attestation(job,p,True,'trainer',{k:True for k in w.CHECKS},f'{len(edges)+1:032x}')
            edges.append({k:p[k] for k in ('rule','source_task','target_task','held_ids')})
            job=w.advance(job,a,True)
        data[name]={'state':job['state'],'edges':edges,'steps':[
            {'task':s['request']['task_id'],'core':w.obj_of(s),'input_sha256':s['input_sha256']} for s in job['steps']]}
        assert w.verify(job,True)==job
    out.write_text(json.dumps(data,ensure_ascii=False),encoding='utf-8')
    print('Python reference: 3 complete jobs, 6 reviewed transfers, 9 results')
if __name__=='__main__':main()
