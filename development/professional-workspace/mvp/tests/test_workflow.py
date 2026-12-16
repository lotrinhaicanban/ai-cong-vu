"""Synthetic-only automated checks, no actual user review or AI acceptance."""
import copy,sys,tempfile,unittest
from pathlib import Path
from unittest.mock import patch
sys.path.insert(0,str(Path(__file__).resolve().parents[1]))
import workflow as w,runner as r,workflow_office as o
from workflow_session import Session
CHECKS={k:True for k in w.CHECKS}
def aid(j):return r.sha((j['job_id']+':review:'+str(len(j['steps']))).encode())[:32]
def next_job(j):
 p=w.preview(j,True);a=w.make_attestation(j,p,True,'trainer',CHECKS,aid(j));return w.advance(j,a,True)
def resign(j,key):return w.sealed({k:v for k,v in j.items() if k!=key},key)
class WorkflowTests(unittest.TestCase):
 @classmethod
 def setUpClass(cls):
  cls.jobs={};cls.history={}
  for key in ('meeting','dossier','source-dossier','source'):
   j=w.start(key,r.sha(key.encode())[:32],True,review_mode='QA_SYNTHETIC');hist=[j]
   while j['state']=='WAIT_REVIEW':j=next_job(j);hist.append(j)
   cls.jobs[key]=j;cls.history[key]=hist
 def test_permission_before_read(self):
  with patch.object(r,'read_limited',side_effect=AssertionError),patch.object(r,'registry',side_effect=AssertionError):
   for fn in (lambda:w.load('none',False),lambda:w.start('meeting','1'*32,False),lambda:o.export('none',False,'out')):
    with self.assertRaisesRegex(r.Block,'OPERATOR_PERMISSION'):fn()
 def test_exact_recipe_scope(self):
  for name,planned in w.RECIPES.items():
   self.assertTrue(all(not x.startswith('SK04') for x in planned[1]))
  with self.assertRaisesRegex(r.Block,'UNKNOWN_RECIPE'):w.start('arbitrary','1'*32,True)
  with self.assertRaisesRegex(r.Block,'NOT_CONNECTED'):w.start('report','1'*32,True)
 def test_all_ten_edges(self):
  seen=set()
  for key,(_,tasks) in w.RECIPES.items():
   for a,b in zip(tasks,tasks[1:]):
    pol=w.edge_policy(a,b);seen.add((a,b))
    if pol.startswith('BLOCKED'):
     self.assertNotIn((a,b),[(x['request']['task_id'],y['request']['task_id']) for j in self.jobs.values() for x,y in zip(j['steps'],j['steps'][1:])])
    else:
     j=next(j for j in self.history[key] if j['steps'][-1]['request']['task_id']==a)
     p=w.preview(j,True);self.assertEqual(p['target_task'],b)
     att=w.make_attestation(j,p,True,'trainer',CHECKS,aid(j))
     bad=resign({**att,'target_task':'SK04:ocr'},'review_sha256')
     with self.assertRaisesRegex(r.Block,'REVIEW_BINDING'):w.advance(j,bad,True)
     self.assertEqual(w.advance(j,att,True)['steps'][-1]['request']['task_id'],b)
  self.assertEqual(seen,set(w.EDGES));self.assertEqual(len(seen),10)
 def test_blocked_edges_are_not_mappable(self):
  j=self.jobs['source'];self.assertEqual(j['state'],'BLOCKED_ROUTE')
  with self.assertRaisesRegex(r.Block,'BLOCKED_SK03_DEBT'):w.preview(j,True)
  for a,b in [('SK02:report','SK01:letter'),('SK01:letter','SK05:inspect'),('SK03:summary','SK10:clarify')]:
   self.assertTrue(w.edge_policy(a,b).startswith('BLOCKED'))
   # Direct proposal attempt is blocked before any derived target is read.
   name=next(k for k,(_,t) in w.RECIPES.items() if a in t and b in t)
   t=w.RECIPES[name][1];idx=t.index(a)
   fake=dict(recipe_id=name,steps=[{}]*idx+[dict(request=dict(task_id=a))])
   with self.assertRaisesRegex(r.Block,'EDGE_BLOCKED'):w.proposal(fake,None,None)
 def test_lock_direct_indirect(self):
  for a,b in [('SK04:ocr','SK07:tracker'),('SK07:tracker','sk04:ocr')]:
   with self.assertRaisesRegex(r.Block,'BLOCKED_RECOVERY'):w.edge_policy(a,b)
  with self.assertRaisesRegex(r.Block,'UNKNOWN_EDGE'):w.edge_policy('SK06:minutes','SK10:clarify')
  j=copy.deepcopy(self.jobs['meeting']);j['steps'][1]['request']['task_id']='SK04:ocr'
  with self.assertRaisesRegex(r.Block,'BLOCKED_RECOVERY'):w.verify(resign(j,'job_sha256'),True)
 def test_meeting_exact_adapter(self):
  j=self.jobs['meeting'];self.assertEqual(j['state'],'DRAFT_COMPLETE')
  a,b,tracker,msg=j['steps'];self.assertEqual(a['input_json'],b['input_json'])
  h=tracker['handoff']['adapter'];self.assertEqual(h['adapter_result']['imported_ids'],['NV-H']);self.assertEqual(h['adapter_result']['wait_review'],['M05'])
  items=w.obj_of(tracker)['view']['plan'];x=next(x for x in items if x['id']=='NV-H');self.assertEqual((x['owner'],x['due_date'],x['due_time'],x['condition_text'],x['status']),('Tổ A','2026-12-20','16:00','nếu đủ nhãn','unknown'))
  self.assertEqual(sum(x['id']=='NV-H' for x in items),1);self.assertNotIn('SK03-D03',[x['origin_id'] for x in items])
  fields=w.obj_of(msg)['protected_fields']['requested_fields'];self.assertEqual(fields,['Chủ trì của NV-C','Hạn của NV-C'])
  self.assertTrue(any(q['item']=='NV-G' and q['reason']=='SK03_DEBT_WAIT_REVIEW' for q in j['queue']))
 def test_dossier_count_not_receipt_date(self):
  j=self.jobs['dossier'];a,b,msg=j['steps'];self.assertEqual(a['input_json'],b['input_json'])
  f=w.obj_of(msg)['protected_fields'];self.assertEqual(f['received'],7);self.assertIn('lượt nhận khai báo',f['document']);self.assertNotIn('date',f)
  self.assertEqual(f['approval'],'not_reviewed');self.assertFalse(w.obj_of(b)['dossier_accepted'])
 def test_source_expected_only(self):
  src,dst=self.jobs['source-dossier']['steps'];d=w.doc_of(dst)['data']
  self.assertEqual([x['name'] for x in d['expected_manifest']],['Quy tắc mô phỏng A','Quy tắc mô phỏng B']);self.assertTrue(all(x['sha256'] is None for x in d['expected_manifest']))
  self.assertEqual(d['received_manifest'],[]);self.assertEqual([x['id'] for x in d['source_packet']],['S01','S02'])
  self.assertEqual(dst['handoff']['proposal']['held_ids'],['S03']);self.assertFalse(w.obj_of(dst)['dossier_accepted'])
 def test_as_of_changed_does_not_force_source_transfer(self):
  j=w.start('source-dossier','2'*32,True,{'data/as_of':'2026-12-17'})
  # stale sources are held; fail closed if there is no unambiguous metadata
  with self.assertRaisesRegex(r.Block,'AMBIGUOUS_REFERENCE_NAMES'):w.preview(j,True)
 def test_no_review_or_bad_check(self):
  j=self.history['meeting'][0];p=w.preview(j,True)
  with self.assertRaisesRegex(r.Block,'REVIEW_MISSING'):w.advance(j,None,True)
  with self.assertRaisesRegex(r.Block,'REVIEW_INCOMPLETE'):w.make_attestation(j,p,True,'trainer',{**CHECKS,'facts':False},'3'*32)
  with self.assertRaisesRegex(r.Block,'REVIEW_INCOMPLETE'):w.make_attestation(j,p,True,'trainer',{**CHECKS,'facts':1},'3'*32)
 def test_review_rehash_wrong_job_or_false_approval(self):
  j=self.history['meeting'][0];p=w.preview(j,True);a=w.make_attestation(j,p,True,'trainer',CHECKS,aid(j))
  for key,value in [('job_sha256','0'*64),('source_result_sha256','0'*64),('proposal_sha256','0'*64),('decision','APPROVED'),('release_authorized',True),('identity_verified',True),('attestation_mode','OPERATOR_DECLARATION')]:
   with self.assertRaisesRegex(r.Block,'REVIEW_BINDING'):w.advance(j,resign({**a,key:value},'review_sha256'),True)
 def test_duplicate_review(self):
  j=self.history['meeting'][1];p=w.preview(j,True);rid=j['steps'][1]['handoff']['review']['review_id'];a=w.make_attestation(j,p,True,'trainer',CHECKS,rid)
  with self.assertRaisesRegex(r.Block,'DUPLICATE_REVIEW'):w.advance(j,a,True)
 def test_replay_all_and_tamper(self):
  for j in self.jobs.values():self.assertEqual(w.verify(j,True),j)
  j=copy.deepcopy(self.jobs['meeting']);j['steps'][-1]['artifacts'][0]['text']+='FORGED';j['steps'][-1]=resign(j['steps'][-1],'result_sha256');j=resign(j,'job_sha256')
  with self.assertRaisesRegex(r.Block,'JOB_REPLAY'):w.verify(j,True)
 def test_tampered_method_or_gate(self):
  for k,v in [('method','API'),('release_authorized',True),('permission',False),('scope','real'),('suspected_sensitive',True)]:
   j=resign({**self.jobs['meeting'],k:v},'job_sha256')
   with self.assertRaisesRegex(r.Block,'JOB_CONTRACT'):w.verify(j,True)
 def test_duplicate_or_missing_step(self):
  j=copy.deepcopy(self.jobs['meeting']);j['steps'][2]=j['steps'][1]
  with self.assertRaisesRegex(r.Block,'STEP_SEQUENCE'):w.verify(resign(j,'job_sha256'),True)
  j=copy.deepcopy(self.jobs['meeting']);del j['steps'][1]
  with self.assertRaisesRegex(r.Block,'STEP_SEQUENCE'):w.verify(resign(j,'job_sha256'),True)
 def test_pins_missing_and_bad(self):
  with tempfile.TemporaryDirectory() as t:
   with self.assertRaisesRegex(r.Block,'NOT_REGULAR_FILE'):w.start('meeting','4'*32,True,root=Path(t))
  real=r.pinned
  def bad(root,path,sha):
   if path==w.ADAPTER:raise r.Block('PIN_MISMATCH')
   return real(root,path,sha)
  with patch.object(r,'pinned',side_effect=bad):
   with self.assertRaisesRegex(r.Block,'PIN_MISMATCH'):w.preview(self.history['meeting'][1],True)
 def test_noncanonical_and_duplicate_key(self):
  with tempfile.TemporaryDirectory() as t:
   p=Path(t)/'job.json';raw=r.canon(self.jobs['source'])
   p.write_bytes(raw+b'\n')
   with self.assertRaisesRegex(r.Block,'JOB_CANONICAL'):w.load(p,True)
   p.write_bytes(b'{"schema":"forged",'+raw[1:])
   with self.assertRaisesRegex(r.Block,'DUPLICATE_KEY'):w.load(p,True)
 def test_immutable_session(self):
  with tempfile.TemporaryDirectory() as t:
   d=Path(t);s=Session()
   with self.assertRaisesRegex(r.Block,'OPERATOR_PERMISSION'):s.start('meeting',d)
   s.confirm(True);s.start('dossier',d);old=s.path;p=s.proposal()
   with self.assertRaisesRegex(r.Block,'PROPOSAL_NOT_SHOWN'):s.next('0'*64,'trainer',CHECKS)
   s.next(p['proposal_sha256'],'trainer',CHECKS);self.assertTrue(old.exists());self.assertNotEqual(old,s.path)
   new=s.path;s.revoke();self.assertIsNone(s.job)
   with self.assertRaisesRegex(r.Block,'OPERATOR_PERMISSION'):s.open(new)
   s.confirm(True);s.open(new);self.assertEqual(len(s.job['steps']),2)
   p=s.proposal();future=s.output_name({**s.job,'steps':s.job['steps']+[{}]},d);future.write_text('KEEP')
   with self.assertRaisesRegex(r.Block,'OUTPUT_EXISTS'):s.next(p['proposal_sha256'],'trainer',CHECKS)
   self.assertEqual(future.read_text(),'KEEP');self.assertEqual(s.path,new)
 def test_qa_job_not_user_review(self):
  j=self.history['meeting'][1];self.assertEqual(j['review_mode'],'QA_SYNTHETIC')
  self.assertEqual(j['steps'][1]['handoff']['review']['attestation_mode'],'QA_SYNTHETIC')
  with tempfile.TemporaryDirectory() as t:
   p=Path(t)/'sample.json';w.save(j,p);s=Session();s.confirm(True);s.open(p);pr=s.proposal()
   with self.assertRaisesRegex(r.Block,'QA_JOB_READ_ONLY'):s.next(pr['proposal_sha256'],'operator',CHECKS)
 def test_b_exporter_refuses_d(self):
  with tempfile.TemporaryDirectory() as t:
   p=Path(t)/'d.json';p.write_bytes(r.canon(self.jobs['meeting']['steps'][-1]))
   with self.assertRaisesRegex(r.Block,'RESULT_CONTRACT'):o.c.verified(p,True)
 def test_office_no_partial_and_no_overwrite(self):
  with tempfile.TemporaryDirectory() as t:
   d=Path(t);p=d/'job.json';w.save(self.jobs['source'],p);out=d/'out'
   with patch.object(o.c.render,'render_pdf',side_effect=r.Block('PDF_RENDER_FAILED')):
    with self.assertRaisesRegex(r.Block,'PDF_RENDER_FAILED'):o.export(p,True,out)
   self.assertFalse(out.exists());self.assertEqual(list(d.iterdir()),[p])
   out.mkdir();(out/'keep').write_text('KEEP')
   with self.assertRaisesRegex(r.Block,'OUTPUT_EXISTS'):o.export(p,True,out)
   self.assertEqual((out/'keep').read_text(),'KEEP')
if __name__=='__main__':unittest.main()
