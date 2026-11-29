/* Sunu Jàng — 2nde S · Mathématiques : leçons complètes (cours, méthodes, exemples, exercices corrigés). */
(function(){const R=String.raw;
(window.SJ_CONTENT=window.SJ_CONTENT||[]).push({lessons:{

'2nde|Mathématiques|0':{dur:16,html:R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Utiliser les intervalles et leurs notations</li><li>Calculer avec la valeur absolue</li><li>Résoudre équations et inéquations avec valeur absolue</li></ul></div>
<h4>1. Les ensembles de nombres</h4>
<div class="box">\[\mathbb{N} \subset \mathbb{Z} \subset \mathbb{D} \subset \mathbb{Q} \subset \mathbb{R}\]Entiers naturels, entiers relatifs, décimaux, rationnels, réels.</div>
<p>Exemples : \(\frac{1}{3} \in \mathbb{Q}\) mais \(\frac{1}{3} \notin \mathbb{D}\) ; \(\sqrt{2}\) et \(\pi\) sont des réels non rationnels (irrationnels).</p>
<h4>2. Les intervalles</h4>
<table><tr><th>Inégalité</th><th>Intervalle</th></tr>
<tr><td>\(a \leq x \leq b\)</td><td>\([a\,;b]\)</td></tr>
<tr><td>\(a < x < b\)</td><td>\(]a\,;b[\)</td></tr>
<tr><td>\(x \geq a\)</td><td>\([a\,;+\infty[\)</td></tr>
<tr><td>\(x < b\)</td><td>\(]-\infty\,;b[\)</td></tr></table>
<p>Le crochet est tourné vers l'intérieur si la borne est comprise, vers l'extérieur sinon. Du côté de l'infini, il est toujours ouvert.</p>
<div class="ex">\([-2\,;5] \cap [1\,;8] = [1\,;5]\) et \([-2\,;5] \cup [1\,;8] = [-2\,;8]\).</div>
<h4>3. La valeur absolue</h4>
<div class="def">\[|x| = \begin{cases} x & \text{si } x \geq 0 \\ -x & \text{si } x < 0 \end{cases}\]\(|x|\) est la distance de \(x\) à 0 ; \(|x - a|\) est la distance entre \(x\) et \(a\).</div>
<div class="box">\[|x| \geq 0 \qquad |-x| = |x| \qquad |xy| = |x|\,|y| \qquad \sqrt{x^2} = |x|\]Inégalité triangulaire : \(|x + y| \leq |x| + |y|\).</div>
<h4>4. Équations et inéquations</h4>
<div class="box">Pour \(r > 0\) :<ul><li>\(|x - a| = r \iff x = a - r\) ou \(x = a + r\)</li><li>\(|x - a| \leq r \iff a - r \leq x \leq a + r\)</li><li>\(|x - a| \geq r \iff x \leq a - r\) ou \(x \geq a + r\)</li></ul></div>
<div class="ex">\(|x - 3| \leq 2 \iff 1 \leq x \leq 5\), donc \(S = [1\,;5]\). Interprétation : les nombres situés à une distance au plus 2 de 3.</div>
<div class="ex">\(|2x + 1| = 5 \iff 2x + 1 = 5\) ou \(2x + 1 = -5 \iff x = 2\) ou \(x = -3\).</div>
<h4>5. Encadrement et approximation</h4>
<p>\(a\) est une valeur approchée de \(x\) à \(r\) près si \(|x - a| \leq r\). Exemple : \(1{,}41 \leq \sqrt 2 \leq 1{,}42\).</p>
<div class="warn">\(|a + b| \neq |a| + |b|\) en général : \(|3 + (-5)| = 2\) alors que \(|3| + |-5| = 8\).</div>
<div class="exo"><p>Résoudre \(|x + 1| > 3\).</p>
<details><summary>Voir la correction</summary><p>\(|x - (-1)| > 3 \iff x < -1 - 3\) ou \(x > -1 + 3\), soit \(x < -4\) ou \(x > 2\).</p><p>\(S = \,]-\infty\,;-4[\, \cup \,]2\,;+\infty[\).</p></details></div>`},

'2nde|Mathématiques|1':{dur:18,html:R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Reconnaître et manipuler un polynôme</li><li>Factoriser un polynôme connaissant une racine</li><li>Étudier une fraction rationnelle et son signe</li></ul></div>
<h4>1. Polynômes</h4>
<div class="def">Un <b>polynôme</b> est une expression de la forme \(P(x) = a_n x^n + \dots + a_1 x + a_0\). Si \(a_n \neq 0\), \(n\) est son <b>degré</b>. Un réel \(\alpha\) est une <b>racine</b> de \(P\) si \(P(\alpha) = 0\).</div>
<p>Deux polynômes sont égaux si et seulement s'ils ont les mêmes coefficients (identification).</p>
<h4>2. Factorisation par \((x - \alpha)\)</h4>
<div class="box">Si \(\alpha\) est une racine de \(P\), alors on peut écrire \[P(x) = (x - \alpha)\,Q(x)\]où \(Q\) est un polynôme de degré inférieur d'une unité.</div>
<div class="meth"><ol><li>Trouver une racine évidente (essayer 1, −1, 2, −2…).</li><li>Écrire \(P(x) = (x - \alpha)(ax^2 + bx + c)\).</li><li>Développer et identifier les coefficients (ou faire une division euclidienne).</li><li>Factoriser \(Q\) si possible.</li></ol></div>
<div class="ex">\(P(x) = x^3 - 2x^2 - x + 2\). \(P(1) = 1 - 2 - 1 + 2 = 0\), donc 1 est racine.
\[x^3 - 2x^2 - x + 2 = (x - 1)(x^2 + bx + c)\]En développant : \(x^3 + (b - 1)x^2 + (c - b)x - c\). Par identification, \(b - 1 = -2\) et \(-c = 2\), donc \(b = -1\), \(c = -2\).
\[\begin{aligned}P(x) &= (x - 1)(x^2 - x - 2)\\ &= (x - 1)(x + 1)(x - 2)\end{aligned}\]</div>
<h4>3. Fractions rationnelles</h4>
<div class="def">Une <b>fraction rationnelle</b> est un quotient \(F(x) = \dfrac{P(x)}{Q(x)}\) de deux polynômes. Elle est définie quand \(Q(x) \neq 0\).</div>
<div class="meth"><b>Étudier le signe de \(F(x)\)</b> :<ol><li>Factoriser le numérateur et le dénominateur.</li><li>Chercher les valeurs qui annulent chaque facteur (les « valeurs interdites » viennent du dénominateur).</li><li>Faire un <b>tableau de signes</b> avec une ligne par facteur.</li><li>Appliquer la règle des signes ; mettre une double barre pour les valeurs interdites.</li></ol></div>
<div class="ex">\(F(x) = \dfrac{x - 2}{x + 1}\) :
<table><tr><th>\(x\)</th><td>\(-\infty\)</td><td>\(-1\)</td><td>\(2\)</td><td>\(+\infty\)</td></tr><tr><th>\(x - 2\)</th><td>−</td><td>−</td><td>0</td><td>+</td></tr><tr><th>\(x + 1\)</th><td>−</td><td>0</td><td>+</td><td>+</td></tr><tr><th>\(F(x)\)</th><td>+</td><td>‖</td><td>0</td><td>+</td></tr></table>
<p>Entre \(-1\) et \(2\), \(F(x) < 0\). Donc \(F(x) \leq 0 \iff x \in \,]-1\,;2]\).</p></div>
<div class="warn">Ne jamais « multiplier en croix » une inéquation avec un dénominateur dont on ne connaît pas le signe : on passe par un tableau de signes.</div>
<div class="exo"><p>Factoriser \(P(x) = x^3 - 7x + 6\) sachant que 1 est racine.</p>
<details><summary>Voir la correction</summary><p>\(P(x) = (x - 1)(x^2 + x - 6)\) (par identification ou division).</p><p>Or \(x^2 + x - 6 = (x - 2)(x + 3)\). Donc \(P(x) = (x - 1)(x - 2)(x + 3)\).</p></details></div>`},

'2nde|Mathématiques|2':{dur:20,html:R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Résoudre une équation du second degré avec le discriminant</li><li>Factoriser un trinôme</li><li>Étudier le signe d'un trinôme et résoudre une inéquation</li></ul></div>
<h4>1. Le trinôme</h4>
<div class="def">Un <b>trinôme du second degré</b> est \(P(x) = ax^2 + bx + c\) avec \(a \neq 0\). Son <b>discriminant</b> est \[\Delta = b^2 - 4ac\]</div>
<h4>2. Résolution de \(ax^2 + bx + c = 0\)</h4>
<div class="box"><ul><li>\(\Delta > 0\) : deux solutions \[x_1 = \frac{-b - \sqrt\Delta}{2a} \qquad x_2 = \frac{-b + \sqrt\Delta}{2a}\]</li><li>\(\Delta = 0\) : une solution double \(x_0 = -\dfrac{b}{2a}\).</li><li>\(\Delta < 0\) : pas de solution réelle.</li></ul></div>
<div class="ex">\(2x^2 - 3x - 2 = 0\) : \(\Delta = 9 + 16 = 25\), \(\sqrt\Delta = 5\).
\[x_1 = \frac{3 - 5}{4} = -\frac{1}{2} \qquad x_2 = \frac{3 + 5}{4} = 2\]</div>
<h4>3. Factorisation</h4>
<div class="box">Si \(\Delta > 0\) : \(ax^2 + bx + c = a(x - x_1)(x - x_2)\).<br>Si \(\Delta = 0\) : \(ax^2 + bx + c = a(x - x_0)^2\).<br>Si \(\Delta < 0\) : pas de factorisation.</div>
<p>Somme et produit des racines : \(x_1 + x_2 = -\dfrac{b}{a}\) et \(x_1 x_2 = \dfrac{c}{a}\).</p>
<h4>4. Signe du trinôme</h4>
<div class="box">Le trinôme a le <b>signe de \(a\)</b> partout, sauf <b>entre les racines</b> (quand elles existent) où il a le signe contraire.</div>
<div class="ex">\(2x^2 - 3x - 2\) : \(a = 2 > 0\), racines \(-\frac{1}{2}\) et \(2\). Il est négatif entre les racines et positif à l'extérieur.
<p>Donc \(2x^2 - 3x - 2 < 0 \iff x \in \left]-\dfrac{1}{2}\,;2\right[\).</p></div>
<h4>5. Forme canonique</h4>
<div class="box">\[ax^2 + bx + c = a\left[\left(x + \frac{b}{2a}\right)^2 - \frac{\Delta}{4a^2}\right]\]</div>
<p>Elle permet de retrouver les formules et de trouver le sommet de la parabole : \(S\left(-\dfrac{b}{2a}\,;-\dfrac{\Delta}{4a}\right)\).</p>
<div class="meth"><b>Équation se ramenant au second degré</b> : pour \(x^4 - 5x^2 + 4 = 0\), poser \(X = x^2\) (avec \(X \geq 0\)), résoudre \(X^2 - 5X + 4 = 0\), puis revenir à \(x\).</div>
<div class="warn">Bien identifier \(a\), \(b\), \(c\) avec leur <b>signe</b> : dans \(-x^2 + 4x - 3\), \(a = -1\), \(b = 4\), \(c = -3\).</div>
<div class="exo"><p>Résoudre \(-x^2 + 4x - 3 \geq 0\).</p>
<details><summary>Voir la correction</summary><p>\(\Delta = 16 - 12 = 4\). Racines : \(x_1 = \dfrac{-4 - 2}{-2} = 3\) et \(x_2 = \dfrac{-4 + 2}{-2} = 1\).</p><p>\(a = -1 < 0\) : le trinôme est positif <b>entre</b> les racines. \(S = [1\,;3]\).</p></details></div>`},

'2nde|Mathématiques|3':{dur:18,html:R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Déterminer l'ensemble de définition d'une fonction</li><li>Étudier parité et sens de variation</li><li>Connaître les fonctions de référence</li></ul></div>
<h4>1. Vocabulaire</h4>
<div class="def">Une <b>fonction</b> \(f\) associe à chaque réel \(x\) de son <b>ensemble de définition</b> \(D_f\) un unique réel \(f(x)\), l'<b>image</b> de \(x\). Si \(f(a) = b\), \(a\) est <b>un antécédent</b> de \(b\).</div>
<div class="meth"><b>Trouver \(D_f\)</b> : un dénominateur ne doit pas s'annuler ; ce qui est sous une racine carrée doit être positif ou nul.</div>
<div class="ex">\(f(x) = \dfrac{1}{x - 2}\) : \(D_f = \mathbb{R} \setminus \{2\}\). \(g(x) = \sqrt{3 - x}\) : \(3 - x \geq 0\), donc \(D_g = \,]-\infty\,;3]\).</div>
<h4>2. Parité</h4>
<div class="box">Si \(D_f\) est symétrique par rapport à 0 :<ul><li>\(f\) est <b>paire</b> si \(f(-x) = f(x)\) : courbe symétrique par rapport à l'axe des ordonnées.</li><li>\(f\) est <b>impaire</b> si \(f(-x) = -f(x)\) : courbe symétrique par rapport à l'origine.</li></ul></div>
<div class="ex">\(f(x) = x^2 + 1\) est paire ; \(g(x) = x^3 - x\) est impaire ; \(h(x) = x^2 + x\) n'est ni paire ni impaire.</div>
<h4>3. Sens de variation</h4>
<div class="def">\(f\) est <b>croissante</b> sur \(I\) si, pour \(a < b\) dans \(I\), \(f(a) \leq f(b)\). Elle est <b>décroissante</b> si \(f(a) \geq f(b)\). On résume les variations dans un <b>tableau de variations</b>.</div>
<div class="meth"><b>Méthode du taux de variation</b> : calculer \(\dfrac{f(b) - f(a)}{b - a}\). S'il est positif pour tous \(a \neq b\) de \(I\), \(f\) est croissante sur \(I\) ; s'il est négatif, elle est décroissante.</div>
<h4>4. Fonctions de référence</h4>
<table><tr><th>Fonction</th><th>Courbe</th><th>Variations</th></tr>
<tr><td>\(x \mapsto ax + b\)</td><td>Droite</td><td>Croissante si \(a > 0\)</td></tr>
<tr><td>\(x \mapsto x^2\)</td><td>Parabole</td><td>Décroissante sur \(]-\infty\,;0]\), croissante sur \([0\,;+\infty[\)</td></tr>
<tr><td>\(x \mapsto \frac{1}{x}\)</td><td>Hyperbole</td><td>Décroissante sur \(]-\infty\,;0[\) et sur \(]0\,;+\infty[\)</td></tr>
<tr><td>\(x \mapsto \sqrt{x}\)</td><td>Demi-parabole</td><td>Croissante sur \([0\,;+\infty[\)</td></tr>
<tr><td>\(x \mapsto x^3\)</td><td>Cubique</td><td>Croissante sur \(\mathbb{R}\)</td></tr></table>
<h4>5. Lecture graphique</h4>
<ul><li>Résoudre \(f(x) = k\) : abscisses des points d'intersection de la courbe avec la droite \(y = k\).</li><li>Résoudre \(f(x) > g(x)\) : abscisses des points où la courbe de \(f\) est au-dessus de celle de \(g\).</li></ul>
<div class="exo"><p>Montrer que \(f(x) = \dfrac{x}{x^2 + 1}\) est impaire.</p>
<details><summary>Voir la correction</summary><p>\(D_f = \mathbb{R}\), symétrique par rapport à 0.</p><p>\(f(-x) = \dfrac{-x}{(-x)^2 + 1} = -\dfrac{x}{x^2 + 1} = -f(x)\). Donc \(f\) est impaire.</p></details></div>`},

'2nde|Mathématiques|4':{dur:18,html:R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Calculer avec les vecteurs (somme, produit par un réel, Chasles)</li><li>Construire et utiliser le barycentre de deux ou trois points</li><li>Démontrer un alignement ou un parallélisme</li></ul></div>
<h4>1. Calcul vectoriel</h4>
<div class="box">Relation de Chasles : \(\overrightarrow{AB} + \overrightarrow{BC} = \overrightarrow{AC}\).<br>\(I\) milieu de \([AB]\) : \(\overrightarrow{IA} + \overrightarrow{IB} = \vec 0\) et, pour tout point \(M\), \(\overrightarrow{MA} + \overrightarrow{MB} = 2\,\overrightarrow{MI}\).</div>
<p>Deux vecteurs \(\vec u\) et \(\vec v\) sont <b>colinéaires</b> s'il existe un réel \(k\) tel que \(\vec v = k\,\vec u\).</p>
<div class="box"><ul><li>\(\overrightarrow{AB}\) et \(\overrightarrow{CD}\) colinéaires \(\Rightarrow\) \((AB) \parallel (CD)\).</li><li>\(\overrightarrow{AB}\) et \(\overrightarrow{AC}\) colinéaires \(\Rightarrow\) \(A\), \(B\), \(C\) alignés.</li></ul></div>
<h4>2. Barycentre de deux points</h4>
<div class="def">Si \(\alpha + \beta \neq 0\), il existe un unique point \(G\) tel que \[\alpha\,\overrightarrow{GA} + \beta\,\overrightarrow{GB} = \vec 0\]\(G\) est le <b>barycentre</b> des points pondérés \((A, \alpha)\) et \((B, \beta)\).</div>
<div class="box">Pour le construire : \[\overrightarrow{AG} = \frac{\beta}{\alpha + \beta}\,\overrightarrow{AB}\]\(G\) est sur la droite \((AB)\). Si \(\alpha = \beta\), \(G\) est le milieu de \([AB]\).</div>
<div class="ex">\(G\) barycentre de \((A, 2)\) et \((B, 1)\) : \(\overrightarrow{AG} = \dfrac{1}{3}\overrightarrow{AB}\). \(G\) est au tiers de \([AB]\) en partant de \(A\).</div>
<h4>3. Propriété fondamentale</h4>
<div class="box">Pour tout point \(M\) : \[\alpha\,\overrightarrow{MA} + \beta\,\overrightarrow{MB} = (\alpha + \beta)\,\overrightarrow{MG}\]</div>
<p>Elle permet de « réduire » une somme vectorielle à un seul vecteur.</p>
<h4>4. Barycentre de trois points</h4>
<p>Si \(\alpha + \beta + \gamma \neq 0\), \(G\) vérifie \(\alpha\overrightarrow{GA} + \beta\overrightarrow{GB} + \gamma\overrightarrow{GC} = \vec 0\).</p>
<div class="meth"><b>Barycentre partiel (associativité)</b> : on remplace deux points par leur barycentre affecté de la somme de leurs coefficients. Exemple : si \(H\) est le barycentre de \((A, \alpha)\) et \((B, \beta)\), alors \(G\) est le barycentre de \((H, \alpha + \beta)\) et \((C, \gamma)\).</div>
<div class="ex">Le centre de gravité d'un triangle est l'isobarycentre de ses sommets (coefficients égaux). Il est situé aux \(\frac{2}{3}\) de chaque médiane en partant du sommet.</div>
<h4>5. Coordonnées du barycentre</h4>
<div class="box">\[x_G = \frac{\alpha x_A + \beta x_B}{\alpha + \beta} \qquad y_G = \frac{\alpha y_A + \beta y_B}{\alpha + \beta}\]</div>
<div class="exo"><p>\(A(1\,;2)\) et \(B(4\,;-1)\). Calculer les coordonnées du barycentre \(G\) de \((A, 2)\) et \((B, 1)\).</p>
<details><summary>Voir la correction</summary><p>\(x_G = \dfrac{2 \times 1 + 1 \times 4}{3} = 2\) et \(y_G = \dfrac{2 \times 2 + 1 \times (-1)}{3} = 1\). Donc \(G(2\,;1)\).</p></details></div>`},

'2nde|Mathématiques|5':{dur:16,html:R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Travailler dans un repère : milieu, distance, colinéarité</li><li>Déterminer les équations d'une droite</li><li>Étudier la position relative de deux droites</li></ul></div>
<h4>1. Repère et coordonnées</h4>
<div class="box">Dans un repère \((O\,;\vec i, \vec j)\) : \(\overrightarrow{AB}\begin{pmatrix} x_B - x_A \\ y_B - y_A \end{pmatrix}\), milieu \(I\left(\frac{x_A + x_B}{2}\,;\frac{y_A + y_B}{2}\right)\).<br>Dans un repère orthonormé : \(AB = \sqrt{(x_B - x_A)^2 + (y_B - y_A)^2}\).</div>
<div class="box">Condition de colinéarité de \(\vec u(x\,;y)\) et \(\vec v(x'\,;y')\) : \[\det(\vec u, \vec v) = x\,y' - x'\,y = 0\]</div>
<h4>2. Équation cartésienne d'une droite</h4>
<div class="def">Toute droite a une équation de la forme \(ax + by + c = 0\) (avec \(a\) et \(b\) non tous deux nuls). Le vecteur \(\vec u(-b\,;a)\) est un <b>vecteur directeur</b>.</div>
<div class="meth"><b>Droite passant par \(A\) et de vecteur directeur \(\vec u\)</b> : \(M(x\,;y)\) est sur la droite si et seulement si \(\overrightarrow{AM}\) et \(\vec u\) sont colinéaires, soit \(\det(\overrightarrow{AM}, \vec u) = 0\).</div>
<div class="ex">Droite passant par \(A(1\,;2)\) de vecteur directeur \(\vec u(3\,;1)\) :
\[\begin{aligned}\det(\overrightarrow{AM}, \vec u) &= (x - 1) \times 1 - 3(y - 2) = 0\\ &\iff x - 3y + 5 = 0\end{aligned}\]</div>
<h4>3. Équation réduite</h4>
<div class="box">Si la droite n'est pas parallèle à l'axe des ordonnées : \(y = mx + p\). \(m\) est le <b>coefficient directeur</b> : \(m = \dfrac{y_B - y_A}{x_B - x_A}\). Sinon, l'équation est \(x = k\).</div>
<h4>4. Position relative</h4>
<div class="box"><ul><li>\(y = mx + p\) et \(y = m'x + p'\) sont <b>parallèles</b> si et seulement si \(m = m'\).</li><li>En repère orthonormé, elles sont <b>perpendiculaires</b> si et seulement si \(m\,m' = -1\).</li><li>Sinon elles sont sécantes : on trouve le point d'intersection en résolvant le système.</li></ul></div>
<h4>5. Représentation paramétrique</h4>
<p>La droite passant par \(A(x_A\,;y_A)\) de vecteur directeur \(\vec u(\alpha\,;\beta)\) est l'ensemble des points \[\begin{cases} x = x_A + \alpha\,t \\ y = y_A + \beta\,t \end{cases} \quad (t \in \mathbb{R})\]</p>
<div class="exo"><p>Les droites \(d : 2x - y + 1 = 0\) et \(d' : -4x + 2y + 3 = 0\) sont-elles parallèles ?</p>
<details><summary>Voir la correction</summary><p>Vecteurs directeurs : \(\vec u(1\,;2)\) pour \(d\) et \(\vec u'(-2\,;-4)\) pour \(d'\).</p><p>\(\det(\vec u, \vec u') = 1 \times (-4) - (-2) \times 2 = 0\) : les vecteurs sont colinéaires, les droites sont <b>parallèles</b> (et distinctes, car \(d'\) s'écrit \(2x - y - \frac{3}{2} = 0\)).</p></details></div>`},

'2nde|Mathématiques|6':{dur:18,html:R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Utiliser le radian et le cercle trigonométrique</li><li>Connaître les angles orientés et leurs mesures</li><li>Calculer sinus et cosinus des angles associés</li></ul></div>
<h4>1. Le radian</h4>
<div class="box">\[\pi\ \text{rad} = 180° \qquad 1\ \text{rad} \approx 57{,}3°\]Pour convertir : \(\alpha_{\text{rad}} = \alpha_{\text{deg}} \times \dfrac{\pi}{180}\).</div>
<table><tr><th>Degrés</th><td>30°</td><td>45°</td><td>60°</td><td>90°</td><td>180°</td><td>360°</td></tr><tr><th>Radians</th><td>\(\frac{\pi}{6}\)</td><td>\(\frac{\pi}{4}\)</td><td>\(\frac{\pi}{3}\)</td><td>\(\frac{\pi}{2}\)</td><td>\(\pi\)</td><td>\(2\pi\)</td></tr></table>
<h4>2. Le cercle trigonométrique</h4>
<div class="def">C'est le cercle de centre \(O\), de rayon 1, orienté dans le <b>sens direct</b> (inverse des aiguilles d'une montre). À chaque réel \(x\) correspond un point \(M\) du cercle : \(\cos x\) est son abscisse et \(\sin x\) son ordonnée.</div>
<div class="box">\[\cos^2 x + \sin^2 x = 1 \qquad -1 \leq \cos x \leq 1 \qquad -1 \leq \sin x \leq 1\]</div>
<h4>3. Angles orientés</h4>
<p>Un angle orienté \((\vec u, \vec v)\) a une infinité de mesures, qui diffèrent de \(2k\pi\). La <b>mesure principale</b> est celle qui appartient à \(]-\pi\,;\pi]\).</p>
<div class="ex">Mesure principale de \(\dfrac{17\pi}{3}\) : \(\dfrac{17\pi}{3} = \dfrac{18\pi}{3} - \dfrac{\pi}{3} = 6\pi - \dfrac{\pi}{3}\). Comme \(6\pi\) correspond à 3 tours, la mesure principale est \(-\dfrac{\pi}{3}\).</div>
<p>Relation de Chasles : \((\vec u, \vec v) + (\vec v, \vec w) = (\vec u, \vec w)\) à \(2\pi\) près.</p>
<h4>4. Valeurs remarquables</h4>
<table><tr><th>\(x\)</th><td>\(0\)</td><td>\(\frac{\pi}{6}\)</td><td>\(\frac{\pi}{4}\)</td><td>\(\frac{\pi}{3}\)</td><td>\(\frac{\pi}{2}\)</td></tr>
<tr><th>\(\cos x\)</th><td>1</td><td>\(\frac{\sqrt 3}{2}\)</td><td>\(\frac{\sqrt 2}{2}\)</td><td>\(\frac{1}{2}\)</td><td>0</td></tr>
<tr><th>\(\sin x\)</th><td>0</td><td>\(\frac{1}{2}\)</td><td>\(\frac{\sqrt 2}{2}\)</td><td>\(\frac{\sqrt 3}{2}\)</td><td>1</td></tr></table>
<h4>5. Angles associés</h4>
<div class="box">\[\cos(-x) = \cos x \qquad \sin(-x) = -\sin x\]\[\cos(\pi - x) = -\cos x \qquad \sin(\pi - x) = \sin x\]\[\cos(\pi + x) = -\cos x \qquad \sin(\pi + x) = -\sin x\]\[\cos\left(\tfrac{\pi}{2} - x\right) = \sin x \qquad \sin\left(\tfrac{\pi}{2} - x\right) = \cos x\]</div>
<div class="meth">Pour retrouver ces formules, dessiner le cercle trigonométrique et placer les points symétriques : c'est plus sûr que d'apprendre par cœur.</div>
<div class="exo"><p>Calculer \(\cos\dfrac{5\pi}{6}\) et \(\sin\dfrac{5\pi}{6}\).</p>
<details><summary>Voir la correction</summary><p>\(\dfrac{5\pi}{6} = \pi - \dfrac{\pi}{6}\).</p><p>\(\cos\dfrac{5\pi}{6} = -\cos\dfrac{\pi}{6} = -\dfrac{\sqrt 3}{2}\) et \(\sin\dfrac{5\pi}{6} = \sin\dfrac{\pi}{6} = \dfrac{1}{2}\).</p></details></div>`},

'2nde|Mathématiques|7':{dur:16,html:R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Organiser une série statistique</li><li>Calculer moyenne, variance et écart-type</li><li>Déterminer médiane, quartiles et mode</li></ul></div>
<h4>1. Vocabulaire</h4>
<p>Une série statistique donne des <b>valeurs</b> \(x_i\) d'un caractère et leurs <b>effectifs</b> \(n_i\). L'effectif total est \(N = \sum n_i\). La <b>fréquence</b> de \(x_i\) est \(f_i = \dfrac{n_i}{N}\).</p>
<h4>2. Paramètres de position</h4>
<div class="box">Moyenne : \[\bar x = \frac{1}{N}\sum n_i\,x_i\]<b>Mode</b> : valeur (ou classe) de plus grand effectif.<br><b>Médiane</b> \(Me\) : valeur qui partage la série ordonnée en deux parties de même effectif.</div>
<h4>3. Paramètres de dispersion</h4>
<div class="box">Variance et écart-type : \[V = \frac{1}{N}\sum n_i\,x_i^2 - \bar x^{\,2} \qquad \sigma = \sqrt{V}\]Étendue : plus grande valeur moins plus petite valeur.</div>
<p>L'écart-type mesure la dispersion autour de la moyenne : plus il est grand, plus les valeurs sont dispersées.</p>
<div class="ex">Notes : 8 (2 fois), 10 (3 fois), 12 (4 fois), 15 (1 fois). \(N = 10\).
\[\bar x = \frac{16 + 30 + 48 + 15}{10} = 10{,}9\]\[\begin{aligned}V &= \frac{2 \times 64 + 3 \times 100 + 4 \times 144 + 225}{10} - 10{,}9^2\\ &= 122{,}9 - 118{,}81 = 4{,}09\end{aligned}\]Donc \(\sigma \approx 2{,}02\).</div>
<h4>4. Quartiles</h4>
<div class="box">\(Q_1\) : plus petite valeur telle qu'au moins 25 % des valeurs lui sont inférieures ou égales. \(Q_3\) : idem avec 75 %. L'<b>écart interquartile</b> est \(Q_3 - Q_1\).</div>
<p>On les représente par un <b>diagramme en boîte</b> (minimum, \(Q_1\), médiane, \(Q_3\), maximum).</p>
<h4>5. Séries regroupées en classes</h4>
<p>On remplace chaque classe par son <b>centre</b> pour calculer la moyenne et la variance. La médiane se lit sur le polygone des effectifs cumulés croissants.</p>
<div class="warn">À la calculatrice, entrer les valeurs et les effectifs dans deux listes : elle donne directement \(\bar x\) et \(\sigma\). Vérifier que l'effectif total \(N\) affiché est le bon.</div>
<div class="exo"><p>Série : 3 ; 5 ; 6 ; 8 ; 9 ; 11 ; 14. Donner la médiane et les quartiles.</p>
<details><summary>Voir la correction</summary><p>\(N = 7\) : la médiane est la 4ᵉ valeur, \(Me = 8\).</p><p>\(Q_1\) : \(\frac{7}{4} = 1{,}75\), on prend la 2ᵉ valeur : \(Q_1 = 5\). \(Q_3\) : \(\frac{3 \times 7}{4} = 5{,}25\), on prend la 6ᵉ valeur : \(Q_3 = 11\).</p></details></div>`}
}});
})();
