import http from 'node:http';
import {readFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {seed,apply} from '../../public/collabspace/model.mjs';
const root=new URL('../../public/collabspace/',import.meta.url);
export function createServer(){
 let state=seed();const clients=new Set();
 const emit=()=>{for(const res of clients)res.write('data: '+JSON.stringify(state)+'\n\n');};
 return http.createServer(async(req,res)=>{
  const path=new URL(req.url,'http://localhost').pathname;
  const json=(code,value)=>{res.writeHead(code,{'Content-Type':'application/json','Cache-Control':'no-store'});res.end(JSON.stringify(value));};
  if(req.method==='GET'&&path==='/api/document')return json(200,state);
  if(req.method==='GET'&&path==='/api/events'){
   if(clients.size>=16)return json(503,{error:'capacity'});
   res.writeHead(200,{'Content-Type':'text/event-stream','Cache-Control':'no-cache','Connection':'keep-alive'});
   res.write('data: '+JSON.stringify(state)+'\n\n');clients.add(res);res.on('close',()=>clients.delete(res));return;
  }
  if(req.method==='POST'&&path==='/api/document'){
   if(!/^application\/json(?:;|$)/i.test(req.headers['content-type']||''))return json(415,{error:'content-type'});
   let body='';try{for await(const chunk of req){body+=chunk;if(Buffer.byteLength(body)>40000){json(413,{error:'too-large'});return;}}
    const action=JSON.parse(body);state=apply(state,action);json(200,state);emit();
   }catch(e){json(e.code==='conflict'?409:400,{error:e.code==='conflict'?'conflict':'invalid',state});}return;
  }
  const files={'/':'index.html','/index.html':'index.html','/model.mjs':'model.mjs','/app.mjs':'app.mjs'};
  if(req.method!=='GET'||!files[path])return json(404,{error:'not-found'});
  try{const content=await readFile(new URL(files[path],root));res.writeHead(200,{'Content-Type':path.endsWith('.mjs')?'text/javascript; charset=utf-8':'text/html; charset=utf-8','X-Content-Type-Options':'nosniff'});res.end(content);}catch{json(500,{error:'file'});}
 });
}
if(process.argv[1]===fileURLToPath(import.meta.url)){createServer().listen(8094,'127.0.0.1',()=>console.log('CollabSpace: http://127.0.0.1:8094/?mode=server'));}
