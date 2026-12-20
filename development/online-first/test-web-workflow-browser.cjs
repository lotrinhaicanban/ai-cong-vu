// Actual browser, opted-in local export. Verify downloads rather than URL labels.
const assert=require('node:assert/strict'),{chromium}=require('playwright'),{createHash}=require('node:crypto'),fs=require('node:fs/promises'),path=require('node:path');
const base=new URL(process.argv[2]);
const dest=path.resolve(process.argv[3]);
assert(['localhost','127.0.0.1','[::1]'].includes(base.hostname)&&!dest.startsWith(path.resolve(__dirname,'../..')+path.sep));
const entry=new URL('/workspace/',base).href;
const recipes=[['meeting',4,'Chủ trì của NV-C'],['dossier',3,'Số lượng nhận khai báo: 7'],['source-dossier',2,'2 mục dự kiến, 0 lượt nhận khai báo.']];
(async()=>{
 const b=await chromium.launch(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{});
 let cases=0,files=0;
 try{
  for(const [width,scheme] of [[390,'dark'],[768,'light'],[1440,'light']]){
   const ctx=await b.newContext({viewport:{width,height:900},colorScheme:scheme,acceptDownloads:true});
   const requests=[],errors=[];
   await ctx.route('**/*',route=>{const u=new URL(route.request().url());if(u.origin===base.origin)return route.continue();requests.push(u.href);return route.abort();});
   const p=await ctx.newPage();p.on('pageerror',e=>errors.push(e.message));
   for(const [id,n,last] of recipes){
    await p.goto(entry);
    const panel=p.getByRole('region',{name:'Thực hành theo luồng'});
    const permission=panel.getByRole('checkbox',{name:/chỉ chạy luồng/});
    const start=panel.getByRole('button',{name:'Bắt đầu luồng'});
    assert(await start.isDisabled());
    await permission.focus();await permission.press('Space');
    await panel.getByLabel('Chọn luồng').selectOption(id);
    await start.click();
    const result=panel.locator('[aria-label="Kết quả luồng"]');
    await result.getByRole('heading',{name:'Bước đã chạy (bản nháp)'}).waitFor();
    assert.equal(await result.getByRole('button',{name:'Tải Word (.docx)',exact:true}).count(),0);
    await p.reload();
    const restore=panel.getByRole('button',{name:/^Tiếp tục:/});
    await restore.waitFor();assert(await restore.isDisabled());
    await permission.check();await restore.click();
    await result.getByRole('heading',{name:'Bước đã chạy (bản nháp)'}).waitFor();
    for(let step=0;step<n-1;step++){
     const next=result.getByRole('button',{name:'Chuyển sang bước tiếp'});
     assert(await next.isDisabled());
     if(id==='meeting'&&step===1)await result.getByText(/^NV-H · Nhiệm vụ đã giao/).waitFor();
     if(id==='dossier'&&step===1)await result.getByText('Không lấy ngày bàn giao làm ngày nhận.',{exact:true}).waitFor();
     if(id==='source-dossier')await result.getByText('Giữ lại, không tự chuyển: S03.',{exact:true}).waitFor();
     const checks=result.getByRole('checkbox');
     assert.equal(await checks.count(),4);
     for(let i=0;i<4;i++)await checks.nth(i).check();
     await next.click();
     await result.locator('ol li').nth(step+1).waitFor();
     if(width===390&&id==='dossier'&&step===0){
      const checkpoint=await p.evaluate(()=>sessionStorage.getItem('aicv-workflow-016e'));
      await p.reload();
      const resume=panel.getByRole('button',{name:'Tiếp tục: Nhận hồ sơ → đối chiếu → xác nhận'});
      await resume.waitFor();assert(await resume.isDisabled());
      assert.equal(await start.count(),0);
      assert.equal(await panel.locator('button.btn:not(.secondary)').textContent(),'Tiếp tục: Nhận hồ sơ → đối chiếu → xác nhận');
      await permission.check();
      await panel.getByRole('button',{name:'Bắt đầu mẫu khác'}).click();
      const picker=panel.getByLabel('Chọn luồng');
      assert.equal(await picker.evaluate(el=>el===document.activeElement),true);
      await picker.selectOption('meeting');
      await panel.getByRole('button',{name:'Giữ phiên đang lưu'}).click();
      assert.equal(await resume.evaluate(el=>el===document.activeElement),true);
      assert.equal(await p.evaluate(()=>sessionStorage.getItem('aicv-workflow-016e')),checkpoint);
      await resume.press('Enter');
      await result.locator('ol li').nth(1).waitFor();
      assert.equal(await result.locator('ol li').count(),2);
     }
    }
    if(width===390&&id==='meeting'){
     await result.getByRole('heading',{name:'Đủ bước · Dự thảo chưa duyệt'}).waitFor();
     await p.reload();await permission.check();await restore.click();
    }
    await result.getByRole('heading',{name:'Đủ bước · Dự thảo chưa duyệt'}).waitFor();
    assert.equal(await result.locator('ol li').count(),n);
    await result.locator('summary',{hasText:'Xem kết quả'}).last().click();
    await result.getByText(last,{exact:false}).waitFor();
    if(id==='dossier')assert.equal(await result.getByText('Ngày nhận khai báo:',{exact:false}).count(),0);
    assert(await result.getByRole('button',{name:'Tải PDF (chưa mở)',exact:true}).isDisabled());
    for(const [format,label] of [['docx','Tải Word (.docx)'],['xlsx','Tải Excel (.xlsx)']]){
     const downloading=p.waitForEvent('download');
     await result.getByRole('button',{name:label,exact:true}).click();
     const d=await downloading;
     assert.equal(d.suggestedFilename(),'ai-cong-vu-'+id+'-du-thao.'+format);
     const out=path.join(dest,width+'-'+d.suggestedFilename());await d.saveAs(out);
     const bytes=await fs.readFile(out);assert.equal(bytes.readUInt32LE(0),0x04034b50);
     const digest=createHash('sha256').update(bytes).digest('hex');
     await result.getByText('Mã kiểm tệp '+format.toUpperCase(),{exact:true}).click();
     await result.getByText(digest,{exact:true}).waitFor();files++;
    }
    assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth+2),false);
    if(width===390&&id==='dossier'){
     await p.reload();await permission.check();
     await panel.getByRole('button',{name:'Bắt đầu mẫu khác'}).click();
     await panel.getByLabel('Chọn luồng').selectOption('meeting');
     await panel.getByRole('button',{name:'Thay phiên và bắt đầu'}).click();
     await result.locator('ol li').first().waitFor();
     const saved=await p.evaluate(()=>JSON.parse(sessionStorage.getItem('aicv-workflow-016e')));
     assert.equal(saved.recipe,'meeting');assert.equal(saved.reviews.length,0);
    }
    await permission.uncheck();
    assert.equal(await result.count(),0);assert(await start.isDisabled());
    assert.equal(await p.evaluate(()=>sessionStorage.getItem('aicv-workflow-016e')),null);cases++;
   }
   // Corrupt only the saved fixture-session capsule; no external upload/import.
   await p.evaluate(()=>sessionStorage.setItem('aicv-workflow-016e',JSON.stringify({schema:'invalid'})));
   await p.reload();
   const gate=p.getByRole('checkbox',{name:/chỉ chạy luồng/});await gate.check();
   await p.getByRole('button',{name:'Khôi phục phiên trong tab'}).click();
   await p.getByRole('alert').filter({hasText:'Không khôi phục được phiên'}).waitFor();
   assert.equal(await p.getByRole('button',{name:'Bắt đầu luồng'}).isEnabled(),true);
   if(width===390){
    await p.addInitScript(()=>{
     const original=Worker.prototype.postMessage;
     let calls=0;
     Worker.prototype.postMessage=function(...args){
      if(calls++===0){
       const handle=this.onmessage;
       window.aicvTestLate=()=>handle?.call(this,{data:{ok:false,code:'LATE_TEST'}});
       return;
      }
      return original.apply(this,args);
     };
    });
    await p.reload();await gate.check();
    await p.getByRole('button',{name:'Bắt đầu luồng'}).click();
    await p.waitForFunction(()=>typeof window.aicvTestLate==='function');
    await gate.uncheck();await p.evaluate(()=>window.aicvTestLate());
    assert.equal(await p.locator('[aria-label="Kết quả luồng"]').count(),0);
    assert.equal(await p.getByRole('alert').filter({hasText:'Không chạy được bước này'}).count(),0);
    await gate.check();await p.getByRole('button',{name:'Bắt đầu luồng'}).click();
    await p.getByRole('heading',{name:'Bước đã chạy (bản nháp)'}).waitFor();
    await p.getByRole('button',{name:'Xóa phiên luồng'}).click();
   }
   assert.deepEqual(requests,[]);assert.deepEqual(errors,[]);
   await ctx.close();
  }
 }finally{await b.close();}
 assert.equal(cases,9);assert.equal(files,18);
 console.log('Workflow Chromium:',cases,'jobs,',files,'verified downloads; named checkpoint continuation, cancel/replacement, revokes, corrupt capsule, PDF off; no external requests');
})().catch(e=>{console.error(e);process.exitCode=1;});
