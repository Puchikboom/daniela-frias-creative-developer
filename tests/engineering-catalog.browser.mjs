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
  await page.goto(origin+'/'+lang+'/engineering/cases/enterprise-core/');
  await page.locator('a[href="/'+lang+'/engineering/demos/enterprise-core/"]').click();
  await page.locator('[data-record]').first().waitFor();
  await page.locator('[data-new]').click();
  await page.locator('[name=title]').fill('Browser check');
  await page.locator('[name=team]').fill('QA');
  await page.locator('[name=amount]').fill('125');
  await page.locator('[data-form] button[type=submit]').click();
  await page.locator('[data-demo-action=submit]').click();
  await page.locator('[data-demo-action=approve]').click();
  await page.locator('[data-demo-action=stale]').click();
  assert.match(await page.locator('[data-message]').textContent(),/Conflict|Conflicto/);
  assert.equal(await page.locator('[data-audit] li').count(),6);
  await page.reload();
  await page.locator('[data-record]').first().waitFor();
  assert.equal(await page.locator('[data-record]').count(),4);
  await page.locator('[data-reset]').click();
  assert.equal(await page.locator('[data-record]').count(),3);
  assert(await page.locator('[data-product-demo]').evaluate(el=>el.scrollWidth<=el.clientWidth+1));
  await page.goto(origin+'/'+lang+'/engineering/demos/gamevault/');
  await page.locator('[data-record]').first().waitFor();
  await page.locator('[data-new]').click();
  await page.locator('[name=title]').fill('Browser game');
  await page.locator('[name=status]').selectOption('completed');
  await page.locator('[name=hours]').fill('5');
  await page.locator('[data-form] button[type=submit]').click();
  await page.locator('[data-search]').fill('Browser game');
  assert.equal(await page.locator('[data-record]').count(),1);
  await page.locator('[data-demo-action=edit]').click();
  await page.locator('[name=hours]').fill('8');
  await page.locator('[data-form] button[type=submit]').click();
  assert.equal(await page.locator('[data-metric="2"]').textContent(),'44');
  page.once('dialog',dialog=>dialog.accept());
  await page.locator('[data-demo-action=remove]').click();
  assert.equal(await page.locator('[data-record]').count(),4);
  assert(await page.locator('[data-product-demo]').evaluate(el=>el.scrollWidth<=el.clientWidth+1));
  await page.goto(origin+'/'+lang+'/engineering/demos/eventflow/');
  await page.locator('[data-value=effects]').waitFor();
  for(const action of ['order','relay','duplicate','crash','consume','consume']) await page.locator('[data-obs='+action+']').click();
  assert.equal(await page.locator('[data-value=effects]').textContent(),'1');
  assert.equal(await page.locator('[data-value=queue]').textContent(),'0');
  assert.equal(await page.locator('[data-projection] p').count(),1);
  await page.locator('[data-obs=reset]').click();
  assert.equal(await page.locator('[data-value=effects]').textContent(),'0');
  assert(await page.locator('[data-observe]').evaluate(el=>el.scrollWidth<=el.clientWidth+1));
  await page.goto(origin+'/'+lang+'/engineering/demos/querylab/');
  await page.locator('[data-obs=run]').waitFor();
  await page.locator('[data-size]').selectOption('24000');
  await page.locator('[data-region]').selectOption('West');
  await page.locator('[data-status]').selectOption('pending');
  await page.locator('[data-obs=run]').click();
  assert.match(await page.locator('[data-equivalent]').textContent(),/Identical|idénticos/);
  assert.notEqual(await page.locator('[data-value=scan]').textContent(),await page.locator('[data-value=index]').textContent());
  assert.equal(await page.locator('[data-preview] tr').count(),8);
  assert(await page.locator('[data-observe]').evaluate(el=>el.scrollWidth<=el.clientWidth+1));
  await page.close();
 }
}finally{
 await browser?.close();
 if(server.pid){try{process.kill(-server.pid,'SIGTERM');}catch{}}
}


