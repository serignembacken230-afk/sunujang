/* Sunu Jàng — nouveautés : Duel entre amis (mis en avant), Examen blanc chronométré, Cartes mémoire. */
(function(){
if(typeof S==='undefined'||typeof VIEWS==='undefined')return;
const css=`
.nv-row{display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;margin:14px 0 4px}
.nv-row button{border:0;border-radius:18px;padding:14px 8px 12px;font:inherit;color:#fff;text-align:center;cursor:pointer;box-shadow:0 6px 18px rgba(0,0,0,.08)}
.nv-row b{display:block;font-size:.9rem;margin-top:6px;line-height:1.15}.nv-row small{display:block;font-size:.72rem;opacity:.9;margin-top:3px;line-height:1.2}
.nv-row .e{font-size:1.7rem;line-height:1}
.eb-top{display:flex;align-items:center;gap:10px}.eb-time{font-weight:800;font-variant-numeric:tabular-nums;background:#0E5A47;color:#fff;border-radius:99px;padding:6px 12px}
.eb-time.low{background:#D93025}
.eb-dots{display:flex;flex-wrap:wrap;gap:5px;margin:12px 0}.eb-dots button{width:28px;height:28px;border-radius:9px;border:1px solid var(--line);background:#fff;font:inherit;font-size:.75rem;font-weight:700;color:var(--muted)}
.eb-dots button.done{background:#E3F2EB;color:#0E5A47;border-color:#BFE0D0}.eb-dots button.cur{outline:2px solid #0E5A47}
.eb-opt{display:flex;gap:10px;align-items:center;width:100%;text-align:left;border:1.5px solid var(--line);background:#fff;border-radius:14px;padding:12px;margin:8px 0;font:inherit;color:inherit}
.eb-opt.sel{border-color:#0E5A47;background:#EEF7F2}.eb-opt .k{width:28px;height:28px;border-radius:9px;background:#F2F0EA;display:flex;align-items:center;justify-content:center;font-weight:800;flex:none}
.eb-opt.sel .k{background:#0E5A47;color:#fff}
.eb-note{font-size:3.2rem;font-weight:800;line-height:1;color:#0E5A47}.eb-sub{display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px solid var(--line)}
.eb-err{border-left:4px solid #D93025;background:#fff;border-radius:12px;padding:10px 12px;margin:8px 0}.eb-err .ok{color:#0E7A4F;font-weight:700}
.fc-card{perspective:1000px;margin:16px 0;cursor:pointer}.fc-in{position:relative;min-height:260px;transition:transform .45s;transform-style:preserve-3d}
.fc-card.flip .fc-in{transform:rotateY(180deg)}
.fc-f,.fc-b{position:absolute;inset:0;backface-visibility:hidden;-webkit-backface-visibility:hidden;border-radius:22px;padding:22px 18px;display:flex;flex-direction:column;justify-content:center;text-align:center;box-shadow:0 10px 28px rgba(0,0,0,.10)}
.fc-f{background:#fff;border:1px solid var(--line)}.fc-b{background:linear-gradient(150deg,#0E5A47,#13795d);color:#fff;transform:rotateY(180deg)}
.fc-f .q{font-size:1.15rem;font-weight:700;line-height:1.35}.fc-b .a{font-size:1.2rem;font-weight:800;margin-bottom:10px}.fc-b .x{font-size:.92rem;opacity:.95;line-height:1.45}
.fc-hint{font-size:.8rem;color:var(--muted);margin-top:12px}.fc-b .fc-hint{color:#fff;opacity:.7}
.fc-btns{display:grid;grid-template-columns:1fr 1fr;gap:10px}`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

const cyc=()=>stCycle();
const subs=()=>subjectsFor(cyc(),S.student.fil).filter(s=>(bankFor(cyc(),s)||[]).length);
const sh=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const lbl=s=>{try{return subjLabel(s)}catch(e){return s}};

/* ---------- 1. Duel entre amis : 5 questions mélangées, puis lien WhatsApp ---------- */
window.nvDuel=function(){startQuiz(cyc(),'__mix',5);if(S.view&&S.view.name==='quiz'){S.view.label='Duel entre amis';render()}
 toast('Réponds aux 5 questions, puis envoie le duel à un ami ⚔️')};

/* ---------- 2. Examen blanc chronométré ---------- */
const EXN=20,MIN=25;
function examName(){try{const e=levelOf(S.student.niveau).exam;return e?('Examen blanc '+e):'Devoir blanc'}catch(e){return 'Devoir blanc'}}
window.nvBlanc=function(){const ss=subs();if(!ss.length)return toast('Pas encore de questions pour ta classe','x');
 sheet(`<div style="text-align:center"><div style="font-size:3rem">⏱️</div><h3>${examName()}</h3><p class="muted">${EXN} questions de toutes les matières · ${MIN} minutes.<br>Comme à l'examen : pas de correction pendant l'épreuve. Ta note sur 20 et la correction arrivent à la fin.</p><div class="spacer"></div><button class="btn block" onclick="closeSheet();nvBlancGo()">Commencer l'épreuve</button><div class="spacer"></div><button class="btn ghost block" onclick="closeSheet()">Plus tard</button></div>`)};
window.nvBlancGo=function(){const cy=cyc(),ss=subs();const per=Math.ceil(EXN/ss.length);let qs=[];
 ss.forEach(s=>{const u=[...new Map((bankFor(cy,s)||[]).map(q=>[q[0],[q[0],q[1],q[2],q[3],s]])).values()];qs=qs.concat(sh(u).slice(0,per))});
 qs=sh(qs).slice(0,EXN).map(mkQ);
 pushView();S.view={name:'blanc',fn:VIEWS.blanc,hideNav:true,qs,i:0,rep:{},fin:Date.now()+MIN*60000,done:false};render();scrollTo(0,0);tick()};
let T=null;function tick(){clearInterval(T);T=setInterval(()=>{const v=S.view;if(!v||v.name!=='blanc'||v.done){clearInterval(T);return}
 const left=v.fin-Date.now();const el=document.getElementById('ebT');if(left<=0){clearInterval(T);toast('Temps écoulé ! ⏰');nvBlancEnd();return}
 if(el){const m=Math.floor(left/60000),s=Math.floor(left/1000)%60;el.textContent=m+':'+String(s).padStart(2,'0');el.classList.toggle('low',left<120000)}},1000)}
window.nvPick=i=>{const v=S.view;v.rep[v.i]=i;render()};
window.nvGo=i=>{const v=S.view;v.i=Math.max(0,Math.min(v.qs.length-1,i));render();scrollTo(0,0)};
window.nvBlancQuit=()=>{if(confirm('Quitter l\'épreuve ? Tes réponses seront perdues.')){clearInterval(T);back()}};
window.nvBlancRendre=()=>{const v=S.view;const n=v.qs.length-Object.keys(v.rep).length;if(n&&!confirm(n+' question(s) sans réponse. Rendre ta copie quand même ?'))return;nvBlancEnd()};
window.nvBlancEnd=function(){const v=S.view;if(!v||v.name!=='blanc'||v.done)return;v.done=true;clearInterval(T);
 v.score=v.qs.reduce((a,q,i)=>a+(v.rep[i]===q.a?1:0),0);v.duree=Math.round((Date.now()-(v.fin-MIN*60000))/60000);
 try{logQuiz(examName(),v.score,v.qs.length);S.student.points+=v.score*10;actDone();S.data.resultats.push({matiere:examName(),score:v.score,total:v.qs.length,pct:Math.round(v.score/v.qs.length*100),date:new Date().toLocaleDateString('fr-FR')});save()}catch(e){}
 render();scrollTo(0,0)};
VIEWS.blanc=v=>{
 if(v.done){const note=Math.round(v.score/v.qs.length*200)/10;const per={};v.qs.forEach((q,i)=>{const p=per[q.s]=per[q.s]||[0,0];p[1]++;if(v.rep[i]===q.a)p[0]++});
  const errs=v.qs.map((q,i)=>[q,i]).filter(([q,i])=>v.rep[i]!==q.a);
  return `<header class="top"><div class="who"><div class="hello">Résultat</div><div class="sub">${esc(examName())}</div></div><button class="iconbtn" aria-label="Fermer" onclick="back()">${I('x')}</button></header><main style="padding-bottom:30px">
  <div class="card" style="text-align:center;padding:24px 16px"><div class="eb-note">${String(note).replace('.',',')}<span style="font-size:1.4rem;color:var(--muted)">/20</span></div><p style="font-weight:700;font-size:1.1rem;margin:10px 0 2px">${note>=16?'Excellent ! Tu es prêt(e) 🎉':note>=12?'Bien, encore un petit effort 💪':note>=10?'C\'est juste, continue à réviser':'Courage, revois les leçons ci-dessous'}</p><p class="muted">${v.score} bonne(s) réponse(s) sur ${v.qs.length} · ${v.duree} min · +${v.score*10} points</p></div>
  <div class="card"><b>Par matière</b>${Object.entries(per).map(([s,[a,b]])=>`<div class="eb-sub"><span>${esc(lbl(s))}</span><b style="color:${a/b>=.5?'#0E7A4F':'#D93025'}">${a}/${b}</b></div>`).join('')}</div>
  ${errs.length?`<div class="sec-title">Correction de tes erreurs (${errs.length})</div>${errs.map(([q,i])=>`<div class="eb-err"><small class="muted">${esc(lbl(q.s))}</small><div style="font-weight:700;margin:3px 0" dir="auto">${esc(q.q)}</div>${v.rep[i]!=null?`<div style="color:#D93025">✗ Ta réponse : ${esc(q.c[v.rep[i]])}</div>`:'<div class="muted">Pas de réponse</div>'}<div class="ok">✓ ${esc(q.c[q.a])}</div><div class="muted" style="font-size:.88rem;margin-top:3px" dir="auto">${esc(q.e||'')}</div></div>`).join('')}`:'<div class="card empty">Aucune erreur, bravo ! 🏆</div>'}
  <div class="spacer"></div><button class="btn block" onclick="back();setTimeout(nvBlanc,350)">Refaire une épreuve</button></main>`}
 const q=v.qs[v.i],p=v.rep[v.i],left=Math.max(0,v.fin-Date.now()),m=Math.floor(left/60000),s=Math.floor(left/1000)%60;
 return `<header class="top"><button class="iconbtn" aria-label="Quitter" onclick="nvBlancQuit()">${I('x')}</button><div class="grow"><b>${esc(examName())}</b><div class="muted" style="font-size:.8rem">${Object.keys(v.rep).length}/${v.qs.length} répondues</div></div><span class="eb-time${left<120000?' low':''}" id="ebT">${m}:${String(s).padStart(2,'0')}</span></header>
 <main style="padding-bottom:30px"><div class="eb-dots">${v.qs.map((_,i)=>`<button class="${v.rep[i]!=null?'done':''} ${i===v.i?'cur':''}" onclick="nvGo(${i})">${i+1}</button>`).join('')}</div>
 <div class="row">${mono(q.s,30)}<span class="muted">${esc(lbl(q.s))} · Question ${v.i+1}</span></div>
 <h2 class="q" dir="auto">${esc(q.q)}</h2>
 ${q.c.map((c,i)=>`<button class="eb-opt ${p===i?'sel':''}" onclick="nvPick(${i})"><span class="k">${'ABCD'[i]}</span><span dir="auto" style="flex:1">${esc(c)}</span></button>`).join('')}
 <div class="spacer"></div><div class="fc-btns"><button class="btn ghost" ${v.i?'':'disabled'} onclick="nvGo(${v.i-1})">← Précédente</button>${v.i+1<v.qs.length?`<button class="btn" onclick="nvGo(${v.i+1})">Suivante →</button>`:`<button class="btn" onclick="nvBlancRendre()">Rendre ma copie</button>`}</div>
 ${v.i+1<v.qs.length?`<div class="spacer"></div><button class="btn ghost block" onclick="nvBlancRendre()">Rendre ma copie</button>`:''}</main>`};

/* ---------- 3. Cartes mémoire ---------- */
window.nvCartes=function(){const ss=subs();if(!ss.length)return toast('Pas encore de cartes pour ta classe','x');
 sheet(`<h3>🃏 Cartes mémoire</h3><p class="muted">Lis la question, essaie de répondre dans ta tête, puis retourne la carte. Choisis une matière :</p><div class="grid2">${ss.map(s=>`<button class="tile" onclick="closeSheet();nvCartesGo('${esc(s)}')">${mono(s,34)}<div class="t">${esc(lbl(s))}</div></button>`).join('')}</div><div class="spacer"></div><button class="btn ghost block" onclick="closeSheet()">Fermer</button>`)};
window.nvCartesGo=function(s){const cy=cyc();const u=[...new Map((bankFor(cy,s)||[]).map(q=>[q[0],q])).values()];
 const deck=sh(u).slice(0,15).map(q=>({q:q[0],a:q[1][q[2]],e:q[3]||''}));
 pushView();S.view={name:'cartes',fn:VIEWS.cartes,hideNav:true,s,deck,i:0,flip:false,ok:0,rev:0,tot:deck.length};render();scrollTo(0,0)};
window.nvFlip=()=>{S.view.flip=!S.view.flip;const c=document.querySelector('.fc-card');if(c)c.classList.toggle('flip',S.view.flip)};
window.nvCarte=know=>{const v=S.view;const c=v.deck[v.i];if(know)v.ok++;else{v.rev++;v.deck.push(c)}v.i++;v.flip=false;
 if(v.i>=v.deck.length){try{S.student.points+=v.ok*2;actDone();save()}catch(e){}}render()};
VIEWS.cartes=v=>{const head=`<header class="top"><button class="iconbtn" aria-label="Fermer" onclick="back()">${I('x')}</button><div class="grow"><b>Cartes mémoire</b><div class="muted" style="font-size:.8rem">${esc(lbl(v.s))}</div></div>${v.i<v.deck.length?`<span class="badge">${Math.min(v.i+1,v.deck.length)}/${v.deck.length}</span>`:''}</header>`;
 if(v.i>=v.deck.length)return head+`<main><div class="card" style="text-align:center;padding:26px 16px"><div style="font-size:3rem">🎉</div><h3>Paquet terminé !</h3><p class="muted">${v.tot} cartes révisées · ${v.rev?v.rev+' revue(s) une 2e fois':'tout su du premier coup'} · +${v.ok*2} points</p></div><button class="btn block" onclick="back();setTimeout(()=>nvCartesGo('${esc(v.s)}'),350)">Un autre paquet</button><div class="spacer"></div><button class="btn ghost block" onclick="back();setTimeout(nvCartes,350)">Changer de matière</button></main>`;
 const c=v.deck[v.i];
 return head+`<main style="padding-bottom:30px"><div class="qprog"><i style="width:${v.i/v.deck.length*100}%"></i></div>
 <div class="fc-card ${v.flip?'flip':''}" onclick="nvFlip()"><div class="fc-in"><div class="fc-f"><div class="q" dir="auto">${esc(c.q)}</div><div class="fc-hint">Touche pour voir la réponse</div></div>
 <div class="fc-b"><div class="a" dir="auto">${esc(c.a)}</div><div class="x" dir="auto">${esc(c.e)}</div><div class="fc-hint">Touche pour revoir la question</div></div></div></div>
 <div class="fc-btns"><button class="btn ghost" onclick="nvCarte(false)">🔁 À revoir</button><button class="btn" onclick="nvCarte(true)">✅ Je savais</button></div></main>`};

/* ---------- Accès : onglet Quiz + accueil ---------- */
function row(){return `<div class="nv-row">
 <button style="background:linear-gradient(150deg,#B8322A,#E35D3A)" onclick="nvDuel()"><div class="e">⚔️</div><b>Duel entre amis</b><small>Défie un camarade</small></button>
 <button style="background:linear-gradient(150deg,#0E5A47,#13795d)" onclick="nvBlanc()"><div class="e">⏱️</div><b>${esc(examName())}</b><small>${MIN} min · note /20</small></button>
 <button style="background:linear-gradient(150deg,#B26B00,#F4A62A)" onclick="nvCartes()"><div class="e">🃏</div><b>Cartes mémoire</b><small>Révise vite</small></button></div>`}
function inj(f){return function(){let h=f.apply(this,arguments);try{if(S.student&&S.student.niveau){const i=h.indexOf('</section>');if(i>=0)h=h.slice(0,i+10)+row()+h.slice(i+10)}}catch(e){}return h}}
function seen(){try{return localStorage.getItem('sj_nv1')==='1'}catch(e){return false}}
window.nvVoir=function(){try{localStorage.setItem('sj_nv1','1')}catch(e){}S.tab='quiz';S.view=null;render();scrollTo(0,0)};
function teaser(){return seen()?'':`<button class="card row" style="width:100%;text-align:left;border:1.5px solid #F4A62A;background:#FFF8EA" onclick="nvVoir()"><div style="font-size:1.6rem">🆕</div><div class="grow"><b>Nouveau : Duel, Examen blanc et Cartes mémoire</b><div class="muted" style="font-size:.88rem">Défie tes amis, entraîne-toi en conditions d'examen, révise en 5 minutes.</div></div>${I('chev',18)}</button>`}
function injH(f){return function(){let h=f.apply(this,arguments);try{if(S.student&&S.student.niveau){const i=h.indexOf('</section>');if(i>=0)h=h.slice(0,i+10)+teaser()+h.slice(i+10)}}catch(e){}return h}}
const _nb=['nvDuel','nvBlanc','nvCartes'];_nb.forEach(n=>{const o=window[n];window[n]=function(){try{localStorage.setItem('sj_nv1','1')}catch(e){}return o.apply(this,arguments)}});
try{ROLES.student.tabs.forEach(t=>{if(t.id==='quiz')t.fn=inj(t.fn);if(t.id==='home')t.fn=injH(t.fn)})}catch(e){}
try{render()}catch(e){}
})();
