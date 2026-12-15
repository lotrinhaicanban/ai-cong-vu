"""Build once on the maintainer's machine. End users only need the HTML."""
from pathlib import Path
import sys, base64, json
root = Path(__file__).resolve().parent
sys.path.insert(0, str(root.parent))
from evidence import verify, read, Q, H, SK, sha, PENDING, compile_cases, checks

plans, turns = verify()
priority = read(Q/'priority.json')
matrix = [r for r in compile_cases() if r['method']=='prompt']
assert len(matrix)==384 and len(plans)==128 and len(priority)==22
assets, rows, order = {}, {}, []
for k, p in plans.items():
    usable = p['classification'] in ('API_READY','MULTI_TURN')
    rows[k] = dict(**p, prompts=turns[k] if usable else [], files=[])
for item in priority:
    s,c = item['skill'], item['case']
    k = s+'-'+c
    order.append(k)
    if s=='SK04':
        continue
    folder = Q/'manual/input'/s
    f = folder/(c+'.txt')
    assert sha(f)==item['hash']
    prompt = f.read_text('utf8')
    assert sha(prompt.encode())==item['hash']
    r = rows.setdefault(k,dict(id=k,skill=s,case=c,version=SK[s]['version'],
        classification='MANUAL_REQUIRED',files=[],prompts=[],hashes=[],registry=None))
    if r['prompts']:
        assert r['prompts']==[prompt]
    r.update(prompts=[prompt],hashes=[item['hash']],goal=item['criterion'].strip())
    if s!='SK03':  # SK03 sources already embedded verbatim in the pinned text
        for name in item['files'].split():
            raw=(folder/name).read_bytes()
            assets[name]=dict(hash=sha(raw),data=base64.b64encode(raw).decode())
            r['files'].append(name)
for k,r in rows.items():
    if r['prompts']:
        assert r['skill']!='SK04'
        r['reference']=checks(k,r['prompts'][0],'')
        assert [sha(t.encode()) for t in r['prompts']]==r['hashes']
assert len(order)==len(set(order))==22
from regression import add
data=dict(retest=add(rows),rows=rows,order=order,assets=assets,matrix=matrix,pending=PENDING,
          fields=read(H/'record.schema.json')['required'],names={k:v['name'] for k,v in SK.items()})
import sys
sys.path.insert(0,str(Q/'hybrid'))
from lite_pack import add_hybrid
add_hybrid(data)
html=(root/'layout.html').read_text('utf8').replace('/*APP*/',(Q/'hybrid/contracts.js').read_text('utf8')+'\n'+(root/'rules.js').read_text('utf8')+'\n'+(root/'lite.js').read_text('utf8'))
html=html.replace('/*DATA*/',json.dumps(data,ensure_ascii=False,separators=(',',':')).replace('<',r'\u003c'))
(root/'FREE-TEST-LITE.html').write_bytes(html.encode())
for pool in [order,list(plans)]:
    print(len(pool),sum(bool(rows.get(k,{}).get('prompts')) for k in pool),
          sum(bool(rows.get(k,{}).get('files')) for k in pool))
