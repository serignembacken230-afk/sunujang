/* Sunu Jàng — interface plus simple :
   - Accueil réorganisé : l'essentiel d'abord (objectif, reprendre, programme, défi), moins de doublons ;
   - Examens : sections repliables (ton examen ouvert, les autres fermés) ;
   - Moi : un espace « Mes réglages » (classe, 2e langue, école, rappels, affichage). */
(function(){
if(typeof S==='undefined'||typeof ROLES==='undefined')return;
const css=document.createElement('style');
css.textContent=`
#main .sec-title{margin-top:22px}
.ux-cont{display:flex;gap:12px;align-items:center;width:100%;text-align:left;border:1.5px solid var(--baobab,#0e5a43);background:var(--baobab-soft,#e7f3ed)}
.ux-cont .grow .t{font-weight:700}
.ux-cont .go{background:var(--baobab,#0e5a43);color:#fff;border-radius:999px;padding:8px 14px;font-weight:700;font-size:.9rem;white-space:nowrap}
details.ux-ex{margin-top:12px;border:1px solid var(--line,#e5e5e5);border-radius:16px;background:var(--card,#fff);overflow:hidden}
details.ux-ex>summary{list-style:none;cursor:pointer;padding:14px 16px;display:flex;align-items:center;gap:10px}
details.ux-ex>summary::-webkit-details-marker{display:none}
details.ux-ex>summary .sec-title{margin:0!important;flex:1}
details.ux-ex>summary .n{font-size:.8rem;color:var(--ink-3,#777);white-space:nowrap}
details.ux-ex>summary:after{content:'▾';font-size:1.1rem;color:var(--ink-3,#777);transition:transform .2s}
details.ux-ex[open]>summary:after{transform:rotate(180deg)}
details.ux-ex>.list{margin:0;border:0;border-top:1px solid var(--line,#e5e5e5);border-radius:0}
.ux-set .item{width:100%;text-align:left}
.ux-set .item .ic{font-size:1.35rem;width:36px;text-align:center}
`;
document.head.appendChild(css);
const frag=h=>{const t=document.createElement('template');t.innerHTML=h;return t.content};
const out=f=>{const d=document.createElement('div');d.appendChild(f);return d.innerHTML};
const title=e=>e&&e.classList&&e.classList.contains('sec-title')?e.textContent.trim():'';

/* ----------------------------- Accueil ----------------------------- */
function home(h){const f=frag(h);const kids=[...f.children];const blocks=[];
 for(let i=0;i<kids.length;i++){const e=kids[i];const t=title(e);if(t&&kids[i+1]&&!title(kids[i+1])){blocks.push({t,els:[e,kids[i+1]]});i++}else blocks.push({t,els:[e]})}
 const take=fn=>{const i=blocks.findIndex(fn);return i<0?null:blocks.splice(i,1)[0]};
 const hero=take(b=>b.els[0].classList.contains('hero'));
 const rep=take(b=>b.t.startsWith('Reprendre'));
 const plan=take(b=>b.t.startsWith('Mon programme'));
 const defi=take(b=>b.t.startsWith('Défi du jour'));
 const mat=take(b=>b.t.startsWith('Matières'));
 const tiles=take(b=>b.els[0].classList.contains('qts'));
 const classe=take(b=>b.t.startsWith('Ma classe'));      // rejoindre une classe → onglet Moi
 const order=[];if(hero)order.push(hero);
 const top=blocks.filter(b=>!b.t&&b.els[0].matches('button.card,.card.inv,.card.row,.card'));top.forEach(b=>blocks.splice(blocks.indexOf(b),1));
 order.push(...top);
 if(rep){const btn=rep.els[1];if(btn&&btn.matches('button')){btn.classList.add('ux-cont');const chev=btn.querySelector('svg:last-child');if(chev)chev.remove();btn.insertAdjacentHTML('beforeend','<span class="go">Continuer</span>')}order.push(rep)}
 if(plan)order.push(plan);
 if(defi){const b=defi.els[1].querySelector('.btn.block');const heroHas=hero&&hero.els[0].textContent.includes('Défi du jour');if(b&&heroHas)b.remove();order.push(defi)}
 order.push(...blocks);       // devoirs, classement de la classe, annonces…
 if(mat)order.push(mat);
 if(tiles)order.push({t:'',els:[frag('<div class="sec-title">Raccourcis</div>').firstElementChild,tiles.els[0]]});
 const nf=document.createDocumentFragment();order.forEach(b=>b.els.forEach(e=>nf.appendChild(e)));return out(nf)}

/* ----------------------------- Examens ----------------------------- */
function exams(h){const f=frag(h);const kids=[...f.children];let first=true;
 for(let i=0;i<kids.length;i++){const e=kids[i],n=kids[i+1];if(!title(e)||!n||!n.classList.contains('list'))continue;
  const c=n.querySelectorAll(':scope>.item').length;const d=document.createElement('details');d.className='ux-ex';if(first){d.open=true;first=false}
  const s=document.createElement('summary');e.parentNode.insertBefore(d,e);s.appendChild(e);s.insertAdjacentHTML('beforeend',`<span class="n">${c} sujet${c>1?'s':''}</span>`);d.appendChild(s);d.appendChild(n);i++}
 return out(f)}

/* ------------------------------- Moi ------------------------------- */
function me(h){const st=S.student||{};const L2={'Espagnol':'Espagnol','Arabe LV2':'Arabe','Portugais':'Portugais','Italien':'Italien'};
 const it=(ic,t,sub,on)=>`<button class="item" onclick="${on}"><div class="ic">${ic}</div><div class="grow"><div class="t">${t}</div><div class="muted">${sub}</div></div>${I('chev',18)}</button>`;
 const rows=[it('🎓','Ma classe et ma série',esc(st.niveau||'')+(st.fil==='fa'?' · franco-arabe':''),'sheetProfil()')];
 if(st.fil!=='fa'&&['4e','3e','2nde','1ère','Tle'].includes(st.niveau)&&typeof lv2Pick==='function')rows.push(it('🌍','Ma 2e langue',st.lv2?L2[st.lv2]||st.lv2:'Choisir','lv2Pick()'));
 if(S.live!==false&&typeof sheetEcole==='function')rows.push(it('🏫','Mon école',st.ecole?esc(st.ecole):'Indiquer mon école','sheetEcole()'));
 if(!st.classe&&typeof sheetJoin==='function')rows.push(it('🔑','Code de classe','Si ton professeur utilise Sunu Jàng','sheetJoin()'));
 if(typeof pushCard==='function'&&pushCard())rows.push(it('🔔','Rappels du soir','Activer','pushOn()'));
 if(typeof sheetSettings==='function')rows.push(it('⚙️','Affichage et langue','Taille du texte, contraste, wolof','sheetSettings()'));
 if(typeof openV==='function')rows.push(it('💬','Écrire au PDG','Une question, une idée ?',"openV('msgs')"));
 const block=`<div class="sec-title">Mes réglages</div><div class="list ux-set">${rows.join('')}</div>`;
 const i=h.indexOf('<div class="sec-title">Mes badges');return i>=0?h.slice(0,i)+block+h.slice(i):h+block}

const W={home,exams,me};
ROLES.student.tabs.forEach(t=>{const w=W[t.id];if(!w)return;const f=t.fn;t.fn=function(){const h=f.apply(this,arguments);try{return w(h)}catch(e){return h}}});
try{render()}catch(e){}
})();
