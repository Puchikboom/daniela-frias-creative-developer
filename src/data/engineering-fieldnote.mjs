export const tasks=[{id:'access',en:'Entrance & access',es:'Entrada y acceso'},{id:'lighting',en:'Lighting',es:'Iluminación'},{id:'signage',en:'Wayfinding',es:'Señalización'},{id:'workspace',en:'Workspace',es:'Área de trabajo'}];
export const seed=()=>({items:tasks.map(({id})=>({id,status:'pending',note:''})),submitted:false});
export const ready=s=>s.items.every(x=>x.status!=='pending'&&(x.status!=='issue'||x.note.trim()));
export const valid=s=>!!s&&typeof s.submitted==='boolean'&&Array.isArray(s.items)&&s.items.length===tasks.length&&tasks.every((t,i)=>s.items[i]?.id===t.id&&['pending','pass','issue'].includes(s.items[i].status)&&typeof s.items[i].note==='string'&&s.items[i].note.length<=300)&&(!s.submitted||ready(s));
export const progress=s=>({done:s.items.filter(x=>x.status!=='pending').length,issues:s.items.filter(x=>x.status==='issue').length});
export function update(s,id,status,note){if(s.submitted)throw Error('locked');if(!tasks.some(t=>t.id===id)||!['pending','pass','issue'].includes(status)||typeof note!=='string'||note.length>300)throw Error('invalid');return {...s,items:s.items.map(x=>x.id===id?{id,status,note}:x)}}
export function submit(s){if(s.submitted||!ready(s))throw Error('incomplete');return {...s,submitted:true}}
