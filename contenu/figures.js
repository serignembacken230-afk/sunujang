/* Sunu Jàng — schémas des leçons (dessinés en SVG, nets sur tous les téléphones, sans internet).
   Chaque schéma est relié aux leçons par le titre du chapitre (re) et la matière (s). */
(function(){
const F=window.SJ_FIG=window.SJ_FIG||[];
const L=(x1,y1,x2,y2)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="currentColor" stroke-width="1" opacity=".55"/>`;
const T=(x,y,t,a='start')=>`<text x="${x}" y="${y}" font-size="13" fill="currentColor" text-anchor="${a}">${t}</text>`;
const svg=(w,h,title,body)=>`<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
const SV=/SVT|Sciences|IST|Éveil/;const PC=/Sciences physiques|Sciences \(IST\)/;

/* 1. Appareil respiratoire */
F.push({s:SV,re:/respiration|respiratoire/i,not:/cellulaire|énergétique|fermentation/i,cap:'L’appareil respiratoire',svg:svg(360,300,'Schéma de l’appareil respiratoire',
`<path d="M160 22 q22-16 44 0 v20 h-44z" fill="#F5C4B3" stroke="#993C1D"/>
<path d="M176 42 h12 v12 h-12z" fill="#F5C4B3" stroke="#993C1D"/>
<rect x="175" y="54" width="14" height="70" rx="6" fill="#F7C1C1" stroke="#A32D2D"/>
<path d="M162 112 C100 108 86 172 90 228 C93 254 128 262 168 250 L168 140 Z" fill="#F4C0D1" stroke="#993556"/>
<path d="M202 112 C264 108 278 172 274 228 C271 254 236 262 196 250 L196 140 Z" fill="#F4C0D1" stroke="#993556"/>
<path d="M182 124 l-38 30 M182 124 l38 30" stroke="#A32D2D" stroke-width="8" fill="none" stroke-linecap="round"/>
<path d="M144 154 l-20 22 M144 154 l-6 32 M144 154 l12 26 M220 154 l20 22 M220 154 l6 32 M220 154 l-12 26" stroke="#A32D2D" stroke-width="3" fill="none" stroke-linecap="round"/>
<g fill="#ED93B1" stroke="#993556" stroke-width=".8"><circle cx="122" cy="180" r="5"/><circle cx="136" cy="190" r="5"/><circle cx="242" cy="180" r="5"/><circle cx="228" cy="190" r="5"/></g>
<path d="M84 266 Q182 236 280 266" stroke="#854F0B" stroke-width="5" fill="none"/>
${L(204,30,262,24)}${T(266,28,'Fosses nasales')}${L(189,60,262,56)}${T(266,60,'Larynx')}${L(189,95,262,92)}${T(266,96,'Trachée')}
${L(222,150,286,136)}${T(290,140,'Bronche')}${L(242,180,290,172)}${T(294,176,'Alvéoles')}
${L(100,206,40,196)}${T(6,190,'Poumon')}${L(132,252,64,282)}${T(6,294,'Diaphragme')}`)});

/* 2. Appareil digestif */
F.push({s:SV,re:/digesti|nutrition humaine|absorption intestinale|tube digestif/i,cap:'L’appareil digestif',svg:svg(360,330,'Schéma de l’appareil digestif',
`<ellipse cx="180" cy="26" rx="26" ry="16" fill="#F5C4B3" stroke="#993C1D"/>
<rect x="174" y="40" width="12" height="80" rx="5" fill="#F7C1C1" stroke="#A32D2D"/>
<path d="M186 112 C230 104 250 140 232 170 C216 192 190 182 186 164 Z" fill="#F0997B" stroke="#993C1D"/>
<path d="M120 120 C150 96 186 110 178 140 C168 168 116 160 112 140 Z" fill="#B3824A" stroke="#633806"/>
<path d="M120 190 h130 v110 h-130 z" fill="none" stroke="#3B6D11" stroke-width="16" stroke-linejoin="round" opacity=".85"/>
<path d="M140 210 q20 12 40 0 t40 0 t20 10 M140 240 q20 12 40 0 t40 0 t20 10 M140 270 q20 12 40 0 t40 0 t20 10" fill="none" stroke="#D4537E" stroke-width="9" stroke-linecap="round"/>
<path d="M124 300 v20" stroke="#3B6D11" stroke-width="10"/>
${L(206,26,262,20)}${T(266,24,'Bouche')}${L(186,80,262,74)}${T(266,78,'Œsophage')}${L(236,150,290,140)}${T(294,144,'Estomac')}
${L(116,132,52,120)}${T(6,116,'Foie')}${L(210,250,290,230)}${T(294,224,'Intestin')}${T(294,238,'grêle')}
${L(252,200,290,192)}${T(294,190,'Gros')}${T(294,204,'intestin')}${L(124,312,60,318)}${T(6,322,'Anus')}`)});

/* 3. Cœur et double circulation */
F.push({s:SV,re:/circulation|cœur|coeur|sang/i,not:/groupes sanguins|composition|transfusion/i,cap:'Le cœur et la double circulation (rouge : sang riche en O₂ ; bleu : sang pauvre en O₂)',svg:svg(360,300,'Schéma du cœur et de la double circulation',
`<rect x="120" y="14" width="120" height="44" rx="14" fill="#F4C0D1" stroke="#993556"/>${T(180,41,'Poumons','middle')}
<rect x="120" y="236" width="120" height="44" rx="14" fill="#FAEEDA" stroke="#854F0B"/>${T(180,263,'Organes','middle')}
<path d="M140 150 C140 116 178 112 180 136 C182 112 220 116 220 150 C220 182 180 208 180 214 C180 208 140 182 140 150 Z" fill="#E24B4A" stroke="#791F1F"/>
<line x1="180" y1="138" x2="180" y2="206" stroke="#fff" stroke-width="2"/>
<path d="M150 112 C110 100 108 70 124 56" fill="none" stroke="#378ADD" stroke-width="6" stroke-linecap="round"/>
<path d="M236 56 C252 70 250 100 210 112" fill="none" stroke="#E24B4A" stroke-width="6" stroke-linecap="round"/>
<path d="M214 196 C262 210 262 232 236 244" fill="none" stroke="#E24B4A" stroke-width="6" stroke-linecap="round"/>
<path d="M124 244 C98 232 98 210 146 196" fill="none" stroke="#378ADD" stroke-width="6" stroke-linecap="round"/>
${T(160,168,'D','middle')}${T(200,168,'G','middle')}
${L(108,84,60,84)}${T(6,80,'Artère')}${T(6,94,'pulmonaire')}${L(252,84,296,84)}${T(298,80,'Veines')}${T(298,94,'pulmonaires')}
${L(256,224,296,224)}${T(298,222,'Aorte')}${L(104,224,60,224)}${T(6,220,'Veines caves')}
${T(180,300,'Côté droit (D) : sang pauvre en O₂ · Côté gauche (G) : sang riche en O₂','middle').replace('font-size="13"','font-size="11"')}`)});

/* 4. Cellule animale et végétale */
F.push({s:SV,re:/cellule/i,not:/division|mouvements|synthèse/i,cap:'Cellule animale (à gauche) et cellule végétale (à droite)',svg:svg(360,230,'Schéma d’une cellule animale et d’une cellule végétale',
`<ellipse cx="90" cy="110" rx="78" ry="64" fill="#FBEAF0" stroke="#993556" stroke-width="2"/>
<circle cx="96" cy="104" r="20" fill="#AFA9EC" stroke="#534AB7"/><circle cx="100" cy="100" r="5" fill="#534AB7"/>
<g fill="#FAC775"><ellipse cx="50" cy="136" rx="9" ry="5"/><ellipse cx="130" cy="140" rx="9" ry="5"/></g>
<rect x="200" y="40" width="148" height="140" rx="10" fill="#EAF3DE" stroke="#3B6D11" stroke-width="6"/>
<rect x="206" y="46" width="136" height="128" rx="7" fill="#F4FAEC" stroke="#639922"/>
<rect x="250" y="70" width="70" height="74" rx="14" fill="#D6EAF8" stroke="#378ADD"/>
<circle cx="226" cy="74" r="14" fill="#AFA9EC" stroke="#534AB7"/>
<g fill="#639922"><ellipse cx="228" cy="140" rx="10" ry="5"/><ellipse cx="226" cy="160" rx="10" ry="5"/><ellipse cx="330" cy="160" rx="8" ry="5"/></g>
${T(90,196,'Membrane','middle')}${L(90,184,90,172)}${T(96,212,'Noyau · Cytoplasme','middle').replace('font-size="13"','font-size="11"')}
${T(274,22,'Paroi','middle')}${L(274,26,274,40)}${T(285,104,'Vacuole','middle').replace('font-size="13"','font-size="11"')}${T(226,200,'Chloroplastes','middle').replace('font-size="13"','font-size="11"')}${L(228,188,228,166)}${T(320,200,'Noyau','middle').replace('font-size="13"','font-size="11"')}${L(320,190,236,80)}`)});

/* 5. L'œil */
F.push({s:SV,re:/vision|l’œil|l'œil|oeil/i,cap:'Coupe de l’œil : la lumière traverse le cristallin et forme une image sur la rétine',svg:svg(360,230,'Schéma en coupe de l’œil',
`<circle cx="190" cy="115" r="86" fill="#FFFFFF" stroke="#5E5E5E" stroke-width="3"/>
<path d="M190 29 A86 86 0 0 1 190 201" fill="none" stroke="#D85A30" stroke-width="6"/>
<path d="M112 80 Q96 115 112 150" fill="#B5D4F4" stroke="#185FA5" stroke-width="2"/>
<ellipse cx="128" cy="115" rx="10" ry="26" fill="#E6F1FB" stroke="#185FA5" stroke-width="2"/>
<path d="M118 92 l0 -8 M118 138 l0 8" stroke="#5E5E5E" stroke-width="5"/>
<path d="M272 108 h70 v14 h-70" fill="#F5C4B3" stroke="#993C1D"/>
<path d="M20 95 L128 105 L268 125 M20 135 L128 125 L268 105" stroke="#EF9F27" stroke-width="1.6" fill="none"/>
${L(108,70,70,40)}${T(10,36,'Cornée')}${L(128,140,110,200)}${T(70,214,'Cristallin')}${L(118,148,40,170)}${T(6,176,'Iris')}
${L(250,60,290,36)}${T(292,36,'Rétine')}${L(320,108,330,80)}${T(296,72,'Nerf optique')}`)});

/* 6. Le neurone */
F.push({s:SV,re:/neurone|système nerveux|message nerveux|synapse/i,cap:'Le neurone : le message nerveux va des dendrites vers l’arborisation terminale',svg:svg(360,170,'Schéma d’un neurone',
`<g stroke="#534AB7" stroke-width="3" fill="none" stroke-linecap="round"><path d="M60 80 l-34 -30 M60 80 l-40 6 M60 80 l-30 36 M48 60 l-12 -20 M40 98 l-20 8"/></g>
<circle cx="70" cy="80" r="26" fill="#CECBF6" stroke="#534AB7" stroke-width="2"/><circle cx="70" cy="80" r="8" fill="#534AB7"/>
<rect x="96" y="74" width="180" height="12" rx="6" fill="#EEEDFE" stroke="#534AB7"/>
<g fill="#FAC775" stroke="#BA7517"><rect x="116" y="70" width="34" height="20" rx="8"/><rect x="162" y="70" width="34" height="20" rx="8"/><rect x="208" y="70" width="34" height="20" rx="8"/></g>
<g stroke="#534AB7" stroke-width="3" fill="none" stroke-linecap="round"><path d="M276 80 l30 -26 M276 80 l34 0 M276 80 l30 26"/></g><g fill="#534AB7"><circle cx="306" cy="54" r="5"/><circle cx="310" cy="80" r="5"/><circle cx="306" cy="106" r="5"/></g>
<path d="M120 130 H280" stroke="#E24B4A" stroke-width="2" marker-end="url(#ar)"/><defs><marker id="ar" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 z" fill="#E24B4A"/></marker></defs>
${T(200,150,'sens du message nerveux','middle').replace('font-size="13"','font-size="11"')}
${T(26,30,'Dendrites')}${T(46,126,'Corps cellulaire')}${T(186,58,'Axone et gaine de myéline','middle').replace('font-size="13"','font-size="11"')}${T(290,30,'Arborisation')}`)});

/* 7. La fleur */
F.push({s:SV,re:/fleur|plante à fleurs|vie des plantes|reproduction des plantes/i,cap:'Les parties d’une fleur',svg:svg(360,260,'Schéma des parties d’une fleur',
`<path d="M180 250 V150" stroke="#3B6D11" stroke-width="6"/><path d="M180 210 q-40 -10 -50 -36 q36 0 50 24" fill="#97C459" stroke="#3B6D11"/>
<path d="M140 150 q40 30 80 0 l-6 10 q-34 22 -68 0z" fill="#639922" stroke="#3B6D11"/>
<g fill="#F4C0D1" stroke="#993556"><path d="M180 140 C120 140 100 80 130 66 C150 58 170 90 180 140Z"/><path d="M180 140 C240 140 260 80 230 66 C210 58 190 90 180 140Z"/></g>
<path d="M172 140 q-6 -40 8 -70 q14 30 8 70 z" fill="#C0DD97" stroke="#3B6D11"/><ellipse cx="180" cy="128" rx="12" ry="14" fill="#97C459" stroke="#3B6D11"/>
<g stroke="#BA7517" stroke-width="2"><line x1="164" y1="138" x2="150" y2="84"/><line x1="196" y1="138" x2="210" y2="84"/></g><g fill="#EF9F27"><ellipse cx="150" cy="80" rx="7" ry="5"/><ellipse cx="210" cy="80" rx="7" ry="5"/></g>
${L(130,90,60,70)}${T(6,66,'Pétale')}${L(150,80,70,40)}${T(6,36,'Étamine')}${T(6,50,'(pollen)').replace('font-size="13"','font-size="11"')}
${L(180,70,250,30)}${T(254,30,'Pistil')}${L(186,128,262,118)}${T(266,116,'Ovaire')}${L(214,152,262,160)}${T(266,164,'Sépale')}${L(180,230,240,236)}${T(244,240,'Tige')}`)});

/* 8. Circuits électriques */
F.push({s:/Sciences physiques|Sciences \(IST\)/,re:/circuit|électricité|intensité et tension|courant électrique/i,cap:'À gauche : circuit en série (une seule boucle). À droite : circuit en dérivation (deux branches)',svg:svg(360,200,'Schémas d’un circuit en série et d’un circuit en dérivation',
`<g fill="none" stroke="currentColor" stroke-width="2"><rect x="20" y="40" width="140" height="110"/><rect x="200" y="40" width="140" height="110"/><line x1="200" y1="95" x2="340" y2="95"/></g>
<g fill="var(--paper,#fff)" stroke="currentColor" stroke-width="2"><circle cx="70" cy="40" r="12"/><circle cx="120" cy="40" r="12"/><circle cx="270" cy="40" r="12"/><circle cx="270" cy="95" r="12"/></g>
<g stroke="currentColor" stroke-width="2"><path d="M61 31 l18 18 M79 31 l-18 18 M111 31 l18 18 M129 31 l-18 18 M261 31 l18 18 M279 31 l-18 18 M261 86 l18 18 M279 86 l-18 18"/></g>
<g stroke="currentColor" stroke-width="3"><line x1="80" y1="136" x2="80" y2="164"/><line x1="92" y1="143" x2="92" y2="157"/><line x1="260" y1="136" x2="260" y2="164"/><line x1="272" y1="143" x2="272" y2="157"/></g>
<rect x="74" y="140" width="24" height="20" fill="var(--paper,#fff)"/><rect x="254" y="140" width="24" height="20" fill="var(--paper,#fff)"/>
<g stroke="currentColor" stroke-width="3"><line x1="80" y1="138" x2="80" y2="162"/><line x1="92" y1="144" x2="92" y2="156"/><line x1="260" y1="138" x2="260" y2="162"/><line x1="272" y1="144" x2="272" y2="156"/></g>
${T(90,24,'Lampes','middle')}${T(86,180,'Pile','middle')}${T(90,196,'SÉRIE','middle')}${T(270,180,'Pile','middle')}${T(270,196,'DÉRIVATION','middle')}`)});

/* 9. Lentille convergente */
F.push({s:/Sciences physiques/,re:/lentille/i,cap:'Lentille convergente : les rayons parallèles à l’axe passent par le foyer image F′',svg:svg(360,200,'Schéma d’une lentille convergente',
`<line x1="10" y1="100" x2="350" y2="100" stroke="currentColor" stroke-width="1" stroke-dasharray="4 4"/>
<path d="M180 30 q14 70 0 140 q-14 -70 0 -140z" fill="#B5D4F4" stroke="#185FA5" stroke-width="2"/>
<g stroke="#EF9F27" stroke-width="2" fill="none"><path d="M20 60 H180 L260 100 L340 140"/><path d="M20 80 H180 L260 100 L340 120"/><path d="M20 120 H180 L260 100 L340 80"/><path d="M20 140 H180 L260 100 L340 60"/></g>
<circle cx="260" cy="100" r="4" fill="#E24B4A"/><circle cx="100" cy="100" r="4" fill="#E24B4A"/><circle cx="180" cy="100" r="3" fill="currentColor"/>
${T(260,120,'F′','middle')}${T(100,120,'F','middle')}${T(186,118,'O')}${T(180,22,'Lentille convergente','middle')}${T(220,190,'distance focale f = OF′','middle').replace('font-size="13"','font-size="11"')}`)});

/* 10. Le cycle de l'eau */
F.push({s:SV,re:/(^|[\s'’])eau\b|potabilité|hydrique/i,not:/électricité/i,cap:'Le cycle de l’eau',svg:svg(360,230,'Schéma du cycle de l’eau',
`<circle cx="320" cy="34" r="20" fill="#FAC775" stroke="#BA7517"/>
<path d="M0 180 Q60 170 120 180 T240 180 V230 H0Z" fill="#85B7EB"/><path d="M180 150 L250 60 L320 150 Z" fill="#B3B3B3" stroke="#5E5E5E"/><path d="M180 150 H360 V230 H180Z" fill="#97C459"/>
<g fill="#F1EFE8" stroke="#878787"><ellipse cx="120" cy="50" rx="40" ry="18"/><ellipse cx="200" cy="40" rx="34" ry="16"/></g>
<g stroke="#378ADD" stroke-width="2"><line x1="190" y1="62" x2="184" y2="80"/><line x1="206" y1="62" x2="200" y2="80"/><line x1="222" y1="62" x2="216" y2="80"/></g>
<g fill="none" stroke="#D85A30" stroke-width="2" stroke-dasharray="4 3"><path d="M60 170 C60 130 80 90 100 70"/></g>
<g fill="none" stroke="#378ADD" stroke-width="2"><path d="M300 170 C250 200 150 200 120 185"/></g>
${T(14,120,'Évaporation')}${T(120,24,'Condensation','middle')}${T(232,100,'Pluie')}${T(250,214,'Ruissellement','middle')}${T(40,214,'Mer','middle')}`)});

/* 11. Structure du globe */
F.push({s:SV,re:/globe|séisme|tectonique|structure de la terre|volcanisme/i,cap:'La structure interne du globe terrestre',svg:svg(360,240,'Coupe de la Terre',
`<circle cx="120" cy="120" r="106" fill="#D85A30"/><circle cx="120" cy="120" r="102" fill="#F0997B"/><circle cx="120" cy="120" r="64" fill="#EF9F27"/><circle cx="120" cy="120" r="30" fill="#FAC775"/>
<path d="M120 120 L226 120 A106 106 0 0 0 120 14 Z" fill="var(--paper,#fff)" opacity=".0"/>
${L(206,64,250,40)}${T(254,44,'Croûte (5 à 70 km)')}${L(200,110,250,90)}${T(254,94,'Manteau')}${L(170,130,250,140)}${T(254,144,'Noyau externe')}${T(254,158,'(liquide)').replace('font-size="13"','font-size="11"')}${L(134,124,250,190)}${T(254,194,'Graine (noyau')}${T(254,208,'interne, solide)').replace('font-size="13"','font-size="11"')}`)});

/* 12. Photosynthèse */
F.push({s:SV,re:/photosynthèse|nutrition des (végétaux|plantes)/i,cap:'La photosynthèse : CO₂ + eau + lumière → matière organique + O₂',svg:svg(360,210,'Schéma de la photosynthèse',
`<circle cx="40" cy="36" r="22" fill="#FAC775" stroke="#BA7517"/><g stroke="#EF9F27" stroke-width="2"><line x1="70" y1="50" x2="140" y2="90"/><line x1="66" y1="62" x2="130" y2="110"/></g>
<path d="M140 130 C150 60 250 40 300 70 C280 150 200 170 140 130 Z" fill="#97C459" stroke="#3B6D11" stroke-width="2"/><path d="M140 130 C200 110 250 90 300 70" stroke="#3B6D11" fill="none"/>
<path d="M150 136 L120 200" stroke="#3B6D11" stroke-width="4"/>
${T(76,30,'Lumière')}${T(312,40,'CO₂ entre','middle')}${T(312,140,'O₂ sort','middle')}${T(60,196,'Eau + sels','middle')}${T(60,208,'minéraux (racines)','middle').replace('font-size="13"','font-size="11"')}${T(220,116,'Chlorophylle','middle')}`)});

/* 13. Théorème de Pythagore */
F.push({s:/Mathématiques/,re:/pythagore/i,cap:'Dans un triangle rectangle : BC² = AB² + AC²',svg:svg(360,220,'Triangle rectangle et théorème de Pythagore',
`<path d="M80 180 L80 40 L280 180 Z" fill="#E6F1FB" stroke="#185FA5" stroke-width="2.5"/><path d="M80 164 h16 v16" fill="none" stroke="#185FA5" stroke-width="2"/>
${T(66,184,'A')}${T(68,36,'B')}${T(288,190,'C')}${T(50,114,'AB')}${T(170,202,'AC','middle')}${T(196,100,'BC (hypoténuse)')}`)});

/* 14. Théorème de Thalès */
F.push({s:/Mathématiques/,re:/thalès/i,cap:'Si (MN) ∥ (BC) : AM/AB = AN/AC = MN/BC',svg:svg(360,220,'Configuration de Thalès',
`<path d="M60 190 L180 20 L320 190 Z" fill="#E6F1FB" stroke="#185FA5" stroke-width="2.5"/><line x1="110" y1="120" x2="236" y2="120" stroke="#D85A30" stroke-width="2.5"/>
${T(176,14,'A')}${T(44,200,'B')}${T(326,200,'C')}${T(92,124,'M')}${T(242,124,'N')}${T(173,112,'(MN) ∥ (BC)','middle').replace('font-size="13"','font-size="11"')}`)});
})();
