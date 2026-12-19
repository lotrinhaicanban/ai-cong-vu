// Node worker_threads harness: tests the SAME message handler; not browser QA.
import {isMainThread,parentPort,Worker} from 'node:worker_threads';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {makeRequest,verifyResult} from '../../website/lib/workspace/engine.ts';
import {handleWorkerRequest} from '../../website/lib/workspace/worker-handler.ts';
if(!isMainThread) {
 const fixtures=JSON.parse(fs.readFileSync(new URL('../../website/lib/workspace/fixtures.json',import.meta.url),'utf8'));
 parentPort.once('message',async msg=>parentPort.postMessage(await handleWorkerRequest(msg,fixtures)));
} else {
 const q=await makeRequest('SK06:minutes',{},true);
 async function invoke(msg) {
  const w=new Worker(new URL(import.meta.url),{execArgv:['--disable-warning=MODULE_TYPELESS_PACKAGE_JSON']});
  try {
   return await new Promise((resolve,reject)=>{
    const t=setTimeout(()=>reject(new Error('worker timeout')),5000);
    w.once('message',m=>{clearTimeout(t);resolve(m);});
    w.once('error',e=>{clearTimeout(t);reject(e);});
    w.postMessage(msg);
   });
  } finally {await w.terminate();}
 }
 const good=await invoke(q);assert.equal(good.ok,true);await verifyResult(good.result,q);
 assert.deepEqual(await invoke({...q,permission:false}),{ok:false,code:'PERMISSION_OR_SCOPE'});
 assert.deepEqual(await invoke({...q,task_id:'SK04:minutes'}),{ok:false,code:'TASK_BLOCKED'});
 assert.deepEqual(await invoke({...q,extra:'NOT_TO_BE_REFLECTED'}),{ok:false,code:'REQUEST_SCHEMA'});
 // Test terminating a worker and rejecting an old run id through the same result guard.
 const w=new Worker(new URL(import.meta.url));w.postMessage(q);await w.terminate();
 await assert.rejects(async()=>verifyResult(good.result,await makeRequest(q.task_id,{},true)),/STALE_RESULT/);
 console.log('Worker_threads message QA: 5 checks + termination (not browser)');
}
