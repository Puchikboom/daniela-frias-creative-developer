import http from 'node:http';
import {DatabaseSync} from 'node:sqlite';
import {seed,step} from '../../public/academy-os/model.mjs';
export function createAcademy(path=':memory:'){
 const db=new DatabaseSync(path);
 db.exec("CREATE TABLE IF NOT EXISTS progress (id INTEGER PRIMARY KEY CHECK(id=1), state TEXT NOT NULL)");
 db.prepare('INSERT OR IGNORE INTO progress VALUES (1,?)').run(JSON.stringify(seed()));
 const read=()=>JSON.parse(db.prepare('SELECT state FROM progress WHERE id=1').get().state);
 const server=http.createServer(async(req,res)=>{
  const reply=(status,data)=>{res.writeHead(status,{'content-type':'application/json','cache-control':'no-store'});res.end(JSON.stringify(data));};
  if(req.url!=='/progress')return reply(404,{error:'not-found'});
  if(req.method==='GET')return reply(200,read());
  if(req.method!=='POST')return reply(405,{error:'method'});
  if(req.headers.origin)return reply(403,{error:'origin'});
  if(!req.headers['content-type']?.startsWith('application/json'))return reply(415,{error:'content-type'});
  let chunks=[],size=0;
  try{
   for await(const b of req){size+=b.length;if(size>4096){reply(413,{error:'size'});return;}chunks.push(b);}
   const command=JSON.parse(Buffer.concat(chunks).toString());
   db.exec('BEGIN IMMEDIATE');
   try{const state=step(read(),command);db.prepare('UPDATE progress SET state=? WHERE id=1').run(JSON.stringify(state));db.exec('COMMIT');return reply(200,state);}
   catch(e){db.exec('ROLLBACK');throw e;}
  }catch(e){const error=['conflict','locked','completed','invalid'].includes(e.message)?e.message:'invalid';return reply(error==='conflict'?409:422,{error});}
 });
 server.on('close',()=>db.close());
 return server;
}
if(process.argv[1]&&import.meta.url===new URL('file:'+process.argv[1]).href){createAcademy(process.env.ACADEMY_DB||'academy.sqlite').listen(4327,'127.0.0.1',()=>console.log('Academy API: http://127.0.0.1:4327/progress'));}
