import {test} from 'node:test';
import assert from 'node:assert/strict';
import {seed,apply,stats} from '../../public/collabspace/model.mjs';
import {createServer} from './server.mjs';
const a=(s,type,extra={})=>({revision:s.revision,author:'Dani',type,...extra});
test('stale save is rejected without changing accepted state',()=>{
 const s=seed();const next=apply(s,a(s,'save',{title:'Updated',body:'New document'}));
 assert.throws(()=>apply(next,a(s,'save',{title:'stale',body:'stale'})),/conflict/);assert.equal(next.title,'Updated');assert.equal(s.revision,1);
});
test('comments resolve once and preserve content',()=>{
 let s=seed();const body=s.body;s=apply(s,a(s,'comment',{text:'Review contrast'}));assert.equal(stats(s).open,1);
 s=apply(s,a(s,'resolve',{id:s.comments[0].id}));assert.equal(stats(s).open,0);assert.equal(s.body,body);assert.throws(()=>apply(s,a(s,'resolve',{id:s.comments[0].id})),/invalid/);
});
test('restore creates a new revision and retains prior snapshots',()=>{
 let s=seed();const title=s.title;s=apply(s,a(s,'save',{title:'Changed',body:'Update'}));s=apply(s,a(s,'restore',{target:1}));assert.equal(s.title,title);assert.equal(s.revision,3);assert.equal(s.history[1].title,'Changed');
});
test('invalid actions and bounds fail without mutation',()=>{
 let s=seed();for(const action of [a(s,'save',{title:' ',body:'x'}),a(s,'save',{title:'x',body:'x'.repeat(12001)}),a(s,'comment',{text:''}),a(s,'restore',{target:99}),a(s,'other')])assert.throws(()=>apply(s,action),/invalid/);
 for(let i=0;i<35;i++)s=apply(s,a(s,'save',{title:'Title',body:'Body '+i}));assert.equal(s.history.length,30);
});
test('HTTP concurrent writers and real SSE subscriber',async()=>{
 const server=createServer();await new Promise(r=>server.listen(0,'127.0.0.1',r));const origin='http://127.0.0.1:'+server.address().port;
 const controller=new AbortController();let reader;
 try{
  const s=await (await fetch(origin+'/api/document')).json();
  const stream=await fetch(origin+'/api/events',{signal:controller.signal});reader=stream.body.getReader();const decoder=new TextDecoder();
  const first=await reader.read();assert.match(decoder.decode(first.value),/"revision":1/);
  const post=action=>fetch(origin+'/api/document',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(action)});
  const responses=await Promise.all([post(a(s,'save',{title:'A',body:'Alpha'})),post(a(s,'save',{title:'B',body:'Beta'}))]);
  assert.deepEqual(responses.map(r=>r.status).sort(),[200,409]);const stored=await (await fetch(origin+'/api/document')).json();assert.equal(stored.revision,2);
  const update=await reader.read();assert.match(decoder.decode(update.value),/"revision":2/);
  assert.equal((await post(a(stored,'comment',{text:''}))).status,400);
  assert.equal((await fetch(origin+'/api/document',{method:'POST',body:'bad'})).status,415);
  assert.equal((await fetch(origin+'/')).status,200);
 }finally{controller.abort();await reader?.cancel().catch(()=>{});server.closeAllConnections();await new Promise(r=>server.close(r));}
});
