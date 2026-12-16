const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),{webcrypto}=require('node:crypto');
globalThis.crypto=webcrypto;
const C=require('../ui/contract.js'),reg=JSON.parse(fs.readFileSync(path.join(__dirname,'../registry.json'),'utf8')),rawReg=fs.readFileSync(path.join(__dirname,'../registry.json'),'utf8');
const dir=process.argv[2],g={permission:true,scope:'synthetic-only',suspected_sensitive:false};
(async()=>{
 const h=await C.digest(rawReg),cases=JSON.parse(fs.readFileSync(path.join(dir,'index.json'),'utf8'));
 for(const name of cases){
  const raw=fs.readFileSync(path.join(dir,name),'utf8'),z=JSON.parse(raw),q=z.request;
  const js=await C.makeRequest(reg,h,q.task_id,q.fields,g,q.run_id);assert.deepEqual(js,q);
  const verified=await C.verifyResult(raw,q,reg,h,g);assert.deepEqual(verified,z);
 }
 assert.equal(cases.length,30);
 const raw=fs.readFileSync(path.join(dir,'SK10-acknowledge.json'),'utf8'),z=JSON.parse(raw),q=z.request;
 const reject=async(mut,pat)=>{const x=structuredClone(z);mut(x);delete x.result_sha256;x.result_sha256=await C.digest(C.canonical(x));await assert.rejects(()=>C.verifyResult(C.canonical(x),q,reg,h,g),pat)};
 await reject(x=>x.method='FREE_UI',/RESULT_STATE/);
 await reject(x=>x.release_authorized=true,/RESULT_STATE/);
 await reject(x=>x.request.run_id='0'.repeat(32),/REQUEST_MISMATCH/);
 await reject(x=>x.request.task_id='SK04:ocr',/REQUEST_MISMATCH/);
 await reject(x=>x.artifacts[0].text+='x',/ARTIFACT_HASH/);
 await reject(x=>x.artifacts[0].name='../../secret.txt',/ARTIFACT_NAMES/);
 await reject(x=>x.input_json+=' ',/INPUT_HASH/);
 await reject(x=>x.input_diff.push({path:'a',original:0,value:1}),/INPUT_DIFF/);
 await assert.rejects(()=>C.verifyResult(' '+raw,q,reg,h,g),/NOT_CANONICAL/);
 await assert.rejects(()=>C.verifyResult(raw,q,reg,h,{...g,permission:false}),/PERMISSION_OR_PENDING/);
 await assert.rejects(()=>C.makeRequest(reg,h,'SK04:ocr',{},g,q.run_id),/BLOCKED_RECOVERY/);
 await assert.rejects(()=>C.makeRequest(reg,h,'SK01:letter',{},g,q.run_id),/NOT_CONNECTED/);
 const checks={source:true,facts:true,scope:true,draft:true};
 const review=await C.reviewRecord(z,'operator',checks,'REVIEW_RECORDED','1'.repeat(32),g);
 assert.equal(review.result_sha256,z.result_sha256);assert.equal(review.release_authorized,false);assert.equal(review.identity_verified,false);
 await assert.rejects(()=>C.reviewRecord(z,'operator',{...checks,facts:false},'REVIEW_RECORDED','1'.repeat(32),g),/REVIEW_INCOMPLETE/);
 await assert.rejects(()=>C.reviewRecord(z,'operator',checks,'APPROVED','1'.repeat(32),g),/REVIEW_FIELDS/);
 console.log('30 Python→JS envelopes verified; 14 negative and review scenarios + record');
})().catch(e=>{console.error(e);process.exit(1)});
