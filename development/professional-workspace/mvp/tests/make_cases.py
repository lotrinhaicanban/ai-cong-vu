"""Generate temporary, independent real result envelopes for Node contract/UI QA."""
import json,sys,uuid
from pathlib import Path
MVP=Path(__file__).resolve().parents[1];sys.path.insert(0,str(MVP));import runner as r
out=Path(sys.argv[1]);out.mkdir(exist_ok=False)
reg=r.registry();index=[]
for route in reg['tasks']:
    if route['mode']!='OFFLINE_CANDIDATE':continue
    q=r.make_request(route['id'],reg,uuid.uuid4().hex)
    z=r.execute(q,reg);p=out/(route['id'].replace(':','-')+'.json');r.save_new(z,p);index.append(p.name)
(out/'index.json').write_text(json.dumps(index),encoding='utf8')
