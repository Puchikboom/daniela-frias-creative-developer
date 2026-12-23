import assert from 'node:assert/strict';
import {test} from 'node:test';
import {engineeringProjects,repositoryUrl,evidenceUrl} from '../src/data/engineering-projects.js';
import {initialWorkflow,workflowStep,initialOutbox,outboxStep} from '../src/data/engineering-simulation.mjs';
test('catalogue has 26 distinct and bilingual cases',()=>{
 assert.equal(engineeringProjects.length,26);assert.equal(new Set(engineeringProjects.map(p=>p.slug)).size,26);
 for(const p of engineeringProjects){for(const key of ['problem','decision','evidence','scope'])for(const lang of ['en','es'])assert(p[key][lang].length>10);assert(p.flow.length===3);assert(repositoryUrl(p).startsWith('https://github.com/Puchikboom/'));assert(evidenceUrl(p).includes('/actions'));}
});
test('stale decision cannot change accepted transition',()=>{
 let p=workflowStep(initialWorkflow(),'submitted');p=workflowStep(p,'approved');p=workflowStep(p,'rejected');assert.equal(p.state,'approved');assert.equal(p.version,3);assert.equal(p.events.length,2);assert.equal(p.conflict,true);
});
test('duplicate delivery changes projection once',()=>{
 let p=initialOutbox();for(const action of ['order','relay','duplicate','consume','consume'])p=outboxStep(p,action);assert.deepEqual(p,{orders:1,pending:0,published:1,queue:0,inbox:1,projection:1});
});

import {enterpriseSeed,gameSeed,createRequest,transition,saveGame,deleteGame,metrics,validState} from '../src/data/engineering-demo-models.mjs';
test('procurement workflow and optimistic locking',()=>{
 let s=enterpriseSeed();s=createRequest(s,{title:'Test purchase',team:'QA',amount:500});
 const id=s.next-1;s=transition(s,id,'submitted',1);s=transition(s,id,'approved',2);
 assert.throws(()=>transition(s,id,'rejected',2),/conflict/);
 assert.throws(()=>transition(s,id,'rejected',3),/transition/);
 assert.equal(s.events.filter(e=>e.id===id).length,3);
 assert.deepEqual(metrics(s,false),[4,1,2300]);assert(validState(s,false));
 assert.throws(()=>createRequest(s,{title:'bad',team:'QA',amount:-1}),/invalid/);
});
test('game collection lifecycle, duplicate guard and metrics',()=>{
 let s=gameSeed();s=saveGame(s,{title:'Test game',platform:'PC',status:'backlog',hours:0});
 const id=s.next-1;assert.throws(()=>saveGame(s,{title:'test game',platform:'PC',status:'playing',hours:2}),/duplicate/);
 s=saveGame(s,{title:'Test game',platform:'PC',status:'completed',hours:10},id);
 assert.deepEqual(metrics(s,true),[5,2,46]);assert(validState(s,true));
 assert(!validState({...s,next:1},true));s=deleteGame(s,id);assert.equal(s.items.length,4);
 assert.throws(()=>saveGame(s,{title:'Test',platform:'PC',status:'playing',hours:-2}),/invalid/);
});

import {flowSeed,flowAction,generateOrders,buildIndex,runQuery,regions,statuses} from '../src/data/engineering-observability.mjs';
test('consumer interrupted after projection can retry without duplicate business effects',()=>{
 let s=flowSeed();for(const action of ['order','relay','duplicate','crash','consume','consume'])s=flowAction(s,action);
 assert.equal(s.queue.length,0);assert.deepEqual(s.inbox,[1]);assert.equal(s.projection.length,1);
 assert.equal(s.log.filter(x=>x.kind==='ignored').length,2);
 assert.equal(flowAction(s,'consume'),s);
});
test('composite index and full scan yield identical matching records and totals',()=>{
 const rows=generateOrders(12000),index=buildIndex(rows);for(const region of regions)for(const status of statuses){
  const a=runQuery(rows,index,region,status,'scan'),b=runQuery(rows,index,region,status,'index');
  assert.deepEqual(a.preview,b.preview);assert.equal(a.matched,b.matched);assert.equal(a.totalCents,b.totalCents);assert(b.examined<a.examined);
 }
});

import {inspectRelease,stageMigration,wpFixture} from '../src/data/engineering-quality-demos.mjs';
test('release gate accepts known baseline but fails new regressions and resolves fixed findings',()=>{
 const a=inspectRelease();assert(a.passed);assert.equal(a.newCount,0);assert.equal(a.findings.length,1);
 const b=inspectRelease({regression:true,oversize:true,fixBaseline:true});assert(!b.passed);assert.equal(b.newCount,2);assert.equal(b.resolved,1);
 assert.equal(inspectRelease({budget:120}).newCount,2);
});
test('migration stages only published pages and posts with unique paths, redirects and deduplicated media',()=>{
 const a=stageMigration(wpFixture);assert.equal(a.items.length,4);assert.equal(a.skipped.length,2);assert.equal(a.collisions,1);
 assert.equal(new Set(a.items.map(r=>r.path)).size,4);assert.equal(a.redirects.length,2);
 assert.equal(a.assets.find(a=>a.name==='notes.webp').uses,2);
 const b=stageMigration(wpFixture,{type:'post',prefix:'/blog/'});assert.equal(b.items.length,2);assert.equal(b.items[1].path,'/blog/field-notes-2/');
 assert.throws(()=>stageMigration(wpFixture,{prefix:'bad'}),/Invalid/);
});

import {orderSeed,addOrder,advanceOrder,contrast,inspectFixture,analyticsRows,analyze} from '../src/data/engineering-operations-insights.mjs';
test('operations work order creation and legal transitions',()=>{
 let rows=addOrder(orderSeed(),{title:'QA release',team:'Engineering',priority:'high'});
 assert.equal(rows[3].id,4);assert.throws(()=>advanceOrder(rows,4,'completed'),/Invalid/);
 rows=advanceOrder(rows,4,'in-progress');rows=advanceOrder(rows,4,'completed');assert.equal(rows[3].status,'completed');
 assert.throws(()=>addOrder(rows,{title:' ',team:'Engineering',priority:'normal'}),/Invalid/);
});
test('controlled accessibility checks compute luminance and viewport overflow',()=>{
 assert.equal(contrast('#000000','#ffffff'),21);assert.equal(inspectFixture().failed,0);
 const r=inspectFixture({label:false,foreground:'#aaaaaa',width:600,viewport:390});
 assert.equal(r.failed,3);assert.equal(r.overflow,210);assert(r.ratio<4.5);
});
test('analytics filters preserve monthly aggregate and exact totals',()=>{
 const rows=analyticsRows(),all=analyze(rows),a=analyze(rows,{region:'North',category:'QA'});
 assert.equal(all.records,54);assert.equal(a.records,6);assert.equal(a.monthly.reduce((s,r)=>s+r.revenue,0),a.revenue);
 assert.equal(a.average,a.revenue/a.orders);assert.equal(analyze(rows,{region:'unknown'}).average,0);
});

import {wpFixture as securityFixture,auditWordPress,apiFixture,auditContract,webFixture,auditWebsite,repoFixture,auditRepo,summarizeAudit} from '../src/data/engineering-audit-demos.mjs';
test('WordPress passive observations distinguish absence from no response',()=>{
 assert.equal(summarizeAudit(auditWordPress(securityFixture('clean'))).review,0);
 assert.equal(summarizeAudit(auditWordPress(securityFixture('issues'))).review,2);
 assert.equal(summarizeAudit(auditWordPress(securityFixture('unknown'))).unknown,5);
});
test('API contract detects status, invalid JSON and field type discrepancies',()=>{
 const clean=apiFixture('clean');assert.equal(summarizeAudit(auditContract(clean.status,clean.body)).pass,5);
 const bad=apiFixture('issues');assert.equal(summarizeAudit(auditContract(bad.status,bad.body)).review,4);
 assert.equal(summarizeAudit(auditContract(200,'invalid')).unknown,3);
 assert.equal(summarizeAudit(auditContract(200,'null')).review,3);
});
test('website QA distinguishes missing metadata, routes and fragments',()=>{
 assert.equal(summarizeAudit(auditWebsite(webFixture('clean'))).review,0);
 const issues=auditWebsite(webFixture('issues')).filter(r=>r.state==='review');
 assert.equal(issues.length,4);assert(issues.some(r=>r.evidence.includes('#team')));
});
test('repo inspection redacts synthetic secret-like strings and skips unavailable files',()=>{
 const issues=auditRepo(repoFixture('issues'));assert.equal(summarizeAudit(issues).review,2);
 assert(JSON.stringify(issues).includes('[REDACTED]'));assert(!JSON.stringify(issues).includes('DEMO_ONLY_NOT_A_REAL_SECRET'));
 assert.equal(summarizeAudit(auditRepo(repoFixture('unknown'))).unknown,1);
});

import {commerceSeed,reserve,editorialSeed,editorialStep} from '../src/data/engineering-fullstack-demos.mjs';
test('checkout is atomic and retry is idempotent',()=>{
 let s=commerceSeed();s=reserve(s,2,'order-1').state;assert.equal(s.stock,1);assert.equal(s.total,9800);
 assert.equal(reserve(s,2,'order-1').state,s);assert.throws(()=>reserve(s,1,'order-1'),/key-conflict/);
 assert.throws(()=>reserve(s,2,'order-2'),/stock/);assert.equal(s.orders.length,1);
});
test('editorial publish and stale edits preserve revision history',()=>{
 let s=editorialSeed();s=editorialStep(s,'publish',1);assert.equal(s.entry.status,'published');
 assert.throws(()=>editorialStep(s,'save',1,{title:'bad',body:'bad'}),/conflict/);
 s=editorialStep(s,'save',2,{title:'Updated',body:'Text'});assert.equal(s.entry.status,'draft');assert.equal(s.revisions.length,3);
 assert.equal(s.revisions[1].status,'published');assert.equal(s.entry.version,3);
});

import {seed as fieldSeed,valid as fieldValid,progress as fieldProgress,ready as fieldReady,update as fieldUpdate,submit as fieldSubmit} from '../src/data/engineering-fieldnote.mjs';
test('Fieldnote enforces complete observations, issue notes and immutable submission',()=>{
 let s=fieldSeed();assert(fieldValid(s));assert.throws(()=>fieldSubmit(s),/incomplete/);
 s=fieldUpdate(s,'access','pass','');s=fieldUpdate(s,'lighting','issue','');s=fieldUpdate(s,'signage','pass','');s=fieldUpdate(s,'workspace','pass','');
 assert.equal(fieldProgress(s).done,4);assert(!fieldReady(s));s=fieldUpdate(s,'lighting','issue','Fictional note');assert(fieldReady(s));
 s=fieldSubmit(s);assert(fieldValid(s));assert.throws(()=>fieldUpdate(s,'access','pending',''),/locked/);assert(!fieldValid({...s,items:[]}));
});

import {bookingSeed,book,cancel,validBooking,focusSeed,addTask,toggle,remove,focusStats,validFocus} from '../src/data/engineering-mobile-products.mjs';
test('Stillroom prevents conflicting local reservations and releases cancelled slots',()=>{
 let s=bookingSeed();assert(validBooking(s));assert.throws(()=>book(s,'Oak','2027-01-06','10:30'),/conflict/);
 s=book(s,'Oak','2027-01-06','09:00');assert.equal(s.bookings.length,2);s=cancel(s,2);assert.equal(s.bookings.length,1);
 assert.equal(book(s,'Oak','2027-01-06','09:00').bookings.length,2);assert.throws(()=>book(s,'Oak','bad','09:00'),/invalid/);
});
test('Daymark recalculates progress through add, toggle and remove',()=>{
 let s=focusSeed();assert(validFocus(s));assert.deepEqual(focusStats(s),{done:1,total:3,remaining:45});
 s=addTask(s,'QA',30);s=toggle(s,4);assert.deepEqual(focusStats(s),{done:2,total:4,remaining:45});
 s=remove(s,1);assert.equal(focusStats(s).remaining,20);assert.throws(()=>addTask(s,'',15),/invalid/);
});

test('AI cases link to the real repositories and retrieval lab',()=>{const ai=engineeringProjects.filter(p=>p.category==='ai');assert.equal(ai.length,3);assert.equal(repositoryUrl(ai.find(p=>p.slug==='evidence-api')),'https://github.com/Puchikboom/daniela-frias-creative-developer/tree/main/labs/evidence-api');assert(evidenceUrl(ai.find(p=>p.slug==='localai-studio')).endsWith('/49373038700'));assert(evidenceUrl(ai.find(p=>p.slug==='modelbench')).endsWith('/49374536529'));});
