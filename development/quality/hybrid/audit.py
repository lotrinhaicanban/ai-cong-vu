"""Verify both private exports in memory. Never log responses."""
import base64, csv, datetime, html, io, json, re, subprocess, sys, zipfile
from pathlib import Path
HERE=Path(__file__).resolve().parent
sys.path.insert(0,str(HERE.parent/'automation'))
from evidence import R, sha, validate_record
BASE='410f1fc4871e325f6060e0f5f90c37e77d7b668d'
L=HERE.parent/'automation/free-lite'
J='b047c5f60e76d29f5276c1007e1f45279ba6e458'
def verify(fix=False):
    if not __debug__:raise RuntimeError('enable assertions')
    source=subprocess.check_output(['git','show',(J if fix else BASE)+':'+(L/'FREE-TEST-LITE.html').relative_to(R).as_posix()],cwd=R)
    data=json.JSONDecoder().raw_decode(source.decode().split('const D=',1)[1])[0]
    runs=set()
    results=[]
    sources=[(19,'AI-Cong-Vu.zip','25b3104d995b51ad19ccbbd433fabc756c411bf05b6a68e72e7548dfa4fdad95'),
                       (10,'AI-Cong-Vu (1).zip','dca8153481f376c6004e59300925496da711877369a4279297653e95c8d04cb2')]
    if fix:sources.append((8,'AI-Cong-Vu (2).zip','9c963e6e495642bcbe0d5ddee716d89e655bde6421ee09fa2de06096854436d1'))
    for n,name,digest in sources:
        p=Path.home()/'Downloads'/name
        raw=p.read_bytes()
        assert sha(raw)==digest
        with zipfile.ZipFile(io.BytesIO(raw)) as z:
            assert len(z.namelist())==4 and z.testzip() is None
            f={k:z.read(k) for k in z.namelist()}
        print(name,{k:sha(v) for k,v in f.items()})
        session=json.loads(f['session.json'])
        assert session['format']=='aicv-lite-013h.1' and session['mode'] in ('retest','quick','full','reg','hybrid')
        assert all(isinstance(session[k],t) for k,t in [('records',list),('old',bool),('drafts',dict),('current',str),('reg',dict),('released',list),('unavailable',list)])
        rows=session['records']
        assert len(rows)==len(set(x['case'] for x in rows))==n
        table=list(csv.reader(io.StringIO(f['report.csv'].decode('utf-8-sig'))))[1:]
        page=html.unescape(f['report.html'].decode().split('<pre>')[1].split('</pre>')[0])
        assert '\n'.join('    '+s for s in page.split('\n')) in f['report.md'].decode()
        for r in rows:
            k=r['case']
            assert k in data['hybrid' if n==8 else 'retest' if n==10 else 'order'] and not k.startswith('SK04')
            pin=data['rows'][k]
            e=validate_record(r['evidence'])
            assert e['case']==k and r['version']==pin['version'] and r['permission'] is True
            assert not r['restore'] and r['turn']==0 and r['run']==r['session'] and r['run'] not in runs
            assert re.fullmatch('[a-zA-Z0-9_-]{1,64}',r['run']) and datetime.datetime.fromisoformat(r['time']).tzinfo
            assert r['platform']==e['product']=='ChatGPT Free' and r['model'] is e['observed_model'] is None and r['reason']
            assert r['prompt']==pin['prompts'][0] and sha(r['prompt'].encode())==pin['hashes'][0]==e['prompt_sha256']
            assert r['response'].strip() and sha(r['response'].encode())==e['response_sha256']
            assert r['files']==[[a,data['assets'][a]['hash']] for a in pin['files']]
            for a,h in r['files']:
                assert sha(base64.b64decode(data['assets'][a]['data']))==h==sha(HERE.parent/'manual/input'/k[:4]/a)
                if 'F01@' in k:assert h in r['response']
            line,=[v for v in table if v[2]==r['run']]
            assert line[-1]==r['response'] and line[0]==k and line[9]=='NEED REVIEW' and all(v in page for v in line)
            runs.add(r['run'])
            results.append(r)
    print(len(runs),'unique')
    return results

if __name__=='__main__':
    fix='--fix01' in sys.argv
    rows=verify(fix)
    if '--replay' in sys.argv:
        subprocess.run(['node',str(HERE/('fix01.cjs' if fix else 'mutations.cjs'))],input=json.dumps(rows).encode(),check=True)
