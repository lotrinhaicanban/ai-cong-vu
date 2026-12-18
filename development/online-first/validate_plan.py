"""Design validation only. No learner runtime, new execution or public export."""
import argparse,ast,hashlib,json
from pathlib import Path
from copy import deepcopy

def need(condition, code):
    if not condition:
        raise ValueError(code)

def load(path):
    return json.loads(path.read_text(encoding='utf-8'))

def validate(plan, root):
    ws=root/'development/professional-workspace'
    registry=load(ws/'mvp/registry.json')
    inventory=load(ws/'inventory.json')
    need(plan['schema']=='AICV-016B-ONLINE-FIRST-PLAN-1' and plan['state']=='DESIGN_DRAFT' and plan['release_authorized'] is False,'DESIGN_ONLY')
    rt=plan['runtime']
    need(rt==dict(target='EXISTING_STATIC_NEXTJS_BROWSER',mandatory_install=False,ai_api_enabled=False,ai_api_budget_usd=0,server_required=False,scope='synthetic-only',new_public_routes_enabled=False),'RUNTIME_BOUNDARY')
    prefix='development/professional-workspace/'
    expected_pins={prefix+x for x in ('inventory.json','mvp/registry.json','mvp/runner.py','mvp/ui/contract.js','mvp/workflow.py','mvp/workflow_office.py','mvp/pilot.py')} | {
        'website/content/lessons.json','website/content/skills.json','website/content/allowlist.json',
        'website/app/ung-dung/catalog.ts','website/app/ung-dung/guides.ts','website/app/ung-dung/fields.ts','website/scripts/check-export.mjs'}
    need(set(plan['source_pins'])==expected_pins,'PIN_SET')
    for rel,digest in plan['source_pins'].items():
        p=Path(rel)
        need(not p.is_absolute() and '..' not in p.parts and hashlib.sha256((root/p).read_bytes()).hexdigest()==digest,'SOURCE_PIN')
    need(len(plan['source_pins'])==14,'PIN_COUNT')
    skills=plan['skills'];expected=inventory['skills']
    need(len(skills)==10 and [(s['id'],s['candidate'],s['published_snapshot'],s['existing_mode']) for s in skills]==[(s['id'],s['candidate'],s['public_snapshot'],s['route_mode']) for s in expected],'SKILL_INVENTORY')
    need(all(s['candidate_state']=='DRAFT' and s['new_distribution'] is False for s in skills),'DISTRIBUTION')
    gates=plan['gates']
    need(gates['SK04']==dict(mode='BLOCKED_RECOVERY',distribution=False,execution=False,prompt=False,export=False,T13='0/3',T11='0/3_LOCKED',FIX03='NOT RUN'),'SK04_LOCK')
    need(all(gates[k]=='NOT_GRANTED' for k in ('G03','G06','G07')) and gates['G05']=='NOT_RUN','ACCEPTANCE')
    need(next(s for s in skills if s['id']=='SK03')['legacy_debt']=='DEBT-SK03-001' and next(s for s in skills if s['id']=='SK05')['legacy_debt']=='DEBT-SK05-001','DEBT')
    tasks=plan['tasks']; ids={t['id'] for t in tasks}
    need(len(tasks)==len(ids)==36 and ids=={t['id'] for t in registry['tasks']},'TASK_SET')
    prior={t['id']:t for t in registry['tasks']}
    for t in tasks:
        source=prior[t['id']]
        need(t['skill']==source['skill'] and t['version']==source['version'] and t['baseline_mode']==source['mode'],'TASK_PIN')
        need(t['web_state']=='NOT_IMPLEMENTED' and t['enabled'] is False and not t['id'].startswith('SK04'),'EXECUTION_OFF')
        if source['mode']=='NOT_CONNECTED':
            need(t['target_phase']=='SEPARATE_GATE' and t['target_mode']=='LEGACY_ALIAS_BLOCKED','LEGACY_GATE')
        else:
            need(t['target_phase'] in ('WEB-016C','WEB-016D') and t['target_mode']=='BROWSER_PORT_CANDIDATE','PORT_PHASE')
    need({t['id'] for t in tasks if t['target_phase']=='WEB-016C'}=={'SK06:minutes','SK07:tracker','SK10:invite'},'MVP_SCOPE')
    need(sum(t['target_phase']=='WEB-016D' for t in tasks)==27 and sum(t['target_phase']=='SEPARATE_GATE' for t in tasks)==6,'PHASE_COUNT')
    const={}
    for node in ast.parse((ws/'mvp/workflow.py').read_text(encoding='utf-8')).body:
        if isinstance(node,ast.Assign) and len(node.targets)==1 and isinstance(node.targets[0],ast.Name) and node.targets[0].id in ('RECIPES','EDGES','CHECKS'):
            const[node.targets[0].id]=ast.literal_eval(node.value)
    recipes=plan['recipes'];need(len(recipes)==5 and {r['id'] for r in recipes}==set(const['RECIPES']),'RECIPE_SET')
    edges=[]
    for recipe in recipes:
        v=const['RECIPES'][recipe['id']]
        expected_edges=[const['EDGES'][(a,b)] for a,b in zip(v[1],v[1][1:])]
        need(recipe['steps']==v[1] and recipe['edge_policies']==expected_edges,'EDGE_POLICY')
        need(recipe['enabled'] is False and recipe['web_state']=='NOT_IMPLEMENTED' and recipe['target_phase']=='WEB-016E','RECIPE_DISABLED')
        need(recipe['baseline_state']==('BLOCKED_ROUTE' if any(x.startswith('BLOCKED') for x in expected_edges) else 'DRAFT_COMPLETE'),'RECIPE_STATE')
        edges+=expected_edges
    need(len(edges)==10 and sum(x.startswith('BLOCKED') for x in edges)==4 and plan['review_checks']==list(const['CHECKS']),'REVIEW_GATE')
    lessons=plan['lesson_links'];need(len(lessons)==8 and {x['lesson'] for x in lessons}=={f'B{i:02d}' for i in range(1,9)},'LESSON_SET')
    need(all(x['enabled'] is False and set(x['related_tasks'])<=ids and x['relation']=='RELATED_PRACTICE_NOT_SAME_FIXTURE' for x in lessons),'LESSON_LINK')
    need(next(x for x in lessons if x['lesson']=='B04')['related_tasks']==[],'B04_LOCK')
    apps=plan['application_links'];need(len(apps)==30 and {x['id'] for x in apps}=={f'UD{i:02d}' for i in range(1,31)},'APP_SET')
    need(all(x['enabled'] is False and (x['related_task'] is None or x['related_task'] in ids) for x in apps),'APP_LINK')
    need(next(x for x in apps if x['id']=='UD04')==dict(id='UD04',related_task=None,relation='MANUAL_ONLY_LOCKED',enabled=False),'UD04_LOCK')
    need(plan['historical']==dict(production_record='7/44',focus_record='5/36',free_need_review=39,not_run_013g=384,not_run_014a=180,not_run_014bf=360),'HISTORY')
    return dict(skills=10,tasks=36,mvp=3,remaining_candidates=27,legacy_blocked=6,recipes=5,connected_edges=6,blocked_edges=4,lessons=8,applications=30,release_authorized=False)

def negative(plan, root):
    checks=[
        ('release',lambda p:p.update(release_authorized=True)),
        ('api',lambda p:p['runtime'].update(ai_api_enabled=True)),
        ('install',lambda p:p['runtime'].update(mandatory_install=True)),
        ('pin',lambda p:p['source_pins'].update({next(iter(p['source_pins'])):'0'*64})),
        ('sk04',lambda p:p['gates']['SK04'].update(execution=True)),
        ('distribution',lambda p:p['skills'][0].update(new_distribution=True)),
        ('alias',lambda p:p['tasks'][0].update(target_phase='WEB-016C')),
        ('enabled',lambda p:p['tasks'][6].update(enabled=True)),
        ('edge',lambda p:p['recipes'][1]['edge_policies'].__setitem__(0,'SAME_MEETING')),
        ('review',lambda p:p['review_checks'].pop()),
        ('b04',lambda p:p['lesson_links'][3].update(related_tasks=['SK06:minutes'])),
        ('ud04',lambda p:p['application_links'][3].update(related_task='SK06:minutes')),
        ('history',lambda p:p['historical'].update(free_need_review=0)),
        ('debt',lambda p:p['skills'][2].update(legacy_debt=None))]
    for name,mutate in checks:
        obj=deepcopy(plan);mutate(obj)
        try:validate(obj,root)
        except ValueError:continue
        raise AssertionError('mutation accepted: '+name)
    return len(checks)

if __name__=='__main__':
    ap=argparse.ArgumentParser(description=__doc__)
    ap.add_argument('--root',type=Path,default=Path(__file__).resolve().parents[2])
    ap.add_argument('--plan',type=Path,default=Path(__file__).with_name('integration-plan.json'))
    args=ap.parse_args();p=load(args.plan)
    print(json.dumps({'plan':validate(p,args.root),'negative_mutations_blocked':negative(p,args.root)},ensure_ascii=False,indent=2))
