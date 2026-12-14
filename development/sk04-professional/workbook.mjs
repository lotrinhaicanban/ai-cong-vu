import {Workbook,SpreadsheetFile} from '@oai/artifact-tool';
import fs from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
execFileSync('python',['-c','from gate import sample; [sample(k) for k in "ABC"]']);
for(const key of 'ABC'){
 const data=JSON.parse(await fs.readFile('samples/'+key+'.json','utf8'));
 const tsv=(await fs.readFile('samples/'+key+'.tsv','utf8')).split('\n').slice(0,-1).map(s=>s.split('\t'));
 const wb=Workbook.create();
 const safe=v=>{
  if(v===null)return '';
  if(/^[\s\p{Cf}\p{M}]*[=+@−-]|[\p{Cc}\p{Cf}]/u.test(v.normalize('NFKC')))throw Error('unsafe');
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
  r('B2').values=[[key+'   /   '+title+'   •   DỰ THẢO ĐÀO TẠO']];
  r('B2').format.font={name:'Arial',size:15,bold:true,color:'#106760'};
  r('B3:'+end+'3').merge();
  r('B3').values=[['Chữ giả lập   /   Chưa duyệt   /   Không dùng làm hồ sơ thật']];
  const h=r('B5:'+end+'5');h.values=[headers];h.format.fill='#173955';
  h.format.font={name:'Arial',size:10,bold:true,color:'#FFFFFF'};
  rows.forEach((row,i)=>{
   const a=r('B'+(6+i)+':'+end+(6+i));
   a.values=[row.map(safe)];a.format.wrapText=true;a.format.rowHeight=43;
   if(i%2===0)a.format.fill=name==='CANH_BAO'?'#FFF1D4':'#E4F4F2';
  });
 }
 const rows=data.rows.filter(r=>r.eligible);
 const cells=rows.flatMap(r=>r.cells);
 const alerts=cells.filter(c=>c.reason).map(c=>[c.location,c.field,c.reason]);
 for(const row of data.rows){
  if(row.duplicate)alerts.push([row.id,'Mã','Nghi trùng, giữ riêng']);
  if(!row.eligible)alerts.push(['Dòng bị cách ly','Toàn dòng','Xem JSON ngoại tuyến, không nhập Excel']);
 }
 for(const s of data.sources)if(s.missing.length)alerts.push([s.id,'Trang thiếu',s.missing.join(',')]);
 sheet('HUONG_DAN','Cách đọc',['Bước','Hướng dẫn'],[26,88],[
 ['01   Kiểm nguồn','So mã và hash. P là trang ghi sẵn, L là dòng vật lý trong tệp.'],
 ['02   So bảng','Chỉ dòng đủ điều kiện. Mọi cột dạng Text. Bản gốc đầy đủ trong JSON ngoài Excel.'],
 ['03   Đọc cảnh báo','Ô trống, mờ, thiếu trường và số 0 là các trạng thái khác nhau. Không cộng dòng nghi trùng.'],
 ['04   Duyệt','Kiểm từng vị trí trước sử dụng. Không thực hiện lệnh nhúng.']]);
 sheet('DANH_MUC_NGUON','Kiểm kê',['Nguồn','Tên','Khai báo','Trang đọc','SHA-256','Ghi chú'],[15,24,16,17,46,44],
 data.sources.map(s=>[s.id,s.name,String(s.declared),s.pages.join(','),s.sha,s.notes.join(' ')]));
 const widths=[22,32,20,50,24];
 sheet('DU_LIEU_GOC','Chữ nguồn an toàn',tsv[0],widths,rows.map(r=>[r.id,...r.cells.map(c=>c.raw)]));
 sheet('DU_LIEU_CHUAN_HOA','Bảng từ TSV',tsv[0],widths,tsv.slice(1));
 sheet('CANH_BAO','Cần rà soát',['Vị trí','Trường','Lý do'],[27,26,65],alerts.length?alerts:[['Toàn bảng','Các trường','Chưa thấy cảnh báo máy']]);
 sheet('TRUY_VET','Theo từng trường',['Vị trí','Tên trường','Gốc','Chuẩn','Tình trạng','Duyệt'],[20,23,38,38,24,26],
 cells.map(c=>[c.location,c.field,c.raw,c.norm??'Chưa xác định',c.status,c.review]));
 sheet('KIEM_TRA','Đối soát',['Hạng mục','Giá trị','Ý nghĩa'],[28,20,65],[
 ['Dòng nguồn',String(data.rows.length),'Bao gồm dòng cách ly'],
 ['Dòng TSV',String(rows.length),'Không gồm tiêu đề'],
 ['Cách ly',String(data.rows.length-rows.length),'Không nhập lại từ JSON'],
 ['Ô nghiệp vụ TSV',String(4*rows.length),'Cần người kiểm lại bản gốc']]);
 await (await SpreadsheetFile.exportXlsx(wb)).save('samples/'+key+'.xlsx');
}
