/* Sunu Jàng — 2nde S et 1ère S · Sciences physiques : leçons complètes. */
(function(){const R=String.raw;
(window.SJ_CONTENT=window.SJ_CONTENT||[]).push({lessons:{

'2nde|Sciences physiques|0':{dur:16,html:R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Décrire un mouvement par rapport à un référentiel</li><li>Calculer une vitesse moyenne et une vitesse instantanée</li><li>Reconnaître les mouvements uniforme et varié</li></ul></div>
<h4>1. Relativité du mouvement</h4>
<div class="def">Un <b>référentiel</b> est l'objet par rapport auquel on étudie le mouvement. Un passager assis dans un car « Ndiaga Ndiaye » est immobile par rapport au car, mais en mouvement par rapport à la route.</div>
<p>La <b>trajectoire</b> est l'ensemble des positions occupées : rectiligne (droite), circulaire (cercle) ou curviligne.</p>
<h4>2. Vitesse moyenne</h4>
<div class="box">\[v_m = \frac{d}{\Delta t}\]\(d\) en m, \(\Delta t\) en s, \(v\) en m/s. Conversion : \(1\ \text{m/s} = 3{,}6\ \text{km/h}\).</div>
<div class="ex">Dakar–Thiès (70 km) en 1 h 10 min : \(v_m = \dfrac{70}{7/6} = 60\) km/h, soit \(\dfrac{60}{3{,}6} \approx 16{,}7\) m/s.</div>
<h4>3. Vitesse instantanée</h4>
<p>Sur une chronophotographie (positions à intervalles \(\tau\) réguliers), la vitesse au point \(M_i\) est approchée par :</p>
<div class="box">\[v_i \approx \frac{M_{i-1}M_{i+1}}{2\tau}\]Le vecteur vitesse est tangent à la trajectoire, dans le sens du mouvement.</div>
<h4>4. Types de mouvements</h4>
<table><tr><th>Mouvement</th><th>Chronophotographie</th></tr>
<tr><td>Uniforme</td><td>Points équidistants : vitesse constante</td></tr>
<tr><td>Accéléré</td><td>Distances croissantes</td></tr>
<tr><td>Ralenti (décéléré)</td><td>Distances décroissantes</td></tr></table>
<div class="box">Mouvement rectiligne uniforme : \(x(t) = v\,t + x_0\).</div>
<h4>5. Mouvement circulaire uniforme</h4>
<p>Pour un point tournant sur un cercle de rayon \(R\) : vitesse angulaire \(\omega = \dfrac{\Delta\theta}{\Delta t}\) (rad/s), et \(v = R\,\omega\). Période \(T = \dfrac{2\pi}{\omega}\).</p>
<div class="warn">Toujours convertir dans les unités du système international : km en m, min et h en s.</div>
<div class="exo"><p>Une roue de rayon 0,3 m fait 2 tours par seconde. Calculer \(\omega\) et la vitesse d'un point de la jante.</p>
<details><summary>Voir la correction</summary><p>\(\omega = 2 \times 2\pi = 4\pi \approx 12{,}6\) rad/s. \(v = R\,\omega = 0{,}3 \times 12{,}6 \approx 3{,}8\) m/s.</p></details></div>`},

'2nde|Sciences physiques|1':{dur:16,html:R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Représenter les forces exercées sur un solide</li><li>Connaître le poids, la tension, la réaction</li><li>Appliquer les conditions d'équilibre</li></ul></div>
<h4>1. Les forces</h4>
<div class="box">Une force est représentée par un vecteur : point d'application, direction, sens, intensité (en N). On la mesure avec un dynamomètre.</div>
<table><tr><th>Force</th><th>Caractéristiques</th></tr>
<tr><td>Poids \(\vec P\)</td><td>Centre de gravité, verticale, vers le bas, \(P = mg\)</td></tr>
<tr><td>Tension d'un fil \(\vec T\)</td><td>Point d'attache, direction du fil, vers le fil</td></tr>
<tr><td>Réaction d'un support \(\vec R\)</td><td>Perpendiculaire au support s'il n'y a pas de frottement</td></tr>
<tr><td>Tension d'un ressort</td><td>\(T = k\,|\Delta\ell|\), \(k\) raideur en N/m</td></tr></table>
<h4>2. Principe des actions réciproques</h4>
<p>Si un corps A exerce une force sur B, alors B exerce sur A une force de même droite d'action, même intensité, sens opposé : \(\vec F_{A/B} = -\vec F_{B/A}\).</p>
<h4>3. Équilibre d'un solide</h4>
<div class="box"><ul><li><b>Deux forces</b> : même droite d'action, sens opposés, même intensité.</li><li><b>Trois forces non parallèles</b> : elles sont coplanaires, leurs droites d'action sont concourantes, et \(\vec F_1 + \vec F_2 + \vec F_3 = \vec 0\).</li></ul></div>
<div class="meth"><ol><li>Préciser le système et faire le bilan des forces.</li><li>Écrire la condition d'équilibre vectorielle.</li><li>La <b>projeter</b> sur deux axes perpendiculaires (ou construire le triangle des forces).</li><li>Résoudre pour trouver les inconnues.</li></ol></div>
<div class="ex">Un solide de poids 20 N est posé sur un plan incliné de 30°, retenu par un fil parallèle au plan, sans frottement. Projection sur l'axe du plan : \(T = P\sin 30° = 10\) N. Projection perpendiculaire : \(R = P\cos 30° \approx 17{,}3\) N.</div>
<h4>4. Moment d'une force</h4>
<p>Pour un solide mobile autour d'un axe, \(\mathcal{M} = F \times d\) (\(d\) : distance entre la droite d'action et l'axe). À l'équilibre, la somme des moments est nulle.</p>
<div class="exo"><p>Un ressort de raideur 50 N/m s'allonge de 4 cm quand on y suspend un objet. Quelle est la masse de l'objet ? (\(g = 10\) N/kg)</p>
<details><summary>Voir la correction</summary><p>À l'équilibre, \(T = P\) : \(k\,\Delta\ell = mg\), donc \(m = \dfrac{50 \times 0{,}04}{10} = 0{,}2\) kg \(= 200\) g.</p></details></div>`},

'2nde|Sciences physiques|2':{dur:14,html:R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Mesurer intensité et tension</li><li>Appliquer les lois des nœuds et des mailles</li><li>Comprendre la nature du courant</li></ul></div>
<h4>1. Le courant électrique</h4>
<p>Dans les métaux, le courant est un déplacement d'<b>électrons</b> ; dans les solutions, un déplacement d'<b>ions</b>. Sens conventionnel : du pôle + au pôle − à l'extérieur du générateur.</p>
<div class="box">Quantité d'électricité : \(Q = I \times t\) (en coulombs C). Charge élémentaire : \(e = 1{,}6 \times 10^{-19}\) C.</div>
<h4>2. Mesures</h4>
<table><tr><th>Grandeur</th><th>Appareil</th><th>Branchement</th><th>Unité</th></tr>
<tr><td>Intensité \(I\)</td><td>Ampèremètre</td><td>En <b>série</b></td><td>Ampère (A)</td></tr>
<tr><td>Tension \(U\)</td><td>Voltmètre</td><td>En <b>dérivation</b></td><td>Volt (V)</td></tr></table>
<h4>3. Lois des circuits</h4>
<div class="box"><ul><li><b>Loi des nœuds</b> : la somme des intensités qui arrivent à un nœud est égale à la somme de celles qui en partent.</li><li><b>Loi des mailles</b> : dans une maille, la somme algébrique des tensions est nulle.</li><li>En série, l'intensité est la même partout ; en dérivation, la tension est la même aux bornes des branches.</li></ul></div>
<div class="ex">Un nœud reçoit 0,5 A et alimente deux branches. Si l'une est parcourue par 0,2 A, l'autre l'est par 0,3 A.</div>
<h4>4. Générateur</h4>
<p>Un générateur réel a une f.é.m. \(E\) et une résistance interne \(r\) : \(U = E - r\,I\).</p>
<div class="warn">Ne jamais brancher un ampèremètre directement aux bornes d'un générateur : court-circuit.</div>
<div class="exo"><p>Un courant de 0,2 A circule pendant 5 minutes. Quelle quantité d'électricité a traversé le circuit ? Combien d'électrons ?</p>
<details><summary>Voir la correction</summary><p>\(Q = 0{,}2 \times 300 = 60\) C. Nombre d'électrons : \(\dfrac{60}{1{,}6\times10^{-19}} \approx 3{,}75 \times 10^{20}\).</p></details></div>`},

'2nde|Sciences physiques|3':{dur:14,html:R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Tracer et exploiter la caractéristique d'un dipôle</li><li>Appliquer la loi d'Ohm et les associations de résistances</li><li>Utiliser le point de fonctionnement</li></ul></div>
<h4>1. Caractéristique d'un dipôle</h4>
<p>C'est la courbe \(U = f(I)\). Un dipôle est <b>passif</b> si \(U = 0\) quand \(I = 0\) (résistor, lampe, diode).</p>
<h4>2. Loi d'Ohm</h4>
<div class="box">Pour un résistor (conducteur ohmique) : \[U = R\,I\]La caractéristique est une droite passant par l'origine, de coefficient directeur \(R\).</div>
<h4>3. Associations</h4>
<div class="box">Série : \(R_{\text{éq}} = R_1 + R_2 + \dots\)<br>Parallèle : \(\dfrac{1}{R_{\text{éq}}} = \dfrac{1}{R_1} + \dfrac{1}{R_2} + \dots\)</div>
<h4>4. Diode</h4>
<p>Une diode ne laisse passer le courant que dans un sens (sens passant), au-delà d'une tension seuil (environ 0,6 V pour le silicium). La diode Zener et la LED ont des usages particuliers (régulation, éclairage).</p>
<h4>5. Point de fonctionnement</h4>
<div class="meth">Quand un générateur alimente un dipôle, \(U\) et \(I\) sont communs : on trouve le point de fonctionnement à l'<b>intersection</b> des deux caractéristiques, ou en résolvant \(E - rI = RI\), soit \(I = \dfrac{E}{R + r}\).</div>
<div class="ex">Pile \(E = 4{,}5\) V, \(r = 1{,}5\ \Omega\), résistor \(R = 7{,}5\ \Omega\) : \(I = \dfrac{4{,}5}{9} = 0{,}5\) A et \(U = 7{,}5 \times 0{,}5 = 3{,}75\) V.</div>
<div class="exo"><p>Trois résistances de 6 Ω sont montées en parallèle. Quelle est la résistance équivalente ?</p>
<details><summary>Voir la correction</summary><p>\(\dfrac{1}{R} = \dfrac{3}{6} = \dfrac{1}{2}\), donc \(R = 2\ \Omega\).</p></details></div>`},

'2nde|Sciences physiques|4':{dur:16,html:R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Décrire la structure de l'atome</li><li>Écrire une configuration électronique</li><li>Utiliser la classification périodique</li></ul></div>
<h4>1. Constitution de l'atome</h4>
<div class="box">Un atome est formé d'un <b>noyau</b> (protons et neutrons) et d'<b>électrons</b>. Notation \({}^{A}_{Z}\mathrm{X}\) : \(Z\) protons (numéro atomique), \(A\) nucléons, \(N = A - Z\) neutrons. L'atome est électriquement neutre : \(Z\) électrons.</div>
<div class="ex">\({}^{23}_{11}\mathrm{Na}\) : 11 protons, 12 neutrons, 11 électrons.</div>
<p>Des <b>isotopes</b> ont le même \(Z\) mais des \(A\) différents (\({}^{12}\mathrm{C}\) et \({}^{14}\mathrm{C}\)). Presque toute la masse est dans le noyau.</p>
<h4>2. Répartition des électrons</h4>
<div class="box">Couches K (2 électrons max), L (8), M (8 pour les 20 premiers éléments). On remplit dans l'ordre.</div>
<div class="ex">Sodium (\(Z = 11\)) : \(\mathrm{K^2L^8M^1}\). Chlore (\(Z = 17\)) : \(\mathrm{K^2L^8M^7}\).</div>
<p>Les électrons de la dernière couche sont les électrons <b>périphériques</b> (de valence).</p>
<h4>3. La classification périodique</h4>
<ul><li>Les éléments sont rangés par \(Z\) croissant.</li><li>Une <b>ligne (période)</b> correspond à une même couche externe en cours de remplissage.</li><li>Une <b>colonne (famille)</b> regroupe les éléments ayant le même nombre d'électrons périphériques : propriétés chimiques voisines.</li></ul>
<table><tr><th>Famille</th><th>Électrons périphériques</th><th>Exemples</th></tr><tr><td>Alcalins</td><td>1</td><td>Li, Na, K</td></tr><tr><td>Alcalino-terreux</td><td>2</td><td>Mg, Ca</td></tr><tr><td>Halogènes</td><td>7</td><td>F, Cl, Br</td></tr><tr><td>Gaz nobles</td><td>8 (2 pour He)</td><td>He, Ne, Ar</td></tr></table>
<h4>4. Règles du duet et de l'octet</h4>
<p>Les atomes tendent à acquérir la structure du gaz noble le plus proche : ils forment des <b>ions</b> (\(\mathrm{Na^+}\), \(\mathrm{Cl^-}\)) ou des <b>liaisons covalentes</b> (molécules : \(\mathrm{H_2O}\), \(\mathrm{CH_4}\)).</p>
<div class="exo"><p>Le magnésium a \(Z = 12\). Donner sa configuration électronique et l'ion qu'il forme.</p>
<details><summary>Voir la correction</summary><p>\(\mathrm{K^2L^8M^2}\) : 2 électrons périphériques. Il les perd pour avoir la structure du néon : ion \(\mathrm{Mg^{2+}}\).</p></details></div>`},

'2nde|Sciences physiques|5':{dur:16,html:R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Utiliser la mole et la masse molaire</li><li>Calculer une concentration</li><li>Préparer une solution par dissolution ou dilution</li></ul></div>
<h4>1. La mole</h4>
<div class="box">La <b>mole</b> est l'unité de quantité de matière. Une mole contient \(N_A = 6{,}02 \times 10^{23}\) entités (constante d'Avogadro).\[n = \frac{m}{M} \qquad n = \frac{N}{N_A}\]\(M\) masse molaire en g/mol.</div>
<div class="ex">\(M(\mathrm{H_2O}) = 2 \times 1 + 16 = 18\) g/mol. 36 g d'eau contiennent \(n = \dfrac{36}{18} = 2\) mol.</div>
<h4>2. Les gaz</h4>
<div class="box">\[n = \frac{V}{V_m}\]Volume molaire : \(V_m \approx 22{,}4\) L/mol à 0 °C et \(24\) L/mol à 20 °C (sous pression normale).</div>
<h4>3. Les solutions</h4>
<div class="box">Concentration molaire : \(C = \dfrac{n}{V}\) (mol/L). Concentration massique : \(C_m = \dfrac{m}{V}\) (g/L). Relation : \(C_m = C \times M\).</div>
<div class="ex">On dissout 5,85 g de NaCl (\(M = 58{,}5\) g/mol) dans 500 mL d'eau : \(n = 0{,}1\) mol et \(C = \dfrac{0{,}1}{0{,}5} = 0{,}2\) mol/L.</div>
<h4>4. La dilution</h4>
<div class="box">La quantité de soluté se conserve : \[C_1 V_1 = C_2 V_2\]</div>
<div class="meth"><b>Préparer 100 mL à 0,02 mol/L à partir d'une solution à 0,2 mol/L</b> : \(V_1 = \dfrac{0{,}02 \times 100}{0{,}2} = 10\) mL. Prélever 10 mL à la pipette jaugée, les verser dans une fiole jaugée de 100 mL, compléter avec de l'eau distillée jusqu'au trait, boucher et agiter.</div>
<div class="warn">Le facteur de dilution est \(F = \dfrac{C_1}{C_2} = \dfrac{V_2}{V_1}\). Ici \(F = 10\).</div>
<div class="exo"><p>Quelle masse de glucose (\(M = 180\) g/mol) faut-il pour préparer 250 mL d'une solution à 0,1 mol/L ?</p>
<details><summary>Voir la correction</summary><p>\(n = C\,V = 0{,}1 \times 0{,}25 = 0{,}025\) mol. \(m = n\,M = 0{,}025 \times 180 = 4{,}5\) g.</p></details></div>`},

'1ère|Sciences physiques|0':{dur:16,html:R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Calculer le travail d'une force constante</li><li>Calculer le travail du poids</li><li>Utiliser la puissance moyenne et instantanée</li></ul></div>
<h4>1. Travail d'une force constante</h4>
<div class="box">\[W_{AB}(\vec F) = \vec F \cdot \overrightarrow{AB} = F \times AB \times \cos\alpha\]\(\alpha\) est l'angle entre \(\vec F\) et le déplacement. \(W\) en joules (J).</div>
<ul><li>\(0 \leq \alpha < 90°\) : travail <b>moteur</b> (\(W > 0\)).</li><li>\(\alpha = 90°\) : travail <b>nul</b>.</li><li>\(90° < \alpha \leq 180°\) : travail <b>résistant</b> (\(W < 0\)).</li></ul>
<h4>2. Travail du poids</h4>
<div class="box">\[W_{AB}(\vec P) = m\,g\,(z_A - z_B)\]Il ne dépend pas du chemin suivi, seulement de la différence d'altitude.</div>
<div class="ex">Un élève de 50 kg monte 3 étages (9 m) : \(W(\vec P) = 50 \times 10 \times (0 - 9) = -4\,500\) J.</div>
<h4>3. Travail d'un couple et en rotation</h4>
<p>Pour un solide en rotation : \(W = \mathcal{M} \times \Delta\theta\) (moment en N·m, angle en rad).</p>
<h4>4. Puissance</h4>
<div class="box">Puissance moyenne : \(\mathcal{P}_m = \dfrac{W}{\Delta t}\). Puissance instantanée : \(\mathcal{P} = \vec F \cdot \vec v\). En rotation : \(\mathcal{P} = \mathcal{M}\,\omega\).</div>
<div class="ex">Si l'élève monte en 15 s, la puissance développée contre le poids est \(\dfrac{4\,500}{15} = 300\) W.</div>
<div class="warn">Le travail d'une force de frottement est toujours résistant : la force s'oppose au mouvement.</div>
<div class="exo"><p>On tire une caisse sur 10 m avec une force de 200 N faisant 60° avec l'horizontale. Calculer le travail.</p>
<details><summary>Voir la correction</summary><p>\(W = 200 \times 10 \times \cos 60° = 200 \times 10 \times 0{,}5 = 1\,000\) J (travail moteur).</p></details></div>`},

'1ère|Sciences physiques|1':{dur:18,html:R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Calculer l'énergie cinétique (translation et rotation)</li><li>Appliquer le théorème de l'énergie cinétique</li><li>Utiliser l'énergie potentielle et l'énergie mécanique</li></ul></div>
<h4>1. Énergie cinétique</h4>
<div class="box">Translation : \(E_c = \dfrac{1}{2}m\,v^2\). Rotation autour d'un axe : \(E_c = \dfrac{1}{2}J_\Delta\,\omega^2\) (\(J_\Delta\) moment d'inertie).</div>
<h4>2. Théorème de l'énergie cinétique (TEC)</h4>
<div class="box">\[E_c(B) - E_c(A) = \sum W_{AB}(\vec F_{\text{ext}})\]</div>
<div class="meth"><ol><li>Définir le système et les positions A et B.</li><li>Faire le bilan des forces.</li><li>Calculer le travail de chaque force entre A et B.</li><li>Écrire le TEC et en déduire la grandeur cherchée (vitesse, distance, force).</li></ol></div>
<div class="ex">Une bille part du repos et descend une pente sans frottement d'une hauteur de 0,8 m : \(\frac{1}{2}mv^2 = mgh\), donc \(v = \sqrt{2 \times 10 \times 0{,}8} = 4\) m/s.</div>
<h4>3. Énergie potentielle de pesanteur</h4>
<div class="box">\(E_{pp} = m\,g\,z + \text{constante}\) (on choisit une référence où \(E_{pp} = 0\)). Énergie potentielle élastique d'un ressort : \(E_{pe} = \dfrac{1}{2}k\,x^2\).</div>
<h4>4. Énergie mécanique</h4>
<div class="box">\[E_m = E_c + E_p\]Sans frottement, l'énergie mécanique se <b>conserve</b>. Avec frottements, elle diminue : \(\Delta E_m = W(\vec f)\).</div>
<div class="ex">Une pierre de 0,5 kg est lancée vers le haut à 10 m/s. Hauteur maximale (sans frottement) : \(\frac{1}{2}mv^2 = mgh\), donc \(h = \dfrac{v^2}{2g} = 5\) m.</div>
<div class="exo"><p>Une voiture de 1 000 kg roule à 20 m/s. Quelle est son énergie cinétique ? Quelle force de freinage constante l'arrête sur 50 m ?</p>
<details><summary>Voir la correction</summary><p>\(E_c = \frac{1}{2} \times 1\,000 \times 400 = 200\,000\) J.</p><p>TEC : \(0 - 200\,000 = -F \times 50\), donc \(F = 4\,000\) N.</p></details></div>`},

'1ère|Sciences physiques|2':{dur:16,html:R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Appliquer la loi de Coulomb</li><li>Décrire un champ électrostatique</li><li>Calculer le travail de la force électrique et une différence de potentiel</li></ul></div>
<h4>1. Loi de Coulomb</h4>
<div class="box">Deux charges ponctuelles \(q_1\) et \(q_2\) distantes de \(d\) exercent l'une sur l'autre des forces de valeur \[F = k\,\frac{|q_1\,q_2|}{d^2} \qquad k = 9 \times 10^9\ \text{N·m}^2\text{/C}^2\]Attraction si les charges sont de signes contraires, répulsion sinon.</div>
<h4>2. Le champ électrostatique</h4>
<div class="box">Une charge \(q\) placée en un point où règne un champ \(\vec E\) subit la force \[\vec F = q\,\vec E\]\(E\) en V/m (ou N/C). Si \(q > 0\), \(\vec F\) a le sens de \(\vec E\) ; si \(q < 0\), sens opposé.</div>
<p>Champ créé par une charge ponctuelle \(Q\) : \(E = k\dfrac{|Q|}{d^2}\), radial. Les <b>lignes de champ</b> partent des charges positives et vont vers les charges négatives.</p>
<h4>3. Champ uniforme</h4>
<div class="box">Entre deux plaques planes parallèles distantes de \(d\), soumises à une tension \(U\) : \[E = \frac{U}{d}\]\(\vec E\) est perpendiculaire aux plaques, dirigé de la plaque + vers la plaque −.</div>
<h4>4. Travail et potentiel</h4>
<div class="box">\[W_{AB}(\vec F) = q\,(V_A - V_B) = q\,U_{AB}\]Le travail de la force électrique ne dépend pas du chemin suivi.</div>
<div class="ex">Un électron (\(q = -e\)) va d'un point A à un point B avec \(U_{AB} = -100\) V : \(W = -1{,}6\times10^{-19} \times (-100) = 1{,}6 \times 10^{-17}\) J (moteur).</div>
<div class="exo"><p>Deux plaques distantes de 2 cm sont soumises à 400 V. Calculer \(E\) et la force subie par un proton.</p>
<details><summary>Voir la correction</summary><p>\(E = \dfrac{400}{0{,}02} = 20\,000\) V/m. \(F = eE = 1{,}6\times10^{-19} \times 2\times10^4 = 3{,}2 \times 10^{-15}\) N.</p></details></div>`},

'1ère|Sciences physiques|3':{dur:14,html:R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Décrire un condensateur et sa capacité</li><li>Calculer charge et énergie stockée</li><li>Associer des condensateurs</li></ul></div>
<h4>1. Le condensateur</h4>
<div class="def">Un <b>condensateur</b> est formé de deux armatures conductrices séparées par un isolant (diélectrique). Chargé, il porte \(+q\) sur une armature et \(-q\) sur l'autre.</div>
<div class="box">\[q = C\,U\]\(C\) capacité en farads (F). Condensateur plan : \(C = \dfrac{\varepsilon S}{e}\) (\(S\) surface, \(e\) épaisseur de l'isolant).</div>
<p>Unités pratiques : µF (\(10^{-6}\) F), nF (\(10^{-9}\) F), pF (\(10^{-12}\) F).</p>
<h4>2. Charge et décharge</h4>
<p>Branché sur un générateur, il se charge ; relié à un dipôle, il se décharge en faisant circuler un courant bref. Intensité : \(i = \dfrac{dq}{dt}\).</p>
<h4>3. Énergie stockée</h4>
<div class="box">\[E = \frac{1}{2}C\,U^2 = \frac{q^2}{2C}\]</div>
<div class="ex">\(C = 100\ \mu\text{F}\), \(U = 12\) V : \(q = 1{,}2 \times 10^{-3}\) C et \(E = \frac{1}{2} \times 10^{-4} \times 144 = 7{,}2 \times 10^{-3}\) J. C'est le principe du flash d'un appareil photo.</div>
<h4>4. Associations</h4>
<div class="box">En <b>parallèle</b> : \(C = C_1 + C_2\). En <b>série</b> : \(\dfrac{1}{C} = \dfrac{1}{C_1} + \dfrac{1}{C_2}\).</div>
<div class="warn">C'est l'inverse des résistances : les capacités s'additionnent en parallèle.</div>
<div class="exo"><p>Deux condensateurs de 4 µF et 12 µF sont montés en série. Calculer la capacité équivalente.</p>
<details><summary>Voir la correction</summary><p>\(\dfrac{1}{C} = \dfrac{1}{4} + \dfrac{1}{12} = \dfrac{4}{12}\), donc \(C = 3\ \mu\text{F}\).</p></details></div>`},

'1ère|Sciences physiques|4':{dur:16,html:R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Nommer alcanes, alcènes et alcynes</li><li>Écrire les réactions de substitution et d'addition</li><li>Connaître la polymérisation</li></ul></div>
<h4>1. Les trois familles</h4>
<table><tr><th>Famille</th><th>Formule générale</th><th>Liaison</th><th>Exemple</th></tr>
<tr><td>Alcanes</td><td>\(\mathrm{C_nH_{2n+2}}\)</td><td>Simples</td><td>Éthane \(\mathrm{C_2H_6}\)</td></tr>
<tr><td>Alcènes</td><td>\(\mathrm{C_nH_{2n}}\)</td><td>Une double \(\mathrm{C{=}C}\)</td><td>Éthylène \(\mathrm{C_2H_4}\)</td></tr>
<tr><td>Alcynes</td><td>\(\mathrm{C_nH_{2n-2}}\)</td><td>Une triple \(\mathrm{C{\equiv}C}\)</td><td>Acétylène \(\mathrm{C_2H_2}\)</td></tr></table>
<h4>2. Nomenclature</h4>
<div class="meth"><ol><li>Trouver la chaîne carbonée la plus longue (contenant la liaison multiple).</li><li>La numéroter pour donner le plus petit indice à la liaison multiple, puis aux ramifications.</li><li>Nommer les ramifications (méthyl, éthyl) avec leur position, puis la chaîne principale avec sa terminaison (-ane, -ène, -yne).</li></ol></div>
<div class="ex">\(\mathrm{CH_3{-}CH(CH_3){-}CH_2{-}CH_3}\) : 2-méthylbutane. \(\mathrm{CH_2{=}CH{-}CH_2{-}CH_3}\) : but-1-ène.</div>
<h4>3. Réactions des alcanes</h4>
<p>Combustion et <b>substitution</b> (avec le dichlore, sous lumière) : un atome H est remplacé par Cl.</p>
<div class="box">\[\mathrm{CH_4} + \mathrm{Cl_2} \xrightarrow{\text{lumière}} \mathrm{CH_3Cl} + \mathrm{HCl}\]</div>
<h4>4. Réactions des alcènes et alcynes</h4>
<p>La liaison multiple s'ouvre : ce sont des réactions d'<b>addition</b>.</p>
<div class="box">\[\mathrm{CH_2{=}CH_2} + \mathrm{H_2} \to \mathrm{CH_3{-}CH_3}\]\[\mathrm{CH_2{=}CH_2} + \mathrm{Br_2} \to \mathrm{CH_2Br{-}CH_2Br}\]\[\mathrm{CH_2{=}CH_2} + \mathrm{H_2O} \to \mathrm{CH_3{-}CH_2OH}\]</div>
<p>Test : un alcène <b>décolore l'eau de brome</b>, un alcane non.</p>
<h4>5. Polymérisation</h4>
<p>Des milliers de molécules d'alcène (monomères) s'enchaînent pour former un <b>polymère</b> : polyéthylène (sachets), PVC (tuyaux), polystyrène.</p>
<div class="warn">Ces plastiques se dégradent très lentement : leur recyclage est un enjeu important au Sénégal.</div>
<div class="exo"><p>Écrire la formule semi-développée du 2-méthylpropène.</p>
<details><summary>Voir la correction</summary><p>\(\mathrm{CH_2{=}C(CH_3){-}CH_3}\) : chaîne de 3 carbones, double liaison en position 1, un groupe méthyl sur le carbone 2.</p></details></div>`},

'1ère|Sciences physiques|5':{dur:16,html:R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Définir oxydant, réducteur et couple redox</li><li>Écrire des demi-équations et l'équation-bilan</li><li>Utiliser la classification électrochimique</li></ul></div>
<h4>1. Définitions</h4>
<div class="def">Un <b>oxydant</b> est une espèce capable de <b>capter</b> des électrons ; un <b>réducteur</b> est capable d'en <b>céder</b>. Une <b>oxydation</b> est une perte d'électrons, une <b>réduction</b> un gain d'électrons.</div>
<div class="box">Couple oxydant/réducteur : \(\mathrm{Ox} + n\,e^- \rightleftharpoons \mathrm{Red}\). Exemples : \(\mathrm{Cu^{2+}/Cu}\), \(\mathrm{Fe^{2+}/Fe}\), \(\mathrm{Zn^{2+}/Zn}\), \(\mathrm{H^+/H_2}\).</div>
<h4>2. Réaction d'oxydoréduction</h4>
<div class="ex">Une lame de zinc plongée dans une solution de sulfate de cuivre se recouvre de cuivre, et la solution bleue se décolore.
\[\mathrm{Zn} \to \mathrm{Zn^{2+}} + 2e^- \quad\text{(oxydation)}\]\[\mathrm{Cu^{2+}} + 2e^- \to \mathrm{Cu} \quad\text{(réduction)}\]\[\mathrm{Zn} + \mathrm{Cu^{2+}} \to \mathrm{Zn^{2+}} + \mathrm{Cu}\]</div>
<div class="meth"><b>Équilibrer</b> : écrire les deux demi-équations, multiplier pour avoir le même nombre d'électrons, puis additionner. Les électrons ne doivent pas apparaître dans le bilan.</div>
<h4>3. Classification électrochimique</h4>
<p>On classe les couples selon leur pouvoir oxydant. La réaction naturelle se fait entre l'<b>oxydant le plus fort</b> et le <b>réducteur le plus fort</b> (règle du gamma).</p>
<div class="box">Pouvoir réducteur décroissant : \(\mathrm{Al} > \mathrm{Zn} > \mathrm{Fe} > \mathrm{Pb} > \mathrm{H_2} > \mathrm{Cu} > \mathrm{Ag} > \mathrm{Au}\).</div>
<p>Les métaux plus réducteurs que \(\mathrm{H_2}\) sont attaqués par les acides avec dégagement de dihydrogène ; le cuivre, l'argent et l'or ne le sont pas.</p>
<h4>4. Applications</h4>
<p>Les <b>piles</b> utilisent une réaction d'oxydoréduction pour produire du courant (pile Daniell : zinc et cuivre). La corrosion des métaux est aussi une oxydation.</p>
<div class="exo"><p>Le fer réagit-il avec une solution d'ions \(\mathrm{Cu^{2+}}\) ? Écrire l'équation si oui.</p>
<details><summary>Voir la correction</summary><p>Oui : le fer est un réducteur plus fort que le cuivre. \(\mathrm{Fe} + \mathrm{Cu^{2+}} \to \mathrm{Fe^{2+}} + \mathrm{Cu}\).</p></details></div>`}
}});
})();
