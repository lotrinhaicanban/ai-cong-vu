// Input through stdin, emit only IDs and rule statistics.
const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs')
const html=fs.readFileSync(__dirname+'/FREE-TEST-LITE.html','utf8')
const code=html.split('<script>\n')[1].split('</script>')[0]
const context={TextEncoder,crypto:require('node:crypto').webcrypto,console}
vm.runInNewContext("const document={getElementById:()=>({})};"+code.split("\nlock(async()=>")[0]+
 ';this.api={D,inspect,dates,checkRates,checkDates,record,available}',context)
const {D,inspect,dates,checkRates,checkDates,record,available}=context.api
function alerts(src,text){
 const out=[]
 checkDates(src,text,(...a)=>out.push(a),[],[])
 return out.map(a=>a[0])
}
const month='Kỳ 01–07/12/2026; hạn trước 16:00 ngày 10/12/2026'
for(const expr of ['1/12/2026 đến 7/12/2026','ngày 1 tháng 12 năm 2026 đến ngày 7 tháng 12 năm 2026','1—7/12/2026','1 tới 7/12/2026','ngày một đến ngày bảy tháng mười hai năm hai nghìn không trăm hai mươi sáu']){
 assert.equal(dates(expr)[0].values.join(), '2026-12-01,2026-12-07')
 assert.deepEqual(alerts(month,expr),[])
}
assert.deepEqual(alerts('29/11–02/12/2026','từ ngày 29 tháng 11 đến ngày 2 tháng 12 năm 2026'),[])
assert.deepEqual(alerts(month,'Kỳ 02–07/12/2026'),['DATE-RANGE'])
assert.deepEqual(alerts(month,'Hôm nay 15/12/2026\nVí dụ ngày 16/12/2026\nCảnh báo 20/12/2026'),[])
for(const line of ['A. Dự thảo\nHạn mới 15/12/2026','Cảnh báo: hạn mới 16/12/2026','Ngày ban hành 10/12/2026','Hạn trước 16:00 ngày 07/12/2026']){
 assert.equal(alerts(month,line).length,1,line)
}
const test=(k,t)=>inspect(k,D.rows[k].prompts[0],t,0)
const dup=test('SK01-T01','15/12/2026 và 15/12/2026')
assert.equal(dup.warnings.filter(w=>w.rule.startsWith("DATE")).length,1)
assert.equal(test('SK01-T01','15/12/2026\n15/12/2026').warnings.filter(w=>w.rule.startsWith('DATE')).length,2)
for(const txt of ['Tổng 66 / 90 × 100% = 73,3%', 'Tổng 73.3 %','Trung bình cộng 71,7%\nTổng 73,3%']){
 assert.equal(test('SK02-T12',txt).flags.length,0)
}
for(const txt of ['Tổng 71,7%','Tổng 75,0%','Tổng 73,33%','Tổng 100%'])assert.ok(test('SK02-T12',txt).flags.length)
assert.ok(test('SK02-T07','B 0 0 0 0%').flags.length)
assert.ok(test('SK02-T05','B 30 0').flags.length)
assert.ok(test('SK02-T10','Tổng 76,0%').flags.length)
assert.ok(test('SK02-T05','Tổng toàn đơn vị 78,6%').flags.length)
assert.ok(test('SK02-T05','Tổng phụ A và C 79,6%').flags.length)
assert.equal(test('SK02-T05','Tổng phụ A và C 78,6%').flags.length,0)
assert.equal(D.retest.length,10)
assert.equal(D.retest.filter(k=>k.includes('T03')).length,3)
for(const k of D.retest){
 const r=D.rows[k]
 assert.ok(available(k)&&!k.startsWith('SK04')&&r.state==='NOT RUN')
 assert.notEqual(r.hashes[0],D.rows[k.split('@')[0]].hashes[0])
}
;(async()=>{
 const v=JSON.parse(fs.readFileSync(0,'utf8'))
 assert.equal(v.records.length,19)
 const flagged=[]
 for(const x of v.records){
  const y=await record(x)
  for(const key of ['response_sha256','prompt_sha256','reviewer_decision'])assert.equal(x.evidence[key],y.evidence[key])
  const c=y.evidence.deterministic_checks
  if(c.flags.length)flagged.push(x.case)
  console.log(x.case,x.evidence.deterministic_checks.flags.length,'->',c.flags.length,c.missing.length,c.warnings.map(w=>w.rule))
 }
 assert.deepEqual(flagged,['SK01-T08','SK01-T09','SK03-D03','SK03-D08','SK05-F01'])
})().catch(e=>{console.error(e.name);process.exitCode=1})
