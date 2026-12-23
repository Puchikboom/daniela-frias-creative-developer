import http from 'node:http';
import {fileURLToPath} from 'node:url';
import {createStore} from './store.mjs';
export function createServer(store){
 return http.createServer(async(req,res)=>{
  const reply=(status,data)=>{res.writeHead(status,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});res.end(JSON.stringify(data));};
  if(req.headers.host!=='127.0.0.1:'+req.socket.localPort)return reply(403,{error:'host'});
  if(req.url==='/api/state'&&req.method==='GET')return reply(200,store.read());
  if(req.url==='/api/commands'&&req.method==='POST'){
   if(req.headers.origin!=='http://'+req.headers.host||req.headers['x-orbit-lab']!=='1')return reply(403,{error:'origin'});
   if(!/^application\/json(?:;|$)/i.test(req.headers['content-type']||''))return reply(415,{error:'content-type'});
   let body='';try{for await(const chunk of req){body+=chunk;if(Buffer.byteLength(body)>4096)return reply(413,{error:'size'});}
    return reply(200,store.execute(req.headers['idempotency-key'],JSON.parse(body)));
   }catch(e){return reply(['conflict','key-conflict'].includes(e.code)?409:e.code==='not-found'?404:400,{error:e.code||'invalid'});}
  }
  return reply(404,{error:'not-found'});
 });
}
if(process.argv[1]===fileURLToPath(import.meta.url)){const store=createStore(process.argv[2]||'orbit-lab.sqlite');createServer(store).listen(8097,'127.0.0.1',()=>console.log('Orbit ERP local API http://127.0.0.1:8097'));}
