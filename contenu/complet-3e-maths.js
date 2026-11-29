/* Sunu Jàng — 3e · Mathématiques (BFEM) : leçons complètes (cours, méthodes, exemples, exercices corrigés).
   Chargé après les autres fichiers : remplace les résumés de 3e-maths.js. */
(function(){const R=String.raw;
(window.SJ_CONTENT=window.SJ_CONTENT||[]).push({lessons:{

'3e|Mathématiques|0':{dur:18,html:R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Connaître la définition et les propriétés de la racine carrée</li><li>Simplifier une expression avec des racines</li><li>Rendre rationnel un dénominateur</li></ul></div>
<h4>1. Définition</h4>
<div class="def">Pour un nombre \(a \geq 0\), la <b>racine carrée</b> de \(a\), notée \(\sqrt{a}\), est le nombre <b>positif</b> dont le carré est \(a\).\[\left(\sqrt{a}\right)^2 = a \qquad \sqrt{a} \geq 0\]</div>
<p>Exemples : \(\sqrt{25} = 5\), \(\sqrt{0{,}81} = 0{,}9\), \(\sqrt{0} = 0\). Le nombre \(\sqrt{-4}\) n'existe pas.</p>
<div class="warn">\(\sqrt{a^2} = |a|\) et non \(a\) : par exemple \(\sqrt{(-3)^2} = \sqrt{9} = 3\).</div>
<h4>2. Propriétés</h4>
<div class="box">Pour \(a \geq 0\) et \(b \geq 0\) (et \(b \neq 0\) pour le quotient) :\[\sqrt{a \times b} = \sqrt{a} \times \sqrt{b}\]\[\sqrt{\frac{a}{b}} = \frac{\sqrt{a}}{\sqrt{b}}\]</div>
<div class="warn">Pas de règle pour la somme : \(\sqrt{9 + 16} = \sqrt{25} = 5\), alors que \(\sqrt{9} + \sqrt{16} = 3 + 4 = 7\).</div>
<h4>3. Simplifier une racine</h4>
<div class="meth"><ol><li>Écrire le nombre sous la racine comme le produit d'un <b>carré parfait</b> (4, 9, 16, 25, 36, 49, 64, 81, 100…) et d'un autre nombre.</li><li>Sortir la racine du carré parfait.</li></ol></div>
<div class="ex">\[\sqrt{50} = \sqrt{25 \times 2} = 5\sqrt{2} \qquad \sqrt{72} = \sqrt{36 \times 2} = 6\sqrt{2}\]</div>
<div class="ex">Réduire \(A = 3\sqrt{20} - \sqrt{45} + 2\sqrt{5}\) :
\[\begin{aligned}A &= 3 \times 2\sqrt{5} - 3\sqrt{5} + 2\sqrt{5}\\ &= 6\sqrt{5} - 3\sqrt{5} + 2\sqrt{5} = 5\sqrt{5}\end{aligned}\]</div>
<h4>4. Développer avec des racines</h4>
<div class="ex">\[\begin{aligned}(2 + \sqrt{3})^2 &= 4 + 4\sqrt{3} + 3 = 7 + 4\sqrt{3}\\ (\sqrt{5} - 1)(\sqrt{5} + 1) &= 5 - 1 = 4\end{aligned}\]</div>
<h4>5. Rendre rationnel un dénominateur</h4>
<div class="meth"><ol><li>Dénominateur \(\sqrt{b}\) : multiplier en haut et en bas par \(\sqrt{b}\).</li><li>Dénominateur \(a + \sqrt{b}\) : multiplier par l'<b>expression conjuguée</b> \(a - \sqrt{b}\).</li></ol></div>
<div class="ex">\[\frac{6}{\sqrt{3}} = \frac{6\sqrt{3}}{3} = 2\sqrt{3}\]\[\begin{aligned}\frac{1}{\sqrt{2} + 1} &= \frac{\sqrt{2} - 1}{(\sqrt{2}+1)(\sqrt{2}-1)}\\ &= \frac{\sqrt{2} - 1}{2 - 1} = \sqrt{2} - 1\end{aligned}\]</div>
<h4>6. Équation \(x^2 = a\)</h4>
<div class="box"><ul><li>Si \(a > 0\) : deux solutions, \(\sqrt{a}\) et \(-\sqrt{a}\).</li><li>Si \(a = 0\) : une solution, \(0\).</li><li>Si \(a < 0\) : pas de solution.</li></ul></div>
<div class="exo"><p>Écrire \(B = \sqrt{18} + \sqrt{8} - \sqrt{32}\) sous la forme \(a\sqrt{2}\).</p>
<details><summary>Voir la correction</summary><p>\(\sqrt{18} = 3\sqrt{2}\), \(\sqrt{8} = 2\sqrt{2}\), \(\sqrt{32} = 4\sqrt{2}\).</p><p>\(B = 3\sqrt{2} + 2\sqrt{2} - 4\sqrt{2} = \sqrt{2}\).</p></details></div>`},

'3e|Mathématiques|1':{dur:18,html:R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Développer et réduire une expression</li><li>Utiliser les identités remarquables dans les deux sens</li><li>Factoriser une expression</li></ul></div>
<h4>1. Développer</h4>
<p>Développer, c'est transformer un <b>produit</b> en <b>somme</b>.</p>
<div class="box">\[k(a + b) = ka + kb \qquad (a + b)(c + d) = ac + ad + bc + bd\]</div>
<div class="ex">\[\begin{aligned}(2x + 3)(x - 4) &= 2x^2 - 8x + 3x - 12\\ &= 2x^2 - 5x - 12\end{aligned}\]</div>
<h4>2. Les identités remarquables</h4>
<div class="box">\[(a + b)^2 = a^2 + 2ab + b^2\]\[(a - b)^2 = a^2 - 2ab + b^2\]\[(a + b)(a - b) = a^2 - b^2\]</div>
<div class="ex">\[\begin{aligned}(3x + 2)^2 &= 9x^2 + 12x + 4\\ (x - 5)^2 &= x^2 - 10x + 25\\ (2x + 7)(2x - 7) &= 4x^2 - 49\end{aligned}\]</div>
<div class="warn">\((a + b)^2 \neq a^2 + b^2\) : ne pas oublier le double produit \(2ab\).</div>
<h4>3. Factoriser</h4>
<p>Factoriser, c'est transformer une <b>somme</b> en <b>produit</b>. C'est indispensable pour résoudre une équation produit.</p>
<div class="meth"><ol><li>Chercher un <b>facteur commun</b> : \(ka + kb = k(a + b)\).</li><li>Sinon, reconnaître une <b>identité remarquable</b> : \(a^2 - b^2\), \(a^2 + 2ab + b^2\) ou \(a^2 - 2ab + b^2\).</li><li>Vérifier en redéveloppant.</li></ol></div>
<div class="ex">Facteur commun \((x + 1)\) :
\[\begin{aligned}&(x + 1)(2x - 3) + (x + 1)(x + 5)\\ &= (x + 1)\big[(2x - 3) + (x + 5)\big]\\ &= (x + 1)(3x + 2)\end{aligned}\]</div>
<div class="ex">Différence de deux carrés :
\[\begin{aligned}(2x + 1)^2 - 9 &= (2x + 1)^2 - 3^2\\ &= (2x + 1 - 3)(2x + 1 + 3)\\ &= (2x - 2)(2x + 4)\end{aligned}\]</div>
<div class="ex">Carré parfait : \(x^2 - 6x + 9 = (x - 3)^2\) et \(4x^2 + 20x + 25 = (2x + 5)^2\).</div>
<h4>4. Calcul mental astucieux</h4>
<div class="ex">\[\begin{aligned}101^2 &= (100 + 1)^2\\ &= 10\,000 + 200 + 1 = 10\,201\\[4pt] 49 \times 51 &= (50 - 1)(50 + 1)\\ &= 2\,500 - 1 = 2\,499\end{aligned}\]</div>
<div class="exo"><p>Factoriser \(E = (x - 2)^2 - (2x + 1)^2\).</p>
<details><summary>Voir la correction</summary><p>C'est une différence de deux carrés \(a^2 - b^2\) avec \(a = x - 2\) et \(b = 2x + 1\).</p>
\[\begin{aligned}E &= \big[(x - 2) - (2x + 1)\big]\big[(x - 2) + (2x + 1)\big]\\ &= (-x - 3)(3x - 1)\end{aligned}\]</details></div>`},

'3e|Mathématiques|2':{dur:20,html:R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Résoudre une équation du premier degré et une équation produit</li><li>Résoudre une inéquation et représenter les solutions</li><li>Mettre un problème en équation</li></ul></div>
<h4>1. Équation du premier degré</h4>
<div class="meth"><ol><li>Développer et réduire chaque membre.</li><li>Regrouper les termes en \(x\) d'un côté, les nombres de l'autre.</li><li>Diviser par le coefficient de \(x\).</li><li>Vérifier et écrire l'ensemble des solutions \(S\).</li></ol></div>
<div class="ex">\[\begin{aligned}3x - 5 &= x + 7\\ 3x - x &= 7 + 5\\ 2x &= 12\\ x &= 6\end{aligned}\]\(S = \{6\}\).</div>
<h4>2. Équation produit</h4>
<div class="box">Un produit est nul si et seulement si l'un de ses facteurs est nul :\[A \times B = 0 \iff A = 0 \;\text{ ou }\; B = 0\]</div>
<div class="ex">\((2x - 1)(x + 3) = 0 \iff 2x - 1 = 0\) ou \(x + 3 = 0 \iff x = \dfrac{1}{2}\) ou \(x = -3\). \(S = \left\{-3\,;\dfrac{1}{2}\right\}\).</div>
<div class="meth"><b>Équation qui n'est pas un produit</b> : tout passer dans un membre, factoriser, puis utiliser la règle du produit nul.</div>
<div class="ex">\(x^2 = 5x \iff x^2 - 5x = 0 \iff x(x - 5) = 0 \iff x = 0\) ou \(x = 5\).</div>
<div class="warn">Ne jamais diviser par \(x\) : on perdrait la solution \(x = 0\).</div>
<h4>3. Équation quotient</h4>
<p>\(\dfrac{A}{B} = 0 \iff A = 0\) et \(B \neq 0\). On commence par écrire la <b>condition d'existence</b> \(B \neq 0\).</p>
<h4>4. Inéquations</h4>
<div class="box">On résout comme une équation, avec une règle en plus : quand on <b>multiplie ou divise par un nombre négatif</b>, on <b>change le sens</b> de l'inégalité.</div>
<div class="ex">\[\begin{aligned}-2x + 3 &\leq 9\\ -2x &\leq 6\\ x &\geq -3\end{aligned}\]On a divisé par \(-2\) : le sens change. \(S = [-3\,;+\infty[\).</div>
<p>Sur une droite graduée, on hachure la partie qui n'est pas solution. Crochet tourné vers la solution si la borne est comprise, tourné vers l'extérieur sinon.</p>
<h4>5. Mettre un problème en équation</h4>
<div class="meth"><ol><li><b>Choisir l'inconnue</b> : « Soit \(x\) le nombre de… ».</li><li>Traduire l'énoncé par une équation.</li><li>Résoudre.</li><li>Vérifier que la solution a du sens et <b>rédiger une phrase de réponse</b>.</li></ol></div>
<div class="ex">Un père a 42 ans et son fils 12 ans. Dans combien d'années l'âge du père sera-t-il le double de celui du fils ?
<p>Soit \(x\) le nombre d'années : \(42 + x = 2(12 + x) \iff 42 + x = 24 + 2x \iff x = 18\).</p><p>Dans 18 ans (le père aura 60 ans et le fils 30 ans).</p></div>
<div class="exo"><p>Résoudre l'inéquation \(\dfrac{x - 1}{3} > \dfrac{x}{2} - 1\).</p>
<details><summary>Voir la correction</summary><p>On multiplie par 6 (positif, le sens ne change pas) : \(2(x - 1) > 3x - 6\).</p><p>\(2x - 2 > 3x - 6 \iff -x > -4 \iff x < 4\).</p><p>\(S = \,]-\infty\,;4[\).</p></details></div>`},

'3e|Mathématiques|3':{dur:18,html:R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Résoudre un système par substitution, par combinaison ou graphiquement</li><li>Résoudre un système d'inéquations graphiquement</li><li>Résoudre un problème avec deux inconnues</li></ul></div>
<h4>1. Qu'est-ce qu'un système ?</h4>
<div class="def">Un <b>système de deux équations à deux inconnues</b> est formé de deux équations que \(x\) et \(y\) doivent vérifier <b>en même temps</b>. Une solution est un <b>couple</b> \((x\,;y)\).</div>
<h4>2. Méthode par substitution</h4>
<div class="meth"><ol><li>Dans une équation, exprimer une inconnue en fonction de l'autre.</li><li>Remplacer dans l'autre équation et résoudre.</li><li>Calculer la deuxième inconnue.</li></ol></div>
<div class="ex">\[\begin{cases} x + y = 10 \\ 2x - y = 5 \end{cases}\]De la première : \(y = 10 - x\). Dans la seconde : \(2x - (10 - x) = 5 \iff 3x = 15 \iff x = 5\). Puis \(y = 10 - 5 = 5\). \(S = \{(5\,;5)\}\).</div>
<h4>3. Méthode par combinaison</h4>
<div class="meth"><ol><li>Multiplier les équations pour que les coefficients d'une inconnue soient opposés.</li><li>Additionner membre à membre : une inconnue disparaît.</li><li>Résoudre, puis remplacer pour trouver l'autre.</li></ol></div>
<div class="ex">\[\begin{cases} 3x + 2y = 12 \\ 5x - 2y = 4 \end{cases}\]En additionnant : \(8x = 16\), donc \(x = 2\). Puis \(3 \times 2 + 2y = 12 \iff y = 3\). \(S = \{(2\,;3)\}\).</div>
<h4>4. Méthode graphique</h4>
<p>Chaque équation est celle d'une droite. La solution est le <b>point d'intersection</b> des deux droites.</p>
<ul><li>Droites sécantes : une seule solution.</li><li>Droites parallèles : aucune solution.</li><li>Droites confondues : une infinité de solutions.</li></ul>
<h4>5. Système d'inéquations</h4>
<p>On trace chaque droite et on hachure la partie du plan qui ne convient pas (on teste avec un point, par exemple l'origine). La partie <b>non hachurée</b> représente les solutions.</p>
<h4>6. Problème</h4>
<div class="ex">Au marché, 2 kg de riz et 3 kg de sucre coûtent 2 900 F ; 3 kg de riz et 1 kg de sucre coûtent 1 900 F. Quel est le prix du kilo de chaque produit ?
<p>Soit \(x\) le prix du kilo de riz et \(y\) celui du sucre : \(\begin{cases} 2x + 3y = 2\,900 \\ 3x + y = 1\,900 \end{cases}\)</p>
<p>De la seconde équation : \(y = 1\,900 - 3x\). On remplace : \(2x + 3(1\,900 - 3x) = 2\,900 \iff -7x = -2\,800 \iff x = 400\). Puis \(y = 1\,900 - 1\,200 = 700\).</p>
<p>Le riz coûte 400 F le kilo et le sucre 700 F le kilo. Vérification : \(800 + 2\,100 = 2\,900\).</p></div>
<div class="exo"><p>Résoudre \(\begin{cases} x - 2y = 1 \\ 3x + y = 10 \end{cases}\)</p>
<details><summary>Voir la correction</summary><p>De la première : \(x = 1 + 2y\). Dans la seconde : \(3(1 + 2y) + y = 10 \iff 7y = 7 \iff y = 1\). Puis \(x = 3\).</p><p>\(S = \{(3\,;1)\}\). Vérification : \(3 - 2 = 1\) et \(9 + 1 = 10\).</p></details></div>`},

'3e|Mathématiques|4':{dur:16,html:R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Reconnaître une application linéaire et une application affine</li><li>Déterminer une application à partir de deux valeurs</li><li>Représenter graphiquement</li></ul></div>
<h4>1. Application linéaire</h4>
<div class="def">Une <b>application linéaire</b> de coefficient \(a\) est une application de la forme \(f(x) = ax\). Elle traduit une situation de <b>proportionnalité</b>.</div>
<p>Sa représentation graphique est une <b>droite qui passe par l'origine</b>. Le coefficient \(a = \dfrac{f(x)}{x}\) (pour \(x \neq 0\)).</p>
<div class="ex">\(f(3) = 12\) : \(a = \dfrac{12}{3} = 4\), donc \(f(x) = 4x\) et \(f(-2) = -8\).</div>
<h4>2. Application affine</h4>
<div class="def">Une <b>application affine</b> est de la forme \(f(x) = ax + b\). Sa représentation est une <b>droite</b> de coefficient directeur \(a\) et d'ordonnée à l'origine \(b\).</div>
<div class="box">Si \(f(x_1) = y_1\) et \(f(x_2) = y_2\), alors \[a = \frac{y_2 - y_1}{x_2 - x_1} \qquad b = y_1 - a\,x_1\]</div>
<div class="ex">\(f(1) = 5\) et \(f(3) = 9\) : \(a = \dfrac{9 - 5}{3 - 1} = 2\), \(b = 5 - 2 \times 1 = 3\). Donc \(f(x) = 2x + 3\).</div>
<h4>3. Sens de variation</h4>
<ul><li>\(a > 0\) : \(f\) est croissante (la droite « monte »).</li><li>\(a < 0\) : \(f\) est décroissante.</li><li>\(a = 0\) : \(f\) est constante.</li></ul>
<h4>4. Représenter une application affine</h4>
<div class="meth"><ol><li>Calculer deux images : par exemple \(f(0) = b\) et une autre valeur.</li><li>Placer les deux points dans le repère.</li><li>Tracer la droite qui passe par ces deux points.</li></ol></div>
<h4>5. Applications et pourcentages</h4>
<div class="ex">Une augmentation de 15 % correspond à l'application linéaire \(x \mapsto 1{,}15x\). Une baisse de 20 % : \(x \mapsto 0{,}8x\).</div>
<h4>6. Comparer deux tarifs</h4>
<div class="ex">Tarif A : 500 F par séance. Tarif B : abonnement de 6 000 F puis 200 F par séance. Pour \(x\) séances : \(A(x) = 500x\) et \(B(x) = 200x + 6\,000\).
<p>\(A(x) = B(x) \iff 300x = 6\,000 \iff x = 20\). Au-delà de 20 séances, le tarif B est plus avantageux.</p></div>
<div class="exo"><p>\(g\) est affine avec \(g(-1) = 7\) et \(g(2) = -2\). Déterminer \(g(x)\).</p>
<details><summary>Voir la correction</summary><p>\(a = \dfrac{-2 - 7}{2 - (-1)} = \dfrac{-9}{3} = -3\) et \(b = 7 - (-3)(-1) = 4\).</p><p>\(g(x) = -3x + 4\).</p></details></div>`},

'3e|Mathématiques|5':{dur:16,html:R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Organiser des données en classes</li><li>Calculer effectifs cumulés, fréquences et moyenne</li><li>Trouver le mode et la médiane</li></ul></div>
<h4>1. Vocabulaire</h4>
<ul><li><b>Population</b> : l'ensemble étudié (les élèves d'une classe).</li><li><b>Caractère</b> : ce que l'on étudie (la note, la taille).</li><li><b>Effectif</b> d'une valeur : nombre de fois qu'elle apparaît. <b>Effectif total</b> \(N\).</li><li><b>Fréquence</b> : \(f = \dfrac{\text{effectif}}{N}\), souvent en pourcentage.</li></ul>
<h4>2. Regroupement en classes</h4>
<p>Quand les valeurs sont nombreuses, on les regroupe en intervalles \([a\,;b[\) appelés <b>classes</b>. Le <b>centre</b> d'une classe est \(\dfrac{a + b}{2}\).</p>
<h4>3. Effectifs cumulés</h4>
<p>L'<b>effectif cumulé croissant</b> d'une classe est la somme des effectifs de cette classe et des classes précédentes.</p>
<h4>4. Moyenne</h4>
<div class="box">\[\bar x = \frac{n_1 x_1 + n_2 x_2 + \dots + n_p x_p}{N}\]Pour des classes, on prend pour \(x_i\) le <b>centre</b> de chaque classe.</div>
<div class="ex"><table><tr><th>Notes</th><th>[0 ; 5[</th><th>[5 ; 10[</th><th>[10 ; 15[</th><th>[15 ; 20[</th></tr>
<tr><td>Effectif</td><td>3</td><td>8</td><td>11</td><td>4</td></tr>
<tr><td>Centre</td><td>2,5</td><td>7,5</td><td>12,5</td><td>17,5</td></tr>
<tr><td>ECC</td><td>3</td><td>11</td><td>22</td><td>26</td></tr></table>
\[\begin{aligned}\bar x &= \frac{3 \times 2{,}5 + 8 \times 7{,}5 + 11 \times 12{,}5 + 4 \times 17{,}5}{26}\\ &= \frac{275}{26} \approx 10{,}6\end{aligned}\]</div>
<h4>5. Mode et médiane</h4>
<ul><li><b>Mode</b> (ou classe modale) : la valeur ou la classe qui a le <b>plus grand effectif</b>. Ici : \([10\,;15[\).</li><li><b>Médiane</b> : la valeur qui partage la population en deux groupes de même effectif.</li></ul>
<div class="meth"><b>Médiane d'une série de valeurs</b> : ranger dans l'ordre croissant. Si \(N\) est impair, c'est la valeur du milieu ; si \(N\) est pair, c'est la moyenne des deux valeurs du milieu. <b>Pour des classes</b> : la classe médiane est la première dont l'effectif cumulé dépasse \(\dfrac{N}{2}\).</div>
<p>Ici \(\frac{N}{2} = 13\) : la classe médiane est \([10\,;15[\).</p>
<h4>6. Diagrammes</h4>
<p>Diagramme en bâtons (valeurs), histogramme (classes), diagramme circulaire : l'angle d'un secteur est \(\dfrac{\text{effectif}}{N} \times 360°\).</p>
<div class="exo"><p>Notes : 8 ; 12 ; 15 ; 9 ; 12 ; 14 ; 10. Calculer la moyenne, le mode et la médiane.</p>
<details><summary>Voir la correction</summary><p>Moyenne : \(\dfrac{80}{7} \approx 11{,}4\). Mode : 12.</p><p>Rangées : 8 ; 9 ; 10 ; 12 ; 12 ; 14 ; 15. \(N = 7\), la médiane est la 4ᵉ valeur : 12.</p></details></div>`},

'3e|Mathématiques|6':{dur:18,html:R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Calculer une longueur avec le théorème de Thalès</li><li>Démontrer que deux droites sont parallèles avec la réciproque</li><li>Partager un segment</li></ul></div>
<h4>1. Le théorème de Thalès</h4>
<div class="box">Soit deux droites \((d)\) et \((d')\) sécantes en \(A\). Si \(B\) et \(M\) sont sur \((d)\), \(C\) et \(N\) sur \((d')\), et si \((MN) \parallel (BC)\), alors :\[\frac{AM}{AB} = \frac{AN}{AC} = \frac{MN}{BC}\]</div>
<figure class="fig"><svg viewBox="0 0 300 190" role="img" aria-label="Triangle ABC avec MN parallèle à BC"><g fill="none" stroke-linecap="round">
<path d="M40 30 L20 170 L280 170 Z" stroke="#4A5262" stroke-width="2"/><path d="M33 80 L132 80" stroke="#0E5A47" stroke-width="3"/></g>
<g font-family="sans-serif" font-size="15" font-style="italic" fill="#1A1F2B"><text x="36" y="22">A</text><text x="4" y="182">B</text><text x="282" y="182">C</text><text x="14" y="84">M</text><text x="137" y="78">N</text></g>
<g font-family="sans-serif" font-size="12" fill="#0E5A47"><text x="150" y="100">(MN) ∥ (BC)</text></g></svg><figcaption>Configuration de Thalès : \(M \in [AB]\), \(N \in [AC]\), \((MN) \parallel (BC)\).</figcaption></figure><p>La configuration peut être « classique » (triangle emboîté) ou « papillon » (les points sont de part et d'autre de \(A\)).</p>
<div class="meth"><ol><li>Citer les points alignés et les droites parallèles.</li><li>Écrire l'égalité des trois rapports.</li><li>Remplacer par les valeurs connues et utiliser le <b>produit en croix</b>.</li></ol></div>
<div class="ex">\(AM = 3\), \(AB = 5\), \(AC = 7{,}5\) et \((MN) \parallel (BC)\). Alors \(\dfrac{3}{5} = \dfrac{AN}{7{,}5}\), donc \(AN = \dfrac{3 \times 7{,}5}{5} = 4{,}5\).</div>
<h4>2. La réciproque</h4>
<div class="box">Si \(A\), \(M\), \(B\) d'une part et \(A\), \(N\), \(C\) d'autre part sont alignés <b>dans le même ordre</b>, et si \(\dfrac{AM}{AB} = \dfrac{AN}{AC}\), alors \((MN) \parallel (BC)\).</div>
<div class="ex">\(AM = 2\), \(AB = 5\), \(AN = 3\), \(AC = 7{,}5\). \(\dfrac{AM}{AB} = 0{,}4\) et \(\dfrac{AN}{AC} = 0{,}4\). Les rapports sont égaux et les points dans le même ordre, donc \((MN) \parallel (BC)\).</div>
<div class="warn">Pour la réciproque, on compare les rapports <b>séparément</b> (en les calculant ou en faisant les produits en croix). On n'utilise pas le rapport \(\frac{MN}{BC}\).</div>
<h4>3. La contraposée</h4>
<p>Si \(\dfrac{AM}{AB} \neq \dfrac{AN}{AC}\), alors les droites \((MN)\) et \((BC)\) ne sont <b>pas</b> parallèles.</p>
<h4>4. Partager un segment</h4>
<div class="meth"><b>Partager \([AB]\) en 5 parties égales</b> : tracer une demi-droite d'origine \(A\), y reporter 5 longueurs égales au compas jusqu'au point \(C\), tracer \((CB)\), puis les parallèles à \((CB)\) passant par chaque graduation.</div>
<div class="exo"><p>Dans un triangle \(ABC\), \(M \in [AB]\) et \(N \in [AC]\) avec \(AB = 8\), \(AM = 6\), \(AC = 12\), \(AN = 9\). Les droites \((MN)\) et \((BC)\) sont-elles parallèles ?</p>
<details><summary>Voir la correction</summary><p>\(\dfrac{AM}{AB} = \dfrac{6}{8} = 0{,}75\) et \(\dfrac{AN}{AC} = \dfrac{9}{12} = 0{,}75\).</p><p>Les rapports sont égaux et les points sont alignés dans le même ordre : d'après la réciproque de Thalès, \((MN) \parallel (BC)\).</p></details></div>`},

'3e|Mathématiques|7':{dur:16,html:R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Connaître sinus, cosinus et tangente dans un triangle rectangle</li><li>Calculer une longueur ou un angle</li><li>Utiliser les relations entre sin, cos et tan</li></ul></div>
<h4>1. Définitions</h4>
<p>Dans un triangle \(ABC\) rectangle en \(A\), pour l'angle aigu \(\widehat{B}\) :</p>
<figure class="fig"><svg viewBox="0 0 300 180" role="img" aria-label="Triangle ABC rectangle en A"><g fill="none" stroke-linejoin="round">
<path d="M40 150 L260 150 L40 30 Z" stroke="#4A5262" stroke-width="2"/><path d="M40 136 L54 136 L54 150" stroke="#4A5262" stroke-width="1.5"/>
<path d="M232 150 A28 28 0 0 0 236 137" stroke="#F4A62A" stroke-width="2.5"/></g>
<g font-family="sans-serif" font-size="15" font-style="italic" fill="#1A1F2B"><text x="24" y="166">A</text><text x="264" y="166">B</text><text x="26" y="26">C</text></g>
<g font-family="sans-serif" font-size="12" fill="#0E5A47"><text x="110" y="168">adjacent à B</text><text x="152" y="82">hypoténuse</text><text x="30" y="100" transform="rotate(-90 30 100)" text-anchor="middle">opposé à B</text></g></svg><figcaption>Triangle \(ABC\) rectangle en \(A\) : les côtés vus depuis l'angle \(\widehat{B}\).</figcaption></figure><div class="box">\[\cos\widehat{B} = \frac{\text{côté adjacent}}{\text{hypoténuse}} = \frac{AB}{BC}\]\[\sin\widehat{B} = \frac{\text{côté opposé}}{\text{hypoténuse}} = \frac{AC}{BC}\]\[\tan\widehat{B} = \frac{\text{côté opposé}}{\text{côté adjacent}} = \frac{AC}{AB}\]</div>
<p>Moyen mnémotechnique : <b>CAH SOH TOA</b> (Cosinus = Adjacent / Hypoténuse, Sinus = Opposé / Hypoténuse, Tangente = Opposé / Adjacent).</p>
<h4>2. Relations</h4>
<div class="box">\[\cos^2 x + \sin^2 x = 1 \qquad \tan x = \frac{\sin x}{\cos x}\]Pour un angle aigu : \(0 < \cos x < 1\) et \(0 < \sin x < 1\).</div>
<div class="ex">\(x\) est aigu et \(\cos x = 0{,}6\). Alors \(\sin^2 x = 1 - 0{,}36 = 0{,}64\), donc \(\sin x = 0{,}8\) et \(\tan x = \dfrac{0{,}8}{0{,}6} = \dfrac{4}{3}\).</div>
<h4>3. Calculer une longueur</h4>
<div class="meth"><ol><li>Repérer l'angle connu, l'hypoténuse, le côté opposé et le côté adjacent.</li><li>Choisir la formule qui relie la longueur cherchée et une longueur connue.</li><li>Calculer (calculatrice en mode degrés).</li></ol></div>
<div class="ex">\(ABC\) rectangle en \(A\), \(\widehat{B} = 35°\), \(BC = 10\) cm. Alors \(AC = BC \times \sin 35° \approx 10 \times 0{,}574 = 5{,}74\) cm.</div>
<h4>4. Calculer un angle</h4>
<div class="ex">\(AB = 4\) et \(AC = 3\) : \(\tan\widehat{B} = \dfrac{3}{4} = 0{,}75\), donc \(\widehat{B} \approx 36{,}9°\) (touche \(\tan^{-1}\)).</div>
<h4>5. Valeurs remarquables</h4>
<table><tr><th>Angle</th><th>30°</th><th>45°</th><th>60°</th></tr>
<tr><td>\(\cos\)</td><td>\(\frac{\sqrt 3}{2}\)</td><td>\(\frac{\sqrt 2}{2}\)</td><td>\(\frac{1}{2}\)</td></tr>
<tr><td>\(\sin\)</td><td>\(\frac{1}{2}\)</td><td>\(\frac{\sqrt 2}{2}\)</td><td>\(\frac{\sqrt 3}{2}\)</td></tr>
<tr><td>\(\tan\)</td><td>\(\frac{\sqrt 3}{3}\)</td><td>\(1\)</td><td>\(\sqrt 3\)</td></tr></table>
<div class="warn">Ces formules ne s'appliquent que dans un <b>triangle rectangle</b>. Il faut le justifier dans la copie.</div>
<div class="exo"><p>Une échelle de 5 m est posée contre un mur et fait un angle de 70° avec le sol. À quelle hauteur touche-t-elle le mur ?</p>
<details><summary>Voir la correction</summary><p>Le mur, le sol et l'échelle forment un triangle rectangle ; l'échelle est l'hypoténuse et la hauteur est le côté opposé à l'angle de 70°.</p><p>\(h = 5 \times \sin 70° \approx 5 \times 0{,}94 = 4{,}7\) m.</p></details></div>`},

'3e|Mathématiques|8':{dur:14,html:R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Reconnaître angle inscrit et angle au centre</li><li>Utiliser leurs propriétés pour calculer des angles</li><li>Connaître les polygones réguliers</li></ul></div>
<h4>1. Définitions</h4>
<div class="def">Dans un cercle de centre \(O\) : un <b>angle au centre</b> a pour sommet \(O\) ; un <b>angle inscrit</b> a son sommet sur le cercle et ses côtés coupent le cercle.</div>
<h4>2. Propriétés</h4>
<div class="box"><ul><li>Un angle inscrit mesure la <b>moitié</b> de l'angle au centre qui intercepte le même arc :\[\widehat{AMB} = \frac{1}{2}\,\widehat{AOB}\]</li>
<li>Deux angles inscrits qui interceptent le <b>même arc</b> ont la même mesure.</li>
<li>Un angle inscrit qui intercepte un demi-cercle est <b>droit</b>.</li></ul></div>
<div class="ex">\(\widehat{AOB} = 110°\). Tout angle inscrit \(\widehat{AMB}\) interceptant l'arc \(\overset{\frown}{AB}\) mesure \(55°\).</div>
<h4>3. Quadrilatère inscrit</h4>
<p>Si un quadrilatère est inscrit dans un cercle, ses angles opposés sont <b>supplémentaires</b> (leur somme vaut \(180°\)).</p>
<h4>4. Polygones réguliers</h4>
<div class="box">Un polygone régulier à \(n\) côtés inscrit dans un cercle : chaque angle au centre mesure \(\dfrac{360°}{n}\).</div>
<table><tr><th>Polygone</th><th>\(n\)</th><th>Angle au centre</th></tr><tr><td>Triangle équilatéral</td><td>3</td><td>120°</td></tr><tr><td>Carré</td><td>4</td><td>90°</td></tr><tr><td>Hexagone régulier</td><td>6</td><td>60°</td></tr><tr><td>Octogone régulier</td><td>8</td><td>45°</td></tr></table>
<p>Pour construire un hexagone régulier, on reporte 6 fois le rayon sur le cercle.</p>
<div class="exo"><p>\(A\), \(B\), \(C\) sont sur un cercle de centre \(O\) et \(\widehat{ACB} = 40°\). Calculer \(\widehat{AOB}\) puis \(\widehat{OAB}\).</p>
<details><summary>Voir la correction</summary><p>\(\widehat{AOB} = 2 \times 40° = 80°\).</p><p>Le triangle \(OAB\) est isocèle en \(O\) (\(OA = OB\)) : \(\widehat{OAB} = \dfrac{180° - 80°}{2} = 50°\).</p></details></div>`},

'3e|Mathématiques|9':{dur:18,html:R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Calculer les coordonnées d'un vecteur et sa norme</li><li>Calculer coordonnées du milieu et distance</li><li>Reconnaître des vecteurs colinéaires ou orthogonaux</li></ul></div>
<h4>1. Coordonnées d'un vecteur</h4>
<div class="box">Si \(A(x_A\,;y_A)\) et \(B(x_B\,;y_B)\) : \[\overrightarrow{AB}\begin{pmatrix} x_B - x_A \\ y_B - y_A \end{pmatrix}\]</div>
<div class="ex">\(A(1\,;2)\) et \(B(4\,;-2)\) : \(\overrightarrow{AB}\begin{pmatrix} 3 \\ -4 \end{pmatrix}\).</div>
<h4>2. Milieu et distance</h4>
<div class="box">Milieu \(I\) de \([AB]\) : \[I\left(\frac{x_A + x_B}{2}\,;\frac{y_A + y_B}{2}\right)\]Distance (repère orthonormé) : \[AB = \sqrt{(x_B - x_A)^2 + (y_B - y_A)^2}\]</div>
<div class="ex">Avec \(A(1\,;2)\) et \(B(4\,;-2)\) : \(I\left(\frac{5}{2}\,;0\right)\) et \(AB = \sqrt{9 + 16} = 5\).</div>
<h4>3. Opérations</h4>
<p>On additionne les vecteurs coordonnée par coordonnée. Relation de <b>Chasles</b> : \(\overrightarrow{AB} + \overrightarrow{BC} = \overrightarrow{AC}\).</p>
<h4>4. Colinéarité</h4>
<div class="box">\(\vec u\begin{pmatrix} x \\ y \end{pmatrix}\) et \(\vec v\begin{pmatrix} x' \\ y' \end{pmatrix}\) sont colinéaires si et seulement si \[x\,y' - y\,x' = 0\]</div>
<ul><li>\(\overrightarrow{AB}\) et \(\overrightarrow{CD}\) colinéaires \(\Rightarrow\) \((AB) \parallel (CD)\).</li><li>\(\overrightarrow{AB}\) et \(\overrightarrow{AC}\) colinéaires \(\Rightarrow\) \(A\), \(B\), \(C\) alignés.</li></ul>
<h4>5. Orthogonalité</h4>
<div class="box">Dans un repère orthonormé, \(\vec u \perp \vec v \iff x\,x' + y\,y' = 0\).</div>
<h4>6. Parallélogramme</h4>
<p>\(ABCD\) est un parallélogramme \(\iff \overrightarrow{AB} = \overrightarrow{DC}\) \(\iff\) \([AC]\) et \([BD]\) ont le même milieu.</p>
<div class="meth"><b>Trouver le 4ᵉ sommet \(D\)</b> : écrire \(\overrightarrow{AB} = \overrightarrow{DC}\), puis résoudre \(x_C - x_D = x_B - x_A\) et \(y_C - y_D = y_B - y_A\).</div>
<div class="exo"><p>\(A(-1\,;1)\), \(B(2\,;3)\), \(C(4\,;0)\). Le triangle \(ABC\) est-il rectangle en \(B\) ?</p>
<details><summary>Voir la correction</summary><p>\(\overrightarrow{BA}\begin{pmatrix} -3 \\ -2 \end{pmatrix}\) et \(\overrightarrow{BC}\begin{pmatrix} 2 \\ -3 \end{pmatrix}\).</p><p>\((-3)(2) + (-2)(-3) = -6 + 6 = 0\) : les vecteurs sont orthogonaux, le triangle est rectangle en \(B\).</p></details></div>`},

'3e|Mathématiques|10':{dur:16,html:R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Déterminer l'équation d'une droite</li><li>Reconnaître des droites parallèles ou perpendiculaires</li><li>Tracer une droite à partir de son équation</li></ul></div>
<h4>1. Équation réduite</h4>
<div class="def">Toute droite non parallèle à l'axe des ordonnées a une équation de la forme \(y = ax + b\). \(a\) est le <b>coefficient directeur</b> et \(b\) l'<b>ordonnée à l'origine</b>.</div>
<p>Une droite parallèle à l'axe des ordonnées a une équation de la forme \(x = c\).</p>
<h4>2. Droite passant par deux points</h4>
<div class="box">\[a = \frac{y_B - y_A}{x_B - x_A} \qquad b = y_A - a\,x_A\]</div>
<div class="ex">\(A(1\,;3)\) et \(B(3\,;7)\) : \(a = \dfrac{7 - 3}{3 - 1} = 2\) et \(b = 3 - 2 = 1\). La droite \((AB)\) a pour équation \(y = 2x + 1\).</div>
<h4>3. Vérifier qu'un point est sur une droite</h4>
<p>On remplace \(x\) par l'abscisse du point : si l'on trouve son ordonnée, le point est sur la droite. \(C(5\,;11)\) : \(2 \times 5 + 1 = 11\), donc \(C \in (AB)\).</p>
<h4>4. Parallèles et perpendiculaires</h4>
<div class="box">Pour \((d) : y = ax + b\) et \((d') : y = a'x + b'\) :<ul><li>\((d) \parallel (d') \iff a = a'\)</li><li>\((d) \perp (d') \iff a \times a' = -1\) (repère orthonormé)</li></ul></div>
<div class="ex">Droite parallèle à \(y = 2x + 1\) passant par \(E(0\,;-4)\) : \(y = 2x - 4\). Droite perpendiculaire passant par l'origine : \(a' = -\frac{1}{2}\), donc \(y = -\frac{1}{2}x\).</div>
<h4>5. Équation cartésienne</h4>
<p>Une droite peut aussi s'écrire \(ux + vy + w = 0\). Le vecteur \(\vec d\begin{pmatrix} -v \\ u \end{pmatrix}\) est un <b>vecteur directeur</b>.</p>
<h4>6. Intersection de deux droites</h4>
<p>Les coordonnées du point d'intersection sont la solution du <b>système</b> formé par les deux équations.</p>
<div class="exo"><p>Déterminer l'équation de la droite qui passe par \(M(2\,;1)\) et qui est perpendiculaire à \((d) : y = 4x - 3\).</p>
<details><summary>Voir la correction</summary><p>\(4 \times a' = -1\), donc \(a' = -\frac{1}{4}\). L'équation est \(y = -\frac{1}{4}x + b\).</p><p>\(M\) est sur la droite : \(1 = -\frac{1}{4} \times 2 + b\), donc \(b = \frac{3}{2}\). Équation : \(y = -\frac{1}{4}x + \frac{3}{2}\).</p></details></div>`},

'3e|Mathématiques|11':{dur:16,html:R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Connaître les solides usuels</li><li>Calculer aires et volumes</li><li>Utiliser l'agrandissement, la réduction et les sections</li></ul></div>
<h4>1. Formules de volume</h4>
<table><tr><th>Solide</th><th>Volume</th></tr>
<tr><td>Pavé droit</td><td>\(L \times l \times h\)</td></tr>
<tr><td>Cube d'arête \(a\)</td><td>\(a^3\)</td></tr>
<tr><td>Prisme droit, cylindre</td><td>\(\mathcal{B} \times h\)</td></tr>
<tr><td>Cylindre de rayon \(r\)</td><td>\(\pi r^2 h\)</td></tr>
<tr><td>Pyramide, cône</td><td>\(\dfrac{1}{3}\,\mathcal{B} \times h\)</td></tr>
<tr><td>Cône de rayon \(r\)</td><td>\(\dfrac{1}{3}\pi r^2 h\)</td></tr>
<tr><td>Boule de rayon \(r\)</td><td>\(\dfrac{4}{3}\pi r^3\)</td></tr></table>
<p>\(\mathcal{B}\) désigne l'aire de la base. Aire d'une sphère : \(4\pi r^2\).</p>
<div class="ex">Cône de rayon 3 cm et de hauteur 4 cm : \(V = \dfrac{1}{3}\pi \times 9 \times 4 = 12\pi \approx 37{,}7\) cm³. Sa génératrice mesure \(\sqrt{3^2 + 4^2} = 5\) cm (Pythagore).</div>
<h4>2. Agrandissement et réduction</h4>
<div class="box">Si les longueurs sont multipliées par \(k\) : les aires sont multipliées par \(k^2\) et les volumes par \(k^3\).</div>
<div class="ex">On coupe un cône par un plan parallèle à la base à mi-hauteur : le petit cône est une réduction de rapport \(k = \frac{1}{2}\). Son volume est \(\left(\frac{1}{2}\right)^3 = \frac{1}{8}\) du grand.</div>
<h4>3. Sections planes</h4>
<ul><li>Section d'un pavé par un plan parallèle à une face : un rectangle de mêmes dimensions que la face.</li><li>Section d'un cylindre parallèle à la base : un disque de même rayon.</li><li>Section d'une pyramide ou d'un cône parallèle à la base : une réduction de la base.</li><li>Section d'une sphère : un cercle. Si \(d\) est la distance du centre au plan, son rayon est \(\sqrt{r^2 - d^2}\).</li></ul>
<h4>4. Conversions</h4>
<div class="box">\(1\ \text{dm}^3 = 1\ \text{L}\) et \(1\ \text{m}^3 = 1\,000\ \text{L}\). Pour les volumes, on décale la virgule de <b>3</b> rangs par unité.</div>
<div class="exo"><p>Un réservoir cylindrique a un rayon de 1 m et une hauteur de 2 m. Combien de litres contient-il ?</p>
<details><summary>Voir la correction</summary><p>\(V = \pi \times 1^2 \times 2 = 2\pi \approx 6{,}28\) m³.</p><p>\(6{,}28\) m³ \(= 6\,280\) L environ.</p></details></div>`},

'3e|Mathématiques|12':{dur:10,html:R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Connaître l'épreuve de mathématiques du BFEM</li><li>Bien gérer son temps et sa rédaction</li><li>Éviter les erreurs les plus fréquentes</li></ul></div>
<h4>1. L'épreuve</h4>
<p>L'épreuve dure en général 2 heures. Elle comporte une partie <b>activités numériques</b> (racines carrées, calcul littéral, équations, systèmes, statistiques, applications affines) et une partie <b>activités géométriques</b> (Thalès, trigonométrie, vecteurs et droites, angles inscrits, espace).</p>
<h4>2. Organisation</h4>
<div class="meth"><ol><li>Lire tout le sujet (5 min) et commencer par la partie la mieux maîtrisée.</li><li>Faire la figure de géométrie <b>au crayon</b>, grande et propre.</li><li>Garder 10 minutes à la fin pour relire.</li></ol></div>
<h4>3. Ce qui revient chaque année</h4>
<div class="box"><ul><li>Simplifier \(a\sqrt{b}\) et rendre rationnel un dénominateur.</li><li>Développer, factoriser, résoudre une équation produit.</li><li>Résoudre un système et un problème qui s'y ramène.</li><li>Tableau statistique : moyenne, mode, médiane, diagramme.</li><li>Thalès et sa réciproque.</li><li>Trigonométrie dans un triangle rectangle.</li><li>Coordonnées de vecteurs, milieu, distance, équation de droite.</li></ul></div>
<h4>4. Bien rédiger</h4>
<ul><li>Citer la propriété : « D'après le théorème de Thalès… ».</li><li>Donner les unités (cm, cm², cm³) et arrondir comme demandé.</li><li>Conclure par une phrase.</li></ul>
<div class="warn"><ul><li>\(\sqrt{a + b} \neq \sqrt{a} + \sqrt{b}\).</li><li>Oublier le double produit dans \((a + b)^2\).</li><li>Oublier de changer le sens d'une inéquation après division par un négatif.</li><li>Utiliser la trigonométrie dans un triangle qui n'est pas rectangle.</li></ul></div>
<p>Entraîne-toi avec les annales des dernières années, en temps limité, et utilise les quiz de Sunu Jàng pour réviser chaque chapitre.</p>`}
}});
})();
