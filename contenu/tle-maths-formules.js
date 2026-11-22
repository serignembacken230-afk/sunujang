/* Sunu Jàng — Terminale · Mathématiques (séries S) : leçons avec formules mises en forme (KaTeX).
   Remplace la version texte des leçons de tle-sciences.js. */
(function(){const R=String.raw;
(window.SJ_CONTENT=window.SJ_CONTENT||[]).push({lessons:{
'Tle|Mathématiques|0':{dur:9,html:R`<h4>Limites de référence</h4>
<ul><li>En \(+\infty\) : \(x^n \to +\infty\), \(\dfrac{1}{x} \to 0\), \(\sqrt{x} \to +\infty\).</li>
<li>En \(0^+\) : \(\dfrac{1}{x} \to +\infty\) ; en \(0^-\) : \(\dfrac{1}{x} \to -\infty\).</li></ul>
<h4>Les formes indéterminées</h4>
<div class="box">\[\infty - \infty \qquad 0 \times \infty \qquad \frac{\infty}{\infty} \qquad \frac{0}{0}\]</div>
<ul><li><b>Polynôme ou fraction rationnelle en \(\pm\infty\)</b> : on garde les termes de plus haut degré.
\[\lim_{x\to+\infty} \frac{3x^2 - x}{x^2 + 1} = \lim_{x\to+\infty} \frac{3x^2}{x^2} = 3\]</li>
<li><b>Forme \(\frac{0}{0}\)</b> : factoriser puis simplifier, utiliser la quantité conjuguée, ou reconnaître un nombre dérivé.</li></ul>
<h4>Asymptotes</h4>
<ul><li>\(\lim\limits_{x\to a} f(x) = \pm\infty\) : asymptote verticale \(x = a\).</li>
<li>\(\lim\limits_{x\to\pm\infty} f(x) = b\) : asymptote horizontale \(y = b\).</li>
<li>\(\lim\limits_{x\to\pm\infty} \big[f(x) - (ax+b)\big] = 0\) : asymptote oblique \(y = ax + b\).</li></ul>
<h4>Théorème des valeurs intermédiaires</h4>
<div class="box">Si \(f\) est continue et <b>strictement monotone</b> sur \([a\,;b]\), et si \(f(a)\) et \(f(b)\) sont de signes contraires, alors l'équation \(f(x) = 0\) admet une <b>unique</b> solution \(\alpha\) dans \(]a\,;b[\).</div>
<p>On encadre ensuite \(\alpha\) par dichotomie ou par balayage à la calculatrice.</p>`},
'Tle|Mathématiques|1':{dur:10,html:R`<h4>Dérivées usuelles</h4>
<table class="table"><tr><th>\(f(x)\)</th><th>\(f'(x)\)</th></tr><tr><td>\(x^n\)</td><td>\(n\,x^{n-1}\)</td></tr><tr><td>\(\dfrac{1}{x}\)</td><td>\(-\dfrac{1}{x^2}\)</td></tr><tr><td>\(\sqrt{x}\)</td><td>\(\dfrac{1}{2\sqrt{x}}\)</td></tr><tr><td>\(\sin x\)</td><td>\(\cos x\)</td></tr><tr><td>\(\cos x\)</td><td>\(-\sin x\)</td></tr></table>
<h4>Opérations</h4>
<div class="box">\[(uv)' = u'v + uv' \qquad \left(\frac{u}{v}\right)' = \frac{u'v - uv'}{v^2}\]\[(u^n)' = n\,u'\,u^{n-1} \qquad (f \circ g)' = g' \times (f' \circ g)\]</div>
<h4>Applications</h4>
<ul><li>Le signe de \(f'\) donne le sens de variation de \(f\).</li>
<li>Si \(f'\) s'annule en changeant de signe, \(f\) admet un extremum.</li>
<li>Tangente au point d'abscisse \(a\) : \[y = f'(a)(x - a) + f(a)\]</li></ul>
<h4>Plan d'étude d'une fonction</h4>
<ol><li>Ensemble de définition.</li><li>Limites aux bornes et asymptotes.</li><li>Dérivée et son signe.</li><li>Tableau de variation.</li><li>Points particuliers, tangentes, position courbe / asymptote.</li><li>Tracé de la courbe.</li></ol>
<div class="ex">Centre de symétrie \(\Omega(a\,;b)\) : \(f(2a - x) + f(x) = 2b\).<br>Axe de symétrie \(x = a\) : \(f(2a - x) = f(x)\).</div>`},
'Tle|Mathématiques|2':{dur:9,html:R`<p>La fonction \(\ln\) est définie sur \(]0\,;+\infty[\) ; c'est la primitive de \(\dfrac{1}{x}\) qui s'annule en 1.</p>
<div class="box">\[\ln(ab) = \ln a + \ln b \qquad \ln\frac{a}{b} = \ln a - \ln b\]\[\ln(a^n) = n\ln a \qquad \ln 1 = 0 \qquad \ln e = 1\]</div>
<ul><li>\((\ln x)' = \dfrac{1}{x}\) et \((\ln u)' = \dfrac{u'}{u}\) avec \(u > 0\).</li>
<li>\(\ln\) est strictement croissante : \(\ln a < \ln b \iff a < b\).</li></ul>
<h4>Limites</h4>
\[\lim_{x\to+\infty}\ln x = +\infty \qquad \lim_{x\to 0^+}\ln x = -\infty\]
<p><b>Croissances comparées</b> :</p>
\[\lim_{x\to+\infty}\frac{\ln x}{x} = 0 \qquad \lim_{x\to 0^+} x\ln x = 0 \qquad \lim_{x\to 0}\frac{\ln(1+x)}{x} = 1\]
<h4>Équations et inéquations</h4>
<div class="ex">\[\ln(2x-1) = \ln 3 \iff 2x - 1 = 3 \ \text{et}\ 2x - 1 > 0 \iff x = 2\]\[\ln x \le 2 \iff 0 < x \le e^2\]</div>
<div class="box">Commence toujours par l'ensemble de validité : ce qui est dans le \(\ln\) doit être strictement positif.</div>`},
'Tle|Mathématiques|3':{dur:9,html:R`<p>La fonction exponentielle est la réciproque de \(\ln\) : \(y = e^x \iff x = \ln y\) avec \(y > 0\). Elle est définie sur \(\mathbb{R}\), strictement positive et croissante.</p>
<div class="box">\[e^{a+b} = e^a e^b \qquad e^{-a} = \frac{1}{e^a} \qquad \left(e^a\right)^n = e^{na}\]\[\ln\left(e^x\right) = x \qquad e^{\ln x} = x \ \ (x > 0)\]</div>
<ul><li>\(\left(e^x\right)' = e^x\) et \(\left(e^u\right)' = u'e^u\).</li>
<li>\(\lim\limits_{x\to+\infty} e^x = +\infty\) et \(\lim\limits_{x\to-\infty} e^x = 0\).</li></ul>
<p><b>Croissances comparées</b> :</p>
\[\lim_{x\to+\infty}\frac{e^x}{x} = +\infty \qquad \lim_{x\to-\infty} x e^x = 0 \qquad \lim_{x\to 0}\frac{e^x - 1}{x} = 1\]
<div class="ex">\(e^{2x} - 3e^x + 2 = 0\). On pose \(X = e^x > 0\) : \(X^2 - 3X + 2 = 0\), donc \(X = 1\) ou \(X = 2\), c'est-à-dire \(x = 0\) ou \(x = \ln 2\).</div>`},
'Tle|Mathématiques|4':{dur:9,html:R`<h4>Primitives usuelles</h4>
<table class="table"><tr><th>\(f\)</th><th>Une primitive \(F\)</th></tr><tr><td>\(x^n\ (n \ne -1)\)</td><td>\(\dfrac{x^{n+1}}{n+1}\)</td></tr><tr><td>\(\dfrac{1}{x}\)</td><td>\(\ln|x|\)</td></tr><tr><td>\(\dfrac{u'}{u}\)</td><td>\(\ln|u|\)</td></tr><tr><td>\(u'u^n\)</td><td>\(\dfrac{u^{n+1}}{n+1}\)</td></tr><tr><td>\(u'e^u\)</td><td>\(e^u\)</td></tr><tr><td>\(\cos x\)</td><td>\(\sin x\)</td></tr><tr><td>\(\sin x\)</td><td>\(-\cos x\)</td></tr></table>
<h4>L'intégrale</h4>
<div class="box">\[\int_a^b f(x)\,dx = F(b) - F(a)\]Si \(f \ge 0\) sur \([a\,;b]\), c'est l'<b>aire</b> (en unités d'aire) entre la courbe, l'axe des abscisses et les droites \(x = a\) et \(x = b\).</div>
<h4>Propriétés</h4>
<ul><li>Linéarité et relation de Chasles.</li><li>Positivité : si \(f \ge 0\) et \(a \le b\), alors \(\int_a^b f \ge 0\).</li><li>Valeur moyenne : \(\mu = \dfrac{1}{b-a}\displaystyle\int_a^b f(x)\,dx\).</li></ul>
<h4>Intégration par parties</h4>
<div class="box">\[\int_a^b u\,v' = \big[uv\big]_a^b - \int_a^b u'\,v\]</div>
<div class="ex">\[\int_0^1 x e^x\,dx = \big[x e^x\big]_0^1 - \int_0^1 e^x\,dx = e - (e - 1) = 1\]</div>`},
'Tle|Mathématiques|5':{dur:7,html:R`<h4>L'équation \(y' = ay\)</h4>
<div class="box">Les solutions sont les fonctions \(y = Ce^{ax}\), \(C \in \mathbb{R}\). Une condition initiale fixe \(C\).</div>
<div class="ex">\(y' = -2y\) et \(y(0) = 3\) : \(y = 3e^{-2x}\).</div>
<h4>L'équation \(y' = ay + b\) avec \(a \ne 0\)</h4>
\[y = Ce^{ax} - \frac{b}{a}\]
<h4>L'équation \(y'' + \omega^2 y = 0\)</h4>
\[y = A\cos(\omega x) + B\sin(\omega x) = R\cos(\omega x + \varphi)\]
<p>C'est l'équation des oscillateurs en physique.</p>
<h4>L'équation \(y'' + ay' + by = 0\)</h4>
<p>On résout l'équation caractéristique \(r^2 + ar + b = 0\) :</p>
<ul><li>\(\Delta > 0\) : \(y = Ae^{r_1x} + Be^{r_2x}\).</li><li>\(\Delta = 0\) : \(y = (Ax + B)e^{rx}\).</li><li>\(\Delta < 0\), \(r = \alpha \pm i\beta\) : \(y = e^{\alpha x}\big(A\cos\beta x + B\sin\beta x\big)\).</li></ul>`},
'Tle|Mathématiques|6':{dur:9,html:R`<table class="table"><tr><th></th><th>Arithmétique</th><th>Géométrique</th></tr>
<tr><td>Définition</td><td>\(u_{n+1} = u_n + r\)</td><td>\(u_{n+1} = q\,u_n\)</td></tr>
<tr><td>Terme général</td><td>\(u_n = u_0 + nr\)</td><td>\(u_n = u_0\,q^n\)</td></tr></table>
<div class="box">Somme de termes consécutifs d'une suite arithmétique : \[S = \text{(nombre de termes)} \times \frac{\text{premier} + \text{dernier}}{2}\]D'une suite géométrique (\(q \ne 1\)) : \[S = \text{premier} \times \frac{1 - q^{\text{nombre de termes}}}{1 - q}\]</div>
<h4>Limites</h4>
<p>Si \(-1 < q < 1\), \(q^n \to 0\). Si \(q > 1\), \(q^n \to +\infty\).</p>
<h4>Suites monotones et bornées</h4>
<p>Une suite croissante et majorée (ou décroissante et minorée) <b>converge</b>.</p>
<h4>Le raisonnement par récurrence</h4>
<ol><li><b>Initialisation</b> : la propriété est vraie au premier rang.</li><li><b>Hérédité</b> : si elle est vraie au rang \(n\), elle l'est au rang \(n+1\).</li><li><b>Conclusion</b> : elle est vraie pour tout \(n\).</li></ol>
<h4>Suite auxiliaire</h4>
<div class="ex">\(u_{n+1} = 0{,}5\,u_n + 3\). On pose \(v_n = u_n - 6\) : \(v_{n+1} = 0{,}5\,v_n\), donc \((v_n)\) est géométrique de raison \(0{,}5\).
\[u_n = 6 + (u_0 - 6) \times 0{,}5^n \xrightarrow[n\to+\infty]{} 6\]</div>`},
'Tle|Mathématiques|7':{dur:10,html:R`<p>Un nombre complexe s'écrit \(z = a + ib\) avec \(i^2 = -1\) ; \(a = \operatorname{Re}(z)\) et \(b = \operatorname{Im}(z)\). Son conjugué est \(\bar{z} = a - ib\).</p>
<h4>Module et argument</h4>
<div class="box">\[|z| = \sqrt{a^2 + b^2} \qquad z = r(\cos\theta + i\sin\theta) = re^{i\theta}\]\[|zz'| = |z|\,|z'| \qquad \arg(zz') = \arg z + \arg z' \ [2\pi]\]</div>
<div class="ex">\(z = 1 + i\) : \(|z| = \sqrt{2}\), \(\arg z = \dfrac{\pi}{4}\), donc \(z = \sqrt{2}\,e^{i\pi/4}\).</div>
<h4>Formule de Moivre</h4>
\[(\cos\theta + i\sin\theta)^n = \cos n\theta + i\sin n\theta\]
<h4>Équation du second degré à coefficients réels</h4>
<p>Si \(\Delta < 0\) : \(z = \dfrac{-b \pm i\sqrt{-\Delta}}{2a}\).</p>
<h4>Géométrie</h4>
<ul><li>\(AB = |z_B - z_A|\).</li><li>\(\big(\overrightarrow{AB}, \overrightarrow{AC}\big) = \arg\dfrac{z_C - z_A}{z_B - z_A}\).</li><li>Si \(\dfrac{z_C - z_A}{z_B - z_A}\) est réel : \(A, B, C\) alignés ; imaginaire pur : \((AB) \perp (AC)\).</li></ul>
<h4>Transformations</h4>
<p>Translation \(z' = z + b\) ; homothétie \(z' - \omega = k(z - \omega)\) ; rotation \(z' - \omega = e^{i\theta}(z - \omega)\) ; similitude directe \(z' = az + b\), de rapport \(|a|\) et d'angle \(\arg a\).</p>`},
'Tle|Mathématiques|8':{dur:9,html:R`<h4>Dénombrement</h4>
<table class="table"><tr><th>Situation</th><th>Nombre</th></tr><tr><td>\(p\)-listes (ordre, répétition)</td><td>\(n^p\)</td></tr><tr><td>Arrangements (ordre, sans répétition)</td><td>\(A_n^p = \dfrac{n!}{(n-p)!}\)</td></tr><tr><td>Permutations</td><td>\(n!\)</td></tr><tr><td>Combinaisons (sans ordre)</td><td>\(C_n^p = \dfrac{n!}{p!\,(n-p)!}\)</td></tr></table>
<div class="ex">Choisir 3 délégués parmi 10 élèves : \(C_{10}^3 = 120\).</div>
<h4>Probabilités</h4>
<ul><li>Équiprobabilité : \(P(A) = \dfrac{\operatorname{card} A}{\operatorname{card} \Omega}\).</li><li>\(P(\bar{A}) = 1 - P(A)\) et \(P(A \cup B) = P(A) + P(B) - P(A \cap B)\).</li><li>Probabilité conditionnelle : \(P_B(A) = \dfrac{P(A \cap B)}{P(B)}\).</li><li>Indépendance : \(P(A \cap B) = P(A) \times P(B)\).</li></ul>
<h4>Variable aléatoire</h4>
\[E(X) = \sum x_i\,p_i \qquad V(X) = \sum x_i^2\,p_i - E(X)^2\]
<h4>Loi binomiale</h4>
<div class="box">\(n\) épreuves indépendantes, succès de probabilité \(p\) :\[P(X = k) = C_n^k\,p^k(1-p)^{n-k} \qquad E(X) = np\]</div>`},
'Tle|Mathématiques|9':{dur:7,html:R`<p>On étudie deux caractères \(X\) et \(Y\) sur une même population : les points \((x_i\,;y_i)\) forment un <b>nuage de points</b>. Le <b>point moyen</b> est \(G(\bar{x}\,;\bar{y})\).</p>
<div class="box">\[\operatorname{cov}(X,Y) = \frac{1}{n}\sum x_i y_i - \bar{x}\,\bar{y} \qquad V(X) = \frac{1}{n}\sum x_i^2 - \bar{x}^2\]</div>
<h4>Droite de régression de \(Y\) en \(X\)</h4>
\[y = ax + b \quad\text{avec}\quad a = \frac{\operatorname{cov}(X,Y)}{V(X)} \quad\text{et}\quad b = \bar{y} - a\bar{x}\]
<p>Elle passe par le point moyen \(G\).</p>
<h4>Coefficient de corrélation linéaire</h4>
\[r = \frac{\operatorname{cov}(X,Y)}{\sigma_X\,\sigma_Y} \qquad -1 \le r \le 1\]
<p>Si \(|r|\) est proche de 1 (en pratique \(|r| \ge 0{,}87\) selon la convention souvent utilisée), l'ajustement affine est justifié. La droite sert alors à faire des <b>prévisions</b>.</p>`},
'Tle|Mathématiques|10':{dur:6,html:R`<p>L'épreuve comporte généralement des exercices (complexes, probabilités, suites ou statistiques) et un <b>problème</b> d'étude de fonction (avec \(\ln\) ou \(\exp\), calcul d'aire, suite associée).</p>
<ul><li>Lis tout le sujet ; commence par ce que tu maîtrises le mieux, mais traite les questions d'un même exercice dans l'ordre.</li>
<li>Dans le problème, les questions sont liées : un résultat donné (« montrer que… ») peut être utilisé même si tu ne l'as pas démontré.</li>
<li>Justifie chaque limite et chaque signe de dérivée ; fais un tableau de variation complet.</li>
<li>Pour la courbe : repère soigné, unités respectées, asymptotes et tangentes tracées.</li>
<li>Une aire s'exprime en cm² : multiplie par l'unité d'aire.</li></ul>
<div class="box">Les points se gagnent sur la rédaction : propriété citée, calcul visible, conclusion encadrée.</div>`}
}});})();
