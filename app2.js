function form(){const A=accs(),out=F.type==='out';$('ft').textContent=F.id?'Змінити операцію':'Нова операція';$('del').hidden=!F.id;
 seg($('types'),TYPES.slice(0,2).map(([k,n])=>`<button type="button" data-type="${k}" ${press(k===F.type)}>${n}</button>`).join(''));
 $('ac').innerHTML=chips('from',F.acc);
 const sw=F.par!==PO,ck=c=>`<span style="display:grid">${ic('ok',22,c.c)}</span>`,was=PO,HL='<span class="hl"></span>',I=(c,z)=>`<span class="ico" style="--c:${c.c};background:${c.c+AL}">${ic(c.i,z,c.c)}</span>`;PO=F.par;
 const N=(k,n)=>`<button type="button" class="row ${k?'kid':''} lil" style="--i:7" data-a="newcat"><span class="ico" style="background:var(--up)">${ic('plus',k?18:22)}</span><span class="mid">${n}</span></button>`;
 $('cg').innerHTML=tops(F.type).map(c=>{const h=out&&kids(c.id).length>0,o=h&&c.id===F.par,z=h&&sw&&!o&&c.id===was&&!calm.matches,s=!!F.cat&&(out?pid(F.cat):F.cat)===c.id,k=s&&F.cat!==c.id;
  return `<div class="${o||z?'grp':''} ${z?'clg':o&&sw?'an':''}"><div class="hd"><button type="button" class="row ${s?'on':''}" data-${h?'par':'cat'}="${esc(c.id)}" ${h?`aria-expanded="${o}"`:''} ${press(s)}>${s&&!h?HL:''}${I(c,22)}<span class="mid">${esc(c.name)}${k&&!o?`<small>${esc(cat(F.cat).name)}</small>`:''}</span>${s&&(!k||!o)?ck(c):''}${h?`<span class="sf chv ${sw?o?'go':c.id===was?'bk':'':''}">${ic('dn',20)}</span>`:''}</button></div>${o||z?`<div class="drw ${z?'cl':sw?'an':''}" ${z?'inert':'id="subs"'}><div>${kids(c.id).map((x,i)=>`<button type="button" style="--i:${i}" class="row kid ${x.id===F.cat?'on':''}" data-cat="${esc(x.id)}" ${press(x.id===F.cat)}>${x.id===F.cat?HL:''}${I(x,19)}<span class="mid">${esc(x.name)}</span>${x.id===F.cat?ck(x):''}</button>`).join('')+N(1,'Своя підкатегорія')}</div></div>`:''}</div>`}).join('')+(out?'':N(0,'Своя категорія'));
 fq();
 if($('cm')!==document.activeElement)$('cm').value=F.note;$('date').max=today();$('date').value=F.date;$('dn').textContent=F.date?long(F.date):'Обери дату';$('ds').textContent=!F.date?'Дата':F.date===today()?'Сьогодні':F.date===plus(today(),-1)?'Вчора':short(F.date);amt()}
const calm=matchMedia('(prefers-reduced-motion:reduce)');let PO=null;
function often(){const a=plus(today(),-60),o={};for(const t of tx)if(t.type==='out'&&t.cat&&!t.r&&t.date>=a){const x=o[t.cat]??={n:0,at:'',m:{}};x.n++;if(t.date>x.at)x.at=t.date;x.m[t.amt]=(x.m[t.amt]||0)+1}
 return Object.entries(o).filter(([id,x])=>x.n>1&&!cat(id).del).sort((a,b)=>b[1].n-a[1].n||b[1].at.localeCompare(a[1].at)).slice(0,6).map(([id,x])=>{const [v,k]=Object.entries(x.m).sort((a,b)=>b[1]-a[1])[0];return {id,v:k>1&&k>=x.n*.4?+v:0}})}
function fq(){const L=F.id||F.type!=='out'?[]:F.fq??=often();$('fq').innerHTML=L.length<2?'':L.map(x=>{const c=cat(x.id);return `<button type="button" class="chip" style="--c:${c.c}" data-fq="${esc(x.id)}" ${press(x.id===F.cat)}>${ic(c.i,19,c.c)}${esc(c.name)}${x.v?`<small>${esc(money(x.v))}</small>`:''}</button>`}).join('')}
function tidy(){setTimeout(()=>{for(const e of document.querySelectorAll('#cg .clg')){if(e.getAnimations().some(a=>a.playState==='running'))continue;e.className='';e.querySelector('.cl')?.remove()}},450)}
function pick(){const q=()=>document.querySelector('#cg .kid .hl')?.getBoundingClientRect();let a=q();form();const b=q(),e=document.querySelector('#cg .hl');if(!b)a=null;if(!e||calm.matches)return;e.animate(a?[{transform:`translateY(${a.top-b.top}px)`},{transform:'none'}]:[{opacity:0,transform:'scale(.92)'},{opacity:1,transform:'none'}],{duration:a?300:220,easing:'cubic-bezier(.2,.8,.2,1)'})}
function shut(e,f){if(!e||calm.matches)return f();e.animate([{gridTemplateRows:'1fr',opacity:1},{gridTemplateRows:'0fr',opacity:0}],{duration:420,easing:'cubic-bezier(.35,.1,.2,1)',fill:'forwards'}).onfinish=f}
function peek(box,id){const S=$(id),e=S?.parentElement;if(!e)return;const b=$(box),p=$('pw'),r=e.getBoundingClientRect(),q=b.getBoundingClientRect(),k=q.height/b.offsetHeight||1,x=[...b.querySelectorAll('.cl')].reduce((s,c)=>s+(c.getBoundingClientRect().top<r.top?c.offsetHeight:0),0),y=(r.top-q.top)/k-x,h=e.offsetHeight-S.offsetHeight+S.firstElementChild.scrollHeight,H=b.clientHeight+(box==='mid'&&!p.classList.contains('on')?p.offsetHeight:0),d=y<0?y:Math.max(0,Math.min(y+h+14-H,y));if(d)glide(b,d,S.classList.contains('an')&&!calm.matches)}
function glide(b,d,on){const s=b.scrollTop;if(!on){b.scrollTop=s+d;return}let go=1;b.addEventListener('touchstart',()=>go=0,{once:true,passive:true});const A=b.animate([],{duration:420,easing:'cubic-bezier(.35,.1,.2,1)'}),f=()=>{if(!go)return;const x=A.effect.getComputedTiming().progress??1;b.scrollTop=s+d*x;if(x<1)requestAnimationFrame(f)};requestAnimationFrame(f)}
function hold(box,s,f){const y=()=>document.querySelector(s)?.getBoundingClientRect().top||0,a=y();f();$(box).scrollTop+=y()-a}
const chips=(k,v)=>accs().map(a=>`<button type="button" class="chip" data-${k}="${esc(a.id)}" ${press(a.id===v)}>${aic(a)}${esc(a.name)}</button>`).join('');
const NB=String.fromCharCode(160),ops=/[+−]/,calc=e=>(e||'').split(/(?=[+−])/).reduce((s,t)=>{const m=t[0]==='−',n=parse(t.replace(ops,'').replace(/,$/,'')||'0')||0;return s+(m?-n:n)},0),cs=k=>(k/100).toFixed(k%100?2:0).replace('.',',').replace('-','−'),sp=a=>a.replace(/\B(?=(\d{3})+$)/g,NB),gr=n=>{const [a,d]=n.split(',');return sp(a)+(d===undefined?'':','+d)};
function amt(){const e=F.amt||'0',x=ops.test(e);let s=e.split(/([+−])/).map(p=>ops.test(p)?' '+p+' ':gr(p)).join('').trim();if(s.length>22)s='…'+s.slice(-21);
 $('ex').hidden=!x;$('ex').textContent=x?s:'';$('av').classList.toggle('x',x);$('amt').textContent=(x?cs(calc(e)).replace(/\d+/,sp):gr(e))+NB+(set.cur||'₴');$('amt').style.color=F.type==='in'?'var(--grn)':'';fit($('amt'));$('fq').classList.toggle('has',!!F.amt&&!F.sug);const E=$('e1');if(!E.textContent||E.classList.contains('w')){E.textContent=low();E.classList.add('w')}}
function low(){const a=accs().find(x=>x.id===F.acc),v=calc(F.amt),o=F.id&&tx.find(t=>t.id===F.id);if(!a||F.type!=='out'||v<=0||F.touched&&F.date>today()||!((a.start||0)>0||tx.some(t=>eff(t,a.id)>0)))return '';const b=abal(a)-(o?eff(o,a.id):0);return v>b?`${a.name}: ${b>0?'є лише '+money(b):'грошей уже немає'}, піде в мінус`:''}
const PAD=at=>[...'789<456+123−,0='].map(k=>{const o='<+−='.includes(k),n={'<':'Стерти','+':'Плюс','−':'Мінус','=':'Дорівнює',',':'Кома'}[k];return `<button type="button" data-${at}="${k==='<'?'del':k}" class="${o?'op':''} ${k==='='?'eq':''}" ${n?`aria-label="${n}"`:''}>${k==='<'?ic('era',26):k}</button>`}).join('');$('pad').innerHTML=PAD('k');$('mpd').innerHTML=PAD('mk');
function key(k){let e=F.amt||'0';const i=Math.max(e.lastIndexOf('+'),e.lastIndexOf('−'))+1,p=e.slice(0,i);let a=e.slice(i);e1('');if(F.sug){F.sug=false;if(!'+−='.includes(k)){F.amt='';if(k==='del')return amt();return key(k)}}
 if(k==='del')e=e.slice(0,-1);
 else if(k==='+'||k==='−'){if(!a)e=p.slice(0,-1)+k;else if(e!=='0'&&e.length<80)e=e.replace(/,$/,'')+k}
 else if(k==='='){if(!i)return;const s=calc(e);if(s<=0)return e1('Сума має бути більшою за нуль.');e=cs(s)}
 else if(k===',')e=a.includes(',')?e:p+(a||'0')+',';
 else if(!/,\d\d$/.test(a)&&(a.includes(',')||a.length<9))e=p+(a==='0'?k:a+k);
 F.amt=e==='0'?'':e;amt()}
function keys(on){const w=$('pw');w.classList.toggle('on',on);w.inert=!on;$('ab').setAttribute('aria-expanded',on);if(on)setTimeout(()=>{const e=[...document.querySelectorAll('#cg .on')].pop();if(!e||!F)return;const b=$('mid'),d=e.getBoundingClientRect().bottom-b.getBoundingClientRect().bottom+8;if(d>0)b.scrollBy({top:d,behavior:calm.matches?'auto':'smooth'})},260)}
let OB=null,NW=null;
function grow(e){const r=e?.getBoundingClientRect();if(!r?.width||r.bottom<0||r.top>innerHeight)return;const f=$('form').style;f.setProperty('--ox',r.x+r.width/2+'px');f.setProperty('--oy',r.y+r.height/2+'px')}
function pop(){if(!NW)return;const d=Date.now()-NW.t,e=document.querySelector(`#in [data-tx="${CSS.escape(NW.id)}"]`)?.parentElement;if(d>800){NW=null;return}if(!e||calm.matches)return;const h=e.offsetHeight+'px';e.animate([{height:0,opacity:0},{height:h,opacity:.35,offset:.6},{height:h,opacity:1}],{duration:620,delay:200,fill:'backwards',easing:'cubic-bezier(.35,.1,.2,1)'}).currentTime=d}
function openForm(t,pl,dr){keys(false);grow(pl||OB);let last;try{last=localStorage.getItem('mf-acc')}catch{}const A=accs(),a=A.find(x=>x.id===last)?.id||A[0].id;
 F=t?{...t,old:t.date,amt:(t.amt/100).toFixed(t.amt%100?2:0).replace('.',','),to:t.to||A.find(x=>x.id!==t.acc)?.id||t.acc,note:t.note||'',par:t.type==='out'?pid(t.cat):null,touched:true}:{type:'out',amt:'',cat:null,acc:a,to:A.find(x=>x.id!==a)?.id||a,date:today(),note:''};if(dr)F=dr;
 e1('');PO=F.par;$('form').showModal();form();$('mid').scrollTop=0;if(F.par)peek('mid','subs');if(!F.id&&!F.cat){const w=$('pw');w.classList.add('nt');keys(true);w.offsetHeight;w.classList.remove('nt');if(!calm.matches)$('pad').animate([{transform:'translateY(45%)'},{transform:'none'}],{duration:640,delay:60,fill:'backwards',easing:'cubic-bezier(.22,1,.36,1)'})}}
function mini(){const K={acc:[M.id?'Рахунок':'Новий рахунок',M.id?'Скільки грошей на рахунку зараз':'Скільки грошей на ньому є'],mv:[M.id?'Змінити переказ':'Зняти готівку','Сума'],bud:['Ліміт: '+(M.kind==='bud'?cat(M.id).name:''),'Сума на місяць, 0 прибирає ліміт'],cat:[M.id?'Змінити категорію':M.p&&M.p!=='-'?'Нова підкатегорія':'Нова категорія',''],rez:[M.id?'Змінити запис':M.dir==='in'?'Покласти в резерв':'Забрати з резерву','Сума']}[M.kind];
 $('mt').textContent=K[0];$('mal').textContent=K[1];const mv=M.kind==='mv',mo=mv||M.kind==='rez';$('nbox').hidden=M.kind==='bud'||mo;$('mbox').hidden=!mo;$('tbox').hidden=!mv;$('ibox').hidden=M.kind!=='cat';$('mat').textContent=mv?'Звідки':M.dir==='out'?'На рахунок':'З рахунку';$('iq').value='';mdraw();$('abox').hidden=$('mpd').hidden=M.kind==='cat';$('delacc').hidden=!(M.id&&(M.kind!=='bud'));$('delacc').textContent={rez:'Видалити запис',mv:'Видалити запис',cat:'Видалити категорію'}[M.kind]||'Видалити рахунок';$('ma').inputMode=M.kind==='bud'||mo?'decimal':'text';$('mn').value=M.name||'';$('ma').readOnly=matchMedia('(pointer:coarse)').matches;M.e=mraw(M.amt||'');M.f=!!M.e;mshow();e2('');$('mini').showModal();if(M.kind==='cat')igs()}
// Клавіатура для сум на рахунках, у резерві та лімітах: перша цифра замінює стару суму, + і − рахують від неї
const mraw=s=>s.replace(/\s/g,'').replace(/-/g,'−').replace(/\./g,',');
function mshow(){$('ma').value=M.amt=M.e.split(/([+−])/).map((p,i)=>ops.test(p)?i<2&&M.e[0]===p?p:' '+p+' ':gr(p)).join('');$('ma').classList.toggle('old',M.f);const b=$('ma');b.scrollLeft=b.scrollWidth}
function meq(){M.f=false;if(/.[+−]/.test(M.e))M.e=cs(calc(M.e));mshow()}
function mkey(k){e2('');if(k==='=')return meq();let e=M.f&&!'del+−'.includes(k)?'':M.e;M.f=false;const i=Math.max(e.lastIndexOf('+'),e.lastIndexOf('−'))+1,p=e.slice(0,i),a=e.slice(i);
 if(k==='del')e=e.slice(0,-1);
 else if(k==='+'||k==='−'){if(!e)e=k==='−'&&M.kind==='acc'?k:'';else if(!a)e=p.length<2?e:p.slice(0,-1)+k;else if(e.length<60)e=e.replace(/,$/,'')+k}
 else if(k===',')e=a.includes(',')?e:p+(a||'0')+',';
 else if(!/,\d\d$/.test(a)&&(a.includes(',')||a.length<9))e=p+(a==='0'?k:a+k);
 M.e=e;mshow()}
const low1=s=>s.toLowerCase().replace(/['’`ʼ]/g,'');
function idraw(an){const q=low1($('iq').value.trim()),g=M.g??=Math.max(0,PG.findIndex(x=>x[1].some(y=>y[0]===M.i))),L=q?PG.flatMap(x=>x[1]).filter(x=>low1(x[1]).split(' ').some(w=>w.startsWith(q))||q.length>2&&low1(x[1]).includes(q)):PG[g][1];
 $('igr').innerHTML=PG.map((x,i)=>`<button type="button" class="chip" data-ig="${i}" ${press(!q&&i===g)}>${x[0]}</button>`).join('');
 $('ig').innerHTML=L.map(([k,n])=>`<button type="button" data-ico="${k}" aria-label="${n}" ${press(k===M.i)} ${k===M.i?`style="background:${M.c};color:#17141c;--nc:#17141c"`:''}>${ic(k,24,'currentColor')}</button>`).join('')||'<p class="sf">Такого значка немає. Спробуй інше слово.</p>';
 if(an&&!calm.matches)$('ig').animate([{opacity:0,translate:'0 8px'},{opacity:1,translate:'0 0'}],{duration:320,easing:EZ})}
const igs=()=>{const b=$('igr').querySelector('[aria-pressed=true]');if(b)$('igr').scrollLeft=b.offsetLeft-$('igr').offsetLeft-60};
const mdraw=()=>{$('mac').innerHTML=chips('macc',M.acc);$('mto').innerHTML=M.kind==='mv'?chips('mto',M.to):'';const sub=M.kind==='cat'&&M.p&&M.p!=='-';$('pbox').hidden=!sub;if(sub){$('mp').innerHTML=tops('out').map(c=>`<option value="${esc(c.id)}">${esc(c.name)}</option>`).join('');$('mp').value=M.p}$('sw').innerHTML=M.kind==='cat'?PAL.map((c,k)=>`<button type="button" data-col="${c}" aria-label="Колір ${k+1}" ${press(c===M.c)}><i style="background:${c}"></i></button>`).join(''):'';if(M.kind==='cat')idraw()};
function edCat(id){const c=cat(id);M={kind:'cat',id,type:c.type,p:c.type==='out'?c.p||'-':null,i:c.i,c:c.c,name:c.name};mini()}
function openRez(dir,t){M=t&&!isR(t)?{kind:'mv',id:t.id,old:t.date,at:t.at,acc:t.acc,to:t.to,amt:num(t.amt)}:t?{kind:'rez',id:t.id,old:t.date,at:t.at,dir:t.acc==='rez'?'out':'in',acc:t.acc==='rez'?t.to:t.acc,to:t.to,amt:num(t.amt)}:{kind:'rez',dir,acc:accs()[0].id,amt:''};mini()}
async function saveRez(){const m=M,a=parse($('ma').value||'0');if(!a)return e2('Введи суму більше нуля.');
 if(m.kind==='mv'){const date=m.old||today();if(await save($('s2'),e2,()=>putTx(m.id||(m.nid??=uid()),date,{type:'move',amt:a,cat:null,acc:m.acc,to:m.to,date,note:'',at:m.at||Date.now()}))){$('mini').close();render();toast(m.id?'Збережено':m.to==='cash'?'Готівку знято':'Переказ записано')}return}
 const old=m.id&&tx.find(t=>t.id===m.id),wo=id=>(id==='rez'?rez():abal(accs().find(x=>x.id===id)||{id}))-(old?eff(old,id):0),i=m.dir==='in',other=i&&m.to&&m.to!=='rez'?m.to:'rez';
 if(i&&a>wo(m.acc))return e2('На рахунку лише '+money(Math.max(0,wo(m.acc)))+'.');if(other==='rez'&&wo('rez')+(i?a:-a)<0)return e2(i?'Частину цих грошей уже забрано з резерву.':'У резерві лише '+money(wo('rez'))+'.');
 const date=m.old||today(),id=m.id||(m.nid??=uid());
 if(await save($('s2'),e2,()=>putTx(id,date,{type:'move',amt:a,cat:null,acc:i?m.acc:'rez',to:i?other:m.acc,date,note:'',at:m.at||Date.now()}))){$('mini').close();render();toast(m.id?'Збережено':i?'Покладено в резерв':'Забрано з резерву')}}
function toast(s,u,ms){undo=u||null;const T=$('toast');T.firstElementChild.textContent=s;T.lastElementChild.hidden=!u;T.hidden=false;clearTimeout(tt);tt=setTimeout(()=>T.hidden=true,ms||(u?6000:2500))}
let chain=Promise.resolve();
function put(path,data){const go=async()=>{const r=db.doc(path),s=await r.get();if(s.exists)return r.update(data);if(s.metadata?.fromCache)throw{code:'unavailable'};return r.set(data)};const p=chain.then(go);chain=p.catch(()=>{});return p}
const putTx=(id,date,t)=>put(base+'/lists/m/'+date.slice(0,7),{t:{[id]:t}}),putSet=d=>put(base+'/settings',d);
const why=e=>e?.code==='quota_exceeded'?'Сховище заповнене, запис не збережено.':e?.code==='invalid_argument'?'Немає права зберігати тут. Відкрий застосунок зі свого акаунта.':'Не вдалося зберегти. Перевір інтернет і спробуй ще раз.';
async function save(btn,err,fn){if(busy)return false;if(!(db&&base&&okM&&okS)){err('Записи ще не завантажились, тож зберегти поки не можна.');return false}
 busy=true;if(btn)btn.disabled=true;err('');const t=setTimeout(()=>err('Звʼязок повільний, ще зберігаю…'),8000);
 try{await fn();err('');return true}catch(e){err(why(e));return false}finally{clearTimeout(t);busy=false;if(btn)btn.disabled=false}}
const e1=s=>{$('e1').textContent=s;$('e1').classList.remove('w')},e2=s=>$('e2').textContent=s,te=s=>s&&toast(s);
$('f1').onsubmit=async e=>{e.preventDefault();const f=F,a=calc(f.amt);
 if(!f.cat){keys(false);return e1('Обери категорію.')}if(a<=0){keys(true);return e1(a?'Сума має бути більшою за нуль.':'Введи суму.')}
 const date=f.touched?f.date:today();if(!date||date>today())return e1('Дата не може бути в майбутньому.');
 const id=f.id||(f.nid??=uid()),t={type:f.type,amt:a,cat:f.cat,acc:f.acc,to:null,date,note:f.note.trim(),at:f.at||Date.now()};
 if(await save($('s1'),e1,async()=>{await putTx(id,date,t);if(f.old&&f.old.slice(0,7)!==date.slice(0,7))await putTx(id,f.old,null)})){try{localStorage.setItem('mf-acc',f.acc)}catch{}f.done=true;const l=limit(t,id);$('form').close();render();grow(document.querySelector(`#in [data-tx="${CSS.escape(id)}"]`));if(!f.id){NW={id,t:Date.now()};pop()}toast(l||'Збережено',null,l?4500:0)}};
$('f2').onsubmit=async e=>{e.preventDefault();const k=M.kind;if(k!=='cat')meq();if(k==='rez'||k==='mv')return saveRez();const name=$('mn').value.trim();if(k!=='bud'&&!name)return e2('Введи назву.');
 const a=k==='cat'?0:parse($('ma').value||'0',k==='acc');if(a===null)return e2('Введи суму числом, наприклад 5000.');
 const id=M.id||(M.nid??=uid()),old=accs().find(x=>x.id===id),st=k==='acc'?a-(old?abal(old)-(old.start||0):0):0;
 const d=k==='bud'?{budgets:{[id]:a}}:k==='cat'?{cats:{[id]:{name,type:M.type,p:M.p||null,i:M.i||'tag',c:M.c||PAL[6],del:false}}}:{accounts:{[id]:{name,start:st,n:old?.n??Date.now()}}};
 const pick=M.pick,p=M.p;if(await save($('s2'),e2,()=>putSet(d))){$('mini').close();if(k==='cat'){set={...set,cats:{...set.cats,...d.cats}};if(F){if(pick){F.cat=id;if(F.type==='out')F.par=p}else if(F.par)F.par=F.cat?pid(F.cat):null;form()}}render()}};
$('form').addEventListener('close',()=>{if($('form').open)return;const f=F;F=null;if(f&&!f.id&&!f.done&&(!f.sug||f.note.trim())&&(calc(f.amt)||f.note.trim()))toast('Запис не збережено',()=>openForm(null,false,f))});$('mini').addEventListener('close',()=>M=null);
$('cm').oninput=e=>{if(F)F.note=e.target.value};$('cm').onfocus=()=>$('pad').hidden=true;$('cm').onblur=()=>$('pad').hidden=false;
$('date').onchange=e=>{if(F){F.date=e.target.value;F.touched=true;form()}};$('dw').onclick=()=>{try{$('date').showPicker()}catch{}};
$('mn').oninput=e=>{if(M)M.name=e.target.value};$('mp').onchange=e=>{if(M)M.p=e.target.value};$('ma').oninput=e=>{if(M){M.amt=e.target.value;M.e=mraw(M.amt);M.f=false;e.target.classList.remove('old')}};$('q').oninput=()=>{lim=100;render()};

addEventListener('keydown',e=>{if(!F||$('mini').open||e.target.matches('input')||e.metaKey||e.ctrlKey)return;const k=e.key==='Backspace'?'del':({'.':',','-':'−'})[e.key]||e.key;if(/^(\d|[,+−=]|del)$/.test(k)){e.preventDefault();key(k)}});
$('rst').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;try{await mfRestore(f);$('setd').close();toast('Записи відновлено')}catch{$('setd').close();toast('Це не схоже на копію з цього застосунку')}};
const A={async bkp(){try{if(await mfBackup()){ls('mf-bk',Date.now());render();toast('Копію збережено')}}catch{$('setd').close();toast('Копію не збережено')}},bkl(){ls('mf-bs',Date.now()+3*864e5);render()},prev(){off--;DIR=-1;render()},next(){off++;DIR=1;render()},lall(){const e=$('lmo');if(!LA){LA=1;render()}else if(calm.matches||!e){LA=false;render()}else{e.classList.remove('an');e.classList.add('cl');e.previousElementSibling.setAttribute('aria-expanded',false);e.onanimationend=x=>{if(x.target===e){LA=false;render()}}}},add:()=>openForm(),digits(){keys(!$('pw').classList.contains('on'))},close:()=>$('form').close(),accs(){drawAccs();$('accd').showModal()},rest(){CD='*';drawCat();$('catd').showModal()},rez(){$('rezd').showModal();drawRez()},rin:()=>openRez('in'),rout:()=>openRez('out'),delm(){({rez:A.delrez,mv:A.delrez,cat:A.delcat}[M.kind]||A.delacc)()},cats(){CT=F?.type||'out';CO=F?.par||null;$('cmd').showModal();drawCats();$('cmd').scrollTop=0},cedit(){edCat(CD)},
 async delcat(){const c=cat(M.id);if(!c.p&&tops(c.type).length<2)return e2('Потрібна хоча б одна категорія.');const put1=del=>{const o={name:c.name,type:c.type,p:c.type==='out'?c.p||'-':null,i:c.i,c:c.c,del};return save(del?$('delacc'):null,del?e2:te,async()=>{await putSet({cats:{[c.id]:o}});set={...set,cats:{...set.cats,[c.id]:o}}}).then(k=>{if(k){render();if(F)form()}return k})};
  if(await put1(true)){$('mini').close();if($('catd').open)$('catd').close();if(F&&(F.cat===c.id||F.par===c.id)){F.cat=null;F.par=null;form()}toast('Категорію видалено, записи лишились',()=>put1(false))}},
 async delrez(){const t=tx.find(x=>x.id===M.id);if(!t)return;if(t.to==='rez'&&rez()-t.amt<0)return e2('Частину цих грошей уже забрано з резерву.');const raw={...months[t.date.slice(0,7)][t.id]};if(await save($('delacc'),e2,()=>putTx(t.id,t.date,null))){$('mini').close();render();toast('Запис видалено',()=>save(null,te,()=>putTx(t.id,t.date,raw)))}},more(){lim+=200;render()},
 bud(){const v=set.budgets?.[CD];M={kind:'bud',id:CD,amt:v?num(v):''};mini()},newacc(){M={kind:'acc'};mini()},thm(){thm(!$('th').classList.contains('on'))},pics(){ikm(false);$('picd').showModal();drawPics();$('picd').scrollTop=0},ikm(){ikm(!$('ik').classList.contains('on'))},setts(){thm(false);ikm(false);$('setd').showModal();drawSet();$('setd').scrollTop=0},wd(){const L=accs(),to=(L.find(a=>a.id==='cash')||L[1]).id;M={kind:'mv',acc:L.find(a=>a.id!==to).id,to,amt:''};mini()},newcat(){M={kind:'cat',type:F.type,p:F.type==='out'?F.par:null,i:'tag',c:F.par?cat(F.par).c:PAL[6],pick:true};mini()},
 async del(){const f=F,t=months[f.old.slice(0,7)]?.[f.id];if(!t)return;if(await save($('del'),e1,()=>putTx(f.id,f.old,null))){$('form').close();toast('Операцію видалено',()=>save(null,te,()=>putTx(f.id,f.old,{...t})))}},
 async delacc(){const id=M.id;if(tx.some(t=>t.acc===id||t.to===id))return e2('На цьому рахунку є операції. Спершу видали або перенеси їх.');if(accs().length<2)return e2('Потрібен хоча б один рахунок.');
  const a=accs().find(x=>x.id===id);if(await save($('delacc'),e2,()=>putSet({accounts:{[id]:{name:a.name,start:a.start||0,n:a.n||0,del:true}}}))){$('mini').close();$('accd').close();toast('Рахунок видалено',()=>save(null,te,()=>putSet({accounts:{[id]:{del:false}}})))}},
 undo(){const u=undo;$('toast').hidden=true;u?.()},
 async csv(){const c=s=>'"'+String(s??'').replace(/^[=+\-@]/,"'$&").replace(/"/g,'""')+'"',n=k=>(k/100).toFixed(2).replace('.',',');
  const s='\ufeffДата;Тип;Сума;Валюта;Категорія;Рахунок;На рахунок;Нотатка\r\n'+tx.map(t=>[t.date,isR(t)?'Резерв':TYPES.find(x=>x[0]===t.type)?.[1],n(t.amt),set.cur||'₴',t.cat?c(cat(t.cat).name):'',c(aname(t.acc)),t.to?c(aname(t.to)):'',c(t.note)].join(';')).join('\r\n');
  try{await dl.save({filename:'operacii.csv',data:s})}catch{$('setd').close();toast('Файл не збережено')}}};
{const W=$('bars'),at=e=>{let b=null,m=1e9;for(const q of W.children){const c=q.getBoundingClientRect(),x=Math.abs((c.left+c.right)/2-e.clientX);if(x<m){m=x;b=q}}return b?.dataset.d};let was=null,on=false;
 W.addEventListener('pointerdown',e=>{was=SEL;on=true;pickD(at(e))});W.addEventListener('pointermove',e=>{if(on&&e.buttons)pickD(at(e))});W.addEventListener('pointercancel',()=>{if(on)pickD(was);on=false});W.addEventListener('pointerup',e=>{if(on&&was&&was===at(e))pickD(null);on=false})}
$('iq').addEventListener('input',()=>idraw());$('iq').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();$('iq').blur()}});
$('ring').addEventListener('click',e=>{const p=e.target.closest('[data-seg]');if(p||RS&&!e.target.closest('button')){RS=p&&RS!==p.dataset.seg?p.dataset.seg:null;render()}});
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!e.target.closest('#thw'))thm(false);if(!e.target.closest('#ikw'))ikm(false);if(!b)return;OB=b;const d=b.dataset;
 if(d.a)A[d.a]();else if(d.k)key(d.k);else if(d.mk)mkey(d.mk);else if(d.x)$(d.x).close();else if(d.tab){tab=d.tab;off=0;lim=100;render();$('sc').scrollTop=0}else if(d.f){flt=d.f;lim=100;render()}else if('s'in d){th=d.s;try{localStorage.setItem('mf-th',th)}catch{}theme();render()}else if(d.pc)setPics([[cat(d.pc),d.pi]]);else if(d.pcs){const L=pcats(),was=L.map(c=>[c,c.i]);setPics(L.map(c=>[c,fam(c)[+d.pcs]||c.i])).then(k=>k&&toast('Набір '+(+d.pcs+1),()=>setPics(was)))}else if('gs'in d){ik=d.gs;try{localStorage.setItem('mf-ik',ik)}catch{}theme();render()}
 else if(d.per){per=d.per;off=0;try{localStorage.setItem('mf-per',per)}catch{}render()}
 else if(d.tx){const t=tx.find(x=>x.id===d.tx);if(t?.type==='move')openRez('',t);else if(t){$('catd').close();openForm(t)}}
 else if(d.type){if(F.type!==d.type){F.type=d.type;F.cat=null;F.par=null;$('mid').scrollTop=0}form()}else if(d.par){e1('');keys(false);if(F.par===d.par)F.par=null;else{F.par=d.par;if(!F.cat||pid(F.cat)!==d.par)F.cat=d.par}form();tidy();peek('mid','subs')}else if(d.cop){if(CO===d.cop){CO=null;b.setAttribute('aria-expanded',false);shut($('csub'),drawCats)}else{CO=d.cop;hold('cmd',`[data-cop="${CSS.escape(d.cop)}"]`,()=>drawCats(1));peek('cmd','csub')}}else if(d.mto){if(d.mto===M.acc)M.acc=M.to;M.to=d.mto;mdraw();e2('')}else if(d.macc){if(d.macc===M.to)M.to=M.acc;M.acc=d.macc;mdraw();e2('')}else if(d.ig){const x=$('igr').scrollLeft;$('iq').value='';M.g=+d.ig;idraw(1);$('igr').scrollLeft=x}else if(d.ico){M.i=d.ico;mdraw()}else if(d.col){M.c=d.col;mdraw()}else if(d.ct){CT=d.ct;drawCats()}else if(d.ced)edCat(d.ced);else if('cadd'in d){M={kind:'cat',type:CT,p:d.cadd,i:'tag',c:d.cadd&&d.cadd!=='-'?cat(d.cadd).c:PAL[6]};mini()}else if(d.cat){keys(false);F.cat=F.type==='out'&&F.cat===d.cat?pid(d.cat):d.cat;e1('');if(F.type==='out'&&!b.classList.contains('kid'))F.par=null;pick();tidy()}else if(d.from){F.acc=d.from;form()}
 else if(d.fq){const x=F.fq.find(q=>q.id===d.fq);e1('');F.cat=d.fq;F.par=null;if(!F.amt||F.sug){F.amt=x.v?cs(x.v):'';F.sug=!!x.v}keys(!F.amt);form();tidy()}
 else if(d.cat2){CD=d.cat2;drawCat();if(!$('catd').open)$('catd').showModal();$('catd').scrollTop=0}
 else if(d.acc){const a=accs().find(x=>x.id===d.acc),v=abal(a);M={kind:'acc',id:a.id,name:a.name,amt:v?num(v):''};mini()}});
const note=s=>{$('note').textContent=s||'';$('note').hidden=!s};
function rebuild(){tx=Object.values(months).flatMap(m=>Object.entries(m).filter(([,t])=>t&&t.date).map(([id,t])=>({...t,id}))).sort((a,b)=>b.date.localeCompare(a.date)||b.at-a.at);lst=tx.filter(t=>!isR(t));render()}
async function connect(){
 const slow=setTimeout(()=>note('Сховище поки не відповідає. Перевір інтернет, застосунок спробує сам.'),10000),use=n=>window.claude?.use?window.claude.use(n).catch(()=>null):null;
 use('downloads')?.then(d=>{dl=d;$('csv').hidden=!d});
 const [D,U]=await Promise.all([use('db'),use('user')]),id=await U?.id();
 if(!D||!id){clearTimeout(slow);return note('Щоб зберігати записи, відкрий застосунок, увійшовши у свій акаунт Claude.')}
 db=D;base='data/users/'+id;
 const ready=()=>{if(okM&&okS){clearTimeout(slow);note('')}},bad=()=>{clearTimeout(slow);okM=false;note('Звʼязок зі сховищем втрачено. Закрий і відкрий застосунок знову.')};
 db.collection(base+'/lists/m').onSnapshot(s=>{months=Object.fromEntries(s.docs.map(d=>[d.id,d.data()?.t||{}]));if(!s.metadata.fromCache)okM=true;ready();rebuild()},bad);
 db.doc(base+'/settings').onSnapshot(s=>{set=s.data()||{};if(!s.metadata.fromCache)okS=true;ready();rebuild()},bad)}
// жести: потягнути вниз = нова операція, рядок уліво = видалити, вправо у списку = назад
async function drop(id){const t=tx.find(x=>x.id===id);if(!t)return;const raw={...months[t.date.slice(0,7)][id]};
 if(await save(null,te,()=>putTx(id,t.date,null)))toast('Операцію видалено',()=>save(null,te,()=>putTx(id,t.date,raw)));else render()}
{const sc=$('sc'),box=$('in'),P=$('pull');let g=null,eat=0;
 const back=(e,c)=>{e.style.transition='transform .28s cubic-bezier(.2,.85,.25,1)';e.style.transform=c||'';setTimeout(()=>{e.style.transition=''},300)};
 sc.addEventListener('scroll',()=>$('fab').classList.toggle('off',sc.scrollTop<240),{passive:true});
 sc.addEventListener('touchstart',e=>{if(e.touches.length>1||g?.m){return}const t=e.touches[0];g={x:t.clientX,y:t.clientY,top:sc.scrollTop<=0,row:e.target.closest('.sw'),no:!!e.target.closest('.scr,input')}},{passive:true});
 sc.addEventListener('touchmove',e=>{if(!g)return;const t=e.touches[0],dx=t.clientX-g.x,dy=t.clientY-g.y;
  if(!g.m){if(Math.abs(dx)<4&&Math.abs(dy)<4)return;
   if(Math.abs(dy)>=Math.abs(dx))g.m=dy>0&&g.top&&sc.scrollTop<=0?'pull':'no';
   else if(Math.abs(dx)<10)return;else g.m=g.no?'no':dx<0&&g.row?'del':dx>0&&tab==='list'?'back':'no'}
  if(g.m==='no')return;if(e.cancelable)e.preventDefault();
  if(g.m==='pull'){const d=Math.max(0,150*(1-Math.exp(-dy/190)));g.go=d>78;box.style.transform=`translateY(${d}px)`;P.style.opacity=Math.min(1,Math.max(0,(d-18)/50));P.firstElementChild.style.transform=`rotate(${Math.min(90,d/78*90)}deg)`;P.classList.toggle('go',g.go);$('pt').textContent=g.go?'Відпусти':'Нова операція'}
  if(g.m==='del'){const w=Math.min(0,dx);g.go=w<-110;g.row.lastElementChild.style.transform=`translateX(${w}px)`;const R=g.row.firstElementChild;R.style.opacity=1;R.classList.toggle('go',g.go)}
  if(g.m==='back'){g.go=dx>80;box.style.transform=`translateX(${Math.max(0,dx)}px)`}},{passive:false});
 const end=ok=>{const s=g;g=null;if(!s||!s.m||s.m==='no')return;eat=Date.now();const go=ok&&s.go;
  if(s.m==='pull'){const z=()=>{P.style.opacity=0;P.classList.remove('go')};if(go){openForm(null,P.firstElementChild);setTimeout(()=>{box.style.transform='';z()},calm.matches?0:380)}else{back(box);z()}}
  if(s.m==='del'){const R=s.row.lastElementChild;if(go){back(R,'translateX(-100%)');drop(R.dataset.tx)}else{back(R);setTimeout(()=>s.row.firstElementChild.style.opacity=0,280)}}
  if(s.m==='back'){if(go){box.style.transform='';tab='home';render();sc.scrollTop=0}else back(box)}};
 sc.addEventListener('touchend',()=>end(true));sc.addEventListener('touchcancel',()=>end(false));
 let SH=0;document.addEventListener('close',()=>SH=Date.now(),true);
 document.addEventListener('click',e=>{if(Date.now()-eat<350||Date.now()-SH<420&&!e.target.closest('dialog,#toast')){e.stopPropagation();e.preventDefault()}},true);
 for(const id of['accd','catd','rezd','cmd','setd','picd']){const D=$(id);let y=0,d=0,m=0;
  D.addEventListener('touchstart',e=>{y=e.touches[0].clientY;d=0;m=D.scrollTop<=0&&!e.target.closest('select,#th,#ik')?1:0},{passive:true});
  D.addEventListener('touchmove',e=>{if(!m)return;const k=e.touches[0].clientY-y;if(m===1){if(Math.abs(k)<4)return;m=k>0?2:0;if(!m)return}if(e.cancelable)e.preventDefault();d=Math.max(0,k);D.style.transition='none';D.style.translate=`0 ${d}px`},{passive:false});
  const fin=()=>{if(m!==2)return;m=0;eat=Date.now();D.style.transition='';D.offsetHeight;if(d>90)D.close();D.style.translate=''};D.addEventListener('touchend',fin);D.addEventListener('touchcancel',()=>{d=0;fin()});
  D.addEventListener('click',e=>{if(e.target===D&&e.clientY<D.getBoundingClientRect().top)D.close()})}
}
sun.addEventListener('change',()=>{if(th==='auto'){theme();render()}});
let lw=innerWidth;addEventListener('resize',()=>{if(innerWidth!==lw){lw=innerWidth;render()}});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)render()});
const hot=window.claude?.hot;hot?.snapshot?.(()=>({tab,per,off,flt,q:$('q').value,F,M}));
const start=d=>{if(d?.tab){tab=['home','stat','list'].includes(d.tab)?d.tab:'home';per=d.per||per;off=d.off||0;flt=d.flt||'all';$('q').value=d.q||'';if(d.F){F=d.F;$('form').showModal();form()}if(d.M){M=d.M;mini()}}render();connect()};
hot?.ready?hot.ready(start):start(hot?.data);
