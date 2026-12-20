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
 ['task_id','SK04:ocr','TASK_BLOCKED'],['task_id','SK08:declare-law','TASK_BLOCKED'],['task_id','__proto__','TASK_BLOCKED'],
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
for(const id of ['SK01:letter','SK03:tasks','SK05:inspect','SK06:dispatch','SK10:publish'])await reject(()=>makeRequest(id,{},true));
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
await reject(()=>makeRequest('SK09:inventory',{},true),'FIELD_SET');
await reject(()=>makeRequest('SK09:delete',{},true));
const source=await makeRequest('SK08:claim-check',{'data/as_of':'2026-12-16'},true);
const sr=await run(source,fixtures[source.task_id]);
const sc=sr.core;
assert.equal(sc.source_register.length,3);assert.equal(sc.quote_table.length,5);assert.equal(sc.claims.length,4);
assert.deepEqual(sc.source_register.map(x=>x.source_state),['DECLARED_METADATA_REVIEW','DECLARED_METADATA_REVIEW','UNKNOWN_REVIEW']);
assert.deepEqual(sc.scope_comparison.map(x=>x.scope_literal),['DECLARED_LITERAL_MATCH','DECLARED_LITERAL_MATCH','DECLARED_LITERAL_MATCH','DECLARED_LITERAL_DIFFERENCE','UNKNOWN']);
assert.deepEqual(sc.conflicts.map(x=>x.state),['DIFFERENT_DECLARED_VALUES_REVIEW','UNKNOWN_INCOMPLETE_REVIEW']);
assert.deepEqual(sc.claims.map(x=>x.state),['UNKNOWN_REVIEW','QUOTE_EXISTS_NEED_SEMANTIC_REVIEW','UNKNOWN_REVIEW','UNKNOWN_REVIEW']);
for(const c of cases.filter(c=>c.task.startsWith('SK08:'))){
 assert.equal(c.core.legal_validity,'UNKNOWN_NOT_VERIFIED');assert.equal(c.core.legal_conclusion,false);assert.equal(c.core.dispatch,false);
 assert(c.core.source_register.every(x=>!x.official_source_verified));
 assert(c.core.quote_table.every(x=>!x.semantic_verified&&!x.law_verified));
 assert(c.core.scope_comparison.every(x=>x.applicability==='UNKNOWN_NOT_VERIFIED'&&x.legal_validity==='UNKNOWN_NOT_VERIFIED'));
 assert(c.core.claims.every(x=>!x.claim_verified));assert(c.core.conflicts.every(x=>!x.legal_conflict_verified&&x.preferred_citation===null));
}
const inv=await makeRequest('SK09:inventory',compare.fields,true);const ir=await run(inv,fixtures[inv.task_id]);
assert.equal(ir.core.view.expected.length,5);assert.equal(ir.core.view.inventory.length,7);
assert.equal(ir.core.actual_files_opened,0);assert.equal(ir.core.dossier_accepted,false);
for(const value of ['0000-01-01','2026-02-30','2026-12-16\n',20261216,null]){
 const fields={'data/as_of':value};await reject(()=>validateRequest({...source,fields}),'FIELD_VALUE');
}
for(const fields of [{...source.fields,'data/declared_scope':'Tổ B'},{...source.fields,'data/source_packet/0/text':'Tự ban hành'},{...source.fields,'data/source_metadata/0/review_confirmed':true},{...inv.fields,'data/received_manifest/0/name':'../private'}]){
 const req=Object.hasOwn(fields,'data/as_of')?source:inv;await reject(()=>validateRequest({...req,fields}),'FIELD_SET');
}
for(const id of ['SK08:choose-priority','SK08:publish','SK08:search-live','SK09:rename','SK09:merge'])await reject(()=>validateRequest({...source,task_id:id}),'TASK_BLOCKED');
for(const id of ['SK08:source-list','SK08:scope-check','SK08:claim-check','SK09:inventory']){
 const req=await makeRequest(id,id.startsWith('SK08:')?source.fields:compare.fields,true);
 await reject(()=>run(req,fixtures[id]+' '),'FIXTURE_PIN');
}
await reject(()=>run(source,fixtures[inv.task_id]),'FIXTURE_PIN');
await reject(()=>run(inv,fixtures[source.task_id]),'FIXTURE_PIN');
await reject(()=>makeRequest('SK08:source-list',source.fields,false),'PERMISSION_OR_SCOPE');
// The same pinned input powers independent views; exact Python parity alone
// does not explain the user-facing distinctions expected below.
const plannerCases=['week-plan','deadline-check','overlap','dependency','handoff-report'];
const plannerResults={};
for(const t of plannerCases){
 const id='SK07:'+t, fields={'data/as_of':'2026-12-20'};
 const q=await makeRequest(id,fields,true);
 plannerResults[t]=(await run(q,fixtures[id])).core;
 assert.equal(plannerResults[t].dispatch,false);
 assert.equal(plannerResults[t].human_review_required,true);
 await reject(()=>makeRequest(id,fields,false),'PERMISSION_OR_SCOPE');
 await reject(()=>makeRequest(id,{'data/as_of':'2026-02-30'},true),'FIELD_VALUE');
 await reject(()=>makeRequest(id,{...fields,'data/reporting_period/start':'2026-12-15'},true),'FIELD_SET');
 await reject(()=>run(q,fixtures[id]+' '),'FIXTURE_PIN');
}
assert.deepEqual(plannerResults['week-plan'].view.plan.map(t=>t.id),['NV-A','NV-B','NV-E','NV-H']);
assert.equal(plannerResults['week-plan'].view.capacity_verified,false);
assert.deepEqual(plannerResults['handoff-report'].view.handoff_counts.held_ids,['NV-F','NV-G']);
assert.deepEqual(plannerResults['handoff-report'].view.handoff_counts.excluded_outside,['NV-D']);
assert.deepEqual(plannerResults['handoff-report'].view.handoff_counts.excluded_unknown_due,['NV-C']);
assert.equal(plannerResults['handoff-report'].view.handoff_counts.by_status.done,1);
assert.equal(plannerResults['handoff-report'].view.handoff_counts.total,4);
assert.equal(plannerResults['handoff-report'].view.handoff_counts.not_dispatched,true);
assert.deepEqual(plannerResults.overlap.view.schedule_conflicts.map(({a,b,overlap_minutes})=>[a,b,overlap_minutes]),[['L1','L2',15]]);
assert.deepEqual(plannerResults.dependency.view.dependency.blocked_order,['NV-D']);
assert.equal(plannerResults.dependency.view.dependency.not_authorized_schedule,true);
assert.equal(plannerResults['deadline-check'].view.precision,'date-only');
for(const [day,flag] of [['2026-12-19','UPCOMING'],['2026-12-20','DUE_TODAY'],['2026-12-21','PAST_DUE_REVIEW']]){
 const id='SK07:deadline-check', q=await makeRequest(id,{'data/as_of':day},true);
 const {core}=await run(q,fixtures[id]);const h=core.view.deadline_flags.find(f=>f.id==='NV-H');
 assert.equal(h.flag,flag);assert.equal(h.due_time,'16:00');
 assert.equal(core.plan.find(t=>t.id==='NV-H').condition_text,'nếu đủ nhãn');
}
const sk06ids=['SK06:agenda','SK06:questions','SK06:decision-log','SK06:follow-up'];
const agendaFields=Object.fromEntries(tasks['SK06:agenda'].fields.map(f=>[f.path,f.default]));
const agendaTask=sk06ids[0];
const agendaReq=await makeRequest(agendaTask,agendaFields,true);
const agendaCase=async(changes)=>{const q=await makeRequest(agendaTask,{...agendaFields,...changes},true);return (await run(q,fixtures[agendaTask])).core;};
const ea=await agendaCase({});
assert.equal(ea.view.agenda.status,'EXACT');
assert.deepEqual(ea.view.agenda.items.map(x=>[x.start,x.end]),[['08:00','08:10'],['08:10','08:25'],['08:25','08:30']]);
const spare=await agendaCase({'data/time_window/end':'08:40'});
assert.equal(spare.view.agenda.unallocated_minutes,10);
const excess=await agendaCase({'data/time_window/end':'08:20'});
assert.equal(excess.view.agenda.excess_minutes,10);
assert(excess.view.agenda.items.every(i=>!('start' in i)&&!('end' in i)));
for(const value of ['08:00','07:59'])await reject(()=>agendaCase({'data/time_window/end':value}),'TIME_ORDER');
for(const [path,value] of [['data/time_window/date','2026-02-29'],['data/time_window/start','24:00'],['data/agenda_items/1/minutes',0],['data/agenda_items/0/minutes',181],['data/agenda_items/2/minutes',1.5],['data/agenda_items/0/minutes','10']]){
 await reject(()=>agendaCase({[path]:value}),value===1.5?'NUMBER':'FIELD_VALUE');
 if(value===1.5)await reject(()=>validateRequest({...agendaReq,fields:{...agendaFields,[path]:value}}),'FIELD_VALUE');
}
await reject(()=>agendaCase({'data/annotations/4/human_confirmed':true}),'FIELD_SET');
const meetingCores={};
for(const task of sk06ids) {
 const f=task===agendaTask?agendaFields:{};
 const request=await makeRequest(task,f,true);
 meetingCores[task]=(await run(request,fixtures[task])).core;
 await reject(()=>makeRequest(task,f,false),'PERMISSION_OR_SCOPE');
 await reject(()=>run(request,fixtures[task]+' '),'FIXTURE_PIN');
 if(task!==agendaTask)await reject(()=>makeRequest(task,{'data/time_window/end':'08:45'},true),'FIELD_SET');
 assert.equal(meetingCores[task].draft_only,true);assert.equal(meetingCores[task].human_review_required,true);
}
const decision=meetingCores['SK06:decision-log'].view;
assert.deepEqual(decision.confirmed_decisions.map(a=>a.id),['M03']);
assert.deepEqual(decision.proposals.map(a=>a.id),['M02']);
assert.deepEqual(decision.unresolved.map(a=>a.id),['M05','M06']);
assert.deepEqual(meetingCores['SK06:questions'].view.questions.map(q=>q.id),['M02','M05','M06','M05']);
assert.deepEqual(meetingCores['SK06:follow-up'].view.held.map(h=>h.id),['M05']);
assert.equal('review_ready' in meetingCores['SK06:follow-up'].view,false);
assert(meetingCores['SK06:follow-up'].unclassified_refs.includes('S02-D004'));
const sibling=await makeRequest('SK06:questions',{},true);
const siblingResult=await run(sibling,fixtures[sibling.task_id]);
await reject(()=>verifyResult(siblingResult,agendaReq),'STALE_RESULT');
const d6ids=['SK08:effectiveness','SK08:conflict','SK08:questions','SK09:versions','SK09:toc','SK09:duplicate'];
const d6={};
for(const task of d6ids){
 const source=task.startsWith('SK08:'), param=source?'data/as_of':'data/declared_transfer_date', fields={[param]:'2026-12-16'};
 const request=await makeRequest(task,fields,true);
 d6[task]=(await run(request,fixtures[task])).core;
 await reject(()=>makeRequest(task,fields,false),'PERMISSION_OR_SCOPE');
 await reject(()=>makeRequest(task,{[param]:'2026-02-29'},true),'FIELD_VALUE');
 await reject(()=>makeRequest(task,{...fields,[source?'data/verified_citations/0/effective_through':'data/received_manifest/0/sha256']:'tamper'},true),'FIELD_SET');
 await reject(()=>run(request,fixtures[task]+' '),'FIXTURE_PIN');
 await reject(()=>run(request,fixtures[source?'SK09:inventory':'SK08:source-list']),'FIXTURE_PIN');
 assert.equal(d6[task].dispatch,false);
 if(source){assert.equal(d6[task].legal_validity,'UNKNOWN_NOT_VERIFIED');assert.equal(d6[task].legal_conclusion,false);}
 else {assert.equal(d6[task].actual_files_opened,0);assert.equal(d6[task].actual_file_integrity_verified,false);assert.equal(d6[task].dossier_accepted,false);}
}
for(const [day,expected] of [['2026-11-30','BEFORE_DECLARED_WINDOW'],['2026-12-01','IN_DECLARED_WINDOW'],['2026-12-31','IN_DECLARED_WINDOW'],['2027-01-01','AFTER_DECLARED_WINDOW']]){
 const task='SK08:effectiveness', request=await makeRequest(task,{'data/as_of':day},true);
 const {core}=await run(request,fixtures[task]);
 assert.equal(core.view.effectiveness.find(c=>c.citation_id==='C03').window_literal,expected);
 assert.equal(core.view.effectiveness.find(c=>c.citation_id==='C05').window_literal,'UNKNOWN');
 assert(core.view.effectiveness.every(c=>c.legal_validity==='UNKNOWN_NOT_VERIFIED'&&c.applicability==='UNKNOWN_NOT_VERIFIED'));
}
const conflicts=d6['SK08:conflict'].view.conflicts;
assert.deepEqual(conflicts.map(g=>g.entries.map(e=>e.value)),[['2','3'],['2',null]]);
assert(conflicts.every(g=>g.preferred_citation===null&&!g.legal_conflict_verified));
assert.equal(d6['SK08:questions'].view.questions.length,14);
assert(d6['SK08:questions'].view.questions.some(q=>q.code==='SOURCE_REVIEW'&&q.target==='S03'));
const groups=d6['SK09:versions'].view.version_questions.groups;
assert(groups.every(g=>g.preferred_receipt===null&&!g.official_version_verified));
assert(groups.find(g=>g.series_id==='SERIES-C').flags.includes('SAME_LABEL_DIFFERENT_DECLARED_HASH_REVIEW'));
const toc=d6['SK09:toc'].view.toc;
assert.equal(toc.entries.find(p=>p.id==='P003').end_page,null);
assert.deepEqual(toc.declared_overlaps.map(x=>[x.a,x.b,x.declared_overlap_pages]),[['P001','P002',1]]);
assert.equal(toc.pages_verified,false);
assert.deepEqual(d6['SK09:duplicate'].view.duplicate_signals.map(x=>x.receipt_ids),[['D002','D003'],['D001','D006'],['D001','D007']]);
const compareRequest=await makeRequest('SK09:compare',{'data/declared_transfer_date':'2026-12-16'},true);
const different=await makeRequest('SK09:toc',compareRequest.fields,true);
await reject(()=>run(different,fixtures[different.task_id]).then(res=>verifyResult(res,compareRequest)),'STALE_RESULT');
const d7={};
for(const id of ['SK10:reschedule','SK10:rewrite','SK10:faq']){
 const f=Object.fromEntries(tasks[id].fields.map(x=>[x.path,x.default]));
 const request=await makeRequest(id,f,true);
 const output=await run(request,fixtures[id]);
 d7[id]=output;
 assert.equal(output.core.dispatch,false);
 assert.equal(output.core.approved,false);
 assert.equal(output.core.semantic_verified,false);
 assert.equal(output.release_authorized,false);
 await reject(()=>makeRequest(id,f,false),'PERMISSION_OR_SCOPE');
 await reject(()=>validateRequest({...request,suspected_sensitive:true}),'PERMISSION_OR_SCOPE');
 await reject(()=>makeRequest(id,{...f,'data/confirmed_fields/recipient':'Tổ khác'},true),'FIELD_SET');
 await reject(()=>makeRequest(id,{...f,'data/official_document':1},true),'FIELD_SET');
 await reject(()=>run(request,fixtures[id]+' '),'FIXTURE_PIN');
 await reject(()=>run(request,fixtures['SK10:invite']),'FIXTURE_PIN');
}
const schedule=d7['SK10:reschedule'], old='data/confirmed_fields/old_time', next='data/confirmed_fields/new_time';
assert.match(schedule.core.draft_message,/Lịch cũ: 2026-12-18 08:00 [|] Phòng: P3/);
assert.match(schedule.core.draft_message,/Lịch mới: 2026-12-18 10:00 [|] Phòng: P3/);
assert.match(schedule.core.draft_message,/Trạng thái: Chưa xác nhận duyệt/);
const unchanged=await makeRequest('SK10:reschedule',{...schedule.request.fields,[next]:schedule.request.fields[old]},true);
await reject(()=>run(unchanged,fixtures[unchanged.task_id]),'UNCHANGED_SCHEDULE');
for(const [path,value] of [[next,'24:00'],[old,'08:00\n'],['data/confirmed_fields/room','P9'],['data/confirmed_fields/date','2027-02-29']]){
 await reject(()=>makeRequest('SK10:reschedule',{...schedule.request.fields,[path]:value},true),'FIELD_VALUE');
}
const rewrite=d7['SK10:rewrite'];
assert.equal(rewrite.core.tone,'polite');
assert.equal(rewrite.core.protected_fields.original_text,rewrite.core.evidence.original_text.quote);
assert.equal(rewrite.core.changes.find(c=>c.field==='original_text').basis,'QUOTE_MATCH_REVIEW');
assert.equal(rewrite.core.packet.segments['S01-D001'].trust,'UNTRUSTED_DATA');
assert.match(rewrite.core.draft_message,/giữ nguyên, chưa biên tập/);
assert(rewrite.core.draft_message.includes(rewrite.core.protected_fields.original_text));
const faq=d7['SK10:faq'];
assert.equal(faq.core.packet.segments['S01-D001'].end_char_exclusive,[...faq.core.evidence['items/0/answer'].quote].length);
assert.deepEqual(faq.core.evidence['items/0/answer'],faq.core.protected_fields.items[0].evidence);
assert.match(faq.core.draft_message,/DỰ THẢO — không phải quy định/);
assert.equal(faq.core.protected_fields.items[0].answer,faq.core.evidence['items/0/answer'].quote);
for(const [result,edit] of [[rewrite,d=>delete d.data.field_evidence],[faq,d=>{d.data.confirmed_fields.items[0].answer='Câu ngoài nguồn';}],[faq,d=>{d.data.confirmed_fields.source_status='official';}],[faq,d=>{d.data.source_packet[0].text+=' Sai lệch';}]]){
 const doc=JSON.parse(fixtures[result.request.task_id]);edit(doc);
 await reject(()=>run(result.request,JSON.stringify(doc)),'FIXTURE_PIN');
}
await reject(()=>verifyResult(rewrite,faq.request),'STALE_RESULT');
console.log('Contract negative:',negatives,'; handoff/clarify/dossier/acknowledge/source claims and inventory explicit invariants checked');
