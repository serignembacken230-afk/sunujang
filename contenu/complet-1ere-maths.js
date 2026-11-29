/* Sunu Jàng — 1ère S · Mathématiques : leçons complètes (cours, méthodes, exemples, exercices corrigés). */
(function(){const R=String.raw;
(window.SJ_CONTENT=window.SJ_CONTENT||[]).push({lessons:{

'1ère|Mathématiques|0':{dur:18,html:R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Résoudre équations et inéquations du second degré</li><li>Utiliser somme et produit des racines</li><li>Étudier la parabole d'un trinôme</li></ul></div>
<h4>1. Rappels</h4>
<div class="box">Pour \(ax^2 + bx + c\) (\(a \neq 0\)), \(\Delta = b^2 - 4ac\).<ul><li>\(\Delta > 0\) : \(x_{1,2} = \dfrac{-b \pm \sqrt\Delta}{2a}\), et \(ax^2 + bx + c = a(x - x_1)(x - x_2)\).</li><li>\(\Delta = 0\) : \(x_0 = -\dfrac{b}{2a}\), et \(ax^2 + bx + c = a(x - x_0)^2\).</li><li>\(\Delta < 0\) : pas de racine ; le trinôme a toujours le signe de \(a\).</li></ul></div>
<h4>2. Somme et produit</h4>
<div class="box">\[S = x_1 + x_2 = -\frac{b}{a} \qquad P = x_1 x_2 = \frac{c}{a}\]Deux nombres de somme \(S\) et de produit \(P\) sont les solutions de \(X^2 - SX + P = 0\).</div>
<div class="ex">Trouver deux nombres de somme 7 et de produit 12 : \(X^2 - 7X + 12 = 0\), \(\Delta = 1\), donc 3 et 4.</div>
<div class="meth"><b>Racine évidente</b> : si \(1\) est racine, l'autre est \(\dfrac{c}{a}\). Si \(-1\) est racine, l'autre est \(-\dfrac{c}{a}\).</div>
<h4>3. Équations avec paramètre</h4>
<div class="ex">Pour quelles valeurs de \(m\) l'équation \(x^2 + mx + 4 = 0\) a-t-elle une racine double ?
<p>\(\Delta = m^2 - 16 = 0 \iff m = 4\) ou \(m = -4\).</p></div>
<h4>4. La parabole</h4>
<div class="box">La courbe de \(f(x) = ax^2 + bx + c\) est une <b>parabole</b> de sommet \(S\left(-\dfrac{b}{2a}\,;f\left(-\dfrac{b}{2a}\right)\right)\) et d'axe de symétrie \(x = -\dfrac{b}{2a}\). Elle est tournée vers le haut si \(a > 0\), vers le bas si \(a < 0\).</div>
<p>Les racines (si elles existent) sont les abscisses des points d'intersection avec l'axe des abscisses.</p>
<h4>5. Inéquations</h4>
<div class="meth"><ol><li>Tout passer dans un membre : \(ax^2 + bx + c\) comparé à 0.</li><li>Calculer \(\Delta\) et les racines.</li><li>Appliquer la règle : signe de \(a\) à l'extérieur des racines, signe contraire entre elles.</li><li>Écrire l'ensemble des solutions avec des intervalles.</li></ol></div>
<div class="ex">\(x^2 - x - 6 > 0\) : racines \(-2\) et \(3\), \(a > 0\). Solutions : \(S = \,]-\infty\,;-2[\, \cup \,]3\,;+\infty[\).</div>
<h4>6. Équations bicarrées et irrationnelles</h4>
<div class="warn">Pour \(\sqrt{A} = B\), on élève au carré, mais il faut <b>vérifier</b> les solutions (ou imposer \(B \geq 0\)) : l'élévation au carré peut ajouter de fausses solutions.</div>
<div class="exo"><p>Résoudre \(\sqrt{x + 6} = x\).</p>
<details><summary>Voir la correction</summary><p>Conditions : \(x + 6 \geq 0\) et \(x \geq 0\). On élève au carré : \(x + 6 = x^2 \iff x^2 - x - 6 = 0 \iff x = 3\) ou \(x = -2\).</p><p>\(-2\) ne vérifie pas \(x \geq 0\). \(S = \{3\}\).</p></details></div>`},

'1ère|Mathématiques|1':{dur:18,html:R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Calculer une limite en un point et à l'infini</li><li>Lever une indétermination simple</li><li>Comprendre la continuité</li></ul></div>
<h4>1. Limites usuelles</h4>
<div class="box">\[\lim_{x\to+\infty} x^n = +\infty \qquad \lim_{x\to\pm\infty} \frac{1}{x} = 0 \qquad \lim_{x\to+\infty}\sqrt{x} = +\infty\]\[\lim_{x\to 0^+} \frac{1}{x} = +\infty \qquad \lim_{x\to 0^-} \frac{1}{x} = -\infty\]</div>
<h4>2. Opérations</h4>
<p>On additionne, multiplie et divise les limites, sauf dans les cas de <b>formes indéterminées</b> : \(\infty - \infty\), \(0 \times \infty\), \(\frac{\infty}{\infty}\), \(\frac{0}{0}\).</p>
<h4>3. Lever l'indétermination</h4>
<div class="meth"><ul><li><b>Polynôme en \(\pm\infty\)</b> : limite du terme de plus haut degré.</li><li><b>Fraction rationnelle en \(\pm\infty\)</b> : limite du quotient des termes de plus haut degré.</li><li><b>\(\frac{0}{0}\) en un réel \(a\)</b> : factoriser par \((x - a)\) et simplifier.</li></ul></div>
<div class="ex">\[\lim_{x\to-\infty}(2x^3 - 5x + 1) = \lim_{x\to-\infty} 2x^3 = -\infty\]\[\lim_{x\to+\infty}\frac{4x + 1}{2x - 3} = \lim_{x\to+\infty}\frac{4x}{2x} = 2\]</div>
<div class="ex">\[\lim_{x\to 3}\frac{x^2 - 9}{x - 3} = \lim_{x\to 3}(x + 3) = 6\]</div>
<h4>4. Limite à gauche et à droite</h4>
<p>En une valeur interdite \(a\), on étudie séparément \(x \to a^-\) et \(x \to a^+\), à l'aide du signe du dénominateur.</p>
<div class="ex">\(f(x) = \dfrac{1}{x - 2}\). Pour \(x > 2\), \(x - 2 > 0\) : \(\displaystyle\lim_{x\to 2^+} f(x) = +\infty\). Pour \(x < 2\) : \(\displaystyle\lim_{x\to 2^-} f(x) = -\infty\). La droite \(x = 2\) est asymptote verticale.</div>
<h4>5. Asymptotes</h4>
<div class="box"><ul><li>\(\lim_{x\to a} f(x) = \pm\infty\) : asymptote verticale \(x = a\).</li><li>\(\lim_{x\to\pm\infty} f(x) = b\) : asymptote horizontale \(y = b\).</li><li>\(\lim_{x\to\pm\infty}[f(x) - (ax + b)] = 0\) : asymptote oblique \(y = ax + b\).</li></ul></div>
<h4>6. Continuité</h4>
<div class="def">\(f\) est continue en \(a\) si \(\displaystyle\lim_{x\to a} f(x) = f(a)\). Les polynômes, les fractions rationnelles et la racine carrée sont continus sur leur ensemble de définition.</div>
<div class="exo"><p>Déterminer l'asymptote oblique de \(f(x) = \dfrac{x^2 + 1}{x}\) en \(+\infty\).</p>
<details><summary>Voir la correction</summary><p>\(f(x) = x + \dfrac{1}{x}\). Donc \(f(x) - x = \dfrac{1}{x} \to 0\) quand \(x \to +\infty\).</p><p>La droite \(y = x\) est asymptote oblique. Comme \(\frac{1}{x} > 0\) pour \(x > 0\), la courbe est au-dessus.</p></details></div>`},

'1ère|Mathématiques|2':{dur:18,html:R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Définir le nombre dérivé et la tangente</li><li>Calculer des dérivées avec les formules</li><li>Interpréter la dérivée</li></ul></div>
<h4>1. Nombre dérivé</h4>
<div class="def">\(f\) est dérivable en \(a\) si le taux d'accroissement \(\dfrac{f(a + h) - f(a)}{h}\) a une limite finie quand \(h \to 0\). Cette limite est \(f'(a)\).</div>
<div class="ex">\(f(x) = x^2\) en \(a = 3\) : \(\dfrac{(3 + h)^2 - 9}{h} = \dfrac{6h + h^2}{h} = 6 + h \to 6\). Donc \(f'(3) = 6\).</div>
<div class="box">Tangente au point d'abscisse \(a\) : \[y = f'(a)(x - a) + f(a)\]\(f'(a)\) est le coefficient directeur de la tangente.</div>
<h4>2. Dérivées usuelles</h4>
<table><tr><th>\(f(x)\)</th><th>\(f'(x)\)</th></tr><tr><td>\(k\)</td><td>\(0\)</td></tr><tr><td>\(x\)</td><td>\(1\)</td></tr><tr><td>\(x^n\)</td><td>\(n\,x^{n-1}\)</td></tr><tr><td>\(\dfrac{1}{x}\)</td><td>\(-\dfrac{1}{x^2}\)</td></tr><tr><td>\(\sqrt{x}\)</td><td>\(\dfrac{1}{2\sqrt{x}}\)</td></tr><tr><td>\(\sin x\)</td><td>\(\cos x\)</td></tr><tr><td>\(\cos x\)</td><td>\(-\sin x\)</td></tr></table>
<h4>3. Opérations</h4>
<div class="box">\[(u + v)' = u' + v' \qquad (ku)' = ku' \qquad (uv)' = u'v + uv'\]\[\left(\frac{u}{v}\right)' = \frac{u'v - uv'}{v^2} \qquad (u^n)' = n\,u'\,u^{n-1}\]</div>
<div class="ex">\(f(x) = (x^2 + 1)(3x - 2)\) : \(f'(x) = 2x(3x - 2) + 3(x^2 + 1) = 9x^2 - 4x + 3\).</div>
<div class="ex">\(g(x) = (2x - 5)^3\) : \(g'(x) = 3 \times 2 \times (2x - 5)^2 = 6(2x - 5)^2\).</div>
<h4>4. Interprétation</h4>
<ul><li>En physique, la dérivée de la position par rapport au temps est la <b>vitesse</b>.</li><li>Approximation affine : pour \(h\) petit, \(f(a + h) \approx f(a) + f'(a)\,h\).</li></ul>
<div class="ex">\(\sqrt{4{,}02} \approx \sqrt 4 + \dfrac{1}{2\sqrt 4} \times 0{,}02 = 2 + 0{,}005 = 2{,}005\).</div>
<div class="warn">\((uv)' \neq u'v'\) : la dérivée d'un produit n'est pas le produit des dérivées.</div>
<div class="exo"><p>Équation de la tangente à la courbe de \(f(x) = \dfrac{1}{x}\) au point d'abscisse 2.</p>
<details><summary>Voir la correction</summary><p>\(f(2) = \frac{1}{2}\) et \(f'(x) = -\dfrac{1}{x^2}\), donc \(f'(2) = -\dfrac{1}{4}\).</p><p>\(y = -\dfrac{1}{4}(x - 2) + \dfrac{1}{2} = -\dfrac{1}{4}x + 1\).</p></details></div>`},

'1ère|Mathématiques|3':{dur:20,html:R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Étudier les variations à l'aide de la dérivée</li><li>Trouver extremums et tracer la courbe</li><li>Utiliser les éléments de symétrie</li></ul></div>
<h4>1. Dérivée et sens de variation</h4>
<div class="box">Sur un intervalle \(I\) :<ul><li>\(f' \geq 0\) (nulle en des points isolés) \(\Rightarrow\) \(f\) croissante ;</li><li>\(f' \leq 0\) \(\Rightarrow\) \(f\) décroissante ;</li><li>\(f'\) s'annule en changeant de signe en \(a\) \(\Rightarrow\) extremum local en \(a\).</li></ul></div>
<h4>2. Plan d'étude</h4>
<div class="meth"><ol><li>Ensemble de définition, parité éventuelle.</li><li>Limites aux bornes et asymptotes.</li><li>Dérivée, factorisée.</li><li>Signe de \(f'\) et tableau de variations complet.</li><li>Points particuliers et tangentes remarquables.</li><li>Tracé de la courbe et des asymptotes.</li></ol></div>
<h4>3. Exemple complet</h4>
<div class="ex">\(f(x) = \dfrac{x^2 + 3}{x - 1}\), \(D_f = \mathbb{R} \setminus \{1\}\).
<p><b>Limites</b> : en \(\pm\infty\), \(f(x) \sim x\), donc \(\pm\infty\). En \(1^+\) : \(+\infty\) ; en \(1^-\) : \(-\infty\). Asymptote verticale \(x = 1\).</p>
<p><b>Asymptote oblique</b> : \(f(x) = x + 1 + \dfrac{4}{x - 1}\), donc \(y = x + 1\).</p>
<p><b>Dérivée</b> :</p>\[\begin{aligned}f'(x) &= \frac{2x(x - 1) - (x^2 + 3)}{(x - 1)^2}\\ &= \frac{x^2 - 2x - 3}{(x - 1)^2} = \frac{(x + 1)(x - 3)}{(x - 1)^2}\end{aligned}\]
<table class="tv"><tr><th>\(x\)</th><td>\(-\infty\)</td><td></td><td>\(-1\)</td><td></td><td>\(1\)</td><td></td><td>\(3\)</td><td></td><td>\(+\infty\)</td></tr>
<tr><th>\(f'\)</th><td></td><td>\(+\)</td><td>\(0\)</td><td>\(-\)</td><td>‖</td><td>\(-\)</td><td>\(0\)</td><td>\(+\)</td><td></td></tr>
<tr><th>\(f\)</th><td>\(-\infty\)</td><td>\(\nearrow\)</td><td>\(-2\)</td><td>\(\searrow\)</td><td>\(-\infty\)‖\(+\infty\)</td><td>\(\searrow\)</td><td>\(6\)</td><td>\(\nearrow\)</td><td>\(+\infty\)</td></tr></table>
<p>Maximum local \(f(-1) = -2\) et minimum local \(f(3) = 6\).</p></div>
<h4>4. Symétries</h4>
<div class="box"><ul><li>Centre de symétrie \(\Omega(a\,;b)\) : \(f(2a - x) + f(x) = 2b\).</li><li>Axe de symétrie \(x = a\) : \(f(2a - x) = f(x)\).</li></ul></div>
<p>Dans l'exemple, le point \(\Omega(1\,;2)\), intersection des asymptotes, est centre de symétrie.</p>
<h4>5. Position courbe / asymptote</h4>
<p>On étudie le signe de \(f(x) - (ax + b)\). Ici \(\dfrac{4}{x - 1}\) est positif pour \(x > 1\) (courbe au-dessus) et négatif pour \(x < 1\) (en dessous).</p>
<div class="exo"><p>Étudier les variations de \(g(x) = x^3 - 12x\).</p>
<details><summary>Voir la correction</summary><p>\(g'(x) = 3x^2 - 12 = 3(x - 2)(x + 2)\).</p><p>\(g\) est croissante sur \(]-\infty\,;-2]\), décroissante sur \([-2\,;2]\), croissante sur \([2\,;+\infty[\). Maximum \(g(-2) = 16\), minimum \(g(2) = -16\).</p></details></div>`},

'1ère|Mathématiques|4':{dur:18,html:R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Définir une suite et étudier ses variations</li><li>Utiliser les suites arithmétiques et géométriques</li><li>Calculer des sommes de termes</li></ul></div>
<h4>1. Généralités</h4>
<div class="def">Une <b>suite</b> \((u_n)\) associe un réel \(u_n\) à chaque entier naturel \(n\). Elle peut être définie <b>explicitement</b> (\(u_n = f(n)\)) ou <b>par récurrence</b> (\(u_{n+1} = f(u_n)\) et \(u_0\) donné).</div>
<div class="meth"><b>Sens de variation</b> : étudier le signe de \(u_{n+1} - u_n\). Si les termes sont positifs, on peut aussi comparer \(\dfrac{u_{n+1}}{u_n}\) à 1.</div>
<h4>2. Suites arithmétiques</h4>
<div class="box">\[u_{n+1} = u_n + r \qquad u_n = u_0 + n\,r \qquad u_n = u_p + (n - p)\,r\]Somme de termes consécutifs : \[S = \frac{(\text{nombre de termes}) \times (\text{premier} + \text{dernier})}{2}\]</div>
<div class="ex">\(1 + 2 + \dots + 100 = \dfrac{100 \times 101}{2} = 5\,050\).</div>
<h4>3. Suites géométriques</h4>
<div class="box">\[u_{n+1} = q\,u_n \qquad u_n = u_0\,q^n \qquad u_n = u_p\,q^{n-p}\]Somme (\(q \neq 1\)) : \[S = \text{premier terme} \times \frac{1 - q^{\text{nombre de termes}}}{1 - q}\]</div>
<div class="ex">Une population de 10 000 habitants augmente de 3 % par an : \(u_n = 10\,000 \times 1{,}03^n\). Dans 10 ans : \(u_{10} \approx 13\,439\) habitants.</div>
<h4>4. Reconnaître une suite</h4>
<ul><li>Arithmétique : la <b>différence</b> \(u_{n+1} - u_n\) est constante.</li><li>Géométrique : le <b>quotient</b> \(\dfrac{u_{n+1}}{u_n}\) est constant.</li></ul>
<h4>5. Comportement à l'infini</h4>
<p>Suite arithmétique : tend vers \(+\infty\) si \(r > 0\), vers \(-\infty\) si \(r < 0\). Suite géométrique (\(u_0 > 0\)) : si \(q > 1\), tend vers \(+\infty\) ; si \(0 < q < 1\), tend vers 0.</p>
<div class="warn">Bien compter le nombre de termes : de \(u_0\) à \(u_n\), il y a \(n + 1\) termes.</div>
<div class="exo"><p>\((u_n)\) est géométrique avec \(u_2 = 12\) et \(u_5 = 96\). Trouver la raison et \(u_0\).</p>
<details><summary>Voir la correction</summary><p>\(u_5 = u_2\,q^3\), donc \(q^3 = \dfrac{96}{12} = 8\) et \(q = 2\).</p><p>\(u_2 = u_0\,q^2\), donc \(u_0 = \dfrac{12}{4} = 3\).</p></details></div>`},

'1ère|Mathématiques|5':{dur:18,html:R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Utiliser le barycentre de plusieurs points</li><li>Réduire une somme vectorielle</li><li>Déterminer des lignes de niveau</li></ul></div>
<h4>1. Rappels sur le barycentre</h4>
<div class="box">Si \(\sum \alpha_i \neq 0\), le barycentre \(G\) des points \((A_i, \alpha_i)\) vérifie \(\sum \alpha_i\,\overrightarrow{GA_i} = \vec 0\), et pour tout \(M\) : \[\sum \alpha_i\,\overrightarrow{MA_i} = \Big(\sum \alpha_i\Big)\,\overrightarrow{MG}\]Coordonnées : \(x_G = \dfrac{\sum \alpha_i x_i}{\sum \alpha_i}\).</div>
<h4>2. Réduire une somme vectorielle</h4>
<div class="meth"><ul><li>Si \(\sum \alpha_i \neq 0\) : la somme se réduit à \((\sum\alpha_i)\,\overrightarrow{MG}\).</li><li>Si \(\sum \alpha_i = 0\) : la somme est un vecteur <b>constant</b>, indépendant de \(M\) (on le calcule en prenant \(M = A_1\)).</li></ul></div>
<div class="ex">\(\overrightarrow{MA} - \overrightarrow{MB} = \overrightarrow{MA} + \overrightarrow{BM} = \overrightarrow{BA}\) : vecteur constant.</div>
<h4>3. Lignes de niveau</h4>
<div class="def">Une <b>ligne de niveau</b> \(k\) d'une fonction \(f\) du plan est l'ensemble des points \(M\) tels que \(f(M) = k\).</div>
<table><tr><th>Condition</th><th>Ensemble des points \(M\)</th></tr>
<tr><td>\(MA = MB\)</td><td>Médiatrice de \([AB]\)</td></tr>
<tr><td>\(MA = r\)</td><td>Cercle de centre \(A\), de rayon \(r\)</td></tr>
<tr><td>\(\|\alpha\overrightarrow{MA} + \beta\overrightarrow{MB}\| = k\)</td><td>Cercle de centre \(G\), de rayon \(\dfrac{k}{|\alpha + \beta|}\)</td></tr>
<tr><td>\(\overrightarrow{MA}\cdot\overrightarrow{MB} = 0\)</td><td>Cercle de diamètre \([AB]\)</td></tr></table>
<div class="ex">Ensemble des points \(M\) tels que \(\|2\overrightarrow{MA} + \overrightarrow{MB}\| = 6\) : avec \(G\) barycentre de \((A,2)\) et \((B,1)\), cela s'écrit \(3MG = 6\), donc \(MG = 2\). C'est le cercle de centre \(G\) et de rayon 2.</div>
<h4>4. Avec les distances au carré</h4>
<p>On utilise \(MA^2 = \overrightarrow{MA}^2 = (\overrightarrow{MG} + \overrightarrow{GA})^2\) pour faire apparaître \(MG^2\). Les ensembles obtenus sont souvent des <b>cercles</b>, réduits à un point ou vides selon la valeur de \(k\).</p>
<div class="exo"><p>\(A\) et \(B\) sont distants de 4. Déterminer l'ensemble des points \(M\) tels que \(\|\overrightarrow{MA} + \overrightarrow{MB}\| = 4\).</p>
<details><summary>Voir la correction</summary><p>Avec \(I\) milieu de \([AB]\) : \(\overrightarrow{MA} + \overrightarrow{MB} = 2\overrightarrow{MI}\). Donc \(2MI = 4\), soit \(MI = 2\).</p><p>C'est le cercle de centre \(I\) et de rayon 2, c'est-à-dire le cercle de diamètre \([AB]\).</p></details></div>`},

'1ère|Mathématiques|6':{dur:18,html:R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Calculer un produit scalaire de plusieurs façons</li><li>Démontrer une orthogonalité</li><li>Utiliser Al-Kashi et la formule de la médiane</li></ul></div>
<h4>1. Définitions</h4>
<div class="box">\[\vec u \cdot \vec v = \|\vec u\|\,\|\vec v\|\cos(\vec u, \vec v)\]Projection : si \(H\) est le projeté orthogonal de \(C\) sur \((AB)\), \(\overrightarrow{AB}\cdot\overrightarrow{AC} = \overrightarrow{AB}\cdot\overrightarrow{AH}\).<br>En repère orthonormé : \(\vec u \cdot \vec v = x x' + y y'\).</div>
<h4>2. Propriétés</h4>
<ul><li>\(\vec u \cdot \vec v = \vec v \cdot \vec u\) ; bilinéarité : \(\vec u \cdot (\vec v + \vec w) = \vec u \cdot \vec v + \vec u \cdot \vec w\).</li><li>\(\vec u \cdot \vec u = \|\vec u\|^2\).</li><li>\(\vec u \perp \vec v \iff \vec u \cdot \vec v = 0\).</li></ul>
<div class="box">\[(\vec u + \vec v)^2 = \|\vec u\|^2 + 2\,\vec u\cdot\vec v + \|\vec v\|^2\]</div>
<h4>3. Théorème d'Al-Kashi</h4>
<div class="box">Dans un triangle \(ABC\) avec \(a = BC\), \(b = AC\), \(c = AB\) : \[a^2 = b^2 + c^2 - 2bc\cos\widehat{A}\]</div>
<div class="ex">\(b = 5\), \(c = 3\), \(\widehat{A} = 60°\) : \(a^2 = 25 + 9 - 2 \times 15 \times \frac{1}{2} = 19\), donc \(a = \sqrt{19} \approx 4{,}36\).</div>
<h4>4. Théorème de la médiane</h4>
<div class="box">Si \(I\) est le milieu de \([BC]\) : \[AB^2 + AC^2 = 2AI^2 + \frac{BC^2}{2}\]</div>
<h4>5. Applications en repère</h4>
<ul><li>Vecteur normal : la droite \(ax + by + c = 0\) a pour vecteur normal \(\vec n(a\,;b)\).</li><li>Distance d'un point \(M_0\) à cette droite : \(d = \dfrac{|a x_0 + b y_0 + c|}{\sqrt{a^2 + b^2}}\).</li><li>Cercle de centre \(\Omega(x_0\,;y_0)\) et de rayon \(r\) : \((x - x_0)^2 + (y - y_0)^2 = r^2\).</li></ul>
<div class="exo"><p>\(A(1\,;2)\), \(B(3\,;5)\), \(C(4\,;0)\). Le triangle \(ABC\) est-il rectangle en \(A\) ?</p>
<details><summary>Voir la correction</summary><p>\(\overrightarrow{AB}(2\,;3)\) et \(\overrightarrow{AC}(3\,;-2)\). \(\overrightarrow{AB}\cdot\overrightarrow{AC} = 6 - 6 = 0\).</p><p>Le produit scalaire est nul : le triangle est rectangle en \(A\).</p></details></div>`},

'1ère|Mathématiques|7':{dur:18,html:R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Utiliser les formules d'addition et de duplication</li><li>Transformer \(a\cos x + b\sin x\)</li><li>Résoudre des équations trigonométriques</li></ul></div>
<h4>1. Formules d'addition</h4>
<div class="box">\[\cos(a + b) = \cos a\cos b - \sin a\sin b\]\[\cos(a - b) = \cos a\cos b + \sin a\sin b\]\[\sin(a + b) = \sin a\cos b + \cos a\sin b\]\[\sin(a - b) = \sin a\cos b - \cos a\sin b\]</div>
<div class="ex">\[\begin{aligned}\cos\frac{\pi}{12} &= \cos\left(\frac{\pi}{3} - \frac{\pi}{4}\right)\\ &= \frac{1}{2}\cdot\frac{\sqrt2}{2} + \frac{\sqrt3}{2}\cdot\frac{\sqrt2}{2} = \frac{\sqrt2 + \sqrt6}{4}\end{aligned}\]</div>
<h4>2. Formules de duplication</h4>
<div class="box">\[\sin 2a = 2\sin a\cos a\]\[\begin{aligned}\cos 2a &= \cos^2 a - \sin^2 a\\ &= 2\cos^2 a - 1 = 1 - 2\sin^2 a\end{aligned}\]Linéarisation : \(\cos^2 a = \dfrac{1 + \cos 2a}{2}\) et \(\sin^2 a = \dfrac{1 - \cos 2a}{2}\).</div>
<h4>3. Équations fondamentales</h4>
<div class="box">\[\cos x = \cos a \iff \begin{cases} x = a + 2k\pi \\ \text{ou } x = -a + 2k\pi \end{cases}\]\[\sin x = \sin a \iff \begin{cases} x = a + 2k\pi \\ \text{ou } x = \pi - a + 2k\pi \end{cases}\]avec \(k \in \mathbb{Z}\).</div>
<div class="ex">\(\cos x = \dfrac{1}{2} = \cos\dfrac{\pi}{3}\) : \(x = \dfrac{\pi}{3} + 2k\pi\) ou \(x = -\dfrac{\pi}{3} + 2k\pi\). Dans \([0\,;2\pi[\) : \(S = \left\{\dfrac{\pi}{3}\,;\dfrac{5\pi}{3}\right\}\).</div>
<h4>4. Transformer \(a\cos x + b\sin x\)</h4>
<div class="meth"><ol><li>Calculer \(r = \sqrt{a^2 + b^2}\).</li><li>Trouver \(\varphi\) tel que \(\cos\varphi = \dfrac{a}{r}\) et \(\sin\varphi = \dfrac{b}{r}\).</li><li>Écrire \(a\cos x + b\sin x = r\cos(x - \varphi)\).</li></ol></div>
<div class="ex">\(\cos x + \sqrt3\sin x\) : \(r = 2\), \(\cos\varphi = \frac{1}{2}\), \(\sin\varphi = \frac{\sqrt3}{2}\), donc \(\varphi = \frac{\pi}{3}\) :
\[\cos x + \sqrt3\sin x = 2\cos\left(x - \frac{\pi}{3}\right)\]</div>
<div class="warn">Toujours préciser l'intervalle de résolution demandé et donner toutes les solutions qui s'y trouvent.</div>
<div class="exo"><p>Résoudre dans \([0\,;2\pi[\) l'équation \(\sin 2x = \sin x\).</p>
<details><summary>Voir la correction</summary><p>\(2\sin x\cos x - \sin x = 0 \iff \sin x\,(2\cos x - 1) = 0\).</p><p>\(\sin x = 0\) donne \(x = 0\) ou \(x = \pi\). \(\cos x = \frac{1}{2}\) donne \(x = \frac{\pi}{3}\) ou \(x = \frac{5\pi}{3}\).</p><p>\(S = \left\{0\,;\dfrac{\pi}{3}\,;\pi\,;\dfrac{5\pi}{3}\right\}\).</p></details></div>`}
}});
})();
