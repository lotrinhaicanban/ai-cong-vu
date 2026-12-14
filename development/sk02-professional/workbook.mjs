import {Workbook,SpreadsheetFile} from '@oai/artifact-tool';
import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
const labels=['Kế hoạch','Hoàn thành','Còn lại','Tỷ lệ hoàn thành','Đúng hạn','Trễ hạn','Tỷ lệ đúng hạn','Tỷ lệ trễ hạn','Hoàn thành kỳ trước','Chênh lệch có dấu','Độ lớn chênh lệch','Tăng trưởng','Bình quân theo kế hoạch'];
const names=['BAO_CAO','TONG_HOP','DU_LIEU_NGUON','KIEM_TRA','TRUY_VET','HUONG_DAN'];
const pale='#E6F1F6', navy='#173955';
const literal=s=>/^[\s\u200b]*[=+@-]/.test(s)?"'"+s:s;
for(const s of ['=1',' +1','-1','@SUM','\t=1'])assert(literal(s).startsWith("'"));
for(const f of JSON.parse(await fs.readFile('fixtures.json','utf8'))){
 assert(f.permitted===true && f.unit==='tài liệu' && /^[0-9-]{10}$/.test(f.start) && /^[0-9-]{10}$/.test(f.end));
 const wb=Workbook.create();
 const sheets=names.map(name=>wb.worksheets.add(name));
 const [out,b,src,checks,trace,guide]=sheets;
 const n=f.rows.length,last=n+5;
 const range=(sheet,address)=>sheet.getRange(address);
 const set=(s,a,v)=>{range(s,a).values=[[typeof v==='string'?literal(v):v]]};
 const formula=(s,a,v)=>{range(s,a).formulas=[['='+v]]};
 const titles=[f.title,'Tổng hợp số liệu','Số liệu giả lập','Đối chiếu độc lập','Công thức và nguồn','Cách đọc báo cáo'];
 const heads=[['Chỉ tiêu','Kết quả','Đơn vị'],['Chỉ tiêu','Giá trị','Đơn vị'],['Mã','Tổ','Từ ngày','Đến ngày','Kế hoạch','Hoàn thành','Đúng hạn','Kỳ trước','Tỷ lệ','Kiểm dòng'],['Phép kiểm','Kết quả'],['Chỉ tiêu','Cách tính','Vị trí nguồn'],['Bước','Hướng dẫn']];
 const widths=[[31,17,15],[31,17,15],[19,14,15,15,15,17,15,14,14,20],[32,28],[32,46,48],[27,98]];
 for(const [i,s] of sheets.entries()){
   const end=String.fromCharCode(65+heads[i].length);
   s.showGridLines=false;
   const r=range(s,'B2:'+end+Math.max(19,last));
   r.format.font={name:'Arial',size:10,color:navy};r.format.verticalAlignment='center';r.format.rowHeight=14;
   range(s,'A1').format.columnWidth=2;
   widths[i].forEach((w,j)=>s.getCell(1,j+1).format.columnWidth=w);
   set(s,'B2',titles[i]);set(s,'B3',names[i]);set(s,'A5','x');
   range(s,'A5').format.font={color:'#BBD0DB',size:10,name:'Arial'};
   const title=range(s,'B2:'+end+'2');
   title.format.font={name:'Arial',size:14,bold:true,color:navy};title.format.rowHeight=24;
   title.format.borders={bottom:{style:'thin',color:'#74ADBB'}};
   const h=range(s,'B5:'+end+'5');h.values=[heads[i]];h.format.fill=navy;
   h.format.font={name:'Arial',size:10,bold:true,color:'#FFFFFF'};h.format.horizontalAlignment='center';h.format.rowHeight=20;
 }
 const traceRows=JSON.parse(await fs.readFile('samples/'+f.id+'.json','utf8')).trace;
 const addr=c=>'DU_LIEU_NGUON!'+c+'6:'+c+last;
 const sum=c=>'IF(AND(COUNT('+addr(c)+')='+n+',COUNTIF('+addr('K')+',"Kiểm lại")=0),SUM('+addr(c)+'),"Thiếu hoặc sai")';
 const div=(a,d)=>'IF(COUNT('+a+','+d+')<2,"Thiếu",IF('+d+'=0,"Không áp dụng",ROUND('+a+'/'+d+'*100,1)/100))';
 const diff=(a,d)=>'IF(COUNT('+a+','+d+')=2,'+a+'-'+d+',"Thiếu")';
 const forms=[sum('F'),sum('G'),diff('C6','C7'),div('C7','C6'),sum('H'),diff('C7','C10'),div('C10','C7'),div('C11','C7'),sum('I'),diff('C7','C14'),'IF(COUNT(C15)=1,ABS(C15),"Thiếu")',div('C15','C14'),
 'IF(COUNT(C6:C7)<2,"Thiếu",IF(C6=0,"Không áp dụng",ROUND(SUMPRODUCT('+addr('F')+','+addr('J')+')/C6*100,1)/100))'];
 for(const [i,row] of f.rows.entries()){
   const k=i+6;
   for(const [j,v] of [row.source,row.team,new Date(f.start),new Date(f.end),row.plan,row.done,row.timely,row.prior].entries())set(src,String.fromCharCode(66+j)+k,v);
   formula(src,'J'+k,'IF(COUNT(F'+k+':G'+k+')<2,"Thiếu",IF(F'+k+'=0,"Không áp dụng",G'+k+'/F'+k+'))');
   const badKey='OR(B@="",C@="",COUNTIF(B$6:B$'+last+',B@)<>1,COUNTIF(C$6:C$'+last+',C@)<>1,D@<>DATE('+f.start.replaceAll('-',',')+'),E@<>DATE('+f.end.replaceAll('-',',')+'))';
   const invalid='OR('+badKey+',MIN(F@:I@)<0,AND(COUNT(F@:G@)=2,G@>F@),AND(COUNT(G@:H@)=2,H@>G@),SUMPRODUCT(--(F@:I@<>INT(F@:I@)))>0)';
   formula(src,'K'+k,('IF(COUNT(F@:I@)<>COUNTA(F@:I@),"Kiểm lại",IF('+invalid+',"Kiểm lại",IF(COUNT(F@:I@)<4,"Thiếu","Đủ cặp")))').replaceAll('@',String(k)));
 }
 range(src,'D6:E'+last).setNumberFormat('dd/mm/yyyy');range(src,'J6:J'+last).setNumberFormat('0.0%');
 range(src,'F6:I'+last).format.fill='#FFF1CA';range(src,'J6:J'+last).format.fill=pale;
 range(src,'K6:K'+last).conditionalFormats.addCustom('K6<>"Đủ cặp"',{fill:'#FFD1C8'});
 for(const [i,label] of labels.entries()){
   const k=i+6;
   set(b,'B'+k,label);formula(b,'C'+k,forms[i]);set(b,'D'+k,traceRows[i].unit);
   for(const c of 'BCD')formula(out,c+k,'TONG_HOP!'+c+k);
   for(const s of [out,b]){
     range(s,'C'+k).setNumberFormat(traceRows[i].unit==='%'?'0.0%':'#,##0');
     range(s,'C'+k).format.horizontalAlignment='right';
     if(i%2===0)range(s,'B'+k+':D'+k).format.fill=pale;
   }
   set(trace,'B'+k,label);set(trace,'C'+k,traceRows[i].formula);set(trace,'D'+k,'DU_LIEU_NGUON B6:I'+last+' / TONG_HOP C'+k);
 }
 set(out,'C3',f.start+' đến '+f.end);
 set(out,'B20','DỰ THẢO ĐÀO TẠO');set(out,'B21','Đơn vị A giả lập');
 set(src,'B'+(last+2),'Tổng nguồn');set(src,'G'+(last+2),f.reported);
 set(checks,'B6','Dòng cần kiểm');formula(checks,'C6','COUNTIF('+addr('K')+',"<>Đủ cặp")');
 set(checks,'B7','Lệch tổng hoàn thành');formula(checks,'C7',diff('TONG_HOP!C7','DU_LIEU_NGUON!G'+(last+2)));
 set(checks,'B8','Kết quả rà soát');formula(checks,'C8','IF(AND(C6=0,C7=0),"Khớp tổng","Cần đối chiếu")');
 range(checks,'C8').conditionalFormats.addCustom('C8="Cần đối chiếu"',{fill:'#FFD1C8'});
 const info=[['Phạm vi','Dữ liệu giả lập của Đơn vị A. Đếm tài liệu số hóa theo từng tổ độc lập.'],['Kỳ trước',f.prev+' đến '+f.until],['Nguồn','fixtures.json / '+f.id+'. Mỗi dòng là số phát sinh cả kỳ, không gồm lũy kế.'],['Thời hạn','Chỉ tính trong số đã hoàn thành. Mỗi tài liệu có phân loại đúng hoặc trễ hạn.'],['Đối chiếu','Kiểm KIEM_TRA trước khi đọc báo cáo. Chênh lệch tổng phải bằng 0.'],['Giới hạn','Mẫu cố định. Không đổi phạm vi, thêm dòng hoặc dùng dữ liệu thật. Chạy lại Python khi đổi số.']];
 range(guide,'B6:C11').values=info;
 const chart=out.charts.add('bar',range(out,'B6:C7'));
 chart.setPosition('F5','N18');chart.title='Số tài liệu trong kỳ';chart.hasLegend=false;
 chart.yAxis={min:0,numberFormatCode:'#,##0',numberFormatSourceLinked:false};
 chart.series.items[0].fill='#336B87';
 wb.recalculate();
 const check=await wb.inspect({kind:'table',range:'BAO_CAO!B6:C8',include:'values,formulas',tableMaxRows:3,tableMaxCols:2});
 console.log(f.id,check.ndjson.substring(0,200));
 const file=await SpreadsheetFile.exportXlsx(wb);
 await file.save('samples/'+f.id+'.xlsx');
}
