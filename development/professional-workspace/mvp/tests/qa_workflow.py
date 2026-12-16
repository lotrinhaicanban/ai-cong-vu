"""Rebuild all configured recipes and Office bundles; synthetic attestations are QA ONLY."""
import argparse,sys,shutil,tempfile
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parents[1]))
import workflow as w,runner as r,workflow_office as o
def main():
 p=argparse.ArgumentParser();p.add_argument('--out',type=Path,required=True);p.add_argument('--renderer',choices=['auto','word','libreoffice'],default='auto');a=p.parse_args()
 a.out.mkdir(parents=True,exist_ok=False);rows=[]
 for name in w.RECIPES:
  folder=a.out/name;folder.mkdir()
  try:
   j=w.start(name,r.sha(('WEB-015D-QA:'+name).encode())[:32],True,review_mode='QA_SYNTHETIC')
  except r.Block as e:
   if name!='report' or str(e)!='NOT_CONNECTED':raise
   rows.append(dict(recipe=name,state='BLOCKED_ROUTE',steps=0,edges=0,reason=str(e)));continue
  def save():
   source=folder/f'job-{len(j["steps"]):02d}.json';w.save(j,source);return source
  source=save()
  while j['state']=='WAIT_REVIEW':
   pr=w.preview(j,True);rid=r.sha(('QA-ONLY:'+j['job_id']+':'+str(len(j['steps']))).encode())[:32]
   att=w.make_attestation(j,pr,True,'trainer',{k:True for k in w.CHECKS},rid)
   j=w.advance(j,att,True);source=save()
  r.need(w.load(source,True)==j,'REPLAY_FAILED')
  dest=folder/'office';m=o.export(source,True,dest,a.renderer);r.need(o.verify_bundle(dest)==m,'BUNDLE_VERIFY')
  # Tamper in a throwaway copy; do not mutate deliverable.
  with tempfile.TemporaryDirectory() as t:
   copy=Path(t)/'copy';shutil.copytree(dest,copy);f=copy/'tong-hop/report.json';f.write_bytes(f.read_bytes()+b' ')
   try:o.verify_bundle(copy);raise AssertionError('tamper not rejected')
   except r.Block as e:r.need(str(e)=='PACK_HASH','WRONG_TAMPER_CODE')
  rows.append(dict(recipe=name,state=j['state'],steps=len(j['steps']),edges=len(j['steps'])-1,queue=len(j['queue']),
      job_sha256=j['job_sha256'],office=m,replay_verified=True,bundle_tamper_rejected=True))
  print(name,j['state'],len(j['steps']),len(m['packs']),flush=True)
 result=dict(schema='AICV-015D-QA-1',method='OFFLINE',attestations='QA_ONLY_NOT_USER_REVIEW',release_authorized=False,ai_api_requests=0,rows=rows)
 (a.out/'qa.json').write_bytes(r.canon(result));return 0
if __name__=='__main__':sys.exit(main())
