/* Sunu Jàng — 6e, 5e, 4e · Mathématiques : leçons avec formules mises en forme (KaTeX).
   Remplace la version texte des leçons de moyen-base.js. */
(function(){const R=String.raw;
(window.SJ_CONTENT=window.SJ_CONTENT||[]).push({lessons:{
'6e|Mathématiques|0':{dur:6,html:R`<p>Un nombre décimal s'écrit avec une virgule. Dans \(25{,}307\) : 2 dizaines, 5 unités, 3 dixièmes, 0 centième et 7 millièmes.</p>
<table class="table"><tr><th>Dizaines</th><th>Unités</th><th>,</th><th>Dixièmes</th><th>Centièmes</th><th>Millièmes</th></tr><tr><td>2</td><td>5</td><td>,</td><td>3</td><td>0</td><td>7</td></tr></table>
<h4>Comparer</h4>
<p>On compare d'abord les parties entières, puis les chiffres après la virgule, rang par rang : \(4{,}7 > 4{,}65\) car 7 dixièmes \(>\) 6 dixièmes.</p>
<h4>Arrondir</h4>
<div class="ex">Au dixième : \(3{,}46 \approx 3{,}5\) (le chiffre suivant, 6, est supérieur ou égal à 5).<br>À l'unité : \(12{,}38 \approx 12\).</div>
<div class="box">Ajouter des zéros à droite de la partie décimale ne change pas le nombre : \(2{,}5 = 2{,}50 = 2{,}500\).</div>`},
'6e|Mathématiques|1':{dur:6,html:R`<ul><li><b>Addition et soustraction</b> : on aligne les virgules.</li><li><b>Multiplication</b> : on multiplie sans les virgules, puis on place autant de chiffres après la virgule qu'il y en a au total dans les facteurs.</li></ul>
<div class="ex">\(2{,}4 \times 1{,}5\) : \(24 \times 15 = 360\), deux chiffres après la virgule, donc \(3{,}60\).</div>
<div class="box">Multiplier par 10, 100, 1 000 : la virgule avance de 1, 2, 3 rangs vers la droite.<br>Multiplier par 0,1 : elle recule d'un rang. \(\ 45{,}2 \times 0{,}1 = 4{,}52\)</div>
<h4>Division euclidienne</h4>
<div class="box">\[a = b \times q + r \quad\text{avec}\quad r < b\]\(a\) : dividende, \(b\) : diviseur, \(q\) : quotient, \(r\) : reste.</div>
<div class="ex">\(125 = 12 \times 10 + 5\) : le quotient est 10 et le reste 5.</div>`},
'6e|Mathématiques|2':{dur:6,html:R`<p>\(12 = 3 \times 4\) : 12 est un <b>multiple</b> de 3, et 3 est un <b>diviseur</b> de 12.</p>
<table class="table"><tr><th>Divisible par</th><th>Si…</th></tr><tr><td>2</td><td>le chiffre des unités est pair</td></tr><tr><td>3</td><td>la somme des chiffres est divisible par 3</td></tr><tr><td>5</td><td>il se termine par 0 ou 5</td></tr><tr><td>9</td><td>la somme des chiffres est divisible par 9</td></tr><tr><td>10</td><td>il se termine par 0</td></tr></table>
<div class="ex">\(231\) : \(2 + 3 + 1 = 6\), divisible par 3, donc \(231\) est divisible par 3 (\(231 = 3 \times 77\)).</div>
<div class="box">Un nombre <b>premier</b> n'a que deux diviseurs : 1 et lui-même. Les premiers : 2, 3, 5, 7, 11, 13, 17, 19…</div>`},
'6e|Mathématiques|3':{dur:6,html:R`<p>Dans la fraction \(\dfrac{a}{b}\), \(a\) est le <b>numérateur</b> et \(b\) le <b>dénominateur</b> (\(b \ne 0\)).</p>
<div class="box">\[\frac{a}{b} = \frac{a \times k}{b \times k} \qquad \frac{a}{b} = a \div b\]</div>
<div class="ex">Simplifier : \(\dfrac{12}{18} = \dfrac{12 \div 6}{18 \div 6} = \dfrac{2}{3}\)<br>Écriture décimale : \(\dfrac{3}{4} = 3 \div 4 = 0{,}75\)</div>
<h4>Prendre une fraction d'une quantité</h4>
<div class="ex">\[\frac{3}{4} \text{ de } 200 = 200 \div 4 \times 3 = 150\]</div>`},
'6e|Mathématiques|4':{dur:5,html:R`<ul><li><b>Droite</b> \((AB)\) : illimitée des deux côtés.</li><li><b>Demi-droite</b> \([AB)\) : commence en \(A\) et passe par \(B\).</li><li><b>Segment</b> \([AB]\) : limité par \(A\) et \(B\) ; sa longueur se note \(AB\).</li></ul>
<p>Deux droites peuvent être <b>parallèles</b> (\(\parallel\)), <b>sécantes</b>, ou <b>perpendiculaires</b> (\(\perp\)) si elles se coupent à angle droit.</p>
<h4>Le cercle</h4>
<p>Cercle de centre \(O\) et de rayon \(r\) : tous ses points sont à la distance \(r\) de \(O\). Diamètre \(= 2 \times\) rayon.</p>
<div class="box">La <b>médiatrice</b> d'un segment est la droite perpendiculaire qui passe par son milieu. Tout point de la médiatrice est à égale distance des extrémités du segment.</div>`},
'6e|Mathématiques|5':{dur:5,html:R`<p>On mesure un angle en degrés avec le <b>rapporteur</b>.</p>
<table class="table"><tr><th>Angle</th><th>Mesure</th></tr><tr><td>Aigu</td><td>entre \(0^\circ\) et \(90^\circ\)</td></tr><tr><td>Droit</td><td>\(90^\circ\)</td></tr><tr><td>Obtus</td><td>entre \(90^\circ\) et \(180^\circ\)</td></tr><tr><td>Plat</td><td>\(180^\circ\)</td></tr></table>
<p>La <b>bissectrice</b> partage un angle en deux angles égaux.</p>
<div class="box">Dans un triangle, la somme des angles vaut \(180^\circ\).</div>
<div class="ex">Si \(\widehat{A} = 50^\circ\) et \(\widehat{B} = 70^\circ\), alors \(\widehat{C} = 180^\circ - 50^\circ - 70^\circ = 60^\circ\).</div>`},
'6e|Mathématiques|6':{dur:5,html:R`<p>Deux figures sont <b>symétriques</b> par rapport à une droite (l'axe) si elles se superposent par pliage le long de cet axe.</p>
<div class="box">Le symétrique d'un point \(A\) est le point \(A'\) tel que l'axe soit la médiatrice de \([AA']\).<br>La symétrie conserve les longueurs, les angles et les aires.</div>
<div class="ex">Le drapeau du Sénégal a un axe de symétrie vertical, qui passe par le centre de l'étoile.</div>`},
'6e|Mathématiques|7':{dur:6,html:R`<table class="table"><tr><th>Figure</th><th>Périmètre</th><th>Aire</th></tr><tr><td>Carré de côté \(c\)</td><td>\(4c\)</td><td>\(c^2\)</td></tr><tr><td>Rectangle</td><td>\(2(L + \ell)\)</td><td>\(L \times \ell\)</td></tr><tr><td>Triangle</td><td>somme des côtés</td><td>\(\dfrac{b \times h}{2}\)</td></tr><tr><td>Cercle / disque</td><td>\(2\pi r\)</td><td>\(\pi r^2\)</td></tr></table>
<div class="ex">Disque de rayon 5 cm : \(\mathcal{A} = \pi \times 5^2 \approx 3{,}14 \times 25 = 78{,}5\ \text{cm}^2\).<br>Périmètre du cercle : \(2 \times 3{,}14 \times 5 = 31{,}4\) cm.</div>`},
'6e|Mathématiques|8':{dur:5,html:R`<p>Un tableau est de <b>proportionnalité</b> si l'on passe d'une ligne à l'autre en multipliant toujours par le même nombre : le <b>coefficient de proportionnalité</b>.</p>
<div class="box">\[t\,\%\ \text{de}\ A = A \times \frac{t}{100}\]</div>
<div class="ex">Remise de 20 % sur 5 000 F : \(5000 \times \dfrac{20}{100} = 1000\) F. On paie \(5000 - 1000 = 4000\) F.</div>`},
'5e|Mathématiques|0':{dur:6,html:R`<p>Les nombres relatifs sont positifs ou négatifs : \(-5\), \(+3\), \(0\). On les place sur une droite graduée.</p>
<div class="box"><b>Même signe</b> : on garde le signe et on additionne les distances à zéro.<br><b>Signes contraires</b> : on garde le signe du plus éloigné de zéro et on soustrait.<br><b>Soustraire</b>, c'est ajouter l'opposé : \(a - b = a + (-b)\).</div>
<div class="ex">\[(-3) + (-4) = -7 \qquad (-7) + (+2) = -5 \qquad 3 - (-2) = 3 + 2 = 5\]</div>`},
'5e|Mathématiques|1':{dur:6,html:R`<div class="box">\[\frac{a}{b} + \frac{c}{b} = \frac{a + c}{b} \qquad \frac{a}{b} \times \frac{c}{d} = \frac{a \times c}{b \times d} \qquad \frac{a}{b} \div \frac{c}{d} = \frac{a}{b} \times \frac{d}{c}\]</div>
<div class="ex">\[\frac{1}{4} + \frac{2}{3} = \frac{3}{12} + \frac{8}{12} = \frac{11}{12}\]\[\frac{2}{3} \times \frac{5}{7} = \frac{10}{21} \qquad \frac{2}{3} \div \frac{4}{5} = \frac{2}{3} \times \frac{5}{4} = \frac{10}{12} = \frac{5}{6}\]</div>
<p>Pour additionner, on met d'abord les fractions au <b>même dénominateur</b>.</p>`},
'5e|Mathématiques|2':{dur:5,html:R`<div class="box">Ordre des calculs : parenthèses, puis puissances, puis \(\times\) et \(\div\), puis \(+\) et \(-\).</div>
<div class="ex">\[5 + 3 \times 4 = 5 + 12 = 17 \qquad (5 + 3) \times 4 = 8 \times 4 = 32\]</div>
<p>Une expression littérale contient des lettres. Pour \(x = 2\) : \(3x + 1 = 3 \times 2 + 1 = 7\).</p>`},
'5e|Mathématiques|3':{dur:5,html:R`<p>Résoudre une équation, c'est trouver la valeur de l'inconnue qui rend l'égalité vraie.</p>
<div class="ex">\[x + 7 = 15 \iff x = 8\]\[3x = 21 \iff x = 7\]\[2x - 5 = 9 \iff 2x = 14 \iff x = 7\]</div>
<div class="box">On vérifie toujours en remplaçant : \(2 \times 7 - 5 = 9\). C'est juste.</div>`},
'5e|Mathématiques|4':{dur:6,html:R`<table class="table"><tr><th>Droites</th><th>Point de concours</th></tr><tr><td>Médiatrices</td><td>centre du cercle circonscrit</td></tr><tr><td>Hauteurs</td><td>orthocentre</td></tr><tr><td>Médianes</td><td>centre de gravité</td></tr><tr><td>Bissectrices</td><td>centre du cercle inscrit</td></tr></table>
<div class="box">Inégalité triangulaire : dans un triangle \(ABC\), \(AB < AC + CB\). Chaque côté est plus petit que la somme des deux autres.</div>
<div class="ex">Peut-on construire un triangle de côtés 3, 4 et 8 cm ? Non, car \(8 > 3 + 4\).</div>`},
'5e|Mathématiques|5':{dur:5,html:R`<p>Un <b>parallélogramme</b> a ses côtés opposés parallèles.</p>
<div class="box">Ses côtés opposés sont de même longueur, ses angles opposés sont égaux, et ses diagonales se coupent en leur milieu.</div>
<ul><li><b>Rectangle</b> : parallélogramme avec un angle droit ; ses diagonales ont la même longueur.</li><li><b>Losange</b> : parallélogramme avec deux côtés consécutifs égaux ; ses diagonales sont perpendiculaires.</li><li><b>Carré</b> : à la fois rectangle et losange.</li></ul>`},
'5e|Mathématiques|6':{dur:5,html:R`<div class="box">Le symétrique de \(A\) par rapport au point \(O\) est le point \(A'\) tel que \(O\) soit le milieu de \([AA']\).</div>
<ul><li>Une droite a pour symétrique une droite parallèle.</li><li>Les longueurs, les angles et les aires sont conservés.</li><li>Le parallélogramme a un centre de symétrie : le point d'intersection de ses diagonales.</li></ul>`},
'5e|Mathématiques|7':{dur:5,html:R`<div class="box">Prisme droit et cylindre : \(V = \mathcal{B} \times h\) (aire de la base \(\times\) hauteur).<br>Cylindre : \(V = \pi r^2 h\) et aire latérale \(= 2\pi r h\).</div>
<div class="ex">Bidon cylindrique de rayon 10 cm et de hauteur 30 cm :\[V = 3{,}14 \times 10^2 \times 30 = 9\,420\ \text{cm}^3 \approx 9{,}4\ \text{L}\]</div>
<p>Rappel : \(1\ \text{L} = 1\ \text{dm}^3 = 1\,000\ \text{cm}^3\).</p>`},
'5e|Mathématiques|8':{dur:5,html:R`<div class="box">\[\text{fréquence} = \frac{\text{effectif}}{\text{effectif total}} \qquad \text{moyenne} = \frac{\text{somme des valeurs}}{\text{nombre de valeurs}}\]</div>
<div class="ex">Notes \(12, 8, 15, 13\) : \(\dfrac{12 + 8 + 15 + 13}{4} = \dfrac{48}{4} = 12\).</div>
<p>Représentations : diagramme en bâtons, diagramme circulaire (angle \(=\) fréquence \(\times 360^\circ\)).</p>`},
'4e|Mathématiques|0':{dur:6,html:R`<div class="box">\[a^n = \underbrace{a \times a \times \dots \times a}_{n\ \text{facteurs}} \qquad a^0 = 1 \qquad a^{-n} = \frac{1}{a^n}\]\[a^m \times a^n = a^{m+n} \qquad \frac{a^m}{a^n} = a^{m-n} \qquad \left(a^m\right)^n = a^{mn} \qquad (ab)^n = a^n b^n\]</div>
<h4>Écriture scientifique</h4>
<p>Un nombre s'écrit \(a \times 10^n\) avec \(1 \le a < 10\).</p>
<div class="ex">\[45\,000 = 4{,}5 \times 10^4 \qquad 0{,}003 = 3 \times 10^{-3} \qquad 2^3 \times 2^4 = 2^7 = 128\]</div>`},
'4e|Mathématiques|1':{dur:6,html:R`<ul><li><b>Réduire</b> : \(3x + 5x - 2 = 8x - 2\).</li><li><b>Distributivité</b> : \(k(a + b) = ka + kb\).</li><li><b>Double distributivité</b> : \((a + b)(c + d) = ac + ad + bc + bd\).</li><li><b>Parenthèses précédées de \(-\)</b> : on change tous les signes.</li></ul>
<div class="ex">\[3(2x - 4) = 6x - 12\]\[(x + 2)(x + 3) = x^2 + 3x + 2x + 6 = x^2 + 5x + 6\]\[-(x - 3) = -x + 3\]</div>`},
'4e|Mathématiques|2':{dur:6,html:R`<div class="ex">\[5x - 3 = 2x + 9 \iff 3x = 12 \iff x = 4\]</div>
<div class="box">Inéquation : même méthode, mais on <b>change le sens</b> quand on multiplie ou divise par un nombre négatif.</div>
<div class="ex">\[-3x > 6 \iff x < -2\]</div>`},
'4e|Mathématiques|3':{dur:7,html:R`<div class="box">Si \(ABC\) est rectangle en \(A\), alors \[BC^2 = AB^2 + AC^2\]</div>
<div class="ex">\(AB = 6\) cm, \(AC = 8\) cm : \(BC^2 = 36 + 64 = 100\), donc \(BC = \sqrt{100} = 10\) cm.</div>
<h4>Réciproque et contraposée</h4>
<p><b>Réciproque</b> : si \(BC^2 = AB^2 + AC^2\), alors le triangle est rectangle en \(A\).<br><b>Contraposée</b> : si \(BC^2 \ne AB^2 + AC^2\), le triangle n'est pas rectangle.</p>
<div class="box">Triplets utiles : \((3, 4, 5)\), \((5, 12, 13)\), \((6, 8, 10)\).</div>`},
'4e|Mathématiques|4':{dur:5,html:R`<ul><li>Dans un triangle rectangle, le milieu de l'hypoténuse est le centre du cercle circonscrit : la médiane relative à l'hypoténuse mesure la moitié de l'hypoténuse.</li><li>Réciproquement, un triangle inscrit dans un cercle dont un côté est un diamètre est rectangle.</li></ul>
<div class="box">Droite des milieux : la droite qui joint les milieux de deux côtés est parallèle au troisième côté, et le segment mesure la moitié de ce côté.</div>
<div class="ex">\(I\) et \(J\) sont les milieux de \([AB]\) et \([AC]\), avec \(BC = 8\) cm : \((IJ) \parallel (BC)\) et \(IJ = 4\) cm.</div>`},
'4e|Mathématiques|5':{dur:5,html:R`<div class="box">Dans un triangle rectangle : \[\cos(\text{angle aigu}) = \frac{\text{côté adjacent}}{\text{hypoténuse}}\]</div>
<div class="ex">\(ABC\) rectangle en \(A\), \(BC = 10\) et \(\widehat{B} = 60^\circ\) :\[AB = 10 \times \cos 60^\circ = 10 \times 0{,}5 = 5\]</div>
<p>Le cosinus d'un angle aigu est toujours compris entre 0 et 1. Mets la calculatrice en mode degrés.</p>`},
'4e|Mathématiques|6':{dur:5,html:R`<p>La translation qui transforme \(A\) en \(B\) déplace chaque point dans la même direction, le même sens et de la même longueur que de \(A\) vers \(B\) : c'est le vecteur \(\overrightarrow{AB}\).</p>
<div class="box">\(\overrightarrow{AB} = \overrightarrow{CD} \iff ABDC\) est un parallélogramme.</div>
<p>La translation conserve les longueurs, les angles, les aires et le parallélisme.</p>`},
'4e|Mathématiques|7':{dur:5,html:R`<div class="box">Pyramide et cône : \[V = \frac{\mathcal{B} \times h}{3}\]</div>
<div class="ex">Cône de rayon 3 cm et de hauteur 10 cm :\[V = \frac{3{,}14 \times 3^2 \times 10}{3} \approx 94{,}2\ \text{cm}^3\]</div>
<p>Le patron d'une pyramide est formé de la base et de triangles.</p>`},
'4e|Mathématiques|8':{dur:5,html:R`<div class="box">\[\text{fréquence en } \% = \frac{\text{effectif}}{\text{effectif total}} \times 100 \qquad \bar{x} = \frac{\sum (\text{valeur} \times \text{effectif})}{\text{effectif total}}\]</div>
<div class="ex">Notes 10 (5 élèves), 12 (8 élèves), 15 (7 élèves) :\[\bar{x} = \frac{10 \times 5 + 12 \times 8 + 15 \times 7}{20} = \frac{251}{20} = 12{,}55\]</div>
<p>Quand les valeurs sont nombreuses, on les regroupe en classes et on trace un histogramme.</p>`}
}});})();
