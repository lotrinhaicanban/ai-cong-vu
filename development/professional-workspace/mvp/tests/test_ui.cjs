const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),{webcrypto}=require('node:crypto');
const dir=path.join(__dirname,'..'),caseDir=process.argv[2],reg=JSON.parse(fs.readFileSync(path.join(dir,'registry.json'),'utf8'));
const ids=[...fs.readFileSync(path.join(dir,'ui/template.html'),'utf8').matchAll(/ id="([^"]+)"/g)].map(x=>x[1]);
class El{
 constructor(tag){this.tag=tag;this.children=[];this.events={};this.attrs={};this.textContent='';this.value='';this.disabled=false;this.checked=false;this.hidden=false;this.files=[];this.classList={toggle(){}}}
 append(...els){this.children.push(...els)}replaceChildren(){this.children=[]}setAttribute(k,v){this.attrs[k]=v}
 addEventListener(k,v){this.events[k]=v}querySelectorAll(sel){return this.children.flatMap(e=>[...(sel.split(',').includes(e.tag)?[e]:[]),...e.querySelectorAll(sel)])}
 querySelector(sel){return this.children.find(x=>x.attrs['aria-pressed']==='true')}
 click(){if(!this.disabled)return this.events.click?.()}fire(k){return this.events[k]?.()}focus(){}remove(){}
}
const dom=Object.fromEntries(ids.map(id=>[id,new El(id)]));let output,downloadName;
const doc={getElementById:id=>dom[id],createElement:tag=>{let e=new El(tag);if(tag==='a')e.click=()=>downloadName=e.download;return e},body:new El('body')};
const ctx=vm.createContext({document:doc,crypto:webcrypto,TextEncoder,TextDecoder,URL:{createObjectURL:b=>{output=b.parts.join('');return'blob:stub'},revokeObjectURL(){}},Blob:class{constructor(parts){this.parts=parts}},setTimeout:()=>{},console,REG:reg,REG_HASH:''});
(async()=>{
 const h=require('node:crypto').createHash('sha256').update(fs.readFileSync(path.join(dir,'registry.json'))).digest('hex');ctx.REG_HASH=h;
 vm.runInContext(fs.readFileSync(path.join(dir,'ui/contract.js'),'utf8'),ctx);vm.runInContext(fs.readFileSync(path.join(dir,'ui/app.js'),'utf8'),ctx);
 assert.equal(dom.skills.children.length,10);assert.equal(dom.recipes.children.length,5);
 const choose=id=>dom.skills.children.find(b=>b.children[0].textContent===id).click();
 for(const s of reg.skills){
  choose(s.id);assert.equal(dom.permission.checked,false);assert(dom.work.hidden);
  if(s.id==='SK04'){assert.match(dom.tasks.children[0].textContent,/khóa/i);continue}
  const tasks=reg.tasks.filter(x=>x.skill===s.id);assert.equal(dom.tasks.children.length,tasks.length);
  assert.equal(dom.tasks.children.every(b=>b.disabled),!s.id.match(/SK0[6-9]|SK10/));
 }
 choose('SK10');dom.tasks.children.find(b=>b.textContent.includes('tiếp nhận')).click();
 assert(dom.request.disabled);dom.permission.checked=true;dom.permission.fire('change');assert(!dom.request.disabled);
 const raw=fs.readFileSync(path.join(caseDir,'SK10-acknowledge.json'),'utf8'),z=JSON.parse(raw);
 // Request generated in UI, then matched to actual independently generated engine response.
 await dom.request.click();assert(downloadName.startsWith('aicv-request-'));const request=JSON.parse(output);assert.equal(request.task_id,'SK10:acknowledge');
 // The QA actual output has different run_id. Mismatch must be rejected.
 dom.file.files=[{size:Buffer.byteLength(raw),arrayBuffer:async()=>Buffer.from(raw)}];await dom.file.fire('change');assert(dom.result.hidden);assert.match(dom.status.textContent,/REQUEST_MISMATCH/);
 // Run exact UI request via real Python CLI, then import its verified output.
 const os=require('node:os'),cp=require('node:child_process'),tmp=fs.mkdtempSync(path.join(os.tmpdir(),'aicv-ui-'));
 try{
  fs.writeFileSync(path.join(tmp,'q.json'),JSON.stringify(request));
  cp.execFileSync(process.env.PYTHON||'python',['-B',path.join(dir,'runner.py'),'--confirm-synthetic','--request',path.join(tmp,'q.json'),'--out',path.join(tmp,'z.json')]);
  const b=fs.readFileSync(path.join(tmp,'z.json'));dom.file.files=[{size:b.length,arrayBuffer:async()=>b}];await dom.file.fire('change');assert(!dom.result.hidden);
  assert.match(dom.draft.textContent,/DỰ THẢO/);assert(dom['review-record'].disabled);assert.equal(dom.downloads.children.length,4);dom['office-result'].click();assert.deepEqual(JSON.parse(output),JSON.parse(b));
  for(const k of ['source','facts','scope','draft']){dom['rev-'+k].checked=true;dom['rev-'+k].fire('change')}
  assert(!dom['review-record'].disabled);await dom['review-record'].click();const review=JSON.parse(output);assert.equal(review.decision,'REVIEW_RECORDED');assert.equal(review.release_authorized,false);
  dom.sensitive.checked=true;dom.sensitive.fire('change');assert(dom.result.hidden);assert(dom.bridge.hidden);assert(dom.request.disabled);assert.equal(dom.prompt.textContent,'');
  choose('SK04');assert(dom.work.hidden);assert(dom.result.hidden);assert.equal(dom.permission.checked,false);
 }finally{fs.rmSync(tmp,{recursive:true,force:true})}
 console.log('UI mock + real CLI: 10 roles, 36 tasks/5 recipes, revoke/lock, request/file/result/review');
})().catch(e=>{console.error(e);process.exit(1)});
