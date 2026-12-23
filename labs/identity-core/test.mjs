import {test} from 'node:test';
import assert from 'node:assert/strict';
import {decide,fixture,event,revoke} from '../../public/identity-core/policy.mjs';
import {createServer} from './server.mjs';
test('explicit role matrix and fail-closed unknown actions',()=>{
 assert(decide('viewer','read').allowed);assert(!decide('viewer','edit').allowed);assert(decide('editor','edit').allowed);assert(!decide('editor','manage').allowed);assert(decide('admin','export').allowed);assert(!decide('admin','unknown').allowed);assert(!decide('unknown','read').allowed);assert(!decide('admin','read',false).allowed);
});
test('demo events derive from shared policy and revocation',()=>{
 let s=fixture();s=event(s,'S-104','manage');assert(s.events[0].allowed);s=revoke(s,'S-104');s=event(s,'S-104','read');assert.equal(s.events[0].reason,'inactive');assert.equal(s.events.length,2);
});
test('HTTP session lifecycle, RBAC, origin checks, expiration and invalidation',async(t)=>{
 let clock=1800000000000;const server=createServer({now:()=>clock,ttl:10000});await new Promise(r=>server.listen(0,'127.0.0.1',r));const origin='http://127.0.0.1:'+server.address().port;
 const request=(path,method='GET',cookie='',data,extra={})=>fetch(origin+path,{method,headers:{Origin:origin,'X-Identity-Lab':'1',...(cookie?{Cookie:cookie}:{}),...(data?{'Content-Type':'application/json'}:{}),...extra},...(data?{body:JSON.stringify(data)}:{})});
 const login=async(role)=>{const r=await request('/api/login','POST','',{username:role,password:'identity-lab-demo-only'});assert.equal(r.status,200);const h=r.headers.get('set-cookie');assert.match(h,/HttpOnly; SameSite=Strict; Path=\//);return h.split(';')[0];};
 try{
  await t.test('rejects anonymous and cross-origin access',async()=>{
   assert.equal((await request('/api/me')).status,401);assert.equal((await request('/api/login','POST','',{username:'admin',password:'identity-lab-demo-only'},{Origin:'https://example.test'})).status,403);
   assert.equal((await request('/api/login','POST','',{username:'admin',password:'wrong'})).status,401);
  });
  const viewer=await login('viewer'),admin=await login('admin'),admin2=await login('admin');assert.notEqual(admin,admin2);
  await t.test('server independently authorizes every request',async()=>{
   assert.equal((await request('/api/access/read','POST',viewer)).status,200);assert.equal((await request('/api/access/edit','POST',viewer)).status,403);
   assert.equal((await request('/api/access/manage','POST',admin)).status,200);assert.equal((await request('/api/access/invalid','POST',admin)).status,403);assert.equal((await request('/api/audit','GET',viewer)).status,403);
   const audit=await (await request('/api/audit','GET',admin)).json();assert(audit.some(e=>e.action==='edit'&&!e.allowed));assert(!JSON.stringify(audit).includes(admin));
  });
  await t.test('session ownership and revocation',async()=>{
   const all=await (await request('/api/sessions','GET',admin)).json();assert.equal(all.length,2);const other=all.find(s=>!s.current);
   assert.equal((await request('/api/sessions/'+other.id,'DELETE',viewer)).status,404);
   assert.equal((await request('/api/sessions/'+other.id,'DELETE',admin)).status,200);
   assert.equal((await request('/api/me','GET',admin2)).status,401);
  });
  await t.test('logout revokes and server time expires old tokens',async()=>{
   assert.equal((await request('/api/logout','POST',viewer)).status,200);assert.equal((await request('/api/me','GET',viewer)).status,401);
   clock+=10001;assert.equal((await request('/api/me','GET',admin)).status,401);
  });
  await t.test('login quota is bounded',async()=>{
   for(let i=0;i<4;i++)assert.equal((await request('/api/login','POST','',{username:'unknown',password:'wrong'})).status,401);
   assert.equal((await request('/api/login','POST','',{username:'admin',password:'identity-lab-demo-only'})).status,429);
  });
 }finally{server.closeAllConnections();await new Promise(r=>server.close(r));}
});
