import {Workbook,SpreadsheetFile} from '@oai/artifact-tool';
import fs from 'node:fs/promises';
const read=async file=>JSON.parse(await fs.readFile(file+'.json','utf8'));
const rows=await read('samples/findings'),rules=await read('registry'),legal=await read('legal'),pins=await read('pins');
 const wb=Workbook.create();
 const safe=v=>{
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
  r('B2').values=[['SK05   /   '+title+'   •   DỰ THẢO ĐÀO TẠO']];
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
sheet('HUONG_DAN','Sổ kiểm kỹ thuật',['Bước','Thao tác'],[25,96],[
 ['01   Tài liệu','So mã và SHA-256. Các phát hiện là ảnh chụp tại lúc kiểm.'],
 ['02   Phạm vi','L02 và L03 tham chiếu bản ký. QA chỉ dùng cho đào tạo.'],
 ['03   Duyệt','Lọc theo trạng thái. Mọi mục còn mở phải được người phụ trách rà lại. Không suy hợp pháp từ tổng số.']]);
sheet('DANH_MUC_VAN_BAN','Nguồn mẫu',['Mã nguồn','SHA-256'],[30,86],Object.entries(pins).filter(([k])=>k.includes('/fixtures/')).map(([k,v])=>[k.split('/').pop(),v]));
sheet('CAN_CU','Căn cứ',['Mã','Văn bản','Vị trí','Nội dung','Hiệu lực'],[14,25,34,40,39],[...legal.map(r=>[r.id,r.number,r.section,r.summary,r.status]),['QA','Nội bộ','Mẫu thử','Rà hiển thị và giới hạn','Không phải pháp luật']]);
sheet('QUY_TAC','Quy tắc',['Mã','Ánh xạ','Căn cứ','Yêu cầu','Phương pháp','Hướng sửa'],[20,20,15,38,23,38],rules.map(r=>[r.id,r.legacy,r.basis,r.requirement,r.method,r.fix]));
sheet('PHAT_HIEN','Phát hiện',['Mã','Quy tắc','Nguồn','Vị trí','Quan sát','Trạng thái','Căn cứ','Xử lý'],[12,18,19,24,44,26,14,16],rows.map(r=>[r.id,r.rule,r.source,r.location,r.observed,r.status,r.basis,'Mở']));
sheet('BANG_CHUNG','Chứng cứ',['Mã','SHA-256','Bằng chứng','Phương pháp','Hướng sửa'],[12,46,51,27,34],rows.map(r=>[r.id,r.sha,r.evidence,r.method,r.fix]));
const states=['ĐẠT','KHÔNG ĐẠT','CẦN XÁC NHẬN','CHƯA KIỂM CHỨNG','KHÔNG ÁP DỤNG'];
sheet('TONG_HOP','Theo trạng thái',['Trạng thái','Số dòng','Diễn giải'],[32,18,65],states.map(s=>[s,'','Chỉ đếm phát hiện, không chấm điểm văn bản']));
sheet('KIEM_TRA','Kiểm liên kết',['Mã','Mã quy tắc','Căn cứ','Chứng cứ','Theo dõi'],[14,25,23,24,32],rows.map(r=>[r.id,'','','','']));
function formula(name,addr,expr){
 const cell=wb.worksheets.getItem(name).getRange(addr);
 cell.setNumberFormat('General'); cell.formulas=[['='+expr]];
}
const n=rows.length+5;
states.forEach((s,j)=>formula('TONG_HOP','C'+(6+j),'COUNTIF(PHAT_HIEN!G6:G'+n+',B'+(6+j)+')'));
for(let i=6;i<=n;i++){
 const f='PHAT_HIEN!';
 formula('KIEM_TRA','C'+i,'IF(COUNTIF(QUY_TAC!B6:B'+(rules.length+5)+','+f+'C'+i+')=1,"Có mã","Sai mã")');
 formula('KIEM_TRA','D'+i,'IF(COUNTIF(CAN_CU!B6:B11,'+f+'H'+i+')=1,"Có nguồn","Thiếu")');
 formula('KIEM_TRA','E'+i,'IF(AND(BANG_CHUNG!B'+i+'=B'+i+',LEN(BANG_CHUNG!D'+i+')>0,LEN(BANG_CHUNG!C'+i+')=64),"Có ghi","Thiếu")');
 formula('KIEM_TRA','F'+i,'IF(AND('+f+'G'+i+'="KHÔNG ĐẠT",'+f+'I'+i+'<>"Đóng"),"Lỗi chưa xử lý","Xem trạng thái")');
}
await (await SpreadsheetFile.exportXlsx(wb)).save('samples/kiem-tra.xlsx');
