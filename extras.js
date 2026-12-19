/* Sunu Jàng — extras : question WhatsApp, « À revoir aujourd'hui », taille du texte rapide */
(function(){
/* ---------- 1. WhatsApp : la question d'abord ---------- */
window.waBtn=function(){return `<button class="btn block" style="background:#25D366;color:#fff" onclick="waAsk()">💬 Écrire au PDG sur WhatsApp</button>`};
window.waAsk=function(){
  sheet(`<h3>Écrire au PDG sur WhatsApp</h3><p class="muted">Écris ta question ici. WhatsApp s'ouvrira avec ton message déjà prêt : tu n'auras plus qu'à l'envoyer.</p>
  <textarea id="waQ" class="input" rows="4" maxlength="800" placeholder="Ex. : Je ne comprends pas le théorème de Thalès, exercice 2 de la leçon…" oninput="document.getElementById('waGo').disabled=this.value.trim().length<4"></textarea>
  <div class="spacer"></div><button id="waGo" class="btn block" style="background:#25D366;color:#fff" disabled onclick="waGo()">Ouvrir WhatsApp</button>
  <div class="spacer" style="height:8px"></div><button class="btn ghost block" onclick="closeSheet();openV('msgs')">✉️ Ou écrire dans l'appli (réponse ici)</button>`);
  setTimeout(()=>{const t=document.getElementById('waQ');t&&t.focus()},150);
};
window.waGo=function(){
  const q=(document.getElementById('waQ')||{}).value||'';if(q.trim().length<4)return;
  const n=S.student&&S.student.niveau;
  const txt='Bonjour, je vous écris depuis Sunu Jàng'+(n?' (je suis en '+n+')':'')+'.\n\n'+q.trim();
  window.open('https://wa.me/393896163650?text='+encodeURIComponent(txt),'_blank','noopener');closeSheet();
};

/* ---------- 2. À revoir aujourd'hui (répétition espacée) ---------- */
const day=(d=0)=>{const t=new Date();t.setDate(t.getDate()+d);return t.getFullYear()+'-'+String(t.getMonth()+1).padStart(2,'0')+'-'+String(t.getDate()).padStart(2,'0')};
const GAP=[1,3,7];
const RV=()=>{if(!Array.isArray(S.revoir))S.revoir=[];return S.revoir};
window.rvDue=()=>RV().filter(x=>x.due<=day());
function rvRecord(q,v){
  if(!q||!q.q||v.defi)return;const L=RV();const i=L.findIndex(x=>x.q===q.q);
  if(v.revoir){
    if(i<0)return;const it=L[i];
    if(q.ok){it.step=(it.step||0)+1;if(it.step>=GAP.length)L.splice(i,1);else it.due=day(GAP[it.step])}
    else{it.step=0;it.due=day(1)}
  }else if(!q.ok){
    const it={q:q.q,c:q.c,a:q.a,e:q.e,s:q.s,step:0,due:day(1),at:day()};
    if(i>=0)L[i]=it;else L.push(it);
    if(L.length>200)L.splice(0,L.length-200);
  }
  try{save()}catch(e){}
}
const _ans=window.answer;
window.answer=function(i){const v=S.view;const q=v&&v.qs&&v.qs[v.i];_ans.apply(this,arguments);try{rvRecord(q,v)}catch(e){}};
window.startRevoir=function(){
  const due=rvDue().sort(()=>Math.random()-.5).slice(0,10);
  if(!due.length){toast('Rien à revoir aujourd\'hui. Bravo !');return}
  const qs=due.map(x=>mkQ([x.q,x.c,x.a,x.e,x.s,null]));
  if(!(S.view&&S.view.name==='quiz'))pushView();
  S.view={name:'quiz',fn:VIEWS.quiz,hideNav:true,qs,i:0,score:0,picked:null,cy:stCycle(),subj:'__revoir',label:'À revoir aujourd\'hui',revoir:true};
  render();scrollTo(0,0);
};
const _sq=window.startQuiz;
window.startQuiz=function(cy,subj,n){if(subj==='__revoir')return startRevoir();return _sq.apply(this,arguments)};
function rvCard(){
  const n=rvDue().length,tot=RV().length;
  if(!n)return '';
  return `<button class="card row rv-card" onclick="startRevoir()"><div class="rv-ic">🔁</div><div class="grow" style="text-align:left"><b>À revoir aujourd'hui : ${n} question${n>1?'s':''}</b><div class="muted" style="font-size:.88rem">Les questions que tu as ratées reviennent pour que tu les retiennes vraiment.</div></div>${I('chev',18)}</button>`;
}
window.rvCard=rvCard;
const inj=f=>function(){const h=f.apply(this,arguments);const c=rvCard();if(!c)return h;const k=h.indexOf('</section>');return k<0?c+h:h.slice(0,k+10)+c+h.slice(k+10)};
try{ROLES.student.tabs.forEach(t=>{if(t.id==='home'||t.id==='quiz')t.fn=inj(t.fn)})}catch(e){}

/* ---------- 3. Taille du texte : bouton rapide ---------- */
const FS=[.9,1,1.15,1.3];
window.fsNext=function(){const i=FS.indexOf(+S.fs||1);S.fs=FS[(i+1)%FS.length];save();render();toast('Taille du texte : '+['petite','normale','grande','très grande'][FS.indexOf(S.fs)])};
const _les=VIEWS.lesson;
if(typeof _les==='function')VIEWS.lesson=function(v){let h=_les.apply(this,arguments);return h.replace('<div class="row" style="margin:4px 0 6px">','<div class="row" style="margin:4px 0 6px"><button class="speak fsq" onclick="fsNext()" aria-label="Changer la taille du texte" title="Taille du texte">Aa</button>')};

const css=document.createElement('style');css.textContent=`.rv-card{width:100%;margin-top:12px;border:2px solid var(--mango,#F5A623);background:linear-gradient(135deg,#FFF7E6,#fff)}.rv-ic{font-size:1.6rem;width:44px;height:44px;border-radius:14px;background:var(--mango,#F5A623);display:grid;place-items:center}.fsq{margin-right:6px;font-weight:800;min-width:44px;justify-content:center}`;
document.head.appendChild(css);
})();
