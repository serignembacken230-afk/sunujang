/* Sunu Jàng — 3e · Mathématiques
   Programme du cycle moyen (Sénégal), classe de 3e : activités numériques et activités
   géométriques. Préparation au BFEM. */
(window.SJ_CONTENT=window.SJ_CONTENT||[]).push({
chapters:{'3e|Mathématiques':[
 'Racines carrées',
 'Calcul littéral — identités remarquables',
 'Équations et inéquations',
 'Systèmes de deux équations',
 'Applications linéaires et affines',
 'Statistiques',
 'Théorème de Thalès',
 'Relations trigonométriques',
 'Angles inscrits',
 'Vecteurs et repérage',
 'Équations de droites',
 'Géométrie dans l\'espace',
 'Réussir l\'épreuve du BFEM'
]},
lessons:(()=>{const R=String.raw;return {
'3e|Mathématiques|0':{dur:9,html:R`<p>La <b>racine carrée</b> d'un nombre positif \(a\) est le nombre positif dont le carré vaut \(a\). On la note \(\sqrt{a}\).</p>
<div class="box">\(\sqrt{a}\) existe seulement si \(a \ge 0\), et \(\left(\sqrt{a}\right)^2 = a\).<br>Pour tout réel \(a\) : \(\sqrt{a^2} = |a|\).</div>
<h4>Les règles de calcul</h4>
<p>Pour \(a \ge 0\) et \(b > 0\) :</p>
\[\sqrt{a \times b} = \sqrt{a} \times \sqrt{b} \qquad \sqrt{\frac{a}{b}} = \frac{\sqrt{a}}{\sqrt{b}}\]
<p><b>Attention :</b> \(\sqrt{a + b} \ne \sqrt{a} + \sqrt{b}\). Par exemple \(\sqrt{9+16} = \sqrt{25} = 5\), alors que \(\sqrt{9} + \sqrt{16} = 7\).</p>
<h4>Simplifier une racine</h4>
<p>On fait apparaître un <b>carré parfait</b> : 4, 9, 16, 25, 36, 49…</p>
<div class="ex">\[\sqrt{72} = \sqrt{36 \times 2} = 6\sqrt{2}\]
\[3\sqrt{50} - \sqrt{8} = 15\sqrt{2} - 2\sqrt{2} = 13\sqrt{2}\]</div>
<h4>Rendre rationnel un dénominateur</h4>
<p>On ne laisse pas de racine au dénominateur.</p>
<div class="ex">\[\frac{5}{\sqrt{3}} = \frac{5\sqrt{3}}{3}\]
On multiplie par la <b>quantité conjuguée</b> :
\[\frac{2}{\sqrt{5}-1} = \frac{2\left(\sqrt{5}+1\right)}{\left(\sqrt{5}\right)^2 - 1^2} = \frac{2\left(\sqrt{5}+1\right)}{4} = \frac{\sqrt{5}+1}{2}\]</div>
<h4>Comparer et encadrer</h4>
<p>Pour comparer \(3\sqrt{2}\) et \(2\sqrt{3}\), on compare leurs carrés : \(18\) et \(12\). Donc \(3\sqrt{2} > 2\sqrt{3}\).</p>
<p>Encadrement à \(10^{-2}\) près : \(1{,}41 < \sqrt{2} < 1{,}42\).</p>`},
'3e|Mathématiques|1':{dur:10,html:R`<p>Le calcul littéral sert à <b>développer</b> (transformer un produit en somme) et à <b>factoriser</b> (transformer une somme en produit).</p>
<h4>Les trois identités remarquables</h4>
<div class="box">\[(a+b)^2 = a^2 + 2ab + b^2\]\[(a-b)^2 = a^2 - 2ab + b^2\]\[(a+b)(a-b) = a^2 - b^2\]</div>
<div class="ex">\[(2x+3)^2 = 4x^2 + 12x + 9\]\[(x-5)^2 = x^2 - 10x + 25\]\[(3x+1)(3x-1) = 9x^2 - 1\]</div>
<h4>Factoriser</h4>
<ul><li><b>Facteur commun</b> : \(6x^2 - 9x = 3x(2x - 3)\).</li>
<li><b>Facteur commun entre parenthèses</b> :
\[(x+1)(2x-3) + (x+1)(x+4) = (x+1)\big[(2x-3)+(x+4)\big] = (x+1)(3x+1)\]</li>
<li><b>Identité remarquable</b> : \(x^2 - 49 = (x-7)(x+7)\) et \(4x^2 + 4x + 1 = (2x+1)^2\).</li>
<li><b>Différence de deux carrés</b> :
\[(2x+1)^2 - 9 = (2x+1-3)(2x+1+3) = (2x-2)(2x+4)\]</li></ul>
<h4>Fraction rationnelle</h4>
<p>L'expression \(F = \dfrac{x^2-4}{(x-2)(x+5)}\) existe seulement si le dénominateur n'est pas nul : \(x \ne 2\) et \(x \ne -5\). Pour ces valeurs :</p>
\[F = \frac{(x-2)(x+2)}{(x-2)(x+5)} = \frac{x+2}{x+5}\]
<div class="box">Au BFEM, l'enchaînement classique : « Développer, réduire et ordonner \(E\) », puis « Factoriser \(E\) », puis « Résoudre \(E = 0\) ». La forme factorisée sert à résoudre !</div>`},
'3e|Mathématiques|2':{dur:9,html:R`<h4>Équation du premier degré</h4>
<p>On isole l'inconnue en faisant la même opération des deux côtés.</p>
<div class="ex">\[3x - 7 = x + 5 \iff 2x = 12 \iff x = 6 \qquad S = \{6\}\]</div>
<h4>Équation produit nul</h4>
<div class="box">Un produit est nul si et seulement si l'un au moins de ses facteurs est nul.</div>
<div class="ex">\[(2x-3)(x+4) = 0 \iff 2x - 3 = 0 \ \text{ou}\ x + 4 = 0 \iff x = \tfrac{3}{2}\ \text{ou}\ x = -4\]
\(S = \left\{-4\,;\,\tfrac{3}{2}\right\}\)</div>
<p>De même : \(x^2 = 25 \iff (x-5)(x+5) = 0 \iff x = 5\) ou \(x = -5\).</p>
<h4>Équation avec valeur absolue</h4>
\[|x - 2| = 3 \iff x - 2 = 3 \ \text{ou}\ x - 2 = -3 \iff x = 5 \ \text{ou}\ x = -1\]
<h4>Inéquation du premier degré</h4>
<div class="box">Quand on multiplie ou divise les deux membres par un nombre <b>négatif</b>, on <b>change le sens</b> de l'inégalité.</div>
<div class="ex">\[-2x + 1 \le 7 \iff -2x \le 6 \iff x \ge -3 \qquad S = [-3\,;+\infty[\]</div>
<h4>Mettre un problème en équation</h4>
<ol><li>Choisir l'inconnue (par exemple \(x\) = prix d'un cahier).</li><li>Traduire l'énoncé par une équation.</li><li>Résoudre.</li><li>Vérifier et rédiger une phrase-réponse.</li></ol>`},
'3e|Mathématiques|3':{dur:9,html:R`<p>Un système de deux équations à deux inconnues se résout par <b>substitution</b>, par <b>combinaison</b> ou <b>graphiquement</b>.</p>
<h4>Par substitution</h4>
<div class="ex">\[\begin{cases} x + y = 10 \\ 2x - y = 5 \end{cases}\]
De la première : \(y = 10 - x\). On remplace : \(2x - (10 - x) = 5 \iff 3x = 15 \iff x = 5\), puis \(y = 5\).<br>\(S = \{(5\,;5)\}\)</div>
<h4>Par combinaison</h4>
<div class="ex">\[\begin{cases} 3x + 2y = 16 \\ x - 2y = 0 \end{cases}\]
On additionne membre à membre : \(4x = 16 \iff x = 4\), puis \(4 - 2y = 0 \iff y = 2\).<br>\(S = \{(4\,;2)\}\)</div>
<h4>Graphiquement</h4>
<p>Chaque équation est une droite. La solution est le <b>point d'intersection</b>. Si les droites sont parallèles, il n'y a pas de solution.</p>
<h4>Problème type</h4>
<div class="ex">Au marché, 2 kg de mangues et 3 kg d'oranges coûtent 2 300 F ; 1 kg de mangues et 2 kg d'oranges coûtent 1 400 F. Avec \(x\) = prix du kg de mangues et \(y\) = prix du kg d'oranges :
\[\begin{cases} 2x + 3y = 2300 \\ x + 2y = 1400 \end{cases}\]
On multiplie la deuxième par 2 : \(2x + 4y = 2800\). On soustrait : \(y = 500\), puis \(x = 400\).<br><b>Réponse :</b> mangues 400 F/kg, oranges 500 F/kg.</div>
<div class="box">Vérifie toujours ta solution dans les <b>deux</b> équations.</div>`},
'3e|Mathématiques|4':{dur:9,html:R`<h4>Application linéaire</h4>
<p>\(f(x) = ax\). Sa représentation est une <b>droite qui passe par l'origine</b>. Elle traduit une situation de <b>proportionnalité</b>.</p>
<div class="ex">Si \(f(4) = 10\), alors \(a = \dfrac{10}{4} = 2{,}5\) et \(f(x) = 2{,}5x\).</div>
<h4>Application affine</h4>
<p>\(f(x) = ax + b\). Sa représentation est une <b>droite</b> ; \(a\) est le <b>coefficient directeur</b>, \(b\) l'<b>ordonnée à l'origine</b>.</p>
<div class="box">\[a = \frac{f(x_2) - f(x_1)}{x_2 - x_1}\]Si \(a > 0\), \(f\) est croissante ; si \(a < 0\), \(f\) est décroissante ; si \(a = 0\), \(f\) est constante.</div>
<div class="ex">\(f(1) = 5\) et \(f(3) = 9\) : \(a = \dfrac{9-5}{3-1} = 2\). Puis \(5 = 2 \times 1 + b\), donc \(b = 3\) et \(f(x) = 2x + 3\).</div>
<h4>Tracer la droite</h4>
<p>Deux points suffisent. Pour \(f(x) = 2x + 3\) : \(f(0) = 3\) et \(f(2) = 7\). On place \((0\,;3)\) et \((2\,;7)\).</p>
<h4>Situation de la vie courante</h4>
<div class="ex">Un taxi demande 500 F de prise en charge et 200 F par km : \(f(x) = 200x + 500\) (affine).<br>Un autre taxi demande 300 F par km sans prise en charge : \(g(x) = 300x\) (linéaire).<br>\(f(x) = g(x) \iff 100x = 500 \iff x = 5\) : au-delà de 5 km, le premier taxi est moins cher.</div>`},
'3e|Mathématiques|5':{dur:8,html:R`<p>On étudie une <b>série statistique</b> : une population, un caractère, des effectifs.</p>
<table class="table"><tr><th>Note</th><th>8</th><th>10</th><th>12</th><th>15</th></tr><tr><td>Effectif</td><td>3</td><td>5</td><td>8</td><td>4</td></tr><tr><td>ECC</td><td>3</td><td>8</td><td>16</td><td>20</td></tr></table>
<h4>Les notions à connaître</h4>
<ul><li><b>Effectif total</b> : \(N = 20\).</li>
<li><b>Fréquence</b> d'une valeur \(= \dfrac{\text{effectif}}{N}\). Pour la note 12 : \(\dfrac{8}{20} = 40\,\%\).</li>
<li><b>Effectifs cumulés croissants (ECC)</b> : on additionne au fur et à mesure.</li>
<li><b>Mode</b> : la valeur de plus grand effectif, ici 12.</li>
<li><b>Moyenne</b> : \[\bar{x} = \frac{8 \times 3 + 10 \times 5 + 12 \times 8 + 15 \times 4}{20} = \frac{230}{20} = 11{,}5\]</li>
<li><b>Médiane</b> : la valeur qui partage la série en deux moitiés. \(\dfrac{N}{2} = 10\) : la 10ᵉ valeur est 12.</li></ul>
<h4>Séries regroupées en classes</h4>
<p>Pour une classe \([10\,;14[\), on utilise son <b>centre</b> \(\dfrac{10+14}{2} = 12\) pour calculer la moyenne. La <b>classe modale</b> est celle de plus grand effectif.</p>
<h4>Les diagrammes</h4>
<p>Diagramme en bâtons, histogramme, diagramme circulaire (angle \(=\) fréquence \(\times 360^\circ\)), polygone des ECC pour lire la médiane.</p>`},
'3e|Mathématiques|6':{dur:9,html:R`<h4>Le théorème de Thalès</h4>
<p>Les droites \((BM)\) et \((CN)\) sont sécantes en \(A\), avec \(M \in (AB)\) et \(N \in (AC)\).</p>
<div class="box">Si \((MN) \parallel (BC)\), alors \[\frac{AM}{AB} = \frac{AN}{AC} = \frac{MN}{BC}\]</div>
<div class="ex">\(AM = 3\), \(AB = 5\), \(AC = 7{,}5\) et \((MN) \parallel (BC)\). Calcule \(AN\).
\[\frac{3}{5} = \frac{AN}{7{,}5} \iff AN = \frac{3 \times 7{,}5}{5} = 4{,}5\]</div>
<h4>La réciproque : montrer que deux droites sont parallèles</h4>
<div class="box">Si \(\dfrac{AM}{AB} = \dfrac{AN}{AC}\) et si les points \(A, M, B\) et \(A, N, C\) sont <b>dans le même ordre</b>, alors \((MN) \parallel (BC)\).</div>
<div class="ex">\(AM = 2\), \(AB = 5\), \(AN = 3\), \(AC = 7{,}5\) : \(\dfrac{2}{5} = 0{,}4\) et \(\dfrac{3}{7{,}5} = 0{,}4\). Les rapports sont égaux et les points dans le même ordre, donc \((MN) \parallel (BC)\).</div>
<h4>La contraposée</h4>
<p>Si \(\dfrac{AM}{AB} \ne \dfrac{AN}{AC}\), alors \((MN)\) et \((BC)\) ne sont pas parallèles.</p>
<h4>Configuration « papillon »</h4>
<p>Le théorème s'applique aussi quand \(M\) et \(N\) sont de l'autre côté de \(A\). Les rapports restent les mêmes.</p>`},
'3e|Mathématiques|7':{dur:9,html:R`<p>Dans un triangle \(ABC\) <b>rectangle en \(A\)</b>, pour l'angle aigu \(\widehat{B}\) :</p>
<div class="box">\[\cos \widehat{B} = \frac{\text{côté adjacent}}{\text{hypoténuse}} = \frac{AB}{BC}\]\[\sin \widehat{B} = \frac{\text{côté opposé}}{\text{hypoténuse}} = \frac{AC}{BC}\]\[\tan \widehat{B} = \frac{\text{côté opposé}}{\text{côté adjacent}} = \frac{AC}{AB}\]Moyen mnémotechnique : <b>CAH SOH TOA</b>.</div>
<h4>Propriétés</h4>
<ul><li>Pour un angle aigu : \(0 < \cos x < 1\) et \(0 < \sin x < 1\).</li>
<li>\(\cos^2 x + \sin^2 x = 1\)</li>
<li>\(\tan x = \dfrac{\sin x}{\cos x}\)</li>
<li>Si deux angles sont complémentaires : \(\sin x = \cos(90^\circ - x)\).</li></ul>
<h4>Valeurs remarquables</h4>
<table class="table"><tr><th></th><th>\(30^\circ\)</th><th>\(45^\circ\)</th><th>\(60^\circ\)</th></tr><tr><td>\(\cos\)</td><td>\(\frac{\sqrt{3}}{2}\)</td><td>\(\frac{\sqrt{2}}{2}\)</td><td>\(\frac{1}{2}\)</td></tr><tr><td>\(\sin\)</td><td>\(\frac{1}{2}\)</td><td>\(\frac{\sqrt{2}}{2}\)</td><td>\(\frac{\sqrt{3}}{2}\)</td></tr><tr><td>\(\tan\)</td><td>\(\frac{\sqrt{3}}{3}\)</td><td>\(1\)</td><td>\(\sqrt{3}\)</td></tr></table>
<h4>Exemples</h4>
<div class="ex">\(BC = 10\) cm et \(\widehat{B} = 30^\circ\) : \(AC = BC \times \sin 30^\circ = 10 \times \dfrac{1}{2} = 5\) cm.<br>Si \(\cos x = \dfrac{3}{5}\) : \(\sin^2 x = 1 - \dfrac{9}{25} = \dfrac{16}{25}\), donc \(\sin x = \dfrac{4}{5}\) et \(\tan x = \dfrac{4}{3}\).</div>
<h4>Avec la calculatrice</h4>
<p>Vérifie qu'elle est en mode <b>degrés</b> (DEG). Pour trouver l'angle : touches \(\cos^{-1}\), \(\sin^{-1}\), \(\tan^{-1}\).</p>`},
'3e|Mathématiques|8':{dur:8,html:R`<h4>Vocabulaire</h4>
<ul><li><b>Angle au centre</b> : son sommet est le centre \(O\) du cercle.</li>
<li><b>Angle inscrit</b> : son sommet est sur le cercle et ses côtés coupent le cercle.</li></ul>
<div class="box">Un angle inscrit mesure la <b>moitié</b> de l'angle au centre qui intercepte le même arc.<br>Deux angles inscrits qui interceptent le même arc sont <b>égaux</b>.</div>
<div class="ex">\(A\), \(B\), \(M\) sont sur un cercle de centre \(O\) et \(\widehat{AOB} = 110^\circ\). Alors \(\widehat{AMB} = 55^\circ\).</div>
<h4>Cas particulier : le demi-cercle</h4>
<p>Si \([AB]\) est un diamètre et \(M\) un point du cercle, alors \(\widehat{AMB} = 90^\circ\) : le triangle \(AMB\) est rectangle en \(M\).</p>
<h4>Polygones réguliers</h4>
<p>Un polygone régulier à \(n\) côtés est inscrit dans un cercle ; son angle au centre vaut \(\dfrac{360^\circ}{n}\).</p>
<div class="ex">Hexagone régulier : \(\dfrac{360^\circ}{6} = 60^\circ\). Chaque triangle \(OAB\) est équilatéral : le côté est égal au rayon.<br>Pentagone régulier : \(\dfrac{360^\circ}{5} = 72^\circ\).</div>
<h4>Quadrilatère inscriptible</h4>
<p>Si \(ABCD\) est inscrit dans un cercle, ses angles opposés sont <b>supplémentaires</b> : leur somme vaut \(180^\circ\).</p>`},
'3e|Mathématiques|9':{dur:9,html:R`<p>Dans un repère orthonormé \((O, I, J)\), avec \(A(x_A\,;y_A)\) et \(B(x_B\,;y_B)\) :</p>
<div class="box">\[\overrightarrow{AB}\begin{pmatrix} x_B - x_A \\ y_B - y_A \end{pmatrix}\]Milieu \(I\) de \([AB]\) : \[I\left(\frac{x_A+x_B}{2}\,;\,\frac{y_A+y_B}{2}\right)\]\[AB = \sqrt{(x_B-x_A)^2 + (y_B-y_A)^2}\]</div>
<div class="ex">\(A(1\,;2)\) et \(B(5\,;-1)\) : \(\overrightarrow{AB}\begin{pmatrix} 4 \\ -3 \end{pmatrix}\), \(AB = \sqrt{16+9} = 5\), milieu \(I(3\,;0{,}5)\).</div>
<h4>Égalité et somme de vecteurs</h4>
<ul><li>Deux vecteurs sont égaux s'ils ont les mêmes coordonnées.</li>
<li>Relation de Chasles : \(\overrightarrow{AB} + \overrightarrow{BC} = \overrightarrow{AC}\).</li>
<li>\(ABCD\) est un <b>parallélogramme</b> \(\iff \overrightarrow{AB} = \overrightarrow{DC}\).</li></ul>
<h4>Colinéarité</h4>
<p>\(\vec{u}\begin{pmatrix} x \\ y \end{pmatrix}\) et \(\vec{v}\begin{pmatrix} x' \\ y' \end{pmatrix}\) sont colinéaires \(\iff xy' - x'y = 0\).</p>
<div class="ex">\(\vec{u}\begin{pmatrix} 2 \\ 3 \end{pmatrix}\) et \(\vec{v}\begin{pmatrix} 4 \\ 6 \end{pmatrix}\) : \(2 \times 6 - 4 \times 3 = 0\), ils sont colinéaires.</div>
<h4>Orthogonalité</h4>
<p>\(\vec{u} \perp \vec{v} \iff xx' + yy' = 0\).</p>
<div class="ex">\(\vec{u}\begin{pmatrix} 3 \\ -2 \end{pmatrix}\) et \(\vec{v}\begin{pmatrix} 4 \\ 6 \end{pmatrix}\) : \(12 - 12 = 0\), ils sont orthogonaux.</div>`},
'3e|Mathématiques|10':{dur:9,html:R`<p>Une droite non parallèle à l'axe des ordonnées a une équation de la forme \(y = ax + b\) (\(a\) : coefficient directeur, \(b\) : ordonnée à l'origine). Une droite parallèle à l'axe des ordonnées a pour équation \(x = k\).</p>
<h4>Droite passant par deux points</h4>
<div class="ex">\(A(1\,;3)\) et \(B(3\,;7)\) : \(a = \dfrac{7-3}{3-1} = 2\). Avec \(A\) : \(3 = 2 \times 1 + b\), donc \(b = 1\).<br>\((AB) : y = 2x + 1\)</div>
<h4>Avec un point et un vecteur directeur</h4>
<p>\(M(x\,;y) \in (D) \iff \overrightarrow{AM}\) et \(\vec{u}\) sont colinéaires.</p>
<div class="ex">\(A(2\,;1)\), \(\vec{u}\begin{pmatrix} 1 \\ 3 \end{pmatrix}\) : \(\overrightarrow{AM}\begin{pmatrix} x-2 \\ y-1 \end{pmatrix}\).
\[3(x-2) - 1(y-1) = 0 \iff y = 3x - 5\]</div>
<h4>Parallèles et perpendiculaires</h4>
<div class="box">\((D) \parallel (D') \iff a = a'\)<br>\((D) \perp (D') \iff a \times a' = -1\) (repère orthonormé)</div>
<div class="ex">La parallèle à \(y = 2x + 1\) passant par \(C(0\,;-4)\) : \(y = 2x - 4\).<br>Une perpendiculaire à \(y = 2x + 1\) a pour coefficient directeur \(-\dfrac{1}{2}\).</div>
<h4>Vérifier qu'un point est sur une droite</h4>
<p>On remplace \(x\) et \(y\) : pour \(E(2\,;5)\) et \(y = 2x + 1\), \(2 \times 2 + 1 = 5\), donc \(E\) est sur la droite.</p>`},
'3e|Mathématiques|11':{dur:9,html:R`<h4>Les solides du programme</h4>
<table class="table"><tr><th>Solide</th><th>Volume</th></tr>
<tr><td>Pyramide</td><td>\(V = \dfrac{\mathcal{B} \times h}{3}\)</td></tr>
<tr><td>Cône de révolution</td><td>\(V = \dfrac{\pi r^2 h}{3}\)</td></tr>
<tr><td>Cylindre</td><td>\(V = \pi r^2 h\)</td></tr>
<tr><td>Sphère et boule</td><td>\(\mathcal{A} = 4\pi r^2\) ; \(V = \dfrac{4}{3}\pi r^3\)</td></tr></table>
<p>\(\mathcal{B}\) est l'aire de la base et \(h\) la hauteur.</p>
<h4>Pyramide régulière</h4>
<p>Sa base est un polygone régulier ; la hauteur tombe au centre de la base. On utilise souvent <b>Pythagore</b> pour trouver la hauteur ou l'apothème.</p>
<div class="ex">Base carrée de côté 6 cm, hauteur 4 cm : \(V = \dfrac{36 \times 4}{3} = 48\ \text{cm}^3\).</div>
<h4>Cône</h4>
<div class="ex">\(r = 3\) cm, \(h = 4\) cm. Génératrice : \(g = \sqrt{9 + 16} = 5\) cm.<br>\(V = \dfrac{\pi \times 9 \times 4}{3} = 12\pi \approx 37{,}7\ \text{cm}^3\).</div>
<h4>Section par un plan parallèle à la base</h4>
<p>On obtient une pyramide (ou un cône) <b>réduite</b> de coefficient \(k\), avec \(0 < k < 1\).</p>
<div class="box">Longueurs \(\times k\) ; aires \(\times k^2\) ; volumes \(\times k^3\).</div>
<div class="ex">On coupe un cône de 270 cm³ à mi-hauteur, donc \(k = \dfrac{1}{2}\) : petit cône \(= 270 \times \dfrac{1}{8} = 33{,}75\ \text{cm}^3\).</div>
<p>La partie restante s'appelle un <b>tronc</b> : son volume est le grand volume moins le petit.</p>`},
'3e|Mathématiques|12':{dur:7,html:R`<p>L'épreuve de mathématiques du BFEM comporte en général des <b>exercices d'activités numériques</b> et des <b>exercices d'activités géométriques</b>, notés sur 20.</p>
<h4>Avant de commencer</h4>
<ul><li>Lis tout le sujet (5 minutes) et commence par l'exercice où tu es le plus à l'aise.</li>
<li>« En déduire » signifie qu'on utilise le résultat précédent.</li>
<li>Si tu bloques sur une question, admets le résultat et continue.</li></ul>
<h4>Rédiger proprement</h4>
<ul><li>Cite la propriété : « D'après le théorème de Thalès… », « D'après la réciproque de Pythagore… ».</li>
<li>Écris les calculs, pas seulement le résultat.</li>
<li>Termine par une phrase de conclusion avec l'unité (cm, cm², cm³, F…).</li>
<li>Fais une figure soignée et codée, avec la règle et le compas.</li></ul>
<h4>Les questions qui reviennent souvent</h4>
<ul><li>Simplifier des racines carrées, rendre rationnel un dénominateur.</li>
<li>Développer, factoriser, résoudre une équation produit nul.</li>
<li>Résoudre un système et l'appliquer à un problème concret.</li>
<li>Statistiques : moyenne, médiane, mode, diagramme.</li>
<li>Thalès, trigonométrie, repère : distance, milieu, équation de droite.</li>
<li>Pyramide ou cône : volume et réduction.</li></ul>
<div class="box">Garde 10 minutes à la fin pour te relire : signes, unités, réponses à toutes les questions.</div>`}
}})(),
bank:{'3e|Mathématiques':[
 ["√72 simplifié s'écrit :",["8√9","6√2","3√8","36√2"],1,"72 = 36 × 2, donc √72 = 6√2."],
 ["√(9 + 16) est égal à :",["7","5","25","√7"],1,"√(9 + 16) = √25 = 5 (et non 3 + 4)."],
 ["5/√3 avec dénominateur rationnel :",["5√3","5√3/3","√15/5","15/√3"],1,"On multiplie en haut et en bas par √3 : 5√3/3."],
 ["3√50 − √8 = ?",["13√2","3√42","17√2","15√2"],0,"15√2 − 2√2 = 13√2."],
 ["(2x + 3)² développé :",["4x² + 9","4x² + 6x + 9","4x² + 12x + 9","2x² + 12x + 9"],2,"(a + b)² = a² + 2ab + b² : 4x² + 12x + 9."],
 ["x² − 49 factorisé :",["(x − 7)²","(x − 7)(x + 7)","(x − 49)(x + 1)","x(x − 49)"],1,"a² − b² = (a − b)(a + b)."],
 ["6x² − 9x factorisé :",["3(2x² − 3x)","3x(2x − 3)","x(6x − 9x)","6x(x − 9)"],1,"Le facteur commun est 3x."],
 ["(3x + 1)(3x − 1) = ?",["9x² − 1","9x² + 1","3x² − 1","9x² − 6x − 1"],0,"(a + b)(a − b) = a² − b²."],
 ["Solution de 3x − 7 = x + 5 :",["x = 3","x = 6","x = −6","x = 1"],1,"2x = 12 donc x = 6."],
 ["Solutions de (2x − 3)(x + 4) = 0 :",["3/2 et −4","−3/2 et 4","3 et 4","2/3 et −4"],0,"2x − 3 = 0 ⇔ x = 3/2 ; x + 4 = 0 ⇔ x = −4."],
 ["Solution de −2x + 1 ≤ 7 :",["x ≤ −3","x ≥ −3","x ≥ 3","x ≤ 3"],1,"−2x ≤ 6 ; on divise par −2 et on change le sens : x ≥ −3."],
 ["|x − 2| = 3 a pour solutions :",["5 seulement","5 et −1","−5 et 1","1 et 5"],1,"x − 2 = 3 ou x − 2 = −3."],
 ["Solution de { x + y = 10 ; 2x − y = 5 } :",["(5 ; 5)","(3 ; 7)","(4 ; 6)","(6 ; 4)"],0,"On additionne : 3x = 15, x = 5 puis y = 5."],
 ["Graphiquement, la solution d'un système correspond à :",["l'origine du repère","le point d'intersection des deux droites","la pente","l'ordonnée à l'origine"],1,"Chaque équation est une droite ; la solution est leur point commun."],
 ["f affine avec f(1) = 5 et f(3) = 9. Alors f(x) = ",["2x + 3","3x + 2","4x + 1","2x + 5"],0,"a = 4/2 = 2, puis b = 5 − 2 = 3."],
 ["La représentation d'une application linéaire est :",["une droite passant par l'origine","une parabole","une droite parallèle à l'axe des abscisses","un cercle"],0,"f(x) = ax : droite passant par O."],
 ["f(x) = −3x + 2 est :",["croissante","décroissante","constante","linéaire"],1,"a = −3 < 0 : décroissante."],
 ["Notes 8 (3 élèves), 10 (5), 12 (8), 15 (4). La moyenne est :",["11","11,5","12","10,5"],1,"230 ÷ 20 = 11,5."],
 ["Dans la même série, le mode est :",["8","10","12","15"],2,"12 a le plus grand effectif (8)."],
 ["Fréquence d'une valeur d'effectif 8 sur 20 :",["8 %","20 %","40 %","80 %"],2,"8 ÷ 20 = 0,4 = 40 %."],
 ["Dans un diagramme circulaire, une fréquence de 25 % correspond à :",["25°","45°","90°","180°"],2,"0,25 × 360° = 90°."],
 ["(MN) ∥ (BC), AM = 3, AB = 5, AC = 7,5. AN = ?",["4,5","4","5","12,5"],0,"3/5 = AN/7,5 donc AN = 4,5."],
 ["Pour prouver que (MN) ∥ (BC), on utilise :",["Pythagore","la réciproque de Thalès","la trigonométrie","les angles inscrits"],1,"Rapports égaux + même ordre ⇒ parallèles."],
 ["Dans ABC rectangle en A, cos B̂ = ",["AC/BC","AB/BC","AC/AB","BC/AB"],1,"Adjacent sur hypoténuse."],
 ["sin 30° = ",["√3/2","1/2","√2/2","1"],1,"Valeur remarquable : sin 30° = 1/2."],
 ["Si cos x = 3/5 (x aigu), alors sin x = ",["4/5","2/5","5/3","3/4"],0,"sin² x = 1 − 9/25 = 16/25."],
 ["tan 45° = ",["0","√2/2","1","√3"],2,"Le triangle rectangle isocèle a deux côtés égaux."],
 ["Un angle au centre mesure 110°. L'angle inscrit qui intercepte le même arc mesure :",["110°","220°","55°","70°"],2,"L'angle inscrit vaut la moitié de l'angle au centre."],
 ["Angle inscrit dans un demi-cercle :",["45°","60°","90°","180°"],2,"Il intercepte un diamètre : c'est un angle droit."],
 ["Angle au centre d'un hexagone régulier :",["60°","72°","90°","120°"],0,"360° ÷ 6 = 60°."],
 ["A(1 ; 2), B(5 ; −1). La distance AB est :",["5","7","√7","25"],0,"√(4² + 3²) = √25 = 5."],
 ["Milieu de A(2 ; 4) et B(6 ; −2) :",["(4 ; 1)","(8 ; 2)","(4 ; 3)","(2 ; −3)"],0,"((2 + 6)/2 ; (4 − 2)/2) = (4 ; 1)."],
 ["u(2 ; 3) et v(4 ; 6) sont :",["orthogonaux","colinéaires","ni l'un ni l'autre","égaux"],1,"2×6 − 4×3 = 0."],
 ["u(3 ; −2) et v(4 ; 6) sont :",["colinéaires","orthogonaux","égaux","opposés"],1,"3×4 + (−2)×6 = 0."],
 ["Équation de la droite passant par A(1 ; 3) et B(3 ; 7) :",["y = 2x + 1","y = x + 2","y = 4x − 1","y = 2x + 3"],0,"a = 4/2 = 2 ; b = 3 − 2 = 1."],
 ["Une droite perpendiculaire à y = 2x + 1 a pour coefficient directeur :",["2","−2","1/2","−1/2"],3,"a × a' = −1 donc a' = −1/2."],
 ["Volume d'une pyramide à base carrée de 6 cm et de hauteur 4 cm :",["144 cm³","48 cm³","72 cm³","24 cm³"],1,"36 × 4 ÷ 3 = 48 cm³."],
 ["Volume d'une boule de rayon r :",["4πr²","(4/3)πr³","πr²h","(1/3)πr²h"],1,"V = (4/3)πr³."],
 ["On réduit un solide de coefficient k = 1/2. Son volume est multiplié par :",["1/2","1/4","1/8","2"],2,"Les volumes sont multipliés par k³."],
 ["Cône de rayon 3 cm et de hauteur 4 cm : la génératrice mesure :",["5 cm","7 cm","√7 cm","12 cm"],0,"Pythagore : √(9 + 16) = 5."]
]}
});
