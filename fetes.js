/* Sunu Jàng — carte de l'accueil élève : « Joyeuses fêtes » jusqu'au 31 décembre, puis « Bonne année 2027 » du 1er au 7 janvier (minuit au Sénégal = 00:00 GMT). */
(function(){
const NY=Date.UTC(2027,0,1,0,0,0),FIN=Date.UTC(2027,0,8,0,0,0);
const isNY=()=>Date.now()>=NY;
const KEY=()=>isNY()?'sj_ny27':'sj_fetes26';
function on(){const n=Date.now();if(n>=FIN)return false;try{return localStorage.getItem(KEY())!=='1'}catch(e){return true}}
window.fetesClose=function(){try{localStorage.setItem(KEY(),'1')}catch(e){}const c=document.getElementById('fetes');if(c)c.remove()};
const css=document.createElement('style');css.textContent='@keyframes fetC{0%{transform:translateY(-20px) rotate(0)}100%{transform:translateY(230px) rotate(540deg)}}#fetes i.cf{position:absolute;top:-12px;width:8px;height:5px;border-radius:2px;animation:fetC linear infinite;opacity:.9}';document.head.appendChild(css);
function conf(){const C=['#F4A62A','#fff','#56D696','#FF785A','#FAD878'];let h='';for(let i=0;i<16;i++)h+=`<i class="cf" style="left:${(i*6.3+3)%100}%;background:${C[i%5]};animation-duration:${2.6+(i%5)*.5}s;animation-delay:-${(i*.37)%3}s"></i>`;return h}
function card(){const st=S.student||{},u=S.user||{};const p=(st.prenom||u.prenom||'').split(' ')[0];
 const x=`<button onclick="fetesClose()" aria-label="Fermer" style="position:absolute;top:8px;right:10px;background:none;border:0;color:#fff;font-size:22px;opacity:.75;z-index:2">×</button>`;
 if(!isNY())return `<div id="fetes" style="position:relative;margin:12px 0;padding:18px 18px 16px;border-radius:22px;color:#fff;background:linear-gradient(135deg,#0E5A47,#13795d 60%,#B26B00);box-shadow:0 8px 24px rgba(14,90,71,.25);overflow:hidden">${x}
 <div style="font-size:28px;line-height:1">🎉✨</div><b style="display:block;font-size:19px;margin:8px 0 4px">Joyeuses fêtes${p?', '+esc(p):''} !</b>
 <div style="font-size:14.5px;opacity:.95;line-height:1.45">Toute l'équipe Sunu Jàng te souhaite de bonnes fêtes. Profite des vacances, et révise juste <b style="color:#FFD27A">10 minutes par jour</b> pour garder le rythme 💪</div></div>`;
 return `<div id="fetes" style="position:relative;margin:12px 0;padding:20px 18px 18px;border-radius:24px;color:#fff;background:linear-gradient(160deg,#0B2A22,#0E5A47 55%,#1c7a5f);box-shadow:0 10px 28px rgba(14,90,71,.3);overflow:hidden">${conf()}${x}
 <div style="position:relative;font-size:30px;line-height:1">🎆🎉</div>
 <div style="position:relative;font-size:13px;letter-spacing:.08em;text-transform:uppercase;color:#A0E6BE;margin-top:8px;font-weight:700">Dewenati !</div>
 <b style="position:relative;display:block;font-size:22px;margin:2px 0 6px">Bonne année 2027${p?', '+esc(p):''} !</b>
 <div style="position:relative;font-size:14.5px;opacity:.95;line-height:1.45">Toute l'équipe Sunu Jàng te souhaite une année pleine de <b style="color:#FFD27A">réussite</b>, de santé et de paix. Que 2027 soit l'année de ton CFEE, ton BFEM ou ton Bac 💪</div>
 <button onclick="go('quiz')" style="position:relative;margin-top:14px;background:#F4A62A;color:#15201B;border:0;border-radius:99px;padding:11px 18px;font-weight:800;font-size:14.5px">🚀 Mon 1er quiz de 2027</button></div>`}
function hm(f){return function(){let h=f.apply(this,arguments);try{if(on()&&h.indexOf('id="fetes"')<0){const i=h.indexOf('</section>');if(i>=0)h=h.slice(0,i+10)+card()+h.slice(i+10)}}catch(e){}return h}}
window.__fetesWrap=function(){try{ROLES.student.tabs.forEach(t=>{if(t.id==='home'&&!t.fn.__fet){const g=hm(t.fn);g.__fet=1;t.fn=g}})}catch(e){}};
__fetesWrap();addEventListener('load',()=>{__fetesWrap();try{render()}catch(e){}});
// bascule automatique à minuit (heure du Sénégal) si l'appli est ouverte
const wait=NY-Date.now();if(wait>0&&wait<864e5)setTimeout(()=>{try{if(S.role==='student'&&S.tab==='home'&&!S.view)render()}catch(e){}},wait+1500);
try{render()}catch(e){}
})();
/* Rappels : proposés aussi après une leçon terminée ou le défi du jour (pushAsk ne redemande pas avant 3 jours). */
(function(){const _a=window.actDone;if(typeof _a!=='function')return;window.actDone=function(){const r=_a.apply(this,arguments);try{if(S.role==='student')setTimeout(()=>{try{if(!document.getElementById('scrim'))pushAsk()}catch(e){}},1800)}catch(e){}return r}})();
