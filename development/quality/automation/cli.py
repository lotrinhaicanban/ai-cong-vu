from evidence import *
import argparse

def summary(cfg):
    plans,turns=verify()
    counts=Counter(p['classification'] for p in plans.values())
    quotes=[execute(cfg,m,'dry') ['quote'] for m in ('smoke','batch','turns')]
    return dict(state='DRY RUN',logic=len(plans),registry=len(compile_cases()),matrix=len(plans)*len(AI),
                providers={v:dict(cases=len(plans),enabled=v=='OpenAI') for v in PROVIDERS.values()},
                groups=counts,quotes=quotes,budget=cfg['max_budget_usd'],actual=0,requests_sent=0,
                estimate=round(sum(q['estimate_usd'] for q in quotes),6),reserved=round(sum(q['reserve_usd'] for q in quotes),6))

def snapshot(cfg):
    plans,turns=verify()
    info=summary(cfg)
    info['rows']=list(plans.values())
    info['pending']=PENDING
    info['free']={k:t[0] for k,t in turns.items() if plans[k]['classification']=='API_READY' and not k.startswith('SK04')}
    info['api']=[]
    info['batches']=[]
    info['imports']=[]
    for p in (LOCAL/'API').glob('*/plan'):
        meta=read(p)
        info['batches'].append(dict(run=meta['run'],state='NEED REVIEW' if (p.parent/'uncertain').exists() else
            read(p.parent/'result')['state'] if (p.parent/'result').exists() else 'COMPLETED' if (p.parent/'complete').exists() else 'SUBMITTED' if (p.parent/'batch').exists() else 'NEED REVIEW'))
    for pattern,key in [('API/*/*.review','api'),('Free/*/review','imports')]:
        for f in LOCAL.glob(pattern):
            r=validate_record(read(f))
            info[key].append(dict(case=r['case'],status=r['reviewer_decision'],flags=list(r['deterministic_checks'])))
    if info['batches']:
        info['actual']=info['requests_sent']=None
    html=(H/'center.html').read_text('utf8').replace('PAYLOAD',json.dumps(info,ensure_ascii=False).replace('<','\\u003c'))
    dest=LOCAL if info['batches'] or info['imports'] else OUT
    (dest/'index.html').write_bytes(html.encode())
    del info['free']
    save(dest/'dry.json',info)
    return str(dest/'index.html')

def main():
    parser=argparse.ArgumentParser()
    parser.add_argument('action',nargs='?',default='dry-run',choices='inventory plan estimate dry-run smoke submit turns retry status resume cancel collect evaluate review import-free export-report judge'.split())
    for opt in ['run','approve','smoke','parent','packet','stem','config']:
        parser.add_argument('--'+opt)
    a=parser.parse_args()
    cfg=read(Path(a.config) if a.config else H/'config.json')
    op=a.action
    if op in ('plan','estimate','dry-run','inventory'):return summary(cfg)
    if op=='export-report':return snapshot(cfg)
    if op=='import-free':
        import_free(read(Path(a.packet)))
        return 'NEED REVIEW'
    if op=='review':return PENDING+[dict(case=read(p)['case'],status='NEED REVIEW') for pat in ('Free/*/review','API/*/*.review') for p in LOCAL.glob(pat)]
    check(a.run and re.fullmatch('[A-Za-z0-9_-]{1,24}',a.run),'run')
    if op in ('smoke','turns','submit','retry'):
        check(op!='retry' or a.parent,'parent')
        result=execute(cfg,'batch' if op in ('submit','retry') else op,a.run,a.approve,a.smoke,a.parent)
        if isinstance(result,dict):result.pop('mapping')
        return result
    folder=LOCAL/'API'/a.run
    if op=='evaluate':
        evaluate(folder)
        return 'NEED REVIEW'
    if op=='judge':return semantic(folder,a.stem,cfg,a.approve)
    check((folder/'batch').exists() and a.approve==read(folder/'plan')['approval'],'review or approval required')
    return monitor(OpenAIProvider(),folder,op)

if __name__=='__main__':
    try:print(json.dumps(main(),ensure_ascii=False,indent=2))
    except Exception as exc:
        print('BLOCKED / NEED REVIEW',type(exc).__name__)
        sys.exit(2)
