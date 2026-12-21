/* Sunu Jàng — nouveau design des leçons, style « manuel scolaire » :
   en-tête à la couleur de la matière, sommaire « Dans cette leçon », parties numérotées,
   schémas dessinés (window.SJ_FIG), « À retenir » à la fin. Une seule page qu'on fait défiler. */
(function(){
if(typeof VIEWS==='undefined'||!VIEWS.lesson)return;
const css=document.createElement('style');
css.textContent=`
.mh{border-radius:20px;padding:16px 16px 14px;margin:0 0 12px;background:var(--card);border:1.5px solid var(--line);border-top:6px solid var(--sc)}
.mh-k{display:flex;gap:8px;align-items:center;font-size:.85rem;color:var(--sc);font-weight:700}
.mh-k .mono{flex:none}
.mh-t{font-family:var(--display);font-size:1.45rem;line-height:1.22;margin:10px 0 12px}
.mh-tools{display:flex;gap:6px;flex-wrap:wrap;align-items:center}
.mh-toc{background:var(--card);border:1.5px solid var(--line);border-radius:18px;padding:8px 10px;margin:0 0 12px}
.mh-tk{font-size:.8rem;font-weight:800;letter-spacing:.04em;text-transform:uppercase;color:var(--ink-3);padding:6px 6px 2px}
.mh-toc button{display:flex;width:100%;text-align:left;gap:10px;align-items:center;padding:10px 6px;border:0;border-top:1px solid var(--line);background:none;font:inherit;font-weight:600;color:var(--ink);cursor:pointer}
.mh-toc button:first-of-type{border-top:0}
.mh-toc button b{min-width:26px;height:26px;border-radius:50%;background:var(--sc);color:#fff;font-size:.85rem;display:flex;align-items:center;justify-content:center}
.lesson.manuel{padding-top:6px}
.lesson.manuel .ms{padding:2px 0 14px;scroll-margin-top:80px}
.lesson.manuel .ms+.ms{border-top:1.5px dashed var(--line)}
.lesson.manuel .ms-h{display:flex;gap:10px;align-items:center;margin:18px 0 10px}
.lesson.manuel .ms-n{flex:none;width:34px;height:34px;border-radius:50%;background:var(--sc);color:#fff;font-weight:800;display:flex;align-items:center;justify-content:center;font-size:1rem}
.lesson.manuel .ms-h h4{margin:0;border:0;padding:0;font-size:1.22rem;line-height:1.25}
.lesson.manuel .lv-hero{display:none}
figure.sjfig{margin:14px 0 8px;border:1.5px solid var(--line);border-radius:18px;padding:10px 8px 8px;background:var(--paper,#fff)}
figure.sjfig svg{width:100%;height:auto;display:block;color:var(--ink)}
figure.sjfig figcaption{font-size:.82rem;color:var(--ink-3);text-align:center;margin-top:6px}
figure.sjfig text{font-family:var(--body,system-ui),sans-serif}
.retiens{border-radius:18px;padding:14px 16px 12px;margin-top:18px;background:#FFF4D6;border:1.5px solid #F2C14E;color:#4a3300}
.retiens .rt-h{font-family:var(--display);font-weight:800;font-size:1.1rem;margin-bottom:4px}
.retiens ul{margin:0;padding-left:20px}.retiens li{margin-top:8px}
.retiens .say{border-bottom-color:#b07900}
@media (prefers-color-scheme:dark){.retiens{background:#3a2e10;color:#ffe9b0;border-color:#7a5a12}}
`;
document.head.appendChild(css);

const ORIG=VIEWS.lesson;
const txt=e=>(e.textContent||'').trim();
function figFor(s,title,niveau){const F=window.SJ_FIG||[];for(const f of F){if(f.s&&!f.s.test(s))continue;if(f.not&&f.not.test(title))continue;if(f.re.test(title))return f}return null}

VIEWS.lesson=function(v){
 try{
  if(typeof isArL==='function'&&isArL(v.s))return ORIG.apply(this,arguments);
  const k=chKey(v.cy,v.s)+'|'+v.i;const L=LESSONS[k];const chs=CHAPTERS[chKey(v.cy,v.s)]||[];const title=chs[v.i];
  if(!title||!L)return ORIG.apply(this,arguments);
  const parts=String(title).split(' · ');const pre=parts.length>1?parts[0]:'Chapitre '+(v.i+1);const name=parts.length>1?parts.slice(1).join(' · '):title;
  const col=(SUBJ[v.s]||[])[1]||'var(--baobab)';
  const tp=document.createElement('template');tp.innerHTML=splitDisplays(L.html);const R=tp.content;
  R.querySelectorAll('.lv-hero').forEach(e=>e.remove());
  const ess=[...R.children].find(e=>e.matches('.ess'));if(ess)ess.remove();
  const secs=[];const toc=[];let cur=null;
  [...R.childNodes].forEach(n=>{
   if(n.nodeType===1&&n.matches('h4')){const t=txt(n).replace(/^\d+\s*[.)–-]\s*/,'');toc.push(t);cur=document.createElement('section');cur.className='ms';cur.id='ms'+toc.length;
    cur.innerHTML=`<div class="ms-h"><span class="ms-n">${toc.length}</span><h4>${esc(t)}</h4></div>`;secs.push(cur);return}
   if(n.nodeType===3&&!n.textContent.trim())return;
   if(!cur){cur=document.createElement('section');cur.className='ms ms0';secs.push(cur)}
   cur.appendChild(n)});
  const f=R.querySelector('svg,img,.fig')?null:figFor(v.s,String(title),S.student&&S.student.niveau);
  if(f){const fg=document.createElement('figure');fg.className='sjfig';fg.innerHTML=f.svg+(f.cap?`<figcaption>${f.cap}</figcaption>`:'');
   const tgt=secs.find(s=>!s.classList.contains('ms0'))||secs[0];if(tgt){const h=tgt.querySelector('.ms-h');const first=h?h.nextElementSibling:tgt.firstElementChild;if(first&&first.nextSibling)first.after(fg);else tgt.appendChild(fg)}}
  const box=document.createElement('div');secs.forEach(s=>box.appendChild(s));
  let ret='';if(ess){const ul=ess.querySelector('ul,ol');ret=`<div class="retiens"><div class="rt-h">📌 À retenir</div>${ul?ul.outerHTML:ess.innerHTML}</div>`}
  const lv=S.student?S.student.niveau:'';
  return backbar(v.s,lv)+`<div class="mh" style="--sc:${col}"><div class="mh-k">${mono(v.s,30)}<span>${esc(v.s)} · ${esc(lv)} · ${esc(pre)}</span></div><h2 class="mh-t">${name}</h2>
  <div class="mh-tools"><button class="speak fsq" onclick="fsNext()" aria-label="Taille du texte">Aa</button><button class="speak" onclick="speak(lessonText())">${I('volume')}${t('listen')}</button><button class="speak" onclick="fiche('${v.cy}','${esc(v.s)}',${v.i})">📄 Fiche PDF</button><span class="muted">⏱ ${L.dur} min</span></div></div>
  ${toc.length>1?`<div class="mh-toc" style="--sc:${col}"><div class="mh-tk">Dans cette leçon</div>${toc.map((t,i)=>`<button onclick="var e=document.getElementById('ms${i+1}');if(e)e.scrollIntoView({behavior:'smooth',block:'start'})"><b>${i+1}</b><span>${esc(t)}</span></button>`).join('')}</div>`:''}
  <article class="card lesson manuel" style="--sc:${col}">${box.innerHTML}${ret}</article><div class="spacer"></div>
  <div class="card row" style="background:var(--baobab);color:#fff;border:0">${mono(v.s)}<div class="grow"><b>Teste-toi : quiz de 5 questions</b><div style="opacity:.85;font-size:.9rem">Vérifie que tu as compris · +points</div></div><button class="btn small mango" onclick="startQuiz('${v.cy}','${esc(v.s)}',5)">Go</button></div><div class="spacer"></div>
  <div class="btns"><button class="btn" onclick="S.student.done['${k}']=1;S.student.points+=10;actDone();save();toast('Leçon terminée : +10 points');back()">${I('check',20)}J'ai compris · +10 points</button></div>`;
 }catch(e){return ORIG.apply(this,arguments)}
};
})();
