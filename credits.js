/* Sunu Jàng — Pack Examens en crédits.
   1 crédit = ouvrir 1 sujet, voir 1 corrigé ou télécharger 1 fiche PDF. Ce qui est débloqué reste ouvert
   jusqu'à la fin de l'année scolaire. Crédits achetés 500 / 1 000 / 2 000 / 5 000 F, valables jusqu'au 31 juillet.
   Le solde est gardé sur le serveur (sj_credits) ; l'appli n'en garde qu'une copie pour l'affichage. */
(function(){
if(typeof S==='undefined')return;
const live=()=>S.live!==false&&navigator.onLine!==false;
const st=()=>S.student||{};
const cr=()=>st().cr||{s:0,i:[]};
const full=()=>{const s=st();return !!s.premium&&!Array.isArray(s.packs)};   // code d'activation (école, partenaire)
const solde=()=>cr().s||0;
const has=k=>full()||(cr().i||[]).includes(k);
const isFree=(x,m,i)=>!['COMPO','SERIES'].includes(x)&&m==='Mathématiques'&&Number(i)===0;
const kS=(x,m,i)=>'sujet|'+x+'|'+m+'|'+i, kC=(x,m,i)=>'corrige|'+x+'|'+m+'|'+i;
let OFF=[[500,5],[1000,10],[2000,25],[5000,70]],CRM=2000,_l=false;
const fexp=d=>d?new Date(d+'T12:00:00Z').toLocaleDateString('fr-FR',{day:'numeric',month:'long',year:'numeric'}):'';

window.crLoad=async function(){if(!live()||_l||!S.student)return;_l=true;try{const r=await api('sj_credit_etat',{p_appareil:devId()});if(r){const old=solde();S.student.cr={s:r.solde||0,e:r.expire,i:r.items||[]};if(Array.isArray(r.offres)&&r.offres.length)OFF=r.offres;save();
 if(r.solde>old&&S.student._crSeen!=null)toast('💳 +'+(r.solde-old)+' crédits ajoutés !');S.student._crSeen=r.solde;if(S.role&&!document.getElementById('scrim'))render()}}catch(e){}_l=false};
addEventListener('load',()=>setTimeout(crLoad,2500));document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')crLoad()});

/* le Pack est « ouvert » tant qu'il reste des crédits (ou avec un code d'activation) */
window.packOk=function(){return full()||solde()>0};
const withPack=fn=>{const o=window.packOk;window.packOk=()=>true;try{return fn()}finally{window.packOk=o}};

/* utiliser un crédit */
window.crAsk=function(k,what,then){if(has(k))return then();
 if(solde()<1)return crBuy(what);
 sheet(`<div style="text-align:center"><div style="font-size:2.6rem">💳</div><h3>Utiliser 1 crédit ?</h3><p class="muted">Pour ${what}. Une fois débloqué, tu peux le revoir autant de fois que tu veux.</p><p><b>Il te reste ${solde()} crédit${solde()>1?'s':''}</b></p></div><div class="spacer"></div><button class="btn block mango" id="crGo">Oui, utiliser 1 crédit</button><div class="spacer"></div><button class="btn ghost block" onclick="closeSheet()">Annuler</button>`);
 const b=document.getElementById('crGo');b.onclick=async()=>{if(!navigator.onLine)return toast('Connecte-toi à internet pour utiliser un crédit','x');b.disabled=true;b.textContent='…';
  try{const r=await api('sj_credit_utiliser',{p_appareil:devId(),p_item:k});
   if(r&&r.ok){const c=cr();S.student.cr={s:r.solde,e:c.e,i:[...(c.i||[]),k]};S.student._crSeen=r.solde;save();closeSheet();then();if(!r.deja)toast(`Débloqué ✅ Il te reste ${r.solde} crédit${r.solde>1?'s':''}`)}
   else if(r&&r.erreur==='solde'){S.student.cr=Object.assign({},cr(),{s:0});save();crBuy(what)}
   else{b.disabled=false;b.textContent='Oui, utiliser 1 crédit';toast('Erreur, réessaie','x')}}
  catch(e){b.disabled=false;b.textContent='Oui, utiliser 1 crédit';toast('Pas de connexion, réessaie','x')}}};

/* acheter des crédits : l'élève choisit son montant, puis le paiement Wave / Orange Money habituel */
window.crBuy=function(what){const s=solde();
 sheet(`<h3>💳 Acheter des crédits</h3><p class="muted" style="margin-top:0">${what&&s<1?'Tu n’as plus de crédits. ':''}1 crédit = 1 sujet corrigé, 1 corrigé détaillé ou 1 fiche PDF. Ce que tu débloques reste ouvert. Valables jusqu’au 31 juillet.</p>
 <div class="list" style="margin-top:10px">${OFF.map(([m,c])=>`<button class="item" onclick="crPick(${m})"><div class="mono" style="background:${m>=2000?'var(--mango)':'var(--baobab)'};color:${m>=2000?'var(--ink)':'#fff'};width:54px">${c}</div><div class="grow"><div class="t">${c} crédits</div><div class="muted">${(m/c).toFixed(0)} F le crédit${m===2000?' · le plus choisi':m===5000?' · le moins cher':''}</div></div><b style="white-space:nowrap">${Number(m).toLocaleString('fr-FR')} F</b></button>`).join('')}</div>
 ${s>0?`<p class="muted" style="text-align:center;margin-top:10px">Tu as déjà ${s} crédit${s>1?'s':''}.</p>`:''}<div class="spacer"></div><button class="btn ghost block" onclick="sheetUnlock()">J'ai un code d'activation</button>`)};
window.crPick=function(m){CRM=m;payBuy()};
window.sheetBuy=function(){if(S.live===false)return;crBuy('')};

const _pi=window.payInfo;
window.payInfo=async function(q){const r=await _pi.apply(this,arguments)||{};const o=Object.assign({},r);delete o.promo_fin;delete o.prix_normal;o.prix=String(CRM);o._t=r._t||Date.now();PAYI=o;return o};
const _pb=window.payBuy;
window.payBuy=async function(){await _pb.apply(this,arguments);try{const c=(OFF.find(x=>x[0]===CRM)||[0,0])[1];const h=document.querySelector('.sheet h3');if(h)h.textContent=`${c} crédits · ${Number(CRM).toLocaleString('fr-FR')} F`;
 const p=document.querySelector('.sheet h3+p.muted, .sheet .promo-band+p.muted');if(p)p.innerHTML=`Sujets corrigés, corrigés détaillés et fiches PDF : <b>${c} crédits</b> valables jusqu’au 31 juillet. <a href="#" onclick="crBuy('');return false">Changer de montant</a>`;
 document.querySelectorAll('.sheet .promo-band').forEach(e=>e.remove())}catch(e){}};
const _api=window.api;
window.api=function(fn,args){if(fn==='sj_pay_demander')args=Object.assign({},args,{p_montant:CRM});return _api.call(this,fn,args)};
const _pc=window.payCheck;
window.payCheck=async function(){const r=await _pc.apply(this,arguments);crLoad();return r};

const _qu=window.quizUpsell;
window.quizUpsell=function(){return (_qu.apply(this,arguments)||'').replace(/<p class="muted" style="text-align:center;margin:8px 0 0;font-size:.88rem">[\s\S]*?<\/p>/,'<p class="muted" style="text-align:center;margin:8px 0 0;font-size:.88rem">💳 Crédits dès 500 F · 1 crédit = 1 sujet corrigé</p>')};

/* ouvrir un sujet ou un corrigé */
const _ov=window.openV;
window.openV=function(name,v){if(name==='sujet'&&v&&!isFree(v.x,v.m,v.i)&&!has(kS(v.x,v.m,v.i))){const a=arguments;return crAsk(kS(v.x,v.m,v.i),'ouvrir ce sujet',()=>_ov.apply(this,a))}return _ov.apply(this,arguments)};
const _vs=VIEWS.sujet;
VIEWS.sujet=function(v){let h=_vs.apply(this,arguments);if(isFree(v.x,v.m,v.i)||has(kC(v.x,v.m,v.i)))return h;
 return h.replace(/<details class="card corr">[\s\S]*?<\/details>/,`<button class="card row" style="width:100%;text-align:left;border-color:var(--baobab)" onclick="crAsk('${esc(kC(v.x,v.m,v.i))}','voir le corrigé détaillé',()=>render())"><div style="font-size:1.5rem">🔒</div><div class="grow"><b>Voir le corrigé détaillé</b><div class="muted" style="font-size:.88rem">1 crédit · essaie d’abord de traiter le sujet seul !</div></div><span class="badge">1 crédit</span></button>`)};

/* fiches PDF */
const _fi=window.fiche;
window.fiche=function(cy,s,i){const k='fiche|'+st().niveau+'|'+s+'|'+(i==null?'tout':i);const go=()=>withPack(()=>_fi(cy,s,i));if(has(k))return go();crAsk(k,i==null?'la fiche PDF de toute la matière':'cette fiche PDF',go)};

/* onglet Examens : carte « Mes crédits » et cadenas sur ce qui n'est pas encore débloqué */
function card(){const s=solde(),c=cr();
 if(full())return `<div class="card row" style="background:var(--baobab-soft);border-color:#BFDCCD">${I('check')}<div class="grow"><b>Pack Examens activé</b><div class="muted">Accès complet avec ton code d’activation.</div></div></div>`;
 return `<div class="card" style="background:${s?'var(--baobab)':'var(--bissap)'};color:#fff;border:0"><div class="row"><div style="font-size:2rem">💳</div><div class="grow"><b style="font-family:var(--display);font-size:1.25rem">${s} crédit${s>1?'s':''}</b><div style="opacity:.9;font-size:.88rem">${s?'Valables jusqu’au '+fexp(c.e):'Achète des crédits pour ouvrir les sujets corrigés et les fiches PDF.'}</div></div></div><p style="opacity:.9;font-size:.85rem;margin:8px 0">1 crédit = 1 sujet, 1 corrigé ou 1 fiche PDF. Ce que tu débloques reste ouvert.</p><button class="btn ${s?'small ghost':'mango'}" style="${s?'background:rgba(255,255,255,.15);color:#fff;border-color:rgba(255,255,255,.4)':''}" onclick="crBuy('')">${s?'＋ Recharger':'Acheter des crédits · dès 500 F'}</button></div>`}
try{ROLES.student.tabs.forEach(t=>{if(t.id!=='exams')return;const f=t.fn;t.fn=function(){if(!st().cr&&live())setTimeout(crLoad,0);
 let h=withPack(()=>f.apply(this,arguments));
 try{const tp=document.createElement('template');tp.innerHTML=h;const R=tp.content;
  [...R.children].filter(e=>e.classList.contains('card')&&/Pack Examens/.test(e.textContent)).forEach(e=>e.remove());
  const pend=(()=>{const o=window.packOk;window.packOk=()=>false;try{return payState()}finally{window.packOk=o}})();
  const t1=R.querySelector('.sec-title');const box=document.createElement('div');box.innerHTML=pend+card();
  if(t1)t1.after(...box.childNodes);
  R.querySelectorAll('.item[onclick^="openV(\'sujet\'"]').forEach(b=>{const m=b.getAttribute('onclick').match(/x:'([^']*)',m:'([^']*)',i:(\d+)/);if(!m)return;
   const [_,x,mt,i]=m;if(isFree(x,mt,i))return;const ok=has(kS(x,mt,i));const last=b.lastElementChild;
   if(!ok&&last){last.outerHTML='<span class="badge" style="white-space:nowrap">🔒 1 crédit</span>'}else if(ok){const mu=b.querySelector('.muted');if(mu)mu.insertAdjacentHTML('beforeend',' · <b style="color:var(--baobab)">débloqué ✅</b>')}});
  const d=document.createElement('div');d.appendChild(R);h=d.innerHTML}catch(e){}
 return h}})}catch(e){}
})();
