/* Sunu Jàng — Mathématiques série L (2nde L, 1ère L, Terminale L) : leçons complètes. */
(function(){const R=String.raw;
const D={lessons:{}};
const put=(k,arr)=>arr.forEach((h,i)=>{D.lessons[k+'|'+i]={dur:Math.max(8,Math.round(h.replace(/<[^>]+>/g,'').length/170)),html:h}});
const O=t=>`<div class="obj"><b>Dans ce chapitre</b><ul>${t.map(x=>`<li>${x}</li>`).join('')}</ul></div>`;
const X=(q,a)=>`<div class="exo"><p>${q}</p><details><summary>Voir la correction</summary>${a}</details></div>`;

put('2nde-L|Mathématiques',[
O(['Calculer avec les fractions','Utiliser les règles des puissances','Écrire un nombre en notation scientifique'])+R`<h4>1. Les fractions</h4>
<div class="box">\[\frac{a}{b}+\frac{c}{d}=\frac{ad+bc}{bd} \qquad \frac{a}{b}\times\frac{c}{d}=\frac{ac}{bd} \qquad \frac{a}{b}\div\frac{c}{d}=\frac{a}{b}\times\frac{d}{c}\]</div>
<div class="ex">\[\frac{2}{3}+\frac{1}{4}=\frac{8}{12}+\frac{3}{12}=\frac{11}{12}\]</div>
<h4>2. Les puissances</h4>
<div class="def">Pour \(n\) entier positif : \(a^n = a \times a \times \dots \times a\) (\(n\) facteurs). Par convention \(a^0=1\) et \(a^{-n}=\dfrac{1}{a^n}\) (\(a\neq0\)).</div>
<div class="box">\[a^m \times a^n = a^{m+n} \qquad \frac{a^m}{a^n}=a^{m-n} \qquad (a^m)^n=a^{mn} \qquad (ab)^n=a^n b^n\]</div>
<div class="ex">\(2^3\times2^4=2^7=128\) ; \(\dfrac{10^5}{10^2}=10^3=1\,000\) ; \(5^{-2}=\dfrac{1}{25}\).</div>
<h4>3. Notation scientifique</h4>
<div class="def">Tout nombre positif s'écrit \(a\times10^n\) avec \(1\le a<10\) et \(n\) entier.</div>
<div class="ex">La population du Sénégal (environ 18 000 000) \(=1{,}8\times10^7\). \(0{,}00045=4{,}5\times10^{-4}\).</div>
<div class="warn">\((-2)^2=4\) mais \(-2^2=-4\) : la puissance ne porte que sur ce qui est juste avant elle.</div>
`+X(R`Calculer \(A=\dfrac{3}{5}-\dfrac{1}{2}\times\dfrac{4}{5}\).`,R`<p>Priorité à la multiplication : \(\dfrac{1}{2}\times\dfrac{4}{5}=\dfrac{4}{10}=\dfrac{2}{5}\). Donc \(A=\dfrac{3}{5}-\dfrac{2}{5}=\dfrac{1}{5}\).</p>`)+X(R`Écrire \(B=\dfrac{3\times10^5\times4\times10^{-2}}{6\times10^{2}}\) en notation scientifique.`,R`<p>\(B=\dfrac{12}{6}\times10^{5-2-2}=2\times10^{1}=20\).</p>`),
O(['Calculer un pourcentage','Appliquer une hausse ou une baisse','Reconnaître une situation de proportionnalité'])+R`<h4>1. Prendre un pourcentage</h4>
<div class="box">\(t\,\%\) de \(N\) \(=\dfrac{t}{100}\times N\).</div>
<div class="ex">18 % de 50 000 F : \(0{,}18\times50\,000=9\,000\) F.</div>
<h4>2. Évolutions</h4>
<div class="box">Hausse de \(t\,\%\) : on multiplie par \(1+\dfrac{t}{100}\). Baisse de \(t\,\%\) : on multiplie par \(1-\dfrac{t}{100}\). Ce nombre est le <b>coefficient multiplicateur</b>.</div>
<div class="ex">Un pagne à 12 000 F est soldé de 25 % : \(12\,000\times0{,}75=9\,000\) F.<br>Un loyer de 80 000 F augmente de 5 % : \(80\,000\times1{,}05=84\,000\) F.</div>
<div class="warn">Une hausse de 20 % suivie d'une baisse de 20 % ne ramène pas au prix de départ : \(1{,}2\times0{,}8=0{,}96\), soit une baisse de 4 %.</div>
<h4>3. Proportionnalité</h4>
<div class="def">Deux grandeurs sont proportionnelles si l'on passe de l'une à l'autre en multipliant toujours par le même nombre (coefficient de proportionnalité).</div>
<div class="meth"><b>Produit en croix</b> : si \(\dfrac{a}{b}=\dfrac{c}{x}\), alors \(x=\dfrac{b\times c}{a}\).</div>
`+X(R`Un téléphone coûte 150 000 F TTC (TVA 18 %). Quel est son prix hors taxes ?`,R`<p>\(HT=\dfrac{150\,000}{1{,}18}\approx127\,119\) F.</p>`)+X('Un prix passe de 2 000 F à 2 300 F. Quel est le pourcentage de hausse ?',R`<p>\(\dfrac{2\,300-2\,000}{2\,000}\times100=15\,\%\).</p>`),
O(['Résoudre une équation du 1er degré','Résoudre une inéquation','Mettre un problème en équation'])+R`<h4>1. Équations</h4>
<div class="meth">On isole \(x\) : on peut ajouter ou soustraire le même nombre aux deux membres, multiplier ou diviser par le même nombre non nul.</div>
<div class="ex">\[3x-5=10 \iff 3x=15 \iff x=5\]</div>
<p>Équation produit : \(A\times B=0 \iff A=0\) ou \(B=0\). Exemple : \((x-2)(2x+1)=0\) donne \(x=2\) ou \(x=-\dfrac{1}{2}\).</p>
<h4>2. Inéquations</h4>
<div class="warn">Quand on multiplie ou divise par un nombre <b>négatif</b>, on <b>change le sens</b> de l'inégalité.</div>
<div class="ex">\[-2x+4>10 \iff -2x>6 \iff x<-3\]Ensemble des solutions : \(]-\infty\,;-3[\).</div>
<h4>3. Mettre en équation</h4>
<div class="meth"><ol><li>Choisir l'inconnue.</li><li>Traduire l'énoncé en équation.</li><li>Résoudre.</li><li>Vérifier et rédiger la réponse.</li></ol></div>
`+X(R`Résoudre \(5x+3=2x-9\).`,R`<p>\(3x=-12\), donc \(x=-4\).</p>`)+X('Awa a 3 ans de plus que Modou. Ensemble, ils ont 31 ans. Quel âge a Modou ?',R`<p>Soit \(x\) l'âge de Modou : \(x+(x+3)=31\), \(2x=28\), \(x=14\). Modou a 14 ans, Awa 17 ans.</p>`),
O(['Résoudre un système par substitution','Résoudre par combinaison','Résoudre un problème concret'])+R`<h4>1. Le système</h4>
<p>On cherche le couple \((x\,;y)\) qui vérifie deux équations en même temps.</p>
<div class="ex">\[\begin{cases}x+y=10\\ 2x+y=16\end{cases}\]</div>
<h4>2. Par substitution</h4>
<p>De la 1<sup>re</sup> : \(y=10-x\). On remplace : \(2x+10-x=16\), donc \(x=6\), puis \(y=4\).</p>
<h4>3. Par combinaison</h4>
<p>On soustrait la 1<sup>re</sup> équation à la 2<sup>e</sup> : \(x=6\). Puis \(y=10-6=4\).</p>
<div class="box">Solution : \((6\,;4)\). On vérifie toujours dans les <b>deux</b> équations.</div>
<div class="ex">Au marché, 2 kg d'oignons et 1 kg de pommes de terre coûtent 1 700 F ; 1 kg d'oignons et 3 kg de pommes de terre coûtent 2 100 F. Avec \(x\) le prix des oignons et \(y\) celui des pommes de terre :\[\begin{cases}2x+y=1\,700\\ x+3y=2\,100\end{cases}\]On trouve \(x=600\) F et \(y=500\) F.</div>
`+X(R`Résoudre \(\begin{cases}x-y=3\\ 3x+2y=19\end{cases}\)`,R`<p>\(x=y+3\) ; \(3(y+3)+2y=19\), \(5y=10\), \(y=2\), \(x=5\). Solution \((5\,;2)\).</p>`),
O(['Reconnaître une fonction affine','Calculer le coefficient directeur','Tracer la droite représentative'])+R`<h4>1. Définition</h4>
<div class="def">Une fonction affine s'écrit \(f(x)=ax+b\). \(a\) est le <b>coefficient directeur</b>, \(b\) l'<b>ordonnée à l'origine</b>. Si \(b=0\), \(f\) est linéaire (proportionnalité).</div>
<div class="fig"><svg viewBox="0 0 220 180" width="100%" style="max-width:280px" font-size="11" fill="currentColor"><line x1="20" y1="150" x2="210" y2="150" stroke="currentColor"/><line x1="60" y1="170" x2="60" y2="10" stroke="currentColor"/><line x1="30" y1="160" x2="200" y2="30" stroke="#1D6E5C" stroke-width="3"/><circle cx="60" cy="137" r="4"/><text x="66" y="134">(0 ; b)</text><text x="160" y="30" fill="#1D6E5C">y = ax + b</text></svg></div>
<h4>2. Calculer a et b</h4>
<div class="box">Si la droite passe par \(A(x_A\,;y_A)\) et \(B(x_B\,;y_B)\) : \[a=\frac{y_B-y_A}{x_B-x_A}\]puis \(b=y_A-a\,x_A\).</div>
<p>Si \(a>0\), la fonction est croissante ; si \(a<0\), décroissante ; si \(a=0\), constante.</p>
<div class="ex">Un taxi : 500 F de prise en charge + 300 F par km. \(f(x)=300x+500\). Pour 6 km : \(f(6)=2\,300\) F.</div>
`+X(R`Déterminer la fonction affine \(f\) telle que \(f(1)=3\) et \(f(4)=9\).`,R`<p>\(a=\dfrac{9-3}{4-1}=2\) ; \(b=3-2\times1=1\). Donc \(f(x)=2x+1\).</p>`),
O(['Organiser une série statistique','Calculer moyenne, médiane, mode','Lire un diagramme'])+R`<h4>1. Vocabulaire</h4>
<p>Population, individu, caractère, effectif \(n_i\), effectif total \(N\), fréquence \(f_i=\dfrac{n_i}{N}\).</p>
<h4>2. Paramètres</h4>
<div class="box">Moyenne : \(\bar{x}=\dfrac{n_1x_1+n_2x_2+\dots+n_px_p}{N}\)<br>Médiane : valeur qui partage la série ordonnée en deux moitiés.<br>Mode : valeur de plus grand effectif. Étendue : max − min.</div>
<div class="ex">Notes d'une classe :
<table><tr><th>Note</th><td>8</td><td>10</td><td>12</td><td>15</td></tr><tr><th>Effectif</th><td>4</td><td>6</td><td>7</td><td>3</td></tr></table>
\(N=20\) ; \(\bar{x}=\dfrac{32+60+84+45}{20}=11{,}05\). Mode : 12. Médiane : entre la 10<sup>e</sup> et la 11<sup>e</sup> valeur, soit \(\dfrac{10+12}{2}=11\).</div>
<p>Représentations : diagramme en bâtons, histogramme, diagramme circulaire (angle \(=f_i\times360°\)).</p>
`+X(R`Dans l'exemple ci-dessus, quelle fréquence d'élèves a au moins 12 ?`,R`<p>\(\dfrac{7+3}{20}=0{,}5\), soit 50 %.</p>`)
]);

put('1ère-L|Mathématiques',[
O(['Calculer le discriminant','Résoudre une équation du second degré','Factoriser et étudier le signe'])+R`<h4>1. Le trinôme</h4>
<div class="def">Un trinôme du second degré s'écrit \(f(x)=ax^2+bx+c\) avec \(a\neq0\). Sa courbe est une <b>parabole</b>.</div>
<h4>2. Le discriminant</h4>
<div class="box">\[\Delta=b^2-4ac\]<ul><li>\(\Delta>0\) : deux solutions \(x_1=\dfrac{-b-\sqrt{\Delta}}{2a}\) et \(x_2=\dfrac{-b+\sqrt{\Delta}}{2a}\)</li><li>\(\Delta=0\) : une solution \(x_0=-\dfrac{b}{2a}\)</li><li>\(\Delta<0\) : pas de solution réelle</li></ul></div>
<div class="ex">\(x^2-5x+6=0\) : \(\Delta=25-24=1\), donc \(x_1=\dfrac{5-1}{2}=2\) et \(x_2=\dfrac{5+1}{2}=3\).</div>
<h4>3. Factorisation et signe</h4>
<p>Si \(\Delta>0\) : \(ax^2+bx+c=a(x-x_1)(x-x_2)\). Le trinôme est du signe de \(a\) à l'extérieur des racines, du signe contraire entre les racines.</p>
<div class="fig"><svg viewBox="0 0 220 150" width="100%" style="max-width:260px" font-size="11" fill="currentColor"><line x1="10" y1="100" x2="210" y2="100" stroke="currentColor"/><path d="M30 20 Q110 190 190 20" fill="none" stroke="#1D6E5C" stroke-width="3"/><circle cx="74" cy="100" r="4"/><circle cx="146" cy="100" r="4"/><text x="64" y="118">x₁</text><text x="140" y="118">x₂</text><text x="160" y="40" fill="#1D6E5C">a &gt; 0</text></svg></div>
`+X(R`Résoudre \(2x^2+3x-2=0\).`,R`<p>\(\Delta=9+16=25\) ; \(x_1=\dfrac{-3-5}{4}=-2\), \(x_2=\dfrac{-3+5}{4}=\dfrac{1}{2}\).</p>`),
O(['Calculer une dérivée simple','Dresser un tableau de variation','Trouver un extremum'])+R`<h4>1. Dérivées usuelles</h4>
<table><tr><th>\(f(x)\)</th><td>\(k\)</td><td>\(x\)</td><td>\(x^2\)</td><td>\(x^3\)</td><td>\(x^n\)</td></tr><tr><th>\(f'(x)\)</th><td>\(0\)</td><td>\(1\)</td><td>\(2x\)</td><td>\(3x^2\)</td><td>\(nx^{n-1}\)</td></tr></table>
<p>\((u+v)'=u'+v'\) et \((ku)'=ku'\).</p>
<h4>2. Sens de variation</h4>
<div class="box">Si \(f'(x)>0\) sur un intervalle, \(f\) est <b>croissante</b> ; si \(f'(x)<0\), \(f\) est <b>décroissante</b>. Quand \(f'\) s'annule en changeant de signe, \(f\) admet un <b>extremum</b>.</div>
<div class="ex">\(f(x)=x^2-4x+1\) : \(f'(x)=2x-4\), qui s'annule en \(x=2\).
<table class="tv"><tr><th>\(x\)</th><td>\(-\infty\)</td><td></td><td>\(2\)</td><td></td><td>\(+\infty\)</td></tr><tr><th>\(f'(x)\)</th><td></td><td>\(-\)</td><td>\(0\)</td><td>\(+\)</td><td></td></tr><tr><th>\(f\)</th><td></td><td>↘</td><td>\(-3\)</td><td>↗</td><td></td></tr></table>
Minimum : \(f(2)=-3\).</div>
`+X(R`Étudier les variations de \(f(x)=-x^2+6x\).`,R`<p>\(f'(x)=-2x+6\), nulle en \(x=3\). \(f\) croissante sur \(]-\infty;3]\), décroissante sur \([3;+\infty[\). Maximum \(f(3)=9\).</p>`),
O(['Reconnaître une suite arithmétique','Calculer un terme','Calculer une somme'])+R`<h4>1. Définition</h4>
<div class="def">Une suite est arithmétique si l'on passe d'un terme au suivant en <b>ajoutant</b> toujours le même nombre \(r\), la <b>raison</b> : \(u_{n+1}=u_n+r\).</div>
<div class="box">\[u_n=u_0+nr \qquad u_n=u_p+(n-p)r\]\[S=u_0+u_1+\dots+u_n=(n+1)\times\frac{u_0+u_n}{2}\]</div>
<div class="ex">Un élève économise 500 F la 1<sup>re</sup> semaine, puis 100 F de plus chaque semaine : \(u_1=500\), \(r=100\). La 10<sup>e</sup> semaine : \(u_{10}=500+9\times100=1\,400\) F. Total sur 10 semaines : \(10\times\dfrac{500+1\,400}{2}=9\,500\) F.</div>
`+X(R`\((u_n)\) arithmétique, \(u_0=7\), \(r=-2\). Calculer \(u_{15}\).`,R`<p>\(u_{15}=7+15\times(-2)=-23\).</p>`),
O(['Reconnaître une suite géométrique','Calculer un terme et une somme','Modéliser une évolution en pourcentage'])+R`<h4>1. Définition</h4>
<div class="def">Une suite est géométrique si l'on passe d'un terme au suivant en <b>multipliant</b> toujours par le même nombre \(q\), la <b>raison</b> : \(u_{n+1}=q\,u_n\).</div>
<div class="box">\[u_n=u_0\times q^n \qquad S=u_0+\dots+u_n=u_0\times\frac{1-q^{n+1}}{1-q}\ (q\neq1)\]</div>
<div class="ex">Une ville de 100 000 habitants augmente de 3 % par an : \(q=1{,}03\). Dans 10 ans : \(100\,000\times1{,}03^{10}\approx134\,392\) habitants.</div>
<div class="warn">Une hausse de \(t\,\%\) par an donne une suite géométrique de raison \(1+\dfrac{t}{100}\), pas arithmétique.</div>
`+X(R`\(u_0=2\), \(q=3\). Calculer \(u_4\) et \(u_0+u_1+u_2+u_3+u_4\).`,R`<p>\(u_4=2\times81=162\) ; \(S=2\times\dfrac{1-3^5}{1-3}=2\times\dfrac{-242}{-2}=242\).</p>`),
O(['Calculer variance et écart-type','Interpréter la dispersion'])+R`<h4>1. La variance</h4>
<div class="box">\[V=\frac{\sum n_i(x_i-\bar{x})^2}{N}=\frac{\sum n_ix_i^2}{N}-\bar{x}^2 \qquad \sigma=\sqrt{V}\]</div>
<p>L'<b>écart-type</b> \(\sigma\) mesure la dispersion des valeurs autour de la moyenne : plus il est grand, plus les valeurs sont éloignées de la moyenne.</p>
<div class="ex">Notes : 8, 10, 12 avec effectifs 1, 2, 1. \(\bar{x}=10\). \(V=\dfrac{1\times4+2\times0+1\times4}{4}=2\), \(\sigma=\sqrt2\approx1{,}41\).</div>
<p>Deux classes ont la même moyenne, 11 ; l'écart-type 1,5 dans la classe A et 4 dans la classe B : la classe A est plus <b>homogène</b>.</p>
`+X(R`Valeurs 2, 4, 6, 8 (effectif 1 chacune). Calculer \(\bar{x}\) et \(\sigma\).`,R`<p>\(\bar{x}=5\) ; \(V=\dfrac{9+1+1+9}{4}=5\) ; \(\sigma=\sqrt5\approx2{,}24\).</p>`),
O(['Utiliser le principe multiplicatif','Calculer arrangements et combinaisons'])+R`<h4>1. Principe multiplicatif</h4>
<div class="box">Si un choix se fait en plusieurs étapes avec \(n_1\), \(n_2\), … possibilités, le nombre total est \(n_1\times n_2\times\dots\)</div>
<div class="ex">3 chemises et 4 pantalons : \(3\times4=12\) tenues possibles.</div>
<h4>2. Factorielle, arrangements, combinaisons</h4>
<div class="box">\(n!=n\times(n-1)\times\dots\times1\) (et \(0!=1\)).<br>Arrangements (ordre compte) : \(A_n^p=\dfrac{n!}{(n-p)!}\).<br>Combinaisons (ordre ne compte pas) : \(C_n^p=\dfrac{n!}{p!\,(n-p)!}\).</div>
<div class="ex">Élire un président et un secrétaire parmi 10 élèves : \(A_{10}^2=90\). Choisir 2 délégués parmi 10 : \(C_{10}^2=45\).</div>
`+X('Combien de codes de 4 chiffres (de 0 à 9) existe-t-il ?',R`<p>\(10^4=10\,000\) codes.</p>`)+X('De combien de façons choisir 3 livres parmi 7 ?',R`<p>\(C_7^3=\dfrac{7\times6\times5}{3\times2\times1}=35\).</p>`)
]);

put('Tle-L|Mathématiques',[
O(['Utiliser les suites en finance','Calculer intérêts simples et composés'])+R`<h4>1. Intérêts simples</h4>
<div class="box">Capital \(C_0\), taux annuel \(t\), durée \(n\) années : \(I=C_0\times t\times n\) et \(C_n=C_0(1+nt)\) → suite <b>arithmétique</b>.</div>
<h4>2. Intérêts composés</h4>
<div class="box">Les intérêts s'ajoutent au capital chaque année : \(C_n=C_0(1+t)^n\) → suite <b>géométrique</b> de raison \(1+t\).</div>
<div class="ex">500 000 F placés à 4 % :<br>Intérêts simples, 5 ans : \(500\,000\times(1+5\times0{,}04)=600\,000\) F.<br>Intérêts composés, 5 ans : \(500\,000\times1{,}04^5\approx608\,326\) F.</div>
<div class="meth">Pour trouver au bout de combien d'années le capital double : on cherche \(n\) tel que \((1+t)^n\ge2\) (à la calculatrice ou avec ln).</div>
`+X(R`Un capital de 200 000 F placé à intérêts composés à 5 %. Quel capital après 3 ans ?`,R`<p>\(200\,000\times1{,}05^3=231\,525\) F.</p>`),
O(['Calculer une limite simple','Dériver et étudier une fonction','Écrire une tangente'])+R`<h4>1. Limites</h4>
<p>En \(+\infty\), un polynôme a la limite de son terme de plus haut degré : \(\lim_{x\to+\infty}(2x^3-x+5)=\lim_{x\to+\infty}2x^3=+\infty\).</p>
<p>\(\lim_{x\to+\infty}\dfrac{1}{x}=0\). Pour une fonction rationnelle, on garde le quotient des termes de plus haut degré.</p>
<h4>2. Dérivées</h4>
<div class="box">\((uv)'=u'v+uv'\) \(\quad\left(\dfrac{u}{v}\right)'=\dfrac{u'v-uv'}{v^2}\) \(\quad\left(\dfrac{1}{x}\right)'=-\dfrac{1}{x^2}\)</div>
<h4>3. Tangente</h4>
<div class="box">Équation de la tangente en \(a\) : \(y=f'(a)(x-a)+f(a)\).</div>
<div class="ex">\(f(x)=x^2+1\) en \(a=1\) : \(f(1)=2\), \(f'(1)=2\), tangente \(y=2(x-1)+2=2x\).</div>
`+X(R`Calculer \(\displaystyle\lim_{x\to+\infty}\frac{3x^2+1}{x^2-4}\).`,R`<p>On garde \(\dfrac{3x^2}{x^2}=3\) : la limite vaut <b>3</b>.</p>`),
O(['Connaître les propriétés de ln','Résoudre des équations avec ln'])+R`<h4>1. Définition</h4>
<div class="def">La fonction logarithme népérien, notée \(\ln\), est définie sur \(]0\,;+\infty[\), avec \(\ln1=0\), \(\ln e=1\) (\(e\approx2{,}718\)) et \((\ln x)'=\dfrac{1}{x}\).</div>
<div class="box">\[\ln(ab)=\ln a+\ln b \qquad \ln\frac{a}{b}=\ln a-\ln b \qquad \ln(a^n)=n\ln a\]</div>
<p>ln est strictement croissante : \(\ln a<\ln b\iff a<b\). \(\lim_{x\to0^+}\ln x=-\infty\), \(\lim_{x\to+\infty}\ln x=+\infty\).</p>
<div class="ex">Doubler un capital à 4 % : \(1{,}04^n=2\iff n\ln1{,}04=\ln2\iff n=\dfrac{\ln2}{\ln1{,}04}\approx17{,}7\). Il faut 18 ans.</div>
<div class="warn">\(\ln(a+b)\neq\ln a+\ln b\) ! Et \(\ln x\) n'existe pas pour \(x\le0\).</div>
`+X(R`Résoudre \(\ln(2x-1)=0\).`,R`<p>\(2x-1=1\), donc \(x=1\) (et on vérifie \(2x-1>0\)).</p>`),
O(['Connaître les propriétés de exp','Résoudre des équations avec exp'])+R`<h4>1. Définition</h4>
<div class="def">La fonction exponentielle \(x\mapsto e^x\) est définie sur \(\mathbb{R}\), toujours <b>strictement positive</b>, avec \(e^0=1\) et \((e^x)'=e^x\).</div>
<div class="box">\[e^{a+b}=e^a\,e^b \qquad e^{-a}=\frac{1}{e^a} \qquad \ln(e^x)=x \qquad e^{\ln x}=x\ (x>0)\]</div>
<p>\(\lim_{x\to-\infty}e^x=0\) et \(\lim_{x\to+\infty}e^x=+\infty\). exp est strictement croissante.</p>
<div class="ex">\(e^{2x}=5\iff2x=\ln5\iff x=\dfrac{\ln5}{2}\approx0{,}80\).</div>
`+X(R`Résoudre \(e^{x+1}=e^{3}\).`,R`<p>\(x+1=3\), donc \(x=2\).</p>`),
O(['Représenter un nuage de points','Calculer le point moyen et la droite d\'ajustement'])+R`<h4>1. Nuage de points</h4>
<p>Pour une série double \((x_i\,;y_i)\), on place les points dans un repère. Le <b>point moyen</b> est \(G(\bar{x}\,;\bar{y})\).</p>
<h4>2. Ajustement affine (méthode de Mayer)</h4>
<div class="meth"><ol><li>Séparer le nuage en deux groupes (valeurs de \(x\) ordonnées).</li><li>Calculer les points moyens \(G_1\) et \(G_2\).</li><li>La droite \((G_1G_2)\) est la droite d'ajustement.</li></ol></div>
<p>On peut aussi utiliser la droite des moindres carrés : \(a=\dfrac{\text{cov}(x,y)}{V(x)}\), \(b=\bar{y}-a\bar{x}\), avec \(\text{cov}(x,y)=\dfrac{\sum x_iy_i}{N}-\bar{x}\bar{y}\).</p>
<div class="ex">Années 1, 2, 3, 4 ; ventes 10, 14, 17, 21. \(G_1(1{,}5\,;12)\), \(G_2(3{,}5\,;19)\). Pente \(=\dfrac{19-12}{2}=3{,}5\) ; droite \(y=3{,}5x+6{,}75\). Prévision année 6 : \(27{,}75\).</div>
`+X(R`Calculer le point moyen de la série \(x\) : 2, 4, 6 ; \(y\) : 5, 9, 13.`,R`<p>\(G(4\,;9)\).</p>`),
O(['Calculer une probabilité','Utiliser les événements contraires et la réunion'])+R`<h4>1. Vocabulaire</h4>
<p>Expérience aléatoire, univers \(\Omega\), événement, issue. En cas d'<b>équiprobabilité</b> :</p>
<div class="box">\[P(A)=\frac{\text{nombre de cas favorables}}{\text{nombre de cas possibles}}\]\(P(\bar{A})=1-P(A)\) et \(P(A\cup B)=P(A)+P(B)-P(A\cap B)\).</div>
<div class="ex">On tire une carte dans un jeu de 32 cartes. \(P(\text{as})=\dfrac{4}{32}=\dfrac18\). \(P(\text{pas un as})=\dfrac78\).</div>
<p>Pour des tirages de plusieurs objets, on compte avec les combinaisons : tirer 2 boules parmi 5 → \(C_5^2=10\) cas possibles.</p>
`+X('Une urne contient 3 boules rouges et 2 vertes. On tire 2 boules simultanément. Probabilité d\'avoir 2 rouges ?',R`<p>\(\dfrac{C_3^2}{C_5^2}=\dfrac{3}{10}\).</p>`),
O(['Organiser ses révisions','Gérer son temps le jour de l\'épreuve'])+R`<h4>1. L'épreuve de maths en série L</h4>
<p>Le sujet comporte généralement des exercices sur les <b>suites</b> (souvent financières), les <b>fonctions</b> (étude, ln, exp), les <b>statistiques</b> et les <b>probabilités</b>.</p>
<h4>2. Méthode</h4>
<div class="meth"><ol><li>Lire tout le sujet (5 min) et commencer par l'exercice le mieux maîtrisé.</li><li>Recopier les questions faciles d'abord : chaque point compte.</li><li>Rédiger : formule → remplacement → résultat avec unité.</li><li>Garder 10 minutes pour relire.</li></ol></div>
<h4>3. Formules à connaître par cœur</h4>
<div class="box">\(u_n=u_0+nr\) ; \(u_n=u_0q^n\) ; \(\Delta=b^2-4ac\) ; \((\ln x)'=\dfrac1x\) ; \((e^x)'=e^x\) ; \(P(\bar A)=1-P(A)\) ; \(C_n^p=\dfrac{n!}{p!(n-p)!}\).</div>
<div class="warn">Ne jamais laisser une question vide : une démarche juste rapporte des points même si le résultat final est faux.</div>
`+X('Un sujet propose une suite géométrique et une étude de fonction. Par où commencer ?','<p>Par l\'exercice que tu maîtrises le mieux. Souvent la suite est plus rapide : sécurise ces points avant l\'étude de fonction.</p>')
]);

(window.SJ_CONTENT=window.SJ_CONTENT||[]).push(D);
})();
