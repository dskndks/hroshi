{
// Сховище на телефоні: ті самі документи, що й у версії Claude, але в localStorage
const K='mf-data',L=[];let S={};try{S=JSON.parse(localStorage.getItem(K))||{}}catch{}
const obj=v=>v&&typeof v==='object'&&!Array.isArray(v),mg=(a,b)=>{const o={...a};for(const k in b)o[k]=obj(b[k])?mg(obj(o[k])?o[k]:{},b[k]):b[k];return o};
const fire=()=>L.forEach(f=>f()),keep=N=>{try{localStorage.setItem(K,JSON.stringify(N))}catch{throw{code:'quota_exceeded'}}S=N;fire()};
const M={fromCache:false,hasPendingWrites:false},snap=p=>({id:p.split('/').pop(),exists:p in S,data:()=>S[p],metadata:M}),on=(f,g)=>{const h=()=>f(g());L.push(h);setTimeout(h);return()=>L.splice(L.indexOf(h),1)};
const db={doc:p=>({get:async()=>snap(p),set:async d=>keep({...S,[p]:d}),update:async d=>keep({...S,[p]:mg(S[p],d)}),onSnapshot:f=>on(f,()=>snap(p))}),
 collection:c=>({onSnapshot:f=>on(f,()=>({docs:Object.keys(S).filter(k=>k.startsWith(c+'/')).map(snap),metadata:M}))})};
const give=async({filename,data})=>{const f=new File([data],filename,{type:filename.endsWith('.csv')?'text/csv':'application/json'});
 if(navigator.canShare?.({files:[f]})){try{await navigator.share({files:[f]});return true}catch(e){if(e.name!=='AbortError')throw e;return false}}
 const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),9e3);return true};
window.claude={use:async n=>({db,user:{id:async()=>'me'},downloads:{save:give}})[n]||null};
window.mfBackup=()=>give({filename:'hroshi-kopiia.json',data:JSON.stringify({app:'mf',v:1,data:S})});
window.mfRestore=async f=>{const j=JSON.parse(await f.text());if(j?.app!=='mf'||!obj(j.data)||!Object.entries(j.data).every(([k,v])=>k.startsWith('data/users/me/')&&obj(v)))throw 0;keep(mg(S,j.data))};
addEventListener('storage',e=>{if(e.key===K){try{S=JSON.parse(e.newValue)||{};fire()}catch{}}});
navigator.storage?.persist?.().catch(()=>{});
if('serviceWorker'in navigator){const W=navigator.serviceWorker;let had=!!W.controller;
const go=()=>document.querySelector('dialog[open]')?setTimeout(go,2000):location.reload();
W.addEventListener('controllerchange',()=>{if(had)go();had=true});
addEventListener('load',()=>W.register('sw.js',{updateViaCache:'none'}).then(g=>{document.addEventListener('visibilitychange',()=>{if(!document.hidden)g.update().catch(()=>{})})}).catch(()=>{}))}
}
