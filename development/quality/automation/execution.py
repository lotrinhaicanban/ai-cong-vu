from provider import *
import sqlite3,uuid

LOCAL=H/'.local'
TERMINAL={'completed','expired','failed','cancelled'}
def encode(value):
    return json.dumps(value,sort_keys=True,ensure_ascii=False,allow_nan=False).encode()

def clean(raw):
    check(not re.search(rb'sk-[A-Za-z0-9_-]{16,}|Bearer\s+\S+',raw),'possible credential')
    return raw

def write(path,value):
    data=clean(encode(value))
    with path.open('xb') as f:f.write(data)

def reserve(root,cfg,quote,approval,token,run):
    root.mkdir(exist_ok=True,parents=True)
    from contextlib import closing
    with closing(sqlite3.connect(root/'budget.sqlite')) as db, db:
        db.execute('CREATE TABLE IF NOT EXISTS ledger(id TEXT PRIMARY KEY, cost REAL, requests INTEGER)')
        db.execute('BEGIN IMMEDIATE')
        spent,n=db.execute('SELECT coalesce(sum(cost),0),coalesce(sum(requests),0) FROM ledger').fetchone()
        authorize(cfg,quote,spent,n,approval,token)
        db.execute('INSERT INTO ledger VALUES(?,?,?)',(run,quote['reserve_usd'],quote['requests']))

def reconcile(mapping,records,status):
    check(status in TERMINAL,'not terminal')
    seen={}
    for record in records:
        cid=record['custom_id']
        check(cid in mapping and cid not in seen,'unknown/duplicate custom_id')
        resp=record.get('response') or {}
        code=resp.get('status_code')
        body=resp.get('body') or {}
        if code==200 and body.get('status')=='completed':
            state='COMPLETED'
        elif code==429 or (record.get('error') or {}).get('code')=='batch_expired':
            state='RETRYABLE'
        else: state='NEED REVIEW'
        seen[cid]=state
    for cid in mapping:
        seen.setdefault(cid,'NEED REVIEW')
    good=list(seen.values()).count('COMPLETED')
    return dict(state='COMPLETED' if good==len(mapping) else 'PARTIAL' if good else status.upper() if status!='completed' else 'FAILED',items=seen)

def selection(plans,mode):
    if mode=='smoke':return SMOKE
    return [k for k,r in plans.items() if r['classification']==('MULTI_TURN' if mode=='turns' else 'API_READY')]

def prepare(cfg,mode,run,keys=None):
    check(re.fullmatch('[A-Za-z0-9_-]{1,24}',run) and mode in ('smoke','turns','batch'),'invalid run')
    plans,turns=verify()
    keys=selection(plans,mode) if keys is None else keys
    allowed='MULTI_TURN' if mode=='turns' else 'API_READY'
    check(keys and len(set(keys))==len(keys) and all(k in plans and plans[k]['classification']==allowed and not k.startswith('SK04') for k in keys),'blocked case')
    if mode=='smoke':check(keys==SMOKE,'smoke scope')
    quote=estimate(cfg,keys,mode,turns)
    mapping={}
    lines=[]
    for k in keys:
        c=plans[k]
        cid=run+'-'+k+'-'+c['hashes'][0][:12]
        mapping[cid]=dict(key=k,version=c['version'],hashes=c['hashes'])
        lines.append(dict(custom_id=cid,method='POST',url='/v1/responses',body=request(cfg,[dict(role='user',content=turns[k][0])])))
    meta=dict(run=run,quote=quote,mapping=mapping,config=cfg)
    meta['approval']=sha(encode(meta))
    return meta,lines,turns

def sync(client,folder,lines,turns):
    for line in lines:
        cid=line['custom_id']
        body=line['body']
        for j in range(2):
            stem=cid+'-'+str(j+1)
            write(folder/(stem+'.request'),body)
            result=client.send(body)
            write(folder/(stem+'.response'),result)
            check(result['status']=='completed','incomplete')
            more=turns[read(folder/'plan')['mapping'][cid]['key']]
            if len(more)<2 or j:break
            answer=output_text(result)
            body['input'].extend([dict(role='assistant',content=answer),dict(role='user',content=more[1])])
    write(folder/'complete',dict(state='COMPLETED'))

def output_text(response):
    text='\n'.join(v['text'] for item in response['output'] for v in item.get('content',[]) if v['type']=='output_text')
    check(text.strip(),'empty output')
    return text

def submit(client,folder,lines):
    raw=clean(b''.join(encode(line)+b'\n' for line in lines))
    (folder/'requests.jsonl').write_bytes(raw)
    file=client.sdk.files.create(file=('requests.jsonl',raw,'application/jsonl'),purpose='batch')
    write(folder/'upload',file.id)
    batch=client.sdk.batches.create(input_file_id=file.id,endpoint='/v1/responses',completion_window='24h')
    write(folder/'batch',batch.id)
    return batch.id

def monitor(client,folder,action):
    bid=read(folder/'batch')
    api=client.sdk.batches
    obj=api.cancel(bid) if action=='cancel' else api.retrieve(bid)
    if action not in ('collect','resume') or obj.status not in TERMINAL:
        return obj.status
    if (folder/'result').exists():return read(folder/'result')['state']
    records=[]
    for file in (obj.output_file_id,obj.error_file_id):
        if not file:continue
        path=folder/(file+'.jsonl')
        if not path.exists():
            raw=clean(client.sdk.files.content(file).content)
            with path.open('xb') as f:f.write(raw)
        records.extend(json.loads(l) for l in path.read_bytes().splitlines() if l)
    result=reconcile(read(folder/'plan')['mapping'],records,obj.status)
    for record in records:
        body=(record.get('response') or {}).get('body')
        if body:
            p=folder/(record['custom_id']+'-1.response')
            if not p.exists():write(p,body)
    write(folder/'result',result)
    return result['state']

def retry_keys(folder,cfg):
    check(cfg['max_retries']>=1 and not (folder/'retry').exists(),'retry disabled')
    m=read(folder/'plan')
    check(not m.get('parent'),'one retry only')
    return [m['mapping'][cid]['key'] for cid,status in read(folder/'result')['items'].items() if status=='RETRYABLE']

def execute(cfg,mode,run,approval=None,smoke=None,parent=None):
    root=LOCAL/'API'
    for name in (parent,smoke):
        if name:check(re.fullmatch('[A-Za-z0-9_-]{1,24}',name),'id')
    keys=retry_keys(root/parent,cfg) if parent else None
    meta,lines,turns=prepare(cfg,mode,run,keys)
    if parent:
        meta['parent']=parent
        meta['approval']=sha(encode(meta))
    if not approval:return meta
    check(mode=='batch' or not parent,'retry type')
    if mode!='smoke':
        check(smoke and (root/smoke/'complete').exists(),'smoke required')
        prev=read(root/smoke/'plan')['quote']
        check(prev['mode']=='smoke' and prev['model']==cfg['model'],'smoke mismatch')
    check(cfg['max_budget_usd']>0 and cfg['max_requests']>0,'no budget')
    check(not (root/run).exists(),'used run')
    client=OpenAIProvider()
    reserve(LOCAL,cfg,meta['quote'],approval,meta['approval'],run)
    folder=root/run
    folder.mkdir(parents=True,exist_ok=False)
    write(folder/'plan',meta)
    if parent:write(root/parent/'retry',run)
    try:
        if mode=='batch':return submit(client,folder,lines)
        sync(client,folder,lines,turns)
        return 'COMPLETED'
    except Exception:
        write(folder/'uncertain','NEED REVIEW')
        raise
