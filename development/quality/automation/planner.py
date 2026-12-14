"""Compile only original text blocks or separately pinned priority inputs."""
from pathlib import Path
import sys, re, json
H=Path(__file__).resolve().parent
sys.path.insert(0,str(H.parent))
from cases import SK,REC,PIN,Q,R,AI,check,sha,save,read,candidate,compile_cases,Counter
OUT=H/'samples'
SMOKE=['SK01-T01','SK02-T01','SK03-T01','SK05-T01']
PROVIDERS=dict(zip(AI,['OpenAI','Anthropic','Gemini']))

def classify(s,c):
    if s=='SK04': return 'BLOCKED_RECOVERY'
    if c.startswith('C'): return 'MANUAL_REQUIRED'
    if c.startswith('F') and c not in ('F20','F22'): return 'TOOL_REQUIRED'
    if c in ('D02','D10'): return 'TOOL_REQUIRED'
    if c[0]=='T':
        if (s=='SK01' and c=='T10') or (s!='SK01' and c=='T14'): return 'MULTI_TURN'
        return 'API_READY'
    return 'MISSING_FIXTURE'

def block(text,case):
    m=re.search(r'^## '+case+r'\b.*?(?=^## T|\Z)',text,re.S|re.M)
    if not m: return []
    parts=re.findall(r'^~~~text\n(.*?)^~~~'.replace('~~~',chr(96)*3),m[0],re.S|re.M)
    if not parts:return []
    second=re.search(r'^Lượt 2: (.+)$',m[0],re.M)
    return [parts[0]]+([parts[-1]] if '### Lượt 2 cùng phiên' in m[0] else [second[1]] if second else [])

def compile_plan():
    rows=compile_cases()
    check(rows==read(Q/'cases.json'),'registry drift')
    priority={(r['skill'],r['case']):r for r in read(Q/'priority.json')}
    plans=[]
    prompts={}
    for row in rows:
        if row['method']!='prompt' or row['platform']!='ChatGPT':continue
        s,c=row['skill'],row['case']
        key=s+'-'+c
        check(key not in prompts and SK[s]['version']==row['version'],'duplicate/version')
        state=classify(s,c)
        turns=[]
        if state in ('API_READY','MULTI_TURN'):
            p=next(candidate(s,row['version']).glob('prompts*.md'))
            check(sha(p)==SK[s]['prompt'],'hash')
            turns=block(p.read_text('utf8'),c)
            if not turns: state='MISSING_FIXTURE'
            elif len(turns)!=(2 if state=='MULTI_TURN' else 1):state='MANUAL_REQUIRED'
        elif state=='MISSING_FIXTURE' and (s,c) in priority:
            p=Q/'manual/input'/s/(c+'.txt')
            check(sha(p)==priority[s,c]['hash'],'priority drift')
            turns=[p.read_text('utf8')]
            state='TOOL_REQUIRED' if c=='F22' else 'API_READY'
        if c in ('D15','F23','C01'):state='BLOCKED_PERMISSION'
        prompts[key]=turns
        plans.append(dict(id=key,skill=s,case=c,version=row['version'],classification=state,
                          hashes=[sha(t.encode()) for t in turns],registry=row['id'],state='NOT RUN'))
    return plans,prompts

def verify():
    rows,turns=compile_plan()
    check(read(H/'matrix.json')==rows,'plan drift')
    return {r['id']:r for r in rows},turns

if __name__=='__main__':
    rows,turns=compile_plan()
    save(H/'matrix.json',rows)
    print(len(rows),Counter(r['classification'] for r in rows))
    print([r['id'] for r in rows if r['classification']=='MULTI_TURN'])
    (OUT/'SK01-T03.txt').write_bytes(turns['SK01-T03'][0].encode())
