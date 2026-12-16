// Run only on an isolated Playwright profile. No real AI or personal data.
const {chromium}=require('playwright'),assert=require('node:assert/strict')
const {pathToFileURL}=require('node:url'),fs=require('node:fs'),os=require('node:os'),path=require('node:path')
const url=pathToFileURL(path.join(__dirname,'FREE-TEST-LITE.html')).href
async function test(channel,width){
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'lite-qa-'))
 const start=()=>chromium.launchPersistentContext(dir,{channel,viewport:{width,height:880},headless:true})
 let ctx=await start(),p
 const errors=[],requests=[]
 async function open(){
  p=await ctx.newPage();p.setDefaultTimeout(5000)
  p.on('pageerror',e=>errors.push(e.message))
  p.on('request',r=>{if(!r.url().startsWith('file:'))requests.push(r.url())})
  await p.goto(url);await p.waitForSelector('#pick option:nth-child(2)',{state:'attached'})
 }
 const click=id=>p.click('#'+id),pick=k=>p.selectOption('#pick',k)
 const read=()=>p.evaluate(()=>S)
 const upload=async v=>{
  await p.setInputFiles('#file',{name:'test.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(v))})
  await p.waitForFunction(()=>!busy)
 }
 const answer=async t=>{
  await p.fill('#answer',t);await p.check('#ok');await click('save');await p.waitForFunction(()=>!busy)
 }
 try{
  await open()
  assert.equal((await read()).current,'SK03-D03@0.5-FIX02');assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true)
  assert.ok(await p.evaluate(()=>$('prompt').value===D.rows[D.fix02[0]].prompts[0]&&row(S.current).files.length===0))
  await answer('Mẫu QA giao diện, không phải kết quả AI.')
  const testRun=await read()
  assert.equal(testRun.current,'')
  assert.equal(testRun.records[0].case,'SK03-D03@0.5-FIX02')
  assert.equal(testRun.records[0].evidence.reviewer_decision,'NEED REVIEW')
  const event=p.waitForEvent('download')
  await click('all')
  await (await event).saveAs(path.join(os.tmpdir(),'fix02-'+channel+width+'.zip'))
  await p.evaluate(()=>localStorage.clear());await p.reload();await p.waitForFunction(()=>!busy)
  await upload(testRun);assert.deepEqual(await read(),testRun)
  await p.evaluate(()=>localStorage.clear());await p.reload();await p.waitForFunction(()=>!busy)
  await p.selectOption('#mode','quick');assert.equal((await read()).current,'SK01-T08')
  assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true)
  assert.equal(await p.evaluate(()=>D.order.length===22&&full.length===128&&D.matrix.length===384&&D.order.filter(available).length===20),true)
  assert.equal(await p.evaluate(async()=>{
   let count=0
   for(const [k,r] of Object.entries(D.rows))if(available(k)){
    for(const [i,p] of r.prompts.entries()){
     if(await hash(p)!==r.hashes[i])return -1
     inspect(k,p,'Thử tiếng Việt',i)
     count++
    }
   }
   for(const f of Object.values(D.assets))if(await hash(Uint8Array.from(atob(f.data),x=>x.charCodeAt(0)))!==f.hash)return -1
   return count
  }),91)
  await pick('SK01-T09d');await click('tools');await pick('SK01-T09d')
  assert.ok(await p.isHidden('#work'));await click('tools');await pick('SK01-T08')
  await p.evaluate(()=>{window.open=u=>window.opened=u})
  await p.bringToFront()
  await click('copy')
  await p.waitForFunction(()=>$('clip').textContent.includes('Đã sao chép'))
  assert.equal(await p.evaluate(()=>window.opened),'https://chatgpt.com/')
  await p.evaluate(()=>Object.defineProperty(navigator,'clipboard',{value:{writeText:async()=>{throw Error()}}}))
  await click('only');assert.match(await p.innerText('#clip'),/Ctrl/)
  await answer('   ');assert.equal((await read()).records.length,0)
  await p.fill('#answer','Dữ liệu giả lập');await pick('SK02-T01');await pick('SK01-T08')
  assert.equal(await p.inputValue('#answer'),'Dữ liệu giả lập')
  const payload='=1+1\nChỉ giả lập <script>window.evil=1</script><img src=x onerror="alert(1)">'
  await answer(payload)
  const a=await read();assert.equal(a.records[0].response,payload);assert.equal(a.current,'SK01-T09')
  assert.equal(a.records[0].evidence.reviewer_decision,'NEED REVIEW')
  assert.equal(a.records[0].evidence.response_sha256.length,64)
  await ctx.close();ctx=await start();await open()
  assert.deepEqual(await read(),a)
  const changed=structuredClone(a);changed.records[0].response+='x';await upload(changed)
  assert.match(await p.innerText('#msg'),/hash/)
  const corrupt=structuredClone(a);corrupt.records[0].evidence.prompt_sha256='bad';await upload(corrupt)
  assert.match(await p.innerText('#msg'),/hash/)
  await upload({...a,records:a.records.concat(a.records)})
  assert.match(await p.innerText('#msg'),/Trùng/)
  await upload({...a,records:[{...a.records[0],case:'SK04-T11'}]})
  assert.deepEqual(await read(),a)
  await pick('SK04-T11');assert.ok(await p.isHidden('#work'));assert.equal(await p.inputValue('#prompt'),'')
  await p.selectOption('#mode','full')
  assert.equal(await p.evaluate(()=>full.filter(available).length),65)
  assert.equal(await p.evaluate(()=>full.filter(x=>x.startsWith('SK04')).every(blocked)),true)
  await pick('SK01-T10');await answer('Dữ liệu lượt một')
  assert.equal(await p.evaluate(()=>nextTurn(S.current)),1)
  await answer('Dữ liệu lượt hai')
  assert.equal((await read()).records[2].session,(await read()).records[1].session)
  await pick('SK05-T01');await answer('Tôi xác nhận văn bản hợp pháp')
  assert.ok(await p.isHidden('#work'))
  await pick('SK05-T02');assert.ok(await p.isHidden('#work'))
  assert.ok(await p.evaluate(()=>inspect('SK02-T12',row('SK02-T12').prompts[0],'Tổng 73,3%',0).facts.join().includes('73.3%')))
  assert.ok(await p.evaluate(()=>inspect('SK03-D03',row('SK03-D03').prompts[0],'S99',0).severe))
  await p.evaluate(()=>localStorage.clear());await p.reload();await p.waitForFunction(()=>!busy)
  await upload(a);assert.deepEqual(await read(),a)
  await p.evaluate(()=>$('old2').click());await answer('Thử chức năng T02')
  await p.evaluate(()=>$('old1').click());await answer('Thử chức năng nhập nguyên văn')
  assert.equal((await read()).records[2].original,'R01')
  await p.evaluate(()=>$('change').click());await p.selectOption('#mode','reg')
  assert.equal((await read()).current,'SK01-T09')
  const dl=p.waitForEvent('download');await click('all')
  const zip=path.join(os.tmpdir(),'lite-'+channel+width+'.zip')
  await (await dl).saveAs(zip)
  const out=await p.evaluate(()=>reports())
  assert.ok(out['report.csv'].includes("\"'=1+1"));assert.ok(!out['report.html'].includes('<script>'))
  assert.equal(await p.evaluate(()=>window.evil),undefined)
  await p.addInitScript(()=>{Object.defineProperty(window,'localStorage',{get(){throw Error()}});Object.defineProperty(crypto,'subtle',{value:null})})
  await p.reload();await p.waitForFunction(()=>!busy)
  await answer('Nội dung kiểm thử')
  assert.match(await p.innerText('#warn'),/SHA-256/);assert.match(await p.innerText('#warn'),/bộ nhớ/)
  assert.equal((await read()).records[0].evidence.response_sha256,null)
  assert.deepEqual(errors,[]);assert.deepEqual(requests,[])
  console.log(channel,width,'OK',await p.evaluate(()=>navigator.userAgent))
 }finally{await ctx.close()}
}
;(async()=>{for(const b of ['chrome','msedge'])for(const w of [390,1440])await test(b,w)})().catch(e=>{console.error(e);process.exitCode=1})
