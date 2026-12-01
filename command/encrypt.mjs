// Mã hóa payload: node command/encrypt.mjs <thư mục payload> -> command/data-<role>.enc.json (dùng keys/<role>.pub.json)
// Payload thô KHÔNG bao giờ commit.
import {webcrypto as c} from 'node:crypto'; import fs from 'node:fs'; import path from 'node:path';
const dir=path.dirname(new URL(import.meta.url).pathname),src=process.argv[2],b64=u=>Buffer.from(u).toString('base64');
for(const f of fs.readdirSync(path.join(dir,'keys'))){const role=f.replace('.pub.json','');const p=path.join(src,role+'.json');if(!fs.existsSync(p))continue;
 const pub=await c.subtle.importKey('jwk',JSON.parse(fs.readFileSync(path.join(dir,'keys',f),'utf8')),{name:'RSA-OAEP',hash:'SHA-256'},false,['encrypt']);
 const data=fs.readFileSync(p);JSON.parse(data);const dk=c.getRandomValues(new Uint8Array(32)),iv=c.getRandomValues(new Uint8Array(12));
 const key=await c.subtle.importKey('raw',dk,'AES-GCM',false,['encrypt']);
 const d=new Uint8Array(await c.subtle.encrypt({name:'AES-GCM',iv},key,data)),k=new Uint8Array(await c.subtle.encrypt({name:'RSA-OAEP'},pub,dk));
 fs.writeFileSync(path.join(dir,`data-${role}.enc.json`),JSON.stringify({v:1,k:b64(k),iv:b64(iv),d:b64(d)})+'\n');console.log(role,'ok',d.length);}
