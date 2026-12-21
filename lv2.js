/* Sunu Jàng — deuxième langue (LV2) : choix dans le profil, matière ajoutée à partir de la 4e,
   lecture à voix haute des mots (espagnol, arabe…). */
(function(){
if(typeof S==='undefined')return;
const LV2=[['Espagnol','🇪🇸 Espagnol'],['Arabe LV2','🌙 Arabe'],['Portugais','🇵🇹 Portugais'],['Italien','🇮🇹 Italien'],['Allemand','🇩🇪 Allemand (bientôt)']];
try{SUBJ['Espagnol']=['Es','#C8102E'];SUBJ['Arabe LV2']=['ع','#7A3E6B'];SUBJ['Portugais']=['Pt','#046A38'];SUBJ['Italien']=['It','#008C45'];SUBJ['Allemand']=['De','#444']}catch(e){}
const st=()=>S.student||{};
const ok=lv=>['4e','3e','2nde','1ère','Tle'].includes(lv);
const has=(lv,s)=>!!(CHAPTERS[lv+'|'+s]&&CHAPTERS[lv+'|'+s].length);

const _sf=window.subjectsFor;
window.subjectsFor=function(cy,fil){const r=_sf.apply(this,arguments);try{const s=st();
 if(fil!=='fa'&&s.lv2&&(cy==='moyen'||cy==='lycee')&&levelOf(s.niveau).cycle===cy&&has(s.niveau,s.lv2)&&!r.includes(s.lv2))return [...r,s.lv2]}catch(e){}return r};

/* choix dans le profil */
const _sp=window.sheetProfil;
window.sheetProfil=function(){_sp.apply(this,arguments);try{const s=st();if(s.fil==='fa')return;const b=document.querySelector('.sheet .btn.block[onclick^="profilSave"]');if(!b)return;
 const d=document.createElement('div');d.innerHTML=`<label class="f" for="mpL">Ma 2e langue (à partir de la 4e)</label><select class="input" id="mpL"><option value="">Aucune</option>${LV2.map(([k,l])=>`<option value="${k}" ${s.lv2===k?'selected':''}>${l}</option>`).join('')}</select>`;
 b.parentNode.insertBefore(d,b.previousElementSibling&&b.previousElementSibling.classList.contains('spacer')?b.previousElementSibling:b)}catch(e){}};
const _ps=window.profilSave;
window.profilSave=function(){const el=document.getElementById('mpL');const v=el?el.value:undefined;const r=_ps.apply(this,arguments);if(v!==undefined){S.student.lv2=v||null;save();render()}return r};

window.lv2Pick=function(){const s=st();sheet(`<h3>🌍 Ta deuxième langue</h3><p class="muted">Choisis la langue que tu étudies au collège ou au lycée. Elle s’ajoutera à tes matières.</p><div class="list" style="margin-top:10px">${LV2.map(([k,l])=>{const dispo=has(s.niveau,k)||has('4e',k);return `<button class="item" ${dispo?`onclick="lv2Set('${k}')"`:'disabled style="opacity:.55"'}><div class="grow"><div class="t">${l}</div>${dispo?'':'<div class="muted">En préparation</div>'}</div>${s.lv2===k?'✅':''}</button>`}).join('')}<button class="item" onclick="lv2Set('')"><div class="grow"><div class="t">Je n’ai pas de 2e langue</div></div></button></div>`)};
window.lv2Set=function(k){S.student.lv2=k||null;S.student.lv2ask=1;save();closeSheet();render();if(k){const s=st();toast(has(s.niveau,k)?'2e langue ajoutée à tes matières ✅':'Enregistré ! Les leçons de ta classe arrivent bientôt.')}};
function lv2Card(){const s=st();if(!s||s.fil==='fa'||!ok(s.niveau)||s.lv2||s.lv2ask)return '';
 return `<button class="card row" style="width:100%;text-align:left" onclick="lv2Pick()"><div style="font-size:1.7rem">🌍</div><div class="grow"><b>Nouveau : ta 2e langue</b><div class="muted" style="font-size:.88rem">Espagnol, arabe, portugais ou italien : leçons, prononciation et quiz.</div></div>${I('chev',18)}</button>`}
try{ROLES.student.tabs.forEach(t=>{if(t.id==='home'){const f=t.fn;t.fn=function(){let h=f.apply(this,arguments);try{const c=lv2Card();if(c){const i=h.indexOf('<div class="sec-title">');h=i>=0?h.slice(0,i)+c+h.slice(i):h+c}}catch(e){}return h}}})}catch(e){}

/* lecture à voix haute des mots marqués « say » */
const st2=document.createElement('style');
st2.textContent=`.lv-hero{text-align:center;padding:10px 4px}.lv-flag{font-size:3.4rem;line-height:1.1}.lv-k{font-weight:700;color:var(--ink-2,#444);margin:10px 0 6px}.lv-goals{list-style:none;padding:0;margin:0 auto;max-width:330px;text-align:left}.lv-goals li{background:var(--baobab-soft,#e7f3ed);border-radius:14px;padding:10px 14px;margin:8px 0;font-weight:600;font-size:1.02rem}.lv-goals li:before{content:'✓ ';color:var(--baobab,#0e5a43);font-weight:800}.lv-tip{margin-top:14px;color:var(--ink-3,#777);font-size:.9rem}.vgrid{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:10px 0}.vgrid.v3{grid-template-columns:1fr 1fr}.vc{position:relative;background:var(--card,#fff);border:1.5px solid var(--line,#e6e6e6);border-radius:16px;padding:14px 12px 12px;cursor:pointer;transition:transform .12s}.vc:active{transform:scale(.97);border-color:var(--baobab,#0e5a43)}.vc .vs{position:absolute;top:6px;right:8px;font-size:.8rem;opacity:.55}.vc .vw{font-size:1.25rem;font-weight:800;color:var(--baobab,#0e5a43);line-height:1.3;margin-bottom:4px;word-break:break-word}.vc .vw .say{border-bottom:0}.vc .vt{font-size:.92rem;color:var(--ink-2,#444);line-height:1.35}.vc .vt small{color:var(--ink-3,#888)}.vc bdi.arw{font-size:1.6em}div.conjw{overflow-x:auto;margin:8px 0;-webkit-overflow-scrolling:touch}table.conj{min-width:100%;border-collapse:separate;border-spacing:0;border-radius:14px;overflow:hidden;border:1.5px solid var(--line,#e6e6e6)}table.conj th{background:var(--baobab,#0e5a43);color:#fff;padding:9px 8px;font-size:.85rem;white-space:nowrap}table.conj td{white-space:nowrap;padding:9px 8px;border-top:1px solid var(--line,#eee);font-size:1.05rem}table.conj tr:nth-child(even) td{background:var(--baobab-soft,#f1f8f4)}table.conj td:first-child{color:var(--ink-3,#777);font-size:.92rem}table.conj .end{color:#E07A00;font-weight:800}.lesson .lvt td,.lesson .lvt th{font-size:1rem}.say{cursor:pointer;border-bottom:1.5px dotted var(--baobab,#0e5a43);padding:0 1px}.say:active{background:var(--baobab-soft,#e5f2ec)}bdi.arw{display:inline;font-size:1.25em;line-height:1.9;font-family:'Amiri','Noto Naskh Arabic','Scheherazade New',serif}.pfdoc .say{border-bottom:0}.ess .say{border-bottom-color:rgba(255,255,255,.55)}`;
document.head.appendChild(st2);
function speakAs(txt,lang){try{const s=window.speechSynthesis;if(!s)return toast('Lecture vocale non disponible sur cet appareil','x');s.cancel();const u=new SpeechSynthesisUtterance(txt);u.lang=lang;u.rate=.85;const v=(s.getVoices()||[]).find(x=>x.lang&&x.lang.toLowerCase().startsWith(lang.slice(0,2)));if(v)u.voice=v;else if(lang.startsWith('ar'))toast('Installe la voix arabe dans les réglages du téléphone pour l’entendre');s.speak(u)}catch(e){}}
document.addEventListener('click',e=>{let t=e.target.closest&&e.target.closest('.say');if(!t){const c=e.target.closest&&e.target.closest('.vc');if(c)t=c.querySelector('.vw .say')||c.querySelector('.say')}if(!t)return;speakAs(t.textContent.replace(/[¿¡]/g,''),t.dataset.l||'es-ES')});
document.addEventListener('keydown',e=>{if(e.key!=='Enter')return;const t=e.target.closest&&e.target.closest('.say');if(t)speakAs(t.textContent,t.dataset.l||'es-ES')});
})();
