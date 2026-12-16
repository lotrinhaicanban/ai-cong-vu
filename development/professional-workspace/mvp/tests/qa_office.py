"""Run every connected route via the real B runner and all three Office formats."""
import argparse,sys
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parents[1]))
import runner as r,office_export as office
def main():
    p=argparse.ArgumentParser();p.add_argument('--out',type=Path,required=True);p.add_argument('--renderer',default='auto');a=p.parse_args()
    a.out.mkdir(exist_ok=False,parents=True);results=a.out/'results';results.mkdir();packs=a.out/'packs';packs.mkdir()
    reg=r.registry();tasks=[t for t in reg['tasks'] if t['mode']=='OFFLINE_CANDIDATE']
    def one(t):
        name=t['id'].replace(':','-')
        try:
            q=r.make_request(t['id'],reg,r.sha(name.encode())[:32]);z=r.execute(q,reg)
            path=results/(name+'.json');r.save_new(z,path)
            m=office.export(path,True,packs/name,a.renderer);m.pop('output_dir');return dict(task=t['id'],status='TECHNICAL_OK',manifest=m)
        except Exception as e:return dict(task=t['id'],status='ERROR',error=str(e) if isinstance(e,r.Block) else type(e).__name__)
    rows=[one(t) for t in tasks]
    for row in rows:print(row['task'],row['status'],row.get('error',''),flush=True)
    (a.out/'qa.json').write_bytes(r.canon(dict(rows=rows,technical_ok=sum(x['status']=='TECHNICAL_OK' for x in rows),total=len(rows),ai_api_requests=0,release_authorized=False)))
    return int(any(x['status']!='TECHNICAL_OK' for x in rows))
if __name__=='__main__':sys.exit(main())
