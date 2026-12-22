import assert from 'node:assert/strict';
import {test} from 'node:test';
import {engineeringProjects,repositoryUrl,evidenceUrl} from '../src/data/engineering-projects.js';
import {initialWorkflow,workflowStep,initialOutbox,outboxStep} from '../src/data/engineering-simulation.mjs';
test('catalogue has 17 distinct and bilingual cases',()=>{
 assert.equal(engineeringProjects.length,17);assert.equal(new Set(engineeringProjects.map(p=>p.slug)).size,17);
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
