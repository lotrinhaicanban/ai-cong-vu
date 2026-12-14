from jsonschema import ValidationError
import tempfile,unittest
from runner import *

class Negative(unittest.TestCase):
    def test_totals(self):
        with self.assertRaises((ValueError,ValidationError)):
            progress(compile_cases(),dict(read(Q/'counts.json'),SK05=102))
    def test_mock_only(self):
        with tempfile.TemporaryDirectory() as t:
            root=Path(t)
            p=root/'demo'
            p.mkdir()
            c=compile_cases()[0]
            d=read(Q/'manual/run.json')
            d.update({k:SK['SK01'][k] for k in ('version','commit','archive','core')})
            d.update(run_id='demo',case_id=c['id'],skill='SK01',platform='ChatGPT',time='2026-12-14T10:00:00+07:00',
                     adapter=sha(Q/'ChatGPT.md'),result='BLOCKED',reason='Synthetic validator only')
            save(p/'run.json',d)
            self.assertEqual(inspect_runs(root)[1],1)
            for change in [dict(version='1'),dict(result='PASS'),dict(adapter='x'),dict(run_id=''),dict(core='abc')]:
                save(p/'run.json',dict(d,**change))
                with self.assertRaises((ValueError,ValidationError)):
                    inspect_runs(root)
            save(p/'run.json',d)
            (root/'second').mkdir()
            save(root/'second/run.json',d)
            with self.assertRaises((ValueError,ValidationError)):
                inspect_runs(root)

if __name__=='__main__':
    unittest.main()
