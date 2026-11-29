/* Sunu Jàng — 4e · Mathématiques : leçons complètes. */
(function(){const R=String.raw;
(window.SJ_CONTENT=window.SJ_CONTENT||[]).push({lessons:{

'4e|Mathématiques|0':{dur:14,html:R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Calculer avec les puissances</li><li>Utiliser les puissances de 10</li><li>Écrire un nombre en notation scientifique</li></ul></div>
<h4>1. Définition</h4>
<div class="def">Pour un entier \(n \geq 1\) : \(a^n = \underbrace{a \times a \times \dots \times a}_{n \text{ facteurs}}\). Par convention \(a^0 = 1\) et \(a^{-n} = \dfrac{1}{a^n}\) (pour \(a \neq 0\)).</div>
<div class="ex">\(2^5 = 32\) ; \((-3)^2 = 9\) ; \(-3^2 = -9\) ; \(5^{-2} = \dfrac{1}{25}\).</div>
<h4>2. Règles de calcul</h4>
<div class="box">\[a^m \times a^n = a^{m+n} \qquad \frac{a^m}{a^n} = a^{m-n} \qquad (a^m)^n = a^{m \times n}\]\[(ab)^n = a^n b^n\]</div>
<h4>3. Puissances de 10</h4>
<p>\(10^3 = 1\,000\) ; \(10^{-3} = 0{,}001\). Préfixes : kilo (\(10^3\)), méga (\(10^6\)), giga (\(10^9\)), milli (\(10^{-3}\)), micro (\(10^{-6}\)).</p>
<h4>4. Notation scientifique</h4>
<div class="box">Un nombre s'écrit \(a \times 10^n\) avec \(1 \leq a < 10\).</div>
<div class="ex">\(18\,000\,000 = 1{,}8 \times 10^7\) (population du Sénégal) ; \(0{,}00052 = 5{,}2 \times 10^{-4}\).</div>
<div class="warn">\(-3^2 = -9\) mais \((-3)^2 = 9\) : la puissance porte seulement sur ce qui est juste devant, sauf s'il y a des parenthèses.</div>
<div class="exo"><p>Écrire sous la forme d'une seule puissance : \(\dfrac{2^7 \times 2^3}{2^4}\).</p>
<details><summary>Voir la correction</summary><p>\(\dfrac{2^{10}}{2^4} = 2^6 = 64\).</p></details></div>`},

'4e|Mathématiques|1':{dur:14,html:R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Réduire une expression littérale</li><li>Développer avec la simple et la double distributivité</li><li>Supprimer des parenthèses</li></ul></div>
<h4>1. Réduire</h4>
<p>On regroupe les termes semblables : \(3x + 5 - x + 2 = 2x + 7\). On ne peut pas additionner \(x\) et \(x^2\).</p>
<h4>2. Supprimer des parenthèses</h4>
<div class="box">Précédées d'un signe <b>+</b> : on les enlève sans rien changer. Précédées d'un signe <b>−</b> : on change le signe de chaque terme à l'intérieur.</div>
<div class="ex">\(5 - (2x - 3) = 5 - 2x + 3 = 8 - 2x\).</div>
<h4>3. Développer</h4>
<div class="box">\[k(a + b) = ka + kb\]\[(a + b)(c + d) = ac + ad + bc + bd\]</div>
<div class="ex">\[\begin{aligned}(x + 3)(2x - 5) &= 2x^2 - 5x + 6x - 15\\ &= 2x^2 + x - 15\end{aligned}\]</div>
<h4>4. Factoriser (introduction)</h4>
<p>Factoriser, c'est l'inverse : trouver un facteur commun. \(6x + 9 = 3(2x + 3)\).</p>
<div class="warn">Attention aux signes : \(-(x - 4) = -x + 4\).</div>
<div class="exo"><p>Développer et réduire \(A = 3(x - 2) - (x + 5)\).</p>
<details><summary>Voir la correction</summary><p>\(A = 3x - 6 - x - 5 = 2x - 11\).</p></details></div>`},

'4e|Mathématiques|2':{dur:14,html:R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Résoudre une équation du premier degré</li><li>Résoudre une inéquation et représenter les solutions</li><li>Résoudre un problème</li></ul></div>
<h4>1. Équations</h4>
<div class="meth"><ol><li>Développer et réduire chaque membre.</li><li>Mettre les termes en \(x\) d'un côté, les nombres de l'autre.</li><li>Diviser par le coefficient de \(x\).</li><li>Vérifier.</li></ol></div>
<div class="ex">\[\begin{aligned}5x - 4 &= 2x + 8\\ 3x &= 12\\ x &= 4\end{aligned}\]</div>
<h4>2. Inéquations</h4>
<div class="box">Mêmes règles, avec une différence : si l'on multiplie ou divise par un nombre <b>négatif</b>, on <b>change le sens</b> de l'inégalité.</div>
<div class="ex">\(-3x + 2 > 11 \iff -3x > 9 \iff x < -3\). Sur la droite graduée, les solutions sont à gauche de −3 (−3 exclu).</div>
<h4>3. Problème</h4>
<div class="ex">Un taxi demande 500 F de prise en charge puis 300 F par km. Avec 5 000 F, combien de km peut-on faire au maximum ?
<p>\(500 + 300x \leq 5\,000 \iff 300x \leq 4\,500 \iff x \leq 15\). Au maximum 15 km.</p></div>
<div class="exo"><p>Résoudre \(2(x + 3) = 5x - 9\).</p>
<details><summary>Voir la correction</summary><p>\(2x + 6 = 5x - 9 \iff 15 = 3x \iff x = 5\).</p></details></div>`},

'4e|Mathématiques|3':{dur:16,html:R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Calculer une longueur avec le théorème de Pythagore</li><li>Démontrer qu'un triangle est rectangle (réciproque)</li><li>Utiliser la racine carrée</li></ul></div>
<h4>1. Le théorème</h4>
<div class="box">Si le triangle \(ABC\) est rectangle en \(A\), alors \[BC^2 = AB^2 + AC^2\]Le carré de l'hypoténuse est égal à la somme des carrés des deux autres côtés.</div>
<p>L'<b>hypoténuse</b> est le côté opposé à l'angle droit : c'est le plus long côté.</p>
<h4>2. Calculer l'hypoténuse</h4>
<div class="ex">\(AB = 6\) cm et \(AC = 8\) cm : \(BC^2 = 36 + 64 = 100\), donc \(BC = \sqrt{100} = 10\) cm.</div>
<h4>3. Calculer un côté de l'angle droit</h4>
<div class="ex">\(BC = 13\) et \(AB = 5\) : \(AC^2 = 169 - 25 = 144\), donc \(AC = 12\).</div>
<h4>4. La réciproque</h4>
<div class="box">Si \(BC^2 = AB^2 + AC^2\) (avec \(BC\) le plus grand côté), alors le triangle est rectangle en \(A\).</div>
<div class="meth">Calculer séparément le carré du plus grand côté et la somme des carrés des deux autres. S'ils sont égaux : rectangle. Sinon : pas rectangle.</div>
<div class="ex">Un maçon vérifie un angle droit avec la règle « 3, 4, 5 » : \(3^2 + 4^2 = 25 = 5^2\).</div>
<div class="exo"><p>Une échelle de 5 m est posée contre un mur, son pied à 1,4 m du mur. À quelle hauteur touche-t-elle le mur ?</p>
<details><summary>Voir la correction</summary><p>\(h^2 = 5^2 - 1{,}4^2 = 25 - 1{,}96 = 23{,}04\), donc \(h = 4{,}8\) m.</p></details></div>`},

'4e|Mathématiques|4':{dur:12,html:R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Connaître le cercle circonscrit à un triangle rectangle</li><li>Utiliser la médiane relative à l'hypoténuse</li><li>Utiliser la tangente à un cercle</li></ul></div>
<h4>1. Triangle rectangle et cercle</h4>
<div class="box">Si un triangle est rectangle, le centre de son cercle circonscrit est le <b>milieu de l'hypoténuse</b>.<br>Réciproquement, si un triangle est inscrit dans un cercle dont un côté est un <b>diamètre</b>, il est rectangle.</div>
<h4>2. La médiane de l'hypoténuse</h4>
<p>Dans un triangle rectangle, la médiane issue de l'angle droit mesure la <b>moitié de l'hypoténuse</b>.</p>
<div class="ex">\(ABC\) rectangle en \(A\), \(BC = 10\) cm, \(I\) milieu de \([BC]\) : \(AI = 5\) cm.</div>
<h4>3. Tangente à un cercle</h4>
<div class="def">La tangente au cercle de centre \(O\) en un point \(M\) est la droite qui passe par \(M\) et qui est <b>perpendiculaire</b> au rayon \([OM]\). Elle touche le cercle en un seul point.</div>
<h4>4. Distance d'un point à une droite</h4>
<p>C'est la longueur du segment perpendiculaire du point à la droite : le plus court chemin.</p>
<div class="exo"><p>Les points \(A\), \(B\), \(C\) sont sur un cercle de diamètre \([BC]\). Quelle est la nature du triangle \(ABC\) ?</p>
<details><summary>Voir la correction</summary><p>Le triangle est inscrit dans un cercle et \([BC]\) est un diamètre : il est rectangle en \(A\).</p></details></div>`},

'4e|Mathématiques|5':{dur:12,html:R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Définir le cosinus d'un angle aigu</li><li>Calculer une longueur avec le cosinus</li><li>Calculer un angle avec la calculatrice</li></ul></div>
<h4>1. Définition</h4>
<div class="box">Dans un triangle \(ABC\) rectangle en \(A\) : \[\cos\widehat{B} = \frac{\text{côté adjacent à } \widehat{B}}{\text{hypoténuse}} = \frac{AB}{BC}\]Le cosinus d'un angle aigu est compris entre 0 et 1.</div>
<h4>2. Calculer une longueur</h4>
<div class="ex">\(\widehat{B} = 40°\) et \(BC = 8\) cm : \(AB = 8 \times \cos 40° \approx 8 \times 0{,}766 = 6{,}13\) cm.</div>
<div class="ex">\(\widehat{B} = 60°\) et \(AB = 3\) cm : \(BC = \dfrac{AB}{\cos 60°} = \dfrac{3}{0{,}5} = 6\) cm.</div>
<h4>3. Calculer un angle</h4>
<p>Si \(\cos\widehat{B} = \dfrac{AB}{BC}\), on obtient l'angle avec la touche \(\cos^{-1}\) (ou Arccos). Exemple : \(\cos\widehat{B} = 0{,}5\) donne \(\widehat{B} = 60°\).</p>
<div class="warn">Vérifier que la calculatrice est en mode <b>degrés</b> (DEG).</div>
<div class="exo"><p>Dans \(ABC\) rectangle en \(A\), \(AB = 4\) et \(BC = 5\). Calculer \(\widehat{B}\).</p>
<details><summary>Voir la correction</summary><p>\(\cos\widehat{B} = \dfrac{4}{5} = 0{,}8\), donc \(\widehat{B} \approx 36{,}9°\).</p></details></div>`},

'4e|Mathématiques|6':{dur:12,html:R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Construire l'image d'une figure par une translation</li><li>Comprendre la notion de vecteur</li><li>Additionner des vecteurs</li></ul></div>
<h4>1. La translation</h4>
<div class="def">La translation qui transforme \(A\) en \(B\) fait « glisser » toute figure dans la même <b>direction</b>, le même <b>sens</b> et sur la même <b>longueur</b> que de \(A\) vers \(B\).</div>
<p>Le point \(M'\), image de \(M\), est tel que \(ABM'M\) est un parallélogramme.</p>
<div class="box">La translation conserve les longueurs, les angles, les aires et le parallélisme.</div>
<h4>2. Vecteurs</h4>
<p>On associe à la translation le <b>vecteur</b> \(\overrightarrow{AB}\), défini par sa direction, son sens et sa longueur. Deux vecteurs sont égaux s'ils ont mêmes direction, sens et longueur : \(\overrightarrow{AB} = \overrightarrow{CD}\) signifie que \(ABDC\) est un parallélogramme.</p>
<h4>3. Somme de vecteurs</h4>
<div class="box">Relation de Chasles : \(\overrightarrow{AB} + \overrightarrow{BC} = \overrightarrow{AC}\).</div>
<p>Enchaîner deux translations revient à faire une seule translation.</p>
<div class="exo"><p>Simplifier \(\overrightarrow{MN} + \overrightarrow{NP} + \overrightarrow{PQ}\).</p>
<details><summary>Voir la correction</summary><p>Par la relation de Chasles : \(\overrightarrow{MQ}\).</p></details></div>`},

'4e|Mathématiques|7':{dur:12,html:R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Reconnaître pyramides et cônes</li><li>Calculer leur volume</li><li>Calculer la génératrice d'un cône</li></ul></div>
<h4>1. Les solides</h4>
<p>Une <b>pyramide</b> a une base polygonale et des faces latérales triangulaires qui se rejoignent au sommet (pyramides d'Égypte). Un <b>cône</b> de révolution a une base en forme de disque.</p>
<h4>2. Volume</h4>
<div class="box">\[V = \frac{1}{3} \times \text{aire de la base} \times \text{hauteur}\]Cône : \(V = \dfrac{1}{3}\pi r^2 h\).</div>
<div class="ex">Pyramide à base carrée de 6 cm de côté et de hauteur 10 cm : \(V = \dfrac{1}{3} \times 36 \times 10 = 120\) cm³.</div>
<h4>3. Génératrice du cône</h4>
<p>La hauteur, le rayon et la génératrice forment un triangle rectangle : \(g^2 = r^2 + h^2\) (Pythagore).</p>
<div class="ex">\(r = 3\) cm, \(h = 4\) cm : \(g = 5\) cm.</div>
<div class="warn">Ne pas oublier le \(\frac{1}{3}\) : un cône a trois fois moins de volume que le cylindre de même base et même hauteur.</div>
<div class="exo"><p>Calculer le volume d'un cône de rayon 2 cm et de hauteur 6 cm (arrondi au cm³).</p>
<details><summary>Voir la correction</summary><p>\(V = \dfrac{1}{3} \times 3{,}14 \times 4 \times 6 \approx 25\) cm³.</p></details></div>`},

'4e|Mathématiques|8':{dur:12,html:R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Regrouper des données en classes</li><li>Calculer fréquences et effectifs cumulés</li><li>Calculer une moyenne pondérée</li></ul></div>
<h4>1. Classes</h4>
<p>Quand les valeurs sont nombreuses, on les regroupe en intervalles, par exemple \([150\,;160[\) pour des tailles en cm. Le <b>centre</b> d'une classe est la moyenne de ses bornes.</p>
<h4>2. Fréquences</h4>
<div class="box">Fréquence = effectif ÷ effectif total. La somme des fréquences vaut 1 (ou 100 %).</div>
<h4>3. Effectifs cumulés</h4>
<p>L'effectif cumulé croissant d'une valeur est le nombre de données inférieures ou égales à cette valeur.</p>
<div class="ex"><table><tr><th>Taille (cm)</th><td>[140;150[</td><td>[150;160[</td><td>[160;170[</td><td>[170;180[</td></tr><tr><th>Effectif</th><td>4</td><td>10</td><td>12</td><td>4</td></tr><tr><th>Effectifs cumulés</th><td>4</td><td>14</td><td>26</td><td>30</td></tr><tr><th>Fréquence</th><td>13 %</td><td>33 %</td><td>40 %</td><td>13 %</td></tr></table></div>
<h4>4. Moyenne</h4>
<div class="ex">Avec les centres : \(\dfrac{4 \times 145 + 10 \times 155 + 12 \times 165 + 4 \times 175}{30} = \dfrac{4\,810}{30} \approx 160{,}3\) cm.</div>
<div class="exo"><p>Combien d'élèves mesurent moins de 160 cm ?</p>
<details><summary>Voir la correction</summary><p>L'effectif cumulé de la classe [150;160[ : 14 élèves.</p></details></div>`}
}});
})();
