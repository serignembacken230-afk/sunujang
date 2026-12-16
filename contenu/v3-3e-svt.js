/* Sunu Jàng — SVT 3e (BFEM) : programme officiel du Sénégal, 15 leçons avec schémas.
   Textes et schémas (SVG) réalisés pour Sunu Jàng. */
(function(){
const D={override:true,chapters:{},lessons:{},bank:{}};const K='3e|SVT';
const O=t=>`<div class="ess"><b>Dans cette leçon</b><ul>${t.map(x=>`<li>${x}</li>`).join('')}</ul></div>`;
const X=(q,a)=>`<div class="exo"><p><b>À toi :</b> ${q}</p><details><summary>Voir la correction</summary><p>${a}</p></details></div>`;
const T=(h,rows)=>`<table>${h?`<tr>${h.map(c=>`<th>${c}</th>`).join('')}</tr>`:''}${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const DEF=t=>`<div class="def">${t}</div>`, BOX=t=>`<div class="box">${t}</div>`, UL=a=>`<ul>${a.map(x=>`<li>${x}</li>`).join('')}</ul>`;
/* ---- petits outils de dessin ---- */
const FIG=(w,h,body,cap)=>`<figure style="margin:14px 0;text-align:center"><svg viewBox="0 0 ${w} ${h}" style="width:100%;max-width:${Math.min(w,560)}px;height:auto;background:#fbfaf5;border-radius:14px;border:1px solid #e6e2d6" font-family="system-ui,sans-serif" font-size="13">${body}</svg>${cap?`<figcaption style="font-size:.85rem;color:#5d6b64;margin-top:6px">${cap}</figcaption>`:''}</figure>`;
const t=(x,y,s,o={})=>`<text x="${x}" y="${y}" text-anchor="${o.a||'middle'}" font-size="${o.fs||13}" font-weight="${o.b?700:500}" fill="${o.c||'#1d2a24'}">${s}</text>`;
const ln=(x1,y1,x2,y2,c='#6b7a73',w=1.4,dash)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" ${dash?'stroke-dasharray="5 4"':''}/>`;
const ar=(x1,y1,x2,y2,c='#0b5a43',w=2.4)=>{const a=Math.atan2(y2-y1,x2-x1),L=10;return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}"/><polygon points="${x2},${y2} ${x2-L*Math.cos(a-0.4)},${y2-L*Math.sin(a-0.4)} ${x2-L*Math.cos(a+0.4)},${y2-L*Math.sin(a+0.4)}" fill="${c}"/>`};
const lab=(x,y,tx,ty,s,anchor)=>ln(x,y,tx,ty)+`<circle cx="${x}" cy="${y}" r="2.6" fill="#6b7a73"/>`+t(tx+(anchor==='end'?-4:anchor==='start'?4:0),ty+4,s,{a:anchor||'middle'});
const bx=(x,y,w,h,s,fill='#e8f3ee',c='#0b5a43',fs=13)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${fill}" stroke="${c}" stroke-width="1.6"/>`+s.split('|').map((z,i,a)=>t(x+w/2,y+h/2+5+(i-(a.length-1)/2)*16,z,{fs,b:i===0})).join('');
const L=[];const add=(ti,h)=>L.push([ti,h]);

/* ======================= Leçon 1 ======================= */
add("Leçon 1 · Le fonctionnement du système nerveux",
O(['Décrire le trajet du message nerveux','Comparer acte volontaire et acte réflexe','Connaître l\'hygiène du système nerveux'])+
`<h4>1. Du stimulus à la réponse</h4><p>Un <b>stimulus</b> (chaleur, piqûre, lumière, son) est capté par un <b>récepteur sensoriel</b> (peau, œil, oreille…). Le récepteur crée un <b>message nerveux</b> qui suit un <b>nerf sensitif</b> jusqu'à un <b>centre nerveux</b> (encéphale ou moelle épinière). Le centre élabore une réponse transmise par un <b>nerf moteur</b> à un <b>effecteur</b> (muscle).</p>`+
FIG(560,250,
`<path d="M60 170 q20 -40 60 -30" stroke="#c2410c" stroke-width="3" fill="none"/>`+t(70,205,'Récepteur',{b:1})+t(70,222,'(peau)',{fs:12})+
`<rect x="250" y="40" width="70" height="170" rx="30" fill="#f3e8d0" stroke="#b08a3e" stroke-width="2"/><rect x="270" y="70" width="30" height="110" rx="12" fill="#d9c19a"/>`+t(285,32,'Moelle épinière',{b:1})+
ar(110,140,268,95,'#2563eb')+t(170,100,'nerf sensitif',{c:'#2563eb',b:1})+
ar(300,150,450,175,'#dc2626')+t(395,145,'nerf moteur',{c:'#dc2626',b:1})+
`<ellipse cx="490" cy="185" rx="45" ry="22" fill="#f4b6a6" stroke="#b4533e" stroke-width="2"/>`+t(490,225,'Muscle (effecteur)',{b:1}),
'Le trajet du message nerveux dans un réflexe (arc réflexe)')+
`<h4>2. Acte volontaire et acte réflexe</h4>`+T(['','Acte volontaire','Acte réflexe'],[['Exemple','prendre un stylo, écrire','retirer la main d\'un objet brûlant'],['Centre nerveux','<b>cerveau</b> (cortex)','<b>moelle épinière</b>'],['Conscience','conscient, décidé','involontaire, automatique'],['Rapidité','plus lent','très rapide']])+
`<p><b>Points communs</b> : les deux ont besoin d'un récepteur, de nerfs, d'un centre nerveux et d'un effecteur.</p>
<h4>3. Le neurone</h4><p>Le système nerveux est formé de cellules spécialisées, les <b>neurones</b> : corps cellulaire, dendrites et axone. Le message passe d'un neurone à l'autre au niveau des <b>synapses</b>.</p>
<h4>4. Hygiène du système nerveux</h4>`+UL(['Dormir suffisamment (8 à 10 h pour un adolescent).','Éviter l\'<b>alcool</b>, le <b>tabac</b> et les <b>drogues</b> (chanvre indien, diluants…) qui perturbent les synapses et créent une dépendance.','Éviter le stress, pratiquer une activité physique.','Se protéger des chocs (casque à moto).'])+
X("Pourquoi le réflexe est-il plus rapide que l'acte volontaire ?","Parce que le message nerveux ne monte pas jusqu'au cerveau : le trajet est court (récepteur → moelle épinière → muscle)."));

/* ======================= Leçon 2 ======================= */
add("Leçon 2 · L'étude de la vision",
O(['Légender la structure de l\'œil','Expliquer la formation de l\'image','Connaître les défauts de la vision'])+
FIG(560,280,
`<circle cx="270" cy="140" r="110" fill="#fff" stroke="#6b7a73" stroke-width="3"/>`+
`<path d="M170 85 q-35 55 0 110" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>`+
`<ellipse cx="195" cy="140" rx="12" ry="38" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="2"/>`+
`<rect x="176" y="96" width="8" height="24" fill="#7c4a1e"/><rect x="176" y="160" width="8" height="24" fill="#7c4a1e"/>`+
`<path d="M300 35 a110 110 0 0 1 0 210" fill="none" stroke="#dc2626" stroke-width="5"/>`+
`<rect x="375" y="128" width="120" height="24" rx="8" fill="#fde68a" stroke="#b45309"/>`+
lab(162,140,70,60,'Cornée','end')+lab(180,108,90,30,'Iris','end')+lab(195,165,110,250,'Cristallin','end')+
lab(270,140,270,262,'Humeur vitrée')+lab(360,90,450,50,'Rétine','start')+lab(470,140,470,185,'Nerf optique')+lab(186,140,60,140,'Pupille','end'),
'Coupe simplifiée de l\'œil')+
`<h4>1. La formation de l'image</h4><p>La lumière traverse la cornée, la pupille, le <b>cristallin</b> (lentille convergente) et l'humeur vitrée. Une <b>image renversée</b> se forme sur la <b>rétine</b>. Les cellules de la rétine (<b>cônes</b> : couleurs ; <b>bâtonnets</b> : faible lumière) transforment la lumière en message nerveux, conduit par le <b>nerf optique</b> au cerveau, qui « redresse » l'image.</p>
<p><b>Accommodation</b> : le cristallin se bombe pour voir de près. La <b>pupille</b> se rétrécit à la forte lumière et s'agrandit dans l'obscurité.</p>
<h4>2. Les défauts de la vision</h4>`+T(['Défaut','Problème','Correction'],[['Myopie','voit mal de loin : image en avant de la rétine','lentille <b>divergente</b>'],['Hypermétropie','voit mal de près : image en arrière de la rétine','lentille <b>convergente</b>'],['Presbytie','cristallin moins souple avec l\'âge','lentille convergente (lunettes de lecture)'],['Daltonisme','confusion des couleurs (cônes)','pas de correction']])+
BOX('Hygiène : bonne lumière pour lire, ne pas fixer le soleil, limiter les écrans, consulter un ophtalmologue.')+
X("Quel verre corrige la myopie ?","Un verre (lentille) divergent."));

/* ======================= Leçon 3 ======================= */
add("Leçon 3 · La respiration chez l'espèce humaine",
O(['Décrire les mouvements respiratoires','Légender l\'appareil respiratoire','Expliquer les échanges gazeux'])+
FIG(560,300,
`<path d="M280 30 v80" stroke="#94a3b8" stroke-width="14"/><path d="M280 110 l-60 40 M280 110 l60 40" stroke="#94a3b8" stroke-width="10" fill="none"/>`+
`<path d="M215 120 q-90 10 -90 110 q0 45 85 45 q20 0 20 -30 z" fill="#fecaca" stroke="#dc2626" stroke-width="2"/>`+
`<path d="M345 120 q90 10 90 110 q0 45 -85 45 q-20 0 -20 -30 z" fill="#fecaca" stroke="#dc2626" stroke-width="2"/>`+
`<path d="M110 285 q170 -50 340 0" stroke="#7c2d12" stroke-width="5" fill="none"/>`+
lab(280,60,390,40,'Trachée','start')+lab(250,130,150,95,'Bronche','end')+lab(400,210,470,200,'Poumon','start')+lab(280,262,280,295,'Diaphragme'),
'L\'appareil respiratoire')+
`<h4>1. Les mouvements respiratoires</h4>`+T(['','Inspiration','Expiration'],[['Cage thoracique','se soulève (muscles intercostaux)','s\'abaisse'],['Diaphragme','se contracte et s\'abaisse','se relâche et remonte'],['Volume des poumons','augmente : l\'air entre','diminue : l\'air sort']])+
`<p>Au repos, on fait environ <b>15 à 16 mouvements par minute</b>.</p>
<h4>2. Les voies respiratoires</h4><p>Fosses nasales → pharynx → larynx → <b>trachée</b> → <b>bronches</b> → bronchioles → <b>alvéoles pulmonaires</b>.</p>
<h4>3. Les échanges gazeux</h4><p>Au niveau des <b>alvéoles</b> (paroi très fine, entourée de capillaires sanguins) : le <b>dioxygène</b> passe de l'air dans le sang ; le <b>dioxyde de carbone</b> passe du sang dans l'air. L'air expiré contient moins d'O₂ et plus de CO₂ que l'air inspiré.</p>`+
FIG(520,170,`<circle cx="140" cy="85" r="62" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>`+t(140,90,'Alvéole',{b:1})+`<rect x="260" y="25" width="34" height="120" rx="16" fill="#fecaca" stroke="#dc2626" stroke-width="2"/>`+t(277,165,'Capillaire',{b:1})+ar(200,60,258,60,'#0284c7')+t(229,50,'O₂',{c:'#0284c7',b:1})+ar(258,110,200,110,'#64748b')+t(229,130,'CO₂',{c:'#64748b',b:1})+t(400,70,'L\'O₂ va dans le sang,',{a:'middle'})+t(400,92,'le CO₂ sort dans l\'air',{a:'middle'}),'Les échanges gazeux au niveau d\'une alvéole')+
`<h4>4. Tabac et pollution</h4>`+UL(['Le <b>goudron</b> du tabac encrasse les bronches (cancers), la <b>nicotine</b> rend dépendant, le <b>monoxyde de carbone</b> empêche le transport du dioxygène.','La pollution de l\'air provoque bronchites et asthme.','Conseils : ne pas fumer, aérer les pièces, faire du sport.'])+
X("Où se font les échanges gazeux ?","Au niveau des alvéoles pulmonaires, entre l'air et le sang des capillaires."));

/* ======================= Leçon 4 ======================= */
add("Leçon 4 · Les phénomènes énergétiques de la respiration",
O(['Décrire les modifications pendant l\'effort','Écrire le bilan de la respiration cellulaire'])+
`<h4>1. Pendant un effort</h4>`+T(['Activité','Rythme respiratoire (mouvements/min)'],[['Repos','environ 12 à 16'],['Marche lente','environ 16'],['Course','environ 35']])+
UL(['Le <b>rythme respiratoire</b> et le <b>rythme cardiaque</b> augmentent.','La <b>consommation de dioxygène</b> des muscles augmente fortement (environ 0,25 L/min au repos → 4 L/min à l\'effort).','Le <b>débit sanguin</b> augmente dans les muscles, le cœur et la peau, et diminue dans le tube digestif et les reins.'])+
`<h4>2. Les échanges sang–muscle</h4><p>Le sang apporte au muscle le <b>dioxygène</b> et les <b>nutriments</b> (glucose). Il emporte le <b>dioxyde de carbone</b> et les déchets.</p>
<h4>3. La libération d'énergie : la respiration cellulaire</h4>`+
FIG(560,120,bx(10,30,130,60,'Glucose|(nutriment)','#fef3c7','#b45309')+t(155,65,'+',{fs:22,b:1})+bx(170,30,100,60,'Dioxygène|O₂','#e0f2fe','#0284c7')+ar(282,60,322,60)+bx(330,20,220,80,'CO₂ + eau|+ ÉNERGIE (beaucoup)','#dcfce7','#16a34a'),'Bilan de la respiration cellulaire (dans les cellules)')+
`<p>Cette énergie sert à la contraction musculaire, à la chaleur du corps et au fonctionnement des organes.</p>`+
X("Pourquoi le rythme cardiaque augmente-t-il pendant l'effort ?","Pour apporter plus vite aux muscles le dioxygène et le glucose dont ils ont besoin, et emporter le CO₂ produit."));

/* ======================= Leçon 5 ======================= */
add("Leçon 5 · La fermentation, un autre moyen de produire de l'énergie",
O(['Mettre en évidence la fermentation','Comparer fermentation et respiration'])+
FIG(560,230,`<rect x="70" y="60" width="140" height="130" rx="18" fill="#fef9c3" stroke="#a16207" stroke-width="2"/><rect x="70" y="110" width="140" height="80" rx="10" fill="#fde68a"/>`+t(140,40,'Flacon A : avec air',{b:1})+t(140,150,'levure + glucose',{fs:12})+
`<rect x="350" y="60" width="140" height="130" rx="18" fill="#fef9c3" stroke="#a16207" stroke-width="2"/><rect x="350" y="70" width="140" height="120" rx="10" fill="#fde68a"/>`+t(420,40,'Flacon B : sans air',{b:1})+t(420,150,'levure + glucose',{fs:12})+
t(140,215,'respiration : CO₂ + eau',{fs:12,c:'#16a34a',b:1})+t(420,215,'fermentation : CO₂ + alcool',{fs:12,c:'#c2410c',b:1}),
'La levure respire en présence d\'air et fermente sans air')+
DEF('La <b>fermentation</b> est la dégradation <b>incomplète</b> du glucose <b>sans dioxygène</b>. Elle libère <b>peu d\'énergie</b> et produit un déchet encore riche en énergie (alcool, acide lactique).')+
`<h4>Exemples</h4>`+UL(['<b>Fermentation alcoolique</b> (levures) : glucose → alcool (éthanol) + CO₂ + peu d\'énergie. Utilisée pour le pain (la pâte lève grâce au CO₂).','<b>Fermentation lactique</b> (bactéries) : glucose → acide lactique. Utilisée pour le lait caillé (<i>soow</i>), le yaourt. Elle se produit aussi dans nos muscles lors d\'un effort intense (crampes).'])+
T(['','Respiration','Fermentation'],[['Dioxygène','nécessaire','pas nécessaire'],['Dégradation du glucose','complète','incomplète'],['Produits','CO₂ + eau','alcool ou acide lactique (+ CO₂)'],['Énergie libérée','beaucoup','peu']])+
X("Pourquoi la pâte à pain gonfle-t-elle ?","Parce que les levures fermentent le sucre de la pâte et dégagent du dioxyde de carbone (CO₂), qui forme des bulles."));

/* ======================= Leçon 6 ======================= */
add("Leçon 6 · Le rôle du rein dans l'excrétion urinaire",
O(['Connaître les rôles du rein','Décrire la formation de l\'urine'])+
FIG(560,250,`<path d="M120 40 q-80 10 -80 100 q0 90 80 95 q40 0 30 -45 q-15 -50 0 -100 q10 -45 -30 -50z" fill="#fca5a5" stroke="#b91c1c" stroke-width="2"/>`+t(95,140,'Rein',{b:1})+
`<circle cx="320" cy="70" r="26" fill="#fecaca" stroke="#dc2626" stroke-width="2"/><path d="M296 70 a26 26 0 0 0 52 0" fill="none" stroke="#0b5a43" stroke-width="3"/><path d="M340 85 q40 20 20 60 q-25 40 30 70 h120" stroke="#0b5a43" stroke-width="6" fill="none"/>`+
lab(320,70,240,40,'Glomérule','end')+lab(345,80,430,45,'Capsule de Bowman','start')+lab(380,180,300,215,'Tube urinaire','end')+t(500,232,'→ urine',{b:1,c:'#a16207'}),
'Le rein et son unité de fonctionnement : le néphron')+
`<h4>1. Les rôles du rein</h4>`+UL(['<b>Épurer le sang</b> : éliminer les déchets (urée, acide urique).','<b>Réguler</b> la quantité d\'eau et de sels minéraux du sang.'])+
`<h4>2. La formation de l'urine dans le néphron</h4>`+T(['Étape','Où ?','Ce qui se passe'],[['<b>Filtration</b>','glomérule','le plasma est filtré : environ <b>180 L</b> d\'urine primitive par jour'],['<b>Réabsorption</b>','tube urinaire','l\'eau, le <b>glucose</b> (en totalité) et des sels retournent dans le sang'],['<b>Sécrétion</b>','tube urinaire','certaines substances passent du sang dans l\'urine']])+
`<p>Il reste environ <b>1,5 L d'urine définitive</b> par jour, qui descend par les uretères vers la vessie.</p>`+
BOX('Hygiène : boire beaucoup d\'eau, ne pas retenir l\'urine, limiter le sel ; consulter en cas d\'urines rouges (bilharziose).')+
X("Que deviennent les 180 L d'urine primitive formés chaque jour ?","La plus grande partie (eau, glucose, sels utiles) est réabsorbée dans le sang ; il reste environ 1,5 L d'urine définitive."));

/* ======================= Leçon 7 ======================= */
add("Leçon 7 · L'immunité et la réponse immunitaire",
O(['Décrire la réaction inflammatoire et la phagocytose','Distinguer réponse non spécifique et spécifique'])+
`<h4>1. La réponse non spécifique</h4><p>Après une blessure, des microbes entrent. On observe une <b>réaction inflammatoire</b> : rougeur, chaleur, gonflement, douleur. Des globules blancs, les <b>phagocytes</b>, sortent des vaisseaux et détruisent les microbes par <b>phagocytose</b> (le pus est formé de phagocytes morts).</p>`+
FIG(560,150,[0,1,2,3].map(i=>{const x=70+i*140;return `<circle cx="${x}" cy="70" r="42" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><circle cx="${x}" cy="70" r="12" fill="#1d4ed8"/>`+(i<3?`<circle cx="${x+(i===0?52:i===1?28:8)}" cy="${i===2?95:70}" r="8" fill="#16a34a"/>`:'')+(i<3?ar(x+55,70,x+85,70,'#94a3b8',2):'')+t(x,135,['Fixation','Absorption','Digestion','Rejet des déchets'][i],{fs:12,b:1})}).join(''),'Les étapes de la phagocytose (en vert : le microbe)')+
`<h4>2. La réponse spécifique</h4><p>Si les microbes ne sont pas tous détruits, les <b>lymphocytes</b> interviennent ; ils reconnaissent un <b>antigène</b> précis.</p>`+T(['Réponse','Cellules','Moyen'],[['<b>Humorale</b>','lymphocytes B → plasmocytes','fabriquent des <b>anticorps</b> qui neutralisent l\'antigène'],['<b>Cellulaire</b>','lymphocytes T cytotoxiques','détruisent les cellules infectées']])+
DEF('Un <b>antigène</b> est une substance reconnue comme étrangère par l\'organisme. Un <b>anticorps</b> est une protéine fabriquée contre un antigène précis.')+
X("Quels sont les quatre signes de la réaction inflammatoire ?","Rougeur, chaleur, gonflement et douleur."));

/* ======================= Leçon 8 ======================= */
add("Leçon 8 · Le système immunitaire",
O(['Connaître les organes du système immunitaire','Connaître ses cellules'])+
FIG(520,300,`<circle cx="260" cy="45" r="30" fill="#fde7d4" stroke="#9a6b4f" stroke-width="2"/><rect x="215" y="80" width="90" height="140" rx="30" fill="#fde7d4" stroke="#9a6b4f" stroke-width="2"/><rect x="220" y="215" width="30" height="75" rx="12" fill="#fde7d4" stroke="#9a6b4f" stroke-width="2"/><rect x="270" y="215" width="30" height="75" rx="12" fill="#fde7d4" stroke="#9a6b4f" stroke-width="2"/>`+
`<circle cx="260" cy="105" r="9" fill="#a855f7"/><circle cx="240" cy="78" r="6" fill="#16a34a"/><circle cx="282" cy="78" r="6" fill="#16a34a"/><circle cx="228" cy="205" r="6" fill="#16a34a"/><circle cx="292" cy="205" r="6" fill="#16a34a"/><ellipse cx="288" cy="150" rx="12" ry="8" fill="#dc2626"/><rect x="230" y="245" width="10" height="30" rx="4" fill="#f59e0b"/>`+
lab(260,105,120,100,'Thymus','end')+lab(240,78,120,65,'Ganglions','end')+lab(288,150,400,150,'Rate','start')+lab(235,260,120,262,'Moelle osseuse','end')+lab(292,205,400,210,'Ganglions','start'),
'Les principaux organes du système immunitaire')+
T(['Organes','Rôle'],[['<b>Moelle osseuse</b> (dans les os)','fabrique toutes les cellules du sang, dont les globules blancs'],['<b>Thymus</b>','lieu de maturation des lymphocytes T'],['<b>Ganglions, rate, amygdales</b>','lieu de rencontre entre lymphocytes et antigènes']])+
`<h4>Les cellules</h4>`+UL(['<b>Phagocytes</b> (polynucléaires, macrophages) : phagocytose.','<b>Lymphocytes B</b> : deviennent plasmocytes et produisent des anticorps.','<b>Lymphocytes T4</b> : coordonnent la réponse (cible du VIH).','<b>Lymphocytes T8</b> (cytotoxiques) : tuent les cellules infectées.'])+
X("Quel est le rôle de la moelle osseuse dans l'immunité ?","Elle fabrique les globules blancs (phagocytes et lymphocytes)."));

/* ======================= Leçon 9 ======================= */
add("Leçon 9 · Groupes sanguins, transfusion et greffe",
O(['Connaître les groupes sanguins ABO et le Rhésus','Expliquer les règles de transfusion et le rejet de greffe'])+
T(['Groupe','Antigène sur les globules rouges','Anticorps dans le plasma'],[['A','A','anti-B'],['B','B','anti-A'],['AB','A et B','aucun'],['O','aucun','anti-A et anti-B']])+
FIG(540,230,bx(220,10,100,50,'O|donneur universel','#fee2e2','#dc2626')+bx(60,95,100,50,'A','#fef3c7','#b45309')+bx(380,95,100,50,'B','#e0f2fe','#0284c7')+bx(220,170,100,50,'AB|receveur universel','#ede9fe','#7c3aed')+
ar(240,62,130,93)+ar(300,62,410,93)+ar(270,62,270,168)+ar(140,147,235,170)+ar(400,147,305,170),'Les transfusions possibles (la flèche va du donneur au receveur)')+
`<h4>Le facteur Rhésus</h4><p>Les personnes qui ont l'antigène D sont <b>Rh+</b> (environ 85 %), les autres <b>Rh−</b>. Un Rh− ne doit recevoir que du sang Rh−. Danger pour le bébé Rh+ d'une mère Rh− (deuxième grossesse) : prévention par injection d'anticorps après l'accouchement.</p>
<h4>Greffes et rejets</h4><p>Un organe greffé porte des marqueurs étrangers : le système immunitaire le <b>rejette</b>. On choisit un donneur compatible (souvent un proche) et on donne des médicaments <b>immunosuppresseurs</b>.</p>`+
X("Pourquoi le groupe O est-il donneur universel ?","Parce que ses globules rouges n'ont ni antigène A ni antigène B : ils ne sont pas agglutinés par les anticorps du receveur."));

/* ======================= Leçon 10 ======================= */
add("Leçon 10 · L'aide à l'immunité : vaccination et sérothérapie",
O(['Expliquer le principe de la vaccination','Distinguer vaccin et sérum'])+
DEF('Un <b>vaccin</b> contient un microbe tué ou affaibli (ou une partie du microbe). Il provoque une première réponse immunitaire et la formation de <b>cellules mémoire</b>.')+
FIG(560,230,ln(50,190,530,190,'#334155',2)+ln(50,190,50,20,'#334155',2)+t(290,222,'Temps',{fs:12})+t(30,100,'Anticorps',{fs:12})+
`<path d="M60 188 q40 -2 70 -40 q25 -30 60 25 q15 13 40 13" stroke="#2563eb" stroke-width="3" fill="none"/>`+`<path d="M300 188 q20 -2 40 -130 q30 -40 70 0 q40 40 110 50" stroke="#dc2626" stroke-width="3" fill="none"/>`+
ar(70,40,70,180,'#64748b',1.6)+t(70,34,'1re injection',{fs:12,b:1})+ar(305,40,305,180,'#64748b',1.6)+t(305,34,'rappel',{fs:12,b:1})+t(145,120,'faible et lente',{fs:12,c:'#2563eb'})+t(410,70,'rapide et forte',{fs:12,c:'#dc2626'}),
'La réponse au rappel est plus rapide et plus forte grâce à la mémoire immunitaire')+
T(['','Vaccination','Sérothérapie'],[['Contenu','microbe affaibli ou tué','anticorps déjà fabriqués'],['Action','préventive (avant la maladie)','curative (urgence)'],['Effet','lent mais durable (mémoire)','immédiat mais court']])+
BOX('Pionniers : <b>Jenner</b> (variole, 1796), <b>Pasteur</b> (rage, 1885). Au Sénégal, le PEV vaccine les enfants contre la rougeole, la polio, la tuberculose (BCG)…')+
`<p><b>Traitements</b> : les <b>antibiotiques</b> détruisent les bactéries (pas les virus).</p>`+
X("Pourquoi fait-on des rappels de vaccin ?","Pour réactiver les cellules mémoire : la réponse devient plus rapide, plus forte et plus durable."));

/* ======================= Leçon 11 ======================= */
add("Leçon 11 · Un dysfonctionnement du système immunitaire : le sida",
O(['Connaître le VIH et l\'évolution de l\'infection','Connaître les modes de transmission et la prévention'])+
`<p>Le <b>sida</b> (syndrome d'immunodéficience acquise) est causé par le <b>VIH</b>, un virus qui détruit les <b>lymphocytes T4</b>. Sans T4, le système immunitaire s'effondre et des <b>maladies opportunistes</b> apparaissent (tuberculose, diarrhées, pneumonies).</p>`+
FIG(560,220,ln(50,180,530,180,'#334155',2)+ln(50,180,50,20,'#334155',2)+t(290,210,'Années après la contamination',{fs:12})+
`<path d="M55 40 q20 40 50 25 q140 15 250 60 q80 40 150 95" stroke="#2563eb" stroke-width="3" fill="none"/>`+`<path d="M55 170 q20 -110 50 -100 q30 25 60 90 q160 0 250 -40 q70 -40 110 -110" stroke="#dc2626" stroke-width="3" fill="none"/>`+
t(150,55,'Lymphocytes T4',{c:'#2563eb',b:1,fs:12})+t(420,40,'Virus',{c:'#dc2626',b:1,fs:12})+t(110,200,'primo-infection',{fs:11})+t(270,200,'phase sans symptômes',{fs:11})+t(460,200,'sida',{fs:11,b:1}),
'Évolution de l\'infection par le VIH sans traitement')+
`<h4>Transmission</h4>`+UL(['Rapports sexuels non protégés.','Sang : objets tranchants partagés, transfusion non contrôlée.','De la mère à l\'enfant (grossesse, accouchement, allaitement).'])+
BOX('On ne l\'attrape <b>pas</b> en serrant la main, en partageant un repas ou par les moustiques.')+
`<h4>Prévention et traitement</h4>`+UL(['Abstinence, fidélité, préservatif.','Ne pas partager lames, aiguilles.','Faire le <b>test de dépistage</b> (gratuit au Sénégal).','Les <b>antirétroviraux (ARV)</b> ne guérissent pas mais bloquent le virus et permettent de vivre normalement.'])+
X("Pourquoi une personne atteinte du sida meurt-elle de maladies opportunistes ?","Parce que le VIH a détruit ses lymphocytes T4 : son système immunitaire ne peut plus se défendre contre les microbes."));

/* ======================= Leçon 12 ======================= */
add("Leçon 12 · La tectonique des plaques",
O(['Relier volcans, séismes et limites de plaques','Expliquer le moteur et les conséquences des mouvements'])+
`<p>Les volcans et les séismes ne sont pas répartis au hasard : ils forment des bandes étroites qui dessinent les limites de grandes <b>plaques lithosphériques</b> (environ une douzaine), rigides, qui se déplacent de quelques centimètres par an sur l'<b>asthénosphère</b>.</p>`+
FIG(560,240,`<rect x="10" y="150" width="540" height="80" fill="#fdba74"/>`+t(280,215,'Asthénosphère (roches chaudes)',{b:1,fs:12})+
`<rect x="10" y="100" width="220" height="50" fill="#a8a29e"/><rect x="240" y="100" width="140" height="50" fill="#a8a29e"/><path d="M380 100 h170 v50 h-170z" fill="#78716c"/>`+
`<path d="M380 100 l-60 110 l20 0 l55 -100" fill="#57534e"/>`+t(470,90,'Continent',{fs:12,b:1})+
ar(200,125,120,125,'#1d4ed8')+ar(270,125,330,125,'#1d4ed8')+`<path d="M228 100 l7 -18 l7 18z" fill="#dc2626"/>`+t(235,72,'Dorsale : écartement',{fs:12,b:1,c:'#dc2626'})+t(330,250,'',{})+t(440,190,'Subduction',{fs:12,b:1,c:'#7c2d12',a:'start'})+`<path d="M395 100 l12 -30 l12 30z" fill="#dc2626"/>`+t(408,60,'volcan',{fs:11}),
'Divergence au niveau d\'une dorsale et subduction sous un continent')+
T(['Mouvement','Où ?','Conséquences'],[['<b>Divergence</b> (écartement)','dorsales océaniques','formation de nouvelle croûte océanique, volcanisme'],['<b>Convergence</b> : subduction','fosses océaniques','séismes, volcans explosifs, chaînes de montagnes'],['<b>Convergence</b> : collision','entre deux continents','montagnes (Himalaya, Alpes)'],['Coulissage','failles transformantes','séismes']])+
`<p><b>Moteur</b> : la chaleur interne de la Terre crée des <b>courants de convection</b> dans le manteau, qui entraînent les plaques.</p>`+
X("Pourquoi les séismes sont-ils fréquents au niveau des limites de plaques ?","Parce que les plaques s'y frottent, s'écartent ou s'enfoncent l'une sous l'autre : les roches cassent brutalement, ce qui provoque les séismes."));

/* ======================= Leçon 13 ======================= */
add("Leçon 13 · La formation des roches métamorphiques",
O(['Définir le métamorphisme','Connaître ses facteurs et ses types'])+
DEF('Le <b>métamorphisme</b> est la transformation d\'une roche <b>à l\'état solide</b> sous l\'effet de l\'augmentation de la <b>température</b> et/ou de la <b>pression</b>, sans fusion.')+
FIG(560,170,bx(10,55,110,55,'Argile','#fef3c7','#a16207')+ar(124,82,148,82)+bx(152,55,110,55,'Schiste','#e7e5e4','#57534e')+ar(266,82,290,82)+bx(294,55,110,55,'Micaschiste','#e5e7eb','#475569')+ar(408,82,432,82)+bx(436,55,110,55,'Gneiss','#ddd6fe','#6d28d9')+ar(30,145,530,145,'#dc2626',3)+t(280,138,'Température et pression augmentent',{fs:12,b:1,c:'#dc2626'}),
'Une série métamorphique')+
`<h4>Les types de métamorphisme</h4>`+T(['Type','Cause','Exemple'],[['<b>De contact</b>','chaleur d\'un magma qui monte','calcaire → <b>marbre</b>'],['<b>Général (régional)</b>','forte pression et température en profondeur (subduction, collision)','argile → schiste → gneiss'],['De choc','impact de météorite','rare']])+
`<p>Caractères des roches métamorphiques : cristaux bien formés, aspect souvent en feuillets (<b>schistosité</b>, <b>foliation</b>). Le métamorphisme est lié à la tectonique des plaques (zones de subduction et de collision).</p>`+
X("En quelle roche le calcaire se transforme-t-il par métamorphisme ?","En marbre."));

/* ======================= Leçon 14 ======================= */
add("Leçon 14 · Le cycle des roches",
O(['Classer les grands types de roches','Expliquer le cycle des roches'])+
FIG(560,300,bx(200,15,160,60,'Roches magmatiques|granite, basalte','#fee2e2','#dc2626',12)+bx(20,190,170,60,'Roches sédimentaires|calcaire, grès, argile','#fef3c7','#a16207',12)+bx(370,190,170,60,'Roches métamorphiques|schiste, marbre, gneiss','#ede9fe','#6d28d9',12)+
ar(210,78,110,185)+t(115,125,'érosion, dépôt',{fs:12,a:'end'})+ar(195,225,365,225)+t(280,215,'enfouissement',{fs:12})+ar(450,186,360,80)+t(450,125,'fusion → magma',{fs:12,a:'start'}),
'Le cycle des roches')+
T(['Type','Formation','Exemples'],[['<b>Magmatiques</b>','refroidissement d\'un magma : en surface (volcaniques) ou en profondeur (plutoniques)','basalte · granite'],['<b>Sédimentaires</b>','dépôt et compaction de débris, de restes d\'êtres vivants','calcaire, grès, argile, sable'],['<b>Métamorphiques</b>','transformation à l\'état solide (pression, température)','schiste, marbre, gneiss']])+
BOX('Au Sénégal : basaltes de la presqu\'île du Cap-Vert (Dakar, les Mamelles) ; calcaires et phosphates (Thiès, Taïba) ; granites et roches métamorphiques au Sénégal oriental (Kédougou).')+
X("Comment se forme une roche sédimentaire ?","Par le dépôt de débris (issus de l'érosion) ou de restes d'êtres vivants, qui sont ensuite compactés et cimentés."));

/* ======================= Leçon 15 ======================= */
add("Leçon 15 · La chronologie en géologie",
O(['Connaître les principes de datation relative','Connaître les grandes ères géologiques'])+
`<h4>1. La datation relative (l'ordre des événements)</h4>`+T(['Principe','Énoncé'],[['<b>Superposition</b>','une couche est plus récente que celle qu\'elle recouvre'],['<b>Recoupement</b>','une faille ou un filon est plus récent que les couches qu\'il coupe'],['<b>Continuité</b>','une couche a le même âge sur toute son étendue'],['<b>Identité paléontologique</b>','des couches qui contiennent les mêmes <b>fossiles stratigraphiques</b> ont le même âge']])+
`<p>La <b>datation absolue</b> donne un âge en années grâce aux éléments radioactifs. La Terre a environ <b>4,6 milliards d'années</b>.</p>
<h4>2. Les temps géologiques</h4>`+
FIG(560,160,[['Précambrien','4 600 – 541','#a8a29e',150],['Primaire','541 – 252','#86efac',110],['Secondaire','252 – 66','#93c5fd',100],['Tertiaire','66 – 2,6','#fcd34d',95],['Quater.','2,6 – 0','#fca5a5',65]].reduce((acc,[n,d,c,w])=>{acc.s+=`<rect x="${acc.x}" y="40" width="${w}" height="60" fill="${c}" stroke="#fff" stroke-width="2"/>`+t(acc.x+w/2,68,n,{b:1,fs:12})+t(acc.x+w/2,88,d,{fs:11})+t(acc.x+w/2,125,'',{});acc.x+=w;return acc},{x:15,s:''}).s+t(280,25,'Les ères (en millions d\'années)',{b:1})+t(280,140,'Trilobites (Primaire) · dinosaures, ammonites (Secondaire) · mammifères (Tertiaire) · Homme (Quaternaire)',{fs:11}),
'Échelle simplifiée des temps géologiques')+
DEF('Un <b>fossile stratigraphique</b> a vécu peu de temps mais dans de nombreux endroits : il permet de dater les couches (ex. : trilobites pour le Primaire, ammonites pour le Secondaire).')+
X("Une faille coupe trois couches A, B, C. Que peut-on dire de son âge ?","D'après le principe de recoupement, la faille est plus récente que les trois couches qu'elle coupe."));

D.chapters[K]=L.map(x=>x[0]);
L.forEach(([ti,h],i)=>{D.lessons[K+'|'+i]={dur:Math.max(6,Math.round(h.replace(/<[^>]+>/g,'').length/170)),html:h}});
D.bank[K]=[
["Le centre nerveux d'un acte réflexe est…",["la moelle épinière","le cerveau","le muscle"],0,"Réflexe médullaire."],
["Le nerf qui conduit le message vers le centre nerveux est…",["sensitif","moteur","optique"],0,"Nerf sensitif."],
["Le point de contact entre deux neurones s'appelle…",["la synapse","l'axone","la dendrite"],0,"Synapse."],
["L'image se forme sur…",["la rétine","la cornée","l'iris"],0,"Image renversée sur la rétine."],
["La myopie se corrige avec une lentille…",["divergente","convergente","colorée"],0,"Myope : voit mal de loin."],
["Les cellules de la rétine sensibles aux couleurs sont…",["les cônes","les bâtonnets","les neurones moteurs"],0,"Cônes."],
["Pendant l'inspiration, le diaphragme…",["se contracte et s'abaisse","remonte","ne bouge pas"],0,"Le volume thoracique augmente."],
["Les échanges gazeux ont lieu dans…",["les alvéoles","la trachée","le larynx"],0,"Alvéoles pulmonaires."],
["Le monoxyde de carbone du tabac…",["empêche le transport du dioxygène","nourrit les poumons","guérit la toux"],0,"Il se fixe sur l'hémoglobine."],
["Bilan de la respiration cellulaire : glucose + O₂ →",["CO₂ + eau + énergie","alcool + CO₂","acide lactique"],0,"Dégradation complète."],
["À l'effort, le débit sanguin diminue dans…",["le tube digestif","les muscles","le cœur"],0,"Le sang va vers les muscles."],
["La fermentation se fait…",["sans dioxygène","avec beaucoup de dioxygène","seulement chez les plantes"],0,"Anaérobie."],
["La fermentation alcoolique produit…",["alcool + CO₂","eau + CO₂","acide lactique"],0,"Levures."],
["Le lait caillé est obtenu par une fermentation…",["lactique","alcoolique","acétique"],0,"Bactéries lactiques."],
["La filtration du sang dans le rein se fait au niveau du…",["glomérule","tube urinaire","uretère"],0,"Glomérule."],
["Quantité d'urine définitive par jour :",["environ 1,5 L","180 L","10 L"],0,"180 L d'urine primitive."],
["Le glucose de l'urine primitive est…",["totalement réabsorbé","totalement éliminé","transformé en urée"],0,"Chez une personne non diabétique."],
["Les quatre signes de l'inflammation : rougeur, chaleur, gonflement et…",["douleur","fièvre","toux"],0,"Douleur."],
["Les anticorps sont fabriqués par…",["les plasmocytes (issus des lymphocytes B)","les globules rouges","les plaquettes"],0,"Réponse humorale."],
["Le VIH détruit…",["les lymphocytes T4","les globules rouges","les neurones"],0,"T4."],
["Les lymphocytes T mûrissent dans…",["le thymus","l'estomac","le rein"],0,"Thymus."],
["Le donneur universel est le groupe…",["O","AB","A"],0,"Pas d'antigène A ni B."],
["Le receveur universel est le groupe…",["AB","O","B"],0,"Pas d'anticorps anti-A ni anti-B."],
["Un sujet du groupe A possède dans son plasma…",["des anticorps anti-B","des anticorps anti-A","aucun anticorps"],0,"Groupe A : anti-B."],
["Un vaccin a une action…",["préventive","curative immédiate","nulle"],0,"Avant la maladie."],
["La sérothérapie apporte…",["des anticorps déjà fabriqués","un microbe affaibli","des antibiotiques"],0,"Action immédiate, courte."],
["Le vaccin contre la rage a été mis au point par…",["Pasteur","Jenner","Fleming"],0,"1885."],
["Les antibiotiques agissent contre…",["les bactéries","les virus","les champignons seulement"],0,"Pas contre les virus."],
["Le VIH ne se transmet pas par…",["une poignée de main","le sang","les rapports non protégés"],0,"Pas de transmission par contact simple."],
["Les médicaments contre le VIH s'appellent…",["antirétroviraux","antibiotiques","vaccins"],0,"ARV."],
["Au niveau d'une dorsale, les plaques…",["s'écartent","se rapprochent","coulissent"],0,"Divergence."],
["La subduction est…",["l'enfoncement d'une plaque sous une autre","l'écartement de deux plaques","l'érosion d'un continent"],0,"Zone de convergence."],
["Le moteur des plaques est…",["la convection dans le manteau","le vent","la Lune"],0,"Chaleur interne."],
["Le métamorphisme transforme une roche…",["à l'état solide","après fusion","en surface"],0,"Sans fusion."],
["Le calcaire métamorphisé donne…",["le marbre","le granite","le basalte"],0,"Métamorphisme de contact."],
["Le granite est une roche…",["magmatique","sédimentaire","métamorphique"],0,"Plutonique."],
["Le calcaire est une roche…",["sédimentaire","magmatique","métamorphique"],0,"Sédimentaire."],
["Une couche est plus récente que celle qu'elle recouvre : principe de…",["superposition","recoupement","continuité"],0,"Superposition."],
["Les dinosaures ont vécu surtout au…",["Secondaire","Primaire","Quaternaire"],0,"Ère secondaire."],
["L'âge de la Terre est d'environ…",["4,6 milliards d'années","6 000 ans","100 millions d'années"],0,"4,6 Ga."]
];
(window.SJ_CONTENT||[]).forEach(c=>{if(c.enrich)for(const k in c.enrich)if(k.startsWith(K+'|'))delete c.enrich[k]});
(window.SJ_CONTENT=window.SJ_CONTENT||[]).push(D);
})();
