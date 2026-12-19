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
    for code,task in dict(B07='SK06:minutes',B02='SK07:tracker',B01='SK10:invite',UD27='SK06:minutes',UD28='SK07:tracker',UD10='SK10:invite').items():
        assert f"{code}:'{task}'" in links
    assert 'SK04:' not in links and 'NEXT_PUBLIC_AICV_WORKSPACE_PILOT' in links
    data=json.loads(read(L/'fixtures.json'))
    assert set(data)=={'SK06:minutes','SK07:tracker','SK10:invite'}
    for path in [L/'engine.ts',L/'worker.ts',L/'worker-handler.ts',W/'app/workspace/client.tsx']:
        assert not re.search(r'\b(?:fetch|XMLHttpRequest|WebSocket|sendBeacon|localStorage|sessionStorage|indexedDB|eval|importScripts)\s*\(',read(path)),path
    assert 'deploymentEnabled' in read(W/'vercel.json')
    guard=json.loads(read(W/'vercel.json'))['git']['deploymentEnabled']
    assert guard['codex/web-016c-workspace-online-mvp'] is False and guard['production'] is True
    hashes=json.loads(read(W/'scripts/toolkit-hashes.json'))
    assert len(hashes)==13
    assert set(hashes)=={x.name for x in (W/'public/toolkit').iterdir()}
    for name,digest in hashes.items():assert hashlib.sha256((W/'public/toolkit'/name).read_bytes()).hexdigest()==digest
    assert 'sk04.zip' not in hashes and 'sk04-prompt.txt' not in hashes and 'sk04-form.md' in hashes
    print('Source scope: 3 tasks, 6 related links, 13 pinned assets, branch guard; no network/storage call in new modules.')
if __name__=='__main__':main()
