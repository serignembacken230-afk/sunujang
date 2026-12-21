/* Sunu Jàng — mise en forme des leçons de langues (2e langue).
   Transforme le HTML d'une leçon en un format plus facile à lire :
   carte d'accueil « Dans cette leçon », vocabulaire en grandes cartes à toucher pour écouter,
   conjugaisons avec les terminaisons en couleur, et « À retenir » à la fin. */
(function(){
const PRON=/^(yo|tú|él|ella|usted|nosotros|nosotras|vosotros|vosotras|ellos|ellas|ustedes|eu|tu|ele|ela|você|nós|eles|elas|vocês|io|lui|lei|noi|voi|loro)\b/i;
const AR_PRON=/^(أَنَا|أَنْتَ|أَنْتِ|هُوَ|هِيَ|نَحْنُ|أَنْتُمْ|هُمْ)/;
const txt=e=>(e.textContent||'').trim();
function prefix(a){if(!a.length)return '';let p=a[0];for(const s of a){let i=0;while(i<p.length&&i<s.length&&p[i]===s[i])i++;p=p.slice(0,i)}return p}
function conj(tb){tb.classList.add('conj');const rows=[...tb.querySelectorAll('tr')].filter(r=>r.querySelector('td'));
 const n=rows[0]?rows[0].children.length:0;
 for(let j=1;j<n;j++){const sp=rows.map(r=>r.children[j]&&r.children[j].querySelector('.say')).filter(Boolean);
  if(sp.length<3||sp.some(s=>/\s|\//.test(txt(s))))continue;
  const p=prefix(sp.map(txt));if(p.length<2)continue;
  sp.forEach(s=>{const t=txt(s);if(t.length>p.length)s.innerHTML=t.slice(0,p.length)+'<b class="end">'+t.slice(p.length)+'</b>'})}}
function tiles(tb){const head=[...tb.querySelectorAll('tr:first-child th')].map(txt);const rows=[...tb.querySelectorAll('tr')].filter(r=>r.querySelector('td'));
 const g=document.createElement('div');g.className='vgrid'+(rows[0]&&rows[0].children.length>2?' v3':'');
 rows.forEach(r=>{const c=[...r.children];const d=document.createElement('div');d.className='vc';
  d.innerHTML=`<div class="vw">${c[0].innerHTML}</div>`+c.slice(1).map((x,k)=>`<div class="vt">${head[k+1]&&c.length>2?`<small>${head[k+1]} : </small>`:''}${x.innerHTML}</div>`).join('');
  if(d.querySelector('.say'))d.insertAdjacentHTML('afterbegin','<span class="vs" aria-hidden="true">🔊</span>');g.appendChild(d)});
 tb.replaceWith(g)}

window.LV2FMT=function(html,title,flag,G){try{
 const t=document.createElement('template');t.innerHTML=html;const R=t.content;
 // 1. tableaux
 R.querySelectorAll('table').forEach(tb=>{const rows=[...tb.querySelectorAll('tr')].filter(r=>r.querySelector('td'));if(!rows.length)return;
  const h0=(tb.querySelector('th')||{}).textContent||'';const f0=txt(rows[0].children[0]);
  const isConj=h0==='Pronom'||h0===''&&rows[0].children.length>2&&(PRON.test(f0)||AR_PRON.test(f0))||PRON.test(f0)&&rows.length>=5||AR_PRON.test(f0)&&rows.length>=5;
  const firstSay=rows.every(r=>r.children[0]&&r.children[0].querySelector('.say'));
  if(isConj)conj(tb);else if(firstSay&&rows[0].children.length<=4&&!/Question/.test(h0))tiles(tb);else tb.classList.add('lvt')});
 // 1b. un titre avant chaque bloc qui n'en a pas (une idée par carte)
 const lab=e=>e.matches('table.conj')?'🔤 La conjugaison':e.matches('.vgrid')?'📚 Les mots à connaître':e.matches('table')?'📋 Le tableau':e.matches('.box')?'💬 Un exemple':e.matches('p')?'📖 À savoir':'';
 [...R.children].forEach(e=>{if(e.matches('.ess,.exo,h3,h4,.warn,.lv-hero'))return;const pv=e.previousElementSibling;if(pv&&pv.matches('h3,h4'))return;if(e.matches('p')&&pv&&pv.matches('p'))return;const l=lab(e);if(l){const h=document.createElement('h4');h.textContent=l;e.before(h)}});
 R.querySelectorAll('table.conj').forEach(tb=>{const w=document.createElement('div');w.className='conjw';tb.before(w);w.appendChild(tb)});
 // 2. « L'essentiel » devient « À retenir », à la fin
 const ess=R.querySelector('.ess');let goals=[];
 R.querySelectorAll('h4').forEach(h=>{if(!/^[📚🔤📋💬📖]/u.test(txt(h)))goals.push(txt(h).replace(/^\d+\.\s*/,''))});if(G&&G.length)goals=G;
 if(ess){const b=ess.querySelector('b');if(b)b.textContent='📌 À retenir';ess.remove()}
 // 3. carte d'accueil
 const hero=document.createElement('div');hero.className='lv-hero';
 if(!goals.length&&ess)goals=[...ess.querySelectorAll('li')].slice(0,3).map(li=>txt(li).split(/[:.]/)[0]);
 hero.innerHTML=`<div class="lv-flag">${flag||'🌍'}</div><div class="lv-k">Dans cette leçon, tu vas apprendre :</div><ul class="lv-goals">${goals.slice(0,4).map(g=>`<li>${g}</li>`).join('')}</ul><div class="lv-tip">🔊 Touche un mot ou une carte pour l’entendre.</div>`;
 R.prepend(hero);
 R.querySelectorAll('p.muted').forEach(p=>{if(/Touche un mot/.test(p.textContent))p.remove()});
 if(ess){const ex=R.querySelector('.exo');if(ex)ex.before(ess);else R.appendChild(ess)}
 const d=document.createElement('div');d.appendChild(R);return d.innerHTML}catch(e){return html}};
})();
