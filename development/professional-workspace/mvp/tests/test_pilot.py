"""Controller and interactive CLI negative/positive checks; no Office dependency."""
import sys,tempfile,unittest
from pathlib import Path
from unittest.mock import patch
sys.path.insert(0,str(Path(__file__).resolve().parents[1]))
import pilot as p
import pilot_cli
import runner as r
import workflow as w

class PilotTests(unittest.TestCase):
    def setUp(self):
        self.tmp=tempfile.TemporaryDirectory();self.base=Path(self.tmp.name);self.p=p.Pilot();self.p.confirm(True);self.p.choose_workspace(self.base)
    def tearDown(self):self.tmp.cleanup()
    def check(self):return {k:True for k in w.CHECKS}
    def advance(self):
        v=self.p.present();return self.p.advance(v['proposal_sha256'],'operator',self.check())
    def complete(self,key):
        self.p.start(key)
        while self.p.present()['can_review']:self.advance()
        return self.p.present()
    def test_permission_required(self):
        self.p.confirm(False)
        with self.assertRaisesRegex(r.Block,'OPERATOR_PERMISSION'):self.p.start('meeting')
        self.assertEqual(list(self.base.iterdir()),[])
    def test_blocked_choices(self):
        for key in ('source','report','SK04','unknown'):
            with self.assertRaisesRegex(r.Block,'PILOT_RECIPE'):self.p.start(key)
        self.assertEqual(list(self.base.iterdir()),[])
    def test_active_case_protect(self):
        self.p.start('meeting')
        for fn in (lambda:self.p.start('dossier'),lambda:self.p.choose_workspace(self.base)):
            with self.assertRaisesRegex(r.Block,'PILOT_ACTIVE_JOB'):fn()
    def test_three_recipes(self):
        for key,n in [('meeting',4),('dossier',3),('source-dossier',2)]:
            v=self.complete(key);self.assertEqual((v['index'],v['state'],v['can_export']),(n,'DRAFT_COMPLETE',True))
            self.assertEqual(self.p.counts['handoff'],n-1);self.assertFalse(self.p.current()['release_authorized'])
            self.assertEqual(len(list(self.p.session.path.parent.glob('aicv-job-*.json'))),n);self.p.new_case()
        self.assertEqual(len(list(self.base.iterdir())),3)
    def test_missing_review(self):
        self.p.start('meeting');v=self.p.present();checks=self.check();checks['source']=False
        with self.assertRaisesRegex(r.Block,'REVIEW_INCOMPLETE'):self.p.advance(v['proposal_sha256'],'operator',checks)
        self.assertEqual(len(self.p.current()['steps']),1)
    def test_wrong_sha(self):
        self.p.start('meeting');self.p.present()
        with self.assertRaisesRegex(r.Block,'PROPOSAL_NOT_SHOWN'):self.p.advance('0'*64,'operator',self.check())
    def test_wrong_role(self):
        self.p.start('meeting');v=self.p.present()
        with self.assertRaises(r.Block):self.p.advance(v['proposal_sha256'],'administrator',self.check())
    def test_no_advance_without_presentation(self):
        self.p.start('meeting')
        with self.assertRaisesRegex(r.Block,'PROPOSAL_NOT_SHOWN'):self.p.advance(None,'operator',self.check())
    def test_no_partial_export(self):
        self.p.start('meeting')
        with self.assertRaisesRegex(r.Block,'PILOT_INCOMPLETE'):self.p.export()
        with self.assertRaisesRegex(r.Block,'PILOT_EXPORT_FIRST'):self.p.record(None,{},'NOT_ASSESSED')
    def test_resume_latest(self):
        self.p.start('meeting');old=self.p.session.path;self.advance();latest=self.p.session.path;self.p.new_case()
        with self.assertRaisesRegex(r.Block,'PILOT_SELECT_LATEST'):self.p.resume(old)
        j=self.p.resume(latest);self.assertEqual(len(j['steps']),2);self.assertEqual(self.p.segment,'RESUMED_SEGMENT');self.assertEqual(self.p.counts['resume'],1)
    def test_resume_other_directory(self):
        self.p.start('meeting');path=self.p.session.path;self.p.new_case();other=self.base/'other';other.mkdir();self.p.choose_workspace(other)
        with self.assertRaisesRegex(r.Block,'PILOT_PATH'):self.p.resume(path)
    def test_saved_snapshot_changed(self):
        self.p.start('dossier');v=self.p.present();self.p.session.path.write_text('{}')
        with self.assertRaises(r.Block):self.p.advance(v['proposal_sha256'],'operator',self.check())
    def test_revoking_keeps_disk(self):
        self.p.start('meeting');path=self.p.session.path;self.p.confirm(False);self.assertTrue(path.exists());self.assertIsNone(self.p.workspace)
    def test_mapping_held(self):
        self.p.start('meeting');self.advance();v=self.p.present()
        self.assertIn('M04',v['mapping']);self.assertIn('NV-H',v['mapping']);self.assertIn('M05',v['mapping'])
        self.assertIn('source_refs',v['sources'])
    def test_no_qa_mode(self):
        self.p.start('meeting');path=self.p.session.path;self.p.new_case()
        # Independently generated QA-mode snapshot is never accepted as a pilot resumption.
        import uuid
        j=w.start('meeting',uuid.uuid4().hex,True,review_mode='QA_SYNTHETIC')
        qp=path.parent/f"aicv-job-{j['job_id']}-01.json";w.save(j,qp)
        with self.assertRaisesRegex(r.Block,'PILOT_RECIPE_OR_MODE'):self.p.resume(qp)
    def test_observation_enum(self):
        good={k:'NOT_CHECKED' for k in ('word','excel','pdf')}
        self.assertEqual(p.observation_values(None,good,'NOT_ASSESSED')['office'],good)
        for v in (True,0,6,'5'):
            with self.assertRaisesRegex(r.Block,'PILOT_RATING'):p.observation_values(v,good,'NOT_ASSESSED')
        with self.assertRaisesRegex(r.Block,'PILOT_OFFICE_DECLARATION'):p.observation_values(3,{'word':'PASS'},'NOT_ASSESSED')
        with self.assertRaisesRegex(r.Block,'PILOT_ISSUE'):p.observation_values(3,good,'PASS')
    def test_cli_denial(self):
        self.assertEqual(pilot_cli.main(['--workspace',str(self.base),'--case','meeting'],ask=lambda _:'K',show=lambda _:None),2)
        self.assertEqual(list(self.base.iterdir()),[])
    def test_cli_stop_before_handoff(self):
        ans=iter(['GIA LAP','operator','K'])
        self.assertEqual(pilot_cli.main(['--workspace',str(self.base),'--case','meeting'],ask=lambda _:next(ans),show=lambda _:None),0)
        self.assertEqual(len(list(self.base.glob('*/aicv-job-*.json'))),1)
    def test_symlink_folder(self):
        link=self.base/'link';link.symlink_to(self.base,target_is_directory=True)
        with self.assertRaisesRegex(r.Block,'LOCAL_DIRECTORY'):self.p.choose_workspace(link)
if __name__=='__main__':unittest.main()
