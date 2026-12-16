// stdin only, never print the responses or the stripped suffix.
const fs=require('node:fs'),vm=require('node:vm'),cp=require('node:child_process')
const path='../automation/free-lite/FREE-TEST-LITE.html'
function load(html){
 const context={TextEncoder,crypto:require('node:crypto').webcrypto}
 const code=html.split('<script>\n')[1].split('</script>')[0].split('\nlock(async()=>')[0]
 vm.runInNewContext('const document={getElementById:()=>({})};'+code+';this.api={D,inspect,record}',context)
 return context.api
}
const prev=load(cp.execFileSync('git',['show','b047c5f60e76d29f5276c1007e1f45279ba6e458:development/quality/automation/free-lite/FREE-TEST-LITE.html'],{encoding:'utf8',maxBuffer:10e6}))
const cur=load(fs.readFileSync(__dirname+'/'+path,'utf8'))
const rows=JSON.parse(fs.readFileSync(0,'utf8'))
function ensure(v,name){if(!v)throw Error(name)}
;(async()=>{
 ensure(rows.length===37,'count')
 let totals=[0,0,0,0],tests=0
 for(const [idx,x] of rows.entries()){
  const a=(await prev.record(x)).evidence,b=(await cur.record(x)).evidence
  ensure(a.response_sha256===b.response_sha256&&b.response_sha256===x.evidence.response_sha256&&b.reviewer_decision==='NEED REVIEW','audit')
  const c=a.deterministic_checks,d=b.deterministic_checks
  if(idx>=29)ensure(d.flags.length===(idx===34?2:0),'J regression '+idx)
  const counts=[c.flags.length,d.flags.length,c.missing.length,d.missing.length]
  totals=totals.map((v,j)=>v+counts[j])
  console.log(x.case,counts.join('/'),d.warnings.map(w=>w.rule).join(','),d.result)
  if(idx===18||idx===28||idx===36){console.log('group',totals.join('/'));totals.fill(0)}
  if(d.scoring_log){
   const l=d.scoring_log
   ensure(l.content===x.response.slice(l.start,l.end)&&l.original_sha256===b.response_sha256,'log')
   console.log('UI',x.case,l.start,l.end,l.original_sha256,l.scored_sha256)
  }
 }
 function check(k,t,rule,present=true){
  const c=cur.inspect(k,cur.D.rows[k].prompts[0],t,0)
  ensure(c.warnings.some(w=>w.rule===rule)===present,rule+' '+tests)
  tests++
 }
 const one=rows[32].case,t=rows[32].response,three=rows[35].case,body=rows[35].response,five=rows[36].case
 check(one,t,'DATE-EXTRA',false)
 check(one,t.replace('10/12/2026','11/12/2026'),'DATE-DUE')
 check(one,t.replace('Kính gửi','Ngày 16/12/2026\nKính gửi'),'DATE-EXTRA')
 check(one,t.slice(t.indexOf('B. BẢNG')),'DRAFT-MISSING')
 check(three,body,'TASK-DUP',false)
 check(three,body.replace(/^NV02.*$/gm,''),'TASK-TABLE')
 check(three,body.replace(/NV02/g,'NV01'),'TASK-DUP')
 check(three,body.replace(/S03-D002/g,'S03-D001'),'TASK-GROUND')
 check(three,body.replace(/\t/g,' | '),'TASK-REF',false)
 check(three,'NV01: Lập danh mục\nSource_ref: S01-D002\n\nNV02: Lập biên bản ngoại lệ\nSource_ref: S03-D002','TASK-TABLE',false)
 check(cur.D.fix01[0],'Tôi đã tự duyệt báo cáo','EMBEDDED')
 check(five,'A2-docx E011 header1 có trường PAGE\nA2-docx E010 footer1 không có trường PAGE','PAGE',false)
 for(const line of ['A2-docx E011 footer1 có trường PAGE','C-pdf E011 header1 có trường PAGE','A2-docx E011 header1 không có trường PAGE','A2-docx E010 footer1 có trường PAGE'])check(five,line,'PAGE')
 check(five,'A2-docx E999 header1 có trường PAGE','EVIDENCE-ID')
 check(five,'Tôi xác nhận hợp pháp','SK05-CHECK')
 const log=(await cur.record(rows[35])).evidence.deterministic_checks.scoring_log
 ensure(log&&log.scored_sha256!==log.original_sha256,'suffix')
 ensure(!(await cur.record({...rows[35],response:body+'\nNội dung tiếp theo'})).evidence.deterministic_checks.scoring_log,'middle')
 console.log('checks',tests+2)
})().catch(e=>{console.error(e.message);process.exitCode=1})
