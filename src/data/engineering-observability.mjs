export const flowSeed=()=>({next:1,outbox:[],queue:[],inbox:[],projection:[],log:[]});
export function flowAction(s,action){
 const next=structuredClone(s);
 const log=(kind,id)=>next.log.unshift({kind,id});
 if(action==='order'){
  const id=next.next++; next.outbox.push(id);log('order',id);
 }else if(action==='relay'){
  const id=next.outbox.shift();if(id===undefined)return s;next.queue.push(id);log('relay',id);
 }else if(action==='duplicate'){
  if(!next.queue.length)return s;const id=next.queue[0];next.queue.push(id);log('duplicate',id);
 }else if(action==='consume'||action==='crash'){
  if(!next.queue.length)return s;const id=next.queue[0];
  if(!next.inbox.includes(id)){next.inbox.push(id);next.projection.push({id,amount:100+id*25});log('applied',id);}
  else log('ignored',id);
  if(action==='consume'){next.queue.shift();log('ack',id);}
  else log('crash',id);
 }else throw new Error('Unknown flow action');
 return next;
}
export const regions=['North','South','West','East'];
export const statuses=['paid','pending','refunded'];
export function generateOrders(size=12000){
 if(!Number.isInteger(size)||size<1||size>100000)throw new Error('Invalid dataset size');
 return Array.from({length:size},(_,i)=>({id:i+1,region:regions[(i*7+Math.floor(i/11))%4],status:statuses[(i+Math.floor(i/13))%3],amount:10+((i*137)%35000)/100}));
}
export function buildIndex(rows){
 const index=new Map();
 for(const r of rows){const key=r.region+'|'+r.status;if(!index.has(key))index.set(key,[]);index.get(key).push(r);}
 return index;
}
export function runQuery(rows,index,region,status,method){
 if(!regions.includes(region)||!statuses.includes(status)||!['scan','index'].includes(method))throw new Error('Invalid query');
 const candidates=method==='scan'?rows:(index.get(region+'|'+status)||[]);
 const matches=candidates.filter(r=>r.region===region&&r.status===status);
 return {examined:candidates.length,matched:matches.length,totalCents:matches.reduce((sum,r)=>sum+Math.round(r.amount*100),0),preview:matches.slice(0,8)};
}
