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
