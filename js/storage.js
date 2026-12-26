/* saved designs live in this browser */
window.claude={use:async n=>n==='user'?{me:async()=>({id:'me',isOwner:true}),can:async()=>true,profiles:async()=>({})}:n==='db'?(()=>{
  const K='binge-local-designs',read=()=>{try{return JSON.parse(localStorage.getItem(K))||{}}catch{return {}}},subs=new Set();
  const save=o=>{localStorage.setItem(K,JSON.stringify(o));subs.forEach(f=>f())},snap=(id,d)=>({id,exists:!!d,data:()=>d,metadata:{fromCache:false}});
  const doc=p=>({get:async()=>snap(p.split('/').pop(),read()[p]),set:async d=>{const o=read();o[p]=JSON.parse(JSON.stringify(d));save(o)},update:async d=>{const o=read();o[p]={...o[p],...d};save(o)},delete:async()=>{const o=read();delete o[p];save(o)}});
  const col=p=>{const all=()=>({docs:Object.entries(read()).filter(([k])=>k.startsWith(p+'/')&&!k.slice(p.length+1).includes('/')).map(([k,d])=>snap(k.slice(p.length+1),d)),metadata:{fromCache:false}});
    return {get:async()=>all(),onSnapshot(f){const g=()=>f(all());subs.add(g);queueMicrotask(g);return()=>subs.delete(g)}}};
  addEventListener('storage',e=>{if(e.key===K)subs.forEach(f=>f())});return {doc,collection:col}})():null};
