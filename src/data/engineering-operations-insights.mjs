export const phases=['open','in-progress','completed'];
export const teams=['Engineering','Support','Design'];
export const orderSeed=()=>[
 {id:1,title:'Replace build runner',team:'Engineering',priority:'high',status:'open'},
 {id:2,title:'Review onboarding form',team:'Design',priority:'normal',status:'in-progress'},
 {id:3,title:'Resolve ticket backlog',team:'Support',priority:'normal',status:'completed'}
];
export function addOrder(rows,input){
 const title=String(input.title||'').trim();
 if(!title||title.length>90||!teams.includes(input.team)||!['normal','high'].includes(input.priority))throw new Error('Invalid order');
 return [...rows,{id:Math.max(0,...rows.map(r=>r.id))+1,title,team:input.team,priority:input.priority,status:'open'}];
}
export function advanceOrder(rows,id,status){
 const row=rows.find(r=>r.id===id);
 if(!row||phases.indexOf(status)!==phases.indexOf(row.status)+1)throw new Error('Invalid transition');
 return rows.map(r=>r.id===id?{...r,status}:r);
}
const channel=v=>{const n=v/255;return n<=.04045?n/12.92:((n+.055)/1.055)**2.4;};
export function luminance(hex){
 if(!/^#[0-9a-f]{6}$/i.test(hex))throw new Error('Invalid color');
 const rgb=[1,3,5].map(i=>channel(parseInt(hex.slice(i,i+2),16)));
 return rgb[0]*.2126+rgb[1]*.7152+rgb[2]*.0722;
}
export function contrast(a,b){const [x,y]=[luminance(a),luminance(b)].sort((a,b)=>b-a);return (x+.05)/(y+.05);}
export function inspectFixture({label=true,alt=true,foreground='#222222',width=320,viewport=390}={}){
 const ratio=contrast(foreground,'#ffffff');
 const checks=[
 {id:'label',passed:label,target:'input#email'},
 {id:'alt',passed:alt,target:'img#hero'},
 {id:'contrast',passed:ratio>=4.5,target:'p#summary'},
 {id:'overflow',passed:width<=viewport,target:'.content-card'}
 ];
 return {ratio,overflow:Math.max(0,width-viewport),checks,failed:checks.filter(r=>!r.passed).length};
}
export const analyticsRegions=['North','South','West'];
export const analyticsCategories=['Web','Support','QA'];
export const months=['Jan','Feb','Mar','Apr','May','Jun'];
export function analyticsRows(){
 return months.flatMap((month,m)=>analyticsRegions.flatMap((region,r)=>analyticsCategories.map((category,c)=>({month,region,category,orders:5+(m*7+r*3+c*5)%18,revenue:500+(m*367+r*149+c*271)%1800}))));
}
export function analyze(rows,{region='all',category='all'}={}){
 const filtered=rows.filter(r=>(region==='all'||r.region===region)&&(category==='all'||r.category===category));
 const revenue=filtered.reduce((s,r)=>s+r.revenue,0),orders=filtered.reduce((s,r)=>s+r.orders,0);
 return {revenue,orders,average:orders?revenue/orders:0,records:filtered.length,monthly:months.map(month=>({month,revenue:filtered.filter(r=>r.month===month).reduce((s,r)=>s+r.revenue,0)}))};
}
