import http from 'node:http';
import {randomBytes,scryptSync,timingSafeEqual,createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {decide,roles} from '../../public/identity-core/policy.mjs';
const hash=t=>createHash('sha256').update(t).digest('hex');
const derive=(p,s)=>scryptSync(p,s,32,{N:32768,r:8,p:3,maxmem:64*1024*1024});
const cookie=t=>'identity_session='+t+'; HttpOnly; SameSite=Strict; Path=/';
const credentials='identity-lab-demo-only';
export function createServer({now=Date.now,ttl=15*60*1000}={}){
 const users=new Map(roles.map(role=>{const salt=randomBytes(16);return [role,{role,salt,digest:derive(credentials,salt)}]}));
 const dummy={salt:randomBytes(16)};dummy.digest=derive(credentials,dummy.salt);
 const sessions=new Map(),events=[];let attempts=[];
 const add=(role,action,allowed)=>{events.unshift({role,action,allowed,at:new Date(now()).toISOString()});if(events.length>100)events.pop()};
 const prune=()=>{for(const [key,s] of sessions)if(s.expires<=now())sessions.delete(key)};
 return http.createServer(async(req,res)=>{
  res.setHeader('Cache-Control','no-store');res.setHeader('X-Content-Type-Options','nosniff');
  const json=(status,data)=>{res.writeHead(status,{'Content-Type':'application/json; charset=utf-8'});res.end(JSON.stringify(data));};
  const host=req.headers.host;
  if(host!=='127.0.0.1:'+req.socket.localPort)return json(403,{error:'host'});
  const path=new URL(req.url,'http://127.0.0.1').pathname;
  if(req.method!=='GET'&&(req.headers.origin!=='http://'+host||req.headers['x-identity-lab']!=='1'))return json(403,{error:'origin'});
  prune();
  const raw=(req.headers.cookie||'').split(';').map(x=>x.trim()).find(x=>x.startsWith('identity_session='))?.slice(17);
  const key=raw&&/^[a-f0-9]{64}$/.test(raw)?hash(raw):null;
  const session=key?sessions.get(key):null;
  if(path==='/api/login'&&req.method==='POST'){
   if(!/^application\/json(?:;|$)/i.test(req.headers['content-type']||''))return json(415,{error:'content-type'});
   attempts=attempts.filter(x=>now()-x<60000);if(attempts.length>=8)return json(429,{error:'retry-later'});attempts.push(now());
   let body='';try{for await(const chunk of req){body+=chunk;if(Buffer.byteLength(body)>2048)return json(413,{error:'size'});}
    const {username,password}=JSON.parse(body);
    if(typeof username!=='string'||typeof password!=='string'||username.length>64||password.length>128)return json(400,{error:'invalid'});
    const user=users.get(username),candidate=user||dummy;
    const match=timingSafeEqual(derive(password,candidate.salt),candidate.digest);
    if(!user||!match){add('unknown','login',false);return json(401,{error:'invalid-credentials'});}
    if(sessions.size>=64)return json(503,{error:'capacity'});
    if(key)sessions.delete(key);
    const token=randomBytes(32).toString('hex'),id=randomBytes(8).toString('hex');
    sessions.set(hash(token),{id,role:user.role,expires:now()+ttl});add(user.role,'login',true);
    res.setHeader('Set-Cookie',cookie(token));return json(200,{role:user.role,expires:now()+ttl});
   }catch{return json(400,{error:'invalid'});}
  }
  if(!session)return json(401,{error:'session-required'});
  if(path==='/api/me'&&req.method==='GET')return json(200,{id:session.id,role:session.role,expires:session.expires});
  if(path==='/api/sessions'&&req.method==='GET')return json(200,[...sessions.values()].filter(s=>s.role===session.role).map(s=>({id:s.id,expires:s.expires,current:s.id===session.id})));
  if(path==='/api/logout'&&req.method==='POST'){sessions.delete(key);res.setHeader('Set-Cookie',cookie('')+'; Max-Age=0');add(session.role,'logout',true);return json(200,{ok:true});}
  const target=path.match(/^\/api\/sessions\/([a-f0-9]{16})$/);
  if(target&&req.method==='DELETE'){
   const found=[...sessions].find(([,s])=>s.id===target[1]&&s.role===session.role);if(!found)return json(404,{error:'not-found'});
   sessions.delete(found[0]);if(found[0]===key)res.setHeader('Set-Cookie',cookie('')+'; Max-Age=0');add(session.role,'revoke',true);return json(200,{ok:true});
  }
  if(path==='/api/audit'&&req.method==='GET'){if(!decide(session.role,'manage').allowed)return json(403,{error:'forbidden'});return json(200,events);}
  const action=path.match(/^\/api\/access\/([a-z]+)$/);
  if(action&&req.method==='POST'){const result=decide(session.role,action[1]);add(session.role,action[1],result.allowed);return json(result.allowed?200:403,result);}
  return json(404,{error:'not-found'});
 });
}
if(process.argv[1]===fileURLToPath(import.meta.url))createServer().listen(8096,'127.0.0.1',()=>console.log('Identity Core local lab: http://127.0.0.1:8096'));
