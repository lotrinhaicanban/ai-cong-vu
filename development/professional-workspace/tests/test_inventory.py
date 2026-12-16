import hashlib,json,subprocess,sys,unittest
from pathlib import Path
from html.parser import HTMLParser
ROOT=Path(__file__).resolve().parents[1]
I=json.loads((ROOT/'inventory.json').read_text())
C=json.loads((ROOT/'catalog.json').read_text())
class Design(unittest.TestCase):
    def test_ten_skills(self):self.assertEqual([x['id'] for x in I['skills']],[f'SK{i:02d}' for i in range(1,11)])
    def test_versions(self):self.assertEqual([x['candidate'] for x in I['skills']],['0.6','0.3','0.5','0.4','0.5']+['0.1']*5)
    def test_snapshot(self):self.assertEqual([x['public_snapshot'] for x in I['skills']],['0.2','0.1','0.1','0.1','0.1']+[None]*5)
    def test_modes(self):self.assertEqual({m:sum(s['route_mode']==m for s in I['skills']) for m in ['FIXTURE_ONLY','BLOCKED_RECOVERY','OFFLINE_CANDIDATE']},{'FIXTURE_ONLY':4,'BLOCKED_RECOVERY':1,'OFFLINE_CANDIDATE':5})
    def test_lock(self):s=I['skills'][3];self.assertFalse(s['distribution']);self.assertIsNone(s['engine_path']);self.assertEqual(I['history']['SK04']['T11'],'0/3 LOCKED')
    def test_history_separate(self):
        h=I['history'];self.assertEqual(sum(x.get('ai_history_WEB013G',0) for x in I['skills']),384);self.assertEqual(sum(x.get('ai_planned',0) for x in I['skills']),360);self.assertEqual(h['web014a_design_planned'],180);self.assertEqual(h['free_responses_NEED_REVIEW'],39)
    def test_pin_shape(self):
        for s in I['skills']:
            self.assertRegex(s['registry_git_blob'],r'^[0-9a-f]{40}$')
            if s['engine_path']:self.assertRegex(s['engine_git_blob'],r'^[0-9a-f]{40}$')
    def test_route_no_lock(self):self.assertEqual(len(C['tasks']),36);self.assertEqual(len({x['id'] for x in C['tasks']}),36);self.assertNotIn('SK04',{x['skill'] for x in C['tasks']})
    def test_route_mapping(self):
        by={x['id']:x for x in I['skills']}
        for t in C['tasks']:
            s=by[t['skill']];self.assertEqual(t['version'],s['candidate']);self.assertEqual(t['mode'],s['route_mode']);self.assertEqual(t['stage'],'PROPOSED_ADAPTER')
    def test_recipe_edges(self):
        ids={x['id'] for x in C['tasks']};self.assertEqual(len(C['recipes']),4)
        self.assertEqual(sum(len(r['edges']) for r in C['recipes']),9)
        for r in C['recipes']:self.assertTrue(set(r['steps'])<=ids);self.assertEqual(len(r['edges']),len(r['steps'])-1)
    def test_no_release(self):self.assertFalse(I['release_authorized']);self.assertFalse(C['release_authorized']);self.assertTrue(all(not s['release_authorized'] for s in I['skills']))
    def test_reproducibility(self):
        files=['catalog.json','WORKSPACE-DESIGN.html'];before={p:hashlib.sha256((ROOT/p).read_bytes()).digest() for p in files}
        for n in ['build_catalog.py','generate.py']:subprocess.run([sys.executable,'-B',str(ROOT/n)],check=True)
        self.assertEqual(before,{p:hashlib.sha256((ROOT/p).read_bytes()).digest() for p in files})
    def test_static_html(self):
        class P(HTMLParser):
            def __init__(self):super().__init__();self.ids=[];self.remote=[];self.forms=[]
            def handle_starttag(self,tag,attrs):
                x=dict(attrs)
                if 'id' in x:self.ids.append(x['id'])
                for k in ('href','src','action'):
                    if k in x:self.remote.append(x[k])
                if tag=='form':self.forms.append(x)
        p=P();p.feed((ROOT/'WORKSPACE-DESIGN.html').read_text());self.assertEqual(len(p.ids),len(set(p.ids)));self.assertFalse(p.remote);self.assertFalse(p.forms)
if __name__=='__main__':unittest.main()
