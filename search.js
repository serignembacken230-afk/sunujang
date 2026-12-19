/* Sunu Jàng — barre de recherche dans les cours */
(function(){
const norm=t=>(t||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’'`]/g,' ').replace(/\s+/g,' ').trim();
const _t=document.createElement('template');
const strip=h=>{_t.innerHTML=(h||'').replace(/<(br|p|li|h\d|div|td|th|tr)\b/gi,' <$1');return (_t.content.textContent||'').replace(/\\[()\[\]]/g,'').replace(/\s+/g,' ').trim()};
let IDX=null,IDXK='';
function build(){
  const st=S.student,keep=st.niveau,fil=st.fil;const out=[];const seen={};
  try{
    LEVELS.forEach(l=>{
      st.niveau=l.id;
      subjectsFor(l.cycle,fil).forEach(s=>{
        const K=chKey(l.cycle,s);(CHAPTERS[K]||[]).forEach((t,i)=>{
          const L=LESSONS[K+'|'+i];const txt=L?strip(L.html):'';const title=strip(typeof chTitle==='function'?chTitle(t):t);
          const id=l.id+'|'+K+'|'+i;if(seen[id])return;seen[id]=1;
          out.push({lv:l.id,cy:l.cycle,s,i,title,txt,nt:norm(title),nx:norm(txt)});
        });
      });
    });
  }finally{st.niveau=keep}
  return out;
}
function snip(txt,q){
  const n=norm(txt);let p=n.indexOf(q[0]);if(p<0)return txt.slice(0,110)+'…';
  const a=Math.max(0,p-45);return (a?'…':'')+txt.slice(a,a+120)+'…';
}
window.srch=function(v){
  const box=document.getElementById('srch-res');if(!box)return;
  S.srchQ=v;const q=norm(v).split(' ').filter(w=>w.length>1);
  if(!q.length){box.innerHTML='';return}
  const k=S.student.niveau+'|'+S.student.serie+'|'+S.student.fil+'|'+Object.keys(LESSONS).length;
  if(!IDX||IDXK!==k){IDX=build();IDXK=k}
  const me=S.student.niveau;const res=[];
  for(const e of IDX){
    if(!q.every(w=>e.nt.includes(w)||e.nx.includes(w)))continue;
    const sc=(q.every(w=>e.nt.includes(w))?100:0)+(e.lv===me?50:0)-Math.abs(LEVELS.findIndex(l=>l.id===e.lv)-LEVELS.findIndex(l=>l.id===me));
    res.push([sc,e]);
  }
  res.sort((a,b)=>b[0]-a[0]);
  if(!res.length){box.innerHTML=`<div class="card srch-none"><b>Aucun résultat pour « ${esc(v)} »</b><p class="muted" style="margin:6px 0 10px">Essaie un autre mot, ou demande ce sujet au PDG : on l'ajoute vite !</p><button class="btn small" onclick="openV('msgs')">✉️ Demander ce sujet</button></div>`;return}
  const top=res.slice(0,25);
  box.innerHTML=`<div class="muted" style="margin:8px 2px">${res.length} résultat${res.length>1?'s':''}${res.length>25?' · les 25 meilleurs':''}</div><div class="list">`+top.map(([,e])=>{
    const other=e.lv!==me;
    const go=other?`S.student.niveau='${e.lv}';save();`:'';
    return `<button class="item" onclick="${go}openV('lesson',{cy:'${e.cy}',s:'${esc(e.s).replace(/'/g,"\\'")}',i:${e.i}})">${mono(e.s)}<div class="grow"><div class="t">${esc(e.title)}</div><div class="muted">${esc(subjLabel(e.s).replace(/<[^>]+>/g,''))} · <b style="${other?'color:var(--mango,#E08A00)':''}">${e.lv}</b>${e.txt?' · '+esc(snip(e.txt,q)):''}</div></div>${I('chev',18)}</button>`}).join('')+`</div>`;
};
const css=document.createElement('style');css.textContent=`.srch{position:relative;margin:4px 0 10px}.srch input{width:100%;box-sizing:border-box;padding:13px 44px 13px 44px;border-radius:16px;border:1.5px solid rgba(0,0,0,.12);font:inherit;font-size:1rem;background:var(--card,#fff);color:inherit}.srch input:focus{outline:none;border-color:var(--baobab,#0B5A43);box-shadow:0 0 0 3px rgba(11,90,67,.15)}.srch .ic{position:absolute;left:14px;top:50%;transform:translateY(-50%);opacity:.55;font-size:1.1rem}.srch .x{position:absolute;right:8px;top:50%;transform:translateY(-50%);border:0;background:none;font-size:1.2rem;opacity:.5;padding:6px;color:inherit}#srch-res .muted b{font-weight:700}#srch-res .item .muted{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}`;
document.head.appendChild(css);
window.srchBox=function(){const v=S.srchQ||'';return `<div class="srch"><span class="ic">🔍</span><input type="text" enterkeyhint="search" placeholder="Rechercher une leçon : Thalès, racine, verbe…" value="${esc(v)}" oninput="srch(this.value)" aria-label="Rechercher une leçon" autocomplete="off"><button class="x" onclick="S.srchQ='';this.previousElementSibling.value='';srch('')" aria-label="Effacer">✕</button></div><div id="srch-res"></div>`};
// relance la recherche après un rendu (retour depuis une leçon)
const _r=window.render;if(typeof _r==='function'){window.render=function(){const o=_r.apply(this,arguments);if(S&&S.srchQ&&document.getElementById('srch-res'))srch(S.srchQ);return o}}
})();
