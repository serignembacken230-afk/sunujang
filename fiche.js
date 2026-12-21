/* Sunu Jàng — fiches de révision : affichées dans l'appli + vrai fichier PDF téléchargé.
   (window.print() ne marche pas dans l'appli installée sur Android : aperçu blanc et erreur.) */
(function(){
if(typeof S==='undefined')return;
const st=document.createElement('style');
st.textContent=`.pfdoc{background:#fff;color:#111;font:15px/1.5 system-ui,-apple-system,sans-serif;padding:18px;border-radius:14px}
.pfdoc h1{font-size:1.35rem;margin:4px 0 10px;color:#0e5a43}.pfdoc h2{font-size:1.1rem;margin:16px 0 6px;color:#0e5a43;border-bottom:2px solid #0e5a43;padding-bottom:2px}
.pfdoc h3,.pfdoc h4{color:#111;margin:10px 0 4px}.pfdoc .ess,.pfdoc .def,.pfdoc .meth,.pfdoc .warn,.pfdoc .box,.pfdoc .info{border:1px solid #bbb;border-radius:8px;padding:6px 10px;margin:6px 0;background:#fff;color:#111}
.pfdoc .ess{background:#eef7f1}.pfdoc .pf-head{font-size:.78rem;color:#555;border-bottom:1px solid #ccc;padding-bottom:4px}.pfdoc .pf-foot{margin-top:16px;font-size:.72rem;color:#777;text-align:center}
.pfdoc ol,.pfdoc ul{padding-left:22px;margin:4px 0}.pfdoc *{color:inherit}.pfdoc b,.pfdoc strong{color:#111}
.pfdoc .katex-display{overflow-x:auto;overflow-y:hidden}
.pfdoc table{border-collapse:collapse;width:100%;margin:6px 0;font-size:.92em}.pfdoc th,.pfdoc td{border:1px solid #bbb;padding:4px 6px;text-align:left;vertical-align:top}.pfdoc th{background:#eef7f1}
.pfdoc .ex{border-left:3px solid #f4a62a;padding:4px 10px;margin:6px 0;background:#fffaf0}.pfdoc p{margin:4px 0}.pfdoc h4{font-size:1rem}.pfdoc img,.pfdoc svg{max-width:100%;height:auto}`;
document.head.appendChild(st);

/* fiche complète : tout le cours de chaque leçon (titres, définitions, règles, tableaux, exemples),
   sans les exercices interactifs ni les QCM */
const KEEP='h3,h4,p,ul,ol,table,figure,.ess,.box,.def,.meth,.warn,.verse,.fig,.steps,.info,.ex';
window.ficheHtml=function(k){const L=LESSONS[k];if(!L)return '';const d=document.createElement('div');d.innerHTML=L.html;
 const out=[...d.children].filter(e=>e.matches(KEEP)&&!e.matches('.muted')).map(e=>{e.querySelectorAll('details,button,.qcm,.qx,audio,video,script').forEach(x=>x.remove());return e.outerHTML});
 return out.join('')};

const _fiche=window.fiche;
function build(cy,s,i){const ch=CHAPTERS[chKey(cy,s)]||[];const idx=i==null?ch.map((_,j)=>j):[i];
 const parts=idx.map(j=>{const h=ficheHtml(chKey(cy,s)+'|'+j);return h?`<section>${i==null?`<h2>${chTitle(ch[j])}</h2>`:''}${h}</section>`:''}).filter(Boolean);
 if(!parts.length)return null;const ar=isAr(s);
 return `<div class="pf-head"><b>Sunu Jàng</b> · Fiche de révision · ${esc(s)} · ${esc(S.student.niveau)}</div><h1>${i==null?'Toute la matière':chTitle(ch[i])}</h1><div${ar?' dir="rtl" lang="ar"':''}>${parts.join('')}</div><div class="pf-foot">sunujang.org — révise gratuitement du CI à la Terminale</div>`}
function math(el){try{if(window.renderMathInElement)renderMathInElement(el,{delimiters:[{left:'\\[',right:'\\]',display:true},{left:'\\(',right:'\\)',display:false}],throwOnError:false})}catch(e){}}

window.fiche=function(cy,s,i){
 if(!packOk(cy))return _fiche.apply(this,arguments);   // montre l'offre du Pack
 const html=build(cy,s,i);if(!html)return toast('Pas encore de fiche pour ce chapitre','x');
 const ch=CHAPTERS[chKey(cy,s)]||[];
 const name=('Sunu-Jang-fiche-'+s+'-'+S.student.niveau+(i==null?'':'-chapitre-'+(i+1))).normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^A-Za-z0-9-]+/g,'-')+'.pdf';
 openV('fiche',{html,file:name,t:i==null?'Fiche · '+s:'Fiche · '+String(ch[i]||'').replace(/<[^>]+>/g,'')});
};
VIEWS.fiche=v=>{setTimeout(()=>{const el=document.getElementById('pfView');if(el&&!el.dataset.mx){el.dataset.mx=1;math(el)}},30);
 return backbar('Fiche de révision',esc(v.t||''))+`<div class="btns" style="margin-bottom:12px"><button class="btn mango" id="pfDl" onclick="ficheDl()">📥 Télécharger le PDF</button><button class="btn ghost" onclick="fichePrint()">🖨️ Imprimer</button></div><div class="pfdoc" id="pfView">${v.html}</div><div class="spacer"></div><button class="btn block mango" onclick="ficheDl()">📥 Télécharger le PDF</button><p class="muted" style="font-size:.82rem;margin-top:8px;text-align:center">Le fichier PDF va dans tes Téléchargements. Tu peux aussi lire la fiche ici, même sans internet.</p>`};

let libP=null;
function lib(){if(window.html2pdf)return Promise.resolve();if(libP)return libP;
 libP=new Promise((ok,ko)=>{const sc=document.createElement('script');sc.src='vendor/html2pdf.bundle.min.js';sc.onload=ok;sc.onerror=()=>{libP=null;ko()};document.head.appendChild(sc)});return libP}
window.ficheDl=async function(){const v=S.view;if(!v||v.name!=='fiche')return;const b=document.getElementById('pfDl');if(b){b.disabled=true;b.textContent='⏳ Préparation du PDF…'}
 try{await lib();
  const wrap=document.createElement('div');wrap.style.cssText='position:fixed;left:-10000px;top:0';const box=document.createElement('div');box.className='pfdoc';box.style.cssText='width:720px;border-radius:0';box.innerHTML=v.html;wrap.appendChild(box);document.body.appendChild(wrap);math(box);
  await window.html2pdf().set({margin:[10,10,12,10],filename:v.file,image:{type:'jpeg',quality:.95},html2canvas:{scale:2,backgroundColor:'#ffffff',useCORS:true},jsPDF:{unit:'mm',format:'a4',orientation:'portrait'},pagebreak:{mode:['css','legacy'],avoid:['.ess','.def','.meth','.box','.ex','.warn','tr','li','p','h4']}}).from(box).save();
  wrap.remove();toast('PDF téléchargé ✅ Regarde dans tes Téléchargements')
 }catch(e){toast(navigator.onLine===false?'Connecte-toi à internet une fois pour télécharger le PDF':'Le téléchargement n\'a pas marché. Essaie « Imprimer ».','x')}
 if(b){b.disabled=false;b.textContent='📥 Télécharger le PDF'}};
window.fichePrint=function(){const v=S.view;if(!v)return;let el=document.getElementById('printFiche');if(!el){el=document.createElement('div');el.id='printFiche';document.body.appendChild(el)}
 el.innerHTML=v.html;math(el);document.body.classList.add('pf');setTimeout(()=>{try{window.print()}catch(e){}},300);setTimeout(()=>document.body.classList.remove('pf'),60000)};
})();
