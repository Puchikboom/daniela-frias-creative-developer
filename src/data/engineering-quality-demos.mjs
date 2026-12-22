const baseline=[{path:'/about/',rule:'missing-description',severity:'warning'}];
export function inspectRelease({regression=false,oversize=false,fixBaseline=false,budget=160}={}){
 if(!Number.isFinite(budget)||budget<1)throw new Error('Invalid budget');
 const pages=[{path:'/',title:'Studio',description:'A fictional studio',bytes:124*1024},{path:'/about/',title:'About',description:fixBaseline?'About the studio':'',bytes:86*1024},{path:'/work/',title:regression?'':'Work',description:'Selected work',bytes:(oversize?220:142)*1024}];
 const issues=[];
 for(const p of pages){
  if(!p.title.trim())issues.push({path:p.path,rule:'missing-title',severity:'error'});
  if(!p.description.trim())issues.push({path:p.path,rule:'missing-description',severity:'warning'});
  if(p.bytes>budget*1024)issues.push({path:p.path,rule:'size-budget',severity:'error'});
 }
 const keys=new Map();const key=r=>r.path+'|'+r.rule+'|'+r.severity;
 for(const r of baseline)keys.set(key(r),(keys.get(key(r))||0)+1);
 const findings=issues.map(r=>{const k=key(r),n=keys.get(k)||0;if(n)keys.set(k,n-1);return {...r,state:n?'existing':'new'};});
 return {pages,findings,resolved:[...keys.values()].reduce((a,b)=>a+b,0),passed:!findings.some(r=>r.state==='new'),newCount:findings.filter(r=>r.state==='new').length};
}
export const wpFixture=[
 {id:1,type:'page',status:'publish',title:'Our studio',slug:'our-studio',old:'/our-studio/',body:'A fictional design studio.',media:['studio.webp']},
 {id:2,type:'post',status:'publish',title:'Field notes',slug:'field-notes',old:'/2025/field-notes/',body:'Notes from our workshop.',media:['notes.webp']},
 {id:3,type:'post',status:'publish',title:'Field notes: part two',slug:'field-notes',old:'/2026/field-notes/',body:'A follow-up article.',media:['notes.webp','detail.webp']},
 {id:4,type:'post',status:'draft',title:'Unpublished interview',slug:'interview',old:'/interview/',body:'Draft content.',media:['draft.webp']},
 {id:5,type:'page',status:'publish',title:'Contact',slug:'contact',old:'/contact/',body:'Get in touch.',media:[]},
 {id:6,type:'attachment',status:'inherit',title:'Studio image',slug:'studio',old:'/studio/',body:'',media:['studio.webp']}
];
export function stageMigration(records=wpFixture,{type='all',prefix='/notes/'}={}){
 if(!['all','page','post'].includes(type)||!/^\/[a-z0-9-]+\/$/.test(prefix))throw new Error('Invalid migration configuration');
 const items=[],skipped=[],redirects=[],assets=new Map(),used=new Set();
 for(const r of records){
  if(!['post','page'].includes(r.type)||r.status!=='publish'||(type!=='all'&&type!==r.type)){skipped.push({id:r.id,title:r.title,reason:r.status!=='publish'?'unpublished':'type'});continue;}
  let slug=r.slug.toLowerCase().replace(/[^a-z0-9-]+/g,'-').replace(/^-+|-+$/g,'')||'content';
  const base=(r.type==='post'?prefix:'/')+slug;
  let path=base+'/',suffix=2;
  while(used.has(path))path=base+'-'+suffix+++'/';
  used.add(path);
  items.push({id:r.id,title:r.title,type:r.type,source:r.old,path,collision:path!==base+'/',body:r.body});
  if(path!==r.old)redirects.push({from:r.old,to:path});
  for(const asset of r.media)assets.set(asset,(assets.get(asset)||0)+1);
 }
 return {items,skipped,redirects,assets:[...assets].map(([name,uses])=>({name,uses})),collisions:items.filter(r=>r.collision).length};
}
