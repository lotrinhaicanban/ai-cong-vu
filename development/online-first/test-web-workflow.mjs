import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {canonical,sha} from '../../website/lib/workspace/engine.ts';
import {blockedEdges,checkLabels,edgePolicy,nextWorkflow,restoreWorkflow,startWorkflow} from '../../website/lib/workspace/workflow.ts';
import {buildOffice,reportRows,officeFormats} from '../../website/lib/workspace/workflow-office.ts';
const [reference,where]=process.argv.slice(2);
assert(!path.resolve(where).startsWith(path.resolve(import.meta.dirname,'../..')+path.sep));
const golden=JSON.parse(fs.readFileSync(reference,'utf8')), checks=Object.fromEntries(Object.keys(checkLabels).map(k=>[k,true]));
let negatives=0,transfers=0,steps=0;
async function reject(f,code){await assert.rejects(f,new RegExp(code));negatives++;}
for(const [from,to,why] of blockedEdges){
 await reject(async()=>edgePolicy(from,to),'EDGE_'+why);
}
await reject(async()=>edgePolicy('SK04:ocr','SK09:compare'),'BLOCKED_RECOVERY');
await reject(async()=>edgePolicy('SK06:minutes','SK10:faq'),'UNKNOWN_EDGE');
for(const name of ['source','report','__proto__','SK04'])await reject(()=>startWorkflow(name,true),'WORKFLOW_BLOCKED_RECIPE');
for(const [name,g] of Object.entries(golden)){
 await reject(()=>startWorkflow(name,false),'WORKFLOW_PERMISSION');
 let j=await startWorkflow(name,true);
 assert.equal(j.release_authorized,false);
 await reject(()=>buildOffice('docx',j.capsule,true),'OFFICE_NOT_COMPLETE');
 await reject(()=>restoreWorkflow(j.capsule,false),'WORKFLOW_PERMISSION');
 await reject(()=>restoreWorkflow({...j.capsule,unknown:true},true),'WORKFLOW_CAPSULE');
 await reject(()=>restoreWorkflow({...j.capsule,digest:'f'.repeat(64)},true),'WORKFLOW_SEAL');
 await reject(()=>restoreWorkflow({...j.capsule,reviews:[{binding:'a'.repeat(64),checks:{}}]},true),'WORKFLOW_REVIEWS');
 let i=0;
 while(j.next){
  assert.deepEqual([j.next.from,j.next.to,j.next.rule,j.next.held],[g.edges[i].source_task,g.edges[i].target_task,g.edges[i].rule,g.edges[i].held_ids]);
  assert.equal(j.next.target_input_sha256,g.steps[i+1].input_sha256,j.next.rule+' derived input');
  await reject(()=>nextWorkflow(j.capsule,j.next.binding,{...checks,draft:false},true),'WORKFLOW_CHECKS');
  await reject(()=>nextWorkflow(j.capsule,'0'.repeat(64),checks,true),'WORKFLOW_CHECKS');
  await reject(()=>nextWorkflow(j.capsule,j.next.binding,checks,false),'WORKFLOW_PERMISSION');
  const before=j.next.binding;
  j=await nextWorkflow(j.capsule,j.next.binding,checks,true);
  if(j.next)await reject(()=>nextWorkflow(j.capsule,before,checks,true),'WORKFLOW_CHECKS');
  assert.deepEqual(await restoreWorkflow(JSON.parse(JSON.stringify(j.capsule)),true),j);
  i++;transfers++;
 }
 assert.equal(j.state,'DRAFT_COMPLETE');assert.equal(g.state,j.state);
 for(const [i,s] of j.steps.entries()){
  assert.equal(s.task,g.steps[i].task);
  assert.equal(s.input_sha256,g.steps[i].input_sha256,s.task+' input SHA');
  // Report the first differing top-level field to make parity errors diagnosable.
  for(const k of new Set([...Object.keys(s.core),...Object.keys(g.steps[i].core)])){
   assert.deepEqual(s.core[k],g.steps[i].core[k],name+' '+s.task+' '+k);
  }
  steps++;
 }
 const changed={...j.capsule,reviews:j.capsule.reviews.map((r,i)=>i? r:{...r,binding:'f'.repeat(64)})};
 const {digest,...body}=changed;assert(digest);changed.digest=await sha(canonical(body));
 await reject(()=>restoreWorkflow(changed,true),'WORKFLOW_STALE_REVIEW');
 await reject(()=>nextWorkflow(j.capsule,'0'.repeat(64),checks,true),'WORKFLOW_CHECKS');
 assert.equal(officeFormats.pdf,false);await reject(()=>buildOffice('pdf',j.capsule,true),'OFFICE_FORMAT_OFF');
 await reject(()=>buildOffice('xlsx',j.capsule,false),'WORKFLOW_PERMISSION');
 const expected=reportRows(j),proof={};
 for(const format of ['docx','xlsx']){
  const f=await buildOffice(format,j.capsule,true);
  assert.equal(f.proof.workflow_sha256,j.capsule.digest);
  assert.equal(f.proof.release_authorized,false);
  assert.equal(f.proof.rows,expected.length);
  assert.deepEqual(f,await buildOffice(format,j.capsule,true));
  fs.writeFileSync(path.join(where,f.filename),f.bytes);proof[format]=f.proof;
 }
 fs.writeFileSync(path.join(where,name+'-expected.json'),JSON.stringify({expected,proof}));
}
console.log('WEB-016E parity:',steps,'full cores/input hashes;',transfers,'transfers;',Object.keys(golden).length,'drafts + replay;',negatives,'negative checks; 6 deterministic Open XML files');
