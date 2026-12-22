export const initialWorkflow=()=>({state:'draft',version:1,events:[],conflict:false});
export function workflowStep(model,target){
  if(target==='submitted'&&model.state==='draft')return {state:'submitted',version:model.version+1,events:[...model.events,'submitted'],conflict:false};
  if((target==='approved'||target==='rejected')&&model.state==='submitted')return {state:target,version:model.version+1,events:[...model.events,target],conflict:false};
  if((target==='approved'||target==='rejected')&&['approved','rejected'].includes(model.state))return {...model,conflict:true};
  return model;
}
export const initialOutbox=()=>({orders:0,pending:0,published:0,queue:0,inbox:0,projection:0});
export function outboxStep(model,action){
  if(action==='order'&&!model.orders)return {...model,orders:1,pending:1};
  if(action==='relay'&&model.pending)return {...model,pending:0,published:1,queue:model.queue+1};
  if(action==='duplicate'&&model.published)return {...model,queue:model.queue+1};
  if(action==='consume'&&model.queue)return {...model,queue:model.queue-1,inbox:1,projection:1};
  return model;
}
