/* Sunu Jàng — croissance : défi du jour commun + classement de la semaine,
   jouer sans compte, programme de révision, rang national de l'école, lien /prof. */
(function(){
if(typeof S==='undefined')return;
const DAY=()=>new Date().toISOString().slice(0,10);
const H=s=>{let h=2166136261;for(const c of String(s)){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0};
const RNG=a=>()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const live=()=>S.live!==false&&navigator.onLine!==false;
const CYL={elem:'Primaire',moyen:'Collège',lycee:'Lycée'};
const NQ=5;

/* ---------- 1. Défi du jour : les mêmes 5 questions pour toute la classe ---------- */
const _sq=window.startQuiz;
window.startQuiz=function(cy,subj,n){
 if(subj!=='__defi'||!S.student)return _sq.apply(this,arguments);
 const st=S.student;const R=RNG(H(DAY()+'|'+st.niveau+'|'+(st.fil||'')+'|'+(st.serie||'')));
 const pool=subjectsFor(cy,st.fil).flatMap((s,si)=>(bankFor(cy,s)||[]).map((q,i)=>[q[0],q[1],q[2],q[3],s,[si,i]]));
 const uniq=[...new Map(pool.map(q=>[q[0],q])).values()].sort((a,b)=>a[0]<b[0]?-1:a[0]>b[0]?1:0);
 for(let i=uniq.length-1;i>0;i--){const j=Math.floor(R()*(i+1));[uniq[i],uniq[j]]=[uniq[j],uniq[i]]}
 const pick=uniq.slice(0,NQ);
 _sq.call(this,cy,subj,NQ);
 if(S.view&&S.view.name==='quiz'&&pick.length){const o=Math.random;Math.random=R;try{S.view.qs=pick.map(mkQ)}finally{Math.random=o}S.view.i=0;S.view.score=0;S.view.picked=null;render()}
};

/* envoi du score (le premier essai du jour compte) */
function defiSend(){const st=S.student;const p=st&&st._defiQ;if(!p||!live())return;
 api('sj_defi_envoyer',p).then(()=>{delete st._defiQ;DS=null;save();if(document.querySelector('.dj-card'))render()}).catch(()=>{})}
const _lq=window.logQuiz;
window.logQuiz=function(label,score,total){
 const r=_lq.apply(this,arguments);
 try{const st=S.student;
  if(label==='Défi du jour'&&st&&st.defiJour!==DAY()){st.defiJour=DAY();st.defiScore=score+'/'+total;
   st._defiQ={p_appareil:devId(),p_prenom:st.prenom||null,p_niveau:st.niveau,p_score:score,p_total:total};save();defiSend()}
  if(S.user&&S.user.guest)setTimeout(guestAsk,1800);
 }catch(e){}
 return r};
addEventListener('online',defiSend);setTimeout(defiSend,3000);

/* classement de la semaine */
let DS=null,_dsL=false;
function dsLoad(){const cy=stCycle();if(_dsL||!live())return;_dsL=true;
 api('sj_defi_semaine',{p_appareil:devId(),p_cycle:cy}).then(d=>{DS={cy,d,t:Date.now()};_dsL=false;if(document.querySelector('.dj-card'))render()}).catch(()=>{setTimeout(()=>{_dsL=false},60000)})}
function djCard(){const st=S.student;if(!st||S.live===false)return '';const cy=stCycle();
 if(!DS||DS.cy!==cy||Date.now()-DS.t>120000)dsLoad();
 const d=DS&&DS.cy===cy?DS.d:null;const fait=st.defiJour===DAY();
 const rows=d&&d.top&&d.top.length?`<div class="list" style="margin-top:8px">${d.top.map(x=>`<div class="item${x.moi?' ec-me':''}"><div class="av" style="${x.rg<=3?'background:var(--mango);color:#fff':''}">${['🥇','🥈','🥉'][x.rg-1]||x.rg}</div><div class="grow"><div class="t">${esc(x.p)}${x.moi?' (toi)':''}</div><div class="muted">${esc(x.nv||'')} · ${x.j} défi${x.j>1?'s':''}</div></div><b>${x.pts} pts</b></div>`).join('')}</div>`
  :`<p class="muted" style="margin-top:8px">${d?'Personne n\'a encore fait le défi cette semaine. Sois le premier !':'Chargement…'}</p>`;
 const moi=d&&d.moi?`<p style="margin-top:8px"><b>Toi : ${d.moi.rg}${d.moi.rg>1?'e':'er'}</b> sur ${d.n} · ${d.moi.pts} pts</p>`:'';
 return `<div class="sec-title">Défi du jour <small>${CYL[cy]} · cette semaine</small></div><div class="card dj-card"><div class="row"><div style="font-size:1.8rem">🏆</div><div class="grow"><b>Classement de la semaine</b><div class="muted" style="font-size:.85rem">Chaque jour, les mêmes ${NQ} questions pour toute ta classe. Ton premier essai compte. Remis à zéro chaque lundi.</div></div></div>${rows}${moi}<div class="spacer"></div><button class="btn block${fait?' ghost':' mango'}" onclick="startQuiz(stCycle(),'__defi',${NQ})">${fait?'✅ Défi fait aujourd\'hui ('+esc(st.defiScore||'')+') · rejouer':'🎯 Faire le défi du jour'}</button></div>`}

/* ---------- 2. Jouer sans compte ---------- */
window.guestPick=function(){sheet(`<h3>🎯 Essaie tout de suite</h3><p class="muted">Choisis ta classe : tu fais le défi du jour (${NQ} questions), sans inscription.</p>${['elem','moyen','lycee'].map(cy=>`<div class="sgn-cy sgn-${cy}" style="margin-top:10px"><div class="sgn-cyh">${{elem:'🎒',moyen:'📘',lycee:'🎓'}[cy]} ${CYCLE_NAME[cy]}</div><div class="sgn-lv">${LEVELS.filter(l=>l.cycle===cy).map(l=>`<button onclick="guestGo('${l.id}')">${l.id}</button>`).join('')}</div></div>`).join('')}`)};
window.guestGo=function(lv){closeSheet();S.role='student';S.live=true;S.keys=[];S.kinfo=[];S._sync={};S.espace=null;S.data=emptyData(BLANK_SCHOOL());
 S.student=NEW_STUDENT();S.student.niveau=lv;S.student.fil='classique';S.user={prenom:'',sub:'',guest:true};
 S._form={};S.tab='home';S.view=null;S.stack=[];buildUser();S.user.guest=true;save();render();setTimeout(logVisit,800);
 setTimeout(()=>startQuiz(stCycle(),'__defi',NQ),200)};
function guestAsk(){if(!S.user||!S.user.guest)return;if(document.getElementById('scrim')||(S.view&&S.view.name==='quiz'&&S.view.i<S.view.qs.length))return setTimeout(guestAsk,2500);
 sheet(`<div style="text-align:center"><div style="font-size:2.6rem">🎉</div><h3>Bravo ! Garde tes points</h3><p class="muted">Écris ton prénom pour garder tes points et ta série, et entrer dans le classement de la semaine.</p></div><label class="f" for="gpn">Ton prénom</label><input class="input" id="gpn" placeholder="Ex. Abdou" autocomplete="given-name" maxlength="30"><div class="spacer"></div><button class="btn block mango" onclick="guestName($('#gpn').value)">C'est parti !</button><div class="spacer"></div><button class="btn ghost block" onclick="closeSheet()">Plus tard</button>`)}
window.guestName=function(v){const p=String(v||'').trim().replace(/\s+/g,' ').slice(0,30);if(p.length<2)return toast('Écris ton prénom','x');
 S.student.prenom=p;S.user.prenom=p;delete S.user.guest;save();closeSheet();render();toast('Bienvenue '+p+' 👋');
 if(live())api('sj_defi_nommer',{p_appareil:devId(),p_prenom:p}).then(()=>{DS=null;render()}).catch(()=>{})};
function guestCard(){if(!S.user||!S.user.guest)return '';return `<div class="card row" style="background:var(--baobab-soft);border-color:#BFDCCD"><div style="font-size:1.7rem">👤</div><div class="grow"><b>Tu joues en invité</b><div class="muted" style="font-size:.88rem">Écris ton prénom pour garder tes points et entrer au classement.</div></div><button class="btn small" onclick="guestAskNow()">OK</button></div>`}
window.guestAskNow=function(){guestAsk()};
const _vw=window.viewWelcome;
window.viewWelcome=function(){return _vw.apply(this,arguments).replace('<div class="roles">',`<button class="btn block mango" style="margin:4px 0 14px;font-size:1.05rem" onclick="guestPick()">🎯 Essayer un quiz · sans inscription</button><div class="roles">`)};

/* ---------- 3. Programme de révision (CM2, 3e, Terminale) ---------- */
function wkId(){const d=new Date();const day=(d.getUTCDay()+6)%7;d.setUTCDate(d.getUTCDate()-day);return d.toISOString().slice(0,10)}
function planData(){const st=S.student;if(!st)return null;const lvl=levelOf(st.niveau);if(!lvl.exam||!EXAM_DATES[lvl.exam])return null;
 const cy=stCycle();const days=Math.ceil((new Date(EXAM_DATES[lvl.exam][0])-Date.now())/864e5);
 const per=subjectsFor(cy,st.fil).map(s=>(CHAPTERS[chKey(cy,s)]||[]).map((c,i)=>({s,i,k:chKey(cy,s)+'|'+i})).filter(x=>LESSONS[x.k]));
 const all=[];for(let r=0;r<400;r++){let any=false;per.forEach(a=>{if(a[r]){all.push(a[r]);any=true}});if(!any)break}
 const rest=all.filter(x=>!st.done[x.k]);const wl=Math.max(1,Math.floor((days-21)/7));
 const wk=wkId();
 if(!st.plan||st.plan.wk!==wk||st.plan.nv!==st.niveau){const n=Math.min(15,Math.max(3,Math.ceil(rest.length/wl)));st.plan={wk,nv:st.niveau,items:rest.slice(0,n).map(x=>[x.s,x.i])};try{save()}catch(e){}}
 const items=st.plan.items.map(([s,i])=>({s,i,k:chKey(cy,s)+'|'+i})).filter(x=>LESSONS[x.k]);
 return {lvl,cy,days,all,rest,items,final:days<=21}}
function planCard(full){const P=planData();if(!P)return '';const st=S.student;const ex=EXAMS[P.lvl.exam]||{name:P.lvl.exam};
 if(P.final)return `<div class="card" style="border-color:var(--mango)"><b>📅 Dernière ligne droite avant le ${esc(ex.name)} !</b><p class="muted" style="margin-top:4px">Entraîne-toi maintenant sur les sujets d'examen corrigés, en temps réel.</p></div>`;
 const ok=P.items.filter(x=>st.done[x.k]).length,n=P.items.length;const pct=n?Math.round(ok/n*100):100;
 const lu=P.all.length-P.rest.length;
 const list=(full?P.items:P.items.filter(x=>!st.done[x.k]).slice(0,3)).map(x=>`<button class="item" onclick="openV('lesson',{cy:'${P.cy}',s:'${esc(x.s)}',i:${x.i}})">${mono(x.s,36)}<div class="grow"><div class="t">${chTitle(CHAPTERS[chKey(P.cy,x.s)][x.i])}</div><div class="muted">${subjLabel(x.s)}</div></div>${st.done[x.k]?'<span class="badge">✅ Lu</span>':I('chev',18)}</button>`).join('');
 return `<div class="sec-title">Mon programme de révision <small>${esc(ex.name)} dans ${P.days} jours</small></div><div class="card"><div class="row"><div class="grow"><b>Cette semaine : ${n} leçon${n>1?'s':''}</b><div class="muted" style="font-size:.85rem">${ok===n&&n?'Programme de la semaine terminé, bravo ! 🎉':ok+' sur '+n+' faites'} · ${lu}/${P.all.length} leçons du programme lues</div></div><b style="font-size:1.4rem;color:var(--baobab)">${pct}%</b></div><div class="bar" style="margin-top:8px"><i style="width:${pct}%"></i></div>${list?`<div class="list" style="margin-top:10px">${list}</div>`:''}${full?'':`<div class="spacer"></div><button class="btn small ghost" onclick="S.tab='exams';render()">Voir tout le programme</button>`}<p class="muted" style="font-size:.8rem;margin-top:8px">Le programme se recalcule chaque lundi selon ce qu'il te reste à lire. Les 3 dernières semaines : sujets d'examen.</p></div>`}

/* ---------- 4. Rang national de l'école + partage ---------- */
let ER=null,_erL=false;
function erLoad(){if(_erL||!live())return;_erL=true;api('sj_ecole_rang',{p_appareil:devId()}).then(d=>{ER={d,t:Date.now()};_erL=false;if(document.querySelector('.ec-home'))render()}).catch(()=>{setTimeout(()=>{_erL=false},60000)})}
const _ec=window.ecoleCard;
window.ecoleCard=function(){let h=_ec.apply(this,arguments);const st=S.student;if(!st||!st.ecole)return h;
 if(!ER||Date.now()-ER.t>300000)erLoad();const d=ER&&ER.d;
 if(d&&d.nat)h=h.replace(/(<\/b> école de [^<]*? cette semaine)/,`$1 · <b>${d.nat}${d.nat>1?'e':'re'}</b> au Sénégal`);
 return h};
window.ecShare=function(){const st=S.student;const d=ER&&ER.d;
 const t=d&&d.nat?`🏫 Notre école ${st.ecole} est ${d.reg}${d.reg>1?'e':'re'} de ${st.region} et ${d.nat}${d.nat>1?'e':'re'} au Sénégal sur Sunu Jàng ! Chaque quiz rapporte des points à l'école. Aide-nous à monter 💪 https://sunujang.org`
  :`🏫 Fais gagner notre école ${st.ecole||''} sur Sunu Jàng ! Chaque quiz rapporte des points. https://sunujang.org`;
 open('https://wa.me/?text='+encodeURIComponent(t),'_blank')};
const _ve=VIEWS.ecoles;
VIEWS.ecoles=function(v){const h=_ve.apply(this,arguments);const st=S.student;if(!st||!st.ecole)return h;if(!ER)erLoad();
 return h+`<div class="spacer"></div><button class="btn ghost block" onclick="ecShare()">📤 Partager le rang de mon école sur WhatsApp</button>`};

const _tb=window.topbar;
window.topbar=function(){const h=_tb.apply(this,arguments);return S.user&&S.user.guest?h.replace(t('hello')+', </div>',t('hello')+' 👋</div>').replace('<div class="sub"></div>','<div class="sub">Invité · '+esc(S.student.niveau)+'</div>'):h};

/* ---------- campagne terminée : la carte disparaît de l'accueil ---------- */
const _cc=window.campCard;
window.campCard=function(){try{return campOn()?_cc.apply(this,arguments):''}catch(e){return ''}};

/* ---------- injection dans l'accueil et l'onglet Examens ---------- */
function hm(f){return function(){let h=f.apply(this,arguments);try{
 h=h.replace(/Défi du jour · 3 questions/,S.student&&S.student.defiJour===DAY()?'Défi du jour fait ✅ · rejouer':'Défi du jour · '+NQ+' questions');
 const i=h.indexOf('</section>');if(i>=0)h=h.slice(0,i+10)+guestCard()+planCard(false)+djCard()+h.slice(i+10)}catch(e){}return h}}
function ex(f){return function(){let h=f.apply(this,arguments);try{const lvl=levelOf(S.student.niveau);if(lvl.exam){const c=examCount(lvl.exam);const i=h.indexOf(c);if(i>=0)h=h.slice(0,i+c.length)+planCard(true)+h.slice(i+c.length)}}catch(e){}return h}}
try{ROLES.student.tabs.forEach(t=>{if(t.id==='home')t.fn=hm(t.fn);if(t.id==='exams')t.fn=ex(t.fn)})}catch(e){}

/* ---------- 5. Lien direct pour les professeurs : sunujang.org/prof ---------- */
try{const q=new URLSearchParams(location.search);const p=q.get('p')||location.pathname;
 if(/^\/prof/.test(p)&&!S.user){S.role='teacher';S.loginMode='new';save()}}catch(e){}
try{render()}catch(e){}
})();
