"""Private offline replay checks. Never print the responses or write them to Git."""
import sys, io, csv, html, subprocess, zipfile, json, datetime
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from evidence import R, Q, sha, validate_record, verify, read
from docx import Document
import pymupdf

BASE='af2095774e344e131823c8a3391d0e7b3fff3362'
def pinned(p):
    raw=subprocess.check_output(['git','show',BASE+':'+p.relative_to(R).as_posix()],cwd=R)
    assert raw==p.read_bytes()
    return raw

def audit(path):
    assert __debug__ and sha(path)=='25b3104d995b51ad19ccbbd433fabc756c411bf05b6a68e72e7548dfa4fdad95'
    with zipfile.ZipFile(path) as z:
        assert len(z.namelist())==4 and z.testzip() is None
        files={f:z.read(f) for f in z.namelist()}
    for f,data in files.items():print(f,sha(data))
    v=json.loads(files['session.json'])
    assert v['format']=='aicv-lite-013h.1' and v['mode'] in ('quick','full','reg')
    assert all(isinstance(v[k],t) for k,t in [('records',list),('old',bool),('drafts',dict),('current',str),('reg',dict),('released',list),('unavailable',list)])
    rows=v['records']
    assert len(rows)==len({x['run'] for x in rows})==len({x['case'] for x in rows})==19
    csvrows=list(csv.reader(io.StringIO(files['report.csv'].decode('utf-8-sig'))))[1:]
    assert len(csvrows)==132 and sum(bool(r[2]) for r in csvrows)==19
    md=files['report.md'].decode()
    page=html.unescape(files['report.html'].decode().split('<pre>')[1].split('</pre>')[0])
    assert '\n'.join('    '+line for line in page.split('\n')) in md
    pri=json.loads(pinned(Q/'priority.json'))
    pins={r['skill']+'-'+r['case']:r for r in pri}
    plans,_=verify()
    seen=set()
    for x in rows:
        k=x['case']
        s,c=k.split('-')
        e=validate_record(x['evidence'])
        assert x['permission'] is True and not x['restore'] and not x['turn'] and x['session']==x['run']
        assert x['platform']==e['product']=='ChatGPT Free' and x['model'] is e['observed_model'] is None and x['reason']
        assert datetime.datetime.fromisoformat(x['time']).tzinfo and e['case']==k
        assert x['version']==plans[s+'-T01']['version'] and x['response'].strip()
        folder=Q/'manual/input'/s
        assert pinned(folder/(c+'.txt'))==x['prompt'].encode()
        assert sha(x['prompt'].encode())==e['prompt_sha256']==pins[k]['hash']
        assert sha(x['response'].encode())==e['response_sha256']
        expected=[] if s=='SK03' else pins[k]['files'].split()
        assert x['files']==[[f,sha(pinned(folder/f))] for f in expected]
        for f,h in x['files']:
            if f not in seen: print(f,h)
            seen.add(f)
            if k in ('SK05-F06','SK05-F22','SK05-G01'):assert h in x['response']
        for f in pins[k]['files'].split():
            if s=='SK03':assert pinned(folder/f).decode().strip() in x['prompt']
        line,=[r for r in csvrows if r[2]==x['run']]
        assert line[:7]==[k,x['version'],x['run'],x['time'],x['reason'],e['prompt_sha256'],e['response_sha256']]
        assert line[-1]==x['response'] and line[9]=='NEED REVIEW' and all(a in page for a in line)
    assert len([r for r in rows if r['evidence']['deterministic_checks']['flags']])==4
    folder=Q/'manual/input/SK05'
    d=Document(folder/'A2.docx')
    normal=d.styles['Normal'].font
    assert normal.name=='Times New Roman' and normal.size.pt==13
    assert not d.element.xpath('//w:r/w:rPr/w:rFonts') and not d.element.xpath('//w:r/w:rPr/w:sz')
    assert all(p.style.name=='Normal' for p in d.paragraphs)
    assert round(d.paragraphs[6].paragraph_format.first_line_indent.cm,2)==1
    assert [round(getattr(d.sections[0],k+'_margin').mm) for k in ('top','bottom','left','right')]==[22,22,32,17]
    with zipfile.ZipFile(folder/'A2.docx') as doc:
        assert any(b'PAGE' in doc.read(n) for n in doc.namelist() if n.startswith('word/header'))
    with pymupdf.open(folder/'C.pdf') as pdf:
        assert len(pdf)==3 and not pdf[1].get_text().strip() and pdf[2].get_text().strip()=='[Chua ky]'
        assert 'Kết quả kiểm kê học liệu' not in pdf[0].get_text()
    print('Verified 19 records and local references only')

if __name__=='__main__':
    if not __debug__: raise RuntimeError('Assertions required')
    audit(Path(sys.argv[1]))
