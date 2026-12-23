export const lessons=[
 {id:'observe',minutes:8,title:{en:'Observe before you design',es:'Observa antes de diseñar'},topic:{en:'Find the actual problem',es:'Encuentra el problema real'}},
 {id:'map',minutes:12,title:{en:'Map the user journey',es:'Traza el recorrido del usuario'},topic:{en:'Connect actions and friction',es:'Conecta acciones y fricciones'}},
 {id:'test',minutes:10,title:{en:'Test your assumptions',es:'Pon a prueba tus hipótesis'},topic:{en:'Measure evidence, not opinions',es:'Mide evidencias, no opiniones'}}
];
const answers=[1,0,2];
export const seed=()=>({version:0,completed:[],attempts:[],passed:false});
export function progress(s){return {done:s.completed.length,total:lessons.length,percent:Math.round(s.completed.length/lessons.length*100),unlocked:s.completed.length===lessons.length};}
export function step(s,c){
 if(!c||typeof c!=='object'||!Number.isSafeInteger(c.version)||c.version!==s.version)throw Error('conflict');
 if(c.type==='lesson'){
  const index=lessons.findIndex(l=>l.id===c.id);
  if(index<0)throw Error('invalid');
  if(index<s.completed.length)return s;
  if(index!==s.completed.length)throw Error('locked');
  return {...s,completed:[...s.completed,c.id],version:s.version+1};
 }
 if(c.type==='quiz'){
  if(!progress(s).unlocked)throw Error('locked');
  if(s.passed)throw Error('completed');
  if(!Array.isArray(c.answers)||c.answers.length!==answers.length||c.answers.some(x=>!Number.isInteger(x)||x<0||x>2))throw Error('invalid');
  const score=answers.reduce((n,a,i)=>n+Number(a===c.answers[i]),0);
  return {...s,version:s.version+1,passed:score===answers.length,attempts:[...s.attempts,{score,total:answers.length}]};
 }
 throw Error('invalid');
}
