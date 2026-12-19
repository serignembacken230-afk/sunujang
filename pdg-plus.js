/* Sunu Jàng — Espace PDG : design modernisé + outils (Ta journée, objectif, campagne : compte à rebours, podium, tirage au sort). */
(function(){
if(typeof viewPdg!=='function')return;
const css=`
.pdg{background:radial-gradient(1200px 500px at 50% -200px,#E6F1EC 0%,#F4F2ED 60%)}
.phead{position:relative;overflow:hidden;background:linear-gradient(140deg,#0F6B54 0%,#0A4537 55%,#0B2A33 100%)}
.phead::before,.phead::after{content:"";position:absolute;border-radius:50%;pointer-events:none}
.phead::before{width:260px;height:260px;right:-80px;top:-110px;background:radial-gradient(circle,rgba(245,166,35,.35),transparent 70%)}
.phead::after{width:200px;height:200px;left:-70px;bottom:-120px;background:radial-gradient(circle,rgba(43,163,124,.45),transparent 70%)}
.ptop,.phero{position:relative;z-index:1}
.plogo{background:linear-gradient(135deg,#FFD27A,#F4A62A);box-shadow:0 6px 16px rgba(244,166,42,.35)}
.pib{transition:transform .15s,background .15s}.pib:active{transform:scale(.92);background:rgba(255,255,255,.22)}
.phero>div{border:1px solid rgba(255,255,255,.14)}
.pcard,.pkpi,.ptile,.pmini>div,.pempty{border:1px solid rgba(14,90,71,.06);box-shadow:0 1px 2px rgba(0,0,0,.03),0 8px 24px rgba(14,90,71,.06)}
.pkpi{position:relative;overflow:hidden}
.pkpi .pk1>span:first-child{display:inline-flex;width:34px;height:34px;border-radius:12px;align-items:center;justify-content:center;background:#EEF6F2}
.ptile{transition:transform .15s}.ptile:active{transform:scale(.97)}
.pmain>*{animation:pup .35s ease both}.pmain>*:nth-child(2){animation-delay:.04s}.pmain>*:nth-child(3){animation-delay:.08s}.pmain>*:nth-child(4){animation-delay:.12s}.pmain>*:nth-child(5){animation-delay:.16s}
@keyframes pup{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
.pnav{left:12px;right:12px;bottom:calc(10px + env(safe-area-inset-bottom));border-radius:24px;border:1px solid #E7E2D8;box-shadow:0 10px 30px rgba(0,0,0,.10);padding:6px}
.pnav button.on{background:linear-gradient(135deg,#E3F2EB,#D3EBDF)}
.pdg{padding-bottom:110px}
.pday{display:grid;gap:8px}
.pday a,.pday button{display:flex;align-items:center;gap:12px;border:0;background:#F7F5F0;border-radius:16px;padding:11px 12px;font:inherit;color:inherit;text-align:left;cursor:pointer;text-decoration:none;width:100%}
.pday span.ic{width:34px;height:34px;border-radius:12px;display:flex;align-items:center;justify-content:center;font-size:1.1rem;background:#fff;flex:none}
.pday b{display:block;font-size:.92rem}.pday small{color:var(--muted);font-size:.78rem}
.pday .ok{opacity:.55}
.pgoal{display:flex;align-items:center;gap:14px}
.pring{--p:0;width:74px;height:74px;border-radius:50%;flex:none;background:conic-gradient(#0F6B54 calc(var(--p)*1%),#E8EFEB 0);display:flex;align-items:center;justify-content:center}
.pring i{width:58px;height:58px;border-radius:50%;background:#fff;display:flex;align-items:center;justify-content:center;font-style:normal;font-weight:800;font-size:.95rem}
.pcount{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-top:12px}
.pcount div{background:rgba(255,255,255,.14);border-radius:14px;padding:8px 4px;text-align:center}
.pcount b{display:block;font-size:1.5rem;line-height:1.1}.pcount small{font-size:.7rem;opacity:.85}
.ppod{display:grid;grid-template-columns:1fr 1.15fr 1fr;align-items:end;gap:8px;margin-top:6px}
.ppod>div{border-radius:16px 16px 10px 10px;padding:10px 6px;text-align:center;color:#1d2a24}
.ppod>div b{display:block;font-size:.9rem;margin-top:4px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.ppod>div small{display:block;font-size:.75rem;opacity:.8}
.ppod .g1{background:linear-gradient(180deg,#FFE19A,#F4A62A);min-height:150px}
.ppod .g2{background:linear-gradient(180deg,#EEF1F4,#C9CFD6);min-height:120px}
.ppod .g3{background:linear-gradient(180deg,#F6D3B4,#D68C50);min-height:100px}
.ppod .pz{font-weight:900;font-size:1.05rem;margin-top:6px}
.pdraw{display:grid;gap:8px;margin-top:10px}
.pdraw>div{display:flex;align-items:center;gap:10px;background:#FFF7E3;border-radius:14px;padding:10px 12px}
.pdraw>div b{flex:1}
.pbtn{border:0;border-radius:16px;padding:13px 16px;font:inherit;font-weight:800;cursor:pointer;width:100%;background:linear-gradient(135deg,#0F6B54,#0A4537);color:#fff;box-shadow:0 8px 18px rgba(15,107,84,.25)}
.pbtn.mango{background:linear-gradient(135deg,#FFD27A,#F4A62A);color:#2a1a00;box-shadow:0 8px 18px rgba(244,166,42,.3)}
.pbtn:disabled{opacity:.5;cursor:default}
.pbtns{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px}
.pbtn.ghost{background:#F1EEE7;color:var(--ink);box-shadow:none}
`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
// vocabulaire : la campagne est ouverte à tous
try{if(!PDG_PLUS.find(x=>x[0]==='bilan'))PDG_PLUS.unshift(['insp','🔎','Inspecteur','État de toutes les leçons, en direct'],['assist','🤖','Assistant','Réponses automatiques aux élèves'],['bilan','📊','Bilan de la campagne','Chiffres pour la vidéo des résultats']);PDG_PLUS.forEach(x=>{if(x[0]==='alert')x[3]='Participants suspects, robots bloqués';if(x[0]==='amb'){x[2]='Liens de partage';x[3]='Élèves venus par chaque lien'}})}catch(e){}

const FIN=(typeof CAMP!=='undefined'&&CAMP.fin)||new Date('2026-12-21T00:00:00Z');
const PRIX=[15000,5000,2500],TIR=1000,NT=3,MINPTS=3;
const fmt=n=>Number(n||0).toLocaleString('fr-FR')+' F';
const ls={get(k){try{return JSON.parse(localStorage.getItem(k)||'null')}catch(e){return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const wa=(tel,txt)=>'https://wa.me/'+String(tel||'').replace(/\D/g,'')+'?text='+encodeURIComponent(txt);
function left(){const ms=FIN-Date.now();if(ms<=0)return null;const s=Math.floor(ms/1000);return [Math.floor(s/86400),Math.floor(s%86400/3600),Math.floor(s%3600/60),s%60]}
let tick=null;function startTick(){if(tick)return;tick=setInterval(()=>{const el=document.getElementById('pcd');if(!el){clearInterval(tick);tick=null;return}const l=left();if(!l){render();return}el.innerHTML=cd(l)},1000)}
const cd=l=>[['jours',l[0]],['heures',l[1]],['min',l[2]],['sec',l[3]]].map(([u,v])=>`<div><b>${String(v).padStart(2,'0')}</b><small>${u}</small></div>`).join('');

function rang(list){return (list||[]).filter(c=>!c.exclu&&c.points>0).sort((a,b)=>b.points-a.points)}
function campBlock(){
 const d=PDG.d.camp;if(!d)return '';const R=rang(d),l=left(),fini=!l;
 const pod=[R[1],R[0],R[2]];
 const elig=R.slice(3).filter(c=>c.points>=MINPTS);const tickets=elig.reduce((s,c)=>s+c.points,0);
 if(PDG.d.bilan===undefined){PDG.d.bilan=null;pdgCall('sj_admin_bilan').then(r=>{PDG.d.bilan=r;render()}).catch(()=>{})}
 const sv=PDG.d.bilan&&(PDG.d.bilan.saved||[]).find(x=>x.kind==='tirage');let draw=ls.get('sj_pdg_tirage');if(!draw&&sv)draw=sv.data;
 let h=`<div class="phero2 dark" style="display:block"><div class="ph" style="margin:0"><div><small>Campagne ouverte à tous</small><b style="font-size:1.4rem">${fini?'Campagne terminée 🎉':'Fin dimanche 20 à minuit'}</b><span>${d.length} inscrit(s) · ${R.length} avec des points</span></div><div class="pbig">🏆</div></div>${fini?'':`<div class="pcount" id="pcd">${cd(l)}</div>`}</div>`;
 h+=`<div class="pcard"><div class="ph"><b>Podium ${fini?'final':'provisoire'}</b><small>Points vérifiés</small></div><div class="ppod">${pod.map((c,i)=>{const r=[2,1,3][i];return `<div class="g${r}"><div style="font-size:1.5rem">${['🥈','🥇','🥉'][i]}</div><b>${c?esc(c.prenom):'—'}</b><small>${c?c.points+' pts':''}</small><div class="pz">${fmt(PRIX[r-1])}</div></div>`}).join('')}</div>
 ${fini&&R.length?`<div class="pbtns">${[R[0],R[1],R[2]].filter(Boolean).map((c,i)=>`<a class="pbtn ghost" style="text-align:center;text-decoration:none;font-size:.85rem" target="_blank" rel="noopener" href="${wa(c.telephone,`Bonjour ${c.prenom}, c'est le PDG de Sunu Jàng 🎉 Félicitations ! Tu termines ${['1er','2e','3e'][i]} de la campagne avec ${c.points} points et tu gagnes ${fmt(PRIX[i])}. Envoie-moi ton numéro Wave ou Orange Money pour recevoir ton prix. Merci d'avoir fait connaître Sunu Jàng !`)}">💬 ${esc(c.prenom.split(' ')[0])}</a>`).join('')}</div>`:''}</div>`;
 h+=`<div class="pcard"><div class="ph"><b>🎲 Tirage au sort</b><small>${NT} × ${fmt(TIR)}</small></div><p class="pnote" style="margin:0 0 8px">Parmi les participants hors podium qui ont au moins ${MINPTS} points. 1 point = 1 ticket. <b>${elig.length}</b> participant(s), <b>${tickets}</b> ticket(s).</p>`;
 if(draw&&draw.res&&draw.res.length){h+=`<div class="pdraw">${draw.res.map((c,i)=>`<div><span>🎟️</span><b>${esc(c.prenom)}</b><small>${c.points} pts</small><a class="plink" target="_blank" rel="noopener" href="${wa(c.telephone,`Bonjour ${c.prenom}, c'est le PDG de Sunu Jàng 🎉 Tu as été tiré au sort dans la campagne et tu gagnes ${fmt(TIR)} ! Envoie-moi ton numéro Wave ou Orange Money pour recevoir ton prix. Merci !`)}">💬</a></div>`).join('')}</div><p class="pnote" style="margin:8px 0 0">Tirage fait le ${new Date(draw.at).toLocaleString('fr-FR')}.</p><div class="pbtns"><button class="pbtn ghost" onclick="pdgTirageCopy()">📋 Copier l'annonce</button><button class="pbtn ghost" onclick="pdgTab('bilan')">📊 Bilan</button></div>`}
 else h+=`<button class="pbtn mango" ${fini&&elig.length?'':'disabled'} onclick="pdgTirer()">${fini?(elig.length?'🎲 Tirer les '+NT+' gagnants':'Personne d\'éligible'):'Disponible après dimanche minuit'}</button>`;
 h+=`</div>`;return h;
}
window.pdgTirer=function(){if(left())return toast('Le tirage se fait après dimanche minuit','x');const R=rang(PDG.d.camp);let pool=R.slice(3).filter(c=>c.points>=MINPTS);const res=[];const rnd=n=>{const a=new Uint32Array(1);crypto.getRandomValues(a);return a[0]%n};
 while(res.length<NT&&pool.length){const tot=pool.reduce((s,c)=>s+c.points,0);let r=rnd(tot),k=0;while(r>=pool[k].points){r-=pool[k].points;k++}res.push(pool[k]);pool=pool.filter((_,j)=>j!==k)}
 if(!confirm('Lancer le tirage au sort maintenant ? Le résultat sera gardé sur ce téléphone.'))return;
 const dr={at:Date.now(),res:res.map(c=>({prenom:c.prenom,points:c.points,telephone:c.telephone,code:c.code}))};ls.set('sj_pdg_tirage',dr);render();pdgCall('sj_admin_bilan_save',{p_kind:'tirage',p_data:dr}).then(()=>{toast('Tirage effectué et enregistré 🎉');PDG.d.bilan=undefined}).catch(()=>toast('Tirage fait, mais pas enregistré en ligne : vérifie la connexion','x'))};
window.pdgTirageReset=function(){toast('Le tirage est enregistré : il ne peut plus être refait','x')};
window.pdgTirageCopy=function(){const R=rang(PDG.d.camp),d=ls.get('sj_pdg_tirage');const t=`🏆 Résultats de la campagne Sunu Jàng\n\n🥇 ${R[0]?R[0].prenom+' — '+fmt(PRIX[0]):''}\n🥈 ${R[1]?R[1].prenom+' — '+fmt(PRIX[1]):''}\n🥉 ${R[2]?R[2].prenom+' — '+fmt(PRIX[2]):''}\n\n🎲 Tirage au sort (${fmt(TIR)} chacun) :\n${(d&&d.res||[]).map(c=>'• '+c.prenom).join('\n')}\n\nBravo à tous et merci d'avoir fait connaître Sunu Jàng ! 👉 sunujang.org`;
 (navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>toast('Annonce copiée')).catch(()=>prompt('Copie l\'annonce :',t))};

function dayBlock(){
 const s=PDG.d.stats;if(!s)return '';const l=left();const items=[];
 items.push([s.paiements_attente?'💰':'✅',s.paiements_attente?`${s.paiements_attente} paiement(s) à valider`:'Aucun paiement en attente','Pack Examens',`pdgTab('pay')`,!s.paiements_attente]);
 items.push([s.messages_non_lus?'💬':'✅',s.messages_non_lus?`${s.messages_non_lus} message(s) à lire`:'Tous les messages sont lus','Réponds aux élèves',`pdgTab('msgs')`,!s.messages_non_lus]);
 items.push(['🏆',l?`Campagne : encore ${l[0]} j ${l[1]} h`:'Campagne terminée : tirage et paiements',l?'Publie une vidéo ou une affiche':'Ouvre la campagne',`pdgTab('camp')`,false]);
 const al=(PDG.d.alert||[]).length;if(al)items.push(['🚨',`${al} participant(s) à vérifier`,'Alertes de triche',`pdgTab('alert')`,false]);
 items.push(['📢','Message sur l\'accueil','Annonce pour tous les élèves',`pdgTab('ann')`,false]);
 const pj=s.par_jour||[];const rec=Math.max(1,...pj.map(r=>r.v||0));const auj=s.aujourdhui||0;const p=Math.min(100,Math.round(100*auj/rec));
 const goal=`<div class="pcard"><div class="pgoal"><div class="pring" style="--p:${p}"><i>${p}%</i></div><div class="grow"><b>Objectif du jour : battre le record</b><div class="pnote" style="margin:2px 0 0">${num(auj)} visiteur(s) aujourd'hui · record sur 14 jours : <b>${num(rec)}</b>${auj>=rec?' · 🎉 record battu !':` · encore ${num(rec-auj)}`}</div></div></div></div>`;
 return `<div class="pcard"><div class="ph"><b>☀️ Ta journée</b><small>${new Date().toLocaleDateString('fr-FR',{weekday:'long'})}</small></div><div class="pday">${items.map(([e,t,sub,on,ok])=>`<button class="${ok?'ok':''}" onclick="${on}"><span class="ic">${e}</span><div class="grow"><b>${t}</b><small>${sub}</small></div>›</button>`).join('')}</div></div>`+goal;
}

function bilanBlock(){
 if(PDG.d.bilan===undefined){PDG.d.bilan=null;pdgCall('sj_admin_bilan').then(r=>{PDG.d.bilan=r;render()}).catch(e=>{PDG.d.bilan=false;render()})}
 const B=PDG.d.bilan;if(!B)return `<div class="pcard muted">${B===false?'Impossible de charger le bilan.':'Chargement…'}</div>`;
 const L=B.live||{};const k=[['👥','Visiteurs',L.visiteurs],['✨','Nouveaux élèves',L.nouveaux],['🔗','Venus par un lien',L.par_lien],['🎯','Quiz faits',L.quiz],['🧑‍🎓','Élèves qui ont joué',L.joueurs],['🏆','Inscrits à la campagne',L.inscrits],['⭐','Avec des points',L.avec_points],['📲','Appli installée',L.installes]];
 const top=(L.classement||[]).slice(0,10);
 return `<div class="phero2 dark" style="display:block"><small>Campagne · ${esc(L.periode||'')}</small><b style="font-size:1.4rem">Les chiffres pour la vidéo</b><span>Calculés en direct · ${num(L.visiteurs_total)} téléphones depuis le début</span></div>
 <div class="pkpis">${k.map(([e,l,v])=>`<div class="pkpi"><div class="pk1"><span>${e}</span></div><b>${num(v)}</b><small>${l}</small></div>`).join('')}</div>
 <div class="pcard"><div class="ph"><b>Visiteurs par jour</b><small>depuis le 12 décembre</small></div>${typeof pdgChart==='function'?pdgChart(L.par_jour||[]):''}</div>
 <div class="pcard"><div class="ph"><b>Top 10</b><small>${num(L.points_total)} points au total</small></div>${top.map((c,i)=>`<div class="prank"><span class="pmed">${i<3?['🥇','🥈','🥉'][i]:i+1}</span><b class="grow">${esc(c.prenom)}</b><span class="ppill">${c.points} pts</span></div>`).join('')}</div>
 <div class="pcard"><div class="ph"><b>💾 Sauvegardes</b><small>${(B.saved||[]).length}</small></div><p class="pnote" style="margin:0 0 8px">Les chiffres sont enregistrés automatiquement lundi 21 décembre à 0 h 05 (bilan final). Tu peux aussi en garder une copie maintenant.</p>${(B.saved||[]).map(x=>`<div class="pact"><span>${{final:'🏁',tirage:'🎲',instantane:'📸'}[x.kind]||'•'}</span><div class="grow">${{final:'Bilan final',tirage:'Tirage au sort',instantane:'Instantané'}[x.kind]||x.kind}${x.kind!=='tirage'?' · '+num(x.data.visiteurs)+' visiteurs · '+num(x.data.avec_points)+' avec points':''}</div><small>${new Date(x.at).toLocaleString('fr-FR',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})}</small></div>`).join('')}<button class="pbtn" style="margin-top:10px" onclick="pdgBilanSave()">📸 Enregistrer les chiffres maintenant</button></div>`;
}
window.pdgBilanSave=function(){pdgCall('sj_admin_bilan_save',{p_kind:'instantane'}).then(()=>{toast('Chiffres enregistrés');PDG.d.bilan=undefined;render()}).catch(()=>toast('Erreur, réessaie','x'))};

/* ===================== Assistant : messages ===================== */
const css2=`.pfilt{display:flex;gap:6px;margin:0 0 12px;overflow-x:auto}.pfilt button{border:0;border-radius:99px;padding:8px 14px;font:inherit;font-size:.85rem;background:#fff;box-shadow:0 1px 4px rgba(0,0,0,.06);cursor:pointer;white-space:nowrap}.pfilt button.on{background:#0F6B54;color:#fff}
.pbot{background:linear-gradient(135deg,#EEF3FF,#E6F4EF);border-radius:14px;padding:10px 12px;margin-top:8px;font-size:.92rem}.pbot small{display:block;font-weight:700;color:#2B4C9B;margin-bottom:4px}
.pwarn{background:#FDECEC;color:#9B1C1C;border-radius:12px;padding:8px 10px;font-size:.85rem;margin-top:8px}
.pcheck{background:#F0F7F3;border-radius:14px;padding:10px 12px;font-size:.85rem;margin-top:8px}.pcheck b{display:block;margin-bottom:4px}
.pbar{height:8px;border-radius:99px;background:#EEE;overflow:hidden;margin-top:6px}.pbar i{display:block;height:100%;border-radius:99px}
.pins{display:flex;align-items:center;gap:10px;padding:9px 0;border-bottom:1px solid #F1EEE7;font-size:.9rem}.pins:last-child{border:0}.pins .grow small{display:block;color:var(--muted);font-size:.78rem}`;
{const st2=document.createElement('style');st2.textContent=css2;document.head.appendChild(st2)}
let MF='tous';window.pdgMF=v=>{MF=v;render()};
function msgsBlock(){const d=PDG.d.msgs;if(!d)return null;
 const auto=d.filter(m=>m.auto),todo=d.filter(m=>!m.reponse);const L=MF==='auto'?auto:MF==='todo'?todo:d;
 const card=m=>`<div class="pcard pmsg"><div class="pmh"><div class="pav">${esc((m.prenom||'?')[0].toUpperCase())}</div><div class="grow"><b>${esc(m.prenom||'Anonyme')}</b><small>${m.niveau?esc(m.niveau)+' · ':''}${ago(m.at)}</small></div>${m.contact?`<a class="pwa" href="https://wa.me/${esc(m.contact.replace(/\D/g,'').replace(/^(7\d{8})$/,'221$1'))}" target="_blank" rel="noopener">WhatsApp</a>`:''}</div><p class="ptxt">${esc(m.texte)}</p>
 ${m.auto_reponse?`<div class="pbot"><small>🤖 Assistant · ${esc(m.auto_titre||'réponse automatique')}</small>${esc(m.auto_reponse)}</div>`:''}
 ${m.reponse&&!m.auto?`<div class="prep"><small>Ta réponse</small>${esc(m.reponse)}</div>`:''}
 ${m.reponse?`<div class="pvu ${m.reponse_vue?'ok':''}" style="margin-top:6px">${m.reponse_vue?'✓✓ Vu par l\'élève':'✓ Envoyé · pas encore vu'}</div>`:''}
 ${!m.reponse||m.auto?`<details ${m.reponse?'':'open'} style="margin-top:8px"><summary class="muted" style="font-size:.85rem">${m.reponse?'✍️ Répondre moi-même (remplace l\'assistant)':''}</summary><div class="pcomp">${typeof qrChips==='function'?qrChips(m):''}<textarea class="input" id="rep${m.id}" rows="2" placeholder="Écris ta réponse…"></textarea><button class="btn small" onclick="pdgRep(${m.id})">Envoyer</button></div></details>`:''}</div>`;
 return `<div class="pfilt"><button class="${MF==='tous'?'on':''}" onclick="pdgMF('tous')">Tous · ${d.length}</button><button class="${MF==='todo'?'on':''}" onclick="pdgMF('todo')">✍️ À traiter · ${todo.length}</button><button class="${MF==='auto'?'on':''}" onclick="pdgMF('auto')">🤖 Assistant · ${auto.length}</button></div>`+(L.length?L.map(card).join(''):`<div class="pempty sm">✅<b>${MF==='todo'?'Rien à traiter':'Aucun message'}</b></div>`)}

/* ===================== Assistant : réglages ===================== */
function assistBlock(){
 if(PDG.d.assist===undefined){PDG.d.assist=null;pdgCall('sj_admin_assistant').then(r=>{PDG.d.assist=r;render()}).catch(()=>{PDG.d.assist=false;render()})}
 const A=PDG.d.assist;if(!A)return `<div class="pcard muted">${A===false?'Impossible de charger l\'assistant.':'Chargement…'}</div>`;
 const pct=A.total_semaine?Math.round(100*A.semaine/A.total_semaine):0;
 const f=(r)=>{const id=r?r.id:'n';return `<label class="f">Titre</label><input class="input" id="aT${id}" value="${esc(r?r.titre:'')}" placeholder="Ex. Horaires des cours">
 <label class="f">Mots-clés (séparés par des virgules)</label><textarea class="input" id="aK${id}" rows="2" placeholder="Ex. horaire, heure, quand">${esc(r?r.motcles:'')}</textarea>
 <label class="f">Réponse envoyée à l'élève</label><textarea class="input" id="aR${id}" rows="5">${esc(r?r.reponse:'')}</textarea>
 <p class="pnote" style="margin:6px 0">Astuces : {prix} = prix actuel du Pack ; {prenom} = prénom de l'élève. Écris les mots-clés sans fautes ni accents obligatoires.</p>
 <div class="pbtns"><button class="pbtn" onclick="pdgASave(${r?r.id:'null'})">💾 Enregistrer</button>${r?`<button class="pbtn ghost" onclick="pdgAToggle(${r.id},${!r.actif})">${r.actif?'⏸️ Désactiver':'▶️ Activer'}</button>`:''}</div>`};
 return `<div class="phero2 dark"><div><small>Assistant automatique</small><b>${num(A.semaine)} réponse(s)</b><span>cette semaine · ${pct}% des messages réglés seuls</span></div><div class="pbig">🤖</div></div>
 <p class="pnote">Quand un élève écrit dans l'appli, l'assistant cherche les mots-clés dans l'ordre ci-dessous et envoie la première réponse qui correspond. S'il ne trouve rien, le message reste « À traiter » pour toi.</p>
 ${A.regles.map(r=>`<details class="pcard"><summary><div class="ph" style="margin:0"><b>${r.actif?'🟢':'⚪'} ${esc(r.titre)}</b><span class="ppill">${num(r.hits)} fois</span></div><small class="muted">${esc(r.motcles.split(',').slice(0,5).join(', '))}…</small></summary>${f(r)}</details>`).join('')}
 <details class="pcard"><summary><b>➕ Ajouter une réponse</b></summary>${f(null)}</details>`}
window.pdgASave=async function(id){const k=id==null?'n':id;const g=x=>(document.getElementById(x+k)||{}).value||'';const r=(PDG.d.assist&&PDG.d.assist.regles||[]).find(x=>x.id===id);
 try{await pdgCall('sj_admin_assistant_save',{p_id:id,p_titre:g('aT'),p_motcles:g('aK'),p_reponse:g('aR'),p_actif:r?r.actif:true,p_ordre:r?r.ordre:80});toast('Réponse enregistrée ✅');PDG.d.assist=undefined;render()}catch(e){toast(e.message||'Erreur','x')}};
window.pdgAToggle=async function(id,on){const r=PDG.d.assist.regles.find(x=>x.id===id);try{await pdgCall('sj_admin_assistant_save',{p_id:id,p_titre:r.titre,p_motcles:r.motcles,p_reponse:r.reponse,p_actif:on,p_ordre:r.ordre});PDG.d.assist=undefined;render()}catch(e){toast(e.message||'Erreur','x')}};

/* ===================== Paiements ===================== */
function payList(){const d=PDG.d.pay;if(!d)return null;
 const att=d.liste.filter(x=>x.statut==='attente'),aut=d.liste.filter(x=>x.statut!=='attente');
 const pill={attente:'<span class="ppill warn">En attente</span>',valide:'<span class="ppill ok">Validé</span>',refuse:'<span class="ppill ko">Refusé</span>',annule:'<span class="ppill">Refermé</span>'};
 const it=x=>`<div class="pcard ppay ${x.statut}"><div class="pmh"><div class="pav" style="background:${x.moyen==='Orange Money'?'#FF7900':'#1DC3F0'}">${x.moyen==='Orange Money'?'OM':'W'}</div><div class="grow"><b>${esc(x.prenom||'—')}${x.niveau?' · '+esc(x.niveau):''}</b><small>${new Date(x.at).toLocaleString('fr-FR',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})} · ${esc(x.moyen||'')}</small></div>${pill[x.statut]||''}</div>
  <div class="pdet"><span>📱 Payé avec le <a href="https://wa.me/${esc(String(x.telephone||'').replace(/\D/g,'').replace(/^(7\d{8})$/,'221$1'))}" target="_blank" rel="noopener"><b>${esc(x.telephone||'?')}</b></a></span>${x.montant?`<span>💰 <b>${num(x.montant)} F</b> attendus</span>`:''}${x.reference?`<span>Réf. <b>${esc(x.reference)}</b></span>`:''}</div>
  ${+x.refus_avant?`<div class="pwarn">⚠️ Cet appareil a déjà eu <b>${x.refus_avant}</b> demande(s) refusée(s). Vérifie très bien.</div>`:''}
  ${x.a_preuve?`<button class="btn small ghost" style="margin:8px 0 0" onclick="pdgPreuve(${x.id})">📸 Voir la capture</button>`:''}
  ${x.statut==='attente'?`<div class="pcheck"><b>Avant de valider, dans ton historique ${esc(x.moyen||'Wave / OM')} :</b>☐ un paiement de <b>${num(x.montant||d.prix)} F</b> · ☐ venant du <b>${esc(x.telephone||'?')}</b> · ☐ vers ${new Date(x.at).toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'})} · ☐ pas annulé ni remboursé.<br>La capture seule ne prouve rien.</div>
   <div class="btns"><button class="btn small" onclick="pdgPay(${x.id},true)">✅ Je l'ai vu : valider</button><button class="btn small ghost" onclick="pdgPayNo(${x.id})">❌ Introuvable</button></div>`:''}
  ${x.statut==='valide'?`<button class="btn small ghost" style="margin-top:8px" onclick="pdgPayClose(${x.id})">🔒 Refermer le Pack</button>`:''}
  ${x.motif&&x.statut!=='attente'?`<small class="muted" style="display:block;margin-top:6px">${esc(x.motif)}</small>`:''}</div>`;
 return `<h3 class="psec">À valider <span>${att.length}</span></h3>${att.map(it).join('')||'<div class="pempty sm">✅<b>Rien à valider</b></div>'}<h3 class="psec">Historique</h3>${aut.map(it).join('')||'<div class="pempty sm">—</div>'}`}
window.pdgPayNo=async function(id){if(!confirm('Refuser : paiement introuvable dans ton historique ?'))return;try{await pdgCall('sj_admin_pay_decider',{p_id:id,p_valide:false,p_motif:'Nous ne trouvons pas ton paiement dans notre historique Wave / Orange Money. Vérifie ton envoi (montant et numéro), puis refais la demande ou écris-nous.'});toast('Demande refusée');PDG.d.pay=null;pdgFetch(true)}catch(e){toast(e.message,'x')}};
window.pdgPayClose=async function(id){const m=prompt('Refermer le Pack de cet élève ? Motif (visible par l\'élève) :','Pack ouvert par erreur : paiement non confirmé.');if(m===null)return;try{await pdgCall('sj_admin_pay_annuler',{p_id:id,p_motif:m});toast('Pack refermé 🔒');PDG.d.pay=null;pdgFetch(true)}catch(e){toast(e.message,'x')}};

/* ===================== Inspecteur ===================== */
function inspBlock(){
 if(PDG.d.insp===undefined){PDG.d.insp=null;pdgCall('sj_admin_inspecteur').then(r=>{PDG.d.insp=(r||[]).filter(x=>!/défi|revoir|mélang/i.test(x.matiere||''));render()}).catch(()=>{PDG.d.insp=[];render()})}
 const issues=[],per={};let tot=0,ok=0;const miss=[],fewQ=[],seen={};
 const strip=h=>(h||'').replace(/<[^>]+>/g,'');
 const VW=[];LEVELS.forEach(l=>{const cy=l.cycle;const lvx=[[l.id,'',SUBJECTS[cy]]];if(cy==='lycee')lvx.push([l.id+' L','-L',SUBJECTS.lycee],[l.id+' G','-G',SUBJECTS.lyceeG]);
  lvx.forEach(([lab,sx,subs])=>(subs||[]).forEach(su=>{let k=null;if(sx==='-G')k=CHAPTERS[l.id+'-G|'+su]?l.id+'-G|'+su:CHAPTERS[l.id+'-L|'+su]?l.id+'-L|'+su:null;else if(sx==='-L')k=CHAPTERS[l.id+'-L|'+su]?l.id+'-L|'+su:null;
   if(!k&&sx!=='')return; if(!k)k=CHAPTERS[l.id+'|'+su]?l.id+'|'+su:CHAPTERS[cy+'|'+su]?cy+'|'+su:null;VW.push({lv:l.id,lab,su,k})}));
  Object.keys(CHAPTERS).filter(k=>k.startsWith(l.id+'|ar|')).forEach(k=>VW.push({lv:l.id,lab:l.id+' FA',su:k.split('|')[2],k}))});
 VW.forEach(v=>{const P=per[v.lv]=per[v.lv]||{tot:0,ok:0,court:0,manq:0,sansEx:0,mat:{}};
  if(!v.k){miss.push(v.lab+' · '+v.su);P.mat[v.lab+' · '+v.su]={le:0,q:0};return}
  const gen=!v.k.startsWith(v.lv);P.mat[(v.lab+' · '+v.su)]={le:(CHAPTERS[v.k]||[]).length,q:(BANK[v.k]||[]).length,gen};
  if(seen[v.k])return;seen[v.k]=1;const nb=(BANK[v.k]||[]).length;if(nb<10)fewQ.push([v.lab+' · '+v.su,nb]);
  (CHAPTERS[v.k]||[]).forEach((t,i)=>{const L=LESSONS[v.k+'|'+i];const h=L&&L.html||'';const n=strip(h).length;tot++;P.tot++;
   const pb=[];if(!L||n<80){pb.push('vide');P.manq++}else{const mx=({elem:500,moyen:900,lycee:1200})[levelOf(v.lv).cycle]||1200;if(n<mx){pb.push('courte');P.court++}if(!/class="(exo|qcm)"/.test(h)&&!/<details/.test(h)){pb.push('sans exercice');P.sansEx++}}
   if(!pb.length){ok++;P.ok++}else issues.push({lv:gen?({elem:'Élémentaire (commun)',moyen:'Collège (commun)',lycee:'Lycée (commun)'}[v.k.split('|')[0]]||v.k.split('|')[0]):v.lab,subj:v.su,t,n,pb,score:(pb.includes('vide')?3:0)+(pb.includes('courte')?2:0)+(pb.includes('sans exercice')?1:0)})})});
 const sante=tot?Math.round(100*ok/tot):0;issues.sort((a,b)=>b.score-a.score||a.n-b.n);
 const Q=PDG.d.insp||[];const col=p=>p>=70?'#2BA37C':p>=50?'#F4A62A':'#D64545';
 const lvs=LEVELS.map(l=>l.id).filter(id=>per[id]&&per[id].tot);
 return `<div class="phero2 dark" style="display:block"><small>Inspecteur · analyse en direct de toute l'appli</small><b style="font-size:1.6rem">Santé du contenu : ${sante}%</b><span>${num(ok)} leçons complètes sur ${num(tot)} · ${num(issues.length)} à renforcer · ${num(miss.length)} matière(s) sans leçon</span><div class="pbar" style="background:rgba(255,255,255,.2)"><i style="width:${sante}%;background:#FFD27A"></i></div></div>
 <div class="pcard"><div class="ph"><b>📉 Où les élèves échouent</b><small>quiz · 30 derniers jours</small></div>${Q===null?'<p class="muted">Chargement…</p>':Q.length?Q.slice(0,8).map(x=>`<div class="pins"><div class="grow"><b>${esc(x.niveau)} · ${esc(x.matiere)}</b><small>${num(x.n)} quiz · ${num(x.eleves)} élève(s)</small><div class="pbar"><i style="width:${x.pct}%;background:${col(x.pct)}"></i></div></div><span class="ppill" style="color:${col(x.pct)}">${x.pct}%</span></div>`).join('')+'<p class="pnote" style="margin:8px 0 0">Moins de 50 % de bonnes réponses : la leçon est peut-être trop difficile ou pas assez claire, ou les questions trop dures.</p>':'<p class="muted">Pas encore assez de quiz.</p>'}</div>
 <div class="pcard"><div class="ph"><b>🛠️ À renforcer en priorité</b><small>${issues.length}</small></div>${issues.slice(0,15).map(x=>`<div class="pins"><span>${x.pb.includes('vide')?'🔴':x.pb.includes('courte')?'🟠':'🟡'}</span><div class="grow"><b>${esc(x.lv)} · ${esc(x.subj)}</b><small>${esc(String(x.t).replace(/<[^>]+>/g,'').slice(0,70))} · ${x.pb.join(', ')} · ${num(x.n)} caractères</small></div></div>`).join('')||'<p class="muted">Tout est complet 🎉</p>'}</div>
 ${miss.length?`<div class="pcard"><div class="ph"><b>🚫 Matières sans leçons</b><small>${miss.length}</small></div><p class="muted" style="margin:0">${miss.map(esc).join(' · ')}</p></div>`:''}
 ${fewQ.length?`<div class="pcard"><div class="ph"><b>❓ Peu de questions de quiz</b><small>moins de 10</small></div><p class="muted" style="margin:0">${fewQ.slice(0,30).map(([k,n])=>esc(k)+' ('+n+')').join(' · ')}</p></div>`:''}
 <div class="pcard"><div class="ph"><b>📚 Par classe</b><small>% de leçons complètes</small></div>${lvs.map(id=>{const P=per[id];const p=Math.round(100*P.ok/P.tot);return `<details><summary class="pins" style="cursor:pointer"><div class="grow"><b>${esc(id)}</b><small>${P.tot} leçons · ${P.court} courtes · ${P.manq} vides · ${P.sansEx} sans exercice</small><div class="pbar"><i style="width:${p}%;background:${col(p)}"></i></div></div><span class="ppill">${p}%</span></summary>${Object.entries(P.mat).map(([m,v])=>`<div class="pins" style="padding-left:10px"><div class="grow">${esc(m)}${v.gen?' <small style="display:inline">(leçons communes au cycle)</small>':''}</div><small class="muted">${v.le?v.le+' leçons · '+v.q+' questions':'❌ aucune leçon'}</small></div>`).join('')}</details>`}).join('')}</div>
 <p class="pnote">L'Inspecteur regarde exactement ce que voit un élève de chaque classe et série. « Courte » = moins de 500 caractères en primaire, 900 au collège, 1 200 au lycée. « Sans exercice » = pas d'exercice corrigé ni de mini-quiz dans la leçon. L'Inspecteur ne peut pas juger si une explication est juste : les erreurs signalées par les élèves arrivent dans Messages.</p>`}
const _v=viewPdg;
window.viewPdg=function(){let h=_v();if(!PDG.code)return h;
 h=h.replace(/ambassadeur\(s\) suspect\(s\)/g,'participant(s) suspect(s)').replace(/Un ambassadeur avec beaucoup de robots/g,'Un participant avec beaucoup de robots').replace(/Campagne ambassadeurs/g,'Campagne ouverte à tous');
 if(PDG.tab==='stats'&&PDG.d.stats){const i=h.indexOf('<main class="pmain">')+'<main class="pmain">'.length;h=h.slice(0,i)+dayBlock()+h.slice(i)}
 if(PDG.tab==='camp'&&PDG.d.camp){h=h.replace(/<div class="phero2 dark">[\s\S]*?<div class="pbig">🏆<\/div><\/div>/,campBlock());setTimeout(startTick,0)}
 const rep=(blk)=>{if(blk!=null)h=h.replace(/<main class="pmain">[\s\S]*?<\/main>/,'<main class="pmain">'+blk+'</main>')};
 if(PDG.tab==='msgs')rep(msgsBlock());
 if(PDG.tab==='assist')rep(assistBlock());
 if(PDG.tab==='insp')rep(inspBlock());
 if(PDG.tab==='pay'&&PDG.d.pay){const pl=payList();h=h.replace(/<h3 class="psec">À valider[\s\S]*?(?=<details class="pcard")/,pl)}
 if(PDG.tab==='bilan'){h=h.replace(/<main class="pmain">[\s\S]*?<\/main>/,'<main class="pmain">'+bilanBlock()+'</main>').replace(/<b>(undefined)?<\/b><\/div><button class="pib" onclick="PDG\.d=\{\}/,'<b>Bilan de la campagne</b></div><button class="pib" onclick="PDG.d={}')}
 return h};
})();
