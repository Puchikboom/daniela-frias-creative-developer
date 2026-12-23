import {roles,actions,decide,fixture,event,revoke} from './policy.mjs';
const es=new URLSearchParams(location.search).get('lang')==='es';document.documentElement.lang=es?'es':'en';
const dict={overview:['Overview','Resumen'],policy:['Access policy','Política de acceso'],sessions:['Sessions','Sesiones'],audit:['Audit trail','Registro de auditoría'],foot:['Independent prototype · no real identities or secrets','Prototipo independiente · sin identidades reales ni secretos'],workspace:['Security workspace','Espacio de seguridad'],mode:['Sandbox · synthetic identities','Sandbox · identidades ficticias'],subhead:['Identity & access management','Identidad y gestión de acceso'],hero:['Access overview','Resumen de accesos'],desc:['Evaluate roles, revoke sessions and inspect decisions using a shared access policy.','Evalúa roles, revoca sesiones e inspecciona decisiones con una política de acceso compartida.'],reset:['Reset demo','Reiniciar demo'],active:['Active sessions','Sesiones activas'],allowed:['Allowed','Permitido'],denied:['Denied','Denegado'],test:['Policy evaluator','Evaluador de políticas'],testdesc:['Select a fictional identity and request an action.','Selecciona una identidad ficticia y solicita una acción.'],identity:['Identity','Identidad'],action:['Requested action','Acción solicitada'],run:['Evaluate access','Evaluar acceso'],ready:['Ready to evaluate','Listo para evaluar'],readydesc:['No access request has been made.','Aún no se ha solicitado acceso.'],matrix:['Permission matrix','Matriz de permisos'],matrixdesc:['Explicit role grants; unknown actions fail closed.','Permisos explícitos por rol; las acciones desconocidas se deniegan.'],sessiondesc:['Revocation disables subsequent requests in this demo.','Revocar deshabilita solicitudes posteriores en esta demo.'],auditdesc:['Only checks performed in this browser session are shown.','Solo se muestran las comprobaciones realizadas en esta sesión.'],filter:['Filter outcomes','Filtrar resultados'],all:['All outcomes','Todos los resultados'],viewer:['Viewer','Lector'],editor:['Editor','Editor'],admin:['Admin','Administrador'],read:['Read','Leer'],edit:['Edit','Editar'],manage:['Manage','Gestionar'],export:['Export','Exportar'],granted:['Role permits this action.','El rol permite esta acción.'],inactive:['Session is inactive or revoked.','La sesión está inactiva o revocada.'],unknown:['Unknown permission or role.','Permiso o rol desconocido.'],forbidden:['Role does not grant this permission.','El rol no concede este permiso.'],revoked:['Revoked','Revocada'],revoke:['Revoke','Revocar'],empty:['No matching access events.','No hay eventos de acceso coincidentes.'],decisionmix:['Access decisions','Decisiones de acceso'],activeStatus:['Active','Activa'],desktop:['Desktop','Escritorio'],laptop:['Laptop','Portátil'],mobile:['Mobile','Móvil']};
const t=k=>dict[k]?.[es?1:0]??k,$=id=>document.getElementById(id);
for(const el of document.querySelectorAll('[data-k]'))el.textContent=t(el.dataset.k);
$('back').href='/'+(es?'es':'en')+'/engineering/';$('back').textContent=es?'Portafolio ↗':'Portfolio ↗';
let state=fixture();let last=null;
const el=(tag,value,cls)=>{const a=document.createElement(tag);a.textContent=value;if(cls)a.className=cls;return a;};
for(const action of actions){const o=el('option',t(action));o.value=action;$('action').append(o)}
const tr=el('tr','');for(const col of ['identity',...actions]){const th=el('th',t(col));th.scope='col';tr.append(th)}$('matrix-head').append(tr);
for(const role of roles){const row=el('tr','');const th=el('th',t(role));th.scope='row';row.append(th);for(const action of actions){const allowed=decide(role,action).allowed;const cell=el('td',allowed?'✓':'—',allowed?'allow':'deny');cell.append(el('span',t(allowed?'allowed':'denied'),'visually-hidden'));row.append(cell)}$('matrix-body').append(row)}
function render(){
 $('active').textContent=state.sessions.filter(s=>s.active).length;$('allowed').textContent=state.events.filter(e=>e.allowed).length;$('denied').textContent=state.events.filter(e=>!e.allowed).length;
 const active=state.sessions.filter(s=>s.active).length, allowed=state.events.filter(e=>e.allowed).length, denied=state.events.length-allowed, total=state.events.length;
 $('session-dot').classList.toggle('off',active===0);
 $('session-summary').textContent=active+' / '+state.sessions.length+' '+t('sessions').toLowerCase();
 $('decisions-total').textContent=total+' '+(es?'solicitudes':'requests');
 $('bar-allow').style.width=(total?allowed/total*100:0)+'%';$('bar-deny').style.width=(total?denied/total*100:0)+'%';
 $('decision-ratio').setAttribute('aria-label',allowed+' '+t('allowed')+', '+denied+' '+t('denied'));
 const selected=$('subject').value;$('subject').replaceChildren();$('session-list').replaceChildren();
 for(const s of state.sessions){
  const o=el('option',s.name+' · '+t(s.role)+(s.active?'':' · '+t('revoked')));o.value=s.id;$('subject').append(o);
  const c=el('div','','session'+(s.active?'':' inactive')),avatar=el('span',s.name.split(' ').map(v=>v[0]).join(''),'avatar');avatar.setAttribute('aria-hidden','true');
  const person=el('div','','person');person.append(el('strong',s.name),el('span',t(s.role)+' · '+t(s.device.toLowerCase()),'sub'),el('span',t(s.active?'activeStatus':'revoked'),'status-label'));
  const b=el('button',t(s.active?'revoke':'revoked'));b.disabled=!s.active;b.dataset.session=s.id;b.setAttribute('aria-label',t('revoke')+' '+s.name);b.onclick=()=>{state=revoke(state,s.id);render();};
  c.append(avatar,person,b);$('session-list').append(c);
 }if(state.sessions.some(s=>s.id===selected))$('subject').value=selected;
 const filtered=state.events.filter(e=>$('filter').value==='all'||e.allowed===($('filter').value==='allowed'));$('events').replaceChildren();
 if(!filtered.length)$('events').append(el('p',t('empty'),'empty'));
 for(const e of filtered){const row=el('div','','event'),s=state.sessions.find(s=>s.id===e.session),left=el('div','');left.append(el('strong',(s?.name??e.session)+' · '+t(e.action)),el('div',t(e.reason==='denied'?'forbidden':e.reason),'sub'));row.append(el('span','#'+String(e.id).padStart(3,'0'),'event-index'),left,el('span',t(e.allowed?'allowed':'denied'),'pill '+(e.allowed?'allow':'deny')));$('events').append(row)}
 $('result').classList.toggle('granted',Boolean(last?.allowed));$('result').classList.toggle('rejected',Boolean(last&&!last.allowed));
 if(last){const subject=state.sessions.find(s=>s.id===last.session);$('result').replaceChildren(el('span',(subject?.name??last.session)+' · '+t(last.action),'sub'),el('strong',t(last.allowed?'allowed':'denied'),last.allowed?'allow':'deny'),el('span',t(last.reason==='denied'?'forbidden':last.reason),'sub'));}
 else $('result').replaceChildren(el('strong',t('ready')),el('span',t('readydesc'),'sub'));
}
$('run').onclick=()=>{state=event(state,$('subject').value,$('action').value);last=state.events[0];render()};
$('filter').onchange=render;$('reset').onclick=()=>{state=fixture();last=null;$('filter').value='all';$('action').value='read';$('subject').value='S-104';render()};
render();

const navLinks=[...document.querySelectorAll('.nav a')];
function setNavigation(){const target=location.hash||'#overview';for(const a of navLinks){if(a.getAttribute('href')===target)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');}}
window.addEventListener('hashchange',setNavigation);setNavigation();
