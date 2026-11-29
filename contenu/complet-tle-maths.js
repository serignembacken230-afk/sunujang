/* Sunu Jàng — Terminale S · Mathématiques : leçons complètes (cours, méthodes, exemples, exercices corrigés).
   Chargé après les autres fichiers : remplace les résumés de tle-maths-formules.js. */
(function(){const R=String.raw;
(window.SJ_CONTENT=window.SJ_CONTENT||[]).push({lessons:{

'Tle|Mathématiques|0':{dur:20,html:R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Calculer une limite et lever une forme indéterminée</li><li>Interpréter une limite : asymptotes</li><li>Utiliser la continuité et le théorème des valeurs intermédiaires</li></ul></div>
<h4>1. Limites de référence</h4>
<p>Il faut connaître ces limites par cœur : tous les calculs s'appuient sur elles.</p>
<table><tr><th>Fonction</th><th>en \(+\infty\)</th><th>en \(-\infty\)</th><th>en \(0\)</th></tr>
<tr><td>\(x^n\) (\(n\) pair)</td><td>\(+\infty\)</td><td>\(+\infty\)</td><td>\(0\)</td></tr>
<tr><td>\(x^n\) (\(n\) impair)</td><td>\(+\infty\)</td><td>\(-\infty\)</td><td>\(0\)</td></tr>
<tr><td>\(\dfrac{1}{x}\)</td><td>\(0\)</td><td>\(0\)</td><td>\(0^+\!: +\infty\) ; \(0^-\!: -\infty\)</td></tr>
<tr><td>\(\sqrt{x}\)</td><td>\(+\infty\)</td><td>—</td><td>\(0\)</td></tr></table>
<h4>2. Opérations sur les limites</h4>
<p>On calcule la limite d'une somme, d'un produit ou d'un quotient à partir des limites de chaque terme. Quatre cas ne permettent pas de conclure directement : ce sont les <b>formes indéterminées</b>.</p>
<div class="box">\[\infty - \infty \qquad 0 \times \infty \qquad \frac{\infty}{\infty} \qquad \frac{0}{0}\]Devant une forme indéterminée, on <b>transforme l'écriture</b> de la fonction avant de calculer.</div>
<h4>3. Lever une forme indéterminée</h4>
<div class="meth"><ol><li><b>Polynôme en \(\pm\infty\)</b> : sa limite est celle de son terme de plus haut degré.</li>
<li><b>Fraction rationnelle en \(\pm\infty\)</b> : limite du quotient des termes de plus haut degré.</li>
<li><b>Forme \(\frac{0}{0}\) en \(a\)</b> : factoriser numérateur et dénominateur par \((x-a)\), puis simplifier.</li>
<li><b>Avec des racines carrées</b> : multiplier par la quantité conjuguée.</li>
<li><b>Reconnaître un nombre dérivé</b> : \(\displaystyle\lim_{x\to a}\frac{f(x)-f(a)}{x-a} = f'(a)\).</li></ol></div>
<div class="ex">\[\lim_{x\to+\infty} \frac{3x^2 - 5x + 1}{2x^2 + 7} = \lim_{x\to+\infty} \frac{3x^2}{2x^2} = \frac{3}{2}\]</div>
<div class="ex">En \(x = 2\), \(\dfrac{x^2-4}{x-2}\) donne \(\frac{0}{0}\). On factorise :
\[\frac{x^2-4}{x-2} = \frac{(x-2)(x+2)}{x-2} = x+2\]donc \[\lim_{x\to 2}\frac{x^2-4}{x-2} = 2 + 2 = 4\]</div>
<div class="ex">Quantité conjuguée, en \(+\infty\) (forme \(\infty-\infty\)) :
\[\begin{aligned}\sqrt{x+1} - \sqrt{x} &= \frac{(\sqrt{x+1}-\sqrt{x})(\sqrt{x+1}+\sqrt{x})}{\sqrt{x+1}+\sqrt{x}}\\ &= \frac{(x+1) - x}{\sqrt{x+1}+\sqrt{x}} = \frac{1}{\sqrt{x+1}+\sqrt{x}}\end{aligned}\]Le dénominateur tend vers \(+\infty\), donc \(\sqrt{x+1} - \sqrt{x} \to 0\).</div>
<h4>4. Théorèmes de comparaison</h4>
<ul><li>Si \(f(x) \geq g(x)\) et \(\displaystyle\lim_{x\to+\infty} g(x) = +\infty\), alors \(\displaystyle\lim_{x\to+\infty} f(x) = +\infty\).</li>
<li><b>Théorème des gendarmes</b> : si \(g(x) \leq f(x) \leq h(x)\) et si \(g\) et \(h\) ont la même limite \(\ell\), alors \(f\) a pour limite \(\ell\).</li></ul>
<div class="ex">Pour \(x > 0\) : \(-1 \leq \sin x \leq 1\), donc \(-\dfrac{1}{x} \leq \dfrac{\sin x}{x} \leq \dfrac{1}{x}\). Les deux bornes tendent vers 0, donc \(\displaystyle\lim_{x\to+\infty}\frac{\sin x}{x} = 0\).</div>
<h4>5. Asymptotes</h4>
<div class="box"><ul><li>\(\displaystyle\lim_{x\to a} f(x) = \pm\infty\) : la droite \(x = a\) est <b>asymptote verticale</b>.</li>
<li>\(\displaystyle\lim_{x\to\pm\infty} f(x) = b\) : la droite \(y = b\) est <b>asymptote horizontale</b>.</li>
<li>\(\displaystyle\lim_{x\to\pm\infty} \big[f(x) - (ax+b)\big] = 0\) : la droite \(y = ax+b\) est <b>asymptote oblique</b>.</li></ul></div>
<p>Pour placer la courbe par rapport à l'asymptote oblique, on étudie le <b>signe de \(f(x) - (ax+b)\)</b> : positif, la courbe est au-dessus ; négatif, elle est en dessous.</p>
<h4>6. Continuité</h4>
<div class="def">\(f\) est <b>continue en \(a\)</b> si \(\displaystyle\lim_{x\to a} f(x) = f(a)\). Graphiquement, la courbe se trace « sans lever le crayon ».</div>
<p>Les polynômes, les fractions rationnelles, \(\sqrt{x}\), \(\sin\), \(\cos\), \(\ln\) et \(\exp\) sont continues sur leur ensemble de définition.</p>
<h4>7. Théorème des valeurs intermédiaires (TVI)</h4>
<div class="box">Si \(f\) est <b>continue</b> et <b>strictement monotone</b> sur \([a\,;b]\), et si \(f(a)\) et \(f(b)\) sont de <b>signes contraires</b>, alors l'équation \(f(x) = 0\) admet une <b>unique</b> solution \(\alpha\) dans \(]a\,;b[\).</div>
<div class="meth"><ol><li>Justifier que \(f\) est continue sur \([a\,;b]\).</li><li>Justifier qu'elle est strictement monotone (tableau de variations).</li><li>Calculer \(f(a)\) et \(f(b)\) et constater qu'ils sont de signes contraires.</li><li>Conclure : unique solution \(\alpha\). Puis encadrer \(\alpha\) à la calculatrice (balayage au dixième, puis au centième).</li></ol></div>
<div class="warn">Sans la stricte monotonie, le TVI donne <b>au moins</b> une solution, mais pas l'unicité. Au bac, l'oubli de la monotonie coûte des points.</div>
<div class="exo"><p>Montrer que l'équation \(x^3 + x - 1 = 0\) admet une unique solution \(\alpha\) dans \([0\,;1]\).</p>
<details><summary>Voir la correction</summary>
<p>Posons \(f(x) = x^3 + x - 1\). \(f\) est un polynôme, donc continue sur \([0\,;1]\).</p>
<p>\(f'(x) = 3x^2 + 1 > 0\) : \(f\) est strictement croissante.</p>
<p>\(f(0) = -1 < 0\) et \(f(1) = 1 > 0\).</p>
<p>D'après le TVI, l'équation \(f(x) = 0\) admet une unique solution \(\alpha \in\, ]0\,;1[\). À la calculatrice : \(0{,}68 < \alpha < 0{,}69\).</p></details></div>`},

'Tle|Mathématiques|1':{dur:22,html:R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Calculer des dérivées (formules et opérations)</li><li>Étudier les variations et les extremums</li><li>Mener une étude de fonction complète</li></ul></div>
<h4>1. Nombre dérivé et tangente</h4>
<div class="def">\(f\) est dérivable en \(a\) si \(\displaystyle\lim_{h\to 0}\frac{f(a+h)-f(a)}{h}\) existe et est finie. Cette limite est le <b>nombre dérivé</b> \(f'(a)\).</div>
<div class="box">Équation de la tangente à la courbe au point d'abscisse \(a\) :\[y = f'(a)(x-a) + f(a)\]</div>
<h4>2. Dérivées usuelles</h4>
<table><tr><th>\(f(x)\)</th><th>\(f'(x)\)</th><th>\(f(x)\)</th><th>\(f'(x)\)</th></tr>
<tr><td>\(k\) (constante)</td><td>\(0\)</td><td>\(\sqrt{x}\)</td><td>\(\dfrac{1}{2\sqrt{x}}\)</td></tr>
<tr><td>\(x^n\)</td><td>\(n\,x^{n-1}\)</td><td>\(\sin x\)</td><td>\(\cos x\)</td></tr>
<tr><td>\(\dfrac{1}{x}\)</td><td>\(-\dfrac{1}{x^2}\)</td><td>\(\cos x\)</td><td>\(-\sin x\)</td></tr>
<tr><td>\(\ln x\)</td><td>\(\dfrac{1}{x}\)</td><td>\(e^x\)</td><td>\(e^x\)</td></tr></table>
<h4>3. Opérations</h4>
<div class="box">\[(u+v)' = u'+v' \qquad (ku)' = k\,u' \qquad (uv)' = u'v + uv'\]
\[\left(\frac{u}{v}\right)' = \frac{u'v - uv'}{v^2} \qquad \left(\frac{1}{v}\right)' = -\frac{v'}{v^2}\]
\[(u^n)' = n\,u'\,u^{n-1} \qquad (\sqrt{u})' = \frac{u'}{2\sqrt{u}} \qquad (e^u)' = u'\,e^u \qquad (\ln u)' = \frac{u'}{u}\]</div>
<div class="ex">\(f(x) = \dfrac{2x+1}{x-3}\). Avec \(u = 2x+1\) et \(v = x-3\) :
\[f'(x) = \frac{2(x-3) - (2x+1)\times 1}{(x-3)^2} = \frac{-7}{(x-3)^2}\]Donc \(f'(x) < 0\) : \(f\) est décroissante sur chaque intervalle de son domaine.</div>
<h4>4. Dérivée et variations</h4>
<div class="box"><ul><li>\(f' > 0\) sur un intervalle \(\Rightarrow\) \(f\) strictement croissante.</li><li>\(f' < 0\) \(\Rightarrow\) \(f\) strictement décroissante.</li><li>Si \(f'\) s'annule <b>en changeant de signe</b> en \(a\), \(f\) admet un <b>extremum</b> en \(a\).</li></ul></div>
<h4>5. Plan d'une étude de fonction</h4>
<div class="meth"><ol><li><b>Domaine de définition</b> \(D_f\).</li><li><b>Limites</b> aux bornes de \(D_f\) et asymptotes.</li><li><b>Dérivée</b> \(f'(x)\), mise sous forme factorisée.</li><li><b>Signe de \(f'\)</b> et <b>tableau de variations</b> (avec les limites et les extremums).</li><li>Points particuliers : tangentes, intersections avec les axes, position par rapport à une asymptote.</li><li><b>Tracé</b> : asymptotes d'abord, puis points remarquables, puis la courbe.</li></ol></div>
<h4>6. Exemple complet</h4>
<div class="ex">\(f(x) = x^3 - 3x + 1\) sur \(\mathbb{R}\).
<p>Limites : \(\displaystyle\lim_{x\to+\infty} f(x) = +\infty\) et \(\displaystyle\lim_{x\to-\infty} f(x) = -\infty\).</p>
<p>Dérivée : \(f'(x) = 3x^2 - 3 = 3(x-1)(x+1)\). Elle s'annule en \(-1\) et en \(1\).</p>
<table><tr><th>\(x\)</th><td>\(-\infty\)</td><td>\(-1\)</td><td>\(1\)</td><td>\(+\infty\)</td></tr>
<tr><th>\(f'(x)\)</th><td>\(+\)</td><td>\(0\)</td><td>\(0\)</td><td>\(+\)</td></tr>
<tr><th>\(f\)</th><td>\(\nearrow\)</td><td>max \(3\)</td><td>min \(-1\)</td><td>\(\nearrow\)</td></tr></table>
<p>Entre \(-1\) et \(1\), \(f'(x) < 0\) et \(f\) décroît de \(3\) à \(-1\).</p></div>
<h4>7. Parité et symétries</h4>
<ul><li>\(f\) <b>paire</b> (\(f(-x) = f(x)\)) : courbe symétrique par rapport à l'axe des ordonnées.</li><li>\(f\) <b>impaire</b> (\(f(-x) = -f(x)\)) : courbe symétrique par rapport à l'origine.</li><li>Le point \(\Omega(a\,;b)\) est <b>centre de symétrie</b> si \(f(2a-x) + f(x) = 2b\).</li><li>La droite \(x = a\) est <b>axe de symétrie</b> si \(f(2a-x) = f(x)\).</li></ul>
<div class="warn">Une erreur fréquente : oublier de factoriser \(f'(x)\). Sans forme factorisée, on ne peut pas étudier son signe proprement.</div>
<div class="exo"><p>Déterminer l'équation de la tangente à la courbe de \(f(x) = x^2 - 4x + 5\) au point d'abscisse \(3\).</p>
<details><summary>Voir la correction</summary><p>\(f(3) = 9 - 12 + 5 = 2\) et \(f'(x) = 2x - 4\), donc \(f'(3) = 2\).</p><p>\(y = f'(3)(x-3) + f(3) = 2(x-3) + 2\), soit \(y = 2x - 4\).</p></details></div>`},

'Tle|Mathématiques|2':{dur:20,html:R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Connaître la définition et les propriétés de \(\ln\)</li><li>Résoudre équations et inéquations avec \(\ln\)</li><li>Calculer limites et dérivées avec \(\ln\)</li></ul></div>
<h4>1. Définition</h4>
<div class="def">La fonction <b>logarithme népérien</b>, notée \(\ln\), est l'unique primitive de \(x \mapsto \dfrac{1}{x}\) sur \(]0\,;+\infty[\) qui s'annule en \(1\).\[\ln 1 = 0 \qquad \ln e = 1 \quad (e \approx 2{,}718) \qquad (\ln x)' = \frac{1}{x}\]</div>
<p>\(\ln x\) n'existe que pour \(x > 0\). Comme sa dérivée est positive, \(\ln\) est <b>strictement croissante</b> sur \(]0\,;+\infty[\).</p>
<h4>2. Propriétés algébriques</h4>
<div class="box">Pour \(a > 0\), \(b > 0\) et \(n\) entier :
\[\ln(ab) = \ln a + \ln b \qquad \ln\frac{a}{b} = \ln a - \ln b\]
\[\ln\frac{1}{a} = -\ln a \qquad \ln(a^n) = n\ln a \qquad \ln\sqrt{a} = \frac{1}{2}\ln a\]</div>
<div class="ex">\(\ln 12 = \ln(4 \times 3) = 2\ln 2 + \ln 3\) et \(\ln\dfrac{e^3}{2} = 3 - \ln 2\).</div>
<h4>3. Équations et inéquations</h4>
<div class="box">Pour \(a > 0\) et \(b > 0\) : \[\ln a = \ln b \iff a = b \qquad \ln a < \ln b \iff a < b\]\[\ln x = k \iff x = e^k\]</div>
<div class="meth"><ol><li>Écrire les <b>conditions d'existence</b> (tout ce qui est dans un \(\ln\) doit être strictement positif).</li><li>Regrouper pour obtenir \(\ln A = \ln B\) ou \(\ln A < \ln B\).</li><li>Résoudre \(A = B\) (ou \(A < B\)).</li><li>Garder seulement les solutions qui respectent les conditions.</li></ol></div>
<div class="ex">Résoudre \(\ln(x-1) + \ln(x+1) = \ln 3\).
<p>Conditions : \(x - 1 > 0\) et \(x + 1 > 0\), donc \(x > 1\).</p>
<p>\(\ln\big[(x-1)(x+1)\big] = \ln 3 \iff x^2 - 1 = 3 \iff x^2 = 4 \iff x = 2\) ou \(x = -2\).</p>
<p>Seule \(x = 2\) vérifie \(x > 1\). \(S = \{2\}\).</p></div>
<h4>4. Limites</h4>
<div class="box">\[\lim_{x\to+\infty}\ln x = +\infty \qquad \lim_{x\to 0^+}\ln x = -\infty\]
\[\lim_{x\to+\infty}\frac{\ln x}{x} = 0 \qquad \lim_{x\to 0^+} x\ln x = 0 \qquad \lim_{x\to 0}\frac{\ln(1+x)}{x} = 1\]</div>
<p>À retenir : en \(+\infty\), <b>\(x\) l'emporte sur \(\ln x\)</b> (croissance comparée).</p>
<div class="ex">\(\displaystyle\lim_{x\to+\infty}(x - \ln x) = \lim_{x\to+\infty} x\left(1 - \frac{\ln x}{x}\right) = +\infty\) car \(\dfrac{\ln x}{x} \to 0\).</div>
<h4>5. Dérivée de \(\ln u\)</h4>
<div class="box">Si \(u\) est dérivable et strictement positive : \[(\ln u)' = \frac{u'}{u}\]</div>
<div class="ex">\(f(x) = \ln(x^2 + 1)\) : \(f'(x) = \dfrac{2x}{x^2+1}\). Elle est du signe de \(x\) : \(f\) décroît sur \(]-\infty\,;0]\) et croît sur \([0\,;+\infty[\).</div>
<h4>6. Courbe de \(\ln\)</h4>
<ul><li>Elle passe par \((1\,;0)\) et \((e\,;1)\).</li><li>L'axe des ordonnées est asymptote verticale.</li><li>Tangente en \(1\) : \(y = x - 1\). La courbe est en dessous de cette tangente : \(\ln x \leq x - 1\).</li></ul>
<div class="warn">\(\ln(a + b) \neq \ln a + \ln b\) ! La propriété concerne le <b>produit</b>, pas la somme.</div>
<div class="exo"><p>Résoudre l'inéquation \(\ln(2x - 4) \leq 0\).</p>
<details><summary>Voir la correction</summary><p>Condition : \(2x - 4 > 0\), donc \(x > 2\).</p><p>\(\ln(2x-4) \leq 0 = \ln 1 \iff 2x - 4 \leq 1 \iff x \leq \dfrac{5}{2}\).</p><p>Avec la condition : \(S = \left]2\,;\dfrac{5}{2}\right]\).</p></details></div>`},

'Tle|Mathématiques|3':{dur:20,html:R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Connaître les propriétés de \(e^x\)</li><li>Résoudre équations et inéquations avec l'exponentielle</li><li>Utiliser les croissances comparées</li></ul></div>
<h4>1. Définition</h4>
<div class="def">La fonction <b>exponentielle</b> est la fonction réciproque de \(\ln\). Pour tout réel \(x\), \(e^x\) est l'unique réel strictement positif dont le logarithme vaut \(x\) :\[y = e^x \iff x = \ln y \quad (y > 0)\]</div>
<div class="box">\[e^0 = 1 \qquad e^1 = e \qquad e^x > 0 \text{ pour tout } x\]\[\ln(e^x) = x \text{ pour tout } x \qquad e^{\ln x} = x \text{ pour } x > 0 \qquad (e^x)' = e^x\]</div>
<h4>2. Propriétés algébriques</h4>
<div class="box">\[e^{a+b} = e^a \times e^b \qquad e^{a-b} = \frac{e^a}{e^b} \qquad e^{-a} = \frac{1}{e^a} \qquad (e^a)^n = e^{na}\]</div>
<h4>3. Équations et inéquations</h4>
<div class="box">\[e^a = e^b \iff a = b \qquad e^a < e^b \iff a < b \qquad e^x = k \iff x = \ln k \;(k>0)\]</div>
<div class="ex">\(e^{2x} - 3e^x + 2 = 0\). On pose \(X = e^x\) (avec \(X > 0\)) : \(X^2 - 3X + 2 = 0\), donc \(X = 1\) ou \(X = 2\).
<p>\(e^x = 1 \iff x = 0\) et \(e^x = 2 \iff x = \ln 2\). \(S = \{0\,;\ln 2\}\).</p></div>
<div class="warn">\(e^x = -3\) n'a <b>aucune</b> solution : une exponentielle est toujours strictement positive.</div>
<h4>4. Limites et croissances comparées</h4>
<div class="box">\[\lim_{x\to+\infty} e^x = +\infty \qquad \lim_{x\to-\infty} e^x = 0\]
\[\lim_{x\to+\infty}\frac{e^x}{x} = +\infty \qquad \lim_{x\to-\infty} x\,e^x = 0 \qquad \lim_{x\to 0}\frac{e^x - 1}{x} = 1\]</div>
<p>En \(+\infty\), <b>l'exponentielle l'emporte</b> sur toute puissance de \(x\) : \(\dfrac{e^x}{x^n} \to +\infty\).</p>
<div class="ex">\(\displaystyle\lim_{x\to+\infty}(e^x - x^2) = \lim_{x\to+\infty} e^x\left(1 - \frac{x^2}{e^x}\right) = +\infty\).</div>
<h4>5. Dérivée de \(e^u\)</h4>
<div class="box">\[(e^u)' = u'\,e^u\]</div>
<div class="ex">\(f(x) = (x+1)e^{-x}\). Produit \(uv\) avec \(u = x+1\), \(v = e^{-x}\), \(v' = -e^{-x}\) :
\[f'(x) = e^{-x} - (x+1)e^{-x} = -x\,e^{-x}\]Comme \(e^{-x} > 0\), \(f'\) est du signe de \(-x\) : \(f\) croît sur \(]-\infty\,;0]\), décroît sur \([0\,;+\infty[\), maximum \(f(0) = 1\).</div>
<h4>6. Courbe</h4>
<ul><li>Elle passe par \((0\,;1)\) et \((1\,;e)\).</li><li>L'axe des abscisses est asymptote horizontale en \(-\infty\).</li><li>Tangente en \(0\) : \(y = x + 1\), et \(e^x \geq x + 1\) pour tout \(x\).</li><li>Les courbes de \(\ln\) et \(\exp\) sont symétriques par rapport à la droite \(y = x\).</li></ul>
<div class="exo"><p>Résoudre \(e^{3x-1} \geq e^{x+5}\).</p>
<details><summary>Voir la correction</summary><p>L'exponentielle est strictement croissante, donc \(3x - 1 \geq x + 5 \iff 2x \geq 6 \iff x \geq 3\).</p><p>\(S = [3\,;+\infty[\).</p></details></div>`},

'Tle|Mathématiques|4':{dur:24,html:R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Trouver une primitive</li><li>Calculer une intégrale et l'interpréter comme une aire</li><li>Utiliser l'intégration par parties</li></ul></div>
<h4>1. Primitives</h4>
<div class="def">\(F\) est une <b>primitive</b> de \(f\) sur un intervalle \(I\) si \(F' = f\) sur \(I\). Si \(F\) est une primitive, toutes les autres sont \(F + C\) (\(C\) constante).</div>
<table><tr><th>\(f(x)\)</th><th>Primitive \(F(x)\)</th></tr>
<tr><td>\(x^n\) (\(n \neq -1\))</td><td>\(\dfrac{x^{n+1}}{n+1}\)</td></tr>
<tr><td>\(\dfrac{1}{x}\) (\(x>0\))</td><td>\(\ln x\)</td></tr>
<tr><td>\(\dfrac{1}{x^2}\)</td><td>\(-\dfrac{1}{x}\)</td></tr>
<tr><td>\(\dfrac{1}{\sqrt{x}}\)</td><td>\(2\sqrt{x}\)</td></tr>
<tr><td>\(e^x\)</td><td>\(e^x\)</td></tr>
<tr><td>\(\cos x\) / \(\sin x\)</td><td>\(\sin x\) / \(-\cos x\)</td></tr></table>
<h4>2. Formes composées</h4>
<div class="box">\[u'\,u^n \to \frac{u^{n+1}}{n+1} \qquad \frac{u'}{u} \to \ln|u| \qquad \frac{u'}{\sqrt{u}} \to 2\sqrt{u} \qquad u'\,e^u \to e^u\]</div>
<div class="meth"><ol><li>Repérer une fonction \(u\) et sa dérivée \(u'\) dans l'expression.</li><li>Ajuster la constante si besoin : \(x\,e^{x^2} = \dfrac{1}{2} \times 2x\,e^{x^2}\).</li><li>Appliquer la formule correspondante, puis vérifier en dérivant.</li></ol></div>
<div class="ex">\(f(x) = \dfrac{2x}{x^2 + 1}\) est de la forme \(\dfrac{u'}{u}\) avec \(u = x^2 + 1 > 0\) : \(F(x) = \ln(x^2+1)\).</div>
<div class="ex">\(f(x) = x\,e^{x^2}\). Avec \(u = x^2\), \(u' = 2x\) : \(f = \dfrac{1}{2}u'e^u\), donc \(F(x) = \dfrac{1}{2}e^{x^2}\).</div>
<h4>3. Intégrale</h4>
<div class="def">Si \(F\) est une primitive de \(f\) continue sur \([a\,;b]\) : \[\int_a^b f(x)\,dx = \big[F(x)\big]_a^b = F(b) - F(a)\]</div>
<div class="ex">\[\int_1^e \frac{1}{x}\,dx = \big[\ln x\big]_1^e = \ln e - \ln 1 = 1\]</div>
<h4>4. Propriétés</h4>
<div class="box"><ul><li><b>Linéarité</b> : \(\displaystyle\int_a^b (\alpha f + \beta g) = \alpha\int_a^b f + \beta\int_a^b g\).</li>
<li><b>Chasles</b> : \(\displaystyle\int_a^b f = \int_a^c f + \int_c^b f\).</li>
<li><b>Positivité</b> : si \(f \geq 0\) sur \([a\,;b]\) (\(a \leq b\)), alors \(\displaystyle\int_a^b f \geq 0\).</li>
<li><b>Valeur moyenne</b> : \(\mu = \dfrac{1}{b-a}\displaystyle\int_a^b f(x)\,dx\).</li></ul></div>
<h4>5. Calcul d'aire</h4>
<ul><li>Si \(f \geq 0\) sur \([a\,;b]\), l'aire sous la courbe est \(\displaystyle\int_a^b f(x)\,dx\) unités d'aire (u.a.).</li>
<li>Aire entre deux courbes, avec \(f \geq g\) : \(\displaystyle\int_a^b \big[f(x) - g(x)\big]dx\).</li></ul>
<div class="warn">L'aire s'exprime en u.a. Si le repère a pour unités \(2\) cm et \(1\) cm, alors \(1\) u.a. \(= 2\) cm².</div>
<h4>6. Intégration par parties</h4>
<div class="box">\[\int_a^b u\,v'\,dx = \big[u\,v\big]_a^b - \int_a^b u'\,v\,dx\]</div>
<p>On choisit pour \(u\) la fonction qui se <b>simplifie en dérivant</b> (un polynôme, ou \(\ln x\)).</p>
<div class="ex">\(I = \displaystyle\int_0^1 x\,e^x\,dx\). On pose \(u = x\), \(v' = e^x\), donc \(u' = 1\), \(v = e^x\) :
\[\begin{aligned}I &= \big[x\,e^x\big]_0^1 - \int_0^1 e^x\,dx\\ &= e - \big[e^x\big]_0^1\\ &= e - (e - 1) = 1\end{aligned}\]</div>
<div class="exo"><p>Calculer \(J = \displaystyle\int_1^e \ln x\,dx\).</p>
<details><summary>Voir la correction</summary><p>On pose \(u = \ln x\), \(v' = 1\) : \(u' = \dfrac{1}{x}\), \(v = x\).</p>
\[\begin{aligned}J &= \big[x\ln x\big]_1^e - \int_1^e x \times \frac{1}{x}\,dx\\ &= (e - 0) - \big[x\big]_1^e\\ &= e - (e - 1) = 1\end{aligned}\]</details></div>`},

'Tle|Mathématiques|5':{dur:16,html:R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Résoudre \(y' = ay + b\)</li><li>Résoudre \(y'' + \omega^2 y = 0\) et \(y'' + ay' + by = 0\)</li><li>Trouver la solution qui vérifie des conditions initiales</li></ul></div>
<h4>1. Vocabulaire</h4>
<div class="def">Une <b>équation différentielle</b> relie une fonction inconnue \(y\) et ses dérivées. La <b>résoudre</b>, c'est trouver toutes les fonctions qui la vérifient.</div>
<h4>2. Équation \(y' = ay\)</h4>
<div class="box">Les solutions de \(y' = ay\) sont les fonctions \[y(x) = C\,e^{ax} \qquad (C \in \mathbb{R})\]</div>
<h4>3. Équation \(y' = ay + b\) (\(a \neq 0\))</h4>
<div class="box">\[y(x) = C\,e^{ax} - \frac{b}{a} \qquad (C \in \mathbb{R})\]La fonction constante \(-\dfrac{b}{a}\) est la solution particulière.</div>
<div class="ex">\(y' = 2y - 6\) avec \(y(0) = 5\). Solutions : \(y = C\,e^{2x} + 3\). Comme \(y(0) = C + 3 = 5\), on a \(C = 2\) : \(y(x) = 2e^{2x} + 3\).</div>
<h4>4. Équation \(y'' + \omega^2 y = 0\)</h4>
<div class="box">\[y(x) = A\cos(\omega x) + B\sin(\omega x) \qquad (A, B \in \mathbb{R})\]</div>
<p>C'est l'équation des <b>oscillations</b> (ressort, circuit LC) : on la retrouve en physique.</p>
<div class="ex">\(y'' + 4y = 0\), \(y(0) = 1\), \(y'(0) = 2\). Ici \(\omega = 2\) : \(y = A\cos 2x + B\sin 2x\).
<p>\(y(0) = A = 1\) ; \(y'(x) = -2A\sin 2x + 2B\cos 2x\), donc \(y'(0) = 2B = 2\), \(B = 1\).</p><p>\(y(x) = \cos 2x + \sin 2x\).</p></div>
<h4>5. Équation \(y'' + ay' + by = 0\)</h4>
<div class="meth"><ol><li>Écrire l'<b>équation caractéristique</b> \(r^2 + ar + b = 0\) et calculer \(\Delta\).</li>
<li>\(\Delta > 0\) (racines \(r_1, r_2\)) : \(y = A\,e^{r_1 x} + B\,e^{r_2 x}\).</li>
<li>\(\Delta = 0\) (racine double \(r\)) : \(y = (Ax + B)\,e^{rx}\).</li>
<li>\(\Delta < 0\) (racines \(\alpha \pm i\beta\)) : \(y = e^{\alpha x}\big(A\cos\beta x + B\sin\beta x\big)\).</li>
<li>Utiliser les conditions initiales pour trouver \(A\) et \(B\).</li></ol></div>
<div class="ex">\(y'' - 3y' + 2y = 0\) : \(r^2 - 3r + 2 = 0\) donne \(r = 1\) ou \(r = 2\). Donc \(y = A\,e^{x} + B\,e^{2x}\).</div>
<div class="warn">Ne pas oublier les deux constantes \(A\) et \(B\) pour une équation du second ordre : il faut <b>deux</b> conditions pour les trouver.</div>
<div class="exo"><p>Résoudre \(y'' + 2y' + y = 0\) avec \(y(0) = 1\) et \(y'(0) = 0\).</p>
<details><summary>Voir la correction</summary><p>\(r^2 + 2r + 1 = (r+1)^2 = 0\) : racine double \(r = -1\). Donc \(y = (Ax + B)e^{-x}\).</p><p>\(y(0) = B = 1\). \(y'(x) = \big(A - (Ax+B)\big)e^{-x}\), donc \(y'(0) = A - B = 0\) et \(A = 1\).</p><p>\(y(x) = (x + 1)\,e^{-x}\).</p></details></div>`},

'Tle|Mathématiques|6':{dur:22,html:R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Reconnaître et utiliser suites arithmétiques et géométriques</li><li>Démontrer par récurrence</li><li>Étudier la convergence d'une suite</li></ul></div>
<h4>1. Suites arithmétiques et géométriques</h4>
<table><tr><th></th><th>Arithmétique (raison \(r\))</th><th>Géométrique (raison \(q\))</th></tr>
<tr><td>Relation</td><td>\(u_{n+1} = u_n + r\)</td><td>\(u_{n+1} = q\,u_n\)</td></tr>
<tr><td>Terme général</td><td>\(u_n = u_0 + nr\)</td><td>\(u_n = u_0\,q^n\)</td></tr>
<tr><td>Somme</td><td>\(\dfrac{\text{nb de termes} \times (\text{1er} + \text{dernier})}{2}\)</td><td>\(\text{1er terme} \times \dfrac{1 - q^{\text{nb de termes}}}{1 - q}\)</td></tr></table>
<div class="ex">\(1 + 2 + 4 + \dots + 2^{9}\) : 10 termes, raison 2. Somme \(= 1 \times \dfrac{1 - 2^{10}}{1 - 2} = 1023\).</div>
<h4>2. Raisonnement par récurrence</h4>
<div class="meth"><ol><li><b>Initialisation</b> : vérifier que la propriété \(P(n_0)\) est vraie.</li><li><b>Hérédité</b> : supposer \(P(n)\) vraie pour un \(n \geq n_0\) et démontrer \(P(n+1)\).</li><li><b>Conclusion</b> : \(P(n)\) est vraie pour tout \(n \geq n_0\).</li></ol></div>
<div class="ex">\(u_0 = 1\), \(u_{n+1} = \dfrac{1}{2}u_n + 1\). Montrons que \(u_n \leq 2\) pour tout \(n\).
<p>Initialisation : \(u_0 = 1 \leq 2\).</p><p>Hérédité : si \(u_n \leq 2\), alors \(\dfrac{1}{2}u_n + 1 \leq \dfrac{1}{2}\times 2 + 1 = 2\), donc \(u_{n+1} \leq 2\).</p><p>Conclusion : \(u_n \leq 2\) pour tout \(n\).</p></div>
<h4>3. Sens de variation</h4>
<p>On étudie le signe de \(u_{n+1} - u_n\). Si \(u_n = f(n)\), on peut aussi étudier les variations de \(f\).</p>
<h4>4. Convergence</h4>
<div class="def">Une suite <b>converge</b> vers \(\ell\) si ses termes deviennent aussi proches que l'on veut de \(\ell\) à partir d'un certain rang. Sinon, elle <b>diverge</b>.</div>
<div class="box"><ul><li>Suite géométrique : si \(-1 < q < 1\), \(q^n \to 0\) ; si \(q > 1\), \(q^n \to +\infty\).</li>
<li>Toute suite <b>croissante et majorée</b> converge ; toute suite <b>décroissante et minorée</b> converge.</li>
<li>Si \(u_{n+1} = f(u_n)\) converge vers \(\ell\) et \(f\) est continue, alors \(\ell = f(\ell)\).</li></ul></div>
<h4>5. Suite auxiliaire (exercice type du bac)</h4>
<div class="meth"><ol><li>On pose \(v_n = u_n - \ell\) (souvent \(\ell\) est la solution de \(\ell = f(\ell)\)).</li><li>Montrer que \((v_n)\) est géométrique : calculer \(v_{n+1}\) en fonction de \(v_n\).</li><li>En déduire \(v_n\), puis \(u_n = v_n + \ell\).</li><li>En déduire la limite de \((u_n)\).</li></ol></div>
<div class="ex">Avec \(u_{n+1} = \dfrac{1}{2}u_n + 1\) et \(u_0 = 1\) : \(\ell = \dfrac{1}{2}\ell + 1\) donne \(\ell = 2\). On pose \(v_n = u_n - 2\).
\[v_{n+1} = \tfrac{1}{2}u_n + 1 - 2 = \tfrac{1}{2}(u_n - 2) = \tfrac{1}{2}v_n\]\((v_n)\) est géométrique de raison \(\frac{1}{2}\) et \(v_0 = -1\). Donc \(u_n = 2 - \left(\frac{1}{2}\right)^n \to 2\).</div>
<div class="exo"><p>\(u_n = 3 \times 0{,}8^n + 5\). Étudier la limite de \((u_n)\).</p>
<details><summary>Voir la correction</summary><p>\(-1 < 0{,}8 < 1\), donc \(0{,}8^n \to 0\). Par somme et produit, \(u_n \to 5\).</p></details></div>`},

'Tle|Mathématiques|7':{dur:24,html:R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Calculer avec les formes algébrique, trigonométrique et exponentielle</li><li>Résoudre des équations dans \(\mathbb{C}\)</li><li>Utiliser les complexes en géométrie</li></ul></div>
<h4>1. Forme algébrique</h4>
<div class="def">Tout nombre complexe s'écrit \(z = a + ib\) avec \(a, b\) réels et \(i^2 = -1\). \(a = \text{Re}(z)\) est la partie réelle, \(b = \text{Im}(z)\) la partie imaginaire.</div>
<div class="box">Conjugué : \(\bar z = a - ib\). Module : \(|z| = \sqrt{a^2 + b^2}\).\[z\,\bar z = a^2 + b^2 = |z|^2\]</div>
<div class="ex">Écrire \(\dfrac{1 + 2i}{1 - i}\) sous forme algébrique : on multiplie par le conjugué du dénominateur.
\[\begin{aligned}\frac{1+2i}{1-i} &= \frac{(1+2i)(1+i)}{(1-i)(1+i)} = \frac{1 + i + 2i + 2i^2}{1 + 1}\\ &= \frac{-1 + 3i}{2} = -\frac{1}{2} + \frac{3}{2}i\end{aligned}\]</div>
<h4>2. Forme trigonométrique et exponentielle</h4>
<div class="box">Si \(r = |z|\) et \(\theta = \arg(z)\) : \[z = r(\cos\theta + i\sin\theta) = r\,e^{i\theta}\]avec \(\cos\theta = \dfrac{a}{r}\) et \(\sin\theta = \dfrac{b}{r}\).</div>
<div class="ex">\(z = 1 + i\sqrt{3}\) : \(r = \sqrt{1 + 3} = 2\), \(\cos\theta = \frac{1}{2}\), \(\sin\theta = \frac{\sqrt 3}{2}\), donc \(\theta = \frac{\pi}{3}\) et \(z = 2\,e^{i\pi/3}\).</div>
<h4>3. Règles de calcul</h4>
<div class="box">\[|zz'| = |z|\,|z'| \qquad \arg(zz') = \arg z + \arg z' \;[2\pi]\]
\[\arg\frac{z}{z'} = \arg z - \arg z' \qquad (e^{i\theta})^n = e^{in\theta} \text{ (Moivre)}\]</div>
<p>Formules d'Euler : \(\cos\theta = \dfrac{e^{i\theta} + e^{-i\theta}}{2}\) et \(\sin\theta = \dfrac{e^{i\theta} - e^{-i\theta}}{2i}\).</p>
<h4>4. Équation du second degré</h4>
<div class="meth"><ol><li>Calculer \(\Delta = b^2 - 4ac\).</li><li>\(\Delta > 0\) : deux racines réelles. \(\Delta = 0\) : une racine double.</li><li>\(\Delta < 0\) : deux racines complexes conjuguées \(z = \dfrac{-b \pm i\sqrt{-\Delta}}{2a}\).</li></ol></div>
<div class="ex">\(z^2 - 2z + 5 = 0\) : \(\Delta = 4 - 20 = -16\), donc \(z = \dfrac{2 \pm 4i}{2} = 1 \pm 2i\).</div>
<h4>5. Complexes et géométrie</h4>
<div class="box"><ul><li>Distance : \(AB = |z_B - z_A|\).</li><li>Milieu de \([AB]\) : \(\dfrac{z_A + z_B}{2}\).</li><li>Angle : \(\big(\overrightarrow{AB}, \overrightarrow{AC}\big) = \arg\dfrac{z_C - z_A}{z_B - z_A}\).</li></ul></div>
<div class="meth"><b>Nature d'un triangle ABC</b> : calculer \(Z = \dfrac{z_C - z_A}{z_B - z_A}\).
<ul><li>\(|Z| = 1\) : triangle isocèle en \(A\).</li><li>\(Z\) imaginaire pur : triangle rectangle en \(A\).</li><li>\(Z = e^{\pm i\pi/3}\) : triangle équilatéral.</li><li>\(Z = \pm i\) : rectangle isocèle en \(A\).</li></ul></div>
<h4>6. Transformations</h4>
<table><tr><th>Écriture complexe</th><th>Transformation</th></tr>
<tr><td>\(z' = z + b\)</td><td>Translation de vecteur d'affixe \(b\)</td></tr>
<tr><td>\(z' - \omega = k(z - \omega)\), \(k\) réel</td><td>Homothétie de centre \(\Omega\), rapport \(k\)</td></tr>
<tr><td>\(z' - \omega = e^{i\theta}(z - \omega)\)</td><td>Rotation de centre \(\Omega\), angle \(\theta\)</td></tr>
<tr><td>\(z' = az + b\), \(a \neq 0\)</td><td>Similitude directe de rapport \(|a|\), d'angle \(\arg a\)</td></tr></table>
<div class="exo"><p>\(A(1)\), \(B(3 + 2i)\), \(C(-1 + 2i)\). Quelle est la nature du triangle \(ABC\) ?</p>
<details><summary>Voir la correction</summary><p>\(z_B - z_A = 2 + 2i\) et \(z_C - z_A = -2 + 2i\).</p>
\[\begin{aligned}Z &= \frac{-2+2i}{2+2i} = \frac{(-2+2i)(2-2i)}{(2+2i)(2-2i)}\\ &= \frac{-4 + 4i + 4i - 4i^2}{8} = \frac{8i}{8} = i\end{aligned}\]<p>\(Z = i\) : le triangle \(ABC\) est rectangle isocèle en \(A\).</p></details></div>`},

'Tle|Mathématiques|8':{dur:22,html:R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Dénombrer avec les listes, arrangements et combinaisons</li><li>Calculer des probabilités, y compris conditionnelles</li><li>Utiliser une variable aléatoire et la loi binomiale</li></ul></div>
<h4>1. Dénombrement</h4>
<table><tr><th>Situation</th><th>Ordre ?</th><th>Répétition ?</th><th>Nombre</th></tr>
<tr><td>\(p\)-listes</td><td>oui</td><td>oui</td><td>\(n^p\)</td></tr>
<tr><td>Arrangements</td><td>oui</td><td>non</td><td>\(A_n^p = \dfrac{n!}{(n-p)!}\)</td></tr>
<tr><td>Permutations</td><td>oui</td><td>non (\(p = n\))</td><td>\(n!\)</td></tr>
<tr><td>Combinaisons</td><td>non</td><td>non</td><td>\(C_n^p = \dfrac{n!}{p!\,(n-p)!}\)</td></tr></table>
<div class="meth"><b>Quel outil choisir ?</b> Tirages <b>successifs avec remise</b> : \(n^p\). Tirages <b>successifs sans remise</b> : \(A_n^p\). Tirages <b>simultanés</b> : \(C_n^p\).</div>
<div class="ex">Une urne contient 5 boules rouges et 3 vertes. On tire simultanément 3 boules. Nombre de tirages : \(C_8^3 = 56\). Tirages avec exactement 2 rouges : \(C_5^2 \times C_3^1 = 10 \times 3 = 30\).</div>
<h4>2. Probabilités</h4>
<div class="box">En situation d'équiprobabilité : \[P(A) = \frac{\text{nombre de cas favorables}}{\text{nombre de cas possibles}}\]\[P(\bar A) = 1 - P(A) \qquad P(A \cup B) = P(A) + P(B) - P(A \cap B)\]</div>
<div class="ex">Avec l'urne précédente : \(P(\text{exactement 2 rouges}) = \dfrac{30}{56} = \dfrac{15}{28}\).</div>
<h4>3. Probabilités conditionnelles</h4>
<div class="def">\(P_B(A) = \dfrac{P(A \cap B)}{P(B)}\) est la probabilité de \(A\) sachant que \(B\) est réalisé.</div>
<div class="box"><b>Formule des probabilités totales</b> : si \(B_1, \dots, B_n\) forment une partition, \[P(A) = P(B_1)P_{B_1}(A) + \dots + P(B_n)P_{B_n}(A)\]<b>Indépendance</b> : \(A\) et \(B\) sont indépendants si \(P(A \cap B) = P(A)\,P(B)\).</div>
<p>L'<b>arbre pondéré</b> est l'outil le plus sûr : on multiplie le long d'une branche, on additionne les branches qui mènent au même événement.</p>
<h4>4. Variable aléatoire</h4>
<div class="box">\[E(X) = \sum x_i\,p_i \qquad V(X) = \sum x_i^2\,p_i - E(X)^2 \qquad \sigma(X) = \sqrt{V(X)}\]</div>
<h4>5. Loi binomiale</h4>
<div class="def">On répète \(n\) fois, de façon indépendante, une épreuve à deux issues (succès de probabilité \(p\)). Le nombre \(X\) de succès suit la <b>loi binomiale</b> \(\mathcal{B}(n\,;p)\).</div>
<div class="box">\[P(X = k) = C_n^k\,p^k\,(1-p)^{n-k} \qquad E(X) = np \qquad V(X) = np(1-p)\]</div>
<div class="ex">On lance 4 fois une pièce équilibrée. \(P(X = 2) = C_4^2 \times 0{,}5^2 \times 0{,}5^2 = 6 \times \dfrac{1}{16} = \dfrac{3}{8}\).</div>
<div class="warn">« Au moins un succès » : passer par le contraire. \(P(X \geq 1) = 1 - P(X = 0) = 1 - (1-p)^n\).</div>
<div class="exo"><p>Un tireur atteint la cible avec la probabilité \(0{,}7\). Il tire 3 fois. Quelle est la probabilité qu'il atteigne la cible au moins une fois ?</p>
<details><summary>Voir la correction</summary><p>\(X\) suit \(\mathcal{B}(3\,;0{,}7)\). \(P(X \geq 1) = 1 - P(X = 0) = 1 - 0{,}3^3 = 1 - 0{,}027 = 0{,}973\).</p></details></div>`},

'Tle|Mathématiques|9':{dur:16,html:R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Représenter une série double (nuage de points)</li><li>Calculer covariance et coefficient de corrélation</li><li>Déterminer une droite de régression et faire une prévision</li></ul></div>
<h4>1. Nuage de points et point moyen</h4>
<p>Une série à deux variables est une liste de couples \((x_i\,;y_i)\). On la représente par un <b>nuage de points</b>.</p>
<div class="box">Point moyen : \(G(\bar x\,;\bar y)\) avec \(\bar x = \dfrac{1}{n}\sum x_i\) et \(\bar y = \dfrac{1}{n}\sum y_i\).</div>
<h4>2. Variance et covariance</h4>
<div class="box">\[V(x) = \frac{1}{n}\sum x_i^2 - \bar x^{\,2} \qquad \text{cov}(x,y) = \frac{1}{n}\sum x_i\,y_i - \bar x\,\bar y\]</div>
<h4>3. Coefficient de corrélation linéaire</h4>
<div class="box">\[r = \frac{\text{cov}(x,y)}{\sigma(x)\,\sigma(y)} \qquad -1 \leq r \leq 1\]</div>
<p>Plus \(|r|\) est proche de 1, plus le nuage est proche d'une droite. En pratique, si \(|r| \geq 0{,}87\), l'ajustement affine est justifié.</p>
<h4>4. Droites de régression (méthode des moindres carrés)</h4>
<div class="box">Droite de \(y\) en \(x\) : \(y = ax + b\) avec \[a = \frac{\text{cov}(x,y)}{V(x)} \qquad b = \bar y - a\,\bar x\]Droite de \(x\) en \(y\) : \(x = a'y + b'\) avec \(a' = \dfrac{\text{cov}(x,y)}{V(y)}\) et \(b' = \bar x - a'\bar y\).</div>
<p>Les deux droites passent par le point moyen \(G\).</p>
<div class="meth"><ol><li>Faire un tableau avec les colonnes \(x_i\), \(y_i\), \(x_i^2\), \(y_i^2\), \(x_i y_i\) et leurs sommes.</li><li>Calculer \(\bar x\), \(\bar y\), \(V(x)\), \(V(y)\), \(\text{cov}(x,y)\).</li><li>Calculer \(r\) et conclure sur la qualité de l'ajustement.</li><li>Écrire la droite de régression, puis l'utiliser pour une estimation.</li></ol></div>
<div class="ex">\(x\) : 1, 2, 3, 4 et \(y\) : 2, 4, 5, 7. On trouve \(\bar x = 2{,}5\), \(\bar y = 4{,}5\), \(V(x) = 1{,}25\) et \(\text{cov}(x,y) = \dfrac{2+8+15+28}{4} - 2{,}5\times 4{,}5 = 13{,}25 - 11{,}25 = 2\).
<p>\(a = \dfrac{2}{1{,}25} = 1{,}6\) et \(b = 4{,}5 - 1{,}6\times 2{,}5 = 0{,}5\). Droite : \(y = 1{,}6x + 0{,}5\). Pour \(x = 6\), on estime \(y \approx 10{,}1\).</p></div>
<div class="warn">Arrondir seulement le résultat final. Arrondir \(\bar x\) ou \(a\) trop tôt fausse les calculs suivants.</div>
<div class="exo"><p>Une série a \(\text{cov}(x,y) = 12\), \(\sigma(x) = 4\) et \(\sigma(y) = 3{,}2\). Calculer \(r\) et conclure.</p>
<details><summary>Voir la correction</summary><p>\(r = \dfrac{12}{4 \times 3{,}2} = \dfrac{12}{12{,}8} \approx 0{,}94\). \(|r| \geq 0{,}87\) : la corrélation linéaire est forte, un ajustement affine est justifié.</p></details></div>`},

'Tle|Mathématiques|10':{dur:12,html:R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Connaître le déroulement de l'épreuve de maths du bac</li><li>Gérer son temps et rédiger proprement</li><li>Éviter les erreurs qui coûtent des points</li></ul></div>
<h4>1. L'épreuve</h4>
<p>Le sujet comporte en général <b>deux exercices</b> (souvent nombres complexes ou probabilités, et suites ou statistiques) et un <b>problème</b> d'analyse (étude de fonction, intégrale, parfois suite ou équation différentielle). Le problème compte pour environ la moitié des points.</p>
<h4>2. Gérer son temps</h4>
<div class="meth"><ol><li><b>10 minutes</b> : lire tout le sujet, repérer les questions faciles.</li><li>Commencer par l'exercice où l'on est le plus à l'aise.</li><li>Ne pas rester bloqué : une question non trouvée peut être <b>admise</b> pour continuer (« D'après la question précédente… »).</li><li><b>15 minutes</b> à la fin : relire, vérifier les calculs et les signes.</li></ol></div>
<h4>3. Bien rédiger</h4>
<ul><li>Citer le <b>théorème</b> utilisé : TVI, théorème des gendarmes, Chasles, intégration par parties…</li><li>Vérifier les <b>hypothèses</b> : continuité, stricte monotonie, \(x > 0\) pour un \(\ln\).</li><li>Encadrer ou souligner chaque résultat final.</li><li>Écrire des phrases de conclusion : « Donc \(f\) est strictement croissante sur \(]0\,;+\infty[\). »</li></ul>
<h4>4. Les questions qui reviennent chaque année</h4>
<div class="box"><ul><li>Limites aux bornes et asymptotes.</li><li>Dérivée, signe de \(f'\), tableau de variations.</li><li>TVI : unique solution \(\alpha\) et encadrement.</li><li>Équation de la tangente.</li><li>Position de la courbe par rapport à une asymptote.</li><li>Calcul d'aire avec une intégrale (en u.a. puis en cm²).</li><li>Suite auxiliaire géométrique et limite.</li><li>Forme exponentielle d'un complexe, nature d'un triangle.</li><li>Arbre de probabilités et loi binomiale.</li></ul></div>
<h4>5. Erreurs fréquentes</h4>
<div class="warn"><ul><li>Oublier les conditions d'existence d'un \(\ln\) ou d'une racine.</li><li>Écrire \(\ln(a+b) = \ln a + \ln b\).</li><li>Conclure à l'unicité avec le TVI sans la stricte monotonie.</li><li>Oublier les unités pour une aire.</li><li>Arrondir trop tôt.</li></ul></div>
<h4>6. Méthode de révision</h4>
<p>Refais les annales des cinq dernières années en temps limité (4 heures). Après chaque sujet, note tes erreurs dans un carnet et relis-le avant l'examen. Utilise les quiz de Sunu Jàng pour vérifier chaque chapitre.</p>`}
}});
})();
