import assert from 'node:assert/strict';
import fs from 'node:fs';
import {canonical,makeRequest,run,sha,validateRequest,verifyResult} from '../../website/lib/workspace/engine.ts';
import {tasks,registrySha} from '../../website/lib/workspace/registry.ts';
const fixtures=JSON.parse(fs.readFileSync(new URL('../../website/lib/workspace/fixtures.json',import.meta.url),'utf8'));
const regRaw=fs.readFileSync(new URL('../professional-workspace/mvp/registry.json',import.meta.url),'utf8');
assert.equal(await sha(regRaw),registrySha);
const reg=JSON.parse(regRaw);assert.deepEqual(Object.keys(fixtures).sort(),Object.keys(tasks).sort());
for(const [id,raw] of Object.entries(fixtures)) {
  const t=reg.tasks.find(x=>x.id===id);assert(t);
  assert.equal(raw,fs.readFileSync(new URL('../../'+t.fixture,import.meta.url),'utf8'));
  assert.equal(await sha(raw),t.fixture_hash);assert.equal(tasks[id].reference,t.engine_hash);
  assert.deepEqual(tasks[id].fields,t.fields);
  for(const [path,hash] of Object.entries(t.engine_files))assert.equal(await sha(fs.readFileSync(new URL('../../'+path,import.meta.url),'utf8')),hash);
}
const cases=JSON.parse(fs.readFileSync(process.argv[2],'utf8'));
for(const c of cases){
 const q=await makeRequest(c.task,c.fields,true), r=await run(q,fixtures[c.task]);
 assert.equal(canonical(r.core),canonical(c.core),c.task+' semantic parity');
 assert.equal(r.input_sha256,c.input_sha256,c.task+' input parity');
 assert.deepEqual(await run(q,fixtures[c.task]),r);
 assert.deepEqual(await verifyResult(r,q),r);
}
console.log('Reference parity:',cases.length,'full core + input hash + deterministic replay');
const q=await makeRequest('SK10:invite',{'data/confirmed_fields/date':'2026-12-18','data/confirmed_fields/time':'08:00','data/confirmed_fields/room':'P3'},true);
let negatives=0;
async function reject(f,code){await assert.rejects(f,code?new RegExp(code):undefined);negatives++;}
await reject(()=>makeRequest('SK06:minutes',{},false),'PERMISSION');
for(const [key,value,code] of [
 ['permission',false,'PERMISSION'],['permission','true','PERMISSION'],['scope','real','PERMISSION'],['suspected_sensitive',true,'PERMISSION'],
 ['task_id','SK04:ocr','TASK_BLOCKED'],['task_id','SK08:claim-check','TASK_BLOCKED'],['task_id','__proto__','TASK_BLOCKED'],
 ['task_id','sk06:minutes','TASK_BLOCKED'],['schema','AICV-015B-REQUEST-1','REQUEST_SCHEMA'],['run_id','1','RUN_ID'],
 ['registry_sha256','0','REQUEST_PIN'],['reference_engine_sha256','0','REQUEST_PIN'],['fixture_raw_sha256','0','REQUEST_PIN'],
 ['fields_sha256','0','FIELD_HASH'],['secret','data','REQUEST_SCHEMA'],['fields',{},'FIELD_SET']]){
 await reject(()=>run({...q,[key]:value},fixtures[q.task_id]),code);
}
for(const [path,value] of [['date','1900-02-29'],['date','2026-02-30'],['date','0000-01-01'],['date','10000-01-01'],['time','24:00'],['time','08:00\n'],['room','P5'],['room','../P1'],['room','<script>'],['date',123]]){
 const fields={...q.fields,['data/confirmed_fields/'+path]:value};
 await reject(async()=>validateRequest({...q,fields,fields_sha256:await sha(canonical(fields))}),'FIELD_VALUE');
}
for(const fields of [{...q.fields,extra:'x'},{...q.fields,'data/confirmed_fields/sender':'Tổ Z'}]){
 await reject(async()=>validateRequest({...q,fields,fields_sha256:await sha(canonical(fields))}),'FIELD_SET');
}
await reject(()=>run(q,fixtures[q.task_id]+' '),'FIXTURE_PIN');
await reject(()=>run(q,fixtures['SK06:minutes']),'FIXTURE_PIN');
const r=await run(q,fixtures[q.task_id]);
for(const m of [{...r,release_authorized:true},{...r,result_sha256:'0'},{...r,core:{...r.core,approved:true}},{...r,core:{...r.core,draft_only:false}}])await reject(()=>verifyResult(m,q));
await reject(async()=>verifyResult(r,await makeRequest(q.task_id,q.fields,true)),'STALE_RESULT');
const handoff=await makeRequest('SK06:action-handoff',{},true);
const hr=await run(handoff,fixtures[handoff.task_id]);
assert.deepEqual(hr.core.view.review_ready.map(x=>x.id),['M04']);
assert.equal(hr.core.view.review_ready[0].dispatch,false);
assert.equal(hr.core.view.review_ready[0].condition_text,'nếu đủ nhãn');
assert.deepEqual(hr.core.view.held,[{id:'M05',ref:'S02-D002',reasons:['UNCONFIRMED','NOT_APPROVED_FOR_HANDOFF','MISSING_OWNER','MISSING_DUE']}]);
const clarify=await makeRequest('SK10:clarify',{},true);
const cr=await run(clarify,fixtures[clarify.task_id]);
assert.deepEqual(cr.core.missing_fields,['deadline_date']);
assert.deepEqual(cr.core.protected_fields.requested_fields,['Kỳ báo cáo','Đơn vị cung cấp']);
assert.equal(cr.core.dispatch,false);assert.equal(cr.core.semantic_verified,false);
for(const [req,fields] of [[handoff,{handoff_approved:'true'}],[clarify,{'data/confirmed_fields/deadline_date':'2026-12-20'}]]){
 await reject(async()=>validateRequest({...req,fields,fields_sha256:await sha(canonical(fields))}),'FIELD_SET');
}
await reject(()=>run(clarify,fixtures[q.task_id]),'FIXTURE_PIN');
await reject(()=>run(handoff,fixtures['SK07:tracker']),'FIXTURE_PIN');
for(const id of ['SK01:letter','SK03:tasks','SK05:inspect','SK06:decision-log','SK10:reschedule'])await reject(()=>makeRequest(id,{},true));
const compare=await makeRequest('SK09:compare',{'data/declared_transfer_date':'2026-12-16'},true);
const dc=await run(compare,fixtures[compare.task_id]);
assert.deepEqual([dc.core.reconciliation.expected_count,dc.core.reconciliation.received_count,dc.core.reconciliation.matched_unique_names],[5,7,4]);
assert.deepEqual(dc.core.missing.map(x=>x.id),['E002']);
assert.deepEqual(dc.core.unexpected.map(x=>x.id),['D006','D007']);
assert.deepEqual(dc.core.duplicate_signals.map(x=>x.kind),['NAME_DIFF_DECLARED_HASH_REVIEW','DUPLICATE_DECLARED_HASH_REVIEW','CASE_OR_UNICODE_ALIAS_REVIEW']);
assert.deepEqual(dc.core.reconciliation.hash_checks.map(x=>x.state),['DECLARED_HASH_MATCH_REVIEW','AMBIGUOUS_NAME_REVIEW','AMBIGUOUS_NAME_REVIEW','DECLARED_HASH_MISMATCH_REVIEW','HASH_UNKNOWN_REVIEW']);
const dh=await makeRequest('SK09:handover',compare.fields,true);
const dres=await run(dh,fixtures[dh.task_id]);
for(const x of [dc.core,dres.core]){
 assert.equal(x.actual_files_opened,0);assert.equal(x.actual_file_integrity_verified,false);assert.equal(x.dossier_accepted,false);assert.equal(x.dispatch,false);assert.equal(x.reconciliation.completeness_verified,false);
 assert.deepEqual(x.handover_draft.approved_ids,[]);assert.equal(x.handover_draft.unchecked_ids.length,6);
 assert.equal(x.handover_draft.real_receipt_verified,false);
 assert.equal(x.handover_draft.handover_status,'DRAFT_NOT_ACCEPTED');
 assert.equal(x.toc.declared_overlaps.length,1);assert.equal(x.version_questions.official_version_verified,false);
}
const ack=await makeRequest('SK10:acknowledge',{'data/confirmed_fields/received':0,'data/confirmed_fields/date':'2026-12-19'},true);
const ar=await run(ack,fixtures[ack.task_id]);
assert.equal(ar.core.protected_fields.received,0);assert.equal(ar.core.protected_fields.approval,'not_reviewed');
assert.equal(ar.core.approved,false);assert.equal(ar.core.dispatch,false);assert.match(ar.core.draft_message,/không đồng nghĩa đã kiểm hoặc chấp nhận/);
for(const x of [-1,1001,1.5,'2','',true,null]){
 const fields={...ack.fields,'data/confirmed_fields/received':x};
 await reject(async()=>validateRequest({...ack,fields}),'FIELD_VALUE');
}
for(const [req,fields] of [[ack,{...ack.fields,'data/confirmed_fields/approval':'approved'}],[compare,{...compare.fields,'data/received_manifest/0/name':'../private'}],[dh,{...dh.fields,'data/confirmed_fields/received':7}]]){
 await reject(async()=>validateRequest({...req,fields,fields_sha256:await sha(canonical(fields))}),'FIELD_SET');
}
for(const req of [dc.request,dh,ack])await reject(()=>run(req,fixtures[req.task_id]+' '),'FIXTURE_PIN');
await reject(()=>run(ack,fixtures[compare.task_id]),'FIXTURE_PIN');
await reject(()=>run(compare,fixtures[ack.task_id]),'FIXTURE_PIN');
await reject(()=>makeRequest('SK09:inventory',{},true));
await reject(()=>makeRequest('SK09:duplicate',{},true));
console.log('Contract negative:',negatives,'; handoff/clarify/dossier/acknowledge explicit invariants checked');
