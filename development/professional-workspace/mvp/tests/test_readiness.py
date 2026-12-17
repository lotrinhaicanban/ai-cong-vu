import sys,tempfile,unittest
from pathlib import Path
from unittest.mock import patch
sys.path.insert(0,str(Path(__file__).resolve().parent))
import qa_readiness as q

class Readiness(unittest.TestCase):
    def test_permission_before_read(self):
        with patch.object(q,'local_dir',side_effect=AssertionError('read before gate')):
            with self.assertRaisesRegex(q.r.Block,'OPERATOR_PERMISSION'):
                q.audit('missing','missing',False)
    def test_destination_no_overwrite(self):
        with tempfile.TemporaryDirectory() as t:
            dest=Path(t)
            self.assertEqual(q.main(['--confirm-synthetic','--out',str(dest)]),2)
            self.assertFalse(list(dest.iterdir()))
    def test_incomplete_pair(self):
        with tempfile.TemporaryDirectory() as t:
            dest=Path(t)/'new'
            self.assertEqual(q.main(['--confirm-synthetic','--out',str(dest),'--office-run','unused']),2)
            self.assertFalse(dest.exists())
    def test_model_replay_not_just_hash(self):
        with tempfile.TemporaryDirectory() as t:
            path=Path(t)
            (path/'report.json').write_bytes(q.r.canon({'state':'FAKE_APPROVAL'}))
            with self.assertRaisesRegex(q.r.Block,'QA_REPORT_REPLAY'):
                q.read_model(path,{'state':'DRAFT'}, {})
    def test_manifest_binding(self):
        with tempfile.TemporaryDirectory() as t:
            path=Path(t);m={'task_id':'task','result_sha256':'a','input_sha256':'b','run_id':'r'}
            (path/'report.json').write_bytes(q.r.canon(m))
            man=dict(task_id='task',source_result_sha256='wrong',source_input_sha256='b',run_id='r',method='OFFLINE',release_authorized=False,review_required=True)
            with self.assertRaisesRegex(q.r.Block,'QA_BINDING'):
                q.read_model(path,m,man)

if __name__=='__main__':unittest.main()
