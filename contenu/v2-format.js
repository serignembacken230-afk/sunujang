/* Sunu Jàng — Format de leçon v2 (« L'essentiel », étapes, questions « À toi ! »).
   Outils partagés par les fichiers contenu/v2-*.js. */
(function(){
const ar=s=>String(s).replace(/"/g,'&quot;');
const F={
 ess:(a,lab)=>`<div class="ess"><b>${lab||"L'essentiel en 30 secondes"}</b><ul>${a.map(x=>`<li>${x}</li>`).join('')}</ul></div>`,
 p:t=>`<p>${t}</p>`,
 h:t=>`<h4>${t}</h4>`,
 st:a=>`<div class="steps">${a.map(([h,t])=>`<div><b class="h">${h}</b>${t||''}</div>`).join('')}</div>`,
 q:(q,opts,ok,expl)=>`<div class="qcm"><p>${q}</p>${opts.map((o,i)=>`<button class="qo" data-ok="${i===ok?1:0}">${o}</button>`).join('')}<div class="qx" data-t="${ar(expl||'')}"></div></div>`,
 x:(q,a)=>`<div class="exo"><p>${q}</p><details><summary>Voir la correction</summary><p>${a}</p></details></div>`,
 def:t=>`<div class="def">${t}</div>`,
 box:t=>`<div class="box">${t}</div>`,
 ex:t=>`<div class="ex">${t}</div>`,
 meth:t=>`<div class="meth">${t}</div>`,
 warn:t=>`<div class="warn">${t}</div>`,
 info:t=>`<div class="info">${t}</div>`,
 fig:(svg,cap)=>`<div class="fig">${svg}${cap?`<figcaption>${cap}</figcaption>`:''}</div>`,
 fr:(a,b)=>`<span class="fr"><i>${a}</i><i>${b}</i></span>`,
 T:(rows,head)=>`<table class="table">${head?`<tr>${head.map(c=>`<th>${c}</th>`).join('')}</tr>`:''}${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</table>`,
 // build(clé, [[titre, html], …], banque) → objet SJ_CONTENT (remplace chapitres + leçons, ajoute les questions)
 build:(key,list,bank)=>{const o={override:true,chapters:{[key]:list.map(l=>l[0])},lessons:{},bankAdd:{}};
  const nb=t=>t.split(/(<[^>]*>)/).map(z=>z[0]==='<'?z:z.replace(/(\d) (?=\d{3}(?!\d))/g,'$1\u00a0')).join('');
  list.forEach(([t,h],i)=>{h=nb(nb(h));o.lessons[key+'|'+i]={dur:Math.max(4,Math.round(h.replace(/<[^>]+>/g,'').length/170)),html:h}});
  if(bank)o.bankAdd[key]=bank.map(b=>[nb(nb(b[0])),b[1].map(z=>nb(nb(z))),b[2],nb(nb(b[3]))]);return o}
};
// aug(o) : garde le contenu de l'ancienne leçon (si elle existe) entre « L'essentiel » et les questions
F.aug=o=>{const all=window.SJ_CONTENT||[];for(const k in o.lessons){let old=null;for(let j=all.length-1;j>=0;j--){const c=all[j];if(c!==o&&c.lessons&&c.lessons[k]&&!/class="ess"/.test(c.lessons[k].html)){old=c.lessons[k].html;break}}
  if(!old)continue;const h=o.lessons[k].html;const m=h.match(/^(<div class="ess">[\s\S]*?<\/ul><\/div>)([\s\S]*)$/);if(!m)continue;
  const html=m[1]+old+m[2];o.lessons[k]={dur:Math.max(4,Math.round(html.replace(/<[^>]+>/g,'').length/170)),html}}return o};
window.SJF=F;
})();
