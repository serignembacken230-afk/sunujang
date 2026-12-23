/* Sunu Jàng — carte « Joyeuses fêtes » sur l'accueil élève, du 23 décembre au 3 janvier (disparaît seule). */
(function(){
const FIN=new Date('2027-01-04T00:00:00');
function on(){try{return new Date()<FIN&&localStorage.getItem('sj_fetes26')!=='1'}catch(e){return new Date()<FIN}}
window.fetesClose=function(){try{localStorage.setItem('sj_fetes26','1')}catch(e){}const c=document.getElementById('fetes');if(c)c.remove()};
function card(){const st=S.student||{},u=S.user||{};const p=(st.prenom||u.prenom||'').split(' ')[0];const an=new Date().getFullYear()>=2027;
 return `<div id="fetes" style="position:relative;margin:12px 0;padding:18px 18px 16px;border-radius:22px;color:#fff;background:linear-gradient(135deg,#0E5A47,#13795d 60%,#B26B00);box-shadow:0 8px 24px rgba(14,90,71,.25);overflow:hidden">
 <button onclick="fetesClose()" aria-label="Fermer" style="position:absolute;top:8px;right:10px;background:none;border:0;color:#fff;font-size:20px;opacity:.7">×</button>
 <div style="font-size:28px;line-height:1">🎉✨</div>
 <b style="display:block;font-size:19px;margin:8px 0 4px">${an?'Bonne année 2027':'Joyeuses fêtes'}${p?', '+esc(p):''} !</b>
 <div style="font-size:14.5px;opacity:.95;line-height:1.45">Toute l'équipe Sunu Jàng te souhaite de bonnes fêtes. Profite des vacances, et révise juste <b style="color:#FFD27A">10 minutes par jour</b> pour garder le rythme 💪</div></div>`}
function hm(f){return function(){let h=f.apply(this,arguments);try{if(on()){const i=h.indexOf('</section>');if(i>=0)h=h.slice(0,i+10)+card()+h.slice(i+10)}}catch(e){}return h}}
try{ROLES.student.tabs.forEach(t=>{if(t.id==='home')t.fn=hm(t.fn)})}catch(e){}
try{render()}catch(e){}
})();
/* Rappels : proposés aussi après une leçon terminée ou le défi du jour (pushAsk ne redemande pas avant 3 jours). */
(function(){const _a=window.actDone;if(typeof _a!=='function')return;window.actDone=function(){const r=_a.apply(this,arguments);try{if(S.role==='student')setTimeout(()=>{try{if(!document.getElementById('scrim'))pushAsk()}catch(e){}},1800)}catch(e){}return r}})();
