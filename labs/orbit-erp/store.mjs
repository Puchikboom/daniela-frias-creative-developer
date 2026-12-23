import {DatabaseSync} from 'node:sqlite';
import {seed,change,DomainError} from '../../public/orbit-erp/domain.mjs';
export function createStore(path=':memory:'){
 const db=new DatabaseSync(path);
 db.exec(`PRAGMA foreign_keys=ON; PRAGMA journal_mode=WAL; PRAGMA busy_timeout=3000;
 CREATE TABLE IF NOT EXISTS meta(id INTEGER PRIMARY KEY CHECK(id=1),version INTEGER NOT NULL,next INTEGER NOT NULL);
 CREATE TABLE IF NOT EXISTS products(id TEXT PRIMARY KEY,name TEXT NOT NULL,supplier TEXT NOT NULL,stock INTEGER NOT NULL CHECK(stock>=0),reorder INTEGER NOT NULL,cents INTEGER NOT NULL CHECK(cents>=0));
 CREATE TABLE IF NOT EXISTS orders(id TEXT PRIMARY KEY,product TEXT NOT NULL REFERENCES products(id),qty INTEGER NOT NULL CHECK(qty>0),received INTEGER NOT NULL CHECK(received BETWEEN 0 AND qty),cents INTEGER NOT NULL,status TEXT NOT NULL CHECK(status IN ('draft','approved','partial','received','cancelled')));
 CREATE TABLE IF NOT EXISTS events(version INTEGER PRIMARY KEY,order_id TEXT NOT NULL REFERENCES orders(id),type TEXT NOT NULL,qty INTEGER NOT NULL);
 CREATE TABLE IF NOT EXISTS requests(key TEXT PRIMARY KEY,signature TEXT NOT NULL,response TEXT NOT NULL);`);
 const row=(sql,...args)=>db.prepare(sql).get(...args);
 const all=(sql,...args)=>db.prepare(sql).all(...args);
 const run=(sql,...args)=>db.prepare(sql).run(...args);
 function read(){const m=row('SELECT version,next FROM meta WHERE id=1');return {version:m.version,next:m.next,products:all('SELECT * FROM products ORDER BY id').map(x=>({...x})),orders:all('SELECT * FROM orders ORDER BY id DESC').map(x=>({...x})),events:all('SELECT version,order_id AS "order",type,qty FROM events ORDER BY version DESC').map(x=>({...x}))};}
 function save(s){
  run('INSERT INTO meta VALUES(1,?,?) ON CONFLICT(id) DO UPDATE SET version=excluded.version,next=excluded.next',s.version,s.next);
  for(const p of s.products)run('INSERT INTO products VALUES(?,?,?,?,?,?) ON CONFLICT(id) DO UPDATE SET stock=excluded.stock',p.id,p.name,p.supplier,p.stock,p.reorder,p.cents);
  for(const o of s.orders)run('INSERT INTO orders VALUES(?,?,?,?,?,?) ON CONFLICT(id) DO UPDATE SET received=excluded.received,status=excluded.status',o.id,o.product,o.qty,o.received,o.cents,o.status);
  for(const e of s.events)run('INSERT OR IGNORE INTO events VALUES(?,?,?,?)',e.version,e.order,e.type,e.qty);
 }
 db.exec('BEGIN IMMEDIATE');
 try{if(!row('SELECT id FROM meta WHERE id=1'))save(seed());db.exec('COMMIT')}catch(e){db.exec('ROLLBACK');throw e}
 function execute(key,a){
  if(typeof key!=='string'||!/^[a-zA-Z0-9_-]{8,80}$/.test(key)||!a||!Number.isSafeInteger(a.version)||!['create','approve','cancel','receive'].includes(a.type))throw new DomainError('invalid');
  const signature=JSON.stringify([a.type,a.version,a.product??null,a.order??null,a.qty??null]);
  db.exec('BEGIN IMMEDIATE');
  try{
   const previous=row('SELECT signature,response FROM requests WHERE key=?',key);
   if(previous){if(previous.signature!==signature)throw new DomainError('key-conflict');const original=JSON.parse(previous.response);db.exec('COMMIT');return {replayed:true,state:original};}
   const state=change(read(),a);save(state);run('INSERT INTO requests VALUES(?,?,?)',key,signature,JSON.stringify(state));db.exec('COMMIT');return {replayed:false,state};
  }catch(e){db.exec('ROLLBACK');throw e}
 }
 return {read,execute,close:()=>db.close()};
}
