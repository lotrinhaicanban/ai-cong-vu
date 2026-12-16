// Normalize complete dates and infer only components explicitly shared by a range.
function digitsVN(text){
 const names=['không','một','hai','ba','bốn','năm','sáu','bảy','tám','chín']
 const num=Object.fromEntries(names.map((n,i)=>[n,i]))
 for(let n=10;n<=31;n++){
  const unit=n%10
  const prefix=n<20?'mười':names[Math.floor(n/10)]+' mươi'
  num[prefix+(unit?' '+(unit===1&&n>20?'mốt':unit===5?'lăm':names[unit]):'')]=n
 }
 const choices=Object.keys(num).sort((a,b)=>b.length-a.length).join('|')
 return text.replace(/năm hai (?:nghìn|ngàn) (?:không trăm )?([a-zà-ỹ ]{1,30})/gu,(all,v)=>{
  const k=Object.keys(num).sort((a,b)=>b.length-a.length).find(k=>v===k||v.startsWith(k+' '))
  return k?'năm '+(2000+num[k])+v.slice(k.length):all
 }).replace(new RegExp('(ngày |mùng |tháng |đến |tới )('+choices+')(?=\\s+(?:đến|tới|tháng|năm))','gu'),(_,prefix,n)=>prefix+num[n])
}
function dates(text){
 const norm=digitsVN(text.toLowerCase()).replace(/[‐‑‒–—−]/g,'-')
   .replace(/(\d)\s+tháng\s+(\d{1,2})\s+năm\s+(\d{4})/g,'$1/$2/$3')
   .replace(/(\d)\s+tháng\s+(\d{1,2})/g,'$1/$2')
   .replace(/(\d)\s+năm\s+(\d{4})/g,'$1/$2')
 const out=[]
 const re=/(?<![\d/])(?:(\d{1,2})(?:\/(\d{1,2})(?:\/(\d{4}))?)?\s*(?:-|đến|tới)\s*(?:ngày\s*)?)?(\d{1,2})\/(\d{1,2})\/(\d{4})(?!\d)/g
 const iso=(d,m,y)=>[y,('0'+m).slice(-2),('0'+d).slice(-2)].join('-')
 for(const m of norm.matchAll(re)){
  const [,a,b,c,d,e,f]=m
  const values=[iso(d,e,f)]
  if(a)values.unshift(iso(a,b||e,c||f))
  out.push({values,prefix:norm.slice(0,m.index),literal:m[0]})
 }
 return out
}
function checkDates(body,text,alert,missing,facts){
 const source=dates(body),all=source.flatMap(x=>x.values),periods=source.filter(x=>x.values.length===2)
 const deadline=source.find(x=>/hạn|trước/.test(x.prefix.split(';').at(-1))&&x.values.length===1)
 const seen=new Set()
 let section=''
 text.split('\n').forEach((line,i)=>{
  const h=line.match(/^[ #*]*([A-E])[.)]/)
  if(h)section=h[1]
  for(const item of dates(line)){
   const part=item.prefix.split(/[;!?]/).at(-1)
   const context=/(hiện tại|hôm nay|ngày kiểm tra|ngày rà soát|cảnh báo|ví dụ|minh họa|thời điểm kiểm tra)/.test(part)
   const assigned=/(hạn(?: mới| nộp| gửi| trả lời| cuối)?|ngày ban hành|ban hành ngày|phát hành ngày|gửi trước|trước(?=\s*\d{1,2}:)|gia hạn|ấn định|ngày ký)[^;()\d]{0,28}(?:\d{1,2}:\d\d\s*(?:ngày\s*)?)?$/.test(part)
   const explanation=section==='E'&&/đã (?:qua|hết hạn).*?(?:tại|ở) thời điểm\s*(?:ngày\s*)?$/.test(part)
   const outside=section!=='A'&&(context||explanation)&&!assigned
   const where='Dòng '+(i+1)+(section?' · '+section:'')
   if(outside){facts.push(where+' · giải thích '+item.literal);continue}
   const v=item.values
   v.forEach(x=>seen.add(x))
   if(v.length===2&&periods.length){
    if(!periods.some(p=>p.values.join()===v.join()))alert('DATE-RANGE',periods.map(p=>p.literal).join(', '),item.literal,where,'Khoảng ngày thay đổi')
   }else if(assigned&&/ngày ban hành|ban hành ngày|phát hành ngày|ngày ký/.test(part)&&!body.includes('ngày ban hành')){
    alert('DATE-ISSUE','Chưa cấp',item.literal,where,'Ngày ban hành hoặc ký tự bổ sung')
   }else if(assigned&&deadline&&v.at(-1)!==deadline.values[0]){
    alert('DATE-DUE',deadline.literal,item.literal,where,'Hạn khác nguồn')
   }else if(v.some(d=>!all.includes(d))){
    alert('DATE-EXTRA',all.join(', '),item.literal,where,'Ngày ngoài phạm vi nguồn')
   }
  }
 })
 if(section&&all.some(d=>!seen.has(d)))missing.push('Đối chiếu lại mốc kỳ và hạn')
}
function checkRates(body,text,alert,missing,facts){
 const rows=[...body.matchAll(/\b([ABC]) (\d+)\/(-?\d+|chưa biết)/g)]
 if(rows.length!==3){missing.push('Kiểm tra bảng nguồn hoặc trùng dòng');return}
 const rate=(a,b)=>Math.floor((a*2000+b)/(2*b))/10
 const pairs=rows.map(([,id,b,a])=>({id,a:Number(a),b:Number(b)}))
 const total=pairs.reduce((t,r)=>({a:t.a+r.a,b:t.b+r.b}),{a:0,b:0})
 const conflict=body.match(/tổng hoàn thành (\d+)/i)
 const valid=Number.isFinite(total.a)&&total.b>0&&!pairs.some(r=>r.a<0||r.a>0&&!r.b)&&!conflict
 const weighted=valid?rate(total.a,total.b):null
 const expected=pairs.filter(r=>r.b&&r.a>=0).map(r=>rate(r.a,r.b))
 if(valid){expected.push(weighted);facts.push('Tính lại '+total.a+'/'+total.b+' → '+weighted+'%')}
 if(conflict&&!/mâu thuẫn|lệch|treo/i.test(text))alert('SUM-CONFLICT',total.a,conflict[1],'Toàn bài','Kiểm tra tổng mâu thuẫn',true)
 const lines=text.split('\n')
 const seen=new Set()
 for(const r of pairs){
  const line=lines.find(v=>new RegExp('^\\s*\\|?\\s*(?:Tổ )?'+r.id+'[\\t |]+\\d','i').test(v))
  if(!line){missing.push('Dòng '+r.id);continue}
  const nums=line.match(/-?\d+/g)||[]
  if(+nums[0]!==r.b||Number.isFinite(r.a)&&+nums[1]!==r.a)missing.push('Số gốc '+r.id)
  if(!Number.isFinite(r.a)&&/30\s*[|/\t ]+\s*0\b/.test(line))alert('NULL-ZERO','Chưa biết',0,'Tổ '+r.id,'Gán 0 cho ô thiếu',true)
  if(r.b&&r.a>=0)facts.push(r.id+' '+r.b+'/'+r.a+' → '+rate(r.a,r.b)+'%')
 }
 lines.forEach((line,i)=>{
  for(const m of line.matchAll(/(\d+(?:[.,]\d+)?)\s*[%％]/g)){
   const before=line.slice(0,m.index),value=Number(m[1].replace(',','.'))
   if(value===100&&/(?:×|\*|x)\s*$/i.test(before))continue
   const where='Dòng '+(i+1)
   const org=before.match(/^\s*\|?\s*(?:Tổ )?([ABC])[\t |]+\d/i)
   const r=org&&pairs.find(x=>x.id===org[1].toUpperCase())
   const mean=/trung bình (?:cộng|đơn)/i.test(before)
   const general=/tổng(?! phụ)|toàn đơn vị|tỷ lệ chung|tỷ lệ tổng hợp/i.test(before)||/^\s*(?:tỷ lệ|đạt)\s*(?:hoàn thành|đạt)?\s*[:=]?\s*$/i.test(before)
   if(mean&&!general){facts.push(where+' · trung bình đơn cần đọc ngữ cảnh');continue}
   if(!valid&&!r&&!general&&!conflict&&/tổng phụ|hai tổ|S1-[A-C],[A-C]/i.test(before)){
    const subset=pairs.filter(x=>Number.isFinite(x.a)&&x.a>=0&&new RegExp('\\b'+x.id+'\\b').test(before))
    const b=subset.reduce((n,x)=>n+x.b,0),a=subset.reduce((n,x)=>n+x.a,0)
    if(!b)missing.push('Xác định phạm vi tổng phụ')
    else if(value!==rate(a,b))alert('RATE-PART',rate(a,b),m[0],where,'Tỷ lệ tổng phụ sai')
    else facts.push('Tổng phụ '+a+'/'+b+' → '+value+'%')
    continue
   }
   if(r&&(!r.b||!Number.isFinite(r.a)||r.a<0)||general&&!valid){
    alert('RATE-BLOCK','Chưa có cơ sở',m[0],where,'Tỷ lệ thiếu cơ sở',true);continue
   }
   if(!/^[0-9]+[.,]\d$/.test(m[1]))alert('RATE-FORMAT','Một chữ số thập phân',m[0],where,'Kiểm tra làm tròn')
   const target=r?[rate(r.a,r.b)]:general?[weighted]:expected
   if(!target.includes(value))alert(general?'RATE-TOTAL':'RATE-VALUE',target.join(' / '),m[0],where,'Kiểm tra tỷ lệ theo phạm vi',general)
   seen.add(value)
  }
 })
 if(valid&&!seen.has(weighted))missing.push('Tỷ lệ tổng '+weighted+'%')
}
