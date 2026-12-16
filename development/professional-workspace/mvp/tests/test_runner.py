import copy, hashlib, json, os, subprocess, sys, tempfile, unittest, uuid
from pathlib import Path
from unittest.mock import patch
MVP=Path(__file__).resolve().parents[1];sys.path.insert(0,str(MVP))
import runner as r
import build_registry as builder
import generate

class RunnerTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):cls.reg=r.registry()
    def request(self,tid='SK06:minutes',edit=None):
        q=r.make_request(tid,self.reg,uuid.uuid4().hex)
        if edit:q['fields'].update(edit);q['fields_sha256']=r.sha(r.canon(q['fields']))
        return q
    def blocked(self,q,code):
        with patch.object(r,'pinned') as read, self.assertRaisesRegex(r.Block,code):r.execute(q,self.reg)
        read.assert_not_called()
    def test_registry_reproducible(self):
        self.assertEqual(builder.build(r.ROOT),self.reg)
        self.assertEqual(r.sha((MVP/'registry.json').read_bytes()),r.REGISTRY_SHA)
        self.assertEqual(len(self.reg['skills']),10);self.assertEqual(len(self.reg['tasks']),36)
        self.assertEqual(sum(x['mode']=='OFFLINE_CANDIDATE' for x in self.reg['tasks']),30)
    def test_operator_before_read(self):
        with patch.object(r,'read_limited') as rd, self.assertRaisesRegex(r.Block,'OPERATOR_PERMISSION'):r.process('/does-not-exist',False)
        rd.assert_not_called()
    def test_gate_flags(self):
        for k,v in [('permission',False),('permission',1),('scope','real'),('suspected_sensitive',True),('suspected_sensitive',0)]:
            with self.subTest(k=k,v=v):q=self.request();q[k]=v;self.blocked(q,'PERMISSION_OR_SCOPE')
    def test_lock_and_unconnected(self):
        for t in ['SK04:ocr','sk04:ocr','SK04','SK01:letter','SK02:report','SK03:tasks','SK05:inspect','SK99:abc']:
            with self.subTest(t=t):
                q=self.request();q['task_id']=t;self.blocked(q,'BLOCKED_RECOVERY|NOT_CONNECTED')
    def test_extra_paths_and_method(self):
        for key in ['path','command','engine','method','release_authorized']:
            q=self.request();q[key]='anything';self.blocked(q,'REQUEST_SCHEMA')
    def test_pins(self):
        for key in ('registry_sha256','fixture_hash','engine_hash','skill_version'):
            q=self.request();q[key]='bad';self.blocked(q,'REQUEST_PIN')
    def test_bad_fields(self):
        for key,val in [('data/confirmed_fields/received',True),('data/confirmed_fields/received',-1),('data/confirmed_fields/received','0'),('data/confirmed_fields/date','2026-02-30')]:
            q=self.request('SK10:acknowledge',{key:val});self.blocked(q,'FIELD_TYPE')
        self.blocked(self.request('SK07:tracker',{'data/source_packet':'replacement'}),'FIELD_SET')
        q=self.request('SK07:tracker');q['fields_sha256']='bad';self.blocked(q,'FIELD_HASH')
    def test_json_duplicate_nan(self):
        for a in [b'{"a":1,"a":2}',b'{"a":NaN}',b'\xff']:
            with self.assertRaises(r.Block):r.parse(a)
    def test_size_and_symlink(self):
        with tempfile.TemporaryDirectory() as d:
            p=Path(d)/'a';p.write_bytes(b'x'*33)
            with self.assertRaisesRegex(r.Block,'FILE_LIMIT'):r.read_limited(p,32)
            if os.name!='nt':
                q=Path(d)/'b';q.symlink_to(p)
                with self.assertRaisesRegex(r.Block,'NOT_REGULAR_FILE'):r.read_limited(q,64)
    def test_pin_drift(self):
        with tempfile.TemporaryDirectory() as d:
            t=r.route(self.reg,'SK06:minutes')
            p=Path(d)/t['fixture'];p.parent.mkdir(parents=True);p.write_text('{}')
            with self.assertRaisesRegex(r.Block,'PIN_MISMATCH'):r.execute(self.request(),self.reg,Path(d))
    def test_timeout(self):
        with patch.object(r.subprocess,'run',side_effect=subprocess.TimeoutExpired(['python'],20)),self.assertRaisesRegex(r.Block,'ENGINE_TIMEOUT'):r.execute(self.request(),self.reg)
    def test_subprocess_shell_and_env(self):
        original=subprocess.run
        with patch.object(r.subprocess,'run',wraps=original) as run:
            r.execute(self.request(),self.reg);args,kw=run.call_args
        self.assertFalse(kw['shell']);self.assertEqual(kw['timeout'],20);self.assertNotIn('OPENAI_API_KEY',kw['env'])
        self.assertIn('-S',args[0]);self.assertIn('-E',args[0]);self.assertIn('--confirm-synthetic',args[0])
    def test_all_tasks(self):
        states={};artifact_count=0
        for t in self.reg['tasks']:
            if t['mode']!='OFFLINE_CANDIDATE':continue
            with self.subTest(task=t['id']):
                q=self.request(t['id']);out=r.execute(q,self.reg)
                self.assertEqual(out['request'],q);self.assertEqual(out['method'],'OFFLINE');self.assertTrue(out['review_required']);self.assertFalse(out['release_authorized'])
                self.assertEqual(out['input_sha256'],r.sha(out['input_json'].encode()))
                z=copy.deepcopy(out);h=z.pop('result_sha256');self.assertEqual(h,r.sha(r.canon(z)))
                names=[a['name'] for a in out['artifacts']];self.assertEqual(names,t['artifacts'])
                for a in out['artifacts']:
                    self.assertEqual(a['size'],len(a['text'].encode()));self.assertEqual(a['sha256'],r.sha(a['text'].encode()))
                    if a['name'].endswith('.csv'):self.assertTrue(a['text'].startswith('\ufeff'))
                states[out['state']]=states.get(out['state'],0)+1;artifact_count+=len(names)
        self.assertEqual(states,{'DRAFT_LIMITED':25,'DRAFT_REVIEW':5});self.assertEqual(artifact_count,127)
    def test_typed_edits(self):
        cases=[('SK06:agenda',{'data/agenda_items/0/minutes':9,'data/agenda_items/1/minutes':16}),
        ('SK07:tracker',{'data/as_of':'2026-12-18'}),('SK08:effectiveness',{'data/as_of':'2027-01-01'}),
        ('SK09:handover',{'data/declared_transfer_date':'2026-12-17'}),('SK10:acknowledge',{'data/confirmed_fields/received':0})]
        for tid,edited in cases:
            with self.subTest(tid=tid):
                a=r.execute(self.request(tid,edited),self.reg)
                actual=json.loads(a['input_json']);self.assertEqual({x['path']:x['value'] for x in a['input_diff']},edited)
                for p,value in edited.items():
                    obj=actual
                    for k in p.split('/'):obj=obj[int(k)] if isinstance(obj,list) else obj[k]
                    self.assertEqual(obj,value)
                if tid=='SK10:acknowledge':
                    data=json.loads(next(x['text'] for x in a['artifacts'] if x['name']=='result.json'));self.assertEqual(data['protected_fields']['received'],0)
    def test_invalid_schedule_stops(self):
        q=self.request('SK10:reschedule',{'data/confirmed_fields/new_time':'08:00'})
        with self.assertRaisesRegex(r.Block,'ENGINE_CLARIFY_OR_ERROR'):r.execute(q,self.reg)
    def test_immutable_save(self):
        with tempfile.TemporaryDirectory() as d:
            p=Path(d)/'out.json';p.write_bytes(b'original')
            with self.assertRaisesRegex(r.Block,'OUTPUT_EXISTS'):r.save_new({},p)
            self.assertEqual(p.read_bytes(),b'original')
    def test_wrong_manifest(self):
        with tempfile.TemporaryDirectory() as d:
            p=Path(d);(p/'manifest.json').write_text('{}')
            with self.assertRaisesRegex(r.Block,'OUTPUT_NAMES'):r.verify_engine_output(p,r.route(self.reg,'SK06:minutes'))
    def test_html_hash_and_offline(self):
        import base64,re
        text=(MVP/'WORKSPACE.html').read_text(encoding='utf8')
        self.assertEqual(text,generate.generate());script=re.search(r'<script>(.*)</script>',text,re.S).group(1)
        self.assertIn("sha256-"+base64.b64encode(hashlib.sha256(script.encode()).digest()).decode(),text)
        self.assertIn("connect-src 'none'",text)
        self.assertNotRegex(text,r'(?:src|href)=["\']https?://')
        self.assertNotIn('fetch(',script);self.assertNotIn('XMLHttpRequest',script)
if __name__=='__main__':unittest.main()
