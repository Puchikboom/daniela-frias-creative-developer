export const requestStates=['draft','submitted','approved','rejected'];
export const gameStates=['backlog','playing','completed'];
export const platforms=['PC','Switch','PlayStation','Xbox'];
export function enterpriseSeed(){
 return {next:4,items:[
 {id:1,title:'Accessibility audit',team:'Product',amount:2400,status:'submitted',version:2},
 {id:2,title:'Build infrastructure',team:'Engineering',amount:1800,status:'approved',version:3},
 {id:3,title:'Research licenses',team:'Design',amount:750,status:'draft',version:1}
 ],events:[{id:2,action:'approved',version:3},{id:1,action:'submitted',version:2},{id:3,action:'created',version:1}]};
}
export function gameSeed(){
 return {next:5,items:[
 {id:1,title:'The Lantern Archive',platform:'PC',status:'playing',hours:14},
 {id:2,title:'Orchard of Stars',platform:'Switch',status:'backlog',hours:0},
 {id:3,title:'Ashfall Observatory',platform:'PlayStation',status:'completed',hours:22},
 {id:4,title:'Neon Tides',platform:'Xbox',status:'backlog',hours:0}
 ]};
}
const clean=v=>typeof v==='string'?v.trim():'';
const fail=code=>{throw new Error(code)};
export function createRequest(state,input){
 const title=clean(input.title),team=clean(input.team),amount=Number(input.amount);
 if(!title||title.length>90||!team||team.length>50||!Number.isFinite(amount)||amount<=0||amount>1000000)fail('invalid');
 const row={id:state.next,title,team,amount:Math.round(amount*100)/100,status:'draft',version:1};
 if(row.amount<=0)fail('invalid');
 return {next:state.next+1,items:[row,...state.items],events:[{id:row.id,action:'created',version:1},...state.events]};
}
export function transition(state,id,action,expected){
 const row=state.items.find(r=>r.id===id);
 if(!row)fail('missing');
 if(row.version!==expected)fail('conflict');
 if(!((row.status==='draft'&&action==='submitted')||(row.status==='submitted'&&['approved','rejected'].includes(action))))fail('transition');
 const updated={...row,status:action,version:row.version+1};
 return {...state,items:state.items.map(r=>r.id===id?updated:r),events:[{id,action,version:updated.version},...state.events]};
}
export function saveGame(state,input,id=null){
 const title=clean(input.title),platform=input.platform,status=input.status,hours=Number(input.hours);
 if(!title||title.length>90||!platforms.includes(platform)||!gameStates.includes(status)||!Number.isFinite(hours)||hours<0||hours>10000)fail('invalid');
 if(state.items.some(r=>r.id!==id&&r.title.toLowerCase()===title.toLowerCase()&&r.platform===platform))fail('duplicate');
 if(id!==null&&!state.items.some(r=>r.id===id))fail('missing');
 const row={id:id??state.next,title,platform,status,hours:Math.round(hours*10)/10};
 return {next:state.next+(id===null?1:0),items:id===null?[row,...state.items]:state.items.map(r=>r.id===id?row:r)};
}
export function deleteGame(state,id){
 if(!state.items.some(r=>r.id===id))fail('missing');
 return {...state,items:state.items.filter(r=>r.id!==id)};
}
export function metrics(state,game){
 return game?[state.items.length,state.items.filter(r=>r.status==='completed').length,state.items.reduce((n,r)=>n+r.hours,0)]:[state.items.length,state.items.filter(r=>r.status==='submitted').length,state.items.filter(r=>r.status==='approved').reduce((n,r)=>n+r.amount,0)];
}
export function validState(state,game){
 if(!state||!Array.isArray(state.items)||!Number.isSafeInteger(state.next)||state.next<1)return false;
 const ids=new Set();
 for(const r of state.items){
  if(!r||!Number.isSafeInteger(r.id)||r.id<1||r.id>=state.next||ids.has(r.id)||typeof r.title!=='string'||!r.title.trim()||r.title.length>90)return false;
  ids.add(r.id);
  if(game){if(!platforms.includes(r.platform)||!gameStates.includes(r.status)||!Number.isFinite(r.hours)||r.hours<0||r.hours>10000)return false;}
  else if(typeof r.team!=='string'||!r.team.trim()||r.team.length>50||!requestStates.includes(r.status)||!Number.isFinite(r.amount)||r.amount<=0||r.amount>1000000||!Number.isSafeInteger(r.version)||r.version<1)return false;
 }
 return game||(Array.isArray(state.events)&&state.events.every(e=>e&&ids.has(e.id)&&['created',...requestStates].includes(e.action)&&Number.isSafeInteger(e.version)&&e.version>=1));
}
