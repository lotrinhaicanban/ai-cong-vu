"""Local source invariants (not equivalent to a browser/build)."""
import json
import hashlib
import re
from pathlib import Path
ROOT=Path(__file__).resolve().parents[2]
W=ROOT/'website'
L=W/'lib/workspace'
def read(p):return p.read_text(encoding='utf-8')
def main():
    p=json.loads(read(ROOT/'development/online-first/integration-plan.json'))
    assert len(p['tasks'])==36 and p['release_authorized'] is False
    links=read(L/'links.ts')
    for code,task in dict(B07='SK06:minutes',B02='SK07:tracker',B01='SK10:invite',UD27='SK06:minutes',UD28='SK07:tracker',UD10='SK10:invite',B08='SK10:clarify',UD14='SK10:clarify',UD23='SK09:compare',UD12='SK10:acknowledge',UD24='SK08:claim-check',UD25='SK08:scope-check',UD11='SK10:reschedule',UD13='SK10:rewrite').items():
        assert f"{code}:'{task}'" in links
    assert 'SK04:' not in links and 'NEXT_PUBLIC_AICV_WORKSPACE_PILOT' in links
    data=json.loads(read(L/'fixtures.json'))
    assert set(data)=={'SK06:minutes','SK06:action-handoff','SK07:tracker','SK10:invite','SK10:clarify','SK09:compare','SK09:handover','SK10:acknowledge','SK08:source-list','SK08:scope-check','SK08:claim-check','SK09:inventory','SK07:week-plan','SK07:deadline-check','SK07:overlap','SK07:dependency','SK07:handoff-report','SK06:agenda','SK06:questions','SK06:decision-log','SK06:follow-up','SK08:effectiveness','SK08:conflict','SK08:questions','SK09:versions','SK09:toc','SK09:duplicate','SK10:reschedule','SK10:rewrite','SK10:faq'}
    bridge=json.loads(read(L/'bridge.json'))
    assert set(bridge)=={'schema','release_authorized','skills','tasks','sequence','dossier_sequence','research_sequence'}
    assert bridge['release_authorized'] is False
    assert [s['id'] for s in bridge['skills']]==[f'SK{i:02}' for i in range(1,11)]
    assert bridge['sequence']==next(r['steps'] for r in p['recipes'] if r['id']=='meeting')
    assert bridge['dossier_sequence']==next(r['steps'] for r in p['recipes'] if r['id']=='dossier')
    assert bridge['research_sequence']==['SK08:source-list','SK08:scope-check','SK08:claim-check','SK09:inventory']
    assert [t['id'] for t in bridge['tasks']]==[t['id'] for t in p['tasks']]
    for t,ref in zip(bridge['tasks'],p['tasks']):
        expected='PILOT' if t['id'] in data else 'LEGACY_ALIAS_BLOCKED' if ref['target_mode']=='LEGACY_ALIAS_BLOCKED' else 'NOT_CONNECTED'
        assert t==dict(id=ref['id'],title=ref['title'],state=expected)
    assert {state:sum(t['state']==state for t in bridge['tasks']) for state in ['PILOT','LEGACY_ALIAS_BLOCKED','NOT_CONNECTED']}=={'PILOT':30,'LEGACY_ALIAS_BLOCKED':6,'NOT_CONNECTED':0}
    assert not any(t['id'].startswith('SK04:') for t in bridge['tasks'])
    for path in [L/'engine.ts',L/'worker.ts',L/'worker-handler.ts',W/'app/workspace/client.tsx']:
        assert not re.search(r'\b(?:fetch|XMLHttpRequest|WebSocket|sendBeacon|localStorage|sessionStorage|indexedDB|eval|importScripts)\s*\(',read(path)),path
    assert 'deploymentEnabled' in read(W/'vercel.json')
    guard=json.loads(read(W/'vercel.json'))['git']['deploymentEnabled']
    assert guard['codex/web-016c-workspace-online-mvp'] is False and guard['production'] is True and guard['codex/web-016d-meeting-skill-bridge'] is False and guard['codex/web-016d2-dossier-skill-bridge'] is False and guard['codex/web-016d3-source-skill-bridge'] is False and guard['codex/web-016d4-work-planner-bridge'] is False and guard['codex/web-016d5-meeting-completion-bridge'] is False and guard['codex/web-016d6-source-dossier-completion'] is False and guard['codex/web-016d7-communication-completion-bridge'] is False
    assert guard['codex/web-016e-online-workflows-office'] is False
    pins=json.loads(read(L/'workflow-pins.json'))
    workflow=(ROOT/'development/professional-workspace/mvp/workflow.py').read_text(encoding='utf-8')
    raw=(ROOT/'development/sk07-professional/fixtures/plan-base.json').read_bytes()
    assert raw==pins['planner_base_raw'].encode() and hashlib.sha256(raw).hexdigest()==pins['planner_base_sha256']
    assert pins['reference_adapter_sha256'] in workflow and pins['planner_base_sha256'] in workflow
    assert hashlib.sha256((ROOT/'development/sk07-professional/import_sk06.py').read_bytes()).hexdigest()==pins['reference_adapter_sha256']
    for path in [L/'workflow.ts',L/'workflow-worker.ts',L/'workflow-office.ts']:
        assert not re.search(r'\b(?:fetch|XMLHttpRequest|WebSocket|sendBeacon|localStorage|sessionStorage|indexedDB|eval|importScripts)\s*\(',read(path)),path
    panel=read(W/'app/workspace/workflow-panel.tsx')
    assert 'sessionStorage' in panel and 'localStorage' not in panel and "disabled>Tải PDF" in panel
    hashes=json.loads(read(W/'scripts/toolkit-hashes.json'))
    assert len(hashes)==13
    assert set(hashes)=={x.name for x in (W/'public/toolkit').iterdir()}
    for name,digest in hashes.items():assert hashlib.sha256((W/'public/toolkit'/name).read_bytes()).hexdigest()==digest
    assert 'sk04.zip' not in hashes and 'sk04-prompt.txt' not in hashes and 'sk04-form.md' in hashes
    print('Source scope: 30 tasks, 36 metadata states, 14 related links, 13 pinned assets, branch guard; no network/storage call in new modules.')
if __name__=='__main__':main()
