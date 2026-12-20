'use client';

import {useEffect,useRef,useState} from 'react';
import {recipes,checkLabels} from '../../lib/workspace/workflow';
import type {Capsule,Checks,Job,RecipeId} from '../../lib/workspace/workflow';
import type {Format} from '../../lib/workspace/workflow-office';
import {tasks} from '../../lib/workspace/registry';
import styles from './workspace.module.css';

const storageKey='aicv-workflow-016e';
const blank:Checks={source:false,facts:false,scope:false,draft:false};
const labels=Object.keys(checkLabels) as (keyof Checks)[];
const limits=[
 'Số liệu → báo cáo → công văn: hai điểm chuyển còn khóa.',
 'Đối chiếu nguồn → tóm tắt → hỏi lại: hai điểm chuyển còn khóa do nợ SK03.',
];
const hints:Record<RecipeId,string>={
 meeting:'Tách việc chờ rà và chỉ hỏi đúng trường thiếu.',
 dossier:'Đếm lượt nhận khai báo, không lấy ngày bàn giao thành ngày nhận.',
 'source-dossier':'Chỉ chuyển tên nguồn có trích dẫn, không ghi là đã nhận tệp.',
};
function present(v:unknown){return v===null?'Chưa khai báo':Array.isArray(v)?v.join('; '):String(v);}
export default function WorkflowPanel(){
 const [recipe,setRecipe]=useState<RecipeId>('meeting');
 const [allowed,setAllowed]=useState(false),[busy,setBusy]=useState(false);
 const [job,setJob]=useState<Job|null>(null),[saved,setSaved]=useState<Capsule|null>(null);
 const [checks,setChecks]=useState<Checks>(blank),[error,setError]=useState(''),[notice,setNotice]=useState('');
 const [proof,setProof]=useState<{file_sha256:string;workflow_sha256:string;format:Format;rows:number}|null>(null);
 const live=useRef<{token:number;worker:Worker|null;timer:ReturnType<typeof setTimeout>|null}>({token:0,worker:null,timer:null});
 function stop(){
   const s=live.current;s.token++;s.worker?.terminate();s.worker=null;
   if(s.timer!==null)clearTimeout(s.timer);s.timer=null;
 }
 useEffect(()=>{
  try{
   const cached=sessionStorage.getItem(storageKey);
   if(cached&&cached.length<=12000)setSaved(JSON.parse(cached) as Capsule);
  }catch{ /* Unavailable storage does not affect a new run. */ }
  return stop;
 },[]);
 function forget(){
   try{sessionStorage.removeItem(storageKey);}catch{ /* The in-memory state is cleared regardless. */ }
   setSaved(null);
 }
 function reset(){
  stop();setJob(null);setError('');setNotice('');setProof(null);setChecks(blank);setBusy(false);forget();
 }
 function command(op:'start'|'next'|'restore'){
  if(!allowed||busy)return;
  const s=live.current;stop();const token=s.token;setBusy(true);setError('');setNotice('');setProof(null);
  const capsule=op==='restore'?saved:job?.capsule;
  function fail(){
   if(s.token!==token)return;
   stop();setBusy(false);
   if(op==='restore')forget();
   setError(op==='restore'?'Không khôi phục được phiên đã lưu; hãy bắt đầu mẫu mới.':'Không chạy được bước này. Không có dữ liệu được chuyển; hãy kiểm tra và thử lại.');
  }
  try{
   const worker=new Worker(new URL('../../lib/workspace/workflow-worker.ts',import.meta.url));
   s.worker=worker;s.timer=setTimeout(fail,15000);
   worker.onerror=fail;worker.onmessageerror=fail;
   worker.onmessage=({data})=>{
    if(s.token!==token)return;
    if(data?.ok!==true||data.job?.release_authorized!==false||data.job?.review_required!==true){fail();return;}
    const result=data.job as Job;
    stop();setBusy(false);setJob(result);setRecipe(result.capsule.recipe);setChecks(blank);setSaved(result.capsule);
    try{sessionStorage.setItem(storageKey,JSON.stringify(result.capsule));}catch{setNotice('Không thể lưu phiên trên trình duyệt này; bạn vẫn có thể làm tiếp trong trang hiện tại.');}
   };
   if(op==='start')worker.postMessage({op,permission:allowed,recipe});
   else if(op==='restore'&&capsule)worker.postMessage({op,permission:allowed,capsule});
   else if(op==='next'&&capsule&&job?.next&&labels.every(k=>checks[k]))worker.postMessage({op,permission:allowed,capsule,binding:job.next.binding,checks});
   else fail();
  }catch{fail();}
 }
 async function download(format:Format){
  if(!allowed||busy||job?.state!=='DRAFT_COMPLETE')return;
  stop();const token=live.current.token;setBusy(true);setError('');setProof(null);
  try{
   const {buildOffice}=await import('../../lib/workspace/workflow-office');
   const file=await buildOffice(format,job.capsule,true);
   if(token!==live.current.token)return;
   const url=URL.createObjectURL(new Blob([file.bytes],{type:file.mime}));
   const link=document.createElement('a');link.href=url;link.download=file.filename;
   document.body.append(link);link.click();link.remove();
   setTimeout(()=>URL.revokeObjectURL(url),1000);
   setProof(file.proof);setBusy(false);
  }catch{
   if(token!==live.current.token)return;
   setBusy(false);setError('Không tạo được tệp. Chưa có bản tải xuống.');
  }
 }
 return <section className={styles.panel} aria-label="Thực hành theo luồng">
  <h2>Thực hành theo luồng</h2>
  <p>Từng bước cho xem dữ kiện sẽ chuyển và phần giữ lại. Bạn kiểm tra rồi mới chuyển. Không gửi, không giao việc, không phê duyệt.</p>
  <label className={styles.check}><input type="checkbox" checked={allowed} onChange={e=>{
   const on=e.target.checked;
   if(!on)reset();
   setAllowed(on);
  }}/><span>Tôi chỉ chạy luồng với mẫu giả lập, không có hồ sơ thật.</span></label>
  <div className={styles.fields}><label>Chọn luồng
   <select value={recipe} disabled={!allowed||busy||job!==null} onChange={e=>setRecipe(e.target.value as RecipeId)}>
    {Object.entries(recipes).map(([key,v])=><option key={key} value={key}>{v.title}</option>)}
   </select>
  </label></div>
  <p>{hints[recipe]}</p>
  <div className={styles.buttons}>
   {!job&&<button className="btn" disabled={!allowed||busy} onClick={()=>command('start')}>Bắt đầu luồng</button>}
   {!job&&saved&&<button className="btn secondary" disabled={!allowed||busy} onClick={()=>command('restore')}>Khôi phục phiên trong tab</button>}
   {(job||saved)&&<button className="btn secondary" onClick={reset}>Xóa phiên luồng</button>}
  </div>
  {notice&&<p role="status">{notice}</p>}
  {busy&&<p role="status">Đang đối chiếu bản nháp…</p>}
  {error&&<p className={styles.error} role="alert">{error}</p>}
  {job&&<div className={styles.results} aria-label="Kết quả luồng">
    <h3>{job.state==='DRAFT_COMPLETE'?'Đủ bước · Dự thảo chưa duyệt':'Bước đã chạy (bản nháp)'}</h3>
    <ol>{job.steps.map(s=><li key={s.task}>{tasks[s.task].title}</li>)}</ol>
    {job.steps.map(s=>{
     const c=s.core;
     return <details key={s.task} className={styles.item}><summary>{tasks[s.task].title}: Xem kết quả</summary>
      {'meeting_id'in c&&<p>Mẫu họp: {c.meeting_id}. {c.annotations.length} đoạn đã gắn nhãn.</p>}
      {'plan'in c&&<ul>{c.plan.map(x=><li key={x.id}>{x.id}: {x.owner??'Chưa rõ chủ trì'} · {x.due_date??'Chưa rõ hạn'}</li>)}</ul>}
      {'dossier_id'in c&&<><p>{c.expected.length} mục dự kiến, {c.inventory.length} lượt nhận khai báo.</p><ul>{c.expected.map(x=><li key={x.id}>{x.name}</li>)}</ul></>}
      {'source_register'in c&&<ul>{c.source_register.map(x=><li key={x.source_id}>{x.source_id}: {x.title??'Chưa có tên nguồn'}</li>)}</ul>}
      {'draft_message'in c&&<pre className={styles.message}>{c.draft_message}</pre>}
      <p className={styles.item}>SHA-256 kết quả: <code>{s.result_sha256}</code></p>
     </details>;
    })}
    {job.next&&<>
     <h3>Rà trước khi chuyển sang {tasks[job.next.to].title}</h3>
     <div className={styles.tableScroll} tabIndex={0} aria-label="Dữ kiện sẽ chuyển"><table><thead><tr><th>Dữ kiện</th><th>Giá trị</th><th>Cơ sở</th></tr></thead><tbody>{job.next.fields.map((r,i)=><tr key={i}><td>{r.field}</td><td>{present(r.value)}</td><td>{r.basis}{r.ref&&' · '+r.ref}</td></tr>)}</tbody></table></div>
     <p>Giữ lại, không tự chuyển: {job.next.held.join(', ')||'Không có'}.</p>
     <fieldset disabled={busy} className={styles.review}><legend>Phiếu rà soát của người học</legend>{labels.map(key=><label className={styles.check} key={key}><input type="checkbox" checked={checks[key]} onChange={e=>setChecks({...checks,[key]:e.target.checked})}/><span>{checkLabels[key]}</span></label>)}</fieldset>
     <div className={styles.buttons}><button className="btn" disabled={busy||!labels.every(k=>checks[k])} onClick={()=>command('next')}>Chuyển sang bước tiếp</button></div>
    </>}
    {job.state==='DRAFT_COMPLETE'&&<>
      <h3>Tải bản nháp để đối chiếu</h3>
      <div className={styles.buttons}><button className="btn" disabled={busy} onClick={()=>void download('docx')}>Tải Word (.docx)</button><button className="btn" disabled={busy} onClick={()=>void download('xlsx')}>Tải Excel (.xlsx)</button><button className="btn secondary" disabled>Tải PDF (chưa mở)</button></div>
      <p>PDF chưa có bộ tạo và kiểm tra phù hợp trong trình duyệt. Không đổi đuôi tệp để thay thế PDF.</p>
      {proof&&<details className={styles.item}><summary>Mã kiểm tệp {proof.format.toUpperCase()}</summary><p>SHA-256 tệp: <code>{proof.file_sha256}</code></p><p>SHA-256 phiên: <code>{proof.workflow_sha256}</code></p><p>{proof.rows} dòng dữ kiện.</p></details>}
    </>}
  </div>}
  <details className={styles.source}><summary>Các luồng chưa mở</summary><ul>{limits.map(x=><li key={x}>{x}</li>)}</ul><p>SK04 vẫn khóa riêng. Các bước chưa mở không thể chuyển hoặc xuất tệp.</p></details>
 </section>;
}
