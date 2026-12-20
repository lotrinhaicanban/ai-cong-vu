// Minimal standards-compatible Open XML packages for a verified training draft.
// No external relationships, macros, embedded objects, formulas, or source files.
import {ContractError} from './engine.ts';
import {recipes, restoreWorkflow} from './workflow.ts';
import type {Job} from './workflow.ts';

export const officeFormats={docx:true,xlsx:true,pdf:false} as const;
export type Format='docx'|'xlsx';
type Cell=string|number;
const utf8=(s:string)=>new TextEncoder().encode(s);
const x=(v:Cell)=>String(v).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g,'�').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]!));
const prolog='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
const rel='http://schemas.openxmlformats.org/officeDocument/2006/relationships/';
const relNS='http://schemas.openxmlformats.org/package/2006/relationships';
const wordNS='http://schemas.openxmlformats.org/wordprocessingml/2006/main';
const sheetNS='http://schemas.openxmlformats.org/spreadsheetml/2006/main';
const prefix='application/vnd.openxmlformats-officedocument.';
const content=(parts:[string,string][])=>prolog+'<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/>'+parts.map(([p,m])=>'<Override PartName="/'+p+'" ContentType="'+prefix+m+'"/>').join('')+'</Types>';
const relationships=(items:[string,string][])=>prolog+'<Relationships xmlns="'+relNS+'">'+items.map(([type,path],i)=>'<Relationship Id="rId'+(i+1)+'" Type="'+rel+type+'" Target="'+path+'"/>').join('')+'</Relationships>';
const crcTable=Uint32Array.from({length:256},(_,i)=>{let c=i;for(let b=0;b<8;b++)c=(c>>>1)^((c&1)?0xedb88320:0);return c>>>0;});
function crc(payload:Uint8Array){let c=0xffffffff;for(const b of payload)c=(c>>>8)^crcTable[(c^b)&255];return (c^0xffffffff)>>>0;}
function assemble(chunks:Uint8Array[]){
 const sum=chunks.reduce((n,b)=>n+b.length,0);
 const all=new Uint8Array(sum);let offset=0;for(const c of chunks){all.set(c,offset);offset+=c.length;}return all;
}
function storedZip(files:Record<string,string>){
 const locals:Uint8Array[]=[],central:Uint8Array[]=[];let offset=0,dir=0;
 const header=(length:number)=>{const bytes=new Uint8Array(length);return {bytes,v:new DataView(bytes.buffer)};};
 for(const [name,xml] of Object.entries(files)){
  const path=utf8(name),body=utf8(xml),hash=crc(body);
  const l=header(30), c=header(46);
  l.v.setUint32(0,0x04034b50,true);l.v.setUint16(4,20,true);l.v.setUint16(12,33,true);
  l.v.setUint32(14,hash,true);l.v.setUint32(18,body.length,true);l.v.setUint32(22,body.length,true);l.v.setUint16(26,path.length,true);
  c.v.setUint32(0,0x02014b50,true);c.v.setUint16(4,20,true);c.v.setUint16(6,20,true);c.v.setUint16(14,33,true);
  c.v.setUint32(16,hash,true);c.v.setUint32(20,body.length,true);c.v.setUint32(24,body.length,true);c.v.setUint16(28,path.length,true);c.v.setUint32(42,offset,true);
  locals.push(l.bytes,path,body);central.push(c.bytes,path);offset+=30+path.length+body.length;dir+=46+path.length;
 }
 const entries=Object.keys(files).length, end=header(22);
 end.v.setUint32(0,0x06054b50,true);end.v.setUint16(8,entries,true);end.v.setUint16(10,entries,true);end.v.setUint32(12,dir,true);end.v.setUint32(16,offset,true);
 return assemble([...locals,...central,end.bytes]);
}
const show=(v:unknown):Cell=>typeof v==='number'?v:v===null?'Chưa khai báo':Array.isArray(v)?v.join('; '):String(v);
export function reportRows(job:Job):Cell[][]{
 const rows:Cell[][]=[
   ['DỰ THẢO ĐÀO TẠO','Chưa duyệt, không phát hành.'],
   ['Quy trình',recipes[job.capsule.recipe].title],
   ['Số bước',job.steps.length],
   ['Mã đối chiếu phiên',job.capsule.digest],
 ];
 for(const [i,s] of job.steps.entries()){
  const c=s.core;
  rows.push(['Bước '+(i+1),s.task],['Trạng thái',s.state],['SHA-256 đầu vào',s.input_sha256],['SHA-256 kết quả',s.result_sha256]);
  if('meeting_id'in c){
   rows.push(['Mẫu họp',c.meeting_id]);
   for(const a of c.annotations)rows.push(['Đoạn nguồn '+a.ref,a.quote]);
  }
  if('plan'in c){
   for(const a of c.plan)rows.push([a.id,a.title,a.owner??'Chưa rõ chủ trì',a.due_date??'Chưa rõ hạn',a.evidence.ref]);
  }
  if('dossier_id'in c){
   rows.push(['Danh mục',c.dossier_id],['Thành phần dự kiến',c.expected.length],['Lượt nhận khai báo',c.inventory.length]);
   for(const a of c.expected)rows.push([a.id,a.name,a.evidence?.ref??'Chưa có trích dẫn']);
  }
  if('source_register'in c){
   for(const a of c.source_register)rows.push([a.source_id,a.title??'Chưa có tên',a.evidence?.ref??'Chưa có trích dẫn']);
  }
  if('draft_message'in c)for(const line of c.draft_message.split('\n'))rows.push(['Bản nháp',line]);
  const t=job.transfers[i];
  if(t){
   rows.push(['Chuyển giao',t.from+' → '+t.to],['Mục giữ lại',t.held.join(', ')||'Không có'],['Phiếu rà soát khai báo',t.binding]);
   for(const f of t.fields)rows.push([f.field,show(f.value),f.basis,f.ref??'']);
  }
 }
 rows.push(['Giới hạn','Nguồn giả lập. Người phụ trách cần kiểm lại trước khi sử dụng; không ký hoặc gửi.']);
 return rows;
}
function word(rows:Cell[][]){
 const p=(text:string,i:number)=>'<w:p><w:pPr><w:spacing w:after="'+(i===0?'200':'100')+'"/></w:pPr><w:r><w:rPr><w:rFonts w:ascii="Arial" w:hAnsi="Arial"/><w:lang w:val="vi-VN"/>'+(i===0?'<w:b/><w:sz w:val="32"/>':'<w:sz w:val="22"/>')+'</w:rPr><w:t xml:space="preserve">'+x(text)+'</w:t></w:r></w:p>';
 const xml=prolog+'<w:document xmlns:w="'+wordNS+'"><w:body>'+rows.map((row,i)=>p(row.join(' | '),i)).join('')+'<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1134" w:right="1134" w:bottom="1134" w:left="1134" w:header="567" w:footer="567" w:gutter="0"/></w:sectPr></w:body></w:document>';
 return storedZip({'[Content_Types].xml':content([['word/document.xml','wordprocessingml.document.main+xml']]),'_rels/.rels':relationships([['officeDocument','word/document.xml']]),'word/document.xml':xml});
}
function excel(rows:Cell[][]){
 const workbook=prolog+'<workbook xmlns="'+sheetNS+'" xmlns:r="'+rel.slice(0,-1)+'"><sheets><sheet name="Dự thảo" sheetId="1" r:id="rId1"/></sheets></workbook>';
 const xml=prolog+'<worksheet xmlns="'+sheetNS+'"><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><cols><col min="1" max="1" width="29" customWidth="1"/><col min="2" max="2" width="66" customWidth="1"/><col min="3" max="5" width="40" customWidth="1"/></cols><sheetData>'+rows.map((row,i)=>'<row r="'+(i+1)+'">'+row.map((v,j)=>{
   const ref=String.fromCharCode(65+j)+(i+1);
   return typeof v==='number'?'<c r="'+ref+'" t="n"><v>'+v+'</v></c>':'<c r="'+ref+'" t="inlineStr"><is><t xml:space="preserve">'+x(v)+'</t></is></c>';
 }).join('')+'</row>').join('')+'</sheetData></worksheet>';
 return storedZip({'[Content_Types].xml':content([['xl/workbook.xml','spreadsheetml.sheet.main+xml'],['xl/worksheets/sheet1.xml','spreadsheetml.worksheet+xml']]),'_rels/.rels':relationships([['officeDocument','xl/workbook.xml']]),'xl/workbook.xml':workbook,'xl/_rels/workbook.xml.rels':relationships([['worksheet','worksheets/sheet1.xml']]),'xl/worksheets/sheet1.xml':xml});
}
export async function buildOffice(format:unknown,capsule:unknown,permission:unknown){
 if(format!=='docx'&&format!=='xlsx')throw new ContractError('OFFICE_FORMAT_OFF');
 const job=await restoreWorkflow(capsule,permission);
 if(job.state!=='DRAFT_COMPLETE')throw new ContractError('OFFICE_NOT_COMPLETE');
 const rows=reportRows(job);
 const bytes=format==='docx'?word(rows):excel(rows);
 if(bytes.length>1_000_000)throw new ContractError('OFFICE_SIZE');
 const file_sha256=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),x=>x.toString(16).padStart(2,'0')).join('');
 return {bytes,filename:'ai-cong-vu-'+job.capsule.recipe+'-du-thao.'+format,
   mime:prefix+(format==='docx'?'wordprocessingml.document':'spreadsheetml.sheet'),
   proof:{format,file_sha256,workflow_sha256:job.capsule.digest,rows:rows.length,
     release_authorized:false,review_required:true} as const};
}
