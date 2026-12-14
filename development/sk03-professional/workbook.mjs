import {Workbook,SpreadsheetFile} from '@oai/artifact-tool';
import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
const d=JSON.parse(await fs.readFile('trace.json','utf8'));
const wb=Workbook.create();
const literal=s=>/^[\s\u200b]*[=+@-]/.test(s)?"'"+s:s;
for(const s of ['=1',' +1','-1','@SUM','\t=1'])assert(literal(s).startsWith("'"));
function sheet(name,title,heads,widths,rows){
 const s=wb.worksheets.add(name), end=String.fromCharCode(65+heads.length);
 const range=a=>s.getRange(a);
 s.showGridLines=false;
 range('A1').format.columnWidth=2;
 widths.forEach((w,j)=>s.getCell(1,j+1).format.columnWidth=w);
 const all=range('B2:'+end+(5+rows.length));
 all.format.font={name:'Arial',size:11,color:'#173955'};
 all.format.verticalAlignment='center';
 range('B2:'+end+'2').merge();
 range('B2').values=[[title+'   /   DỰ THẢO ĐÀO TẠO']];
 range('B2').format.font={name:'Arial',bold:true,size:15,color:'#106760'};
 range('B3:'+end+'3').merge();
 range('B3').values=[['Giả lập   •   Đối chiếu bản gốc trước khi duyệt']];
 const h=range('B5:'+end+'5');
 h.values=[heads];h.format.fill='#173955';
 h.format.font={name:'Arial',size:10,bold:true,color:'#FFFFFF'};
 rows.forEach((row,i)=>{
  const r=range('B'+(6+i)+':'+end+(6+i));
  r.values=[row.map(literal)];r.format.wrapText=true;r.format.rowHeight=54;
  if(i%2===0)r.format.fill='#E4F4F2';
 });
 return s;
}
sheet('HUONG_DAN','Theo dõi công việc',['Bước','Thao tác'],[27,89],[
 ['01   Nguồn','So mã, phiên bản và SHA-256 với sources.json. Đoạn D tự đánh số, P là trang PDF.'],
 ['02   Nhiệm vụ','Lọc theo chủ trì. Hạn gốc luôn ở cột F. Ngày mốc không thay thế chữ “trước”.'],
 ['03   Truy vết','Tìm mã vị trí. Khớp chữ chỉ xác nhận trích dẫn, không xác minh ý nghĩa.'],
 ['04   Duyệt','Xử lý cảnh báo, giữ riêng số liệu khác nhau. Chưa đánh giá hoàn thành.']]);
sheet('DANH_MUC_NGUON','Kiểm kê',['Nguồn','Tên','Loại','Bản','Số vị trí','Đọc','Thiếu','SHA-256'],[15,30,13,13,15,24,18,42],
 Object.values(d.catalog).map(r=>[r.id,r.name,r.type,r.version,String(r.actual),r.status,r.missing.join(', '),r.sha256]));
const t=sheet('NHIEM_VU','Việc cần theo dõi',[...d.fields,'Ngày mốc','Nguồn'],[12,23,19,19,24,18,19,17,21,17,17,15],d.tasks.map(row=>[...row,'',row[7].slice(0,3)]));
t.getRange('L6').values=[[new Date('2026-12-20T00:00:00Z')]];
t.getRange('L6').setNumberFormat('dd/mm/yyyy');
sheet('TRUY_VET','Chứng cứ',['Ý','Diễn đạt','Vị trí','Nguyên văn','Trạng thái'],[12,48,20,48,25],d.claims.map(r=>[...r,'Khớp chữ · chờ duyệt']));
sheet('MAU_THUAN','Đợt A',['Vị trí','Nội dung','Xử lý'],[25,40,50],d.claims.filter(r=>['K1','K4'].includes(r[0])).map(r=>[r[2],r[1],'Chờ xác nhận, không cộng']));
const k=sheet('KIEM_TRA','Cảnh báo',['Việc','Chủ trì','Thời hạn','Tham chiếu'],[20,26,26,36],d.tasks.map(r=>[r[0],'','','']));
for(let i=6;i<=8;i++){
 for(const [a,b] of [['C','D'],['D','F']]){
 const v='NHIEM_VU!'+b+i;
 k.getRange(a+i).formulas=[['=IF(OR(TRIM('+v+')="",'+v+'="Chưa xác định"),"Thiếu","Có ghi")']];
 }
 const id='NHIEM_VU!M'+i,loc='NHIEM_VU!I'+i;
 k.getRange('E'+i).formulas=[['=IF(AND(COUNTIF(DANH_MUC_NGUON!B6:B11,'+id+')=1,LEFT('+loc+',3)='+id+',COUNTIF(TRUY_VET!D6:D12,'+loc+')=1),"Có tham chiếu","Kiểm nguồn")']];
}
await (await SpreadsheetFile.exportXlsx(wb)).save('samples/tasks.xlsx');
