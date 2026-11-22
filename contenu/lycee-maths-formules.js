/* Sunu Jàng — 2nde et 1ère · Mathématiques (séries S) : leçons enrichies, formules mises en forme (KaTeX).
   Remplace la version texte des leçons de lycee-base.js. */
(function(){const R=String.raw;
(window.SJ_CONTENT=window.SJ_CONTENT||[]).push({lessons:{
'2nde|Mathématiques|0':{dur:7,html:R`<h4>Les intervalles</h4>
<table class="table"><tr><th>Notation</th><th>Signification</th></tr><tr><td>\([a\,;b]\)</td><td>\(a \le x \le b\)</td></tr><tr><td>\(]a\,;b[\)</td><td>\(a < x < b\)</td></tr><tr><td>\([a\,;+\infty[\)</td><td>\(x \ge a\)</td></tr><tr><td>\(]-\infty\,;b[\)</td><td>\(x < b\)</td></tr></table>
<p>L'<b>intersection</b> \(I \cap J\) contient les nombres communs ; la <b>réunion</b> \(I \cup J\) ceux qui sont dans l'un ou l'autre.</p>
<h4>La valeur absolue</h4>
<div class="box">\[|x| = \begin{cases} x & \text{si } x \ge 0 \\ -x & \text{si } x < 0 \end{cases}\]\(|x - a|\) est la <b>distance</b> entre \(x\) et \(a\) sur la droite graduée.</div>
<div class="ex">\[|x - 3| \le 2 \iff -2 \le x - 3 \le 2 \iff 1 \le x \le 5 \iff x \in [1\,;5]\]</div>
<h4>Encadrement et approximation</h4>
<p>\(1{,}414 < \sqrt{2} < 1{,}415\) : c'est un encadrement d'amplitude \(10^{-3}\). On en déduit les approximations \(\sqrt{2} \approx 1{,}414\) par défaut et \(1{,}415\) par excès.</p>`},
'2nde|Mathématiques|1':{dur:7,html:R`<p>Un <b>polynôme</b> est une expression de la forme \(a_nx^n + \dots + a_1x + a_0\). Son <b>degré</b> est la plus grande puissance de \(x\). Par exemple \(P(x) = 2x^3 - x + 4\) est de degré 3.</p>
<div class="box">Si \(P(a) = 0\) (on dit que \(a\) est une <b>racine</b>), alors \(P(x)\) se factorise par \((x - a)\) :\[P(x) = (x - a)\,Q(x)\]</div>
<p>On trouve \(Q\) par division euclidienne ou par identification des coefficients.</p>
<div class="ex">\(P(x) = x^3 - 1\). Comme \(P(1) = 0\) :\[x^3 - 1 = (x - 1)(x^2 + x + 1)\]</div>
<h4>Fraction rationnelle</h4>
<p>C'est un quotient de deux polynômes, \(F(x) = \dfrac{P(x)}{Q(x)}\). Elle est définie quand \(Q(x) \ne 0\). On la simplifie en factorisant le numérateur et le dénominateur.</p>`},
'2nde|Mathématiques|2':{dur:8,html:R`<p>On résout \(ax^2 + bx + c = 0\) avec \(a \ne 0\) grâce au <b>discriminant</b>.</p>
<div class="box">\[\Delta = b^2 - 4ac\]
<ul><li>\(\Delta > 0\) : deux solutions \(x_1 = \dfrac{-b - \sqrt{\Delta}}{2a}\) et \(x_2 = \dfrac{-b + \sqrt{\Delta}}{2a}\).</li><li>\(\Delta = 0\) : une solution double \(x_0 = -\dfrac{b}{2a}\).</li><li>\(\Delta < 0\) : pas de solution réelle.</li></ul></div>
<div class="ex">\(x^2 - 5x + 6 = 0\) : \(\Delta = 25 - 24 = 1\), donc \[x_1 = \frac{5 - 1}{2} = 2 \qquad x_2 = \frac{5 + 1}{2} = 3\]</div>
<h4>Signe du trinôme</h4>
<p>\(ax^2 + bx + c\) est du <b>signe de \(a\)</b> à l'extérieur des racines, et du <b>signe contraire</b> entre les racines.</p>
<div class="ex">\(x^2 - 5x + 6 < 0 \iff x \in \,]2\,;3[\) (car \(a = 1 > 0\)).</div>`},
'2nde|Mathématiques|3':{dur:7,html:R`<h4>Vocabulaire</h4>
<p>Pour une fonction \(f\) : l'<b>ensemble de définition</b> \(D_f\), l'<b>image</b> \(f(a)\) de \(a\), les <b>antécédents</b> de \(b\) (solutions de \(f(x) = b\)).</p>
<h4>Sens de variation</h4>
<p>\(f\) est croissante sur \(I\) si \(a < b \Rightarrow f(a) \le f(b)\) ; décroissante si \(a < b \Rightarrow f(a) \ge f(b)\). On résume dans un <b>tableau de variation</b>.</p>
<h4>Parité</h4>
<div class="box">\(f\) est <b>paire</b> si \(f(-x) = f(x)\) : la courbe est symétrique par rapport à l'axe des ordonnées.<br>\(f\) est <b>impaire</b> si \(f(-x) = -f(x)\) : la courbe est symétrique par rapport à l'origine.</div>
<h4>Fonctions de référence</h4>
<table class="table"><tr><th>Fonction</th><th>Variations</th></tr><tr><td>\(x \mapsto x^2\)</td><td>décroissante sur \(]-\infty\,;0]\), croissante sur \([0\,;+\infty[\)</td></tr><tr><td>\(x \mapsto \dfrac{1}{x}\)</td><td>décroissante sur \(]-\infty\,;0[\) et sur \(]0\,;+\infty[\)</td></tr><tr><td>\(x \mapsto \sqrt{x}\)</td><td>croissante sur \([0\,;+\infty[\)</td></tr><tr><td>\(x \mapsto ax + b\)</td><td>croissante si \(a > 0\), décroissante si \(a < 0\)</td></tr></table>`},
'2nde|Mathématiques|4':{dur:8,html:R`<h4>Vecteurs</h4>
<ul><li>Relation de Chasles : \(\overrightarrow{AB} + \overrightarrow{BC} = \overrightarrow{AC}\).</li><li>\(\vec{u}\) et \(\vec{v}\) sont <b>colinéaires</b> s'il existe un réel \(k\) tel que \(\vec{v} = k\vec{u}\).</li></ul>
<h4>Barycentre de deux points</h4>
<div class="box">Si \(a + b \ne 0\), le barycentre \(G\) des points pondérés \((A, a)\) et \((B, b)\) est l'unique point tel que :\[a\,\overrightarrow{GA} + b\,\overrightarrow{GB} = \vec{0}\]Pour tout point \(M\) :\[a\,\overrightarrow{MA} + b\,\overrightarrow{MB} = (a + b)\,\overrightarrow{MG}\]</div>
<div class="ex">Barycentre de \((A, 1)\) et \((B, 3)\) : avec \(M = A\), \(3\,\overrightarrow{AB} = 4\,\overrightarrow{AG}\), donc \(\overrightarrow{AG} = \dfrac{3}{4}\overrightarrow{AB}\).</div>
<p>L'<b>isobarycentre</b> (poids égaux) de \(A\) et \(B\) est le milieu de \([AB]\) ; celui de \(A\), \(B\), \(C\) est le centre de gravité du triangle.</p>`},
'2nde|Mathématiques|5':{dur:8,html:R`<p>Dans un repère orthonormé :</p>
<div class="box">\[\overrightarrow{AB}\begin{pmatrix} x_B - x_A \\ y_B - y_A \end{pmatrix} \qquad AB = \sqrt{(x_B-x_A)^2 + (y_B-y_A)^2}\]\(\vec{u}\begin{pmatrix} x \\ y \end{pmatrix}\) et \(\vec{v}\begin{pmatrix} x' \\ y' \end{pmatrix}\) sont colinéaires \(\iff xy' - x'y = 0\).</div>
<h4>Équations de droites</h4>
<ul><li><b>Équation cartésienne</b> : \(ax + by + c = 0\), de vecteur directeur \(\vec{u}\begin{pmatrix} -b \\ a \end{pmatrix}\).</li><li><b>Équation réduite</b> : \(y = mx + p\) ; \(m\) est le coefficient directeur.</li><li>Deux droites sont parallèles si elles ont le même coefficient directeur.</li></ul>
<div class="ex">La droite passant par \(A(1\,;2)\) de vecteur directeur \(\vec{u}\begin{pmatrix} 2 \\ 1 \end{pmatrix}\) : \(M(x\,;y)\) vérifie \(1 \times (x - 1) - 2 \times (y - 2) = 0\), soit \(x - 2y + 3 = 0\).</div>
<p>L'intersection de deux droites s'obtient en résolvant le système de leurs équations.</p>`},
'2nde|Mathématiques|6':{dur:8,html:R`<h4>Le radian</h4>
<div class="box">\[\pi\ \text{rad} = 180^\circ \qquad 1\ \text{rad} \approx 57{,}3^\circ\]</div>
<h4>Le cercle trigonométrique</h4>
<p>À tout réel \(x\) correspond un point \(M(\cos x\,;\sin x)\) du cercle de centre \(O\) et de rayon 1.</p>
<div class="box">\[\cos^2 x + \sin^2 x = 1 \qquad -1 \le \cos x \le 1 \qquad -1 \le \sin x \le 1\]</div>
<h4>Angles associés</h4>
\[\cos(-x) = \cos x \qquad \sin(-x) = -\sin x\]
\[\cos(\pi - x) = -\cos x \qquad \sin(\pi - x) = \sin x\]
\[\cos\left(\tfrac{\pi}{2} - x\right) = \sin x \qquad \sin\left(\tfrac{\pi}{2} - x\right) = \cos x\]
<h4>Valeurs remarquables</h4>
<table class="table"><tr><th>\(x\)</th><th>\(0\)</th><th>\(\frac{\pi}{6}\)</th><th>\(\frac{\pi}{4}\)</th><th>\(\frac{\pi}{3}\)</th><th>\(\frac{\pi}{2}\)</th></tr><tr><td>\(\cos x\)</td><td>\(1\)</td><td>\(\frac{\sqrt{3}}{2}\)</td><td>\(\frac{\sqrt{2}}{2}\)</td><td>\(\frac{1}{2}\)</td><td>\(0\)</td></tr><tr><td>\(\sin x\)</td><td>\(0\)</td><td>\(\frac{1}{2}\)</td><td>\(\frac{\sqrt{2}}{2}\)</td><td>\(\frac{\sqrt{3}}{2}\)</td><td>\(1\)</td></tr></table>
<p>La mesure principale d'un angle orienté est dans \(]-\pi\,;\pi]\).</p>`},
'2nde|Mathématiques|7':{dur:7,html:R`<h4>Paramètres de position</h4>
<p>Moyenne \(\bar{x}\), médiane, mode, quartiles \(Q_1\) et \(Q_3\).</p>
<h4>Paramètres de dispersion</h4>
<div class="box">\[V = \frac{1}{N}\sum n_i x_i^2 - \bar{x}^2 \qquad \sigma = \sqrt{V}\]Étendue \(=\) plus grande valeur \(-\) plus petite ; écart interquartile \(= Q_3 - Q_1\).</div>
<div class="ex">Notes \(8, 10, 12\) avec les effectifs \(1, 2, 1\) : \(\bar{x} = \dfrac{8 + 20 + 12}{4} = 10\) et \(V = \dfrac{64 + 200 + 144}{4} - 100 = 2\), donc \(\sigma = \sqrt{2} \approx 1{,}41\).</div>
<p>Représentations : histogramme, polygone des effectifs cumulés, diagramme en boîte.</p>`},
'1ère|Mathématiques|0':{dur:8,html:R`<h4>Forme canonique</h4>
<div class="box">\[ax^2 + bx + c = a\left[\left(x + \frac{b}{2a}\right)^2 - \frac{\Delta}{4a^2}\right]\]La parabole a pour sommet \(S\left(-\dfrac{b}{2a}\,;\,f\!\left(-\dfrac{b}{2a}\right)\right)\).</div>
<h4>Somme et produit des racines</h4>
\[x_1 + x_2 = -\frac{b}{a} \qquad x_1\,x_2 = \frac{c}{a}\]
<p>Factorisation lorsque \(\Delta \ge 0\) : \(ax^2 + bx + c = a(x - x_1)(x - x_2)\).</p>
<div class="ex">\(2x^2 - 8x + 6\) : \(\Delta = 64 - 48 = 16\), \(x_1 = 1\), \(x_2 = 3\), donc \(2x^2 - 8x + 6 = 2(x-1)(x-3)\). Sommet : \(x = 2\), \(f(2) = -2\).</div>
<h4>Équations bicarrées</h4>
<p>Pour \(ax^4 + bx^2 + c = 0\), on pose \(X = x^2 \ge 0\) et on résout \(aX^2 + bX + c = 0\).</p>`},
'1ère|Mathématiques|1':{dur:8,html:R`<h4>Limites usuelles</h4>
\[\lim_{x\to\pm\infty}\frac{1}{x} = 0 \qquad \lim_{x\to+\infty}\sqrt{x} = +\infty \qquad \lim_{x\to 0^+}\frac{1}{x} = +\infty\]
<h4>Formes indéterminées</h4>
<div class="box">\[\infty - \infty \qquad 0 \times \infty \qquad \frac{\infty}{\infty} \qquad \frac{0}{0}\]On lève l'indétermination en factorisant, en simplifiant ou avec la quantité conjuguée.</div>
<p>En \(\pm\infty\), un polynôme a la même limite que son terme de plus haut degré.</p>
<div class="ex">\[\lim_{x\to+\infty}(x^3 - 5x^2 + 1) = \lim_{x\to+\infty} x^3 = +\infty\]</div>
<h4>Asymptotes et continuité</h4>
<ul><li>\(\lim\limits_{x\to a} f(x) = \pm\infty\) : asymptote verticale \(x = a\).</li><li>\(\lim\limits_{x\to\pm\infty} f(x) = b\) : asymptote horizontale \(y = b\).</li><li>\(f\) est <b>continue</b> en \(a\) si \(\lim\limits_{x\to a} f(x) = f(a)\).</li></ul>`},
'1ère|Mathématiques|2':{dur:8,html:R`<div class="box">\[f'(a) = \lim_{h\to 0}\frac{f(a+h) - f(a)}{h}\]Tangente au point d'abscisse \(a\) :\[y = f'(a)(x - a) + f(a)\]</div>
<h4>Dérivées usuelles</h4>
<table class="table"><tr><th>\(f\)</th><th>\(f'\)</th></tr><tr><td>\(x^n\)</td><td>\(n\,x^{n-1}\)</td></tr><tr><td>\(\sqrt{x}\)</td><td>\(\dfrac{1}{2\sqrt{x}}\)</td></tr><tr><td>\(\dfrac{1}{x}\)</td><td>\(-\dfrac{1}{x^2}\)</td></tr></table>
<h4>Opérations</h4>
\[(u + v)' = u' + v' \qquad (uv)' = u'v + uv' \qquad \left(\frac{u}{v}\right)' = \frac{u'v - uv'}{v^2}\]
<div class="ex">\(f(x) = x^2 + 3x\) : \(f'(x) = 2x + 3\). Tangente en \(1\) : \(f(1) = 4\), \(f'(1) = 5\), donc \(y = 5(x - 1) + 4 = 5x - 1\).</div>`},
'1ère|Mathématiques|3':{dur:8,html:R`<ol><li>Ensemble de définition.</li><li>Limites aux bornes et asymptotes.</li><li>Dérivée et son signe.</li><li>Tableau de variation et extremums.</li><li>Éléments de symétrie, tangentes particulières.</li><li>Tracé de la courbe.</li></ol>
<div class="ex">\(f(x) = x^3 - 3x\) sur \(\mathbb{R}\) :\[f'(x) = 3x^2 - 3 = 3(x - 1)(x + 1)\]\(f'\) est positive sur \(]-\infty\,;-1]\) et sur \([1\,;+\infty[\), négative sur \([-1\,;1]\).<br>Maximum local \(f(-1) = 2\), minimum local \(f(1) = -2\). Comme \(f(-x) = -f(x)\), \(f\) est impaire : la courbe est symétrique par rapport à \(O\).</div>`},
'1ère|Mathématiques|4':{dur:8,html:R`<p>Une suite peut être définie par une formule \(u_n = f(n)\) ou par récurrence \(u_{n+1} = f(u_n)\).</p>
<p><b>Sens de variation</b> : on étudie le signe de \(u_{n+1} - u_n\).</p>
<div class="box">Suite arithmétique : \(u_n = u_0 + nr\)<br>Suite géométrique : \(u_n = u_0\,q^n\)\[1 + 2 + \dots + n = \frac{n(n+1)}{2} \qquad 1 + q + \dots + q^n = \frac{1 - q^{n+1}}{1 - q}\ \ (q \ne 1)\]</div>
<div class="ex">\(1 + 2 + \dots + 100 = \dfrac{100 \times 101}{2} = 5050\).<br>\(1 + 2 + 4 + \dots + 2^{9} = \dfrac{1 - 2^{10}}{1 - 2} = 1023\).</div>
<p>Une suite est <b>majorée</b> s'il existe \(M\) tel que \(u_n \le M\) pour tout \(n\) ; <b>minorée</b> si \(u_n \ge m\) ; <b>bornée</b> si elle est les deux.</p>`},
'1ère|Mathématiques|5':{dur:8,html:R`<p>Le barycentre \(G\) de \((A, a)\), \((B, b)\), \((C, c)\) avec \(a + b + c \ne 0\) vérifie \(a\overrightarrow{GA} + b\overrightarrow{GB} + c\overrightarrow{GC} = \vec{0}\).</p>
<div class="box">\[x_G = \frac{a\,x_A + b\,x_B + c\,x_C}{a + b + c} \qquad y_G = \frac{a\,y_A + b\,y_B + c\,y_C}{a + b + c}\]<b>Associativité</b> : on peut remplacer deux points par leur barycentre partiel, affecté de la somme de leurs poids.</div>
<h4>Lignes de niveau</h4>
<p>L'ensemble des points \(M\) tels que \(MA^2 + MB^2 = k\) est un cercle (de centre le milieu de \([AB]\)), un point ou l'ensemble vide. L'ensemble des \(M\) tels que \(\dfrac{MA}{MB} = k\) est la médiatrice de \([AB]\) si \(k = 1\), un cercle sinon.</p>`},
'1ère|Mathématiques|6':{dur:8,html:R`<div class="box">\[\vec{u} \cdot \vec{v} = \|\vec{u}\|\,\|\vec{v}\|\cos(\vec{u}, \vec{v}) = xx' + yy'\]\(\vec{u} \perp \vec{v} \iff \vec{u} \cdot \vec{v} = 0\)</div>
<h4>Relations dans le triangle</h4>
<p><b>Al-Kashi</b> : \(a^2 = b^2 + c^2 - 2bc\cos\widehat{A}\).</p>
<p><b>Théorème de la médiane</b> (\(I\) milieu de \([AB]\)) : \(MA^2 + MB^2 = 2MI^2 + \dfrac{AB^2}{2}\).</p>
<h4>Équation d'un cercle</h4>
<div class="box">Cercle de centre \(\Omega(a\,;b)\) et de rayon \(r\) :\[(x - a)^2 + (y - b)^2 = r^2\]</div>
<div class="ex">\(\vec{u}\begin{pmatrix} 1 \\ 2 \end{pmatrix} \cdot \vec{v}\begin{pmatrix} 3 \\ -1 \end{pmatrix} = 3 - 2 = 1\).<br>Triangle avec \(b = 4\), \(c = 5\), \(\widehat{A} = 60^\circ\) : \(a^2 = 16 + 25 - 20 = 21\), donc \(a = \sqrt{21}\).</div>`},
'1ère|Mathématiques|7':{dur:8,html:R`<h4>Formules d'addition</h4>
<div class="box">\[\cos(a + b) = \cos a\cos b - \sin a\sin b\]\[\sin(a + b) = \sin a\cos b + \cos a\sin b\]</div>
<h4>Formules de duplication</h4>
\[\cos 2a = \cos^2 a - \sin^2 a = 2\cos^2 a - 1 = 1 - 2\sin^2 a \qquad \sin 2a = 2\sin a\cos a\]
<h4>Équations trigonométriques</h4>
<div class="box">\[\cos x = \cos\alpha \iff x = \alpha + 2k\pi \ \text{ou}\ x = -\alpha + 2k\pi\]\[\sin x = \sin\alpha \iff x = \alpha + 2k\pi \ \text{ou}\ x = \pi - \alpha + 2k\pi\]avec \(k \in \mathbb{Z}\).</div>
<h4>Transformation de \(a\cos x + b\sin x\)</h4>
\[a\cos x + b\sin x = r\cos(x - \varphi) \quad\text{avec}\quad r = \sqrt{a^2 + b^2}\]
<div class="ex">\(\cos x = \dfrac{1}{2} \iff x = \dfrac{\pi}{3} + 2k\pi\) ou \(x = -\dfrac{\pi}{3} + 2k\pi\).</div>`}
}});})();
