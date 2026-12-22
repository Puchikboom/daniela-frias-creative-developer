export const slots=['09:00','10:30','13:00','15:30'];
export const studios=['Oak','River','North'];
export function bookingSeed(){return {next:2,bookings:[{id:1,studio:'Oak',slot:'10:30',day:'2027-01-06'}]};}
export function book(s,studio,day,slot){if(!studios.includes(studio)||!['2027-01-06','2027-01-07','2027-01-08'].includes(day)||!slots.includes(slot))throw Error('invalid');if(s.bookings.some(b=>b.studio===studio&&b.day===day&&b.slot===slot))throw Error('conflict');return {next:s.next+1,bookings:[...s.bookings,{id:s.next,studio,day,slot}]};}
export function cancel(s,id){return {...s,bookings:s.bookings.filter(b=>b.id!==id)};}
export function focusSeed(){return {next:4,tasks:[{id:1,title:'Review design notes',minutes:25,done:false},{id:2,title:'Draft release checklist',minutes:15,done:true},{id:3,title:'Read technical article',minutes:20,done:false}]};}
export function addTask(s,title,minutes){title=typeof title==='string'?title.trim():'';if(!title||title.length>80||!Number.isInteger(minutes)||minutes<5||minutes>120)throw Error('invalid');return {next:s.next+1,tasks:[...s.tasks,{id:s.next,title,minutes,done:false}]};}
export function toggle(s,id){return {...s,tasks:s.tasks.map(t=>t.id===id?{...t,done:!t.done}:t)};}
export function remove(s,id){return {...s,tasks:s.tasks.filter(t=>t.id!==id)};}
export function focusStats(s){return {done:s.tasks.filter(t=>t.done).length,total:s.tasks.length,remaining:s.tasks.filter(t=>!t.done).reduce((n,t)=>n+t.minutes,0)};}
export function validBooking(s){return !!s&&Number.isSafeInteger(s.next)&&s.next>0&&Array.isArray(s.bookings)&&s.bookings.every(b=>Number.isSafeInteger(b.id)&&b.id>0&&b.id<s.next&&studios.includes(b.studio)&&slots.includes(b.slot)&&['2027-01-06','2027-01-07','2027-01-08'].includes(b.day))&&new Set(s.bookings.map(b=>b.id)).size===s.bookings.length&&new Set(s.bookings.map(b=>b.studio+'|'+b.day+'|'+b.slot)).size===s.bookings.length;}
export function validFocus(s){return !!s&&Number.isSafeInteger(s.next)&&s.next>0&&Array.isArray(s.tasks)&&s.tasks.every(t=>Number.isSafeInteger(t.id)&&t.id>0&&t.id<s.next&&typeof t.title==='string'&&!!t.title.trim()&&t.title.length<=80&&Number.isInteger(t.minutes)&&t.minutes>=5&&t.minutes<=120&&typeof t.done==='boolean')&&new Set(s.tasks.map(t=>t.id)).size===s.tasks.length;}
