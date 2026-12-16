'use strict';
const $=id=>document.getElementById(id);
const el=(tag,text,cls)=>{const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;return e};
const clear=e=>e.replaceChildren();
const state={skill:'SK06',task:null,fields:{},pending:null,result:null,epoch:0};
const g=()=>({permission:$('permission').checked,scope:'synthetic-only',suspected_sensitive:$('sensitive').checked});
const uid=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),x=>x.toString(16).padStart(2,'0')).join('');
const active=()=>state.task?REG.tasks.find(t=>t.id===state.task):null;
const format=x=>JSON.stringify(x,null,2);
const msg=(s,error=false)=>{$('status').textContent=s;$('status').className=error?'help error':'help';};
const canRun=()=>!!active()&&gate(g())&&!!globalThis.crypto?.subtle&&active().fields.every(f=>valid(state.fields[f.path],f));
function download(name,text,type='application/json'){
  ensure(gate(g()),'PERMISSION_OR_SCOPE');const url=URL.createObjectURL(new Blob([text],{type:type+';charset=utf-8'}));
  const a=el('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),3000);
}
function step(n){for(let i=1;i<=3;i++)$('step'+i).classList.toggle('current',i===n)}
function wipeResult(){
  state.result=null;$('result').hidden=true;
  for(const id of ['draft','prompt','hash','diff','refs','input','result-state'])$(id).textContent='';
  clear($('downloads'));for(const k of ['source','facts','scope','draft'])$('rev-'+k).checked=false;
  $('role').value='operator';$('review-record').disabled=true;
}
function invalidate(){state.epoch++;state.pending=null;$('bridge').hidden=true;$('file').value='';wipeResult();step(1)}
function flags(){
  $('request').disabled=!canRun();$('reset').disabled=!active()||!gate(g());$('fields').hidden=!gate(g());
  for(const input of $('fields').querySelectorAll('input,select'))input.disabled=!gate(g());
  $('review-record').disabled=!state.result||!gate(g())||!['source','facts','scope','draft'].every(k=>$('rev-'+k).checked);
}
function permissionChanged(){
  invalidate();if($('sensitive').checked){$('permission').checked=false;state.fields={};const r=active();if(r)for(const f of r.fields)state.fields[f.path]=f.default;renderFields();msg('Dừng xử lý. Không nhập hoặc xuất dữ liệu nghi nhạy cảm.',true)}else msg('');
  flags();
}
function chooseSkill(id){
  state.skill=id;state.task=null;state.fields={};$('search').value='';$('permission').checked=false;$('sensitive').checked=false;invalidate();$('work').hidden=true;renderNav();renderTasks();$('skills').querySelector('[aria-pressed=true]')?.focus();
}
function selectTask(t){
  if(t.mode!=='OFFLINE_CANDIDATE')return;
  state.task=t.id;state.fields=Object.fromEntries(t.fields.map(f=>[f.path,f.default]));$('permission').checked=false;$('sensitive').checked=false;invalidate();
  $('work').hidden=false;$('task-title').textContent=t.title+' · '+t.skill;$('task-limit').textContent=t.limit;msg('');
  renderTasks();renderFields();flags();$('task-title').focus();
}
function renderNav(){
  clear($('skills'));for(const s of REG.skills){
    const b=el('button',undefined,'navbtn'+(s.id===state.skill?' active':'')+(s.id==='SK04'?' lock':''));
    b.setAttribute('aria-pressed',String(s.id===state.skill));b.append(el('span',s.id,'id'),el('span',s.title+(s.id==='SK04'?' · Khóa':'')));b.addEventListener('click',()=>chooseSkill(s.id));$('skills').append(b);
  }
}
function fold(s){return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d')}
function renderTasks(){
  const skill=REG.skills.find(x=>x.id===state.skill);$('skill-title').textContent=skill.id+' · '+skill.title;$('skill-limit').textContent=skill.limit;
  clear($('tasks'));
  if(skill.id==='SK04'){$('tasks').append(el('div','Phân phối khóa. Không có tác vụ, prompt, import hoặc export.','notice'));return}
  const q=fold($('search').value);
  for(const t of REG.tasks.filter(t=>t.skill===skill.id&&fold(t.title+' '+t.id).includes(q))){
    const b=el('button',t.title,'task'+(state.task===t.id?' selected':''));
    b.append(el('small',t.mode==='OFFLINE_CANDIDATE'?'Engine local · v'+t.version:'Chưa nối engine'));
    b.disabled=t.mode!=='OFFLINE_CANDIDATE';b.setAttribute('aria-pressed',String(state.task===t.id));b.addEventListener('click',()=>selectTask(t));$('tasks').append(b);
  }
  if(!$('tasks').children.length)$('tasks').append(el('p','Không có tác vụ phù hợp.','help'));
}
function renderFields(){
  clear($('fields'));const t=active();if(!t)return;
  t.fields.forEach((f,i)=>{
    const box=el('div',undefined,'field'),l=el('label',f.label),input=el(f.kind==='enum'?'select':'input');input.id='field-'+i;l.htmlFor=input.id;
    if(f.kind==='enum')for(const v of f.choices){const o=el('option',v);o.value=v;input.append(o)}else{input.type=f.kind==='int'?'number':f.kind;if(f.kind==='int'){input.min=f.min;input.max=f.max;input.step=1}}
    input.value=state.fields[f.path];input.disabled=!gate(g());input.addEventListener('input',()=>{invalidate();state.fields[f.path]=f.kind==='int'?(input.value===''?null:Number(input.value)):input.value;msg('');flags()});box.append(l,input);$('fields').append(box);
  });
  $('field-note').textContent=t.fields.length?'Chỉ các trường giả lập trên được chỉnh. Nguồn, trích dẫn, người nhận và quyền đã ghim không thể sửa.':'Tác vụ dùng nguyên mẫu ghim. Không nhận nguồn hoặc văn bản tùy ý.';
}
function requestFile(){download('aicv-request-'+state.pending.run_id+'.json',canonical(state.pending))}
$('permission').addEventListener('change',permissionChanged);$('sensitive').addEventListener('change',permissionChanged);
$('search').addEventListener('input',renderTasks);
$('clear').addEventListener('click',()=>chooseSkill(state.skill));
$('reset').addEventListener('click',()=>{const t=active();if(!t||!gate(g()))return;invalidate();state.fields=Object.fromEntries(t.fields.map(f=>[f.path,f.default]));renderFields();msg('Đã khôi phục mẫu ghim.');flags()});
$('request').addEventListener('click',async()=>{
  if(!canRun())return;invalidate();const ep=state.epoch;
  try{
    const q=await makeRequest(REG,REG_HASH,state.task,{...state.fields},g(),uid());
    if(ep!==state.epoch||!gate(g()))return;state.pending=q;requestFile();$('bridge').hidden=false;$('runid').textContent='Run '+q.run_id;step(2);msg('Đã tạo yêu cầu. Chạy bằng launcher, sau đó nhập kết quả.');
  }catch(e){msg('Không tạo được yêu cầu. Kiểm tra trường và trình duyệt (Web Crypto).',true)}
});
$('reget').addEventListener('click',()=>{if(state.pending&&gate(g()))requestFile()});
$('import').addEventListener('click',()=>{if(state.pending&&gate(g()))$('file').click()});
$('file').addEventListener('change',async()=>{
  const f=$('file').files[0];if(!f||!state.pending||!gate(g()))return;
  const ep=++state.epoch,pending=state.pending;wipeResult();
  try{ensure(f.size<=MAX_RESULT,'RESULT_LIMIT');const raw=new TextDecoder('utf-8',{fatal:true,ignoreBOM:true}).decode(await f.arrayBuffer());
    if(ep!==state.epoch||!gate(g()))return;const z=await verifyResult(raw,pending,REG,REG_HASH,g());if(ep!==state.epoch||!gate(g()))return;
    state.result=z;renderResult();step(3);msg('Đã xác minh cấu trúc, phiên bản và SHA của đầu ra; chờ người rà soát.');
  }catch(e){if(ep===state.epoch)msg('Từ chối kết quả: '+(/^[A-Z_]+$/.test(e.message)?e.message:'INVALID_JSON_OR_CONTRACT'),true)}
  finally{$('file').value=''}
});
function artifact(name){return state.result?.artifacts.find(a=>a.name===name)}
function outputAllowed(){return state.result&&gate(g())}
function renderResult(){
  const z=state.result;$('result').hidden=false;$('result-state').textContent=z.state==='DRAFT_LIMITED'?'Dự thảo có giới hạn':'Dự thảo chờ rà soát';
  $('draft').textContent=artifact('draft.md').text;$('prompt').textContent=artifact('prompt.txt').text;
  $('hash').textContent='Run: '+z.request.run_id+'\nInput SHA-256: '+z.input_sha256+'\nResult SHA-256: '+z.result_sha256;
  $('diff').textContent=z.input_diff.length?format(z.input_diff):'Mẫu ghim không đổi.';$('refs').textContent=format({limits:z.limits,source_refs:z.source_refs,artifacts:z.artifacts.map(({name,size,sha256})=>({name,size,sha256}))});
  $('input').textContent=format(JSON.parse(z.input_json));clear($('downloads'));
  const add=(label,fn)=>{const b=el('button',label);b.addEventListener('click',()=>{if(outputAllowed())fn()});$('downloads').append(b)};
  add('Gói kết quả JSON',()=>download('aicv-result-'+z.request.run_id+'.json',canonical(z)));
  for(const a of z.artifacts.filter(x=>x.name!=='prompt.txt'))add(a.name,()=>download(z.request.run_id+'-'+a.name,a.text,a.name.endsWith('.csv')?'text/csv':a.name.endsWith('.md')?'text/markdown':'application/json'));
  flags();
}
$('office-result').addEventListener('click',()=>{if(outputAllowed())download('aicv-result-'+state.result.request.run_id+'.json',canonical(state.result))});
$('prompt-copy').addEventListener('click',async()=>{
  if(!outputAllowed())return;
  try{await navigator.clipboard.writeText(artifact('prompt.txt').text);msg('Đã sao chép prompt tùy chọn, chưa gửi AI.')}
  catch(_){const selection=window.getSelection(),r=document.createRange();r.selectNodeContents($('prompt'));selection.removeAllRanges();selection.addRange(r);msg('Đã chọn prompt. Nhấn Ctrl+C để sao chép.')}
});
$('prompt-download').addEventListener('click',()=>{if(outputAllowed())download(state.result.request.run_id+'-prompt.txt',artifact('prompt.txt').text,'text/plain')});
for(const k of ['source','facts','scope','draft'])$('rev-'+k).addEventListener('change',flags);
async function review(decision){
  if(!outputAllowed())return;const z=state.result,ep=state.epoch;
  try{const r=await reviewRecord(z,$('role').value,Object.fromEntries(['source','facts','scope','draft'].map(k=>[k,$('rev-'+k).checked])),decision,uid(),g());if(ep===state.epoch&&outputAllowed())download('aicv-review-'+r.review_id+'.json',canonical(r))}
  catch(e){msg('Không lưu phiếu: kiểm tra các xác nhận và quyền.',true)}
}
$('review-need').addEventListener('click',()=>review('NEED_REVIEW'));$('review-reject').addEventListener('click',()=>review('REJECTED'));$('review-record').addEventListener('click',()=>review('REVIEW_RECORDED'));
const workflowRecipes=[...REG.recipes,{id:"source-dossier",title:"Danh mục nguồn → hồ sơ tham khảo",description:"Chỉ chuyển tên nguồn và trích dẫn thành danh mục dự kiến, không tạo hồ sơ đã nhận.",steps:["SK08:source-list","SK09:inventory"]}];
for(const r of workflowRecipes){
  const b=el('button',r.title,'recipe');b.append(el('small',r.steps.length+' bước · '+(r.id==='report'?'chưa nối':r.id==='source'?'chặn trước SK03':'chạy qua WORKFLOW.cmd')));b.addEventListener('click',()=>{
    $('recipe-note').textContent=r.description+' Bước dự kiến: '+r.steps.join(' → ')+'. Mở WORKFLOW.cmd để chuyển có xác nhận; HTML chỉ chọn tác vụ riêng.';
    chooseSkill(r.steps[0].split(':')[0]);const t=REG.tasks.find(x=>x.id===r.steps[0]);if(t.mode==='OFFLINE_CANDIDATE')selectTask(t);
  });$('recipes').append(b)
}
renderNav();renderTasks();flags();
