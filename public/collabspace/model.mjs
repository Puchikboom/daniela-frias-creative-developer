export const LIMIT = 12000;
export function seed(lang='en'){
 const es=lang==='es';
 const body=es?'Nuestro objetivo es diseñar una experiencia de incorporación clara, humana y accesible.\n\nLa primera fase concentra el trabajo en la navegación, la jerarquía visual y los estados de carga.\n\nAntes de publicar, validaremos el prototipo con teclado, lectores de pantalla y dispositivos móviles.':'Our goal is to create an onboarding experience that feels clear, human and accessible.\n\nThe first phase focuses on navigation, visual hierarchy and loading states.\n\nBefore release, we will validate the prototype with keyboards, screen readers and mobile devices.';
 const title=es?'Una mejor bienvenida':'A better welcome';
 return {revision:1,title,body,comments:[],history:[{revision:1,title,body,author:'Studio',at:'2027-01-01T00:00:00.000Z'}]};
}
export class DomainError extends Error{constructor(code){super(code);this.code=code;}}
const valid=(s,max)=>typeof s==='string'&&s.trim().length>0&&s.length<=max;
export function apply(state,action,at=new Date().toISOString()){
 if(!action||!valid(action.author,40))throw new DomainError('invalid');
 if(action.revision!==state.revision)throw new DomainError('conflict');
 const next={...state,revision:state.revision+1};
 if(action.type==='save'){
  if(!valid(action.title,100)||!valid(action.body,LIMIT))throw new DomainError('invalid');
  next.title=action.title.trim();next.body=action.body;
 }else if(action.type==='restore'){
  const old=state.history.find(x=>x.revision===action.target);if(!old)throw new DomainError('invalid');
  next.title=old.title;next.body=old.body;
 }else if(action.type==='comment'){
  if(!valid(action.text,500)||state.comments.length>=100)throw new DomainError('invalid');
  next.comments=[...state.comments,{id:next.revision,author:action.author,text:action.text.trim(),resolved:false,at}];
 }else if(action.type==='resolve'){
  const old=state.comments.find(x=>x.id===action.id);
  if(!old||old.resolved)throw new DomainError('invalid');
  next.comments=state.comments.map(x=>x.id===action.id?{...x,resolved:true}:x);
 }else throw new DomainError('invalid');
 next.history=[...state.history,{revision:next.revision,title:next.title,body:next.body,author:action.author,at}].slice(-30);
 return next;
}
export function stats(state){return {words:state.body.trim().split(/\s+/).filter(Boolean).length,open:state.comments.filter(x=>!x.resolved).length,revision:state.revision};}
