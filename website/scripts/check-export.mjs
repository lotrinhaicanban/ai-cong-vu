// Check the actual static export, including RSC payloads and client chunks.
import { readdirSync, readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import assert from 'node:assert/strict';
import skills from '../content/skills.json' with { type: 'json' };
import downloads from './toolkit-hashes.json' with { type: 'json' };

const out = new URL('../out/', import.meta.url);
const files = readdirSync(new URL('toolkit/', out)).sort();
assert.equal(files.length, 13);
assert.deepEqual(files, Object.keys(downloads).sort());
for (const name of files) {
  const data = readFileSync(new URL('toolkit/'+name,out));
  assert.equal(createHash('sha256').update(data).digest('hex'), downloads[name], name);
}
const locked = skills.find(s => s.slug.startsWith('sk04-'));
const core = locked.prompt.split('## Hướng dẫn tự chứa')[1].split('## Phiếu nhập')[0].trim();
const forbidden = ['sk04.zip','sk04-prompt.txt', locked.prompt.split('\n')[0],
  ...core.split('\n').filter(line => line.length > 90).map(line => line.slice(0,90))];
assert(forbidden.length >= 4);
let count = 0;
for (const file of readdirSync(out,{ recursive: true })) {
  if (!/\.(?:html|js|json|txt|md|map|rsc)$/i.test(file)) continue;
  const content = readFileSync(new URL(file.replaceAll('\\','/'),out),'utf8');
  for (const needle of forbidden) assert(!content.includes(needle), 'SK04 disclosure in '+file);
  count++;
}
assert(count > 20);
console.log('Static export checked:',count,'files, 13 pinned downloads, no SK04 quickstart signatures');

// WEB-016C: regression gates for default and opt-in static output.
const pilot = process.env.NEXT_PUBLIC_AICV_WORKSPACE_PILOT === '1';
const workspaceHtml=readFileSync(new URL('workspace/index.html',out),'utf8');
const assets=readdirSync(out,{recursive:true}).filter(f=>/\.(?:html|js|json|txt|md|map|rsc)$/i.test(f));
const pilotMarker='AICV-016C-WEB-RUN-1';
let pilotCount=0, bridgeCount=0;
const fixturePins=[
  '5858a2ef584e314a2dd13ff851b531e20903e62e83632e43bc81a0e8b8eacb5f',
  'b4030aa98dbe69f2dbd7379d4e55b9380fd9579afa07ca0859a164eb952837a0',
  '4ca163d59e2f9c770952a009e1bb5178c2e53e92a86d3a3cf70c2e88290be014',

  'd3aa519a7aeaa90d439648e1b1358ea6e55f4eb2168fb8aadafe5107645a3a6f',
  'f59c9c918659223d7badc09ea2c49077954b171e744edb134c4ba2d577c3ae69',
  'bfd8d1ea2be7d2a9c284ccbfb2cd89ec4522d1050800cede0286ac28e249bce1',
  '0de5e671b46bfb2bf493e100f394d39c97fd555c74990dadf7d481885c91a8d6',
  'd2bf160e74d1d1e0f2393b655aca8adccb93365b8986435b8f8a46d06e34d49c',
  'f256ea44743838e60cab9c194cfe714603b330e4a691c4df90bcb8a857c2c9ff',
  '0aa7f39a7c6b6dbede9fd83189e756e01c571b1cc754c041b402aaaeee1fd292'
];
for (const name of assets) {
  const data=readFileSync(new URL(name.replaceAll('\\','/'),out),'utf8');
  if(data.includes(pilotMarker))pilotCount++;
  if(data.includes('AICV-016D7-SKILL-BRIDGE-1')||data.includes('AICV-016D6-SKILL-BRIDGE-1')||data.includes('AICV-016D5-SKILL-BRIDGE-1')||data.includes('AICV-016D4-SKILL-BRIDGE-1')||data.includes('AICV-016D3-SKILL-BRIDGE-1')||data.includes('AICV-016D2-SKILL-BRIDGE-1')||data.includes('AICV-016D-SKILL-BRIDGE-1'))bridgeCount++;
  if(!pilot)assert(!data.includes('AICV-016E-CAPSULE-1')&&!data.includes('aicv-workflow-016e'),'Disabled workflow found in '+name);
  if(!pilot)for(const pin of fixturePins)assert(!data.includes(pin),'Disabled pilot payload in '+name);
}
if(pilot){
  assert(pilotCount>0,'Opt-in worker code missing');
  assert(bridgeCount>0,'Opt-in bridge missing');
  assert(workspaceHtml.includes('Workspace thực hành'));
  for(const [path,task] of [['lab/index.html',null],['ung-dung/index.html','SK06%3Aminutes']]){
    const html=readFileSync(new URL(path,out),'utf8');
    assert(html.includes('/workspace/'),'Missing pilot entry '+path);
    if(task)assert(html.includes(task),'Missing related task '+path);
  }
} else {
  assert.equal(pilotCount,0,'Disabled pilot worker found');
  assert.equal(bridgeCount,0,'Disabled bridge found');
  assert(workspaceHtml.includes('Chưa mở cho học viên'));
  assert(!readFileSync(new URL('lab/index.html',out),'utf8').includes('/workspace/'),'Disabled lab link visible');
}
console.log('Workspace export gate:',pilot?'opt-in':'disabled',pilotCount,'engine markers');
