/* Sunu Jàng — 3e · Sciences physiques (BFEM) : leçons complètes (cours, méthodes, exemples, exercices corrigés).
   Chargé après les autres fichiers : remplace les résumés précédents. */
(function(){const R=String.raw;
(window.SJ_CONTENT=window.SJ_CONTENT||[]).push({lessons:{

'3e|Sciences physiques|0':{dur:16,html:R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Reconnaître lentilles convergentes et divergentes</li><li>Construire l'image d'un objet</li><li>Calculer la vergence et connaître l'œil</li></ul></div>
<h4>1. Deux sortes de lentilles</h4>
<table><tr><th>Lentille</th><th>Forme</th><th>Effet sur un faisceau parallèle</th></tr>
<tr><td><b>Convergente</b></td><td>Bords minces</td><td>Le faisceau converge en un point</td></tr>
<tr><td><b>Divergente</b></td><td>Bords épais</td><td>Le faisceau s'écarte</td></tr></table>
<p>Test simple : une lentille convergente regardée de près <b>grossit</b> un texte ; une divergente le <b>rapetisse</b>.</p>
<h4>2. Les éléments d'une lentille convergente</h4>
<ul><li><b>Centre optique</b> \(O\) : point au centre de la lentille.</li><li><b>Foyer image</b> \(F'\) : point où convergent les rayons parallèles à l'axe. <b>Foyer objet</b> \(F\) : symétrique de \(F'\) par rapport à \(O\).</li><li><b>Distance focale</b> \(f = OF'\) (en mètres).</li></ul>
<div class="box">Vergence : \[C = \frac{1}{f}\]en dioptries (δ), avec \(f\) en mètres. \(C > 0\) pour une lentille convergente, \(C < 0\) pour une divergente.</div>
<div class="ex">\(f = 20\) cm \(= 0{,}20\) m : \(C = \dfrac{1}{0{,}20} = 5\) δ.</div>
<h4>3. Construire une image (lentille convergente)</h4>
<div class="meth"><b>Trois rayons particuliers</b> partant du haut \(B\) de l'objet :<ol><li>Le rayon qui passe par \(O\) n'est <b>pas dévié</b>.</li><li>Le rayon parallèle à l'axe ressort en passant par \(F'\).</li><li>Le rayon qui passe par \(F\) ressort parallèle à l'axe.</li></ol>L'image \(B'\) est à l'intersection de deux de ces rayons. On trace ensuite \(A'B'\) perpendiculaire à l'axe.</div>
<div class="box"><ul><li>Objet <b>au-delà de \(F\)</b> : image <b>réelle</b>, renversée, sur un écran (appareil photo, projecteur).</li><li>Objet <b>entre \(F\) et \(O\)</b> : image <b>virtuelle</b>, droite, agrandie (loupe).</li></ul></div>
<h4>4. L'œil</h4>
<p>Le cristallin se comporte comme une lentille convergente et la rétine comme un écran. Pour voir net de près, le cristallin se bombe : c'est l'<b>accommodation</b>.</p>
<table><tr><th>Défaut</th><th>Problème</th><th>Correction</th></tr>
<tr><td>Myopie</td><td>Voit mal de loin (image avant la rétine)</td><td>Lentille <b>divergente</b></td></tr>
<tr><td>Hypermétropie</td><td>Voit mal de près (image derrière la rétine)</td><td>Lentille <b>convergente</b></td></tr>
<tr><td>Presbytie</td><td>Le cristallin accommode moins avec l'âge</td><td>Lentille convergente</td></tr></table>
<div class="exo"><p>Une lentille a une vergence de \(-4\) δ. Quelle est sa nature et sa distance focale ?</p>
<details><summary>Voir la correction</summary><p>La vergence est négative : la lentille est <b>divergente</b>. \(f = \dfrac{1}{C} = \dfrac{1}{-4} = -0{,}25\) m, soit une distance focale de 25 cm.</p></details></div>`},

'3e|Sciences physiques|1':{dur:12,html:R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Décrire la dispersion de la lumière blanche</li><li>Expliquer l'arc-en-ciel</li><li>Comprendre la couleur des objets</li></ul></div>
<h4>1. La décomposition de la lumière blanche</h4>
<div class="def">Un <b>prisme</b> décompose la lumière blanche en un <b>spectre</b> continu de couleurs : rouge, orangé, jaune, vert, bleu, indigo, violet. C'est la <b>dispersion</b>.</div>
<p>La lumière blanche est donc un mélange de lumières colorées. Le violet est le plus dévié, le rouge le moins dévié.</p>
<h4>2. Recomposer la lumière blanche</h4>
<p>On peut recomposer la lumière blanche avec un second prisme inversé, ou avec le <b>disque de Newton</b> : en tournant vite, ses secteurs colorés paraissent blancs.</p>
<h4>3. L'arc-en-ciel</h4>
<p>Les gouttes de pluie se comportent comme de petits prismes : elles décomposent la lumière du Soleil. On voit l'arc-en-ciel quand on a le Soleil <b>dans le dos</b> et la pluie devant soi.</p>
<h4>4. Lumières monochromatiques</h4>
<div class="box">Une lumière <b>monochromatique</b> ne peut pas être décomposée (par exemple la lumière d'un laser). Une lumière <b>polychromatique</b> est formée de plusieurs radiations (lumière blanche).</div>
<h4>5. La couleur des objets</h4>
<ul><li>Un objet éclairé en lumière blanche <b>diffuse</b> certaines couleurs et <b>absorbe</b> les autres. Une feuille verte diffuse le vert.</li><li>Un objet blanc diffuse toutes les couleurs ; un objet noir les absorbe toutes.</li><li>Un <b>filtre</b> coloré ne laisse passer que sa couleur.</li></ul>
<div class="ex">Une tomate rouge éclairée en lumière verte paraît <b>noire</b> : elle absorbe le vert et il n'y a pas de rouge à diffuser.</div>
<div class="warn">Un objet noir chauffe plus au soleil qu'un objet blanc, car il absorbe toute la lumière. C'est pourquoi on porte des habits clairs quand il fait chaud.</div>
<div class="exo"><p>Quelle couleur aura un tissu blanc éclairé à travers un filtre rouge ?</p>
<details><summary>Voir la correction</summary><p>Le filtre ne laisse passer que le rouge. Le tissu blanc diffuse toutes les couleurs qu'il reçoit : il paraît <b>rouge</b>.</p></details></div>`},

'3e|Sciences physiques|2':{dur:16,html:R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Représenter une force par un vecteur</li><li>Calculer le poids et distinguer poids et masse</li><li>Connaître la condition d'équilibre d'un solide</li></ul></div>
<h4>1. Notion de force</h4>
<div class="def">Une <b>force</b> modélise une action mécanique capable de mettre en mouvement un objet, de modifier son mouvement ou de le déformer. Elle se mesure avec un <b>dynamomètre</b>, en <b>newtons</b> (N).</div>
<div class="box">Une force est représentée par un <b>vecteur</b> avec 4 caractéristiques : point d'application, direction, sens, valeur (intensité).</div>
<p>On distingue les forces <b>de contact</b> (poussée, tension d'un fil, réaction d'un support) et les forces <b>à distance</b> (poids, force magnétique, force électrique).</p>
<h4>2. Le poids</h4>
<div class="box">\[P = m \times g\]\(P\) en N, \(m\) en kg, \(g\) intensité de la pesanteur en N/kg (\(g \approx 10\) N/kg sur Terre, \(\approx 1{,}6\) N/kg sur la Lune).</div>
<p>Caractéristiques du poids : appliqué au <b>centre de gravité</b>, direction <b>verticale</b>, sens <b>vers le bas</b>.</p>
<table><tr><th></th><th>Masse</th><th>Poids</th></tr><tr><td>Nature</td><td>Quantité de matière</td><td>Force d'attraction de la Terre</td></tr><tr><td>Unité</td><td>kg</td><td>N</td></tr><tr><td>Instrument</td><td>Balance</td><td>Dynamomètre</td></tr><tr><td>Dépend du lieu ?</td><td>Non</td><td>Oui</td></tr></table>
<div class="ex">Un sac de riz de 25 kg : \(P = 25 \times 10 = 250\) N sur Terre, et \(25 \times 1{,}6 = 40\) N sur la Lune. Sa masse reste 25 kg partout.</div>
<h4>3. Équilibre d'un solide soumis à deux forces</h4>
<div class="box">Un solide soumis à deux forces est en équilibre si ces forces ont <b>la même droite d'action</b>, des <b>sens opposés</b> et <b>la même valeur</b> : \(\vec F_1 + \vec F_2 = \vec 0\).</div>
<div class="ex">Une lampe suspendue à un fil : le poids \(\vec P\) (vers le bas) et la tension \(\vec T\) du fil (vers le haut) se compensent. Donc \(T = P\).</div>
<div class="meth"><b>Représenter une force</b> : choisir une échelle (par exemple 1 cm pour 10 N), partir du point d'application, tracer la flèche dans la bonne direction et le bon sens, avec la longueur correspondant à la valeur.</div>
<div class="exo"><p>Un objet a un poids de 30 N sur Terre (\(g = 10\) N/kg). Quelle est sa masse ? Quel serait son poids sur la Lune ?</p>
<details><summary>Voir la correction</summary><p>\(m = \dfrac{P}{g} = \dfrac{30}{10} = 3\) kg. Sur la Lune : \(P = 3 \times 1{,}6 = 4{,}8\) N.</p></details></div>`},

'3e|Sciences physiques|3':{dur:16,html:R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Calculer le travail d'une force</li><li>Calculer une puissance mécanique</li><li>Utiliser le rendement</li></ul></div>
<h4>1. Le travail d'une force</h4>
<div class="def">Une force <b>travaille</b> quand son point d'application se déplace. Pour une force constante parallèle au déplacement : \[W = F \times d\]\(W\) en joules (J), \(F\) en N, \(d\) en m.</div>
<ul><li>Force dans le sens du déplacement : travail <b>moteur</b> (\(W > 0\)).</li><li>Force opposée au déplacement : travail <b>résistant</b> (\(W < 0\)), comme les frottements.</li><li>Force perpendiculaire au déplacement : travail <b>nul</b>.</li></ul>
<h4>2. Travail du poids</h4>
<div class="box">\[W(\vec P) = P \times h = m\,g\,h\]\(h\) est la différence de hauteur. Le travail est moteur quand l'objet descend, résistant quand il monte.</div>
<div class="ex">On monte un seau d'eau de 12 kg d'un puits de 15 m : \(W = 12 \times 10 \times 15 = 1\,800\) J (travail résistant du poids : \(-1\,800\) J).</div>
<h4>3. La puissance</h4>
<div class="box">\[\mathcal{P} = \frac{W}{t}\]\(\mathcal{P}\) en watts (W), \(W\) en J, \(t\) en s. Aussi : \(\mathcal{P} = F \times v\) (force × vitesse).</div>
<div class="ex">Si le seau est monté en 30 s : \(\mathcal{P} = \dfrac{1\,800}{30} = 60\) W.</div>
<h4>4. Rendement</h4>
<div class="box">\[\eta = \frac{\text{énergie (ou puissance) utile}}{\text{énergie (ou puissance) reçue}} \qquad 0 < \eta < 1\]</div>
<div class="ex">Un moteur reçoit 2 000 W et fournit 1 600 W de puissance mécanique : \(\eta = \dfrac{1\,600}{2\,000} = 0{,}8\), soit 80 %. Les 400 W restants sont perdus en chaleur.</div>
<div class="warn">Ne pas confondre le travail \(W\) (en J) et le watt W (unité de puissance). Convertir les minutes en secondes et les cm en m.</div>
<div class="exo"><p>Une grue soulève une charge de 500 kg à 20 m de hauteur en 40 s. Calculer le travail du poids (en valeur absolue) et la puissance de la grue.</p>
<details><summary>Voir la correction</summary><p>\(W = m\,g\,h = 500 \times 10 \times 20 = 100\,000\) J \(= 100\) kJ.</p><p>\(\mathcal{P} = \dfrac{100\,000}{40} = 2\,500\) W \(= 2{,}5\) kW.</p></details></div>`},

'3e|Sciences physiques|4':{dur:18,html:R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Expliquer l'électrisation des corps</li><li>Utiliser la loi d'Ohm</li><li>Calculer des résistances en série et en parallèle</li></ul></div>
<h4>1. L'électrisation</h4>
<p>Un corps frotté (une règle en plastique frottée avec de la laine) peut attirer de petits morceaux de papier : il est <b>électrisé</b>. Il existe deux sortes de charges : positives et négatives.</p>
<div class="box">Deux corps de charges <b>de même signe</b> se repoussent ; deux corps de charges <b>de signes contraires</b> s'attirent.</div>
<p>L'électrisation s'explique par un transfert d'<b>électrons</b> : un corps qui gagne des électrons devient négatif, un corps qui en perd devient positif. Elle peut se faire par frottement, par contact ou par influence.</p>
<h4>2. Le courant électrique</h4>
<p>Dans un métal, le courant est un déplacement d'électrons. Par convention, le courant circule du pôle + vers le pôle − à l'extérieur du générateur.</p>
<h4>3. La résistance et la loi d'Ohm</h4>
<div class="box">\[U = R \times I\]\(U\) en volts (V), \(R\) en ohms (Ω), \(I\) en ampères (A).</div>
<div class="ex">Une résistance de 220 Ω parcourue par 0,05 A : \(U = 220 \times 0{,}05 = 11\) V.</div>
<p>La caractéristique \(U = f(I)\) d'un résistor est une <b>droite passant par l'origine</b> : la tension est proportionnelle à l'intensité.</p>
<h4>4. Associations de résistances</h4>
<div class="box">En <b>série</b> : \(R = R_1 + R_2\).En <b>parallèle</b> : \[\frac{1}{R} = \frac{1}{R_1} + \frac{1}{R_2} \quad\text{soit}\quad R = \frac{R_1 R_2}{R_1 + R_2}\]</div>
<div class="ex">\(R_1 = 30\ \Omega\) et \(R_2 = 60\ \Omega\). En série : \(R = 90\ \Omega\). En parallèle : \(R = \dfrac{30 \times 60}{90} = 20\ \Omega\).</div>
<div class="warn">En parallèle, la résistance équivalente est toujours <b>plus petite</b> que la plus petite des résistances.</div>
<h4>5. Code des couleurs et sécurité</h4>
<p>La valeur d'une résistance est indiquée par des anneaux de couleur. Un court-circuit (résistance quasi nulle) provoque un courant très intense et un échauffement dangereux : on protège les installations avec des <b>fusibles</b> et des disjoncteurs.</p>
<div class="exo"><p>Deux résistances de 40 Ω sont montées en parallèle sous une tension de 12 V. Calculer la résistance équivalente et l'intensité totale.</p>
<details><summary>Voir la correction</summary><p>\(R = \dfrac{40 \times 40}{40 + 40} = 20\ \Omega\). \(I = \dfrac{U}{R} = \dfrac{12}{20} = 0{,}6\) A.</p></details></div>`},

'3e|Sciences physiques|5':{dur:14,html:R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Calculer la puissance électrique d'un appareil</li><li>Calculer l'énergie consommée et son coût</li><li>Connaître l'effet Joule</li></ul></div>
<h4>1. Puissance électrique</h4>
<div class="box">\[\mathcal{P} = U \times I\]\(\mathcal{P}\) en watts (W), \(U\) en V, \(I\) en A. Pour un résistor : \(\mathcal{P} = R\,I^2 = \dfrac{U^2}{R}\).</div>
<p>La puissance <b>nominale</b> est indiquée sur l'appareil (par exemple « 220 V – 1 000 W » pour un fer à repasser).</p>
<div class="ex">Une lampe « 220 V – 60 W » : \(I = \dfrac{\mathcal{P}}{U} = \dfrac{60}{220} \approx 0{,}27\) A.</div>
<h4>2. Énergie électrique</h4>
<div class="box">\[E = \mathcal{P} \times t\]En joules (J) si \(\mathcal{P}\) en W et \(t\) en s ; en <b>kilowattheures</b> (kWh) si \(\mathcal{P}\) en kW et \(t\) en h.\[1\ \text{kWh} = 3{,}6 \times 10^6\ \text{J}\]</div>
<div class="ex">Un ventilateur de 75 W fonctionne 8 h par jour pendant 30 jours : \(E = 0{,}075 \times 8 \times 30 = 18\) kWh. À 120 F le kWh, cela coûte \(18 \times 120 = 2\,160\) F.</div>
<h4>3. L'effet Joule</h4>
<p>Tout conducteur parcouru par un courant <b>s'échauffe</b> : c'est l'effet Joule. Il est utile dans les radiateurs, fers à repasser, bouilloires et fusibles, mais il cause des pertes dans les lignes et les appareils.</p>
<h4>4. Économiser l'énergie</h4>
<ul><li>Utiliser des lampes à basse consommation ou LED.</li><li>Éteindre les appareils inutiles (la veille consomme aussi).</li><li>Choisir des appareils économes.</li></ul>
<div class="meth"><b>Lire un compteur</b> : l'énergie consommée sur une période est la différence entre deux relevés du compteur (en kWh).</div>
<div class="warn">Pour un calcul en kWh, convertir les watts en kilowatts (diviser par 1 000) et les minutes en heures (diviser par 60).</div>
<div class="exo"><p>Une bouilloire de 2 000 W chauffe l'eau pendant 6 minutes. Quelle énergie consomme-t-elle, en kWh puis en joules ?</p>
<details><summary>Voir la correction</summary><p>\(E = 2 \times \dfrac{6}{60} = 0{,}2\) kWh. En joules : \(E = 2\,000 \times 360 = 720\,000\) J, soit \(7{,}2 \times 10^5\) J.</p></details></div>`},

'3e|Sciences physiques|6':{dur:14,html:R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Classer une solution grâce à son pH</li><li>Connaître les ions responsables de l'acidité et de la basicité</li><li>Décrire la dilution et les précautions d'usage</li></ul></div>
<h4>1. L'échelle de pH</h4>
<div class="box">Le pH varie de 0 à 14 (à 25 °C) :<ul><li>\(\mathrm{pH} < 7\) : solution <b>acide</b> ;</li><li>\(\mathrm{pH} = 7\) : solution <b>neutre</b> (eau pure) ;</li><li>\(\mathrm{pH} > 7\) : solution <b>basique</b>.</li></ul></div>
<p>On mesure le pH avec du <b>papier pH</b> ou un <b>pH-mètre</b> (plus précis).</p>
<table><tr><th>Solution</th><th>pH approximatif</th></tr><tr><td>Jus de citron</td><td>2</td></tr><tr><td>Vinaigre</td><td>3</td></tr><tr><td>Eau pure</td><td>7</td></tr><tr><td>Eau de mer</td><td>8</td></tr><tr><td>Eau de javel</td><td>11 à 12</td></tr><tr><td>Soude</td><td>13 à 14</td></tr></table>
<h4>2. Les ions responsables</h4>
<div class="box">Une solution acide contient plus d'ions <b>hydrogène</b> \(\mathrm{H^+}\) que d'ions hydroxyde. Une solution basique contient plus d'ions <b>hydroxyde</b> \(\mathrm{OH^-}\). Dans une solution neutre, il y en a autant.</div>
<p>Plus une solution est acide, plus son pH est petit (plus il y a d'ions \(\mathrm{H^+}\)).</p>
<h4>3. Les indicateurs colorés</h4>
<p>Le <b>BBT</b> (bleu de bromothymol) est jaune en milieu acide, vert en milieu neutre et bleu en milieu basique. La phénolphtaléine devient rose en milieu basique.</p>
<h4>4. La dilution</h4>
<p>Quand on dilue une solution acide avec de l'eau, son pH <b>augmente</b> et se rapproche de 7. Quand on dilue une solution basique, son pH <b>diminue</b> vers 7.</p>
<h4>5. Réaction acide-base</h4>
<p>Un acide et une base réagissent ensemble : c'est la <b>neutralisation</b>. \(\mathrm{H^+} + \mathrm{OH^-} \to \mathrm{H_2O}\). La réaction dégage de la chaleur.</p>
<div class="warn">Sécurité : porter des lunettes et des gants. Pour diluer un acide concentré, on verse toujours l'<b>acide dans l'eau</b>, jamais l'inverse (risque de projections).</div>
<div class="exo"><p>On ajoute progressivement de la soude à de l'acide chlorhydrique contenant du BBT. Comment évoluent le pH et la couleur ?</p>
<details><summary>Voir la correction</summary><p>Au début, la solution est acide : BBT jaune, pH faible. Le pH augmente au fur et à mesure : à la neutralisation, pH = 7 et BBT vert. Avec un excès de soude, la solution devient basique : pH > 7, BBT bleu.</p></details></div>`},

'3e|Sciences physiques|7':{dur:14,html:R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Décrire l'électrolyse de l'eau</li><li>Identifier les gaz produits</li><li>Écrire l'équation-bilan de la synthèse de l'eau</li></ul></div>
<h4>1. L'électrolyse de l'eau</h4>
<p>On fait passer un courant continu dans de l'eau additionnée d'un peu de soude (pour la rendre conductrice), avec deux électrodes et deux tubes à essais retournés.</p>
<div class="box"><ul><li>À la <b>cathode</b> (borne −) : dégagement de <b>dihydrogène</b> \(\mathrm{H_2}\).</li><li>À l'<b>anode</b> (borne +) : dégagement de <b>dioxygène</b> \(\mathrm{O_2}\).</li><li>Le volume de dihydrogène est le <b>double</b> de celui du dioxygène.</li></ul></div>
<div class="box">\[2\,\mathrm{H_2O} \longrightarrow 2\,\mathrm{H_2} + \mathrm{O_2}\]</div>
<h4>2. Identifier les gaz</h4>
<ul><li><b>Dihydrogène</b> : une flamme approchée provoque une petite <b>détonation</b> (« aboiement »).</li><li><b>Dioxygène</b> : il <b>rallume</b> une bûchette qui présente un point incandescent.</li></ul>
<h4>3. La synthèse de l'eau</h4>
<p>Dans un eudiomètre, une étincelle fait réagir le dihydrogène et le dioxygène : il se forme de l'eau. La réaction est explosive et dégage de la chaleur.</p>
<div class="box">\[2\,\mathrm{H_2} + \mathrm{O_2} \longrightarrow 2\,\mathrm{H_2O}\]</div>
<p>Électrolyse et synthèse montrent que l'eau est un corps <b>composé</b> d'hydrogène et d'oxygène.</p>
<div class="meth"><b>Équilibrer une équation</b> : le nombre d'atomes de chaque élément doit être le même des deux côtés. Ici : 4 atomes H et 2 atomes O de chaque côté.</div>
<div class="ex">On veut obtenir 30 mL de dihydrogène par électrolyse : on obtient en même temps 15 mL de dioxygène.</div>
<div class="exo"><p>On fait réagir 40 cm³ de dihydrogène avec 30 cm³ de dioxygène. Quel gaz reste-t-il, et en quel volume ?</p>
<details><summary>Voir la correction</summary><p>Le dihydrogène réagit avec la moitié de son volume de dioxygène : 40 cm³ de \(\mathrm{H_2}\) consomment 20 cm³ de \(\mathrm{O_2}\).</p><p>Il reste \(30 - 20 = 10\) cm³ de <b>dioxygène</b>.</p></details></div>`},

'3e|Sciences physiques|8':{dur:16,html:R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Reconnaître les alcanes et quelques hydrocarbures</li><li>Écrire l'équation de combustion d'un alcane</li><li>Connaître les dangers des combustions incomplètes</li></ul></div>
<h4>1. Les hydrocarbures</h4>
<div class="def">Un <b>hydrocarbure</b> est un composé formé uniquement de <b>carbone</b> et d'<b>hydrogène</b>. Ils proviennent surtout du pétrole et du gaz naturel.</div>
<h4>2. Les alcanes</h4>
<div class="box">Formule générale : \(\mathrm{C_nH_{2n+2}}\). Chaque carbone forme 4 liaisons simples.</div>
<table><tr><th>\(n\)</th><th>Nom</th><th>Formule</th><th>Utilisation</th></tr>
<tr><td>1</td><td>Méthane</td><td>\(\mathrm{CH_4}\)</td><td>Gaz naturel, biogaz</td></tr>
<tr><td>2</td><td>Éthane</td><td>\(\mathrm{C_2H_6}\)</td><td>—</td></tr>
<tr><td>3</td><td>Propane</td><td>\(\mathrm{C_3H_8}\)</td><td>Gaz en bouteille</td></tr>
<tr><td>4</td><td>Butane</td><td>\(\mathrm{C_4H_{10}}\)</td><td>Gaz domestique</td></tr></table>
<h4>3. La combustion complète</h4>
<p>Avec suffisamment de dioxygène, un alcane brûle avec une flamme <b>bleue</b> et produit du <b>dioxyde de carbone</b> et de l'<b>eau</b>.</p>
<div class="box">\[\mathrm{CH_4} + 2\,\mathrm{O_2} \longrightarrow \mathrm{CO_2} + 2\,\mathrm{H_2O}\]\[2\,\mathrm{C_4H_{10}} + 13\,\mathrm{O_2} \longrightarrow 8\,\mathrm{CO_2} + 10\,\mathrm{H_2O}\]</div>
<p>Tests : l'eau de chaux se <b>trouble</b> en présence de \(\mathrm{CO_2}\) ; le sulfate de cuivre anhydre devient <b>bleu</b> en présence d'eau.</p>
<h4>4. La combustion incomplète</h4>
<p>Avec trop peu de dioxygène, la flamme est <b>jaune</b> et fumeuse : il se forme du <b>carbone</b> (suie) et du <b>monoxyde de carbone</b> (CO).</p>
<div class="warn">Le monoxyde de carbone est un gaz <b>incolore, inodore et mortel</b>. Il ne faut jamais utiliser un réchaud ou un fourneau à charbon dans une pièce fermée : il faut toujours aérer.</div>
<h4>5. Autres hydrocarbures</h4>
<p>Les <b>alcènes</b> (\(\mathrm{C_nH_{2n}}\), avec une double liaison, comme l'éthylène) servent à fabriquer des matières plastiques par polymérisation (polyéthylène des sachets).</p>
<div class="exo"><p>Écrire et équilibrer l'équation de combustion complète du propane.</p>
<details><summary>Voir la correction</summary>\[\mathrm{C_3H_8} + 5\,\mathrm{O_2} \longrightarrow 3\,\mathrm{CO_2} + 4\,\mathrm{H_2O}\]<p>Vérification : 3 C, 8 H et 10 O de chaque côté.</p></details></div>`},

'3e|Sciences physiques|9':{dur:14,html:R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Décrire l'oxydation du fer, de l'aluminium et du cuivre</li><li>Écrire les équations d'oxydation</li><li>Connaître les moyens de protéger les métaux</li></ul></div>
<h4>1. Les métaux usuels</h4>
<table><tr><th>Métal</th><th>Symbole</th><th>Propriétés et usages</th></tr>
<tr><td>Fer</td><td>Fe</td><td>Attiré par l'aimant ; constructions, outils</td></tr>
<tr><td>Aluminium</td><td>Al</td><td>Léger ; casseroles, fenêtres, avions</td></tr>
<tr><td>Cuivre</td><td>Cu</td><td>Rougeâtre, très bon conducteur ; fils électriques</td></tr>
<tr><td>Zinc</td><td>Zn</td><td>Protège le fer ; toitures, gouttières</td></tr></table>
<h4>2. L'oxydation à l'air</h4>
<div class="def">Une <b>oxydation</b> est une réaction d'un corps avec le dioxygène. Elle produit un <b>oxyde</b>.</div>
<div class="box">Combustion vive du fer : \[3\,\mathrm{Fe} + 2\,\mathrm{O_2} \longrightarrow \mathrm{Fe_3O_4}\]\[4\,\mathrm{Al} + 3\,\mathrm{O_2} \longrightarrow 2\,\mathrm{Al_2O_3}\]\[2\,\mathrm{Cu} + \mathrm{O_2} \longrightarrow 2\,\mathrm{CuO}\]</div>
<h4>3. La rouille</h4>
<p>À l'air humide, le fer se transforme lentement en <b>rouille</b> (oxyde de fer hydraté). La rouille est <b>poreuse</b> : elle laisse passer l'air et l'eau, et le fer peut être rongé entièrement.</p>
<div class="box">L'aluminium, lui, se couvre d'une fine couche d'alumine \(\mathrm{Al_2O_3}\) <b>imperméable</b> qui le protège : il ne se corrode pas en profondeur.</div>
<h4>4. Protéger le fer</h4>
<ul><li>Peinture, vernis, graisse : ils isolent le fer de l'air et de l'eau.</li><li><b>Galvanisation</b> : recouvrir le fer d'une couche de zinc (tôles galvanisées).</li><li>Alliages comme l'<b>acier inoxydable</b>.</li></ul>
<div class="warn">Le bord de mer (air humide et salé, comme à Dakar ou Saint-Louis) accélère beaucoup la formation de la rouille.</div>
<div class="exo"><p>Pourquoi une casserole en aluminium ne rouille-t-elle pas comme une tôle de fer ?</p>
<details><summary>Voir la correction</summary><p>L'aluminium s'oxyde aussi, mais il forme une couche d'alumine très fine et imperméable qui empêche l'air et l'eau d'atteindre le métal. La rouille du fer, au contraire, est poreuse et laisse la corrosion continuer.</p></details></div>`}
}});
})();
