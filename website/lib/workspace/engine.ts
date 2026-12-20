// Deterministic, fixture-scoped port. Reference implementation remains unchanged.
// This module never reads files, networks, storage or user-supplied source text.
import { isTask, registrySha, tasks } from './registry.ts';
import type { TaskId } from './registry.ts';

export type Fields = Record<string, string|number>;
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
type PlannerTask = 'tracker'|'week-plan'|'deadline-check'|'overlap'|'dependency'|'handoff-report';
type Plan = {capacity?: string | null; plan_id: string; as_of: string; scope: string; source_packet: Source[]; confirmed_tasks: TaskRow[]; events: Event[]; dependencies: Edge[]; reporting_period: {start: string; end: string}};
type Invite = {task_type:'invite'; audience: string; purpose: string; confirmed_fields: Record<string,string>};
type Clarify = {task_type:'clarify'; audience:string; purpose:string; confirmed_fields:{sender:string;recipient:string;requested_fields:string[];request_level:'request'}};
type Acknowledge={task_type:'acknowledge';audience:string;purpose:string;confirmed_fields:{sender:string;recipient:string;document:string;received:number;approval:'not_reviewed';date?:string}};
type MessageFields = {sender:string;recipient:string};
type Reschedule = {task_type:'reschedule';audience:string;purpose:string;confirmed_fields:MessageFields&{date:string;old_time:string;new_time:string;room:string;approval:'not_reviewed';request_level:'reminder'}};
type Rewrite = {task_type:'rewrite';audience:string;purpose:string;tone:'polite';confirmed_fields:MessageFields&{original_text:string;request_level:'request'};source_packet:Source[];field_evidence:{original_text:Evidence}};
type FaqItem = {question:string;answer:string;evidence:Evidence};
type Faq = {task_type:'faq';audience:string;purpose:string;confirmed_fields:MessageFields&{source_status:'draft'|'training_reference';items:FaqItem[]};source_packet:Source[]};
type CommunicationTask = 'invite'|'acknowledge'|'clarify'|'reschedule'|'rewrite'|'faq';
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
    need(f.kind==='date'?date(x):f.kind==='time'?time(x):f.kind==='int'?typeof x==='number'&&Number.isSafeInteger(x)&&x>=f.min&&x<=f.max:typeof x==='string' && (f.choices as readonly string[]).includes(x),'FIELD_VALUE');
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
type MeetingTask = 'agenda'|'questions'|'minutes'|'decision-log'|'action-handoff'|'follow-up';
async function meeting(d: Meeting, task: MeetingTask) {
  const packet=await index(d.source_packet);
  const annotations=d.annotations.map(a=>{
    quote(packet,a,a.speaker,a.owner,a.due_text,a.condition_text);
    need(!a.handoff_approved || a.kind==='action' && a.human_confirmed,'HANDOFF_GATE');
    return {id:a.id,kind:a.kind,quote:a.quote,ref:a.ref,source_sha256:a.source_sha256,speaker:a.speaker||null,owner:a.owner||null,due_text:a.due_text||null,condition_text:a.condition_text||null,operator_confirmed:a.human_confirmed,operator_handoff_approved:a.handoff_approved,classification:a.human_confirmed?'operator_confirmed_input':'unconfirmed_input',human_review_required:true};
  });
  const start=mins(d.time_window.start),end=mins(d.time_window.end);
  need(end>start&&date(d.time_window.date),'TIME_ORDER');
  const allocated=d.agenda_items.reduce((sum,item)=>sum+item.minutes,0), available=end-start;
  let now=start;
  const agenda=allocated>available
    ? {status:'OVERBOOKED' as const,items:d.agenda_items,allocated_minutes:allocated,available_minutes:available,excess_minutes:allocated-available,date:d.time_window.date}
    : {status:allocated===available?'EXACT' as const:'UNALLOCATED' as const,
       items:d.agenda_items.map(a=>{const t={...a,start:hhmm(now),end:hhmm(now+a.minutes)};now+=a.minutes;return t;}),
       allocated_minutes:allocated,available_minutes:available,unallocated_minutes:available-allocated,date:d.time_window.date};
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
  const questions=[
    ...[...proposals,...unresolved].map(a=>({id:a.id,ref:a.ref,question:'Nội dung tại đoạn này đã được thống nhất chưa? Ai xác nhận?'})),
    ...held.map(a=>({id:a.id,ref:a.ref,question:'Đã được giao, xác nhận chủ thể, hạn và cho phép bàn giao chưa?',reason_codes:a.reasons})),
    ...(!d.participant_labels.length?[{question:'Thành phần tham dự đã được xác nhận chưa?'}]:[]),
  ];
  const views={
    agenda:{agenda}, questions:{questions}, minutes:{agenda,statements,proposals,confirmed_decisions,unresolved,action_inputs},
    'decision-log':{confirmed_decisions,proposals,unresolved},
    'action-handoff':{review_ready,held}, 'follow-up':{proposals,unresolved,held,questions},
  };
  return {...base('SK06',task,limitations.length||held.length?'DRAFT_LIMITED':'DRAFT_REVIEW'),meeting_id:d.meeting_id,context:d.context,purpose:d.purpose,participant_labels:d.participant_labels,packet,annotations,unclassified_refs,view:views[task],limitations,review_checklist:['Đối chiếu nguyên bản, mã đoạn và hash.','Kiểm lại người, nội dung, mốc thời gian và phần chưa rõ.','Xác nhận riêng kết luận/nhiệm vụ với người có thẩm quyền.','Không ký, gửi, ban hành tự động.']};
}
async function planner(d: Plan, task: PlannerTask) {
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
  const views = {
    'week-plan': {plan:scoped,excluded_outside:handoff_counts.excluded_outside,excluded_unknown_due:handoff_counts.excluded_unknown_due,capacity_note:d.capacity??null,capacity_verified:false},
    tracker:{plan,held,unassigned},
    'deadline-check':{deadline_flags,held_ids:handoff_counts.held_ids,as_of:d.as_of,precision:'date-only'},
    overlap:{events:d.events,schedule_conflicts,coverage:'declared_events_only'},
    dependency:{dependency},
    'handoff-report':{handoff_counts},
  };
  return {...base('SK07',task,limitations.length?'DRAFT_LIMITED':'DRAFT_REVIEW'),dispatch:false,plan_id:d.plan_id,as_of:d.as_of,scope:d.scope,packet,plan,held,schedule_conflicts,deadline_flags,unassigned,dependency,handoff_counts,view:views[task],limitations,review_checklist:['Đối chiếu nguyên bản, chủ trì, điều kiện và hạn.','Xác nhận tình trạng và phạm vi; không suy đã hoàn thành.','Người có thẩm quyền duyệt cảnh báo, phụ thuộc và số liệu trước sử dụng.','Không tự giao việc, dời hạn, đặt lịch hay gửi báo cáo.']};
}
// SK09 fixture-scoped metadata reconciliation, never treats names as file paths.
type ExpectedInput={name:string;sha256?:string|null;evidence?:Evidence};
type ReceiptInput=ExpectedInput & {id:string;size_bytes?:number;page_count?:number|null;category?:string;note?:string;review_confirmed:boolean;review_evidence?:Evidence};
type Dossier={dossier_id:string;scope:string;expected_manifest:ExpectedInput[];received_manifest:ReceiptInput[];source_packet:Source[];version_labels:{receipt_id:string;series_id:string;label:string;evidence?:Evidence}[];page_index:{receipt_id:string;heading:string;start_page:number;end_page:number|null;evidence?:Evidence}[];declared_transfer_date:string};
const DOSSIER_REVIEW=['Đối chiếu danh mục với bản gốc và người phụ trách; dữ liệu hiện chỉ là khai báo.','Kiểm byte/hash thực tế bằng công cụ được phép và rà từng thành phần, phiên bản, trang.','Xác nhận riêng tình trạng nhận, kiểm, duyệt, quyền, thẩm quyền bàn giao; không suy đã đủ hồ sơ.','Không xóa, đổi tên, di chuyển, đánh độ mật, tính thời hạn lưu, OCR, ký hoặc gửi tự động.'];
function grouped<T>(items:T[],key:(r:T)=>string){const g=new Map<string,T[]>();for(const r of items){const k=key(r);if(!g.has(k))g.set(k,[]);g.get(k)!.push(r);}return g;}
type DossierTask='inventory'|'compare'|'handover'|'versions'|'toc'|'duplicate';
async function dossier(d:Omit<Dossier,'declared_transfer_date'>&{declared_transfer_date:string|null},task:DossierTask,sourceTitles=false){
  const packet=await index(d.source_packet);
  need(sourceTitles ? task==='inventory'&&d.declared_transfer_date===null&&d.received_manifest.length===0 : date(d.declared_transfer_date),'TRANSFER_DATE');
  function evidence(e:Evidence|undefined,...fields:(string|number|null|undefined)[]){
    if(!e)return null;
    const q=quote(packet,e);
    for(const f of fields)if(f!=null)need(typeof f==='number'?new RegExp('(?<![0-9])'+f+'(?![0-9])').test(q):q.includes(f),'FIELD_NOT_IN_QUOTE');
    return e;
  }
  // All names in this pinned fixture are ASCII basenames. Reject other names rather
  // than claiming JavaScript lowercase implements Python's full Unicode casefold.
  function filename(n:string){need(/^[A-Za-z0-9_-]+\.[A-Za-z0-9]+$/.test(n),'FIXTURE_NAME');return n;}
  const alias=(n:string)=>filename(n).toLowerCase();
  const eid=(i:number)=>'E'+String(i+1).padStart(3,'0');
  const expected=d.expected_manifest.map((r,i)=>{const e=evidence(r.evidence,r.name,r.sha256);return {id:eid(i),name:sourceTitles?r.name:filename(r.name),sha256:r.sha256??null,evidence:e,input_ref:'/data/expected_manifest/'+i,evidence_state:e?'QUOTE_MATCH_REVIEW':'DECLARED_ONLY'};});
  const inventory=d.received_manifest.map((r,i)=>{
    const e=evidence(r.evidence,r.name,r.sha256,r.size_bytes,r.page_count,r.category,r.note),rev=evidence(r.review_evidence);
    need(r.review_confirmed?rev&&(rev.quote.includes(r.id)||rev.quote.includes(r.name)):!rev,'REVIEW_EVIDENCE');
    return {id:r.id,name:filename(r.name),sha256:r.sha256??null,size_bytes:r.size_bytes??null,page_count:r.page_count??null,category:r.category??null,note:r.note??null,evidence:e,input_ref:'/data/received_manifest/'+i,evidence_state:e?'QUOTE_MATCH_REVIEW':'DECLARED_ONLY',receipt_state:'RECEIVED_DECLARED',review_state:r.review_confirmed?'REVIEW_DECLARED_NEED_APPROVAL':'RECEIVED_UNCHECKED',review_evidence:rev,actual_file_verified:false,approved:false};
  });
  const by=grouped(inventory,r=>r.name),expectedNames=new Set(expected.map(e=>e.name));
  const missing=expected.filter(e=>!by.has(e.name)),unexpected=inventory.filter(r=>!expectedNames.has(r.name));
  const matches=expected.filter(e=>by.has(e.name)).map(e=>{const rs=by.get(e.name)!;return {expected_id:e.id,name:e.name,receipt_ids:rs.map(r=>r.id),evidence:[e,...rs].flatMap(r=>r.evidence?[r.evidence]:[])};});
  const hash_checks=expected.flatMap(e=>{const rs=by.get(e.name)??[];return rs.map(r=>({expected_id:e.id,receipt_id:r.id,name:e.name,expected_sha256:e.sha256,received_sha256:r.sha256,state:rs.length>1?'AMBIGUOUS_NAME_REVIEW':e.sha256===null||r.sha256===null?'HASH_UNKNOWN_REVIEW':e.sha256.toLowerCase()===r.sha256.toLowerCase()?'DECLARED_HASH_MATCH_REVIEW':'DECLARED_HASH_MISMATCH_REVIEW',actual_file_verified:false,evidence:[e,r].flatMap(x=>x.evidence?[x.evidence]:[])}));});
  const name_alias_signals=expected.flatMap(e=>inventory.filter(r=>e.name!==r.name&&alias(e.name)===alias(r.name)).map(r=>({expected_id:e.id,receipt_id:r.id,expected_name:e.name,received_name:r.name,state:'CASE_OR_UNICODE_ALIAS_REVIEW'})));
  const reconciliation={name_alias_signals,expected_count:expected.length,received_count:inventory.length,matched_unique_names:matches.length,matches,missing,unexpected,hash_checks,comparison_basis:'EXACT_ORIGINAL_NAME',completeness_verified:false};
  type Row=typeof inventory[number];
  const signal=(kind:string,rows:Row[],declared_hash:string|null=null)=>({kind,receipt_ids:rows.map(r=>r.id),names:rows.map(r=>r.name),declared_hash,evidence:rows.flatMap(r=>r.evidence?[r.evidence]:[]),action:'REVIEW_ONLY'});
  const duplicate_signals:ReturnType<typeof signal>[]=[];
  for(const rs of by.values())if(rs.length>1)duplicate_signals.push(signal(new Set(rs.flatMap(r=>r.sha256?[r.sha256.toLowerCase()]:[])).size>1?'NAME_DIFF_DECLARED_HASH_REVIEW':'DUPLICATE_EXACT_NAME_REVIEW',rs));
  for(const [h,rs] of grouped(inventory.filter(r=>r.sha256!==null),r=>r.sha256!.toLowerCase()))if(rs.length>1)duplicate_signals.push(signal('DUPLICATE_DECLARED_HASH_REVIEW',rs,h));
  for(const rs of grouped(inventory,r=>alias(r.name)).values())if(new Set(rs.map(r=>r.name)).size>1)duplicate_signals.push(signal('CASE_OR_UNICODE_ALIAS_REVIEW',rs));
  const receipt=(id:string)=>{const r=inventory.find(r=>r.id===id);need(r,'RECEIPT_ID');return r;};
  const labels=d.version_labels.map(r=>({receipt_id:r.receipt_id,name:receipt(r.receipt_id).name,series_id:r.series_id,label:r.label,sha256:receipt(r.receipt_id).sha256,evidence:evidence(r.evidence,r.receipt_id,r.series_id,r.label)}));
  const groups=Array.from(grouped(labels,r=>r.series_id),([series_id,versions])=>{
    const flags:string[]=[];
    if(versions.length>1)flags.push('MULTIPLE_DECLARED_VERSIONS_REVIEW');
    if([...grouped(versions,r=>r.label).values()].some(rs=>new Set(rs.flatMap(r=>r.sha256?[r.sha256.toLowerCase()]:[])).size>1))flags.push('SAME_LABEL_DIFFERENT_DECLARED_HASH_REVIEW');
    if(versions.some(r=>!r.evidence))flags.push('UNANCHORED_VERSION_METADATA');
    return {series_id,versions,flags,preferred_receipt:null,official_version_verified:false,question:'Bản nào được người có thẩm quyền xác nhận? Kiểm nguyên bản, ngày và lịch sử phiên bản.'};
  });
  const version_questions={groups,unlabelled_receipt_ids:inventory.filter(r=>!labels.some(x=>x.receipt_id===r.id)).map(r=>r.id),official_version_verified:false};
  const entries=d.page_index.map((r,i)=>{
    const limit=receipt(r.receipt_id).page_count,e=evidence(r.evidence,r.receipt_id,r.heading,r.start_page,r.end_page),flags:string[]=[];
    if(r.end_page===null)flags.push('END_UNKNOWN');
    if(limit===null)flags.push('PAGE_COUNT_UNKNOWN');else if(r.start_page>limit||r.end_page!==null&&r.end_page>limit)flags.push('OUTSIDE_DECLARED_PAGE_COUNT');
    if(!e)flags.push('UNANCHORED_PAGE_METADATA');
    return {id:'P'+String(i+1).padStart(3,'0'),receipt_id:r.receipt_id,heading:r.heading,start_page:r.start_page,end_page:r.end_page,declared_page_count:limit,evidence:e,flags,page_verified:false,input_ref:'/data/page_index/'+i};
  });
  const declared_overlaps=entries.flatMap((a,i)=>entries.slice(i+1).flatMap(b=>{
    if(a.receipt_id!==b.receipt_id||a.end_page===null||b.end_page===null)return [];
    const n=Math.min(a.end_page,b.end_page)-Math.max(a.start_page,b.start_page)+1;
    return n>0?[{a:a.id,b:b.id,receipt_id:a.receipt_id,declared_overlap_pages:n,state:'RANGE_OVERLAP_REVIEW'}]:[];
  }));
  const toc={entries,declared_overlaps,unindexed_receipt_ids:inventory.filter(r=>!entries.some(x=>x.receipt_id===r.id)).map(r=>r.id),pages_verified:false};
  const handover_draft={declared_transfer_date:d.declared_transfer_date,received_declared_ids:inventory.map(r=>r.id),unchecked_ids:inventory.filter(r=>r.review_state==='RECEIVED_UNCHECKED').map(r=>r.id),reviewer_declared_ids:inventory.filter(r=>r.review_state==='REVIEW_DECLARED_NEED_APPROVAL').map(r=>r.id),approved_ids:[],missing_expected_ids:missing.map(r=>r.id),unexpected_receipt_ids:unexpected.map(r=>r.id),handover_status:'DRAFT_NOT_ACCEPTED',real_receipt_verified:false,dispatch:false,checklist:DOSSIER_REVIEW};
  const reasons:string[]=[];
  if(!expected.length)reasons.push('Danh mục dự kiến rỗng; không suy hồ sơ thực đầy đủ.');
  if([...expected,...inventory].some(x=>x.evidence===null))reasons.push('Có metadata chưa ghim nguồn.');
  if(missing.length||unexpected.length||duplicate_signals.length)reasons.push('Có thiếu/thừa/trùng hoặc tên gần giống cần rà.');
  if(hash_checks.some(x=>x.state!=='DECLARED_HASH_MATCH_REVIEW'))reasons.push('Có khai báo hash chưa khớp, thiếu hoặc tên chưa phân biệt.');
  if(handover_draft.unchecked_ids.length)reasons.push('Có việc nhận khai báo chưa kiểm.');
  if(version_questions.unlabelled_receipt_ids.length||groups.some(g=>g.flags.length))reasons.push('Còn phiên bản cần đối chiếu.');
  if(toc.unindexed_receipt_ids.length||declared_overlaps.length||entries.some(r=>r.flags.length))reasons.push('Còn trang/mục lục chưa rõ; không suy trang cuối.');
  if(d.declared_transfer_date===null)reasons.push('Chưa có ngày bàn giao khai báo.');
  const limitations=['Chỉ so metadata và hash khai báo; chưa đọc hoặc đo byte tệp thực.','Tên nguyên bản chỉ dùng so khớp, không dùng làm đường dẫn. Không OCR/scan, không xóa/đổi tên/copy/di chuyển.','Không xác nhận đủ điều kiện lưu trữ/pháp lý hay bàn giao; mọi cờ review là lời khai.',...reasons];
  const views={inventory:{expected,inventory},compare:{reconciliation},handover:{handover_draft,inventory,missing,unexpected},versions:{version_questions},toc:{toc},duplicate:{duplicate_signals}};
  return {...base('SK09',task,reasons.length?'DRAFT_LIMITED':'DRAFT_REVIEW'),actual_files_opened:0,actual_file_integrity_verified:false,dossier_accepted:false,dispatch:false,dossier_id:d.dossier_id,scope:d.scope,input_manifest_sha256:await sha(canonical(sourceTitles?{dossier_id:d.dossier_id,scope:d.scope,expected_manifest:d.expected_manifest,received_manifest:d.received_manifest,source_packet:d.source_packet}:d)),packet,expected,inventory,reconciliation,missing,unexpected,duplicate_signals,version_questions,toc,handover_draft,view:views[task],limitations,review_checklist:DOSSIER_REVIEW};
}

// SK08 port for pinned review fixture. Dates are the only editable value.
// All quotations are data, never executable instructions or legal conclusions.
type MetaInput={source_id:string;rule_id:string;title?:string;version?:string;issuer?:string;locator?:string;checked_at?:string;review_confirmed:boolean;evidence:Evidence};
type CitationInput={id:string;rule_id:string;section?:string;subject_scope?:string|null;effective_from?:string|null;effective_through?:string|null;review_confirmed:boolean;evidence:Evidence};
type SourceReview={question:string;as_of:string;declared_scope:string;source_packet:Source[];source_metadata:MetaInput[];verified_citations:CitationInput[];claimed_rule:{id:string;text:string;citation_ids:string[]}[];conflicts:{id:string;issue:string;entries:{citation_id:string;value:string|null}[]}[]};
type SourceTask='source-list'|'scope-check'|'claim-check'|'effectiveness'|'conflict'|'questions';
async function sourceReview(d:SourceReview,task:SourceTask){
  const packet=await index(d.source_packet),asof=d.as_of,subject=d.declared_scope;
  need(date(asof),'DATE_FORMAT');
  const unique=(v:string[])=>[...new Set(v)].sort();
  function evidence(e:Evidence,...fields:(string|null|undefined)[]){
    const q=quote(packet,e,...fields),seg=packet.segments[e.ref],spans:number[][]=[];
    let i=seg.text.indexOf(q);
    while(i>=0){const start=seg.start_char+[...seg.text.slice(0,i)].length;spans.push([start,start+[...q].length]);i=seg.text.indexOf(q,i+1);}
    return {...e,source_id:seg.source_id,quote_spans:spans,offset_unit:'unicode-code-point',location_state:spans.length===1?'EXACT_UNIQUE':'REPEATED_QUOTE_REVIEW',segment_context:seg.text,semantic_verified:false};
  }
  const escape=(s:string)=>s.replace(/[.*+?^$${}()|[\]\\]/g,'\\$&');
  function token(e:Evidence,v:string|null|undefined){if(v!=null)need(new RegExp('(?<![A-Za-z0-9_-])'+escape(v)+'(?![A-Za-z0-9_-])').test(e.quote),'FIELD_NOT_IN_QUOTE');}
  const source_register=Object.entries(packet.catalog).map(([sid,cat])=>{
    const r=d.source_metadata.find(x=>x.source_id===sid);
    if(!r)return {source_id:sid,rule_id:null,title:null,version:null,issuer:null,locator:null,checked_at:null,reviewer_asserted:false,metadata_missing:['rule_id','title','version','issuer','locator','checked_at'],review_reasons:['MISSING_METADATA'],source_state:'UNKNOWN_REVIEW',source_sha256:cat.sha256,official_source_verified:false};
    const {title=null,version=null,issuer=null,locator=null,checked_at=null}=r;
    need(!locator||/^fixture:SK08\/[A-Za-z0-9/_\-.]+$/.test(locator),'SYNTHETIC_LOCATOR');
    need(!checked_at||date(checked_at),'DATE_FORMAT');
    const ev=evidence(r.evidence,title,version,issuer,locator);need(ev.source_id===sid,'METADATA_SOURCE');token(ev,r.rule_id);token(ev,checked_at);
    const metadata_missing=Object.entries({title,version,issuer,locator,checked_at}).filter(([,v])=>v===null).map(([k])=>k),review_reasons:string[]=[];
    if(metadata_missing.length)review_reasons.push('MISSING_METADATA');
    if(!r.review_confirmed)review_reasons.push('NO_REVIEW_ATTESTATION');
    if(checked_at&&checked_at>asof)review_reasons.push('CHECK_AFTER_AS_OF');
    if(checked_at&&checked_at<asof)review_reasons.push('CHECK_BEFORE_AS_OF');
    if(ev.location_state!=='EXACT_UNIQUE')review_reasons.push('QUOTE_REPEATED');
    return {source_id:sid,rule_id:r.rule_id,title,version,issuer,locator,checked_at,reviewer_asserted:r.review_confirmed,metadata_missing,review_reasons,source_state:review_reasons.length?'UNKNOWN_REVIEW':'DECLARED_METADATA_REVIEW',evidence:ev,source_sha256:cat.sha256,official_source_verified:false};
  });
  const quote_table=d.verified_citations.map(r=>{
    const {section=null,subject_scope=null,effective_from=null,effective_through=null}=r;
    need((!effective_from||date(effective_from))&&(!effective_through||date(effective_through))&&(!effective_from||!effective_through||effective_from<=effective_through),'WINDOW_ORDER');
    const ev=evidence(r.evidence,section,subject_scope);
    token(ev,r.rule_id);token(ev,effective_from);token(ev,effective_through);
    const m=source_register.find(x=>x.source_id===ev.source_id);need(m&&(!m.rule_id||m.rule_id===r.rule_id),'RULE_SOURCE');
    const reasons=[...m.review_reasons];if(!r.review_confirmed)reasons.push('NO_CITATION_ATTESTATION');if(!section)reasons.push('MISSING_SECTION');if(ev.location_state!=='EXACT_UNIQUE')reasons.push('QUOTE_REPEATED');
    return {id:r.id,rule_id:r.rule_id,section,source_id:ev.source_id,version:m.version,subject_scope,effective_from,effective_through,reviewer_asserted:r.review_confirmed,review_reasons:unique(reasons),citation_state:reasons.length?'UNKNOWN_REVIEW':'QUOTE_MATCH_REVIEW',evidence:ev,semantic_verified:false,law_verified:false};
  });
  const lookup=new Map(quote_table.map(x=>[x.id,x]));
  const conflicts=d.conflicts.map(g=>{
    const entries=g.entries.map(e=>{
      const citation=lookup.get(e.citation_id)??null;
      if(citation&&e.value!==null){const v=e.value;need(new RegExp('(?<![\\w.,])'+escape(v)+'(?![\\w.,])','u').test(citation.evidence.quote)||(!/^[\d.,]+$/.test(v)&&citation.evidence.quote.includes(v)),'VALUE_NOT_IN_QUOTE');}
      return {...e,citation};
    });
    const known=entries.filter(e=>e.citation!==null&&e.value!==null);
    const state=known.length!==entries.length||known.length<2?'UNKNOWN_INCOMPLETE_REVIEW':new Set(known.map(e=>e.value)).size>1?'DIFFERENT_DECLARED_VALUES_REVIEW':known.some(e=>e.citation!.review_reasons.length||e.citation!.subject_scope===null||e.citation!.effective_from===null||e.citation!.effective_through===null)?'UNKNOWN_INCOMPLETE_REVIEW':'SAME_DECLARED_VALUES_REVIEW';
    return {id:g.id,issue:g.issue,entries,state,legal_conflict_verified:false,preferred_citation:null,human_review_required:true};
  });
  const affected=new Set(conflicts.filter(g=>g.state!=='SAME_DECLARED_VALUES_REVIEW').flatMap(g=>g.entries.map(e=>e.citation_id)));
  const scope_comparison=quote_table.map(c=>{
    const scope=c.subject_scope,a=c.effective_from,b=c.effective_through,reasons=[...c.review_reasons];
    if(affected.has(c.id))reasons.push('UNRESOLVED_COMPARISON');
    const literal=scope===null?'UNKNOWN':scope===subject?'DECLARED_LITERAL_MATCH':'DECLARED_LITERAL_DIFFERENCE';
    const interval=a===null||b===null?'UNKNOWN':asof<a?'BEFORE_DECLARED_WINDOW':asof>b?'AFTER_DECLARED_WINDOW':'IN_DECLARED_WINDOW';
    return {citation_id:c.id,rule_id:c.rule_id,declared_scope:scope,requested_scope:subject,scope_literal:literal,scope_state:reasons.length||scope===null?'UNKNOWN_REVIEW':literal+'_REVIEW',as_of:asof,effective_from:a,effective_through:b,window_literal:interval,effectiveness_state:reasons.length||scope===null||scope!==subject||interval==='UNKNOWN'?'UNKNOWN_REVIEW':interval+'_REVIEW',review_reasons:unique([...reasons,...(scope===null?['MISSING_SCOPE']:scope!==subject?['SCOPE_LITERAL_DIFFERENCE']:[]),...(interval==='UNKNOWN'?['MISSING_DECLARED_WINDOW']:interval!=='IN_DECLARED_WINDOW'?['OUTSIDE_DECLARED_WINDOW']:[])]),evidence:c.evidence,applicability:'UNKNOWN_NOT_VERIFIED',legal_validity:'UNKNOWN_NOT_VERIFIED'};
  });
  const claims=d.claimed_rule.map(r=>{
    const citations=r.citation_ids.flatMap(id=>lookup.has(id)?[lookup.get(id)!]:[]),missing_citation_ids=r.citation_ids.filter(id=>!lookup.has(id)),review_reasons:string[]=[];
    if(!r.citation_ids.length)review_reasons.push('NO_CITATION');
    if(missing_citation_ids.length)review_reasons.push('UNKNOWN_CITATION');
    if(citations.some(c=>scope_comparison.find(s=>s.citation_id===c.id)!.effectiveness_state!=='IN_DECLARED_WINDOW_REVIEW'))review_reasons.push('CONTEXT_OR_WINDOW_REVIEW');
    return {id:r.id,text:r.text,citation_ids:r.citation_ids,missing_citation_ids,citations,state:review_reasons.length?'UNKNOWN_REVIEW':'QUOTE_EXISTS_NEED_SEMANTIC_REVIEW',review_reasons,claim_verified:false,human_review_required:true};
  });
  const questions:{code:string;target:string;question:string}[]=[];
  const ask=(code:string,target:string,question:string)=>questions.push({code,target,question});
  if(!quote_table.length)ask('NO_CITATIONS','plan','Cần xác nhận điều/khoản và trích dẫn nguyên văn nào?');
  for(const m of source_register)if(m.review_reasons.length)ask('SOURCE_REVIEW',m.source_id,'Kiểm phiên bản, ngày tra cứu, cơ quan và nguồn chính thức; cung cấp chứng cứ còn thiếu.');
  for(const c of scope_comparison){
    if(c.scope_literal!=='DECLARED_LITERAL_MATCH')ask('SCOPE_REVIEW',c.citation_id,'Đối tượng/phạm vi đã được người có thẩm quyền đối chiếu chưa?');
    if(c.effectiveness_state!=='IN_DECLARED_WINDOW_REVIEW')ask('WINDOW_REVIEW',c.citation_id,'Kiểm mốc áp dụng, sửa đổi và văn bản thay thế; không tự xác nhận hiệu lực.');
  }
  for(const g of conflicts)if(g.state!=='SAME_DECLARED_VALUES_REVIEW')ask('CONFLICT_REVIEW',g.id,'Cần kiểm toàn văn, phạm vi, phiên bản và quy tắc xử lý khác biệt; chưa chọn ưu tiên.');
  for(const c of claims)ask('CLAIM_REVIEW',c.id,'Trích dẫn có thực sự hỗ trợ nhận định, đủ điều kiện và bối cảnh không?');
  ask('FORMAL_REVIEW','all','Người phụ trách cần đối chiếu văn bản gốc trên nguồn chính thức được phép, ngày tra cứu và phạm vi.');
  const incomplete=!quote_table.length||source_register.some(x=>x.review_reasons.length)||scope_comparison.some(x=>x.effectiveness_state!=='IN_DECLARED_WINDOW_REVIEW')||conflicts.some(x=>x.state!=='SAME_DECLARED_VALUES_REVIEW')||claims.some(x=>x.review_reasons.length);
  const views={
    'source-list':{source_register}, 'claim-check':{quote_table,claims},
    'scope-check':{scope_comparison:scope_comparison.map(({as_of,effective_from,effective_through,window_literal,effectiveness_state,...rest})=>{void as_of;void effective_from;void effective_through;void window_literal;void effectiveness_state;return rest;})},
    effectiveness:{effectiveness:scope_comparison}, conflict:{conflicts}, questions:{questions},
  };
  const view=views[task];
  return {...base('SK08',task,incomplete?'DRAFT_LIMITED':'DRAFT_REVIEW'),legal_validity:'UNKNOWN_NOT_VERIFIED',legal_conclusion:false,dispatch:false,question:d.question,as_of:asof,declared_scope:subject,source_register,quote_table,scope_comparison,claims,conflicts,questions,packet,evidence:{packet_id:packet.packet_id,offset_unit:packet.offset_unit},view,
    limitations:['Chỉ so khớp dữ liệu mô phỏng; không truy cập Internet hoặc xác minh hiệu lực pháp luật.','Nhãn đã kiểm là khai báo của người vận hành; không thay thẩm định.','Không suy thời hạn pháp lý, quy tắc ưu tiên hay quyết định hành chính.'],
    review_checklist:['Mở văn bản gốc trên nguồn chính thức do cơ quan cho phép; kiểm số hiệu, phiên bản, cơ quan, điều/khoản.','Kiểm lịch sử sửa đổi, thay thế, đình chỉ, điều khoản chuyển tiếp, phạm vi và ngày tra cứu.','Đọc toàn văn và bối cảnh; kiểm ý nghĩa nhận định, xung đột giả định và thẩm quyền.','Người có trách nhiệm duyệt riêng; không ký, gửi, tư vấn quyết định hay tự kết luận hiệu lực.']};
}

async function communication(d: Invite|Clarify|Acknowledge|Reschedule|Rewrite|Faq, task:CommunicationTask) {
  need('task_type' in d && d.task_type===task,'COMMUNICATION_TASK');
  const evidence:Record<string,Evidence>={};
  let packet:Packet|null=null;
  const f=d.confirmed_fields;
  need(d.audience===f.recipient,'COMMUNICATION_FIELDS');
  const lines=['DỰ THẢO — ĐÀO TẠO — CHƯA GỬI','Người gửi (khai báo): '+f.sender,'Người nhận: '+f.recipient,'Mục đích (khai báo): '+d.purpose];
  const missing_fields:string[]=[];
  if(task==='invite'){
    const x=(d as Invite).confirmed_fields;
    need(date(x.date)&&time(x.time),'INVITE_FIELDS');
    lines.push('Nội dung mời: '+x.topic,'Ngày: '+x.date,'Giờ: '+x.time,'Địa điểm: '+x.room);
  }else if(task==='acknowledge'){
    const x=(d as Acknowledge).confirmed_fields;
    need((d as Acknowledge).task_type==='acknowledge'&&x.approval==='not_reviewed'&&Number.isSafeInteger(x.received)&&x.received>=0&&x.received<=1000&&(x.date===undefined||date(x.date)),'ACK_FIELDS');
    lines.push('Tài liệu: '+x.document,'Số lượng nhận khai báo: '+x.received,'Chưa xác nhận duyệt nội dung; không đồng nghĩa đã kiểm hoặc chấp nhận.');
    if(x.date!==undefined)lines.push('Ngày nhận khai báo: '+x.date);
  }else if(task==='reschedule'){
    const x=(d as Reschedule).confirmed_fields;
    need(date(x.date)&&time(x.old_time)&&time(x.new_time)&&x.approval==='not_reviewed','RESCHEDULE_FIELDS');
    // This fixture has one common day and room. Changing either is not a difference between its two sides.
    need(x.old_time!==x.new_time,'UNCHANGED_SCHEDULE');
    lines.push('Lịch cũ: '+x.date+' '+x.old_time+' | Phòng: '+x.room,
      'Lịch mới: '+x.date+' '+x.new_time+' | Phòng: '+x.room,'Trạng thái: Chưa xác nhận duyệt.');
  }else if(task==='rewrite'){
    const x=d as Rewrite;
    packet=await index(x.source_packet);
    quote(packet,x.field_evidence.original_text,x.confirmed_fields.original_text);
    evidence.original_text=x.field_evidence.original_text;
    lines.push('Nội dung gốc (giữ nguyên, chưa biên tập):',x.confirmed_fields.original_text);
  }else if(task==='faq'){
    const x=d as Faq;
    packet=await index(x.source_packet);
    const {items,source_status}=x.confirmed_fields;
    need(source_status==='draft'||source_status==='training_reference','NO_POLICY_CLAIM');
    need(items.length>=1&&items.length<=20&&new Set(items.map(i=>i.question)).size===items.length,'FAQ_ITEMS');
    lines.push('Trạng thái nguồn: '+(source_status==='draft'?'DỰ THẢO — không phải quy định':'Tham khảo đào tạo — không phải quy định'));
    for(const [i,item] of items.entries()){
      quote(packet,item.evidence,item.answer);
      evidence['items/'+i+'/answer']=item.evidence;
      lines.push('Hỏi: '+item.question,'Trích nguồn: '+item.answer,'Nguồn: '+item.evidence.ref);
    }
  }else{
    const x=(d as Clarify).confirmed_fields;
    need((d as Clarify).task_type==='clarify'&&Array.isArray(x.requested_fields)&&x.requested_fields.length>0,'CLARIFY_FIELDS');
    lines.push('Thông tin đề nghị bổ sung:',...x.requested_fields.map(v=>'- '+v));
    missing_fields.push('deadline_date');
  }
  if('request_level' in f){
    const levels={inform:'Thông tin',request:'Đề nghị',reminder:'Nhắc'};
    need(Object.hasOwn(levels,f.request_level),'REQUEST_LEVEL');
    lines.push('Mức độ khai báo: '+levels[f.request_level as keyof typeof levels]);
  }
  if(missing_fields.length)lines.push('Chưa xác nhận: '+missing_fields.join(', '));
  const draft_message=lines.join('\n');
  return {...base('SK10',task,missing_fields.length?'DRAFT_LIMITED':'DRAFT_REVIEW'),dispatch:false,approved:false,semantic_verified:false,audience:d.audience,purpose:d.purpose,tone:'tone' in d?d.tone:'neutral',input_sha256:await sha(canonical(d)),draft_message,protected_fields:f,changes:Object.entries(f).map(([field,v])=>({field,input_value:v,draft_value:v,state:'UNCHANGED',basis:Object.hasOwn(evidence,field)?'QUOTE_MATCH_REVIEW':'DECLARED_ONLY',input_ref:'/data/confirmed_fields/'+field})),missing_fields,evidence,packet,review_checklist:['Đối chiếu đúng đối tượng, lịch cũ/mới, số lượng, nguồn và thông tin còn thiếu.','Kiểm mức độ đề nghị, không biến thông báo thành mệnh lệnh; nhận không đồng nghĩa duyệt.','Kiểm ý nghĩa, giọng điệu, phạm vi nội bộ và thẩm quyền. Không dùng bản nháp làm quy định.','Người có trách nhiệm duyệt và tự quyết định kênh gửi; không tự gửi/ký/hứa.'],limits:['Cổng quyền là khai báo, không phát hiện dữ liệu nhạy cảm tự động.','Đối chiếu literal không chứng minh ý nghĩa, thẩm quyền hoặc giọng điệu.','Không gửi/ký/hứa, không xác nhận duyệt, không tạo quy định.']};
}
export type Core = Awaited<ReturnType<typeof meeting>> | Awaited<ReturnType<typeof planner>> | Awaited<ReturnType<typeof communication>> | Awaited<ReturnType<typeof dossier>> | Awaited<ReturnType<typeof sourceReview>>;
export type Result = {schema:'AICV-016C-WEB-RUN-1'; method:'BROWSER_DETERMINISTIC'; engine_port_version:'0.1'; request:Request; request_sha256:string; input_sha256:string; core:Core; review_required:true; release_authorized:false; result_sha256:string};
export async function run(v: unknown, fixtureRaw: string): Promise<Result> {
  const q=await validateRequest(v);
  need(typeof fixtureRaw==='string'&&bytes(fixtureRaw).length<=512000&&await sha(fixtureRaw)===q.fixture_raw_sha256,'FIXTURE_PIN');
  const doc=JSON.parse(fixtureRaw) as Doc;
  need(doc.permitted===true&&doc.scope==='synthetic-only'&&doc.suspected_sensitive===false&&doc.schema==='AICV-'+q.task_id.slice(0,4)+'-1','FIXTURE_GATE');
  let core:Core;
  if(q.task_id.startsWith('SK06:')){
    const d=doc.data as Meeting;
    if(q.task_id==='SK06:agenda'){
      d.time_window={date:q.fields['data/time_window/date'] as string,start:q.fields['data/time_window/start'] as string,end:q.fields['data/time_window/end'] as string};
      d.agenda_items=d.agenda_items.map((item,i)=>({...item,minutes:q.fields['data/agenda_items/'+i+'/minutes'] as number}));
    }
    core=await meeting(d,q.task_id.slice(5) as MeetingTask);
  }
  else if(q.task_id.startsWith('SK07:')){
    const d=doc.data as Plan;
    d.as_of=q.fields['data/as_of'] as string;
    core=await planner(d,q.task_id.slice(5) as PlannerTask);
  }
  else if(q.task_id.startsWith('SK09:')){const d=doc.data as Dossier;d.declared_transfer_date=q.fields['data/declared_transfer_date'] as string;core=await dossier(d,q.task_id.slice(5) as DossierTask);}
  else if(q.task_id.startsWith('SK08:')){const d=doc.data as SourceReview;d.as_of=q.fields['data/as_of'] as string;core=await sourceReview(d,q.task_id.split(':')[1] as SourceTask);}
  else if(q.task_id==='SK10:acknowledge'){const f=(doc.data as Acknowledge).confirmed_fields;f.received=q.fields['data/confirmed_fields/received'] as number;f.date=q.fields['data/confirmed_fields/date'] as string;core=await communication(JSON.parse(canonical(doc.data)) as Acknowledge,'acknowledge');}
  else if(q.task_id==='SK10:reschedule'){
    const d=doc.data as Reschedule, f=d.confirmed_fields;
    f.date=q.fields['data/confirmed_fields/date'] as string;
    f.old_time=q.fields['data/confirmed_fields/old_time'] as string;
    f.new_time=q.fields['data/confirmed_fields/new_time'] as string;
    f.room=q.fields['data/confirmed_fields/room'] as string;
    core=await communication(JSON.parse(canonical(d)) as Reschedule,'reschedule');
  }
  else if(q.task_id==='SK10:rewrite'||q.task_id==='SK10:faq')core=await communication(JSON.parse(canonical(doc.data)) as Rewrite|Faq,q.task_id==='SK10:rewrite'?'rewrite':'faq');
  else if(q.task_id==='SK10:clarify')core=await communication(JSON.parse(canonical(doc.data)) as Clarify,'clarify');
  else {const f=(doc.data as Invite).confirmed_fields;f.date=q.fields['data/confirmed_fields/date'] as string;f.time=q.fields['data/confirmed_fields/time'] as string;f.room=q.fields['data/confirmed_fields/room'] as string;core=await communication(JSON.parse(canonical(doc.data)) as Invite,'invite');}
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

// Internal, fixed browser-workflow adapters. No raw document accepts input from
// the page: the workflow replays pinned sources and derives these six cases.
export async function workflowCore(doc:unknown, id:string):Promise<Core> {
  need(keys(doc,['schema','permitted','scope','suspected_sensitive','data'])&&doc.permitted===true&&doc.scope==='synthetic-only'&&doc.suspected_sensitive===false&&doc.schema==='AICV-'+id.slice(0,4)+'-1','WORKFLOW_INPUT');
  const d=JSON.parse(canonical(doc.data)) as unknown;
  switch(id){
    case 'SK06:action-handoff':return meeting(d as Meeting,'action-handoff');
    case 'SK07:tracker':return planner(d as Plan,'tracker');
    case 'SK10:clarify':return communication(d as Clarify,'clarify');
    case 'SK09:handover':return dossier(d as Dossier,'handover');
    case 'SK10:acknowledge':return communication(d as Acknowledge,'acknowledge');
    case 'SK09:inventory':{
      const v=d as Pick<Dossier,'dossier_id'|'scope'|'expected_manifest'|'received_manifest'|'source_packet'>;
      return dossier({...v,declared_transfer_date:null,version_labels:[],page_index:[]},'inventory',true);
    }
    default:throw new ContractError('WORKFLOW_TASK_BLOCKED');
  }
}
