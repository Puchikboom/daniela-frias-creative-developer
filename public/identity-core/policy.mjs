export const roles=['viewer','editor','admin'];
export const actions=['read','edit','manage','export'];
const matrix={viewer:['read'],editor:['read','edit'],admin:['read','edit','manage','export']};
export function decide(role,action,active=true){
 if(!active)return {allowed:false,reason:'inactive'};
 if(!roles.includes(role)||!actions.includes(action))return {allowed:false,reason:'unknown'};
 return matrix[role].includes(action)?{allowed:true,reason:'granted'}:{allowed:false,reason:'denied'};
}
export function fixture(){return {sessions:[{id:'S-104',name:'Avery Chen',role:'admin',device:'Desktop',active:true},{id:'S-105',name:'Maya Brooks',role:'editor',device:'Laptop',active:true},{id:'S-106',name:'Noah Ellis',role:'viewer',device:'Mobile',active:true}],events:[]};}
export function event(state,id,action){
 const s=state.sessions.find(s=>s.id===id);const result=decide(s?.role,action,Boolean(s?.active));
 return {...state,events:[{id:(state.events[0]?.id??0)+1,session:id,action,...result},...state.events].slice(0,100)};
}
export function revoke(state,id){
 return {...state,sessions:state.sessions.map(s=>s.id===id?{...s,active:false}:s)};
}
