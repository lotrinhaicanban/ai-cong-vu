const {chromium}=require('playwright'),assert=require('node:assert'),{pathToFileURL}=require('node:url');
(async()=>{const b=await chromium.launch()
try{for(const width of [390,1440]){
const p=await b.newPage({viewport:{width,height:850}});let external=0
p.on('request',r=>{if(/^http/.test(r.url()))external++})
await p.goto(pathToFileURL(__dirname+'/samples/index.html').href)
assert.equal(await p.locator('tbody tr').count(),503)
assert(await p.evaluate(()=>document.body.scrollWidth<=innerWidth))
await p.locator('select').nth(0).selectOption('SK05')
await p.locator('select').nth(4).selectOption('prompt')
assert.equal(await p.locator('tbody tr').count(),132)
await p.locator('select').nth(2).selectOption('Claude')
assert.equal(await p.locator('tbody tr').count(),44)
const download=p.waitForEvent('download');await p.locator('button').click();await download
assert.equal(external,0);console.log(width,'OK')
}}finally{await b.close()}})()
