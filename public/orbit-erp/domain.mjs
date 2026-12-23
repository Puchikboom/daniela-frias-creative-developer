export const suppliers=[{id:'north',name:'Northline Supply'},{id:'forma',name:'Forma Materials'},{id:'atlas',name:'Atlas Components'}];
export const seed=()=>({version:1,next:104,products:[
 {id:'P-101',name:'Arc task chair',supplier:'north',stock:24,reorder:15,cents:16900},
 {id:'P-102',name:'Studio desk lamp',supplier:'forma',stock:8,reorder:12,cents:4800},
 {id:'P-103',name:'Oak monitor stand',supplier:'forma',stock:32,reorder:10,cents:3900},
 {id:'P-104',name:'Modular shelf',supplier:'north',stock:5,reorder:8,cents:8900},
 {id:'P-105',name:'Cable organiser',supplier:'atlas',stock:46,reorder:20,cents:1200},
 {id:'P-106',name:'Desk mat',supplier:'atlas',stock:17,reorder:15,cents:2400}
],orders:[
 {id:'PO-101',product:'P-102',qty:20,received:0,cents:4800,status:'approved'},
 {id:'PO-102',product:'P-104',qty:10,received:0,cents:8900,status:'draft'},
 {id:'PO-103',product:'P-105',qty:30,received:10,cents:1200,status:'partial'}
],events:[{version:1,order:'PO-103',type:'receive',qty:10}]});
export class DomainError extends Error{constructor(code){super(code);this.code=code;}}
const fail=code=>{throw new DomainError(code)};
const units=n=>Number.isSafeInteger(n)&&n>=1&&n<=1000;
export function change(state,a){
 if(!a||a.version!==state.version)fail('conflict');
 let s=structuredClone(state);s.version++;
 if(a.type==='create'){
  const p=s.products.find(p=>p.id===a.product);if(!p||!units(a.qty)||s.orders.length>=500)fail('invalid');
  const id='PO-'+s.next++;s.orders.unshift({id,product:p.id,qty:a.qty,received:0,cents:p.cents,status:'draft'});s.events.unshift({version:s.version,order:id,type:'create',qty:a.qty});
 }else{
  const o=s.orders.find(o=>o.id===a.order);if(!o)fail('not-found');
  if(a.type==='approve'&&o.status==='draft')o.status='approved';
  else if(a.type==='cancel'&&['draft','approved'].includes(o.status))o.status='cancelled';
  else if(a.type==='receive'&&['approved','partial'].includes(o.status)){
   if(!units(a.qty)||a.qty>o.qty-o.received)fail('quantity');
   const p=s.products.find(p=>p.id===o.product);p.stock+=a.qty;o.received+=a.qty;o.status=o.received===o.qty?'received':'partial';
  }else fail('transition');
  s.events.unshift({version:s.version,order:o.id,type:a.type,qty:a.type==='receive'?a.qty:0});
 }
 return s;
}
export function measures(s){return {stock:s.products.reduce((n,p)=>n+p.stock,0),low:s.products.filter(p=>p.stock<p.reorder).length,open:s.orders.filter(o=>['draft','approved','partial'].includes(o.status)).length,committed:s.orders.filter(o=>['approved','partial'].includes(o.status)).reduce((n,o)=>n+(o.qty-o.received)*o.cents,0),value:s.products.reduce((n,p)=>n+p.stock*p.cents,0)}}
