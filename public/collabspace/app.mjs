import {seed,apply,stats} from './model.mjs';
const params=new URLSearchParams(location.search),lang=params.get('lang')==='es'?'es':'en',server=params.get('mode')==='server';
document.documentElement.lang=lang;
const translations={workspace:['Workspace','Espacio de trabajo'],project:['Product brief','Documento de producto'],author:['Your display name','Tu nombre visible'],hint:['Open a second tab to test shared revisions and conflict recovery.','Abre otra pestaña para probar revisiones compartidas y conflictos.'],peer:['Open second tab ↗','Abrir otra pestaña ↗'],crumb:['Studio / Product / Draft','Estudio / Producto / Borrador'],edit:['Document editor','Editor de documento'],save:['Save revision','Guardar revisión'],conflict:['Another revision was saved','Se guardó otra revisión'],explain:['Your draft is still here. Copy it before loading the latest version.','Tu borrador sigue aquí. Cópialo antes de cargar la última versión.'],copy:['Copy my draft','Copiar mi borrador'],load:['Load latest version','Cargar última versión'],title:['Title','Título'],body:['Document text','Texto del documento'],comments:['Comments','Comentarios'],history:['History','Historial'],review:['Review notes','Notas de revisión'],reviewhint:['Leave feedback or resolve a discussion.','Deja comentarios o resuelve una conversación.'],add:['Write a comment','Escribe un comentario'],post:['Post comment','Publicar comentario'],historyhint:['Restore a snapshot as a new revision.','Restaura una copia como una revisión nueva.']};
const t=(a,b)=>lang==='es'?b:a,$=id=>document.getElementById(id);
for(const el of document.querySelectorAll('[data-k]'))el.textContent=t(...translations[el.dataset.k]);
$('back').href=server?'/?mode=server&lang='+lang:'/'+lang+'/engineering/';
$('back').textContent=server?t('Local workspace','Espacio local'):t('Portfolio ↗','Portafolio ↗');
$('mode').textContent=server?t('Local server · live sync','Servidor local · sincronización') :t('Browser demo · same-origin tabs','Demo web · pestañas del mismo origen');
const key='collabspace.v1.'+lang;let state=seed(lang),base=1,dirty=false,conflict=false,busy=false;
const channel=!server&&typeof BroadcastChannel==='function'?new BroadcastChannel(key):null;
const status=(a,b)=>$('status').textContent=t(a,b);
function read(){try{const raw=localStorage.getItem(key);return raw?JSON.parse(raw):seed(lang)}catch{return seed(lang)}}
function button(label,fn){const b=document.createElement('button');b.textContent=label;b.onclick=fn;return b;}
function text(tag,value,cls){const e=document.createElement(tag);e.textContent=value;if(cls)e.className=cls;return e;}
function render(){
 $('revision').textContent=t('Revision ','Revisión ')+state.revision;
 $('words').textContent=$('body').value.trim().split(/\s+/).filter(Boolean).length+t(' words',' palabras');
 $('save').disabled=!dirty||conflict||busy;
 $('title').disabled=busy;$('body').disabled=busy;
 $('conflict').hidden=!conflict;
 $('comments-tab').textContent=t('Comments','Comentarios')+' · '+stats(state).open;
 $('comments').replaceChildren();
 if(!state.comments.length)$('comments').append(text('p',t('No comments yet.','Aún no hay comentarios.'),'hint'));
 for(const c of state.comments){const card=text('div','','comment'+(c.resolved?' resolved':''));card.append(text('strong',c.author),text('p',c.text),text('span',c.resolved?t('Resolved','Resuelto'):t('Open','Abierto'),'meta'));if(!c.resolved){const b=button(t('Resolve','Resolver'),()=>commit({type:'resolve',id:c.id}));b.disabled=busy||dirty||conflict;card.append(document.createElement('br'),b)}$('comments').append(card)}
 $('post').disabled=busy||dirty||conflict;
 $('history').replaceChildren();
 for(const h of [...state.history].reverse()){const card=text('div','','history');card.append(text('strong',t('Revision ','Revisión ')+h.revision),text('div',h.title),text('div',h.author,'meta'));if(h.revision!==state.revision){const b=button(t('Restore as new','Restaurar como nueva'),()=>commit({type:'restore',target:h.revision}));b.disabled=busy||dirty||conflict;card.append(b)}$('history').append(card)}
}
function hydrate(){base=state.revision;$('title').value=state.title;$('body').value=state.body;dirty=false;conflict=false;render();}
function receive(next){if(!next||next.revision<=state.revision)return;state=next;if(dirty){conflict=true;status('New revision received. Your draft is preserved.','Nueva revisión recibida. Tu borrador se conserva.');render()}else{hydrate();status('Synced with another editor.','Sincronizado con otro editor.');}}
async function local(action){
 if(!navigator.locks)throw new Error('locks');
 return navigator.locks.request(key,()=>{const current=read();let next;try{next=apply(current,action)}catch(e){if(e.code==='conflict')receive(current);throw e;}localStorage.setItem(key,JSON.stringify(next));channel?.postMessage(next);return next;});
}
async function commit(action){
 if(busy||conflict)return false;
 busy=true;render();
 try{
  action={...action,author:$('author').value,revision:base};
  let next;
  if(server){const r=await fetch('/api/document',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(action)});const result=await r.json();if(!r.ok){if(result.state)receive(result.state);throw new Error(result.error)}next=result;}
  else next=await local(action);
  if(next.revision>=state.revision){state=next;hydrate();}else receive(state);
  status('Revision saved.','Revisión guardada.');return true;
 }catch(e){status(e.message==='conflict'?'Revision conflict. Your draft was preserved.':e.message==='locks'?'This browser does not support safe shared editing.':'Unable to save. Check the fields or connection.',e.message==='conflict'?'Conflicto de revisión. Se conservó tu borrador.':e.message==='locks'?'Este navegador no permite edición compartida segura.':'No se pudo guardar. Revisa los campos o la conexión.');return false}
 finally{busy=false;render();}
}
for(const id of ['title','body'])$(id).addEventListener('input',()=>{dirty=$('title').value!==state.title||$('body').value!==state.body;if(state.revision!==base)conflict=true;render();status('Unsaved draft','Borrador sin guardar')});
$('save').onclick=()=>commit({type:'save',title:$('title').value,body:$('body').value});
$('copy').onclick=async()=>{try{await navigator.clipboard.writeText($('title').value+'\n\n'+$('body').value);status('Draft copied.','Borrador copiado.')}catch{status('Clipboard unavailable. Select and copy the draft manually.','Portapapeles no disponible. Selecciona y copia el borrador manualmente.')}};
$('reload').onclick=()=>{hydrate();status('Latest revision loaded.','Última revisión cargada.')};
$('post').onclick=async()=>{if(await commit({type:'comment',text:$('comment').value}))$('comment').value=''};
$('peer').onclick=()=>window.open(location.href,'_blank','noopener');
for(const tab of ['comments','history'])$(tab+'-tab').onclick=()=>{for(const other of ['comments','history']){$(other+'-panel').hidden=other!==tab;$(other+'-tab').setAttribute('aria-pressed',String(other===tab));}};
if(server){try{const r=await fetch('/api/document');if(!r.ok)throw Error('offline');state=await r.json();hydrate();const events=new EventSource('/api/events');events.onmessage=e=>receive(JSON.parse(e.data));events.onerror=()=>status('Connection interrupted. Reconnecting…','Conexión interrumpida. Reconectando…')}catch{hydrate();status('Local server unavailable.','Servidor local no disponible.');}}
else{state=read();hydrate();if(channel)channel.onmessage=e=>receive(e.data);window.addEventListener('storage',e=>{if(e.key===key)receive(read())});}
