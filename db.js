'use strict';
const LocalDB = (() => {
 const dbName='aqv-local-v1:'+location.pathname.replace(/\/index\.html$/,'/').replace(/\/$/,'');
 let db;
 function open(){return new Promise((resolve,reject)=>{const r=indexedDB.open(dbName,1);r.onupgradeneeded=()=>r.result.createObjectStore('state');r.onsuccess=()=>{db=r.result;resolve()};r.onerror=()=>reject(r.error);});}
 function read(){return new Promise((resolve,reject)=>{const r=db.transaction('state','readonly').objectStore('state').get('data');r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);});}
 function write(state){return new Promise((resolve,reject)=>{const tx=db.transaction('state','readwrite');tx.objectStore('state').put(state,'data');tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error||new Error('Gravação interrompida'));});}
 return {open,read,write};
})();
const clone=x=>JSON.parse(JSON.stringify(x));
const today=()=>{const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};
const now=()=>today()+' '+new Date().toTimeString().slice(0,8);
const money=x=>{let s=String(x??'').trim().replace(/R\$|\s/g,'');if(s.includes(',')){s=s.lastIndexOf(',')>s.lastIndexOf('.')?s.replace(/\./g,'').replace(',','.'):s.replace(/,/g,'');}const n=Number(s);return Number.isFinite(n)?n:0;};
const round=n=>Math.round((n+Number.EPSILON)*100)/100;
const brl=x=>money(x).toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
const fixed=x=>round(money(x)).toFixed(2);
async function hashPassword(pass,salt){const enc=new TextEncoder();const key=await crypto.subtle.importKey('raw',enc.encode(pass),'PBKDF2',false,['deriveBits']);const hash=await crypto.subtle.deriveBits({name:'PBKDF2',salt:enc.encode(salt),iterations:120000,hash:'SHA-256'},key,256);return Array.from(new Uint8Array(hash),b=>b.toString(16).padStart(2,'0')).join('');}
async function passwordFields(pass){const salt=Array.from(crypto.getRandomValues(new Uint8Array(16)),b=>b.toString(16).padStart(2,'0')).join('');return {local_salt:salt,local_hash:await hashPassword(pass,salt)};}
function parseSQL(sql){
 const out=Object.fromEntries(Object.keys(SCHEMA).map(t=>[t,[]]));let re=/INSERT\s+INTO\s+`?(\w+)`?\s*\(([^)]+)\)\s*VALUES\s*/gi,m;
 while((m=re.exec(sql))){const table=m[1],keys=m[2].split(',').map(x=>x.trim().replace(/`/g,''));let i=re.lastIndex;const skip=()=>{while(/\s/.test(sql[i]||'')&&i<sql.length)i++;};skip();while(sql[i]==='('){i++;let values=[];while(i<sql.length){skip();let v;if(sql[i]==="'"){i++;v='';let closed=false;while(i<sql.length){let c=sql[i++];if(c==='\\'){const d=sql[i++];v+=({n:'\n',r:'\r',t:'\t','0':'\0',Z:'\x1a'})[d]??d;}else if(c==="'"){if(sql[i]==="'"){v+="'";i++;}else{closed=true;break;}}else v+=c;}if(!closed)throw Error('Texto SQL incompleto');}else{let start=i;while(i<sql.length&&![')',','].includes(sql[i]))i++;let raw=sql.slice(start,i).trim();v=/^null$/i.test(raw)?null:/^-?\d+(\.\d+)?$/.test(raw)?Number(raw):raw;}values.push(v);skip();if(sql[i]===','){i++;continue;}if(sql[i]===')'){i++;break;}throw Error('Formato SQL não reconhecido');}if(values.length!==keys.length)throw Error('Colunas incompatíveis em '+table);if(out[table])out[table].push(Object.fromEntries(keys.map((k,j)=>[k,values[j]])));skip();if(sql[i]!==',')break;i++;skip();}re.lastIndex=i;}
 if(!Object.values(out).some(a=>a.length))throw Error('Nenhum registro INSERT compatível encontrado.');return out;
}
