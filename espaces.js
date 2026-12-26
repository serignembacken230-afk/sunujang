// ================= ESPACES ENSEIGNANT & DIRECTION 2.0 =================
// Boîte à outils du prof : interro imprimable A/B + corrigé, quiz WhatsApp, tirage au sort,
// groupes, minuteur, progression du programme, analyse des notes, messages parents.
// Direction : alertes du jour, tableau d'honneur, classes comparées, suivi des enseignants,
// relances de paiement, rapport du mois, examen blanc.
(function(){
const css=`
.es-hero{border-radius:26px;background:#0E5A47;color:#fff;padding:18px;position:relative;overflow:hidden}
.es-hero .wax{position:absolute;inset:0;opacity:.25;pointer-events:none}.es-hero>*:not(.wax){position:relative}
.es-hero .top2{display:flex;gap:16px;align-items:center}
.es-hero h2{font-size:18px;line-height:1.25;margin:0 0 2px;color:#fff}
.es-hero p{margin:0;opacity:.85;font-size:13px}
.es-ring{width:88px;height:88px;border-radius:50%;display:flex;align-items:center;justify-content:center;flex:none}
.es-ring>div{width:70px;height:70px;border-radius:50%;background:#0E5A47;display:flex;flex-direction:column;align-items:center;justify-content:center}
.es-ring b{font-size:20px;line-height:1}.es-ring small{font-size:10px;opacity:.85}
.es-kp{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:14px}
.es-kp div{background:rgba(255,255,255,.1);border-radius:14px;padding:9px 10px}.es-kp b{display:block;font-size:17px}.es-kp span{font-size:11px;opacity:.85}
.es-cta{margin-top:14px;display:flex;gap:8px}.es-cta button{flex:1;border-radius:99px;padding:11px 10px;font-weight:700;font-size:14px;display:flex;align-items:center;justify-content:center;gap:6px}
.es-cta .a{background:#F4A62A;color:#15201B}.es-cta .b{background:rgba(255,255,255,.14);color:#fff}
.es-h{font-weight:700;font-size:15px;margin:18px 2px 8px;display:flex;align-items:center;gap:8px}.es-h small{font-weight:400;color:var(--ink-3);font-size:12px;margin-left:auto}
.es-al{display:flex;flex-direction:column;gap:8px}
.es-al button{display:flex;align-items:center;gap:12px;background:#fff;border:1px solid var(--line);border-radius:18px;padding:11px 12px;text-align:left;width:100%}
.es-al .i{width:38px;height:38px;border-radius:12px;display:flex;align-items:center;justify-content:center;font-size:18px;flex:none}
.es-al b{display:block;font-size:14px}.es-al span{font-size:12px;color:var(--ink-3)}
.es-al .r{background:#FCE8E4}.es-al .o{background:#FFF1D6}.es-al .g{background:#E3F1EA}.es-al .bl{background:#E4EEF8}
.es-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
.es-grid button{background:#fff;border:1px solid var(--line);border-radius:18px;padding:12px 4px 10px;text-align:center;position:relative}
.es-grid .i{width:46px;height:46px;margin:0 auto 6px;border-radius:15px;display:flex;align-items:center;justify-content:center;font-size:22px}
.es-grid b{font-size:12px;font-weight:600;display:block;line-height:1.2}
.es-grid .nw{position:absolute;top:6px;right:6px;background:#C2410C;color:#fff;font-size:9px;font-weight:800;border-radius:99px;padding:2px 6px}
.es-sec{margin-top:16px}.es-sec>h4{font-size:12px;letter-spacing:.06em;text-transform:uppercase;color:var(--ink-3);margin:0 2px 8px}
.es-tl{display:flex;flex-direction:column;gap:8px}
.es-tl button{display:flex;gap:12px;align-items:center;background:#fff;border:1px solid var(--line);border-radius:18px;padding:12px;text-align:left;width:100%}
.es-tl .i{width:48px;height:48px;border-radius:15px;display:flex;align-items:center;justify-content:center;font-size:23px;flex:none}
.es-tl b{display:block;font-size:14.5px}.es-tl span{font-size:12.5px;color:var(--ink-3);line-height:1.3;display:block}
.es-pro{border-radius:22px;padding:16px;background:linear-gradient(135deg,#15201B,#0E5A47);color:#fff;margin-bottom:4px}
.es-pro b{font-size:17px;display:block}.es-pro p{margin:4px 0 0;font-size:13px;opacity:.85}
.es-bar{height:8px;border-radius:99px;background:var(--line);overflow:hidden}.es-bar i{display:block;height:100%;border-radius:99px;background:#0E5A47}
.es-ch{display:flex;align-items:center;gap:10px;padding:11px 12px;border-bottom:1px solid var(--line)}
.es-ch:last-child{border-bottom:0}
.es-ck{width:28px;height:28px;border-radius:9px;border:2px solid var(--line);display:flex;align-items:center;justify-content:center;flex:none;background:#fff;color:#fff}
.es-ck.on{background:#0E5A47;border-color:#0E5A47}
.es-ch .t{flex:1;font-size:14px;line-height:1.3}.es-ch .t small{display:block;color:var(--ink-3);font-size:11.5px}
.es-ch .p{font-size:12px;font-weight:700;color:#0E5A47;border:1px solid var(--line);border-radius:99px;padding:6px 10px;background:#fff}
.es-hist{display:flex;align-items:flex-end;gap:8px;height:120px;padding:8px 4px 0}
.es-hist div{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;height:100%;gap:4px;font-size:11px;color:var(--ink-3)}
.es-hist i{display:block;width:100%;border-radius:8px 8px 3px 3px;background:#0E5A47;min-height:3px}
.es-hist b{font-size:12px;color:var(--ink)}
.es-st{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}.es-st div{background:#fff;border:1px solid var(--line);border-radius:14px;padding:9px;text-align:center}
.es-st b{display:block;font-size:17px}.es-st span{font-size:11px;color:var(--ink-3)}
.es-hb{display:flex;align-items:center;gap:10px;margin:8px 0}.es-hb span{width:88px;font-size:12.5px;flex:none;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.es-hb .es-bar{flex:1;height:12px}.es-hb b{width:46px;text-align:right;font-size:13px}
.es-ov{position:fixed;inset:0;z-index:60;background:#0B1F18;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:24px;text-align:center}
.es-ov .x{position:absolute;top:14px;right:14px;width:46px;height:46px;border-radius:50%;background:rgba(255,255,255,.12);color:#fff;font-size:22px}
.es-ov h3{color:#F4A62A;margin:0 0 6px;font-size:16px;letter-spacing:.08em;text-transform:uppercase}
.es-name{font-size:clamp(34px,10vw,72px);font-weight:800;line-height:1.1;min-height:1.2em;margin:18px 0}
.es-name.win{color:#F4A62A;animation:esPop .5s}
@keyframes esPop{0%{transform:scale(.6)}70%{transform:scale(1.12)}100%{transform:scale(1)}}
.es-ov .btn2{background:#F4A62A;color:#15201B;font-weight:800;border-radius:99px;padding:16px 30px;font-size:18px;margin-top:8px}
.es-ov .sm{opacity:.75;font-size:13px;margin-top:14px}
.es-ov .chipz{display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin-top:16px}
.es-ov .chipz button{border:1px solid rgba(255,255,255,.3);color:#fff;border-radius:99px;padding:8px 14px;font-weight:700}
.es-ov .chipz button.on{background:#fff;color:#0B1F18}
.es-time{font-size:clamp(70px,24vw,150px);font-weight:800;font-variant-numeric:tabular-nums;line-height:1}
.es-time.end{color:#F87171;animation:esBlink .6s infinite}
@keyframes esBlink{50%{opacity:.25}}
.es-grp{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px;width:100%;max-width:720px;margin-top:14px;text-align:left;max-height:60vh;overflow:auto}
.es-grp div{background:rgba(255,255,255,.08);border-radius:16px;padding:12px}.es-grp b{color:#F4A62A;display:block;margin-bottom:4px}
.es-grp span{display:block;font-size:14px;line-height:1.5}
.iv-paper{background:#fff;border:1px solid var(--line);border-radius:16px;padding:16px;color:#111;font-size:14px}
.iv-paper .ivh{display:flex;justify-content:space-between;gap:8px;font-size:12px;border-bottom:2px solid #111;padding-bottom:6px;margin-bottom:8px}
.iv-paper h2{font-size:17px;text-align:center;margin:6px 0}
.iv-paper .ivn{display:flex;justify-content:space-between;font-size:13px;margin:8px 0 12px}
.iv-paper ol{padding-left:20px;margin:0}.iv-paper li{margin:0 0 12px;break-inside:avoid}
.iv-paper .op{display:grid;grid-template-columns:1fr 1fr;gap:4px 14px;margin-top:5px;font-size:13px}
.iv-paper .op span:before{content:'☐ ';}
.iv-cor table{border-collapse:collapse;width:100%;font-size:13px}.iv-cor td,.iv-cor th{border:1px solid #999;padding:4px 6px;text-align:center}
#printFiche .iv-paper{border:0;border-radius:0;padding:0;font-size:11.5pt}
#printFiche .iv-pb{page-break-before:always}
#printFiche .hon{page-break-inside:avoid}
.hon-card{border:2px solid #0E5A47;border-radius:16px;padding:14px;margin-bottom:12px;background:#fff}
.hon-card h4{margin:0 0 8px;font-size:15px;color:#0E5A47}
.hon-row{display:flex;align-items:center;gap:10px;padding:6px 0}.hon-row .m{font-size:22px;width:30px;text-align:center}.hon-row b{flex:1}.hon-row small{color:var(--ink-3)}
.rp-k{display:grid;grid-template-columns:repeat(2,1fr);gap:8px}.rp-k div{border:1px solid var(--line);border-radius:12px;padding:10px;background:#fff}.rp-k b{display:block;font-size:18px}.rp-k span{font-size:12px;color:var(--ink-3)}
.tch{display:flex;gap:10px;align-items:center;background:#fff;border:1px solid var(--line);border-radius:18px;padding:12px;margin-bottom:8px}
.tch .dt{width:10px;height:10px;border-radius:50%;flex:none}
.tch b{display:block;font-size:14px}.tch span{font-size:12px;color:var(--ink-3);display:block;line-height:1.35}
`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
if(typeof T!=='undefined'){T.fr.outils='Outils';if(T.wo)T.wo.outils='Outils'}

// ---------- utilitaires ----------
const W=window;
const pad=n=>String(n).padStart(2,'0');
const tomorrowISO=()=>new Date(Date.now()+864e5).toISOString().slice(0,10);
function rnd(seed){return seeded(String(seed))}
function shuffle(a,r){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function clsBy(id){return S.data.classes.find(c=>c.id===id)}
function elevesOf(c){return S.data.eleves.filter(e=>e.classe===c.id).sort((a,b)=>a.nom.localeCompare(b.nom))}
function cyOf(c){return levelOf(c.niveau).cycle}
function bankOf(c,s){try{return withLevel(c.niveau,'',()=>bankFor(cyOf(c),s))||[]}catch(e){return []}}
function chapsOf(c,s){try{return withLevel(c.niveau,'',()=>CHAPTERS[chKey(cyOf(c),s)])||[]}catch(e){return []}}
function subjQuiz(c){return c.matieres.map(m=>m[0]).filter(s=>bankOf(c,s).length>=5)}
function subjProg(c){return c.matieres.map(m=>m[0]).filter(s=>chapsOf(c,s).length)}
function profName(c){return (S.user&&S.user.prenom)||(c&&c.prof)||'Votre enseignant'}
function plain(h){const d=document.createElement('div');d.innerHTML=String(h);return d.textContent||''}
function wa(txt,tel){let n=String(tel||'').replace(/\D/g,'');if(n.length===9)n='221'+n;const u='https://wa.me/'+(n||'')+'?text='+encodeURIComponent(txt);const w=window.open(u,'_blank');if(!w)location.href=u}
function presDay(c,day){const a=S.data.absences.filter(x=>x.classe===c.id&&x.date===day);if(!a.length)return null;return Math.round(a.filter(x=>x.statut!=='absent').length/a.length*100)}
function progPct(c,s){const ch=chapsOf(c,s);if(!ch.length)return null;const p=(c.prog||{})[s]||{};return Math.round(Object.keys(p).filter(k=>p[k]).length/ch.length*100)}
function progAll(c){const ss=subjProg(c);if(!ss.length)return null;return Math.round(ss.reduce((a,s)=>a+progPct(c,s),0)/ss.length)}
function appreciation(m,b){if(m==null)return '—';const x=m/b*20;return x>=16?'Excellent travail, continue ainsi.':x>=14?'Très bon trimestre, bravo.':x>=12?'Bon travail, peut encore progresser.':x>=10?'Résultats justes, doit fournir plus d\'efforts.':x>=8?'Insuffisant, il faut travailler davantage.':'Très insuffisant, un suivi est nécessaire.'}
function printHtml(html){let el=document.getElementById('printFiche');if(!el){el=document.createElement('div');el.id='printFiche';document.body.appendChild(el)}
 el.innerHTML=html;try{if(window.renderMathInElement)renderMathInElement(el,{delimiters:[{left:'\\[',right:'\\]',display:true},{left:'\\(',right:'\\)',display:false}],throwOnError:false})}catch(e){}
 toast('Choisis « Enregistrer en PDF » ou imprime');document.body.classList.add('pf');addEventListener('afterprint',()=>document.body.classList.remove('pf'),{once:true});setTimeout(()=>(window.__noprint?0:window.print()),400)}
const tile=(e,bg,l,f,nw)=>`<button onclick="${f}"><div class="i" style="background:${bg}">${e}</div><b>${l}</b>${nw?'<span class="nw">NOUVEAU</span>':''}</button>`;
const tl=(e,bg,l,d,f)=>`<button onclick="${f}"><div class="i" style="background:${bg}">${e}</div><div style="flex:1"><b>${l}</b><span>${d}</span></div>${I('chev',18)}</button>`;
const al=(e,k,l,d,f)=>`<button onclick="${f}"><div class="i ${k}">${e}</div><div style="flex:1"><b>${l}</b><span>${d}</span></div>${I('chev',16)}</button>`;
const ring=(pct,big,small,col='#F4A62A')=>`<div class="es-ring" style="background:conic-gradient(${col} 0 ${pct}%,rgba(255,255,255,.18) ${pct}% 100%)"><div><b>${big}</b><small>${small}</small></div></div>`;

// ================= ENSEIGNANT =================
const _teHome=W.teHome;
W.teHome=function(){
 const c=cls();const el=elevesOf(c);if(!el.length)return _teHome();
 const day=todayISO();const done=S.data.absences.some(a=>a.classe===c.id&&a.date===day);
 const ld=lastDay();const pres=presDay(c,done?day:ld);
 const moys=el.map(e=>moyGen(e.id)).filter(x=>x!=null);const cm=moys.length?moys.reduce((a,b)=>a+b,0)/moys.length:null;
 const pg=progAll(c);
 // alertes intelligentes
 const A=[];
 if(!done)A.push(al('✅','o','Appel du jour à faire','10 secondes : tout le monde est présent par défaut',"go('call')"));
 const dv=S.data.devoirs.filter(x=>x.classe===c.id&&(x.limite===day||x.limite===tomorrowISO()));
 if(dv.length)A.push(al('📘','bl',dv.length+' devoir'+(dv.length>1?'s':'')+' à rendre '+(dv.some(x=>x.limite===day)?'aujourd\'hui':'demain'),esc(dv.map(x=>x.matiere).join(', ')),"openV('teDevoirs')"));
 const abs=el.map(e=>({e,n:absCount(e.id).abs})).filter(x=>x.n>=3).sort((a,b)=>b.n-a.n);
 if(abs.length)A.push(al('🚩','r',abs.length+' élève'+(abs.length>1?'s':'')+' souvent absent'+(abs.length>1?'s':''),esc(abs.slice(0,3).map(x=>x.e.nom.split(' ')[0]+' ('+x.n+')').join(', '))+' · prévenir les parents',"esMsgSheet('"+abs[0].e.id+"','abs')"));
 const weak=el.map(e=>({e,m:moyGen(e.id)})).filter(x=>x.m!=null&&x.m/c.bareme<.5).sort((a,b)=>a.m-b.m);
 if(weak.length)A.push(al('🎯','g',weak.length+' élève'+(weak.length>1?'s':'')+' à accompagner','Moyenne sous '+c.bareme/2+' · voir l\'analyse',"openV('esStats')"));
 return clsSwitch()+`<section class="es-hero">${WAX()}<div class="top2">${ring(pres??0,pres==null?'—':pres+'%','présence')}<div style="flex:1;position:relative"><p>${esc(c.nom)} · ${el.length} élèves</p><h2>${done?'Appel fait. Bonne journée !':'Bonjour ! L\'appel n\'est pas encore fait'}</h2></div></div>
 <div class="es-kp"><div><b>${fmt(cm)}</b><span>Moy. /${c.bareme}</span></div><div><b>${pg==null?'—':pg+' %'}</b><span>Programme</span></div><div><b>${S.data.devoirs.filter(x=>x.classe===c.id).length}</b><span>Devoirs</span></div></div>
 <div class="es-cta"><button class="a" onclick="go('call')">${I('check',18)}${done?'Revoir l\'appel':'Faire l\'appel'}</button><button class="b" onclick="openV('esInterro')">📝 Interro express</button></div></section>
 ${A.length?`<div class="es-h">Aujourd'hui <small>${dLabel(day)}</small></div><div class="es-al">${A.join('')}</div>`:''}
 <div class="es-h">Ma boîte à outils</div><div class="es-grid">
 ${tile('📝','#FFF1D6','Interro imprimable',"openV('esInterro')",1)}${tile('📲','#E3F1EA','Quiz WhatsApp',"esQuizSheet()",1)}${tile('🎲','#F3E8FF','Tirage au sort',"esDraw()",1)}
 ${tile('👥','#E4EEF8','Faire des groupes',"esGroups()",)}${tile('⏱️','#FCE8E4','Minuteur',"esTimer()",)}${tile('📚','#E3F1EA','Programme',"openV('esProg')",)}
 ${tile('📊','#FFF1D6','Analyse des notes',"openV('esStats')",)}${tile('💬','#E4EEF8','WhatsApp parents',"esMsgSheet()",)}${tile('📄','#F3E8FF','Bulletins',"openV('esBull')")}</div>
 <div class="es-h">Gestion de la classe</div><div class="es-grid">
 ${tile(I('plus',22),'var(--baobab-soft)','Ajouter des élèves',"sheetAddEleve()")}${tile(I('clip',22),'var(--baobab-soft)','Saisir des notes',"go('notes')")}${tile(I('book',22),'var(--baobab-soft)','Donner un devoir',"sheetDevoir()")}
 ${tile(I('star',22),'var(--baobab-soft)','Comportement',"openV('behaviour')")}${tile(I('users',22),'var(--baobab-soft)','Élèves & codes',"openV('teEleves')")}${tile('🏆','var(--baobab-soft)','Génie en herbe',"genieOpen()")}</div>`;
};

W.teTools=function(){const c=cls();
 return clsSwitch()+`<div class="es-pro"><b>🧰 La boîte à outils du prof</b><p>Préparez, animez et suivez votre classe ${esc(c.nom)} en quelques secondes. Tout est gratuit et marche aussi sans internet.</p></div>
 <div class="es-sec"><h4>Préparer</h4><div class="es-tl">
 ${tl('📝','#FFF1D6','Interro express imprimable','QCM prêt en 10 s, versions A et B contre la triche, corrigé inclus',"openV('esInterro')")}
 ${tl('📚','#E3F1EA','Progression du programme','Cochez les chapitres faits, projetez la leçon en classe',"openV('esProg')")}
 </div></div>
 <div class="es-sec"><h4>Animer la classe</h4><div class="es-tl">
 ${tl('🎲','#F3E8FF','Tirage au sort','Qui passe au tableau ? Sans tomber deux fois sur le même',"esDraw()")}
 ${tl('👥','#E4EEF8','Groupes au hasard','Des groupes de 2 à 6 en un clic, à copier sur WhatsApp',"esGroups()")}
 ${tl('⏱️','#FCE8E4','Minuteur grand écran','Pour les exercices, les interros et les exposés',"esTimer()")}
 ${tl('🏆','#FFF1D6','Génie en herbe','Jeu de questions par équipes, à projeter',"genieOpen()")}
 </div></div>
 <div class="es-sec"><h4>Suivre et communiquer</h4><div class="es-tl">
 ${tl('📊','#FFF1D6','Analyse des notes','Moyenne, réussite, répartition, élèves à aider, appréciations',"openV('esStats')")}
 ${tl('📲','#E3F1EA','Quiz à faire à la maison','Envoyez un quiz corrigé au groupe WhatsApp de la classe',"esQuizSheet()")}
 ${tl('💬','#E4EEF8','Messages aux parents','Félicitations, absence, convocation : message prêt sur WhatsApp',"esMsgSheet()")}
 ${tl('📄','#F3E8FF','Bulletins','Calcul automatique, impression de toute la classe',"openV('esBull')")}
 </div></div>`};

const tt=ROLES.teacher.tabs;const bi=tt.findIndex(x=>x.id==='bulletins');
const toolTab={id:'outils',icon:'star',label:'outils',fn:()=>cls()?W.teTools():tt[0].fn()};
if(bi>=0)tt.splice(bi,1,toolTab);else tt.splice(3,0,toolTab);
tt[0].fn=(f=>()=>cls()?W.teHome():f())(tt[0].fn);
if(S&&S.role==='teacher'&&S.tab==='bulletins')S.tab='outils';
VIEWS.esBull=v=>{const c=cls();return backbar('Bulletins',c.nom)+bullList(c)};

// ---------- Interro express ----------
function ivState(v){const c=v.cls?clsBy(v.cls):cls();const ss=subjQuiz(c);let o=S._iv;
 if(!o||o.cls!==c.id||!ss.includes(o.s))o=S._iv={cls:c.id,s:ss[0],n:10,ab:true,seed:Date.now()%1e6};return {c,ss,o}}
function ivBuild(c,o){const B=bankOf(c,o.s);const r=rnd(o.seed+o.s);const idx=shuffle(B.map((_,i)=>i),r).slice(0,Math.min(o.n,B.length));
 const mk=(ids,rr,perm)=>ids.map(i=>{const q=B[i];const ord=perm?shuffle(q[1].map((_,k)=>k),rr):q[1].map((_,k)=>k);return {i,q:q[0],c:ord.map(k=>q[1][k]),a:ord.indexOf(q[2])}});
 const A=mk(idx,r,false);const rb=rnd(o.seed+'B');const Bv=mk(shuffle(idx,rb),rb,true);return {idx,A,B:Bv}}
const L='abcdef';
function ivPaper(c,o,qs,ver){const sch=S.data.school||{};
 return `<div class="iv-paper"><div class="ivh"><span>${esc(sch.nom||'')}${sch.ville?' · '+esc(sch.ville):''}</span><span>${esc(c.nom)} · ${esc(c.niveau)}</span><span>Date : ____/____/______</span></div>
 <h2>Interrogation de ${esc(o.s)}${o.ab?' · Version '+ver:''}</h2>
 <div class="ivn"><span>Prénom et nom : ………………………………………</span><span>Note : ……… / ${qs.length}</span></div>
 <div style="font-size:12px;margin-bottom:8px"><i>Coche la bonne réponse. Une seule réponse est juste par question.</i></div>
 <ol>${qs.map(x=>`<li><div>${x.q}</div><div class="op">${x.c.map((t,k)=>`<span>${L[k]}) ${t}</span>`).join('')}</div></li>`).join('')}</ol></div>`}
function ivCor(o,G){const row=(n,qs)=>`<tr><th>${n}</th>${qs.map(x=>`<td>${L[x.a]}</td>`).join('')}</tr>`;
 return `<div class="iv-paper iv-cor"><h2>Corrigé · ${esc(o.s)}</h2><table><tr><th>Question</th>${G.A.map((_,i)=>`<th>${i+1}</th>`).join('')}</tr>${row(o.ab?'Version A':'Réponse',G.A)}${o.ab?row('Version B',G.B):''}</table><p style="font-size:12px;margin-top:8px">1 point par bonne réponse. Questions tirées de la banque Sunu Jàng (programme sénégalais).</p></div>`}
VIEWS.esInterro=v=>{const {c,ss,o}=ivState(v);
 if(!ss.length)return backbar('Interro express',c.nom)+`<div class="empty">Pas encore de questions pour ce niveau.</div>`;
 const G=ivBuild(c,o);
 return backbar('Interro express',c.nom+' · '+c.niveau)+`<div class="es-pro"><b>📝 Une interro prête en 10 secondes</b><p>Choisissez la matière et le nombre de questions. Imprimez ou enregistrez en PDF. Le corrigé est sur la dernière page.</p></div>
 <label class="f" for="ivs">Matière</label><select class="input" id="ivs" onchange="S._iv.s=this.value;render()">${ss.map(s=>`<option ${s===o.s?'selected':''}>${esc(s)}</option>`).join('')}</select>
 <label class="f">Nombre de questions</label><div class="seg">${[5,10,15,20].map(n=>`<button class="${o.n===n?'on':''}" onclick="S._iv.n=${n};render()">${n}</button>`).join('')}</div>
 <label class="f">Anti-triche</label><div class="seg"><button class="${o.ab?'on':''}" onclick="S._iv.ab=true;render()">Versions A et B</button><button class="${!o.ab?'on':''}" onclick="S._iv.ab=false;render()">Une seule version</button></div>
 <p class="muted" style="margin:8px 2px">${o.ab?'Version B : mêmes questions, ordre et réponses mélangés. Les voisins ne peuvent pas copier.':'Tous les élèves ont la même feuille.'}</p>
 <div class="row" style="gap:8px;margin-top:10px"><button class="btn grow" onclick="esIvPrint('${c.id}')">${I('download',18)}Imprimer / PDF</button><button class="btn ghost" onclick="S._iv.seed=Date.now()%1e6;render()" aria-label="Autres questions">🔀</button></div>
 <div class="spacer"></div><button class="btn ghost block" onclick="esQuizFromIv('${c.id}')">📲 Envoyer ces questions en quiz WhatsApp</button>
 <div class="es-h">Aperçu · version A</div>${ivPaper(c,o,G.A,'A')}<div class="spacer"></div>${ivCor(o,G)}`};
W.esIvPrint=function(cid){const c=clsBy(cid);const o=S._iv;const G=ivBuild(c,o);
 printHtml(ivPaper(c,o,G.A,'A')+(o.ab?'<div class="iv-pb"></div>'+ivPaper(c,o,G.B,'B'):'')+'<div class="iv-pb"></div>'+ivCor(o,G))};

// ---------- Quiz WhatsApp (utilise le système de défi) ----------
function quizLink(c,s,idx){const o={n:'Ton prof '+profName(c),p:1,sc:0,t:idx.length,l:s,nv:c.niveau,se:'',fi:c.fil||'classique',cy:cyOf(c),s,q:idx.map(i=>[i])};return SITE+'/?d='+b64e(o)}
function quizText(c,s,idx){return `📚 Quiz de ${s} pour la ${c.nom}\n${idx.length} questions avec la correction. C'est gratuit, fais-le ici 👉 ${quizLink(c,s,idx)}\n\nEnvoie-moi ta note demain en classe 💪\n— ${profName(c)}`}
W.esQuizFromIv=function(cid){const c=clsBy(cid);const G=ivBuild(c,S._iv);esQuizSend(c,S._iv.s,G.idx)};
function esQuizSend(c,s,idx){const txt=quizText(c,s,idx);
 sheet(`<h3>📲 Quiz pour ${esc(c.nom)}</h3><p class="muted">Envoyez ce message dans le groupe WhatsApp de la classe. Chaque élève fait le quiz sur son téléphone et voit la correction.</p><textarea class="input" style="min-height:150px" id="esqt">${esc(txt)}</textarea><div class="spacer"></div><button class="btn block" onclick="esWa($('#esqt').value)">${I('send',18)}Envoyer sur WhatsApp</button><div class="spacer"></div><button class="btn ghost block" onclick="copyTxt($('#esqt').value)">${I('copy',18)}Copier le message</button>`)}
W.esWa=t=>wa(t);
W.esQuizSheet=function(){const c=cls();const ss=subjQuiz(c);if(!ss.length)return toast('Pas encore de questions pour ce niveau','x');S._qz=S._qz||{s:ss[0],n:10};if(!ss.includes(S._qz.s))S._qz.s=ss[0];
 sheet(`<h3>📲 Quiz à faire à la maison</h3><p class="muted">${esc(c.nom)} · ${esc(c.niveau)} · questions du programme, corrigées automatiquement.</p><label class="f" for="qzs">Matière</label><select class="input" id="qzs">${ss.map(s=>`<option ${s===S._qz.s?'selected':''}>${esc(s)}</option>`).join('')}</select>
 <label class="f">Nombre de questions</label><div class="seg" id="qzn">${[5,10,15].map(n=>`<button class="${S._qz.n===n?'on':''}" onclick="S._qz.n=${n};this.parentNode.querySelectorAll('button').forEach(b=>b.classList.remove('on'));this.classList.add('on')">${n}</button>`).join('')}</div>
 <div class="spacer"></div><button class="btn block" onclick="esQuizGo()">Préparer le message</button>`)};
W.esQuizGo=function(){const c=cls();const s=$('#qzs').value;S._qz.s=s;const B=bankOf(c,s);const idx=shuffle(B.map((_,i)=>i),rnd(Date.now())).slice(0,Math.min(S._qz.n,B.length));save();esQuizSend(c,s,idx)};
// côté élève : message adapté quand le quiz vient d'un prof
const _md=W.maybeDefi;W.maybeDefi=function(){const d=S.pendingDefi;if(!d||!d.p)return _md();if(S.role!=='student'||!S.user||document.getElementById('scrim'))return;
 sheet(`<div class="defi-badge">📚</div><h3 style="text-align:center">${esc(d.n)} t'envoie un quiz</h3><p style="text-align:center"><b>${d.t} questions</b> de ${esc(d.l)} <span class="muted">(${esc(d.nv)})</span>, avec la correction à la fin.</p><div class="spacer"></div><button class="btn block" onclick="acceptDefi()">Commencer le quiz</button><div class="spacer"></div><button class="btn ghost block" onclick="S.pendingDefi=null;save();closeSheet()">Plus tard</button>`)};
const _ad=W.acceptDefi;W.acceptDefi=function(){const d=S.pendingDefi;_ad();if(d&&d.p&&S.view&&S.view.name==='quiz'){delete S.view.defi;S.view.label=d.l+' · quiz du prof';render()}};

// ---------- Tirage au sort ----------
function ov(html){let o=document.getElementById('esov');if(!o){o=document.createElement('div');o.id='esov';o.className='es-ov';document.body.appendChild(o)}o.innerHTML=`<button class="x" aria-label="Fermer" onclick="esClose()">✕</button>`+html;return o}
W.esClose=function(){clearInterval(W._esT);clearInterval(W._esA);const o=document.getElementById('esov');o&&o.remove()};
W.esDraw=function(){const c=cls();const el=elevesOf(c);if(!el.length)return toast('Ajoutez d\'abord des élèves','x');S._draw=S._draw||{};const used=S._draw[c.id]||[];const left=el.filter(e=>!used.includes(e.id));
 ov(`<h3>🎲 Tirage au sort · ${esc(c.nom)}</h3><div class="sm" style="margin-top:0">${left.length} élève${left.length>1?'s':''} pas encore tiré${left.length>1?'s':''} sur ${el.length}</div><div class="es-name" id="esnm">?</div><button class="btn2" onclick="esDrawGo()">Tirer au sort</button><div class="chipz"><button onclick="S._draw['${c.id}']=[];save();esDraw()">Recommencer la liste</button></div><div class="sm">Un élève déjà tiré ne repasse pas avant que toute la classe soit passée.</div>`)};
W.esDrawGo=function(){const c=cls();const el=elevesOf(c);const used=S._draw[c.id]||(S._draw[c.id]=[]);let left=el.filter(e=>!used.includes(e.id));if(!left.length){S._draw[c.id]=[];left=el}
 const win=left[Math.floor(Math.random()*left.length)];const nm=document.getElementById('esnm');let k=0;const steps=22;clearInterval(W._esA);nm.classList.remove('win');
 const tick=()=>{k++;nm.textContent=el[Math.floor(Math.random()*el.length)].nom;if(k<steps)W._esA=setTimeout(tick,40+k*k*0.4);else{nm.textContent=win.nom;nm.classList.add('win');S._draw[c.id].push(win.id);save();const sm=document.querySelector('#esov .sm');if(sm){const r=el.length-S._draw[c.id].length;sm.textContent=r?r+' élève'+(r>1?'s':'')+' pas encore tiré'+(r>1?'s':'')+' sur '+el.length:'Toute la classe est passée ✔';}try{navigator.vibrate&&navigator.vibrate(80)}catch(e){}beep(880,.15)}};tick()};

// ---------- Groupes ----------
W.esGroups=function(n){const c=cls();const el=elevesOf(c);if(el.length<2)return toast('Ajoutez d\'abord des élèves','x');n=n||S._gsz||4;S._gsz=n;
 const sh=shuffle(el,rnd(Date.now()));const k=Math.max(1,Math.round(sh.length/n));const G=Array.from({length:k},()=>[]);sh.forEach((e,i)=>G[i%k].push(e.nom));S._grp=G;
 ov(`<h3>👥 Groupes · ${esc(c.nom)}</h3><div class="chipz" style="margin-top:4px">${[2,3,4,5,6].map(x=>`<button class="${x===n?'on':''}" onclick="esGroups(${x})">par ${x}</button>`).join('')}</div>
 <div class="es-grp">${G.map((g,i)=>`<div><b>Groupe ${i+1}</b>${g.map(x=>`<span>${esc(x)}</span>`).join('')}</div>`).join('')}</div>
 <div class="chipz"><button onclick="esGroups(${n})">🔀 Mélanger encore</button><button onclick="copyTxt(S._grp.map((g,i)=>'Groupe '+(i+1)+' : '+g.join(', ')).join('\\n'))">📋 Copier pour WhatsApp</button></div>`)};

// ---------- Minuteur ----------
let AC;function beep(f=660,d=.25){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();const o=AC.createOscillator(),g=AC.createGain();o.frequency.value=f;o.connect(g);g.connect(AC.destination);g.gain.setValueAtTime(.25,AC.currentTime);g.gain.exponentialRampToValueAtTime(.001,AC.currentTime+d);o.start();o.stop(AC.currentTime+d)}catch(e){}}
W.esTimer=function(min){min=min||S._tmin||5;S._tmin=min;W._esLeft=min*60;W._esTot=min*60;W._esRun=false;clearInterval(W._esT);
 ov(`<h3>⏱️ Minuteur</h3><div class="es-time" id="estm">${pad(min)}:00</div><div class="es-bar" style="width:min(520px,80vw);margin:22px 0 6px;background:rgba(255,255,255,.15)"><i id="esbr" style="width:100%;background:#F4A62A"></i></div>
 <button class="btn2" id="esgo" onclick="esTimerGo()">▶ Démarrer</button><div class="chipz">${[1,2,3,5,10,15,20,30].map(x=>`<button class="${x===min?'on':''}" onclick="esTimer(${x})">${x} min</button>`).join('')}</div><div class="sm">Une sonnerie retentit à la fin. Projetez l'écran ou posez le téléphone sur le bureau.</div>`)};
W.esTimerGo=function(){const b=document.getElementById('esgo');if(W._esRun){W._esRun=false;clearInterval(W._esT);b.textContent='▶ Reprendre';return}
 if(W._esLeft<=0)return esTimer(S._tmin);W._esRun=true;b.textContent='⏸ Pause';beep(520,.08);
 W._esT=setInterval(()=>{W._esLeft--;const t=document.getElementById('estm'),br=document.getElementById('esbr');if(!t){clearInterval(W._esT);return}
  const L=Math.max(0,W._esLeft);t.textContent=pad(Math.floor(L/60))+':'+pad(L%60);br.style.width=(L/W._esTot*100)+'%';if(L<=10&&L>0)beep(990,.06);
  if(L<=0){clearInterval(W._esT);W._esRun=false;t.classList.add('end');b.textContent='↺ Recommencer';beep(660,.5);setTimeout(()=>beep(880,.6),550);setTimeout(()=>beep(660,.8),1150)}},1000)};

// ---------- Progression du programme ----------
VIEWS.esProg=v=>{const c=cls();const ss=subjProg(c);if(!ss.length)return backbar('Programme',c.nom)+`<div class="empty">Pas encore de programme pour ce niveau.</div>`;
 let s=S._ps&&ss.includes(S._ps)?S._ps:ss[0];S._ps=s;const ch=chapsOf(c,s);const p=(c.prog||{})[s]||{};const pct=progPct(c,s);
 return backbar('Progression du programme',c.nom+' · '+c.niveau)+`<div class="chips">${ss.map(x=>`<button class="chip ${x===s?'on':''}" onclick="S._ps='${x.replace(/'/g,"\\'")}';render()">${esc(x)} · ${progPct(c,x)}%</button>`).join('')}</div>
 <div class="card" style="margin-top:10px"><div class="row"><b class="grow">${esc(s)}</b><b style="color:#0E5A47">${pct} %</b></div><div class="es-bar" style="margin-top:8px"><i style="width:${pct}%"></i></div><p class="muted" style="margin:8px 0 0">${Object.keys(p).filter(k=>p[k]).length} chapitres faits sur ${ch.length}. ${S.data.school&&!S.data.school.independant?'La direction voit votre avancement.':''}</p></div>
 <div class="list" style="margin-top:10px">${ch.map((t,i)=>`<div class="es-ch"><button class="es-ck ${p[i]?'on':''}" aria-pressed="${!!p[i]}" aria-label="Chapitre fait" onclick="esProgTog(${i})">${p[i]?I('check',16):''}</button><div class="t">${chTitle(t)}${p[i]?`<small>Fait le ${dLabel(p[i])}</small>`:''}</div><button class="p" onclick="esProj(${i})">Projeter</button></div>`).join('')}</div>
 <p class="muted" style="margin-top:10px">« Projeter » ouvre la leçon Sunu Jàng du chapitre, à montrer en classe ou à envoyer aux élèves.</p>`};
W.esProgTog=function(i){const c=cls();const s=S._ps;c.prog=c.prog||{};const p=c.prog[s]=c.prog[s]||{};if(p[i])delete p[i];else p[i]=todayISO();save();render()};
W.esProj=function(i){const c=cls();S.student.niveau=c.niveau;S.student.serie='';S.student.fil=c.fil||'classique';openV('lesson',{cy:cyOf(c),s:S._ps,i})};

// ---------- Analyse des notes ----------
VIEWS.esStats=v=>{const c=cls();const el=elevesOf(c);const mats=c.matieres.map(m=>m[0]);const b=c.bareme;const per=curSem();
 const ns=S.data.notes.filter(n=>n.classe===c.id);
 let m=S._sm&&mats.includes(S._sm)?S._sm:(ns.length?ns[ns.length-1].matiere:mats[0]);S._sm=m;
 const evs=[...new Map(ns.filter(n=>n.matiere===m).map(n=>[n.date+'|'+n.type,{d:n.date,t:n.type}])).values()].sort((a,z)=>z.d.localeCompare(a.d));
 let ek=S._se&&evs.some(e=>e.d+'|'+e.t===S._se)?S._se:(evs[0]?evs[0].d+'|'+evs[0].t:null);S._se=ek;
 const avgM=mats.map(x=>{const v=el.map(e=>moyMatiere(e.id,x,per).moy).filter(y=>y!=null);return {x,v:v.length?v.reduce((a,z)=>a+z,0)/v.length:null}});
 let body='';
 if(ek){const [d,t]=ek.split('|');const E=ns.filter(n=>n.matiere===m&&n.date===d&&n.type===t);const vals=E.map(n=>n.note).sort((a,z)=>a-z);
  const moy=vals.reduce((a,z)=>a+z,0)/vals.length;const med=vals.length%2?vals[(vals.length-1)/2]:(vals[vals.length/2-1]+vals[vals.length/2])/2;const ok=vals.filter(x=>x>=b/2).length;
  const bins=[0,0,0,0,0];vals.forEach(x=>{bins[Math.min(4,Math.floor(x/b*5))]++});const mx=Math.max(...bins,1);const lab=[0,1,2,3,4].map(i=>Math.round(i*b/5)+'–'+Math.round((i+1)*b/5));
  const rows=E.map(n=>({e:S.data.eleves.find(x=>x.id===n.eleve),n:n.note})).filter(x=>x.e).sort((a,z)=>z.n-a.n);
  body=`<div class="es-st"><div><b>${fmt(moy)}</b><span>Moyenne</span></div><div><b>${fmt(med,1)}</b><span>Médiane</span></div><div><b>${Math.round(ok/vals.length*100)} %</b><span>Réussite</span></div><div><b>${fmt(vals[vals.length-1],1)}</b><span>Meilleure</span></div></div>
  <div class="card" style="margin-top:10px"><b>Répartition des notes</b><div class="es-hist">${bins.map((n,i)=>`<div><b>${n}</b><i style="height:${n/mx*80}%;background:${i<2?'#C2410C':i<3?'#F4A62A':'#0E5A47'}"></i>${lab[i]}</div>`).join('')}</div></div>
  <div class="es-h">Élèves <small>appréciation proposée</small></div><div class="list">${rows.map(x=>`<div class="item"><div class="av" style="${x.n<b/2?'background:#FCE8E4;color:var(--bad)':''}">${initials(x.e.nom)}</div><div class="grow"><div class="t">${esc(x.e.nom)}</div><div class="muted">${appreciation(x.n,b)}</div></div><b style="${x.n<b/2?'color:var(--bad)':''}">${fmt(x.n,1)}</b></div>`).join('')}</div>
  <div class="spacer"></div><button class="btn ghost block" onclick="copyTxt(esEvTxt())">${I('copy',18)}Copier les résultats pour les parents</button>`}
 else body=`<div class="empty">Pas encore de notes en ${esc(m)}. Saisissez un devoir dans l'onglet Notes.</div>`;
 return backbar('Analyse des notes',c.nom)+`<label class="f" for="stm">Matière</label><select class="input" id="stm" onchange="S._sm=this.value;S._se=null;render()">${mats.map(x=>`<option ${x===m?'selected':''}>${esc(x)}</option>`).join('')}</select>
 ${evs.length?`<label class="f" for="ste">Évaluation</label><select class="input" id="ste" onchange="S._se=this.value;render()">${evs.map(e=>`<option value="${e.d}|${e.t}" ${e.d+'|'+e.t===ek?'selected':''}>${e.t==='compo'?'Composition':'Devoir'} du ${dLabel(e.d)}</option>`).join('')}</select>`:''}
 <div class="spacer"></div>${body}
 <div class="es-h">Moyenne de la classe par matière <small>semestre ${per}</small></div><div class="card">${avgM.map(a=>`<div class="es-hb"><span>${esc(a.x)}</span><div class="es-bar"><i style="width:${a.v==null?0:a.v/b*100}%;background:${a.v!=null&&a.v<b/2?'#C2410C':'#0E5A47'}"></i></div><b>${fmt(a.v,1)}</b></div>`).join('')}</div>`};
W.esEvTxt=function(){const c=cls();const [d,t]=S._se.split('|');const E=S.data.notes.filter(n=>n.classe===c.id&&n.matiere===S._sm&&n.date===d&&n.type===t);const v=E.map(n=>n.note);const moy=v.reduce((a,z)=>a+z,0)/v.length;
 return `📊 ${c.nom} · ${t==='compo'?'Composition':'Devoir'} de ${S._sm} du ${dLabel(d)}\nMoyenne de la classe : ${fmt(moy)}/${c.bareme}\nRéussite : ${Math.round(v.filter(x=>x>=c.bareme/2).length/v.length*100)} % des élèves\nChaque parent voit la note de son enfant sur Sunu Jàng 👉 ${SITE}\n— ${profName(c)}`};

// ---------- Messages WhatsApp aux parents ----------
const TPL={bravo:['🎉 Félicitations','Bonjour, je tiens à vous féliciter : {p} fait de très bons progrès en classe. Merci pour votre soutien à la maison. Cordialement, {prof}.'],
 abs:['🚩 Absences','Bonjour, {p} a été absent(e) {n} fois ces derniers temps. Pouvez-vous me dire ce qui se passe ? Merci. Cordialement, {prof}.'],
 conv:['📅 Convocation','Bonjour, je souhaiterais vous rencontrer au sujet de {p}. Quand êtes-vous disponible cette semaine ? Cordialement, {prof}.'],
 dev:['📘 Devoir non fait','Bonjour, {p} n\'a pas fait son devoir. Merci de vérifier ses cahiers ce soir. Cordialement, {prof}.'],
 notes:['📊 Résultats','Bonjour, voici la moyenne de {p} ce semestre : {m}/{b}. Vous pouvez voir toutes ses notes sur Sunu Jàng avec le code parent {code}. Cordialement, {prof}.']};
W.esMsgSheet=function(id,k){const c=cls();const el=elevesOf(c);if(!el.length)return toast('Ajoutez d\'abord des élèves','x');id=id||el[0].id;k=k||'bravo';
 sheet(`<h3>💬 Message aux parents</h3><label class="f" for="mse">Élève</label><select class="input" id="mse" onchange="esMsgFill()">${el.map(e=>`<option value="${e.id}" ${e.id===id?'selected':''}>${esc(e.nom)}</option>`).join('')}</select>
 <label class="f">Modèle</label><div class="pill-row" id="msk">${Object.entries(TPL).map(([x,[l]])=>`<button class="chip ${x===k?'on':''}" data-k="${x}" onclick="document.querySelectorAll('#msk .chip').forEach(b=>b.classList.remove('on'));this.classList.add('on');esMsgFill()">${l}</button>`).join('')}</div>
 <label class="f" for="mst">Message</label><textarea class="input" id="mst" style="min-height:130px"></textarea>
 <label class="f" for="msn">Numéro WhatsApp du parent <span class="muted">(gardé pour la prochaine fois)</span></label><input class="input" id="msn" inputmode="tel" placeholder="Ex. 77 123 45 67">
 <div class="spacer"></div><button class="btn block" onclick="esMsgGo()">${I('send',18)}Ouvrir dans WhatsApp</button>
 <div class="spacer"></div><button class="btn ghost block" onclick="closeSheet();esWeekSheet()">📣 Message à tout le groupe des parents</button>`);esMsgFill()};
W.esMsgFill=function(){const c=cls();const e=S.data.eleves.find(x=>x.id===$('#mse').value);const k=(document.querySelector('#msk .chip.on')||{}).dataset.k||'bravo';const m=moyGen(e.id);
 $('#mst').value=TPL[k][1].replace('{p}',e.nom.split(' ')[0]).replace('{n}',absCount(e.id).abs).replace('{m}',fmt(m)).replace('{b}',c.bareme).replace('{code}',e.codeParent||'—').replace('{prof}',profName(c));$('#msn').value=e.telParent||''};
W.esMsgGo=function(){const e=S.data.eleves.find(x=>x.id===$('#mse').value);const tel=$('#msn').value.trim();if(tel&&tel!==e.telParent){e.telParent=tel;save()}wa($('#mst').value,tel);closeSheet()};
W.esWeekSheet=function(){const c=cls();const dv=S.data.devoirs.filter(x=>x.classe===c.id&&x.limite>=todayISO()).sort((a,z)=>a.limite.localeCompare(z.limite));
 const txt=`📣 Classe de ${c.nom} · nouvelles de la semaine\n\n${dv.length?'📘 Devoirs à faire :\n'+dv.map(x=>'• '+x.matiere+' : '+x.titre+' (pour le '+dLabel(x.limite)+')').join('\n'):'📘 Pas de devoir en attente.'}\n\n👀 Suivez les notes, les absences et les devoirs de votre enfant sur Sunu Jàng avec votre code parent 👉 ${SITE}\n\nMerci pour votre soutien.\n— ${profName(c)}`;
 sheet(`<h3>📣 Groupe des parents</h3><textarea class="input" id="esqt" style="min-height:200px">${esc(txt)}</textarea><div class="spacer"></div><button class="btn block" onclick="esWa($('#esqt').value)">${I('send',18)}Envoyer sur WhatsApp</button>`)};

// plus : ajout des nouveaux outils dans « Plus »
const _teMore=W.teMore;W.teMore=function(){return _teMore().replace('<div class="list">',`<div class="es-tl" style="margin-bottom:12px">${tl('🧰','#FFF1D6','Boîte à outils du prof','Interro, tirage au sort, groupes, minuteur, programme…',"go('outils')")}${tl('📄','#F3E8FF','Bulletins','Calcul automatique et impression',"openV('esBull')")}</div><div class="list">`)};
ROLES.teacher.tabs.find(x=>x.id==='more').fn=()=>cls()?W.teMore():tt[0].fn();

// ================= DIRECTION =================
function schoolStats(){const d=S.data;const day=todayISO();const mo=moisCourant();
 const C=d.classes.map(c=>{const el=d.eleves.filter(e=>e.classe===c.id);const ms=el.map(e=>moyGen(e.id)).filter(x=>x!=null);const moy=ms.length?ms.reduce((a,b)=>a+b,0)/ms.length:null;
  const ab=d.absences.filter(a=>a.classe===c.id);const pr=ab.length?Math.round(ab.filter(a=>a.statut!=='absent').length/ab.length*100):null;
  const pay=d.paiements.filter(p=>p.mois===mo&&el.some(e=>e.id===p.eleve));const pp=pay.length?Math.round(pay.filter(p=>p.paye).length/pay.length*100):null;
  const ds=[...new Set(ab.map(a=>a.date))].sort();const nt=d.notes.filter(n=>n.classe===c.id);const nd=[...new Set(nt.map(n=>n.date))].sort();
  return {c,el,moy,m20:moy==null?null:moy/c.bareme*20,pr,pp,callToday:ab.some(a=>a.date===day),lastCall:ds[ds.length-1]||null,nNotes:nt.length,lastNote:nd[nd.length-1]||null,nDev:d.devoirs.filter(x=>x.classe===c.id).length,prog:progAll(c)}});
 return {C,day,mo}}
const daysAgo=iso=>iso?Math.round((new Date(todayISO())-new Date(iso))/864e5):null;
const _diHome=W.diHome;
W.diHome=function(){const d=S.data;if(!d.classes.length)return _diHome();const {C,day,mo}=schoolStats();
 const nE=d.eleves.length;const pend=d.inscriptions.filter(i=>i.statut==='en_attente').length;
 const ta=d.absences.filter(a=>a.date===day);const ld=lastDay();const la=ta.length?ta:d.absences.filter(a=>a.date===ld);const pres=la.length?Math.round(la.filter(a=>a.statut!=='absent').length/la.length*100):null;
 const unpaid=d.paiements.filter(p=>p.mois===mo&&!p.paye).length;const m20=C.filter(x=>x.m20!=null);const gm=m20.length?m20.reduce((a,x)=>a+x.m20,0)/m20.length:null;
 const A=[];
 if(pend)A.push(al('📝','o',pend+' inscription'+(pend>1?'s':'')+' à valider','Vérifiez la référence du paiement puis validez',"go('inscr')"));
 const noCall=C.filter(x=>x.el.length&&!x.callToday);if(noCall.length)A.push(al('✅','bl',noCall.length+' classe'+(noCall.length>1?'s':'')+' sans appel aujourd\'hui',esc(noCall.map(x=>x.c.nom).join(', ')),"openV('diSuivi')"));
 const absE=d.eleves.filter(e=>absCount(e.id).abs>=3);if(absE.length)A.push(al('🚩','r',absE.length+' élève'+(absE.length>1?'s':'')+' souvent absent'+(absE.length>1?'s':''),'3 absences ou plus · à suivre avec les parents',"openV('diAbs')"));
 if(unpaid)A.push(al('💰','o',unpaid+' paiement'+(unpaid>1?'s':'')+' de '+mo+' en attente','Relance polie par WhatsApp en un clic',"openV('diRelance')"));
 return `<section class="es-hero">${WAX()}<div class="top2">${ring(pres??0,pres==null?'—':pres+'%','présence')}<div style="flex:1;position:relative"><p>${esc(d.school.nom||'Mon école')}</p><h2>${A.length?A.length+' point'+(A.length>1?'s':'')+' à regarder aujourd\'hui':'Tout est à jour. Bravo !'}</h2></div></div>
 <div class="es-kp"><div><b>${nE}</b><span>Élèves</span></div><div><b>${d.classes.length}</b><span>Classes</span></div><div><b>${gm==null?'—':fmt(gm,1)}</b><span>Moy. école /20</span></div></div>
 <div class="es-cta"><button class="a" onclick="openV('diRapport')">📄 Rapport du mois</button><button class="b" onclick="openV('diHonneur')">🏅 Tableau d'honneur</button></div></section>
 ${A.length?`<div class="es-h">Aujourd'hui <small>${dLabel(day)}</small></div><div class="es-al">${A.join('')}</div>`:''}
 <div class="es-h">Outils de direction</div><div class="es-grid">
 ${tile('🏅','#FFF1D6','Tableau d\'honneur',"openV('diHonneur')",1)}${tile('📊','#E3F1EA','Comparer les classes',"openV('diCompare')",1)}${tile('👩🏾‍🏫','#E4EEF8','Suivi des profs',"openV('diSuivi')",1)}
 ${tile('💰','#FCE8E4','Relances paiements',"openV('diRelance')",)}${tile('📄','#F3E8FF','Rapport du mois',"openV('diRapport')",)}${tile('📝','#FFF1D6','Examen blanc',"esExamSheet()",)}
 ${tile(I('megaphone',22),'var(--baobab-soft)','Annonce',"sheetAnnonce()")}${tile(I('vote',22),'var(--baobab-soft)','Sondage',"sheetSondage()")}${tile('🏆','var(--baobab-soft)','Génie en herbe',"genieOpen()")}</div>`
 +_diHome().replace(/^<section class="hero">[\s\S]*?<\/section>/,'').replace(/<div class="sec-title">Communiquer<\/div>[\s\S]*$/,'')};
ROLES.director.tabs[0].fn=W.diHome;
const _diMore=W.diMore;W.diMore=function(){return `<div class="es-tl" style="margin:4px 0 12px">${tl('🏅','#FFF1D6','Tableau d\'honneur','Les 3 meilleurs de chaque classe, à imprimer ou partager',"openV('diHonneur')")}${tl('📊','#E3F1EA','Comparer les classes','Moyennes, présence et paiements côte à côte',"openV('diCompare')")}${tl('👩🏾‍🏫','#E4EEF8','Suivi des enseignants','Appels, notes, devoirs et programme par classe',"openV('diSuivi')")}${tl('💰','#FCE8E4','Relances de paiement','Message poli prêt pour chaque parent',"openV('diRelance')")}${tl('📄','#F3E8FF','Rapport du mois','Une page à imprimer pour l\'IEF ou le conseil',"openV('diRapport')")}${tl('📝','#FFF1D6','Examen blanc','QCM imprimable A/B pour n\'importe quelle classe',"esExamSheet()")}</div>`+_diMore()};
ROLES.director.tabs.find(x=>x.id==='more').fn=W.diMore;

VIEWS.diHonneur=v=>{const d=S.data;const per=curSem();
 const H=d.classes.map(c=>({c,top:d.eleves.filter(e=>e.classe===c.id).map(e=>({e,m:moyGen(e.id,per)})).filter(x=>x.m!=null).sort((a,z)=>z.m-a.m).slice(0,3)})).filter(x=>x.top.length);
 S._hon=H.map(x=>x.c.nom+' : '+x.top.map((y,i)=>['🥇','🥈','🥉'][i]+' '+y.e.nom+' ('+fmt(y.m)+')').join(', ')).join('\n');
 return backbar('Tableau d\'honneur','Semestre '+per)+`<div class="row" style="gap:8px"><button class="btn grow" onclick="esHonPrint()">${I('download',18)}Affiche à imprimer</button><button class="btn ghost" onclick="copyTxt('🏅 Tableau d\\'honneur · '+(S.data.school.nom||'')+'\\n\\n'+S._hon+'\\n\\nBravo à tous ! 👏')">${I('copy',18)}</button></div><div class="spacer"></div>
 ${H.map(x=>`<div class="hon-card"><h4>${esc(x.c.nom)}</h4>${x.top.map((y,i)=>`<div class="hon-row"><span class="m">${['🥇','🥈','🥉'][i]}</span><b>${esc(y.e.nom)}</b><div style="text-align:right"><b>${fmt(y.m)}</b><small> /${x.c.bareme}</small><br><small>${mention(y.m,x.c.bareme)}</small></div></div>`).join('')}</div>`).join('')||'<div class="empty">Pas encore de notes ce semestre.</div>'}`};
W.esHonPrint=function(){const d=S.data;const per=curSem();const H=d.classes.map(c=>({c,top:d.eleves.filter(e=>e.classe===c.id).map(e=>({e,m:moyGen(e.id,per)})).filter(x=>x.m!=null).sort((a,z)=>z.m-a.m).slice(0,3)})).filter(x=>x.top.length);
 printHtml(`<div style="text-align:center;border:4px double #0E5A47;padding:16px;border-radius:12px"><div style="font-size:12pt">${esc(d.school.nom||'')}${d.school.ville?' · '+esc(d.school.ville):''}</div><h1 style="font-size:28pt;margin:6px 0;color:#0E5A47">🏅 Tableau d'honneur</h1><div>Semestre ${per} · ${esc(d.school.annee||'2026-2027')}</div></div>
 <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:14px">${H.map(x=>`<div class="hon" style="border:1.5px solid #0E5A47;border-radius:10px;padding:10px"><b style="color:#0E5A47;font-size:13pt">${esc(x.c.nom)}</b>${x.top.map((y,i)=>`<div style="display:flex;justify-content:space-between;margin-top:6px;font-size:11.5pt"><span>${['🥇','🥈','🥉'][i]} ${esc(y.e.nom)}</span><b>${fmt(y.m)}/${x.c.bareme}</b></div>`).join('')}</div>`).join('')}</div>
 <p style="text-align:center;margin-top:16px">Félicitations à nos élèves ! La direction · ${esc(d.school.directeur||'')}</p>`)};

VIEWS.diCompare=v=>{const {C}=schoolStats();const k=S._ck||'m20';const lab={m20:'Moyenne /20',pr:'Présence',pp:'Paiement du mois',prog:'Programme'};
 const sorted=C.slice().sort((a,z)=>(z[k]??-1)-(a[k]??-1));
 return backbar('Comparer les classes','')+`<div class="chips">${Object.entries(lab).map(([x,l])=>`<button class="chip ${x===k?'on':''}" onclick="S._ck='${x}';render()">${l}</button>`).join('')}</div>
 <div class="card" style="margin-top:10px">${sorted.map((x,i)=>{const val=x[k];const w=val==null?0:k==='m20'?val/20*100:val;const bad=val!=null&&(k==='m20'?val<10:val<60);return `<div class="es-hb"><span>${i+1}. ${esc(x.c.nom)}</span><div class="es-bar"><i style="width:${w}%;background:${bad?'#C2410C':'#0E5A47'}"></i></div><b>${val==null?'—':k==='m20'?fmt(val,1):val+'%'}</b></div>`}).join('')}</div>
 <div class="es-h">Détail</div><div class="list">${C.map(x=>`<button class="item" onclick="openV('diEleves',{cls:'${x.c.id}'})"><div class="grow"><div class="t">${esc(x.c.nom)} <span class="muted">· ${x.el.length} élèves</span></div><div class="muted">Moy. ${x.m20==null?'—':fmt(x.m20,1)+'/20'} · présence ${x.pr??'—'} % · payé ${x.pp??'—'} % · programme ${x.prog??'—'} %</div></div>${I('chev',18)}</button>`).join('')}</div>`};

VIEWS.diSuivi=v=>{const {C}=schoolStats();
 return backbar('Suivi des enseignants','Activité par classe')+`<p class="muted" style="margin:0 0 10px">Vert : actif cette semaine · orange : à relancer gentiment · rouge : rien depuis plus de 14 jours.</p>`+C.map(x=>{const a=Math.min(daysAgo(x.lastCall)??99,daysAgo(x.lastNote)??99);const col=a<=7?'#16A34A':a<=14?'#F59E0B':'#DC2626';
  return `<div class="tch"><span class="dt" style="background:${col}"></span><div style="flex:1"><b>${esc(x.c.nom)} · ${esc(x.c.prof||'—')}</b><span>Dernier appel : ${x.lastCall?dLabel(x.lastCall):'jamais'}${x.callToday?' ✅ aujourd\'hui':''} · ${x.nNotes} notes (dernière ${x.lastNote?dLabel(x.lastNote):'—'})</span><span>${x.nDev} devoirs donnés · programme ${x.prog??'—'} %</span></div></div>`}).join('')};

VIEWS.diAbs=v=>{const d=S.data;const L=d.eleves.map(e=>({e,a:absCount(e.id),c:clsBy(e.classe)})).filter(x=>x.a.abs>=3).sort((a,z)=>z.a.abs-a.a.abs);
 return backbar('Élèves souvent absents',L.length+' élève(s)')+`<div class="list">${L.map(x=>`<div class="item"><div class="av" style="background:#FCE8E4;color:var(--bad)">${x.a.abs}</div><div class="grow"><div class="t">${esc(x.e.nom)}</div><div class="muted">${esc(x.c?x.c.nom:'')} · ${x.a.abs} absences · ${x.a.ret} retards</div></div><button class="btn small ghost" onclick="esDirMsg('${x.e.id}','abs')">${I('send',16)}</button></div>`).join('')||'<div class="empty">Aucun élève avec 3 absences ou plus.</div>'}</div>`};

VIEWS.diRelance=v=>{const d=S.data;const mo=S._rm&&d.mois.includes(S._rm)?S._rm:moisCourant();S._rm=mo;
 const L=d.paiements.filter(p=>p.mois===mo&&!p.paye).map(p=>({p,e:d.eleves.find(e=>e.id===p.eleve)})).filter(x=>x.e).sort((a,z)=>a.e.nom.localeCompare(z.e.nom));
 return backbar('Relances de paiement',mo+' · '+L.length+' en attente')+`<div class="chips">${d.mois.map(m=>`<button class="chip ${m===mo?'on':''}" onclick="S._rm='${m}';render()">${m}</button>`).join('')}</div>
 <div class="card" style="margin-top:10px"><b>${fcfa(L.length*(d.school.frais||0))}</b><div class="muted">à encaisser pour ${mo}</div></div><div class="spacer"></div>
 <div class="list">${L.map(x=>`<div class="item"><div class="av">${initials(x.e.nom)}</div><div class="grow"><div class="t">${esc(x.e.nom)}</div><div class="muted">${esc((clsBy(x.e.classe)||{}).nom||'')}${x.e.telParent?' · '+esc(x.e.telParent):''}</div></div><button class="btn small" onclick="esDirMsg('${x.e.id}','pay')">${I('send',16)}Relancer</button></div>`).join('')||'<div class="empty">Tout est payé pour ce mois. 🎉</div>'}</div>`};
W.esDirMsg=function(id,k){const d=S.data;const e=d.eleves.find(x=>x.id===id);const c=clsBy(e.classe);const p=e.nom.split(' ')[0];
 const txt=k==='pay'?`Bonjour, nous espérons que vous allez bien. Sauf erreur de notre part, la mensualité de ${S._rm||moisCourant()} (${fcfa(d.school.frais||0)}) pour ${p} (${c?c.nom:''}) n'est pas encore réglée.${d.school.wave&&d.school.wave!=='—'?' Vous pouvez payer par Wave au '+d.school.wave+'.':''} Si c'est déjà fait, merci de nous envoyer la référence. Cordialement, la direction de ${d.school.nom||'l\'école'}.`
  :`Bonjour, ${p} (${c?c.nom:''}) a été absent(e) ${absCount(e.id).abs} fois. Pouvez-vous passer à l'école ou nous appeler pour en parler ? Cordialement, la direction de ${d.school.nom||'l\'école'}.`;
 sheet(`<h3>💬 Message au parent de ${esc(p)}</h3><textarea class="input" id="mst" style="min-height:150px">${esc(txt)}</textarea><label class="f" for="msn">Numéro WhatsApp du parent</label><input class="input" id="msn" inputmode="tel" placeholder="Ex. 77 123 45 67" value="${esc(e.telParent||'')}"><div class="spacer"></div><button class="btn block" onclick="const e=S.data.eleves.find(x=>x.id==='${id}');const t=$('#msn').value.trim();if(t&&t!==e.telParent){e.telParent=t;save()}esWa2($('#mst').value,t);closeSheet()">${I('send',18)}Ouvrir dans WhatsApp</button>`)};
W.esWa2=(t,n)=>wa(t,n);

VIEWS.diRapport=v=>{const html=rapportHtml();return backbar('Rapport du mois',moisCourant())+`<button class="btn block" onclick="printHtml2()">${I('download',18)}Imprimer / PDF</button><div class="spacer"></div><div class="iv-paper">${html}</div>`};
function rapportHtml(){const d=S.data;const {C,mo}=schoolStats();const per=curSem();
 const ab=d.absences;const pres=ab.length?Math.round(ab.filter(a=>a.statut!=='absent').length/ab.length*100):null;const pay=d.paiements.filter(p=>p.mois===mo);const pp=pay.length?Math.round(pay.filter(p=>p.paye).length/pay.length*100):null;
 const best=d.eleves.map(e=>{const c=clsBy(e.classe);const m=moyGen(e.id,per);return {e,c,m20:m==null?null:m/c.bareme*20}}).filter(x=>x.m20!=null).sort((a,z)=>z.m20-a.m20).slice(0,5);
 const m20=C.filter(x=>x.m20!=null);const gm=m20.length?m20.reduce((a,x)=>a+x.m20,0)/m20.length:null;
 return `<div class="ivh"><span>${esc(d.school.nom||'')}</span><span>${esc(d.school.ville||'')}</span><span>${dLabel(todayISO())}</span></div><h2>Rapport mensuel · ${mo}</h2>
 <div class="rp-k"><div><b>${d.eleves.length}</b><span>élèves · ${d.classes.length} classes</span></div><div><b>${pres??'—'} %</b><span>taux de présence</span></div><div><b>${gm==null?'—':fmt(gm,2)}</b><span>moyenne générale /20 (S${per})</span></div><div><b>${pp??'—'} %</b><span>mensualités de ${mo} payées</span></div></div>
 <h3 style="font-size:14px;margin:14px 0 6px">Résultats par classe</h3><table class="table" style="width:100%;font-size:11.5px"><thead><tr><th style="text-align:left">Classe</th><th>Eff.</th><th>Moy.</th><th>Prés.</th><th>Payé</th><th>Prog.</th></tr></thead><tbody>${C.map(x=>`<tr><td>${esc(x.c.nom)}</td><td style="text-align:center">${x.el.length}</td><td style="text-align:center">${x.m20==null?'—':fmt(x.m20,2)}</td><td style="text-align:center">${x.pr??'—'} %</td><td style="text-align:center">${x.pp??'—'} %</td><td style="text-align:center">${x.prog??'—'} %</td></tr>`).join('')}</tbody></table>
 <h3 style="font-size:14px;margin:14px 0 6px">Meilleurs élèves de l'école</h3><ol style="margin:0;padding-left:20px">${best.map(x=>`<li>${esc(x.e.nom)} (${esc(x.c.nom)}) · ${fmt(x.m20,2)}/20</li>`).join('')||'<li>—</li>'}</ol>
 <h3 style="font-size:14px;margin:14px 0 6px">Points d'attention</h3><ul style="margin:0;padding-left:20px"><li>${d.eleves.filter(e=>absCount(e.id).abs>=3).length} élève(s) avec 3 absences ou plus</li><li>${pay.filter(p=>!p.paye).length} mensualité(s) de ${mo} non réglée(s)</li><li>${d.inscriptions.filter(i=>i.statut==='en_attente').length} inscription(s) en attente</li></ul>
 <p style="margin-top:18px;font-size:12px">Le directeur : ${esc(d.school.directeur||'')} &nbsp;&nbsp;&nbsp; Signature : ………………………</p>`}
W.printHtml2=()=>printHtml(`<div class="iv-paper">${rapportHtml()}</div>`);

W.esExamSheet=function(){const d=S.data;if(!d.classes.length)return toast('Créez d\'abord une classe','x');
 sheet(`<h3>📝 Examen blanc / interro</h3><p class="muted">Choisissez la classe : un QCM imprimable avec versions A/B et corrigé est prêt.</p><div class="list">${d.classes.map(c=>`<button class="item" onclick="closeSheet();openV('esInterro',{cls:'${c.id}'})"><div class="grow"><div class="t">${esc(c.nom)}</div><div class="muted">${esc(c.niveau)} · ${d.eleves.filter(e=>e.classe===c.id).length} élèves</div></div>${I('chev',18)}</button>`).join('')}</div>`)};
})();
// lien de quiz du prof ouvert avant le chargement de ce fichier : remplacer la fenêtre « défi »
setTimeout(()=>{const s=document.getElementById('scrim');if(S.pendingDefi&&S.pendingDefi.p&&s&&/défi/.test(s.textContent)){closeSheet();maybeDefi()}},900);
