import {test} from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {seed,change,measures} from '../../public/orbit-erp/domain.mjs';
import {createStore} from './store.mjs';
import {createServer} from './server.mjs';
const a=(s,type,extra={})=>({version:s.version,type,...extra});
test('draft approval and partial receipts update stock once per accepted quantity',()=>{
 let s=seed();s=change(s,a(s,'create',{product:'P-102',qty:5}));const id=s.orders[0].id;
 assert.throws(()=>change(s,a(s,'receive',{order:id,qty:1})),/transition/);
 s=change(s,a(s,'approve',{order:id}));s=change(s,a(s,'receive',{order:id,qty:2}));
 assert.equal(s.orders[0].status,'partial');assert.equal(s.products[1].stock,10);
 assert.throws(()=>change(s,a(s,'receive',{order:id,qty:4})),/quantity/);
 s=change(s,a(s,'receive',{order:id,qty:3}));assert.equal(s.orders[0].status,'received');assert.equal(s.products[1].stock,13);assert.equal(measures(s).low,1);
 assert.throws(()=>change(s,a(s,'receive',{order:id,qty:1})),/transition/);
});
test('cancellation and integer validation preserve state',()=>{
 let s=seed();assert.throws(()=>change(s,a(s,'create',{product:'P-102',qty:0})),/invalid/);assert.throws(()=>change(s,a(s,'create',{product:'P-102',qty:1.2})),/invalid/);
 let next=change(s,a(s,'cancel',{order:'PO-102'}));assert.equal(next.orders[1].status,'cancelled');assert.equal(measures(next).stock,measures(s).stock);assert.throws(()=>change(next,a(s,'approve',{order:'PO-102'})),/conflict/);
 assert.throws(()=>change(s,a(s,'cancel',{order:'PO-103'})),/transition/);
});
test('integer-cent metrics calculate outstanding commitments and exclude drafts',()=>{
 const s=seed();assert.equal(measures(s).committed,120000);assert.equal(measures(s).open,3);assert.equal(measures(s).low,2);assert.equal(measures(s).stock,132);assert.equal(measures(s).value,s.products.reduce((n,p)=>n+p.stock*p.cents,0));
});
test('SQLite rollback, persistent restart, idempotency and stale versions',()=>{
 const dir=mkdtempSync(join(tmpdir(),'orbit-'));const path=join(dir,'store.sqlite');let s=createStore(path),peer=createStore(path);
 try{
  const baseline=s.read(),command=a(baseline,'receive',{order:'PO-101',qty:5});
  const first=s.execute('receipt-0001',command);assert.equal(first.state.products[1].stock,13);
  assert.deepEqual(peer.execute('receipt-0001',command),{state:first.state,replayed:true});
  assert.throws(()=>peer.execute('receipt-0001',{...command,qty:6}),/key-conflict/);
  assert.throws(()=>peer.execute('receipt-0002',command),/conflict/);
  const latest=peer.read();assert.throws(()=>peer.execute('receipt-0003',a(latest,'receive',{order:'PO-101',qty:100})),/quantity/);
  assert.deepEqual(peer.read(),latest);assert.equal(latest.events.filter(e=>e.version===2).length,1);
  s.close();s=createStore(path);assert.deepEqual(s.read(),latest);
 }finally{s.close();peer.close();rmSync(dir,{recursive:true,force:true});}
});
test('actual HTTP competing receipts, replay, origin validation and server-side quantity guard',async()=>{
 const store=createStore(),server=createServer(store);await new Promise(r=>server.listen(0,'127.0.0.1',r));const origin='http://127.0.0.1:'+server.address().port;
 const post=(key,action,override={})=>fetch(origin+'/api/commands',{method:'POST',headers:{Origin:origin,'X-Orbit-Lab':'1','Idempotency-Key':key,'Content-Type':'application/json',...override},body:JSON.stringify(action)});
 try{
  const base=await (await fetch(origin+'/api/state')).json();
  const cmd=a(base,'receive',{order:'PO-101',qty:3});
  const rs=await Promise.all([post('request-a',cmd),post('request-b',cmd)]);
  assert.deepEqual(rs.map(r=>r.status).sort(),[200,409]);const winner=rs[0].status===200?'request-a':'request-b';
  const replay=await (await post(winner,cmd)).json();assert(replay.replayed);
  const latest=await (await fetch(origin+'/api/state')).json();assert.equal(latest.products[1].stock,11);assert.equal(latest.version,2);
  assert.equal((await post('request-c',a(latest,'receive',{order:'PO-101',qty:100}))).status,400);
  assert.equal((await post('request-d',a(latest,'receive',{order:'PO-101',qty:1}),{Origin:'https://example.test'})).status,403);
 }finally{server.closeAllConnections();await new Promise(r=>server.close(r));store.close()}
});
