import {nextWorkflow,restoreWorkflow,startWorkflow} from './workflow';
import {ContractError} from './engine';

const worker=globalThis as unknown as {
 onmessage:((e:MessageEvent<unknown>)=>void)|null;
 postMessage:(v:unknown)=>void;
};
let started=false;
worker.onmessage=async ({data})=>{
 if(started)return;
 started=true;
 try{
  if(!data||typeof data!=='object')throw new ContractError('WORKFLOW_COMMAND');
  const q=data as Record<string,unknown>;
  const expected=q.op==='start'?['op','permission','recipe']:q.op==='restore'?['op','permission','capsule']:q.op==='next'?['op','permission','capsule','binding','checks']:[];
  if(!expected.length||expected.length!==Object.keys(q).length||!expected.every(k=>Object.hasOwn(q,k)))throw new ContractError('WORKFLOW_COMMAND');
  const job=q.op==='start'?await startWorkflow(q.recipe,q.permission):q.op==='restore'?await restoreWorkflow(q.capsule,q.permission):await nextWorkflow(q.capsule,q.binding,q.checks,q.permission);
  worker.postMessage({ok:true,job});
 }catch(e){worker.postMessage({ok:false,code:e instanceof ContractError?e.message:'WORKFLOW_ENGINE'});}
};
