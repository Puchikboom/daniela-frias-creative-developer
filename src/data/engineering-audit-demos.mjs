export const auditKinds=['wordpress-security-auditor','typed-api-contract-checker','website-qa-auditor','repo-review-agent'];
export const scenarios=['clean','issues','unknown'];
const result=(rule,state,evidence)=>({rule,state,evidence});
export function wpFixture(scenario){
 const secure={https:true,headers:{'strict-transport-security':'max-age=31536000','content-security-policy':"default-src 'self'",'x-content-type-options':'nosniff'},endpoint:200};
 return scenario==='clean'?secure:scenario==='issues'?{https:true,headers:{'x-content-type-options':'nosniff'},endpoint:200}:{https:null,headers:null,endpoint:null};
}
export function auditWordPress(f){
 const state=(v)=>v===null?'unknown':v?'pass':'review';
 const rows=[result('https',state(f.https),f.https===null?'No response':f.https?'HTTPS':'HTTP')];
 for(const [header,rule] of [['strict-transport-security','hsts'],['content-security-policy','csp'],['x-content-type-options','nosniff']]){
  const value=f.headers?.[header];rows.push(result(rule,f.headers===null?'unknown':value?'pass':'review',f.headers===null?'No response':value||'Absent'));
 }
 rows.push(result('endpoint',f.endpoint===null?'unknown':'info',f.endpoint===null?'No response':'HTTP '+f.endpoint));
 return rows;
}
export function apiFixture(scenario){
 return scenario==='clean'?{status:200,body:'{"id":42,"name":"Sample product","active":true}'}:scenario==='issues'?{status:500,body:'{"id":"42","name":null}'}:{status:200,body:'not JSON'};
}
export function auditContract(status,body){
 const rows=[result('status',Number(status)===200?'pass':'review','HTTP '+status+' / 200')];
 let data;try{data=JSON.parse(body);}catch{return [...rows,result('json','review','Invalid JSON'),...['id','name','active'].map(k=>result('field-'+k,'unknown','Cannot inspect invalid JSON'))];}
 rows.push(result('json','pass','Valid JSON'));
 for(const [key,type] of [['id','number'],['name','string'],['active','boolean']]){
  const present=data!==null&&typeof data==='object'&&!Array.isArray(data)&&Object.hasOwn(data,key);
  rows.push(result('field-'+key,present&&typeof data[key]===type?'pass':'review',present?typeof data[key]+' / '+type:'Missing / '+type));
 }
 return rows;
}
export function webFixture(scenario){
 return [
 {path:'/',title:'Fictional studio',description:'A studio',ids:['home'],links:['/about/#team','/work/']},
 {path:'/about/',title:scenario==='issues'?'':'About',description:'About us',ids:scenario==='issues'?['intro']:['team'],links:['/']},
 ...(scenario==='unknown'?[]:[{path:'/work/',title:'Work',description:scenario==='issues'?'':'Projects',ids:['portfolio'],links:scenario==='issues'?['/missing/']:['/#home']}])
 ];
}
export function auditWebsite(pages){
 const map=new Map(pages.map(p=>[p.path,p]));const rows=[];
 for(const p of pages){
  rows.push(result('title',p.title.trim()?'pass':'review',p.path),result('description',p.description.trim()?'pass':'review',p.path));
  for(const link of p.links){
   const [path,fragment]=link.split('#'),target=map.get(path||p.path);
   rows.push(result('link',target&&(!fragment||target.ids.includes(fragment))?'pass':'review',p.path+' → '+link));
  }
 }
 return rows;
}
export function repoFixture(scenario){
 const files=[{path:'src/app.js',content:'export const ready = true;\n'},{path:'src/config.js',content:'export const mode = "production";\n'}];
 if(scenario==='issues'){files[0].content+='console.debug("Synthetic debug");\n';files[1].content+='const api_key = "DEMO_ONLY_NOT_A_REAL_SECRET";\n';}
 if(scenario==='unknown')files.push({path:'assets/bundle.js',content:null});
 return files;
}
export function auditRepo(files){
 const rows=[];
 for(const f of files){
  if(f.content===null){rows.push(result('file','unknown',f.path+' · skipped'));continue;}
  const debug=/\bconsole\.(debug|log)\s*\(/.test(f.content);
  const secret=/\b(?:api_key|password|token)\s*=\s*["'][^"']+["']/i.test(f.content);
  rows.push(result('debug',debug?'review':'pass',f.path),result('credential',secret?'review':'pass',f.path+(secret?' · [REDACTED]':'')));
 }
 return rows;
}
export function summarizeAudit(rows){return {pass:rows.filter(r=>r.state==='pass').length,review:rows.filter(r=>r.state==='review').length,unknown:rows.filter(r=>r.state==='unknown').length,info:rows.filter(r=>r.state==='info').length};}
