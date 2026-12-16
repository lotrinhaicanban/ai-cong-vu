// Pure contract functions, shared by the standalone UI and Node QA.
const MAX_RESULT=4*1024*1024, MAX_REQUEST=32*1024;
const bytes=s=>new TextEncoder().encode(s);
const canonical=v=>{
  if(v===null||typeof v==='string'||typeof v==='boolean')return JSON.stringify(v);
  if(typeof v==='number'&&Number.isSafeInteger(v))return JSON.stringify(v);
  if(Array.isArray(v))return '['+v.map(canonical).join(',')+']';
  if(v&&typeof v==='object')return '{'+Object.keys(v).sort().map(k=>JSON.stringify(k)+':'+canonical(v[k])).join(',')+'}';
  throw Error('CANONICAL_TYPE');
};
const digest=async s=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes(s))),x=>x.toString(16).padStart(2,'0')).join('');
const ensure=(v,code)=>{if(!v)throw Error(code)};
const keys=(v,ks)=>v&&typeof v==='object'&&!Array.isArray(v)&&Object.keys(v).length===ks.length&&ks.every(k=>Object.prototype.hasOwnProperty.call(v,k));
const gate=g=>g?.permission===true&&g.scope==='synthetic-only'&&g.suspected_sensitive===false;
function route(reg,id){
  ensure(typeof id==='string'&&!id.toUpperCase().startsWith('SK04'),'BLOCKED_RECOVERY');
  const r=reg.tasks.find(x=>x.id===id);
  ensure(r?.mode==='OFFLINE_CANDIDATE'&&['SK06','SK07','SK08','SK09','SK10'].includes(r.skill),'NOT_CONNECTED');return r;
}
function valid(v,f){
  if(f.kind==='int')return Number.isSafeInteger(v)&&v>=f.min&&v<=f.max;
  if(typeof v!=='string')return false;
  if(f.kind==='enum')return f.choices.includes(v);
  if(f.kind==='time')return /^(?:[01]\d|2[0-3]):[0-5]\d$/.test(v);
  if(f.kind==='date'){
    if(!/^\d{4}-\d{2}-\d{2}$/.test(v)||v.startsWith('0000'))return false;
    const d=new Date(v+'T00:00:00Z');return !isNaN(d.getTime())&&d.toISOString().slice(0,10)===v;
  }return false;
}
async function makeRequest(reg,regHash,id,fields,g,runId){
  ensure(gate(g),'PERMISSION_OR_SCOPE');const r=route(reg,id);
  ensure(keys(fields,r.fields.map(f=>f.path))&&r.fields.every(f=>valid(fields[f.path],f)),'FIELD_TYPE');
  ensure(/^[a-f0-9]{32}$/.test(runId),'RUN_ID');
  return {schema:'AICV-015B-REQUEST-1',run_id:runId,task_id:id,skill_version:r.version,registry_sha256:regHash,
    engine_hash:r.engine_hash,fixture_hash:r.fixture_hash,permission:true,scope:'synthetic-only',suspected_sensitive:false,
    fields,fields_sha256:await digest(canonical(fields))};
}
async function verifyResult(text,pending,reg,regHash,g){
  ensure(gate(g)&&pending,'PERMISSION_OR_PENDING');ensure(bytes(text).length<=MAX_RESULT,'RESULT_LIMIT');
  const z=JSON.parse(text);ensure(canonical(z)===text,'NOT_CANONICAL');
  ensure(keys(z,['schema','request','request_sha256','input_sha256','input_json','input_diff','method','state','source_refs','review_required','release_authorized','artifacts','limits','result_sha256']),'RESULT_SCHEMA');
  const expected=await makeRequest(reg,regHash,pending.task_id,pending.fields,g,pending.run_id);
  ensure(canonical(expected)===canonical(pending)&&canonical(z.request)===canonical(pending),'REQUEST_MISMATCH');
  ensure(z.request_sha256===await digest(canonical(pending)),'REQUEST_HASH');
  ensure(z.schema==='AICV-015B-RESULT-1'&&z.method==='OFFLINE'&&['DRAFT_LIMITED','DRAFT_REVIEW'].includes(z.state)&&z.review_required===true&&z.release_authorized===false,'RESULT_STATE');
  const {result_sha256,...payload}=z;ensure(result_sha256===await digest(canonical(payload)),'RESULT_HASH');
  ensure(typeof z.input_json==='string'&&z.input_sha256===await digest(z.input_json),'INPUT_HASH');
  const input=JSON.parse(z.input_json),r=route(reg,pending.task_id);
  ensure(input.permitted===true&&input.scope==='synthetic-only'&&input.suspected_sensitive===false&&input.schema==='AICV-'+r.skill+'-1','INPUT_GATE');
  const diffs=[];
  for(const f of r.fields){
    let current=input;for(const seg of f.path.split('/'))current=current?.[seg];
    ensure(current===pending.fields[f.path],'INPUT_FIELD_VALUE');
    if(current!==f.default)diffs.push({path:f.path,original:f.default,value:current});
  }
  const ordered=a=>a.slice().sort((x,y)=>x.path<y.path?-1:x.path>y.path?1:0);
  ensure(Array.isArray(z.input_diff)&&canonical(ordered(z.input_diff))===canonical(ordered(diffs)),'INPUT_DIFF');
  ensure(Array.isArray(z.source_refs)&&z.source_refs.every(x=>keys(x,['ref','source_sha256'])&&typeof x.ref==='string'&&/^[a-f0-9]{64}$/.test(x.source_sha256)),'SOURCE_REFS');
  ensure(Array.isArray(z.limits)&&z.limits.every(x=>typeof x==='string'),'LIMITS');
  ensure(Array.isArray(z.artifacts)&&canonical(z.artifacts.map(a=>a.name).sort())===canonical(r.artifacts.slice().sort()),'ARTIFACT_NAMES');
  for(const a of z.artifacts)ensure(keys(a,['name','size','sha256','text'])&&typeof a.text==='string'&&a.size===bytes(a.text).length&&a.size<=1048576&&a.sha256===await digest(a.text),'ARTIFACT_HASH');
  const parsed=JSON.parse(z.artifacts.find(a=>a.name==='result.json').text);
  ensure(parsed.schema==='AICV-'+r.skill+'-1'&&parsed.task===r.task&&parsed.version===r.version&&parsed.state===z.state&&parsed.draft_only===true&&parsed.human_review_required===true,'ENGINE_RESULT');
  return z;
}
async function reviewRecord(result,role,checks,decision,reviewId,g){
  ensure(gate(g)&&result?.release_authorized===false&&result.review_required===true&&result.schema==='AICV-015B-RESULT-1'&&result.method==='OFFLINE'&&['DRAFT_LIMITED','DRAFT_REVIEW'].includes(result.state)&&/^SK(?:06|07|08|09|10):/.test(result.request?.task_id),'REVIEW_GATE');
  const {result_sha256,...payload}=result;ensure(result_sha256===await digest(canonical(payload)),'RESULT_HASH');
  ensure(['operator','reviewer','trainer'].includes(role)&&['NEED_REVIEW','REJECTED','REVIEW_RECORDED'].includes(decision)&&/^[a-f0-9]{32}$/.test(reviewId),'REVIEW_FIELDS');
  const required=['source','facts','scope','draft'];
  ensure(keys(checks,required)&&required.every(x=>typeof checks[x]==='boolean'),'CHECK_FIELDS');
  ensure(decision!=='REVIEW_RECORDED'||required.every(x=>checks[x]),'REVIEW_INCOMPLETE');
  const obj={schema:'AICV-015B-REVIEW-1',review_id:reviewId,run_id:result.request.run_id,result_sha256:result.result_sha256,
    task_id:result.request.task_id,skill_version:result.request.skill_version,source_refs:result.source_refs,
    reviewer_role:role,reviewed_fields:checks,decision,release_authorized:false,identity_verified:false,
    note:'Khai báo của người vận hành; không xác minh thẩm quyền, không nghiệm thu, không chuyển giao tự động.'};
  obj.review_sha256=await digest(canonical(obj));return obj;
}
if(typeof module!=='undefined')module.exports={canonical,digest,makeRequest,verifyResult,reviewRecord,route,gate,valid};
