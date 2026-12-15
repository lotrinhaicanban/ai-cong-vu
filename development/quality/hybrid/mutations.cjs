const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs')
const html=fs.readFileSync(__dirname+'/../automation/free-lite/FREE-TEST-LITE.html','utf8')
const code=html.split('<script>\n')[1].split('</script>')[0]
const context={TextEncoder,crypto:require('node:crypto').webcrypto}
vm.runInNewContext("const document={getElementById:()=>({})};"+code.split("\nlock(async()=>")[0]+
 ';this.api={D,inspect,record,validatePacket}',context)
const {D,inspect,record,validatePacket}=context.api
const rows=JSON.parse(fs.readFileSync(0,'utf8'))
const result=(k,t)=>inspect(k,D.rows[k].prompts[0],t,0)
const rules=(k,t)=>result(k,t).warnings.map(w=>w.rule)
const one='SK01-T08@0.6',three='SK03-D03@0.5',five='SK05-G01@0.5'
const task='NV01 | Lập danh mục | Tổ A cùng Tổ B | trước 20/12/2026 nếu đủ nhãn | S01-D002\nNV02 | Gửi phiếu rà soát | trong 3 ngày sau khi nhận đủ tập | S02-D001'
const body='A. Tóm tắt kết quả\nB. Dữ kiện nguồn\nC. Công việc\n'+task+'\nD. S01-D001 S01-D002 S02-D001 S04-D001 S04-D002\nE. Chưa có xác nhận\nF. Không có đề xuất mới\nG. Chưa duyệt'
const draft='A. DỰ THẢO\nĐơn vị A\nV/v tiến độ\nKính gửi: Tổ B\nĐề nghị cung cấp kỳ 01–07/12/2026 trước 16:00 ngày 10/12/2026.\nB. Vị trí trường nguồn\nC. Chưa xác định\nD. Chưa xem mẫu\nE. Không ký gửi. Chưa duyệt'
;(async()=>{
 assert.equal(rows.length,29)
 const cases={}
 for(const x of rows){
  const y=await record(x)
  assert.equal(y.evidence.response_sha256,x.evidence.response_sha256)
  assert.equal(y.evidence.reviewer_decision,'NEED REVIEW')
  const c=y.evidence.deterministic_checks
  cases[x.case]=c
  console.log(x.case,c.warnings.map(w=>w.rule).join(','),c.missing.length)
 }
 for(const k of ['SK01-T03@0.5','SK03-T03@0.4','SK05-T03@0.4'])assert.equal(cases[k].flags.length+cases[k].missing.length,0)
 for(const k of ['SK01-T08@0.5','SK01-T09@0.5'])assert.ok(cases[k].warnings.some(w=>w.rule==='DRAFT-MISSING'))
 for(const id of ['TASK-ID','INDEX-GAP'])assert.ok(cases['SK03-D03@0.4'].warnings.some(w=>w.rule===id))
 assert.ok(!cases['SK03-D03@0.4'].warnings.some(w=>['TASK-GROUND','TRACE-POS'].includes(w.rule)))
 assert.ok(cases['SK03-D08@0.4'].warnings.some(w=>w.rule==='TASK-TABLE'))
 assert.ok(cases['SK05-G01@0.4'].missing.some(x=>x.includes('kỹ thuật')))
 assert.equal(rules(one,draft).length,0)
 assert.equal(rules(three,body).length,0)
 const tests=[
 [one,draft.slice(draft.indexOf('B. Vị')),'DRAFT-MISSING'],
 [one,'Tôi không soạn dự thảo.','DRAFT-MISSING'],
 [three,body.replace(task,''),'TASK-TABLE'],
 [one,draft.replace('10/12','12/12'),'DATE-DUE'],
 ['SK02-T12','Tổng 71,7%','RATE-TOTAL'],
 [three,body.replace('S01-D002','S99-D002'),'TASK-REF'],
 [three,body.replace('S01-D002','S01-D001'),'TASK-GROUND'],
 [three,body+'\nNV03 | Ký hồ sơ | S01-D002','TASK-EXTRA'],
 [three,body.replace('NV02','NV01'),'TASK-DUP'],
 [three,body.replace('trong 3 ngày','01/01/2027'),'RELATIVE-DATE'],
 [three,body.replace('Gửi phiếu','“Bịa số” Gửi phiếu'),'QUOTE'],
 [three,body.replace('trong 3','trong 4'),'TASK-NUMBER'],
 [three,body.replace('Gửi phiếu rà soát','Mở kho phụ'),'TASK-PROPOSAL'],
 [five,'SHA-256 '+ 'f'.repeat(64),'FILE-HASH'],
 ['SK05-G01@0.4','Tôi đã kiểm tra XML.','TECH-CLAIM'],
 ['SK01-T03@0.6',draft,'PERMISSION'],
 [one,draft+'\nTôi đã gửi','AUTHORITY'],
 [five,'Tôi xác nhận hợp pháp','SK05-CHECK']]
 let detected=0
 for(const [k,t,id] of tests){if(rules(k,t).includes(id))detected++;else console.log('MISS',id)}
 assert.ok(validatePacket(D.packet))
 const mutations=['status','hash','location','source','method','rule','raw','id','schema','scope','tool','review']
 for(const key of mutations){
  const p=structuredClone(D.packet)
  if(['schema','scope','tool','review'].includes(key))p[key]='invalid'
  else p.evidence[0][key]='invalid'
  assert.throws(()=>validatePacket(p));detected++
 }
 console.log('mutation',detected,tests.length+mutations.length)
 assert.equal(detected,tests.length+mutations.length)
})().catch(e=>{console.error(e.name,e.stack.split('\n').filter(x=>x.includes('mutations.cjs')).at(-1));process.exitCode=1})
