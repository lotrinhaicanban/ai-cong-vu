import { handleWorkerRequest } from './worker-handler';
import fixtures from './fixtures.json';

// Web Worker only. No network, file access, storage, or implicit fallback.
const channel = globalThis as unknown as {
  onmessage: ((event: MessageEvent<unknown>) => void) | null;
  postMessage: (message: unknown) => void;
};
let started=false;
channel.onmessage=async ({data})=>{
  if(started)return;
  started=true;
  channel.postMessage(await handleWorkerRequest(data,fixtures));
};
