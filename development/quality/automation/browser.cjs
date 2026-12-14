const {chromium}=require('playwright'),assert=require('node:assert'),{pathToFileURL}=require('node:url');
(async()=>{const b=await chromium.launch()
try{for(const width of [390,1440]){
const p=await b.newPage({viewport:{width,height:850}});let external=0
p.on('request',r=>{if(/^http/.test(r.url()))external++})
await p.goto(pathToFileURL(__dirname+'/samples/index.html').href)
assert.equal(await p.locator('#pick option').count(),58)
assert.equal(await p.locator('#pick').inputValue(),'SK01-T03')
assert(await p.evaluate(()=>document.body.scrollWidth<=innerWidth))
await p.selectOption('#skill','SK04')
assert.equal((await p.innerText('#rows')).split('BLOCKED_RECOVERY').length,21)
assert.equal(await p.locator('#pick option[value^=SK04]').count(),0)
await p.click('#next');await p.fill('#answer','MOCK QA');await p.check('#ok')
const download=p.waitForEvent('download');await p.click('#save');await download
assert.equal(external,0);console.log(width,'OK')
}}finally{await b.close()}})()
