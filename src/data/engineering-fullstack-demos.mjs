// Browser-only deterministic domain model. The runnable SQLite implementations are separate.
export function commerceSeed(){return {stock:3,orders:[],total:0};}
export function reserve(s,quantity,key){
 if(!Number.isInteger(quantity)||quantity<1||quantity>99||!key)throw Error('invalid');
 const existing=s.orders.find(o=>o.key===key);
 if(existing){if(existing.quantity!==quantity)throw Error('key-conflict');return {state:s,replayed:true};}
 if(quantity>s.stock)throw Error('stock');
 const order={key,quantity,total:quantity*4900};
 return {state:{stock:s.stock-quantity,orders:[...s.orders,order],total:s.total+order.total},replayed:false};
}
export function editorialSeed(){const entry={title:'Studio handbook',body:'A guide to building accessible products.',version:1,status:'draft'};return {entry,revisions:[entry]};}
export function editorialStep(s,action,expected,input={}){
 if(expected!==s.entry.version)throw Error('conflict');
 let entry;
 if(action==='save'){
  const title=typeof input.title==='string'?input.title.trim():'',body=typeof input.body==='string'?input.body.trim():'';
  if(!title||title.length>100||body.length>10000)throw Error('invalid');
  entry={title,body,status:'draft',version:expected+1};
 }else if(action==='publish'){
  if(s.entry.status==='published'||!s.entry.body.trim())throw Error('invalid');
  entry={...s.entry,status:'published',version:expected+1};
 }else throw Error('invalid');
 return {entry,revisions:[...s.revisions,entry]};
}
