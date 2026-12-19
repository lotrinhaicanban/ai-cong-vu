import { ContractError, canonical, run, validateRequest, verifyResult } from './engine.ts';
import type { TaskId } from './registry.ts';

// Shared with the offline worker-contract harness; no external side effects.
export async function handleWorkerRequest(data:unknown,fixtures:Readonly<Record<TaskId,string>>) {
  try {
    const q=await validateRequest(data);
    const result=await run(q,fixtures[q.task_id]);
    const replay=await run(q,fixtures[q.task_id]);
    if(canonical(result)!==canonical(replay))throw new ContractError('REPLAY_MISMATCH');
    await verifyResult(result,q);
    return {ok:true,result} as const;
  } catch(e) {
    return {ok:false,code:e instanceof ContractError?e.message:'ENGINE_FAILURE'} as const;
  }
}
