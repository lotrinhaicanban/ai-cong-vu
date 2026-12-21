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
assert(!readdirSync(out).includes('workspace'), 'Unexpected Workspace route in lesson-only export');
const excludedPilot = ['AICV-016C-WEB-RUN-1', 'AICV-016E-CAPSULE-1', 'aicv-workflow-016e'];
let count = 0;
for (const file of readdirSync(out,{ recursive: true })) {
  if (!/\.(?:html|js|json|txt|md|map|rsc)$/i.test(file)) continue;
  const content = readFileSync(new URL(file.replaceAll('\\','/'),out),'utf8');
  for (const needle of excludedPilot) assert(!content.includes(needle), 'Pilot payload in '+file);
  assert(!/AICV-016D[2-7]?-SKILL-BRIDGE-1/.test(content), 'Pilot task bundle in '+file);
  for (const needle of forbidden) assert(!content.includes(needle), 'SK04 disclosure in '+file);
  count++;
}
assert(count > 20);
console.log('Static export checked:',count,'files, 13 pinned downloads, no SK04 quickstart signatures');
