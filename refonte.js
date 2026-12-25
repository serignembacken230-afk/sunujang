/* Sunu Jàng — refonte : accueil élève (modèle A), page d'entrée, inscription élève, onglet Moi. Sans wolof dans l'interface. */
(function(){
if(typeof S==='undefined')return;
if(S.lang==='wo'){S.lang='fr';try{save()}catch(e){}}

const SV=(p,c='currentColor',w=22)=>`<svg width="${w}" height="${w}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const IC={
 book:'<path d="M2 4h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H2z"/><path d="M22 4h-7a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h8z"/>',
 quiz:'<circle cx="12" cy="12" r="9"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>',
 duel:'<path d="M14.5 17.5 3 6V3h3l11.5 11.5"/><path d="m13 19 6-6"/><path d="m16 16 4 4"/><path d="M9.5 6.5 21 18v3h-3L6.5 9.5"/>',
 clock:'<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2"/><path d="M9 2h6"/>',
 cards:'<rect x="3" y="6" width="14" height="14" rx="2"/><path d="M7 2h12a2 2 0 0 1 2 2v12"/>',
 file:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M9 15h6"/>',
 flame:'<path d="M12 2c1 3 4 5 4 9a4 4 0 0 1-8 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-5 0-8z"/>',
 chat:'<path d="M21 12a8 8 0 0 1-11.6 7.1L4 21l1.9-5.4A8 8 0 1 1 21 12z"/>',
 door:'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/>',
 cap:'<path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 2 9 2 12 0v-5"/>',
 globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a14 14 0 0 1 0 18a14 14 0 0 1 0-18z"/>',
 school:'<path d="M3 21h18"/><path d="M5 21V10l7-5 7 5v11"/><path d="M10 21v-5h4v5"/>',
 key:'<circle cx="8" cy="15" r="4"/><path d="m10.8 12.2 9.2-9.2"/><path d="m17 6 3 3"/>',
 bell:'<path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/>',
 text:'<path d="M4 7V5h16v2"/><path d="M12 5v14"/><path d="M9 19h6"/>',
 share:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4"/><path d="m15.4 6.5-6.8 4"/>',
 user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
 users:'<circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0"/><path d="M16 4a4 4 0 0 1 0 8"/><path d="M22 21a7 7 0 0 0-4-6.3"/>',
 clip:'<rect x="6" y="4" width="12" height="17" rx="2"/><path d="M9 4V3h6v1"/><path d="M9 10h6M9 14h6"/>',
 phone:'<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M11 18h2"/>',
 trophy:'<path d="M8 21h8M12 17v4"/><path d="M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M17 5h3a3 3 0 0 1-3 4M7 5H4a3 3 0 0 0 3 4"/>',
 chev:'<path d="m9 18 6-6-6-6"/>',
 wa:'<path d="M3 21l1.7-5A9 9 0 1 1 8 19.3z"/><path d="M9 10c0 3 2 5 5 5l1.5-1.5-2-1-1 .8c-1-.5-1.8-1.3-2.3-2.3l.8-1-1-2z"/>',
 tiktok:'<path d="M14 3v11a4 4 0 1 1-4-4"/><path d="M14 3c1 3 3 4 6 4"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
 data:'<path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/>',
 back:'<path d="m15 18-6-6 6-6"/>'
};
const css=`
.ra-hero{margin:4px 0 0;border-radius:26px;background:#0E5A47;color:#fff;padding:18px;display:flex;gap:16px;align-items:center;position:relative;overflow:hidden}
.ra-ring{width:92px;height:92px;border-radius:50%;display:flex;align-items:center;justify-content:center;flex:none;border:0;padding:0;cursor:pointer}
.ra-ring>div{width:72px;height:72px;border-radius:50%;background:#0E5A47;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#fff}
.ra-ring b{font-size:22px;line-height:1}.ra-ring small{font-size:10px;opacity:.85}
.ra-hero h2{font-size:17px;line-height:1.25;margin:0;color:#fff}.ra-st{display:flex;gap:14px;margin-top:10px;font-size:12px}.ra-st b{display:block;font-size:16px}
.ra-defi{margin-top:12px;border-radius:20px;background:#FFF4DC;padding:12px 14px;display:flex;align-items:center;gap:12px;width:100%;border:0;font:inherit;text-align:left;color:#15201B;cursor:pointer}
.ra-defi .i{width:42px;height:42px;border-radius:13px;background:#F4A62A;display:flex;align-items:center;justify-content:center;flex:none}
.ra-defi .go{background:#15201B;color:#fff;border-radius:99px;padding:9px 14px;font-size:13px;font-weight:700}
.ra-h{font-weight:700;font-size:15px;margin:18px 2px 8px}
.ra-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
.ra-grid button{background:#fff;border:1px solid var(--line);border-radius:18px;padding:12px 4px;font:inherit;color:var(--ink);cursor:pointer;text-align:center}
.ra-grid .i{width:46px;height:46px;margin:0 auto 6px;border-radius:15px;display:flex;align-items:center;justify-content:center}
.ra-grid b{font-size:12.5px;font-weight:600;display:block;line-height:1.2}
.contrast .ra-grid button{border-color:#000}
.ra-fol{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}.ra-fol a,.ra-fol button{display:flex;align-items:center;gap:6px;border:1px solid var(--line);background:#fff;border-radius:99px;padding:8px 12px;font:inherit;font-size:.85rem;font-weight:600;color:var(--ink);text-decoration:none;cursor:pointer}
.rx .opt{background:#fff;border:1px solid var(--line);border-radius:18px;padding:14px;margin-bottom:10px}.rx .opt .hd{display:flex;align-items:center;gap:10px;font-weight:700;margin-bottom:10px}.rx .opt .hd .i{width:36px;height:36px;border-radius:11px;display:flex;align-items:center;justify-content:center}.rx .fs{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}.rx .fs button{border:1.5px solid var(--line);background:#fff;border-radius:14px;padding:10px 0;font:inherit;font-weight:800;color:var(--ink);cursor:pointer}.rx .fs button.on{background:#0E5A47;border-color:#0E5A47;color:#fff}.rx .tg2{display:flex;align-items:center;gap:12px;width:100%;border:0;background:none;padding:0;font:inherit;color:var(--ink);text-align:left;cursor:pointer}.rx .tg2 .sw{width:50px;height:30px;border-radius:99px;background:#D5DAD6;position:relative;flex:none;transition:.2s}.rx .tg2 .sw:after{content:'';position:absolute;top:3px;left:3px;width:24px;height:24px;border-radius:50%;background:#fff;transition:.2s}.rx .tg2.on .sw{background:#0E5A47}.rx .tg2.on .sw:after{left:23px}.rx .tg2 small{display:block;color:var(--muted);font-size:.82rem;font-weight:500}
/* entrée */
.rw{min-height:100vh;background:#0E5A47;color:#fff;font-family:var(--display,inherit)}
.rw .in{max-width:460px;margin:0 auto;padding:22px 20px 34px;position:relative}
.rw .br{display:flex;align-items:center;gap:10px;font-weight:800;font-size:1.15rem}.rw .br i{width:42px;height:42px;border-radius:13px;background:#F4A62A;display:flex;align-items:center;justify-content:center;color:#15201B}
.rw h1{font-size:2.05rem;line-height:1.1;margin:26px 0 10px;color:#fff}.rw h1 em{font-style:normal;color:#FFC867}
.rw .ld{opacity:.92;font-size:1rem;line-height:1.5;margin:0}
.rw .pills{display:flex;flex-wrap:wrap;gap:6px;margin:16px 0 22px}.rw .pills span{background:rgba(255,255,255,.12);border-radius:99px;padding:6px 11px;font-size:.82rem;font-weight:600}
.rw .cta{display:flex;align-items:center;gap:14px;width:100%;border:0;border-radius:22px;padding:16px;background:#fff;color:#15201B;font:inherit;text-align:left;cursor:pointer;box-shadow:0 10px 30px rgba(0,0,0,.18)}
.rw .cta .i{width:52px;height:52px;border-radius:16px;background:#E3F2EB;color:#0E5A47;display:flex;align-items:center;justify-content:center;flex:none}
.rw .cta b{font-size:1.1rem;display:block}.rw .cta span{font-size:.86rem;color:#55635C}
.rw .try{display:block;width:100%;margin-top:10px;border:0;border-radius:18px;padding:14px;background:#F4A62A;color:#15201B;font:inherit;font-weight:700;font-size:1rem;cursor:pointer}
.rw .oth{margin:24px 0 8px;font-size:.85rem;opacity:.85;font-weight:600}
.rw .roles3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
.rw .roles3 button{border:1px solid rgba(255,255,255,.25);background:rgba(255,255,255,.08);color:#fff;border-radius:16px;padding:12px 4px;font:inherit;font-size:.82rem;font-weight:600;cursor:pointer}
.rw .roles3 svg{display:block;margin:0 auto 5px}
.rw .low{display:flex;flex-direction:column;gap:8px;margin-top:20px}
.rw .low button{border:0;border-radius:16px;padding:13px;background:rgba(255,255,255,.1);color:#fff;font:inherit;font-weight:600;display:flex;align-items:center;justify-content:center;gap:8px;cursor:pointer}
.rw .ft{text-align:center;margin-top:18px;font-size:.8rem;opacity:.7}.rw .ft a{color:inherit}
/* inscription */
.rs h2{font-size:1.55rem;margin:4px 0 4px}.rs .sub{color:var(--muted);margin:0 0 16px}
.rs .bx{background:#fff;border:1px solid var(--line);border-radius:22px;padding:16px;margin-bottom:12px}
.rs .q{font-weight:700;font-size:1.02rem;margin-bottom:10px;display:flex;align-items:center;gap:8px}.rs .q .n{width:26px;height:26px;border-radius:50%;background:#0E5A47;color:#fff;font-size:.8rem;display:flex;align-items:center;justify-content:center}
.rs .q .n.ok{background:#2BB673}
.rs .big{width:100%;box-sizing:border-box;font:inherit;font-size:1.15rem;padding:14px;border-radius:14px;border:1.5px solid var(--line);background:#F7F8F6}
.rs .big:focus{outline:0;border-color:#0E5A47;background:#fff}
.rs .seg3{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;background:#F1F3F0;border-radius:14px;padding:4px;margin-bottom:10px}
.rs .seg3 button{border:0;background:transparent;border-radius:11px;padding:10px 4px;font:inherit;font-weight:600;font-size:.9rem;color:var(--muted);cursor:pointer}
.rs .seg3 button.on{background:#fff;color:#0E5A47;box-shadow:0 2px 6px rgba(0,0,0,.08)}
.rs .lv{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
.rs .lv button{border:1.5px solid var(--line);background:#fff;border-radius:14px;padding:14px 4px;font:inherit;font-weight:700;font-size:1.05rem;color:var(--ink);cursor:pointer}
.rs .lv button.on{background:#0E5A47;border-color:#0E5A47;color:#fff}
.rs .srl{font-size:.88rem;color:var(--muted);margin:12px 0 6px}
.rs .tg{display:flex;align-items:center;gap:12px;width:100%;border:0;background:none;font:inherit;padding:4px 0;cursor:pointer;color:var(--ink);text-align:left}
.rs .tg .sw{width:46px;height:28px;border-radius:99px;background:#D5DAD6;position:relative;flex:none;transition:.2s}.rs .tg .sw:after{content:"";position:absolute;top:3px;left:3px;width:22px;height:22px;border-radius:50%;background:#fff;transition:.2s}
.rs .tg.on .sw{background:#0E5A47}.rs .tg.on .sw:after{left:21px}
.rs .lnk{border:0;background:none;color:#0E5A47;font:inherit;font-weight:600;text-decoration:underline;padding:6px 0;cursor:pointer}
.rs .go{width:100%;border:0;border-radius:18px;padding:16px;background:#0E5A47;color:#fff;font:inherit;font-weight:800;font-size:1.1rem;cursor:pointer;margin-top:4px}
.rs .go[disabled]{background:#AFC2BA;cursor:default}
/* Moi */
.rm .pf{display:flex;align-items:center;gap:14px;background:#fff;border:1px solid var(--line);border-radius:22px;padding:14px;margin-top:6px}
.rm .av{width:58px;height:58px;border-radius:18px;background:#0E5A47;color:#fff;font-weight:800;font-size:1.3rem;display:flex;align-items:center;justify-content:center;flex:none}
.rm .pf b{font-size:1.2rem;display:block}.rm .pf .m{color:var(--muted);font-size:.88rem}
.rm .pf button{margin-left:auto;border:1.5px solid #0E5A47;background:#fff;color:#0E5A47;border-radius:99px;padding:8px 12px;font:inherit;font-weight:700;font-size:.85rem;cursor:pointer;flex:none}
.rm .act{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px}
.rm .act button{border:0;border-radius:20px;padding:16px 10px;font:inherit;font-weight:700;font-size:1rem;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:6px}
.rm .act .a1{background:#0E5A47;color:#fff}.rm .act .a2{background:#FDECEA;color:#B42318}
.rm .act small{font-weight:500;font-size:.78rem;opacity:.85}
.rm .kp{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:12px}
.rm .kp div{background:#fff;border:1px solid var(--line);border-radius:16px;padding:10px;text-align:center}.rm .kp b{display:block;font-size:1.2rem}.rm .kp span{font-size:.75rem;color:var(--muted)}
.rm .h{font-weight:700;font-size:1rem;margin:20px 2px 8px}
.rm .ls{background:#fff;border:1px solid var(--line);border-radius:20px;overflow:hidden}
.rm .ls button{display:flex;align-items:center;gap:12px;width:100%;border:0;background:none;padding:12px 14px;font:inherit;text-align:left;color:var(--ink);cursor:pointer;border-bottom:1px solid var(--line)}
.rm .ls button:last-child{border-bottom:0}
.rm .ls .i{width:38px;height:38px;border-radius:12px;display:flex;align-items:center;justify-content:center;flex:none}
.rm .ls .t{font-weight:600;font-size:.97rem}.rm .ls .s{font-size:.8rem;color:var(--muted)}
.rm .ft{text-align:center;font-size:.8rem;color:var(--muted);margin:18px 0 6px}.rm .ft a{color:inherit}`;
const st0=document.createElement('style');st0.textContent=css;document.head.appendChild(st0);

/* ---------- Page d'entrée ---------- */
window.viewWelcome=function(){
 return `<div class="app rw"><div class="in">
 <div class="br"><i>${SV(IC.book,'#15201B',24)}</i>Sunu Jàng</div>
 <h1>Réviser devient <em>facile</em>, du CI à la Terminale.</h1>
 <p class="ld">Leçons claires, quiz corrigés, sujets d'examen et défis entre amis, adaptés au programme du Sénégal.</p>
 <div class="pills"><span>✓ Gratuit</span><span>✓ CFEE · BFEM · BAC</span><span>✓ Marche même sans internet</span></div>
 <button class="cta" onclick="pickRole('student')"><div class="i">${SV(IC.user,'#0E5A47',28)}</div><div style="flex:1"><b>Je suis élève</b><span>Crée ton profil en 10 secondes</span></div>${SV(IC.chev,'#0E5A47',22)}</button>
 ${typeof guestPick==='function'?`<button class="try" onclick="guestPick()">🎯 Essayer un quiz sans m'inscrire</button>`:''}
 <div class="oth">Tu es…</div>
 <div class="roles3"><button onclick="pickRole('parent')">${SV(IC.users,'#fff',24)}Parent</button><button onclick="pickRole('teacher')">${SV(IC.clip,'#fff',24)}Enseignant</button><button onclick="pickRole('director')">${SV(IC.school,'#fff',24)}École</button></div>
 <div class="low">${typeof installApp==='function'||typeof installCard==='function'?`<button onclick="${typeof installApp==='function'?'installApp()':"document.getElementById('rwInst').style.display='block';this.style.display='none'"}">${SV(IC.phone,'#fff',20)}Installer l'appli sur mon téléphone</button><div id="rwInst" style="display:none">${typeof installCard==='function'&&typeof installApp!=='function'?installCard(true):''}</div>`:''}
 ${typeof genieOpen==='function'?`<button onclick="genieOpen()">${SV(IC.trophy,'#fff',20)}Génie en herbe pour les écoles</button>`:''}</div>
 <p class="ft"><a href="confidentialite.html" target="_blank" rel="noopener">Confidentialité</a> · <a href="#pdg">Espace PDG</a></p>
 </div></div>`};

/* ---------- Inscription élève ---------- */
const _vl=window.viewLogin;
window.viewLogin=function(){
 if(S.role!=='student')return _vl.apply(this,arguments);
 const st=S.student;const lv=st.niveau;const cy=S._rsCy||(lv?levelOf(lv).cycle:'moyen');
 const name=fv('pn',st.prenom);const ok=lv&&String(name).trim().length>=2;
 const lyc=lv&&levelOf(lv).cycle==='lycee';const ser=({L:'L',G:'G'}[st.serie]||'S');
 return `<header class="top"><button class="iconbtn" aria-label="Retour" onclick="S.role=null;S._form={};save();render()">${I('back')}</button><div class="who"><div class="sub">Sunu Jàng</div><div class="hello">Mon profil</div></div></header>
 <main class="rs">
 ${S.pendingDefi?`<div class="card defi-cta" style="margin-bottom:12px"><div class="row">${I('flame',26)}<div class="grow"><b>${esc(S.pendingDefi.n)} te lance un défi !</b><div style="opacity:.9;font-size:.9rem">Crée ton profil pour le relever.</div></div></div></div>`:''}
 <h2>Bienvenue ! 👋</h2><p class="sub">Deux questions et c'est parti. C'est gratuit.</p>
 <div class="bx"><div class="q"><span class="n ${String(name).trim().length>=2?'ok':''}">1</span><label for="pn">Comment tu t'appelles ?</label></div>
 <input class="big" id="pn" placeholder="Ton prénom" value="${name}" autocomplete="given-name" maxlength="30" oninput="rsChk()"></div>
 <div class="bx"><div class="q"><span class="n ${lv?'ok':''}">2</span>Tu es en quelle classe ?</div>
 <div class="seg3" role="group" aria-label="Cycle">${[['elem','Primaire'],['moyen','Collège'],['lycee','Lycée']].map(([k,l])=>`<button class="${cy===k?'on':''}" onclick="keepForm();S._rsCy='${k}';render()">${l}</button>`).join('')}</div>
 <div class="lv">${LEVELS.filter(l=>l.cycle===cy).map(l=>`<button class="${lv===l.id?'on':''}" onclick="keepForm();S.student.niveau='${l.id}';S._rsCy='${cy}';render()">${l.id}</button>`).join('')}</div>
 ${lyc?`<div class="srl">Ta série</div><div class="seg3">${[['S','Scientifique'],['L','Littéraire'],['G','Gestion']].map(([k,l])=>`<button class="${ser===k?'on':''}" onclick="keepForm();S.student.serie='${k}';render()" aria-label="Série ${k}, ${l}">Série ${k}</button>`).join('')}</div>`:''}
 </div>
 <div class="bx" style="padding:12px 16px"><button class="tg ${st.fil==='fa'?'on':''}" onclick="keepForm();S.student.fil=S.student.fil==='fa'?'classique':'fa';render()"><span class="sw"></span><span><b>École franco-arabe</b><br><span class="muted" style="font-size:.85rem">Ajoute l'arabe, le Coran, le hadith, le fiqh…</span></span></button>
 ${S._rsCode||fv('cc')?`<label class="f" for="cc" style="margin-top:10px">Code de classe (donné par ton prof)</label><input class="input" id="cc" placeholder="Ex. 3EB-7390" value="${fv('cc')}" autocapitalize="characters">`:`<button class="lnk" onclick="keepForm();S._rsCode=1;render()">J'ai un code de classe</button>`}</div>
 <button class="go" id="rsGo" ${ok?'':'disabled'} onclick="keepForm();doLogin()">C'est parti →</button>
 </main>`};
window.rsChk=function(){const b=document.getElementById('rsGo'),v=(document.getElementById('pn')||{}).value||'';if(b)b.disabled=!(S.student.niveau&&v.trim().length>=2)};

/* ---------- Affichage ---------- */
window.sheetSettings=function(){const fs=S.fs||1;
 sheet(`<div class="rx"><h3 style="margin-bottom:2px">Affichage</h3><p class="muted" style="margin-top:0">Rends l'appli plus facile à lire.</p>
 <div class="opt"><div class="hd"><div class="i" style="background:#E3F2EB">${SV(IC.text,'#0E5A47',20)}</div>Taille du texte</div><div class="fs">${[[0.9,'A−',14],[1,'A',17],[1.15,'A+',20],[1.3,'A++',23]].map(([v,l,px])=>`<button class="${Math.abs(fs-v)<.01?'on':''}" style="font-size:${px}px" onclick="S.fs=${v};save();render();sheetSettings()">${l}</button>`).join('')}</div></div>
 <div class="opt"><button class="tg2 ${S.contrast?'on':''}" onclick="S.contrast=!S.contrast;save();render();sheetSettings()"><div class="i" style="width:36px;height:36px;border-radius:11px;background:#FFF1D9;display:flex;align-items:center;justify-content:center;flex:none">${SV(IC.sun,'#B26B00',20)}</div><span style="flex:1"><b>Mode plein soleil</b><small>Couleurs plus fortes, lisible dehors</small></span><span class="sw"></span></button></div>
 <div class="opt"><button class="tg2 ${S.saver?'on':''}" onclick="S.saver=!S.saver;save();sheetSettings()"><div class="i" style="width:36px;height:36px;border-radius:11px;background:#E5EEFB;display:flex;align-items:center;justify-content:center;flex:none">${SV(IC.data,'#2457A6',20)}</div><span style="flex:1"><b>Économie de données</b><small>Moins d'internet, leçons lisibles hors connexion</small></span><span class="sw"></span></button></div>
 <button class="btn block" onclick="closeSheet()">Terminé</button>
 <p class="muted" style="text-align:center;margin-top:14px;font-size:.82rem">Écrire au PDG, chaîne WhatsApp, tutos : onglet <b>Moi</b>.</p></div>`)};
window.rmPdg=function(){sheet(`<div style="text-align:center"><div style="width:64px;height:64px;border-radius:20px;background:#DCF8E6;margin:0 auto 10px;display:flex;align-items:center;justify-content:center">${SV(IC.chat,'#128C4A',30)}</div><h3>Écrire au PDG</h3><p class="muted">Une question, un problème, une idée ? Choisis comment nous écrire.</p>
 <button class="btn block" style="background:#25D366;color:#fff" onclick="closeSheet();${typeof waAsk==='function'?'waAsk()':"open('https://wa.me/393896163650','_blank')"}">${SV(IC.wa,'#fff',20)} Sur WhatsApp</button><div class="spacer"></div>
 <button class="btn ghost block" onclick="closeSheet();openV('msgs')">${SV(IC.chat,'#0E5A47',20)} Dans l'appli</button></div>`)};

/* ---------- Quitter (élève) ---------- */
window.rmQuit=function(){if(S.live)return logout();
 sheet(`<div style="text-align:center"><div style="width:64px;height:64px;border-radius:20px;background:#FDECEA;margin:0 auto 10px;display:flex;align-items:center;justify-content:center">${SV(IC.door,'#B42318',30)}</div><h3>Quitter Sunu Jàng ?</h3><p class="muted">Tes points, ta série et tes leçons lues seront <b>effacés de ce téléphone</b>.</p><div class="spacer"></div><button class="btn block" onclick="closeSheet()">Non, je reste</button><div class="spacer"></div><button class="btn danger block" onclick="doLogout()">Oui, quitter</button></div>`)};
window.rmShare=function(){const t="Je révise avec Sunu Jàng : leçons, quiz et sujets d'examen gratuits 📚 https://sunujang.org";try{if(navigator.share)return navigator.share({text:t})}catch(e){}open('https://wa.me/?text='+encodeURIComponent(t),'_blank')};

/* ---------- Onglet Moi ---------- */
function myMe(){const st=S.student||{};const hist=S.data.resultats||[];const avg=hist.length?Math.round(hist.reduce((a,b)=>a+b.pct,0)/hist.length):null;
 const L2={'Espagnol':'Espagnol','Arabe LV2':'Arabe','Portugais':'Portugais','Italien':'Italien'};
 const row=(ic,bg,fg,t,s,on)=>`<button onclick="${on}"><div class="i" style="background:${bg}">${SV(IC[ic],fg,20)}</div><div style="flex:1"><div class="t">${t}</div><div class="s">${s}</div></div>${SV(IC.chev,'#9AA59F',18)}</button>`;
 const rows=[row('cap','#E3F2EB','#0E5A47','Ma classe',esc(st.niveau||'')+(levelOf(st.niveau||'CM2').cycle==='lycee'?' · série '+({L:'L',G:'G'}[st.serie]||'S'):'')+(st.fil==='fa'?' · franco-arabe':''),'sheetProfil()')];
 if(st.fil!=='fa'&&['4e','3e','2nde','1ère','Tle'].includes(st.niveau)&&typeof lv2Pick==='function')rows.push(row('globe','#E5EEFB','#2457A6','Ma 2e langue',st.lv2?L2[st.lv2]||st.lv2:'Choisir','lv2Pick()'));
 if(S.live!==false&&typeof sheetEcole==='function')rows.push(row('school','#FFF1D9','#9A5B00','Mon école',st.ecole?esc(st.ecole):'Indiquer mon école','sheetEcole()'));
 if(!st.classe&&typeof sheetJoin==='function')rows.push(row('key','#EDE7F8','#5B3FA0','Code de classe','Si ton prof utilise Sunu Jàng','sheetJoin()'));
 if(typeof pushOn==='function')rows.push(row('bell','#FDEBE6','#B8322A','Rappels du soir','Pour ne pas oublier de réviser','pushOn()'));
 if(typeof sheetSettings==='function')rows.push(row('text','#F1F3F1','#3E4A44','Taille du texte et affichage','Agrandir le texte, plein soleil','sheetSettings()'));
 rows.push(row('share','#E6F4F7','#146A7A','Inviter un ami','Partager Sunu Jàng sur WhatsApp','rmShare()'));
 const fol=[row('trophy','#FFF1D9','#B26B00','Génie en herbe','Jeu de culture générale, seul ou en équipes','genieOpen()'),row('wa','#DCF8E6','#128C4A','Chaîne WhatsApp Sunu Jàng','Les nouveautés en premier',"open('"+(typeof SJ_CHAINE!=='undefined'?SJ_CHAINE:'')+"','_blank')"),row('tiktok','#F1F3F1','#15201B','Tutos vidéo','Comment utiliser l\'appli (TikTok)',"open('https://www.tiktok.com/@sunujang.org','_blank')")];
 const badges=[['flame','Série de 3 jours',st.streak>=3],['trophy','100 points',st.points>=100],['quiz','Quiz parfait',hist.some(h=>h.pct===100)],['book','5 leçons lues',Object.keys(st.done||{}).length>=5]];
 return `<div class="rm">
 <div class="pf"><div class="av">${esc(initials(st.prenom||'É'))}</div><div style="min-width:0"><b>${esc(st.prenom||'Élève')}</b><div class="m">${esc(st.niveau||'')}${st.ecole?' · '+esc(st.ecole):''}</div></div>${st.classe?'':`<button onclick="sheetProfil()">Modifier</button>`}</div>
 <div class="act"><button class="a1" onclick="rmPdg()">${SV(IC.wa,'#fff',26)}Écrire au PDG<small>WhatsApp ou message</small></button><button class="a2" onclick="rmQuit()">${SV(IC.door,'#B42318',26)}${S.live?'Se déconnecter':'Quitter'}<small>Changer de compte</small></button></div>
 <div class="kp"><div><b>${st.points||0}</b><span>points</span></div><div><b>${st.streak||0} j</b><span>série</span></div><div><b>${avg==null?'—':avg+' %'}</b><span>réussite</span></div></div>
 <div class="h">Mes réglages</div><div class="ls">${rows.join('')}</div>
 <div class="h">Jouer et nous suivre</div><div class="ls">${fol.join('')}</div>
 <div class="h">Mes badges</div><div class="grid2">${badges.map(([ic,l,ok])=>`<div class="tile" style="${ok?'':'opacity:.5'}"><div class="mono" style="background:${ok?'var(--mango)':'var(--line)'};color:var(--ink)">${SV(IC[ic],'#15201B',20)}</div><div class="t">${l}</div><span class="muted">${ok?'Obtenu ✓':'À débloquer'}</span></div>`).join('')}</div>
 <p class="ft"><a href="confidentialite.html" target="_blank" rel="noopener">Confidentialité</a></p></div>`}

/* ---------- Accueil élève : modèle A ---------- */
function topA(){const st=S.student,cy=stCycle();const pct=Math.min(100,Math.round(st.today/st.goal*100));
 const ex=levelOf(st.niveau).exam;const ed=ex&&typeof EXAM_DATES!=='undefined'&&EXAM_DATES[ex];const dj=ed?Math.max(0,Math.ceil((new Date(ed[0])-Date.now())/864e5)):null;
 const done=st.today>=st.goal;const defiDone=st.defiJour===new Date().toISOString().slice(0,10);
 const tile=(ic,bg,fg,l,on)=>`<button onclick="${on}"><div class="i" style="background:${bg}">${SV(IC[ic],fg,23)}</div><b>${l}</b></button>`;
 const exL=ex?('Sujets '+ex):'Examens';
 return `<section class="ra-hero"><button class="ra-ring" style="background:conic-gradient(#F4A62A 0 ${pct}%,rgba(255,255,255,.18) ${pct}% 100%)" onclick="${typeof sheetSerie==='function'?'sheetSerie()':''}" aria-label="Objectif du jour"><div><b>${st.today}/${st.goal}</b><small>activités</small></div></button>
 <div style="flex:1"><h2>${done?'Objectif du jour atteint, bravo !':st.goal-st.today===1?'Plus qu\'une activité pour ta série':'Encore '+(st.goal-st.today)+' activités pour ta série'}</h2>
 <div class="ra-st"><div><b>${st.streak} j</b>série</div><div><b>${st.points}</b>points</div>${dj!=null?`<div><b>J-${dj}</b>${ex}</div>`:`<div><b>${Object.keys(st.done).length}</b>leçons</div>`}</div></div></section>
 <button class="ra-defi" onclick="startQuiz('${cy}','__defi',5)"><div class="i">${SV(IC.flame,'#15201B',22)}</div><div style="flex:1"><div style="font-weight:700;font-size:14px">Défi du jour${defiDone?' ✓':''}</div><div style="font-size:12px;color:#5B4A1E">${defiDone?'Fait : '+esc(st.defiScore||'')+' · rejoue pour t\'entraîner':'5 questions · le même défi pour toute ta classe'}</div></div><span class="go">${defiDone?'Rejouer':'Jouer'}</span></button>
 <div class="ra-h">Que veux-tu faire ?</div>
 <div class="ra-grid">${tile('book','#E3F2EB','#0E5A47','Leçons',"S.tab='courses';S.view=null;render();scrollTo(0,0)")}${tile('quiz','#E5EEFB','#2457A6','Quiz',"S.tab='quiz';S.view=null;render();scrollTo(0,0)")}${tile('duel','#FDEBE6','#B8322A','Duel',"typeof nvDuel==='function'&&nvDuel()")}${tile('clock','#EDE7F8','#5B3FA0','Examen blanc',"typeof nvBlanc==='function'&&nvBlanc()")}${tile('cards','#FFF1D9','#B26B00','Cartes mémoire',"typeof nvCartes==='function'&&nvCartes()")}${tile('file','#E3F2EB','#0E5A47',exL,"S.tab='exams';S.view=null;render();scrollTo(0,0)")}${tile('trophy','#FFF1D9','#B26B00','Génie en herbe',"genieOpen()")}${tile('school','#E6F4F7','#146A7A','Mon école',S.live!==false&&st.ecole?`openV('ecoles',{r:'${esc(st.region||'')}'})`:"typeof sheetEcole==='function'&&sheetEcole()")}${tile('wa','#DCF8E6','#128C4A','Écrire au PDG',"rmPdg()")}</div>
 <div class="ra-fol"><a href="${typeof SJ_CHAINE!=='undefined'?SJ_CHAINE:'#'}" target="_blank" rel="noopener">${SV(IC.wa,'#128C4A',18)}Chaîne WhatsApp</a><a href="https://www.tiktok.com/@sunujang.org" target="_blank" rel="noopener">${SV(IC.tiktok,'#15201B',18)}Tutos vidéo</a>${typeof installCard==='function'&&installCard()?`<button onclick="doInstall()">${SV(IC.phone,'#0E5A47',18)}Installer</button>`:''}</div>`}
function homeA(f){return function(){let h=f.apply(this,arguments);try{if(!S.student||!S.student.niveau)return h;
  const t=document.createElement('template');t.innerHTML=h;const c=t.content;
  c.querySelectorAll('section.hero').forEach(e=>e.remove());
  [...c.querySelectorAll('.sec-title')].forEach(e=>{if(/^Raccourcis/.test(e.textContent.trim())){const n=e.nextElementSibling;if(n&&n.classList.contains('qts'))n.remove();e.remove()}});
  c.querySelectorAll('.qts').forEach(e=>e.remove());
  [...c.querySelectorAll('button.card')].forEach(b=>{if(/Duel, Examen blanc et Cartes/.test(b.textContent))b.remove()});
  [...c.querySelectorAll('.dj-card .btn.block')].forEach(b=>{if(/Défi du jour/.test(b.textContent))b.remove()});
  const d=document.createElement('div');d.appendChild(c);
  return topA()+(d.innerHTML.trim()?'<div class="ra-h">Pour toi</div>'+d.innerHTML:'')}catch(e){return h}}}
try{ROLES.student.tabs.forEach(t=>{if(t.id==='home')t.fn=homeA(t.fn);if(t.id==='me')t.fn=myMe})}catch(e){}
try{render()}catch(e){}
})();
/* Explications trop courtes dans les quiz : on rappelle la bonne réponse avant le calcul. */
(function(){try{for(const k in BANK)(BANK[k]||[]).forEach(q=>{if(!Array.isArray(q)||!Array.isArray(q[1]))return;const a=String(q[1][q[2]]||''),e=String(q[3]||'').trim();
 const L=x=>x.toLowerCase().replace(/[.\s]+$/,'');if(e.length<45&&a&&!L(e).includes(L(a))){q[3]='Bonne réponse : '+a+'. '+(e?'Explication : '+e:'')}})}catch(e){}})();
/* 4e Géographie réorganisée : on garde les leçons déjà lues (anciens numéros → nouveaux). */
(function(){try{const st=S.student;if(!st||!st.done||st._geo4)return;const P='4e|Histoire-Géo|',MAP={22:25,23:26,24:27,25:29,26:31,27:33,28:35,29:38,30:40,31:42};const nd={};
 for(const k in st.done){if(k.startsWith(P)){const i=+k.slice(P.length);if(MAP[i]){nd[P+MAP[i]]=st.done[k];continue}}nd[k]=st.done[k]}
 st.done=nd;st._geo4=1;save()}catch(e){}})();
