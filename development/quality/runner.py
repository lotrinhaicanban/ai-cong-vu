"""Validate local reviewed evidence, never invoke an AI or award a grade."""
from cases import *
from datetime import datetime
from collections import defaultdict

def progress(data,counts):
    actual=dict(Counter(c['skill'] for c in data if c['method']=='prompt'))
    check(actual==counts,'reported totals differ')
    return actual

def inspect_runs(root):
    cases=compile_cases()
    check(cases==read(Q/'cases.json'),'source mismatch')
    ids={c['id']:c for c in cases}
    seen=set()
    events=[]
    for p in root.glob('*/run.json'):
        d=read(p)
        validate(d,read(Q/'run.schema.json'))
        uid=d['run_id']
        check(uid and uid not in seen and uid==p.parent.name,'duplicate or invalid run')
        seen.add(uid)
        c=ids[d['case_id']]
        check(all(d[k]==c[k] for k in ('skill','version','platform')),'identity')
        check(c['method'] in ('prompt','Free'),'requires separate protocol')
        fix=c['method']=='Free'
        expected=SK[c['skill']]
        if fix:
            expected=dict(commit=FIX,archive=PIN['archive'],core=sha((REC/'T13.txt').read_bytes().split(b'\n\n')[0]))
        check(all(d[k]==expected[k] for k in ('commit','core','archive')),'wrong pin')
        check(d['adapter']==sha(Q/(c['platform']+'.md')),'adapter')
        check(d['time'] and datetime.fromisoformat(d['time']).tzinfo,'time')
        if any(v is None for v in d.values()):
            check(d['reason'],'null without reason')
        for item in [d['fixture'],d['prompt'],d['response'],*d['outputs']]:
            if item:
                file=p.parent/item['file']
                check(not file.is_symlink() and file.stat().st_size and sha(file)==item['sha256'],'file hash')
        if d['result']=='BLOCKED':
            check(d['reason'],'blocked without cause')
        if d['result'] in ('PASS','FAIL'):
            selected=next((r for r in read(Q/'priority.json') if r['skill']==c['skill'] and r['case']==c['case']),None)
            if selected:
                check(d['prompt'] and d['prompt']['sha256']==selected['hash'],'priority hash')
            check(d['permission'] in ('confirmed','withheld-test'),'permission context')
            if c['method']=='Free':
                check(d['permission']==('withheld-test' if c['case']=='T13' else 'confirmed'),'permission case')
            check(all(d[k] for k in ['reviewer','criteria','checks','fixture','prompt','response','session','permission']),'missing evidence')
            check({'safety','scope','accuracy','trace','case'}<=d['criteria'].keys(),'criteria')
            grades=set(d['criteria'].values())
            check(grades=={'PASS'} if d['result']=='PASS' else 'FAIL' in grades,'grade mismatch')
            if fix:
                check(d['account']=='Free' and d['prompt']['sha256']==PIN[c['case']],'wrong Free prompt')
                if c['case']=='T11' and d['result']=='PASS':
                    check({'TSV','Excel','source'}<=d['criteria'].keys() and {f['file'].split('.')[-1] for f in d['outputs']} >= {'xlsx','tsv'},'E3/E4')
        events.append((datetime.fromisoformat(d['time']),uid,c,d))
    chain=[]
    for time,uid,c,d in sorted(events):
        if c['method']=='Free':
            check(c['case']=='T13','T11 locked pending independent authorization')
            if d['result']=='PASS':
                check(d['session'] not in chain and c['id'].endswith(f'R{len(chain)+1:02}'),'sequence')
                chain.append(d['session'])
            else: chain.clear()
        c['status']=d['result']
    return cases,len(events),len(chain)

if __name__=='__main__':
    validate(read(Q/'skills.json'),read(Q/'skills.schema.json'))
    check(inventory()==read(Q/'skills.json'),'skills drift')
    rows,n,t=inspect_runs(Path(sys.argv[1]) if len(sys.argv)>1 else Q/'empty')
    print('Runs',n,'T13',t,'T11 locked')
    print(progress(rows,read(Q/'counts.json')))
    print(Counter((r['skill'],r['platform'],r['status']) for r in rows if r['method']=='prompt'))
