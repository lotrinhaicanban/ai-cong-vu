// Optional private verification. The ZIP and the session never belong in this checkout.
const fs=require('node:fs'),assert=require('node:assert/strict'),{chromium}=require('playwright')
const {pathToFileURL}=require('node:url')
;(async()=>{
 const session=fs.readFileSync(0)
 const b=await chromium.launch({channel:'msedge'})
 try{
  const p=await b.newPage({viewport:{width:390,height:860}})
  const external=[]
  p.on('request',r=>{if(!r.url().startsWith('file:'))external.push(r.url())})
  await p.goto(pathToFileURL(__dirname+'/FREE-TEST-LITE.html').href)
  await p.waitForFunction(()=>!busy)
  assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth<=390),true)
  fs.writeFileSync(__dirname+'/MAU-BAO-CAO.html',await p.evaluate(()=>reports()['report.html']))
  await p.setInputFiles('#file',{name:'session.json',mimeType:'application/json',buffer:session})
  await p.waitForFunction(()=>!busy)
  console.log(await p.innerText('#msg'))
  assert.deepEqual(await p.evaluate(()=>[S.mode,S.current,S.records.length,D.retest.filter(finished).length]),['fix02','SK03-D03@0.5-FIX02',19,0])
  assert.equal(await p.evaluate(()=>S.records.every(x=>x.evidence.reviewer_decision==='NEED REVIEW')),true)
  await p.selectOption('#mode','hybrid')
  for(const k of await p.evaluate(()=>D.hybrid)){
   await p.selectOption('#pick',k)
   assert.ok(await p.evaluate(()=>row(S.current).prompts[0]===$('prompt').value&&$('answer').value===''&&!$('work').hidden))
  }
  await p.check('#packetRight')
  await p.setInputFiles('#packetFile',__dirname+'/../../hybrid/packet.json')
  await p.waitForFunction(()=>!busy)
  assert.match(await p.innerText('#packetNote'),/Khớp/)
  await p.reload();await p.waitForFunction(()=>!busy)
  assert.equal(await p.evaluate(()=>S.records.length),19)
  assert.equal(await p.evaluate(()=>S.current),'SK05-G01@0.5')
  assert.deepEqual(external,[])
  console.log('19 old records, zero new, 8 isolated inputs, reload OK')
 }finally{await b.close()}
})().catch(e=>{console.error(e.name);process.exitCode=1})
