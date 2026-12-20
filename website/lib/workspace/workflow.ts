import {canonical, ContractError, makeRequest, run, sha, workflowCore} from './engine.ts';
import type {Core, Fields} from './engine.ts';
import {tasks, registrySha} from './registry.ts';
import type {TaskId} from './registry.ts';
import fixtures from './fixtures.json' with {type:'json'};
import pins from './workflow-pins.json' with {type:'json'};

export const recipes={
  meeting:{title:'Giao ban → theo dõi việc',steps:['SK06:minutes','SK06:action-handoff','SK07:tracker','SK10:clarify']},
  dossier:{title:'Nhận hồ sơ → đối chiếu → xác nhận',steps:['SK09:compare','SK09:handover','SK10:acknowledge']},
  'source-dossier':{title:'Danh mục nguồn → hồ sơ tham khảo',steps:['SK08:source-list','SK09:inventory']},
} as const satisfies Record<string,{title:string,steps:readonly TaskId[]}>;
export type RecipeId=keyof typeof recipes;
export const blockedEdges=[
  ['SK02:report','SK01:letter','BLOCKED_LEGACY'],
  ['SK01:letter','SK05:inspect','BLOCKED_FIXTURE_ONLY'],
  ['SK08:claim-check','SK03:summary','BLOCKED_SK03_DEBT'],
  ['SK03:summary','SK10:clarify','BLOCKED_SK03_DEBT'],
] as const;
const edges=[
  ['SK06:minutes','SK06:action-handoff','SAME_MEETING'],
  ['SK06:action-handoff','SK07:tracker','PINNED_SK06_SK07'],
  ['SK07:tracker','SK10:clarify','MISSING_FIELDS_ONLY'],
  ['SK09:compare','SK09:handover','SAME_DOSSIER'],
  ['SK09:handover','SK10:acknowledge','DECLARED_RECEIPT_COUNT'],
  ['SK08:source-list','SK09:inventory','REFERENCE_EXPECTED_ONLY'],
] as const;
export const checkLabels={
 source:'Mã nguồn và trích dẫn khớp với bước trước.',
 facts:'Dữ kiện và các mục giữ lại đã được đối chiếu.',
 scope:'Đúng phạm vi mẫu và đối tượng giả lập.',
 draft:'Chỉ chuyển bản nháp, không duyệt hoặc gửi.',
} as const;
export type Checks=Record<keyof typeof checkLabels,boolean>;
type Obj=Record<string,unknown>;
type Doc={
  schema:string; permitted:true; scope:'synthetic-only'; suspected_sensitive:false;
  data:unknown;
};
type Quote={ref:string;source_sha256:string;quote:string};
type Src={id:string;sha256:string;text:string};
type Mapping={field:string;value:unknown;basis:string;ref?:string};
type Row={task:TaskId;state:string;input_sha256:string;result_sha256:string;core:Core};
export type Proposal={from:TaskId;to:TaskId;rule:string;source_result_sha256:string;target_input_sha256:string;fields:Mapping[];held:string[];binding:string};
type Review={binding:string;checks:Checks};
export type Capsule={schema:'AICV-016E-CAPSULE-1';recipe:RecipeId;id:string;registry_sha256:string;reviews:Review[];digest:string};
export type Job={capsule:Capsule;state:'WAIT_REVIEW'|'DRAFT_COMPLETE';steps:Row[];next:Proposal|null;transfers:Proposal[];release_authorized:false;review_required:true};
function need(x:unknown,code:string):asserts x{if(!x)throw new ContractError(code);}
const isObj=(x:unknown):x is Obj=>!!x&&typeof x==='object'&&Object.getPrototypeOf(x)===Object.prototype;
const keys=(x:unknown,k:string[]):x is Obj=>isObj(x)&&Object.keys(x).length===k.length&&k.every(p=>Object.hasOwn(x,p));
const isId=(x:unknown):x is RecipeId=>typeof x==='string'&&Object.hasOwn(recipes,x);
const evidence=(x:Quote)=>({ref:x.ref,source_sha256:x.source_sha256,quote:x.quote});
const gate=(permission:unknown)=>need(permission===true,'WORKFLOW_PERMISSION');
const digest=(v:unknown)=>sha(canonical(v));
const distinct=(l:string[])=>[...new Set(l)].sort();
const data=(d:Doc)=>d.data as {source_packet:Src[]};
const checkPayload=(x:unknown):x is Checks=>keys(x,Object.keys(checkLabels))&&Object.values(x).every(v=>v===true);

export function edgePolicy(from:string,to:string){
  need(![from,to].some(x=>/^SK04/i.test(x)),'BLOCKED_RECOVERY');
  const edge=[...edges,...blockedEdges].find(([a,b])=>a===from&&b===to);
  need(edge,'UNKNOWN_EDGE');
  need(!edge[2].startsWith('BLOCKED'),'EDGE_'+edge[2]);
  return edge[2];
}
async function fixed(id:TaskId):Promise<Doc>{
  const raw=fixtures[id];need(await sha(raw)===tasks[id].fixture,'WORKFLOW_PIN');
  return JSON.parse(raw) as Doc;
}
async function summarize(id:TaskId,core:Core,doc:Doc):Promise<Row>{
  need(core.draft_only&&core.human_review_required&&['DRAFT_REVIEW','DRAFT_LIMITED'].includes(core.state),'WORKFLOW_NOT_DRAFT');
  const row={task:id,state:core.state,input_sha256:await digest(doc),core};
  return {...row,result_sha256:await digest(row)};
}
async function begin(recipe:RecipeId,jobId:string){
  const id=recipes[recipe].steps[0];
  const doc=await fixed(id);
  const fields=Object.fromEntries(tasks[id].fields.map(x=>[x.path,x.default])) as Fields;
  // The first step is always the exact D7 sample, with its allowlisted defaults.
  const request={...await makeRequest(id,fields,true),run_id:(await sha(jobId+':0')).slice(0,32)};
  const result=await run(request,fixtures[id]);
  need(result.input_sha256===await digest(doc),'WORKFLOW_DEFAULT_NOT_PINNED');
  return {doc,row:await summarize(id,result.core,doc)};
}
async function derive(from:Row,doc:Doc,to:TaskId,jobId:string){
  const rule=edgePolicy(from.task,to),c=from.core;
  let target:Doc,fields:Mapping[]=[],held:string[]=[];
  if(rule==='SAME_MEETING'){
    need('meeting_id'in c&&'action_inputs'in c.view,'WORKFLOW_MEETING');
    target=doc;held=c.view.action_inputs.filter(x=>!x.operator_handoff_approved).map(x=>x.id);
    fields=[{field:'Mẫu họp',value:c.meeting_id,basis:'Giữ nguyên nguồn, giờ và nội dung khai báo.'}];
  }else if(rule==='PINNED_SK06_SK07'){
    need('meeting_id'in c&&'review_ready'in c.view&&c.view.review_ready.length===1&&'held'in c.view,'WORKFLOW_ELIGIBLE');
    const a=c.view.review_ready[0];
    need(a.id==='M04'&&a.owner==='Tổ A'&&a.due_text==='16:00 ngày 20/12/2026','WORKFLOW_LITERAL');
    need(await sha(pins.planner_base_raw)===pins.planner_base_sha256,'WORKFLOW_BASE_PIN');
    target=JSON.parse(pins.planner_base_raw) as Doc;
    const d=target.data as {source_packet:Src[];confirmed_tasks:{id:string}[]},sid=c.packet.segments[a.ref]?.source_id;
    const src=data(doc).source_packet.find(x=>x.id===sid);
    need(src&&!d.source_packet.some(x=>x.id===src.id)&&!d.confirmed_tasks.some(x=>x.id==='NV-H'),'WORKFLOW_DUPLICATE');
    d.source_packet.push(src);
    const row={id:'NV-H',origin:'SK06',origin_id:c.meeting_id+'-'+a.id,confirmed:true,title:a.quote,owner:a.owner,due_date:'2026-12-20',due_time:'16:00',due_text:a.due_text,condition_text:a.condition_text,status:'unknown',evidence:evidence(a)};
    d.confirmed_tasks.push(row);
    need(canonical(target)===canonical(await fixed('SK07:tracker')),'WORKFLOW_ADAPTER_PARITY');
    held=c.view.held.map(x=>x.id);
    fields=[{field:'Việc đưa vào theo dõi',value:row.id+' · '+a.quote,basis:'Chỉ M04 đủ dữ kiện khai báo để đưa vào nháp.',ref:a.ref},
      {field:'Hạn ghi trong nguồn',value:a.due_text,basis:'Giữ nguyên chữ; quy đổi rõ ngày 2026-12-20, giờ 16:00.',ref:a.ref}];
  }else if(rule==='MISSING_FIELDS_ONLY'){
    need('plan'in c,'WORKFLOW_PLAN');
    const missing=c.plan.flatMap(x=>[...(!x.owner?['Chủ trì của '+x.id]:[]),...(!x.due_date?['Hạn của '+x.id]:[])]);
    need(missing.length>0&&missing.length<=20&&distinct(missing).length===missing.length&&c.plan.every(x=>x.origin!=='SK03'),'WORKFLOW_MISSING');
    target=await fixed(to);
    const f=(target.data as {confirmed_fields:{requested_fields:string[];sender:string;recipient:string}}).confirmed_fields;f.requested_fields=missing;
    held=c.held.map(x=>x.id);
    fields=[{field:'Chỉ hỏi phần còn thiếu',value:missing,basis:'Thiếu chủ trì hoặc hạn ở danh sách theo dõi; không tự điền.'},{field:'Vai trò giả lập',value:f.sender+' → '+f.recipient,basis:'Mẫu SK10, không phải người nhận thật.'}];
  }else if(rule==='SAME_DOSSIER'){
    need('dossier_id'in c,'WORKFLOW_DOSSIER');
    target=doc;held=c.missing.map(x=>x.id);
    fields=[{field:'Danh mục đối chiếu',value:c.dossier_id,basis:'Giữ metadata khai báo và ngày bàn giao, không mở tệp.'}];
  }else if(rule==='DECLARED_RECEIPT_COUNT'){
    need('dossier_id'in c&&c.handover_draft.real_receipt_verified===false&&c.dossier_accepted===false,'WORKFLOW_RECEIPT');
    const h=c.handover_draft,ids=h.received_declared_ids;
    need(distinct(ids).length===ids.length&&canonical(ids)===canonical(c.inventory.map(x=>x.id)),'WORKFLOW_RECEIPT_IDS');
    target=await fixed(to);
    const f=(target.data as {confirmed_fields:{sender:string;recipient:string;document:string;received:number;date?:string;approval:string}}).confirmed_fields;
    f.document='Hồ sơ '+c.dossier_id+' (lượt nhận khai báo, kể cả trùng tên)';f.received=ids.length;delete f.date;
    need(f.approval==='not_reviewed','WORKFLOW_NO_APPROVAL');
    held=[...h.unchecked_ids,...h.missing_expected_ids,...h.unexpected_receipt_ids];
    fields=[
      {field:'Số lượt nhận khai báo',value:f.received,basis:'Đếm dòng khai báo, gồm trùng tên; không xác minh đã nhận.'},
      {field:'Ngày nhận',value:null,basis:'Không lấy ngày bàn giao làm ngày nhận.'},
      {field:'Vai trò giả lập',value:f.sender+' → '+f.recipient,basis:'Mẫu SK10, chưa xác nhận duyệt.'},
    ];
  }else if(rule==='REFERENCE_EXPECTED_ONLY'){
    need('source_register'in c,'WORKFLOW_SOURCE');
    const used=new Set<string>(),rows=[];
    for(const a of c.source_register){
      if(a.source_state!=='DECLARED_METADATA_REVIEW'||!a.title){held.push(a.source_id);continue;}
      need(a.evidence?.location_state==='EXACT_UNIQUE','WORKFLOW_AMBIGUOUS_SOURCE');
      used.add(a.evidence.source_id);
      rows.push({name:a.title,sha256:null,evidence:evidence(a.evidence)});
    }
    need(rows.length>0&&new Set(rows.map(x=>x.name)).size===rows.length,'WORKFLOW_REFERENCE_NAMES');
    target={schema:'AICV-SK09-1',permitted:true,scope:'synthetic-only',suspected_sensitive:false,data:{
      dossier_id:'HS-REF-SK08',scope:'Danh mục tham khảo đào tạo, tên nguồn khai báo; không phải tệp đã nhận',
      expected_manifest:rows,received_manifest:[],source_packet:data(doc).source_packet.filter(x=>used.has(x.id)),
    }};
    fields=rows.map(x=>({field:'Tên nguồn tham khảo',value:x.name,basis:'Chỉ đưa vào danh mục dự kiến. Không chuyển hash đoạn thành hash tệp.',ref:x.evidence.ref}));
    fields.push({field:'Tệp đã nhận',value:0,basis:'Không có bằng chứng nhận tệp.'});
  }else throw new ContractError('WORKFLOW_EDGE');
  const preview={from:from.task,to,rule,source_result_sha256:from.result_sha256,target_input_sha256:await digest(target),fields,held:distinct(held)};
  return {target,proposal:{...preview,binding:await digest({jobId,registrySha,...preview,ref:tasks[to].reference,pin:tasks[to].fixture,adapter:rule==='PINNED_SK06_SK07'?pins.reference_adapter_sha256:null})}};
}
async function hydrate(session:Omit<Capsule,'digest'>):Promise<Job>{
  const path=recipes[session.recipe].steps;
  const first=await begin(session.recipe,session.id),rows=[first.row],transfers:Proposal[]=[];
  let doc=first.doc;
  for(const [i,attestation] of session.reviews.entries()){
    const p=await derive(rows[i],doc,path[i+1],session.id);
    need(attestation.binding===p.proposal.binding&&checkPayload(attestation.checks),'WORKFLOW_STALE_REVIEW');
    doc=p.target;
    rows.push(await summarize(path[i+1],await workflowCore(doc,path[i+1]),doc));
    transfers.push(p.proposal);
  }
  const state=rows.length===path.length?'DRAFT_COMPLETE':'WAIT_REVIEW';
  const next=state==='WAIT_REVIEW'?(await derive(rows[rows.length-1],doc,path[rows.length],session.id)).proposal:null;
  return {capsule:{...session,digest:await digest(session)},state,steps:rows,next,transfers,release_authorized:false,review_required:true};
}
export async function startWorkflow(recipe:unknown,permission:unknown):Promise<Job>{
  gate(permission);need(isId(recipe),'WORKFLOW_BLOCKED_RECIPE');
  const id=Array.from(crypto.getRandomValues(new Uint8Array(16)),n=>n.toString(16).padStart(2,'0')).join('');
  return hydrate({schema:'AICV-016E-CAPSULE-1',recipe,id,registry_sha256:registrySha,reviews:[]});
}
export async function restoreWorkflow(c:unknown,permission:unknown):Promise<Job>{
  gate(permission);
  need(keys(c,['schema','recipe','id','registry_sha256','reviews','digest'])&&c.schema==='AICV-016E-CAPSULE-1'&&isId(c.recipe)&&typeof c.id==='string'&&/^[a-f0-9]{32}$/.test(c.id)&&c.registry_sha256===registrySha,'WORKFLOW_CAPSULE');
  need(Array.isArray(c.reviews)&&c.reviews.length<recipes[c.recipe].steps.length&&c.reviews.every(x=>keys(x,['binding','checks'])&&typeof x.binding==='string'&&/^[a-f0-9]{64}$/.test(x.binding)&&checkPayload(x.checks)),'WORKFLOW_REVIEWS');
  const {digest:seal,...rest}=c;
  need(typeof seal==='string'&&seal===await digest(rest),'WORKFLOW_SEAL');
  return hydrate(rest as Omit<Capsule,'digest'>);
}
export async function nextWorkflow(c:unknown,binding:unknown,checks:unknown,permission:unknown):Promise<Job>{
  const old=await restoreWorkflow(c,permission);
  need(old.next&&old.next.binding===binding&&checkPayload(checks),'WORKFLOW_CHECKS');
  const {digest:unused,...session}=old.capsule;void unused;
  return hydrate({...session,reviews:[...session.reviews,{binding:old.next.binding,checks}]});
}
