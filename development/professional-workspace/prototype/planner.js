/* WEB-015A: plan only, never execute Python or send data. */
(function(root){
  "use strict";
  const deny=(state,code)=>({schema:"AICV-015A-PLAN-1",state,code,steps:[],execution:"NONE",human_review_required:true,release_authorized:false});
  function plan(catalog,request){
    if(!request || request.permission!==true || request.scope!=="synthetic-only" || request.suspected_sensitive!==false)
      return deny("STOP","PERMISSION_OR_SCOPE");
    if(typeof request.target!=="string" || request.target.length>100) return deny("CLARIFY","UNKNOWN_TARGET");
    const kind=request.kind;
    if(!["task","recipe"].includes(kind)) return deny("CLARIFY","UNKNOWN_KIND");
    if(request.target==="SK04" || request.target.startsWith("SK04:")) return deny("BLOCKED_RECOVERY","SK04_LOCKED");
    const recipe=kind==="recipe"?catalog.recipes.find(x=>x.id===request.target):null;
    const ids=kind==="recipe"?recipe?.steps:[request.target];
    if(!Array.isArray(ids)||ids.length===0||ids.length>10) return deny("CLARIFY","UNKNOWN_TARGET");
    if(ids.some(id=>typeof id!=="string"||id==="SK04"||id.startsWith("SK04:"))) return deny("BLOCKED_RECOVERY","SK04_LOCKED");
    const tasks=ids.map(id=>catalog.tasks.find(x=>x.id===id));
    if(tasks.some(t=>!t)) return deny("CLARIFY","UNKNOWN_TASK");
    if(tasks.some(t=>t.skill==="SK04"||t.mode==="BLOCKED_RECOVERY"))return deny("BLOCKED_RECOVERY","SK04_LOCKED");
    if(tasks.some(t=>!["FIXTURE_ONLY","OFFLINE_CANDIDATE"].includes(t.mode)))return deny("CLARIFY","UNSUPPORTED_MODE");
    return {schema:"AICV-015A-PLAN-1",state:"PLAN_ONLY",target:request.target,kind,scope:"synthetic-only",
      execution:"NONE",ai_requests:0,release_authorized:false,human_review_required:true,
      steps:tasks.map((t,i)=>({order:i+1,task_id:t.id,skill:t.skill,version:t.version,title:t.title,mode:t.mode,outputs:t.outputs,
        adapter_status:"PROPOSED_ADAPTER",handoff_from:i?recipe.edges[i-1]:null,review_before_next:true,limits:t.limit}))};
  }
  // Only an explicit proposal; this never accepts or forwards an actual result.
  function handoffDesign(source,target,attestation){
    if(!source||!target||source.skill==="SK04"||target.skill==="SK04")return {state:"BLOCKED_RECOVERY",forwarded:false};
    if(!attestation||attestation.reviewed!==true||attestation.source_task!==source.task_id||attestation.target_task!==target.task_id||
       attestation.version!==source.version||typeof attestation.result_sha256!=="string"||! /^[a-f0-9]{64}$/.test(attestation.result_sha256))
      return {state:"NEED_REVIEW",forwarded:false};
    return {state:"DESIGN_CHECK_ONLY",forwarded:false,human_review_required:true,hash_verified:false,
      note:"Khai báo attestation chưa chứng minh hash, vai trò hoặc nội dung; không chuyển dữ liệu."};
  }
  const api={plan,handoffDesign};
  if(typeof module!=="undefined" && module.exports)module.exports=api;
  else root.WorkspacePlan=api;
})(typeof globalThis!=="undefined"?globalThis:this);
