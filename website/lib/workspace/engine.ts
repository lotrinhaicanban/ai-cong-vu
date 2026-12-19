// Deterministic, fixture-scoped port. Reference implementation remains unchanged.
// This module never reads files, networks, storage or user-supplied source text.
import { isTask, registrySha, tasks } from './registry.ts';
import type { TaskId } from './registry.ts';

export type Fields = Record<string, string>;
export type Request = {
  schema: 'AICV-016C-REQUEST-1'; run_id: string; task_id: TaskId;
  permission: true; scope: 'synthetic-only'; suspected_sensitive: false;
  registry_sha256: string; reference_engine_sha256: string; fixture_raw_sha256: string;
  fields: Fields; fields_sha256: string;
};
type Obj = Record<string, unknown>;
type Evidence = {ref: string; quote: string; source_sha256: string};
type Source = {id: string; text: string; sha256: string};
type Segment = {source_id: string; source_sha256: string; start_char: number; end_char_exclusive: number; text: string; missing: boolean; trust: 'UNTRUSTED_DATA'};
type Packet = {catalog: Record<string, {sha256: string; segment_ids: string[]}>; segments: Record<string, Segment>; offset_unit: string; packet_id: string};
type Annotation = Evidence & {id: string; kind: string; speaker?: string; owner?: string; due_text?: string; condition_text?: string; human_confirmed: boolean; handoff_approved: boolean};
type Meeting = {meeting_id: string; context: string; purpose: string; participant_labels: string[]; source_packet: Source[]; annotations: Annotation[]; time_window: {date: string; start: string; end: string}; agenda_items: {label: string; minutes: number}[]};
type TaskRow = {id: string; confirmed: boolean; origin: string; origin_id: string; evidence: Evidence; title?: string; owner?: string; coordinator?: string; condition_text?: string; due_date?: string; due_time?: string; due_text?: string; status?: string; status_evidence?: Evidence};
type Event = {id: string; resource: string; date: string; start: string; end: string; evidence: Evidence};
type Edge = {task: string; requires: string; evidence: Evidence};
type Plan = {plan_id: string; as_of: string; scope: string; source_packet: Source[]; confirmed_tasks: TaskRow[]; events: Event[]; dependencies: Edge[]; reporting_period: {start: string; end: string}};
type Invite = {audience: string; purpose: string; confirmed_fields: Record<string,string>};
type Clarify = {task_type:'clarify'; audience:string; purpose:string; confirmed_fields:{sender:string;recipient:string;requested_fields:string[];request_level:'request'}};
type Doc = {schema: string; permitted: true; scope: 'synthetic-only'; suspected_sensitive: false; data: unknown};
export class ContractError extends Error {}
function need(condition: unknown, code: string): asserts condition { if (!condition) throw new ContractError(code); }
const obj = (v: unknown): v is Obj => !!v && typeof v === 'object' && (Object.getPrototypeOf(v) === Object.prototype || Object.getPrototypeOf(v) === null);
function keys(v: unknown, expected: readonly string[]): v is Obj {
  return obj(v) && Object.keys(v).length === expected.length && expected.every(k => Object.hasOwn(v,k));
}
const bytes = (s: string) => new TextEncoder().encode(s);
export function canonical(v: unknown): string {
  if (v === null || typeof v === 'boolean') return JSON.stringify(v);
  if (typeof v === 'string') { need(!/[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?<![\uD800-\uDBFF])[\uDC00-\uDFFF]/u.test(v), 'UNICODE'); return JSON.stringify(v); }
  if (typeof v === 'number') { need(Number.isSafeInteger(v), 'NUMBER'); return JSON.stringify(v); }
  if (Array.isArray(v)) return '[' + v.map(canonical).join(',') + ']';
  need(obj(v), 'OBJECT');
  return '{' + Object.keys(v).sort().map(k => canonical(k) + ':' + canonical(v[k])).join(',') + '}';
}
export async function sha(s: string): Promise<string> {
  need(globalThis.crypto?.subtle, 'CRYPTO_UNAVAILABLE');
  const digest = await crypto.subtle.digest('SHA-256', bytes(s));
  return Array.from(new Uint8Array(digest), n => n.toString(16).padStart(2,'0')).join('');
}
const time = (v: unknown): v is string => typeof v === 'string' && v.length===5 && /^(?:[01]\d|2[0-3]):[0-5]\d$/.test(v);
function date(v: unknown): v is string {
  if (typeof v !== 'string' || v.length!==10 || !/^\d{4}-\d{2}-\d{2}$/.test(v)) return false;
  const [y,m,d] = v.split('-').map(Number);
  const max = [31, y%4===0 && (y%100!==0 || y%400===0) ? 29 : 28,31,30,31,30,31,31,30,31,30,31];
  return y>0 && m>=1 && m<=12 && d>=1 && d<=max[m-1];
}
export async function validateRequest(v: unknown): Promise<Request> {
  need(obj(v) && v.permission === true && v.scope === 'synthetic-only' && v.suspected_sensitive === false, 'PERMISSION_OR_SCOPE');
  need(keys(v,['schema','run_id','task_id','permission','scope','suspected_sensitive','registry_sha256','reference_engine_sha256','fixture_raw_sha256','fields','fields_sha256']) && v.schema==='AICV-016C-REQUEST-1','REQUEST_SCHEMA');
  need(typeof v.run_id==='string' && v.run_id.length===32 && /^[a-f0-9]{32}$/.test(v.run_id),'RUN_ID');
  need(isTask(v.task_id),'TASK_BLOCKED');
  const t=tasks[v.task_id];
  need(v.registry_sha256===registrySha && v.reference_engine_sha256===t.reference && v.fixture_raw_sha256===t.fixture,'REQUEST_PIN');
  const fields=v.fields;
  need(keys(fields,t.fields.map(f=>f.path)), 'FIELD_SET');
  for(const f of t.fields) {
    const x=fields[f.path];
    need(f.kind==='date'?date(x):f.kind==='time'?time(x):typeof x==='string' && ['P1','P2','P3','P4'].includes(x),'FIELD_VALUE');
  }
  need(bytes(canonical(v)).length<=32768 && v.fields_sha256===await sha(canonical(fields)),'FIELD_HASH');
  return v as unknown as Request;
}
export async function makeRequest(task: TaskId, fields: Fields, permission: boolean): Promise<Request> {
  need(permission && isTask(task),'PERMISSION_OR_SCOPE');
  const run_id=Array.from(crypto.getRandomValues(new Uint8Array(16)),n=>n.toString(16).padStart(2,'0')).join('');
  return validateRequest({schema:'AICV-016C-REQUEST-1',run_id,task_id:task,permission:true,scope:'synthetic-only',suspected_sensitive:false,registry_sha256:registrySha,reference_engine_sha256:tasks[task].reference,fixture_raw_sha256:tasks[task].fixture,fields,fields_sha256:await sha(canonical(fields))});
}
async function index(sources: Source[]): Promise<Packet> {
  need(sources.length>=1 && sources.length<=10,'SOURCE_COUNT');
  const catalog: Packet['catalog']={}, segments: Packet['segments']={};
  let total=0;
  for(const src of sources) {
    need(/^S\d{2,4}$/.test(src.id) && !Object.hasOwn(catalog,src.id),'SOURCE_ID');
    total+=bytes(src.text).length; need(total<=30000 && !src.text.includes('\0') && await sha(src.text)===src.sha256,'SOURCE_HASH_OR_SIZE');
    const spans: [number,number][]=[]; let start=0;
    for(const sep of src.text.matchAll(/\r?\n[ \t]*\r?\n/g)) { const pos=sep.index; need(typeof pos==='number','SEGMENT'); spans.push([start,pos]); start=pos+sep[0].length; }
    spans.push([start,src.text.length]); need(spans.length<=200,'SEGMENT_COUNT');
    const ids=spans.map(([a,b],i)=>{
      const ref=src.id+'-D'+String(i+1).padStart(3,'0'); const text=src.text.slice(a,b);
      segments[ref]={source_id:src.id,source_sha256:src.sha256,start_char:[...src.text.slice(0,a)].length,end_char_exclusive:[...src.text.slice(0,b)].length,text,missing:!text.trim(),trust:'UNTRUSTED_DATA'};
      return ref;
    });
    catalog[src.id]={sha256:src.sha256,segment_ids:ids};
  }
  const payload={catalog,segments,offset_unit:'unicode-code-point'};
  return {...payload,packet_id:await sha(canonical(payload))};
}
function quote(packet: Packet,e: Evidence,...fields:(string|null|undefined)[]) {
  const s=packet.segments[e.ref]; need(s && !s.missing && e.source_sha256===s.source_sha256 && !!e.quote.trim() && s.text.includes(e.quote),'QUOTE_OR_REF');
  for(const f of fields) if(f!=null) need(e.quote.includes(f),'FIELD_NOT_IN_QUOTE');
  return e.quote;
}
const mins=(v:string)=>{need(time(v),'TIME_FORMAT');const [h,m]=v.split(':').map(Number);return h*60+m;};
const hhmm=(n:number)=>String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0');
const base=(skill:string,task:string,state:string)=>({schema:'AICV-'+skill+'-1',version:'0.1',state,task,draft_only:true,human_review_required:true});
async function meeting(d: Meeting, task: 'minutes'|'action-handoff') {
  const packet=await index(d.source_packet);
  const annotations=d.annotations.map(a=>{
    quote(packet,a,a.speaker,a.owner,a.due_text,a.condition_text);
    need(!a.handoff_approved || a.kind==='action' && a.human_confirmed,'HANDOFF_GATE');
    return {id:a.id,kind:a.kind,quote:a.quote,ref:a.ref,source_sha256:a.source_sha256,speaker:a.speaker||null,owner:a.owner||null,due_text:a.due_text||null,condition_text:a.condition_text||null,operator_confirmed:a.human_confirmed,operator_handoff_approved:a.handoff_approved,classification:a.human_confirmed?'operator_confirmed_input':'unconfirmed_input',human_review_required:true};
  });
  const start=mins(d.time_window.start),end=mins(d.time_window.end);let now=start;
  const items=d.agenda_items.map(a=>{const t={...a,start:hhmm(now),end:hhmm(now+a.minutes)};now+=a.minutes;return t;});
  need(now<=end && date(d.time_window.date),'AGENDA');
  const agenda={status:now===end?'EXACT':'UNALLOCATED',items,allocated_minutes:now-start,available_minutes:end-start,unallocated_minutes:end-now,date:d.time_window.date};
  const statements=annotations.filter(a=>a.kind==='statement'),proposals=annotations.filter(a=>a.kind==='proposal'),confirmed_decisions=annotations.filter(a=>a.kind==='decision'&&a.operator_confirmed);
  const unresolved=annotations.filter(a=>a.kind==='unresolved'||(['decision','action'].includes(a.kind)&&!a.operator_confirmed));
  const action_inputs=annotations.filter(a=>a.kind==='action');
  const review_ready=[], held=[];
  for(const a of action_inputs){
    const reasons:string[]=[];
    if(!a.operator_confirmed)reasons.push('UNCONFIRMED');
    if(!a.operator_handoff_approved)reasons.push('NOT_APPROVED_FOR_HANDOFF');
    if(!a.owner)reasons.push('MISSING_OWNER');
    if(!a.due_text)reasons.push('MISSING_DUE');
    if(reasons.length)held.push({id:a.id,ref:a.ref,reasons});
    else review_ready.push({...a,handoff_status:'REVIEW_READY_INPUT',dispatch:false as const});
  }
  const unclassified_refs=Object.keys(packet.segments).filter(k=>!packet.segments[k].missing&&!annotations.some(a=>a.ref===k));
  const limitations:string[]=[];
  if(!d.participant_labels.length)limitations.push('Chưa khai báo thành phần; không suy người dự.');
  if(!annotations.length)limitations.push('Chưa có đoạn được người vận hành gắn nhãn; không suy kết luận.');
  if(agenda.status!=='EXACT')limitations.push('Chương trình cần rà thời lượng hoặc khung giờ.');
  if(unclassified_refs.length)limitations.push('Có đoạn chưa gắn nhãn; chưa phân loại nội dung.');
  return {...base('SK06',task,limitations.length||held.length?'DRAFT_LIMITED':'DRAFT_REVIEW'),meeting_id:d.meeting_id,context:d.context,purpose:d.purpose,participant_labels:d.participant_labels,packet,annotations,unclassified_refs,view:task==='minutes'?{agenda,statements,proposals,confirmed_decisions,unresolved,action_inputs}:{review_ready,held},limitations,review_checklist:['Đối chiếu nguyên bản, mã đoạn và hash.','Kiểm lại người, nội dung, mốc thời gian và phần chưa rõ.','Xác nhận riêng kết luận/nhiệm vụ với người có thẩm quyền.','Không ký, gửi, ban hành tự động.']};
}
async function tracker(d: Plan) {
  const packet=await index(d.source_packet);
  const held=d.confirmed_tasks.filter(r=>!r.confirmed||r.origin==='SK03').map(r=>{quote(packet,r.evidence);return {id:r.id,origin:r.origin,origin_id:r.origin_id,evidence:r.evidence,reason:r.origin==='SK03'?'SK03_DEBT_WAIT_REVIEW':'WAIT_REVIEW'};});
  const plan=d.confirmed_tasks.filter(r=>r.confirmed&&r.origin!=='SK03').map(r=>{
    quote(packet,r.evidence,r.title,r.owner,r.coordinator,r.due_text,r.condition_text);
    if(r.due_date) { const [y,m,d]=r.due_date.split('-'); need(date(r.due_date) && [r.due_date,d+'/'+m+'/'+y].some(v=>new RegExp('(?<![0-9])'+v+'(?![0-9])').test(r.due_text??'')),'DUE_SOURCE'); }
    if(r.due_time) need(time(r.due_time)&&r.due_date&&new RegExp('(?<![0-9])'+r.due_time+'(?![0-9])').test(r.due_text??''),'TIME_SOURCE');
    if(r.status_evidence){const q=quote(packet,r.status_evidence);need(q.includes(r.id)||r.title&&q.includes(r.title),'STATUS_TASK_REF');}
    return {id:r.id,origin:r.origin,origin_id:r.origin_id,title:r.title!,owner:r.owner??null,coordinator:r.coordinator??null,due_date:r.due_date??null,due_time:r.due_time??null,due_text:r.due_text??null,condition_text:r.condition_text??null,status:r.status??'unknown',status_evidence:r.status_evidence??null,evidence:r.evidence,condition_review_required:true,human_review_required:true};
  });
  const ids=plan.map(t=>t.id).sort(), graph=Object.fromEntries(ids.map(id=>[id,new Set<string>()]));
  const unresolved_edges:{task:string;requires:string;reason:string}[]=[];
  for(const e of d.dependencies){quote(packet,e.evidence,e.task,e.requires);if(!ids.includes(e.task)||!ids.includes(e.requires))unresolved_edges.push({task:e.task,requires:e.requires,reason:'UNCONFIRMED_OR_UNKNOWN_TASK'});else graph[e.task].add(e.requires);}
  function reachable(id:string){const visited=new Set<string>(), stack=[...graph[id]];while(stack.length){const k=stack.pop()!;if(!visited.has(k)){visited.add(k);stack.push(...graph[k]);}}return visited;}
  const cycle_members=ids.filter(id=>reachable(id).has(id));
  const invalid=new Set([...cycle_members,...unresolved_edges.filter(e=>ids.includes(e.task)).map(e=>e.task)]);
  const downstream=ids.filter(id=>[...reachable(id)].some(dep=>invalid.has(dep)));downstream.forEach(x=>invalid.add(x));
  const remaining=new Set(ids.filter(id=>!invalid.has(id)));const suggested_order:string[]=[];
  while(remaining.size){const ready=[...remaining].filter(id=>[...graph[id]].every(x=>suggested_order.includes(x))).sort();need(ready.length,'GRAPH');ready.forEach(x=>{suggested_order.push(x);remaining.delete(x);});}
  const dependency={edges:d.dependencies,cycle_members,unresolved_edges,blocked_order:[...invalid].sort(),suggested_order,prerequisites_not_confirmed_done:ids.flatMap(task=>[...graph[task]].sort().filter(r=>plan.find(t=>t.id===r)!.status!=='done').map(requires=>({task,requires}))),not_authorized_schedule:true};
  const schedule_conflicts:Obj[]=[];
  for(const [i,a] of d.events.entries()){
    quote(packet,a.evidence,a.resource,a.date,a.start,a.end);need(date(a.date)&&mins(a.end)>mins(a.start),'EVENT_ORDER');
    for(const b of d.events.slice(i+1))if(a.resource===b.resource&&a.date===b.date){const n=Math.min(mins(a.end),mins(b.end))-Math.max(mins(a.start),mins(b.start));if(n>0)schedule_conflicts.push({a:a.id,b:b.id,resource:a.resource,date:a.date,overlap_minutes:n,evidence:[a.evidence,b.evidence]});}
  }
  const p=d.reporting_period;need(date(p.start)&&date(p.end)&&p.start<=p.end,'PERIOD');
  const scoped=plan.filter(t=>t.due_date&&p.start<=t.due_date&&t.due_date<=p.end);
  const handoff_counts={count_basis:'due_date_inclusive',period:p,total:scoped.length,by_status:Object.fromEntries(['not_started','in_progress','blocked','done','unknown'].map(s=>[s,scoped.filter(t=>t.status===s).length])),included_ids:scoped.map(t=>t.id),excluded_outside:plan.filter(t=>t.due_date&&(t.due_date<p.start||t.due_date>p.end)).map(t=>t.id),excluded_unknown_due:plan.filter(t=>!t.due_date).map(t=>t.id),held_ids:held.map(t=>t.id),human_review_required:true,not_dispatched:true};
  const deadline_flags=plan.map(t=>({id:t.id,due_date:t.due_date,due_time:t.due_time,due_text:t.due_text,status:t.status,flag:t.due_date===null?'UNKNOWN_DUE':t.status==='done'?'DONE_INPUT':t.due_date<d.as_of?'PAST_DUE_REVIEW':t.due_date===d.as_of?'DUE_TODAY':'UPCOMING',evidence:t.evidence}));
  const unassigned=plan.filter(t=>!t.owner).map(t=>t.id);
  const limitations:string[]=[];
  if(held.length)limitations.push('Có việc WAIT_REVIEW, không đưa vào tổng đã xác nhận.');
  if(plan.some(t=>!t.due_date)||unassigned.length)limitations.push('Thiếu hạn/chủ trì; không tự bổ sung.');
  if(!d.events.length)limitations.push('Chưa có dữ liệu lịch; không kết luận không trùng.');
  if(!d.dependencies.length)limitations.push('Chưa khai báo phụ thuộc; không chứng minh độc lập.');
  if(schedule_conflicts.length||dependency.blocked_order.length)limitations.push('Có xung đột hoặc phụ thuộc chưa giải quyết.');
  return {...base('SK07','tracker',limitations.length?'DRAFT_LIMITED':'DRAFT_REVIEW'),dispatch:false,plan_id:d.plan_id,as_of:d.as_of,scope:d.scope,packet,plan,held,schedule_conflicts,deadline_flags,unassigned,dependency,handoff_counts,view:{plan,held,unassigned},limitations,review_checklist:['Đối chiếu nguyên bản, chủ trì, điều kiện và hạn.','Xác nhận tình trạng và phạm vi; không suy đã hoàn thành.','Người có thẩm quyền duyệt cảnh báo, phụ thuộc và số liệu trước sử dụng.','Không tự giao việc, dời hạn, đặt lịch hay gửi báo cáo.']};
}
async function communication(d: Invite|Clarify, task:'invite'|'clarify') {
  const f=d.confirmed_fields;
  need(d.audience===f.recipient&&f.request_level==='request','COMMUNICATION_FIELDS');
  const lines=['DỰ THẢO — ĐÀO TẠO — CHƯA GỬI','Người gửi (khai báo): '+f.sender,'Người nhận: '+f.recipient,'Mục đích (khai báo): '+d.purpose];
  const missing_fields:string[]=[];
  if(task==='invite'){
    const x=(d as Invite).confirmed_fields;
    need(date(x.date)&&time(x.time),'INVITE_FIELDS');
    lines.push('Nội dung mời: '+x.topic,'Ngày: '+x.date,'Giờ: '+x.time,'Địa điểm: '+x.room);
  }else{
    const x=(d as Clarify).confirmed_fields;
    need((d as Clarify).task_type==='clarify'&&Array.isArray(x.requested_fields)&&x.requested_fields.length>0,'CLARIFY_FIELDS');
    lines.push('Thông tin đề nghị bổ sung:',...x.requested_fields.map(v=>'- '+v));
    missing_fields.push('deadline_date');
  }
  lines.push('Mức độ khai báo: Đề nghị');
  if(missing_fields.length)lines.push('Chưa xác nhận: '+missing_fields.join(', '));
  const draft_message=lines.join('\n');
  return {...base('SK10',task,missing_fields.length?'DRAFT_LIMITED':'DRAFT_REVIEW'),dispatch:false,approved:false,semantic_verified:false,audience:d.audience,purpose:d.purpose,tone:'neutral',input_sha256:await sha(canonical(d)),draft_message,protected_fields:f,changes:Object.entries(f).map(([field,v])=>({field,input_value:v,draft_value:v,state:'UNCHANGED',basis:'DECLARED_ONLY',input_ref:'/data/confirmed_fields/'+field})),missing_fields,evidence:{},packet:null,review_checklist:['Đối chiếu đúng đối tượng, lịch cũ/mới, số lượng, nguồn và thông tin còn thiếu.','Kiểm mức độ đề nghị, không biến thông báo thành mệnh lệnh; nhận không đồng nghĩa duyệt.','Kiểm ý nghĩa, giọng điệu, phạm vi nội bộ và thẩm quyền. Không dùng bản nháp làm quy định.','Người có trách nhiệm duyệt và tự quyết định kênh gửi; không tự gửi/ký/hứa.'],limits:['Cổng quyền là khai báo, không phát hiện dữ liệu nhạy cảm tự động.','Đối chiếu literal không chứng minh ý nghĩa, thẩm quyền hoặc giọng điệu.','Không gửi/ký/hứa, không xác nhận duyệt, không tạo quy định.']};
}
export type Core = Awaited<ReturnType<typeof meeting>> | Awaited<ReturnType<typeof tracker>> | Awaited<ReturnType<typeof communication>>;
export type Result = {schema:'AICV-016C-WEB-RUN-1'; method:'BROWSER_DETERMINISTIC'; engine_port_version:'0.1'; request:Request; request_sha256:string; input_sha256:string; core:Core; review_required:true; release_authorized:false; result_sha256:string};
export async function run(v: unknown, fixtureRaw: string): Promise<Result> {
  const q=await validateRequest(v);
  need(typeof fixtureRaw==='string'&&bytes(fixtureRaw).length<=512000&&await sha(fixtureRaw)===q.fixture_raw_sha256,'FIXTURE_PIN');
  const doc=JSON.parse(fixtureRaw) as Doc;
  need(doc.permitted===true&&doc.scope==='synthetic-only'&&doc.suspected_sensitive===false&&doc.schema==='AICV-'+q.task_id.slice(0,4)+'-1','FIXTURE_GATE');
  let core:Core;
  if(q.task_id==='SK06:minutes'||q.task_id==='SK06:action-handoff')core=await meeting(doc.data as Meeting,q.task_id==='SK06:minutes'?'minutes':'action-handoff');
  else if(q.task_id==='SK07:tracker'){(doc.data as Plan).as_of=q.fields['data/as_of'];core=await tracker(doc.data as Plan);}
  else if(q.task_id==='SK10:clarify')core=await communication(JSON.parse(canonical(doc.data)) as Clarify,'clarify');
  else {const f=(doc.data as Invite).confirmed_fields;f.date=q.fields['data/confirmed_fields/date'];f.time=q.fields['data/confirmed_fields/time'];f.room=q.fields['data/confirmed_fields/room'];core=await communication(JSON.parse(canonical(doc.data)) as Invite,'invite');}
  const payload={schema:'AICV-016C-WEB-RUN-1',method:'BROWSER_DETERMINISTIC',engine_port_version:'0.1',request:q,request_sha256:await sha(canonical(q)),input_sha256:await sha(canonical(doc)),core,review_required:true,release_authorized:false} as const;
  need(bytes(canonical(payload)).length<=4000000,'RESULT_SIZE');
  return {...payload,result_sha256:await sha(canonical(payload))};
}
export async function verifyResult(v: unknown,q:Request): Promise<Result> {
  need(keys(v,['schema','method','engine_port_version','request','request_sha256','input_sha256','core','review_required','release_authorized','result_sha256']),'RESULT_CONTRACT');
  need(v.schema==='AICV-016C-WEB-RUN-1'&&v.method==='BROWSER_DETERMINISTIC'&&v.engine_port_version==='0.1'&&v.review_required===true&&v.release_authorized===false,'RESULT_CONTRACT');
  need(canonical(v.request)===canonical(q)&&v.request_sha256===await sha(canonical(q)),'STALE_RESULT');
  need(obj(v.core)&&v.core.schema==='AICV-'+q.task_id.slice(0,4)+'-1'&&v.core.task===q.task_id.split(':')[1]&&v.core.draft_only===true&&v.core.human_review_required===true&&['DRAFT_LIMITED','DRAFT_REVIEW'].includes(String(v.core.state)),'CORE_CONTRACT');
  const {result_sha256,...payload}=v;
  need(bytes(canonical(payload)).length<=4000000&&result_sha256===await sha(canonical(payload)),'RESULT_HASH');
  return v as unknown as Result;
}
