import {Workbook,SpreadsheetFile} from '@oai/artifact-tool';
import fs from 'node:fs/promises';
const read=async file=>JSON.parse(await fs.readFile(file+'.json','utf8'));

 const wb=Workbook.create();
 const safe=v=>{
  if(typeof v==='number')return v;
  if(v===null)return '';
  if(/^[\s\p{Cf}\p{M}]*[=+@−-]|[\p{Cc}\p{Cf}]/u.test(v.normalize('NFKC')))return 'Chữ gốc · '+v;
  return v;
 };
 function sheet(name,title,headers,widths,rows){
  const s=wb.worksheets.add(name), end=String.fromCharCode(65+headers.length);
  const r=a=>s.getRange(a);
  s.showGridLines=false;
  r('A1').format.columnWidth=2;
  widths.forEach((w,j)=>s.getCell(1,j+1).format.columnWidth=w);
  const all=r('B2:'+end+(5+rows.length));
  all.format.font={name:'Arial',size:11,color:'#153854'};
  all.format.verticalAlignment='center';
  all.setNumberFormat('@');
  r('B2:'+end+'2').merge();
  r('B2').values=[['AI CÔNG VỤ   /   '+title+'   •   DỰ THẢO ĐÀO TẠO']];
  r('B2').format.font={name:'Arial',size:15,bold:true,color:'#106760'};
  r('B3:'+end+'3').merge();
  r('B3').values=[['Chữ giả lập   /   Chưa duyệt   /   Không dùng làm hồ sơ thật']];
  const h=r('B5:'+end+'5');h.values=[headers];h.format.fill='#173955';
  h.format.font={name:'Arial',size:10,bold:true,color:'#FFFFFF'};
  rows.forEach((row,i)=>{
   const a=r('B'+(6+i)+':'+end+(6+i));
   a.values=[row.map(safe)];a.format.wrapText=true;a.format.rowHeight=57;
   if(i%2===0)a.format.fill=name==='CANH_BAO'?'#FFF1D4':'#E4F4F2';
  });
 }
const d=await read('samples/dry');
sheet('API_PLANS','Kế hoạch OpenAI',['Mã','Bản','Phân loại','Trạng thái'],[24,18,38,23],d.rows.map(r=>[r.id,r.version,r.classification,r.state]));
sheet('API_RUNS','Chưa chạy API',['Run ID','Model','Request ID','Trạng thái'],[26,30,36,24],[['','','','NOT RUN']]);
sheet('BATCHES','Chưa gửi Batch',['Batch ID','Trạng thái','Ghi chú'],[32,20,54],[['','PLAN','Đợi smoke và phê duyệt riêng']]);
sheet('COSTS','Dự toán USD',['Nhóm','Ca','Request','Token vào','Ước tính','Dự phòng'],[25,13,16,20,21,21],d.quotes.map(q=>[q.mode,q.cases,q.requests,q.input_tokens,q.estimate_usd,q.reserve_usd]));
sheet('EVALUATIONS','Đối soát',['Nhóm','Số ca','Ghi chú'],[35,18,52],Object.keys(d.groups).map(k=>[k,'','Theo kế hoạch, không phải kết quả']));
sheet('FREE_VERIFICATION','ChatGPT Free',['Ca','Lượt','Trạng thái','Ghi nhận'],[20,13,25,75],d.pending.map(r=>[r.id,r.run,r.status,r.note]));
sheet('REVIEW_QUEUE','Chờ bằng chứng',['Ca','Trạng thái','Yêu cầu'],[23,30,55],d.pending.map(r=>[r.id,r.status,'Nhập nguyên văn, model và thông tin phiên']));
Object.keys(d.groups).forEach((k,i)=>{let r=wb.worksheets.getItem('EVALUATIONS').getRange('C'+(6+i));r.setNumberFormat('0');r.formulas=[['=COUNTIF(API_PLANS!D6:D'+(5+d.rows.length)+',B'+(6+i)+')']]});
wb.worksheets.getItem('COSTS').getRange('C6:E8').setNumberFormat('0');
wb.worksheets.getItem('COSTS').getRange('F6:G8').setNumberFormat('0.000000');
await (await SpreadsheetFile.exportXlsx(wb)).save('samples/automation.xlsx');
