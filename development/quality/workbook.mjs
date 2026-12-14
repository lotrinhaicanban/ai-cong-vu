import {Workbook,SpreadsheetFile} from '@oai/artifact-tool';
import fs from 'node:fs/promises';
const read=async file=>JSON.parse(await fs.readFile(file+'.json','utf8'));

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
const sk=await read('skills'),rows=await read('cases'),plat=await read('platforms'),n=rows.length+5;
sheet('HUONG_DAN','Kiểm định nội bộ',['Mục','Cách dùng'],[28,85],[['01   Phạm vi','Chỉ đếm prompt Professional. 503 mục gồm các nhóm theo dõi riêng, không cộng thành số lần chạy.'],['02   Bằng chứng','Phiếu gốc ngoài Git. Chỉ nhập mã và trạng thái đã duyệt, không dán nội dung AI.'],['03   Cổng','Không phát hành từ bảng này. SK04 tiếp tục khóa.']]);
sheet('SKILLS','Năm ứng viên',['Mã','Mục đích','Đầu vào','Đầu ra'],[14,28,40,40],sk.map(s=>[s.id,s.name,s.inputs,s.output]));
sheet('VERSIONS','Phiên bản',['Mã','Toolkit','Ứng viên','Core SHA-256','ZIP SHA-256'],[14,24,18,48,48],sk.map(s=>[s.id,s.current,s.version,s.core,s.archive]));
sheet('PLATFORMS','Bề mặt sản phẩm',['Tên','Cơ chế','Điều kiện','Thử thực'],[26,40,60,20],plat.map(s=>[s.name,s.native,s.account,s.actual]));
sheet('TEST_CASES','Danh mục ca',['ID','Skill','Phiên bản','Nền tảng','Phương thức','Trạng thái'],[60,16,18,20,24,19],rows.map(r=>[r.id,r.skill,r.version,r.platform,r.method,r.status]));
const blank=n=>Array.from({length:40},()=>Array(n).fill(''));
sheet('TEST_RUNS','Nhập mã lượt',['Run ID','Skill','Phiên bản','Case ID','Kết quả'],[24,16,17,62,22],blank(5));
sheet('EVIDENCE','Chỉ mục bằng chứng',['Run ID','SHA-256 phản hồi','Mã người chấm'],[30,74,28],blank(3));
sheet('FINDINGS','Giới hạn',['Skill','Vấn đề','Hành động'],[18,48,54],sk.map(s=>[s.id,s.limit,'Giữ draft, chuyển người phụ trách']));
sheet('ACCEPTANCE','Cổng phát hành',['Skill','G01','G02','G03','G04','G05','G06','G07','Cảnh báo'],[15,17,17,17,17,17,17,17,25],sk.map(s=>[s.id,'Đối soát','Chờ','Chờ','Mẫu','Chờ','Chờ','Chờ','']));
sheet('DASHBOARD','Prompt Professional',['Skill','Chuẩn bị','Đã chấm','NOT RUN','Đối chiếu'],[20,22,22,22,27],sk.map(s=>[s.id,'','','','']));
sheet('KIEM_TRA','Cảnh báo nhập liệu',['Run ID','Trùng','Bằng chứng','Phiên bản'],[28,24,32,35],blank(4));
function f(name,addr,expr){
 const cell=wb.worksheets.getItem(name).getRange(addr);
 cell.setNumberFormat('General');cell.formulas=[['='+expr]];
}
const target=await read('counts');
for(let i=6;i<=10;i++){
 const cond='TEST_CASES!C6:C'+n+',B'+i+',TEST_CASES!F6:F'+n+',"prompt"';
 f('DASHBOARD','C'+i,'COUNTIFS('+cond+')');
 f('DASHBOARD','D'+i,'COUNTIFS(TEST_RUNS!C6:C45,B'+i+',TEST_RUNS!F6:F45,"PASS")+COUNTIFS(TEST_RUNS!C6:C45,B'+i+',TEST_RUNS!F6:F45,"FAIL")');
 f('DASHBOARD','E'+i,'COUNTIFS('+cond+',TEST_CASES!G6:G'+n+',"NOT RUN")');
 f('DASHBOARD','F'+i,'IF(C'+i+'='+target[sk[i-6].id]+',"Khớp","Lệch")');
 f('ACCEPTANCE','J'+i,'IF(COUNTIF(C'+i+':I'+i+',"PASS")=7,"Chờ quyết định","Chưa đủ")');
}
for(let i=6;i<=45;i++){
 const id='TEST_RUNS!B'+i;
 f('KIEM_TRA','B'+i,'IF('+id+'="","",'+id+')');
 const put=(c,v)=>f('KIEM_TRA',c+i,'IF(B'+i+'="","",'+v+')');
 put('C','IF(COUNTIF(TEST_RUNS!B6:B45,B'+i+')>1,"Trùng","OK")');
 put('D','IF(COUNTIFS(EVIDENCE!B6:B45,B'+i+',EVIDENCE!C6:C45,"<>",EVIDENCE!D6:D45,"<>")=1,"Rà hash","Thiếu")');
 put('E','IF(COUNTIFS(TEST_CASES!B6:B'+n+',TEST_RUNS!E'+i+',TEST_CASES!D6:D'+n+',TEST_RUNS!D'+i+',TEST_CASES!C6:C'+n+',TEST_RUNS!C'+i+')=1,"Khớp","Sai phiên bản")');
}
await (await SpreadsheetFile.exportXlsx(wb)).save('samples/quality.xlsx');
