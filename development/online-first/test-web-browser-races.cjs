// Fault injection in a real browser. Separate from real-worker parity QA.
// Only a local, opted-in static export may be exercised.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const base=new URL(process.argv[2]||'http://127.0.0.1:4173');
assert(['localhost','127.0.0.1','[::1]'].includes(base.hostname),'local-only');
(async()=>{
 const b=await chromium.launch(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{});
 let count=0;
 try {
 for(const mode of ['timeout','revoke','switch','dossier-switch','source-switch','agenda-switch','d6-switch','d7-switch']){
  const p=await b.newPage();
  await p.addInitScript(({mode})=>{
   // Suppress the first worker request, never fabricate a successful output.
   // Emit a late error after cancellation to verify the UI token gate.
   const original=Worker.prototype.postMessage;
   let calls=0;
   Worker.prototype.postMessage=function(...args){
    if(calls++===0){
     const late=this.onmessage;
     if(mode!=='timeout')window.setTimeout(()=>late?.call(this,{data:{ok:false,code:'TEST_LATE'}}),650);
     return;
    }
    return original.apply(this,args);
   };
   if(mode==='timeout'){
    const set=window.setTimeout.bind(window);
    window.setTimeout=(fn,ms,...args)=>set(fn,ms===20000?500:ms,...args);
   }
  },{mode});
  await p.goto(new URL(mode==='d7-switch'?'/workspace/?task=SK10%3Arewrite':mode==='d6-switch'?'/workspace/?task=SK08%3Aeffectiveness':mode==='agenda-switch'?'/workspace/?task=SK06%3Aagenda':mode==='source-switch'?'/workspace/?task=SK08%3Aclaim-check':mode==='dossier-switch'?'/workspace/?task=SK09%3Ahandover':'/workspace/?task=SK06%3Aminutes',base).href);
  const gate=p.getByRole('checkbox');
  await gate.check();
  await p.getByRole('button',{name:'Tạo bản nháp'}).click();
  await p.getByRole('button',{name:'Đang kiểm tra…'}).waitFor();
  if(mode==='timeout'){
   await p.getByRole('alert').filter({hasText:'Quá thời gian xử lý'}).waitFor();
   assert.equal(await p.getByText('DỰ THẢO — CHƯA DUYỆT',{exact:true}).count(),0);
   await p.getByRole('button',{name:'Tạo bản nháp'}).click();
   await p.getByText('DỰ THẢO — CHƯA DUYỆT',{exact:true}).waitFor();
  }else if(mode==='revoke'){
   await gate.uncheck(); await p.waitForTimeout(800);
   assert.equal(await p.getByText('DỰ THẢO — CHƯA DUYỆT',{exact:true}).count(),0);
   assert.equal(await p.getByRole('alert').filter({hasText:'Engine đã dừng'}).count(),0);
   assert.equal(await p.getByRole('button',{name:'Tạo bản nháp'}).isDisabled(),true);
   await gate.check();await p.getByRole('button',{name:'Tạo bản nháp'}).click();
   await p.getByText('DỰ THẢO — CHƯA DUYỆT',{exact:true}).waitFor();
  }else{
   await p.getByRole('navigation',{name:'Chọn tác vụ'}) .locator(mode==='d7-switch'?'a[href="/workspace/?task=SK10%3Afaq"]':mode==='d6-switch'?'a[href="/workspace/?task=SK09%3Atoc"]':mode==='agenda-switch'?'a[href="/workspace/?task=SK06%3Aquestions"]':mode==='source-switch'?'a[href="/workspace/?task=SK09%3Ainventory"]':mode==='dossier-switch'?'a[href="/workspace/?task=SK10%3Aacknowledge"]':'a[href="/workspace/?task=SK07%3Atracker"]').click();
   await p.waitForTimeout(800);
   assert.equal(await p.getByRole('checkbox').isChecked(),false);
   assert.equal(await p.getByRole('alert').filter({hasText:'Engine đã dừng'}).count(),0);
   assert.equal(await p.getByText('DỰ THẢO — CHƯA DUYỆT',{exact:true}).count(),0);
   await p.getByRole('checkbox').check(); await p.getByRole('button',{name:'Tạo bản nháp'}).click();
   await p.getByText('DỰ THẢO — CHƯA DUYỆT',{exact:true}).waitFor();
   await p.getByRole('heading',{name:mode==='d7-switch'?'Hỏi đáp từ nguồn mô phỏng':mode==='d6-switch'?'Mục lục theo trang khai báo':mode==='agenda-switch'?'Câu hỏi cần làm rõ':mode==='source-switch'?'Danh mục hồ sơ khai báo':mode==='dossier-switch'?'Xác nhận tiếp nhận — dự thảo':'Bảng theo dõi'}).waitFor();
  }
  count++;await p.close();
 }
 }finally{await b.close();}
 console.log('Real-browser fault injection:',count,'timeout/revoke/switch/dossier-switch/source-switch/agenda-switch/d6-switch/d7-switch and retry; initial messages deliberately suppressed');
})().catch(e=>{console.error(e);process.exitCode=1;});
