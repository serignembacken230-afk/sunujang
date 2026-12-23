/* Sunu Jàng — Espace PDG : carte « Fidélité & revenus » (retour des élèves, vrais revenus, crédits, 30 jours). */
(function(){
if(typeof viewPdg!=='function')return;
const css=`.pfi .pg{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:6px 0 10px}
.pfi .pg>div{background:#F7F5F0;border-radius:14px;padding:10px 12px}.pfi .pg b{display:block;font-size:1.25rem}.pfi .pg small{color:var(--muted);font-size:.76rem;line-height:1.25;display:block}
.pfi .bars{display:flex;align-items:flex-end;gap:2px;height:90px;margin-top:6px}.pfi .bars i{flex:1;display:flex;flex-direction:column;justify-content:flex-end;height:100%}
.pfi .bars i span{display:block;border-radius:2px 2px 0 0}.pfi .lg{display:flex;gap:12px;font-size:.75rem;color:var(--muted);margin-top:6px}.pfi .lg span:before{content:"";display:inline-block;width:9px;height:9px;border-radius:3px;margin-right:4px;background:var(--c)}
.pfi .tip{font-size:.82rem;background:#FFF4D6;border-radius:12px;padding:9px 11px;margin-top:10px;line-height:1.4}`;
const s=document.createElement('style');s.textContent=css;document.head.appendChild(s);
const N=n=>Number(n||0).toLocaleString('fr-FR'),P=(a,b)=>b?Math.round(100*a/b):0;
function load(){if(PDG.d.fid!==undefined)return;PDG.d.fid=null;pdgCall('sj_admin_fidelite').then(r=>{PDG.d.fid=r;if(PDG.d.stats&&r){PDG.d.stats.revenus=r.revenus_f}render()}).catch(()=>{PDG.d.fid=false})}
function card(){load();const f=PDG.d.fid;if(!f)return `<div class="pcard pfi"><div class="ph"><b>🔁 Fidélité & revenus</b></div><p class="muted" style="margin:0">${f===false?'Impossible de charger.':'Chargement…'}</p></div>`;
 const pj=f.par_jour||[],mx=Math.max(1,...pj.map(d=>d.v));
 const bars=pj.map(d=>{const old=Math.max(0,d.v-d.n);return `<i title="${d.j} : ${d.v} visiteurs dont ${d.n} nouveaux"><span style="height:${100*d.n/mx}%;background:#F4A62A"></span><span style="height:${100*old/mx}%;background:#0F6B54"></span></i>`}).join('');
 const r1=P(f.retour_j1,f.cohorte),r7=P(f.retour_j7,f.cohorte);
 const tip=r7<30?`💡 Seuls ${r7} % des nouveaux reviennent dans la semaine. Le levier n°1 : les notifications de rappel et le défi du jour.`:`💡 Bonne fidélité : ${r7} % des nouveaux reviennent dans la semaine.`;
 return `<div class="pcard pfi"><div class="ph"><b>🔁 Fidélité & revenus</b><small>vrais chiffres</small></div>
 <div class="pg"><div><b>${N(f.auj_anciens)}</b><small>anciens élèves revenus aujourd'hui</small></div><div><b>${N(f.auj_nouveaux)}</b><small>nouveaux aujourd'hui</small></div>
 <div><b>${r1} %</b><small>reviennent le lendemain de leur 1re visite</small></div><div><b>${r7} %</b><small>reviennent dans les 7 jours</small></div>
 <div><b>${N(f.fideles_7j)}</b><small>fidèles : 3 jours ou plus cette semaine</small></div><div><b>${N(f.camp_revenus)}</b><small>sur ${N(f.camp_venus)} venus pendant la campagne, revenus ces 3 jours</small></div></div>
 <div class="ph" style="margin-top:4px"><b style="font-size:.9rem">30 derniers jours</b><small>visiteurs par jour</small></div><div class="bars">${bars}</div>
 <div class="lg"><span style="--c:#0F6B54">déjà venus</span><span style="--c:#F4A62A">nouveaux</span></div>
 <div class="pg" style="margin-top:12px"><div><b>${N(f.revenus_f)} F</b><small>encaissés (${N(f.ventes)} paiement(s) validé(s))</small></div><div><b>${N(f.credits_vendus)}</b><small>crédits vendus · ${N(f.credits_utilises)} utilisés · ${N(f.soldes)} en solde</small></div></div>
 ${f.refus?`<small class="muted">${N(f.refus)} demande(s) de paiement refusée(s) au total.</small>`:''}
 <div class="tip">${tip}</div></div>`}
const _v=viewPdg;
window.viewPdg=function(){let h=_v();try{if(PDG.code&&PDG.tab==='stats'&&PDG.d.stats){const k='<main class="pmain">',i=h.indexOf(k);if(i>=0){const j=h.indexOf('</div></div>',h.indexOf('☀️ Ta journée',i));const at=j>0&&h.indexOf('☀️ Ta journée',i)>0?h.indexOf('<div class="pcard"',j):i+k.length;h=h.slice(0,at>0?at:i+k.length)+card()+h.slice(at>0?at:i+k.length)}}}catch(e){}return h};
const _o=window.pdgOut;if(_o)window.pdgOut=function(){PDG.d.fid=undefined;return _o.apply(this,arguments)};
const _f=window.pdgFetch;if(_f)window.pdgFetch=function(force){if(force&&PDG.tab==='stats')PDG.d.fid=undefined;return _f.apply(this,arguments)};
})();
