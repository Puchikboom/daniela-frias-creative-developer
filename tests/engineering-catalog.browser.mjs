import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {chromium} from 'playwright';
const origin='http://127.0.0.1:4329';
const server=spawn('npm',['exec','--','astro','preview','--host','127.0.0.1','--port','4329'],{stdio:'inherit',detached:true});
let browser;
try{
 let ready=false;
 for(let i=0;i<40;i++){try{const r=await fetch(origin+'/en/engineering/');if(r.ok){ready=true;break;}}catch{}await new Promise(r=>setTimeout(r,500));}
 assert(ready,'Preview started');
 browser=await chromium.launch();
 for(const lang of ['en','es']){
  const page=await browser.newPage({viewport:{width:390,height:844}});
  await page.goto(origin+'/'+lang+'/work/');
  const visualSlugs=['lunaria','threadlab','synova','vinewinner','herb-agency','shuttleflow','fitonist','lintas','automatepro','collaborative-board','carelink'];
  assert.equal(await page.locator('[data-work-card]').count(),11);
  for(const slug of visualSlugs){
    const card=page.locator('[data-work-card][href="/'+lang+'/work/'+slug+'/"]');
    assert.equal(await card.count(),1);
    assert(await card.locator('img').getAttribute('src'),'Original image retained: '+slug);
  }
  assert.equal(await page.locator('[data-engineering-project]:visible').count(),17);
  await page.locator('[data-category-filter=systems]').click();
  assert.equal(await page.locator('[data-engineering-project]:visible').count(),4);
  assert.equal(await page.locator('[data-work-card]:visible').count(),11);
  await page.locator('[data-filter=concept]').click();
  assert.equal(await page.locator('[data-engineering-project]:visible').count(),4);
  await page.locator('[data-filter=all]').click();
  assert.equal(await page.locator('[data-work-card]:visible').count(),11);
  await page.goto(origin+'/'+lang+'/engineering/');
  await page.locator('#engineering-catalog').waitFor();
  assert.equal(await page.locator('[data-engineering-project]').count(),17);
  await page.locator('[data-category-filter=systems]').click();
  assert.equal(await page.locator('[data-engineering-project]:visible').count(),4);
  await page.locator('[data-category-filter=all]').click();
  assert.equal(await page.locator('[data-engineering-project]:visible').count(),17);
  await page.locator('[data-engineering-project] h3 a').first().click();
  await page.waitForURL('**/engineering/cases/enterprise-core/');
  await page.locator('[data-action=submitted]').click();
  await page.locator('[data-action=approved]').click();
  await page.locator('[data-action=rejected]').click();
  assert.equal(await page.locator('[data-value=version]').textContent(),'3');
  assert.equal(await page.locator('[data-value=events]').textContent(),'2');
  await page.goto(origin+'/'+lang+'/engineering/cases/eventflow/');
  for(const action of ['order','relay','duplicate','consume','consume'])await page.locator('[data-action='+action+']').click();
  assert.equal(await page.locator('[data-value=projection]').textContent(),'1');
  assert.equal(await page.locator('[data-value=queue]').textContent(),'0');
  assert(await page.locator('.case-page').evaluate(el=>el.scrollWidth<=el.clientWidth+1),'case content fits mobile');
  await page.close();
 }
}finally{
 await browser?.close();
 if(server.pid){try{process.kill(-server.pid,'SIGTERM');}catch{}}
}
