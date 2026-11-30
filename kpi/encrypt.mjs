// Mã hóa kpi/data.json -> kpi/data.enc.json bằng khóa công khai kpi/pub.json.
// Chạy: node kpi/encrypt.mjs  (data.json KHÔNG bao giờ commit, đã có trong .gitignore)
import {webcrypto as c} from 'node:crypto'; import fs from 'node:fs'; import path from 'node:path';
const dir=path.dirname(new URL(import.meta.url).pathname), b64=u=>Buffer.from(u).toString('base64');
const pub=await c.subtle.importKey('jwk',JSON.parse(fs.readFileSync(dir+'/pub.json','utf8')),{name:'RSA-OAEP',hash:'SHA-256'},false,['encrypt']);
const data=fs.readFileSync(dir+'/data.json'); JSON.parse(data);
const dk=c.getRandomValues(new Uint8Array(32)), iv=c.getRandomValues(new Uint8Array(12));
const key=await c.subtle.importKey('raw',dk,'AES-GCM',false,['encrypt']);
const d=new Uint8Array(await c.subtle.encrypt({name:'AES-GCM',iv},key,data));
const k=new Uint8Array(await c.subtle.encrypt({name:'RSA-OAEP'},pub,dk));
fs.writeFileSync(dir+'/data.enc.json',JSON.stringify({v:1,k:b64(k),iv:b64(iv),d:b64(d)})+'\n');
console.log('data.enc.json OK',d.length,'bytes');
