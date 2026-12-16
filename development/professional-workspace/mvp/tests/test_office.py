import copy,sys,tempfile,unittest,zipfile
from pathlib import Path
from unittest.mock import patch
sys.path.insert(0,str(Path(__file__).resolve().parents[1]))
import runner as r,office_export as o
class TestOffice(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.reg=r.registry();cls.q=r.make_request('SK10:acknowledge',cls.reg,'1'*32)
        cls.result=r.execute(cls.q,cls.reg)
    def setUp(self):
        self.tmp=tempfile.TemporaryDirectory();self.dir=Path(self.tmp.name);self.path=self.dir/'r.json';self.out=self.dir/'out'
        self.path.write_bytes(r.canon(self.result))
    def tearDown(self):self.tmp.cleanup()
    def blocked(self,fn,code):
        with self.assertRaisesRegex(r.Block,code):fn()
        self.assertFalse(self.out.exists())
    def edit(self,f):
        obj=copy.deepcopy(self.result);f(obj);obj.pop('result_sha256');obj['result_sha256']=r.sha(r.canon(obj));self.path.write_bytes(r.canon(obj))
    def test_permission_before_read(self):
        with patch.object(r,'read_limited',side_effect=AssertionError):
            self.blocked(lambda:o.export(self.path,False,self.out),'OPERATOR_PERMISSION')
    def test_wrong_mode_or_release(self):
        for key,val in [('method','API'),('release_authorized',True),('schema','wrong')]:
            self.edit(lambda x:x.update({key:val}));self.blocked(lambda:o.verified(self.path,True),'RESULT_CONTRACT')
    def test_locked_routes(self):
        for tid,code in [('SK04:ocr','BLOCKED_RECOVERY'),('SK01:letter','NOT_CONNECTED'),('SK05:unknown','NOT_CONNECTED'),('unknown','NOT_CONNECTED')]:
            self.edit(lambda x:x['request'].update(task_id=tid));self.blocked(lambda:o.verified(self.path,True),code)
    def test_permission_revalidated(self):
        for key,val in [('permission',False),('suspected_sensitive',True),('scope','real')]:
            self.edit(lambda x:x['request'].update({key:val}));self.blocked(lambda:o.verified(self.path,True),'PERMISSION_OR_SCOPE')
    def test_pins(self):
        for key in ('engine_hash','fixture_hash','registry_sha256','skill_version'):
            self.edit(lambda x:x['request'].update({key:'stale'}));self.blocked(lambda:o.verified(self.path,True),'REQUEST_PIN')
    def test_full_replay_with_rehashed_result(self):
        for field,val in [('input_sha256','0'*64),('state','DRAFT_REVIEW'),('source_refs',[]),('limits',[])]:
            if self.result[field]==val:continue
            self.edit(lambda x:x.update({field:val}));self.blocked(lambda:o.verified(self.path,True),'RESULT_REPLAY')
        def forge(x):
            a=x['artifacts'][0];a['text']+='\nFORGED';a['size']=len(a['text'].encode());a['sha256']=r.sha(a['text'].encode())
        self.edit(forge);self.blocked(lambda:o.verified(self.path,True),'RESULT_REPLAY')
    def test_duplicate_noncanonical(self):
        raw=self.path.read_bytes()
        self.path.write_bytes(raw+b'\n');self.blocked(lambda:o.verified(self.path,True),'RESULT_CANONICAL')
        self.path.write_bytes(b'{"schema":"x",'+raw[1:]);self.blocked(lambda:o.verified(self.path,True),'DUPLICATE_KEY')
    def test_overwrite(self):
        self.out.mkdir();(self.out/'keep').write_bytes(b'keep')
        with self.assertRaisesRegex(r.Block,'OUTPUT_EXISTS'):o.export(self.path,True,self.out)
        self.assertEqual((self.out/'keep').read_bytes(),b'keep')
    def test_render_fail_no_partial(self):
        with patch.object(o.render,'render_pdf',side_effect=r.Block('PDF_RENDER_FAILED')):
            self.blocked(lambda:o.export(self.path,True,self.out),'PDF_RENDER_FAILED')
        self.assertEqual({x.name for x in self.dir.iterdir()},{'r.json'})
    def test_missing_dependencies(self):
        with patch.object(o.render,'dependencies',side_effect=r.Block('MISSING_OFFICE_DEPENDENCIES')):
            self.blocked(lambda:o.export(self.path,True,self.out),'MISSING_OFFICE_DEPENDENCIES')
    def test_guard_injections(self):
        for name,body,code in [('a.xml','<t><f>1+1</f></t>','OOXML_ACTIVE'),('a.rels','<Relationship TargetMode="External"/>','OOXML_EXTERNAL'),('../a.xml','<x/>','OOXML_PATH'),('word/vbaProject.bin','x','OOXML_ACTIVE'),('a.xml','<!DOCTYPE x><x/>','OOXML_DTD')]:
            p=self.dir/'bad.zip'
            with zipfile.ZipFile(p,'w') as z:z.writestr(name,body)
            self.blocked(lambda:o.guard_zip(p),code)
    def test_excel_text_and_typed_zero(self):
        from openpyxl import Workbook,load_workbook
        vals=['=1+1','+1','-1','@a','#DIV/0!','  =1  ','\t=2','  tiếng Việt  ',0,False,None]
        w=Workbook()
        for i,v in enumerate(vals,1):o.render.literal(w.active.cell(i,1),v)
        p=self.dir/'literal.xlsx';w.save(p);o.guard_zip(p);w=load_workbook(p)
        for i,v in enumerate(vals,1):
            c=w.active.cell(i,1);e=o.render.excel_value(v);self.assertEqual(type(c.value),type(e));self.assertEqual(c.value,e);self.assertNotIn(c.data_type,('f','e'))
        w.close()
    def test_manifest_tamper(self):
        self.out.mkdir()
        for n in o.FILES:(self.out/n).write_bytes(b'known')
        m=dict(schema=o.SCHEMA,release_authorized=False,files={n:r.sha(b'known') for n in o.FILES})
        (self.out/'manifest.json').write_bytes(r.canon(m));self.assertEqual(o.verify_manifest(self.out),m)
        (self.out/'report.json').write_bytes(b'changed')
        with self.assertRaisesRegex(r.Block,'OFFICE_HASH'):o.verify_manifest(self.out)
    def test_zero_replay_projection(self):
        q=copy.deepcopy(self.q)
        key=next(k for k,v in q['fields'].items() if type(v) is int)
        q['fields'][key]=0;q['fields_sha256']=r.sha(r.canon(q['fields']))
        z=r.execute(q,self.reg);self.path.write_bytes(r.canon(z));env,route=o.verified(self.path,True);m=o.model.build(env,route)
        self.assertTrue(any(x['kind']=='integer' and x['value']==0 for x in m['ledger']))
        x=self.dir/'zero.xlsx';o.render.make_xlsx(m,x);o.guard_zip(x);self.assertGreater(o.render.verify_xlsx(m,x),0)
if __name__=='__main__':unittest.main()
