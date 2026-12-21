/* Sunu Jàng — Maths 2nde S : chapitres du programme qui manquaient (systèmes, fonctions de référence,
   produit scalaire, transformations, géométrie dans l'espace). Rédigé pour Sunu Jàng. */
(function(){
const C=window.SJ_CONTENT=window.SJ_CONTENT||[];
const R=String.raw;
const addLesson=(K,title,html)=>{let e=null;for(const c of C)if(c.chapters&&c.chapters[K])e=c;if(!e)return;const arr=e.chapters[K];if(arr.includes(title))return;const i=arr.length;arr.push(title);const x={lessons:{}};x.lessons[K+'|'+i]={dur:Math.max(6,Math.round(html.replace(/<[^>]+>/g,'').length/170)),html};C.push(x)};
const ess=a=>`<div class="ess"><b>L’essentiel en 30 secondes</b><ul>${a.map(x=>`<li>${x}</li>`).join('')}</ul></div>`;
const X=(q,a)=>`<div class="exo"><p><b>À toi :</b> ${q}</p><details><summary>Voir la correction</summary><p>${a}</p></details></div>`;
const H=t=>`<h4>${t}</h4>`,P=t=>`<p>${t}</p>`,UL=a=>`<ul>${a.map(x=>`<li>${x}</li>`).join('')}</ul>`,BOX=t=>`<div class="box">${t}</div>`,W=t=>`<div class="warn">${t}</div>`,M=t=>`<div class="meth">${t}</div>`;
const K='2nde|Mathématiques';const bank=[];

addLesson(K,'Systèmes de deux équations à deux inconnues',
ess([R`Un système \(\begin{cases}ax+by=c\\a'x+b'y=c'\end{cases}\) a une solution unique si \(ab'-a'b\neq0\) (déterminant non nul).`,'Méthodes : substitution, combinaison (addition), ou déterminants (Cramer).','On vérifie toujours la solution dans les deux équations.'])+
H('1. Méthode par combinaison')+P(R`Résoudre \(\begin{cases}2x+3y=13\\x-y=-1\end{cases}\). On multiplie la 2e équation par 3 : \(3x-3y=-3\). On additionne : \(5x=10\), donc \(x=2\). Puis \(y=x+1=3\). Solution : \((2\,;3)\).`)+
H('2. Méthode des déterminants')+P(R`\(D=\begin{vmatrix}a&b\\a'&b'\end{vmatrix}=ab'-a'b\), \(D_x=cb'-c'b\), \(D_y=ac'-a'c\). Si \(D\neq0\) : \(x=\dfrac{D_x}{D}\), \(y=\dfrac{D_y}{D}\).`)+
BOX(R`Exemple précédent : \(D=2\times(-1)-1\times3=-5\), \(D_x=13\times(-1)-(-1)\times3=-10\), \(D_y=2\times(-1)-1\times13=-15\). \(x=\dfrac{-10}{-5}=2\), \(y=\dfrac{-15}{-5}=3\). ✔`)+
W(R`Si \(D=0\), le système a soit aucune solution (droites parallèles), soit une infinité (droites confondues).`)+
M('Problème type : 3 cahiers et 2 stylos coûtent 1 100 F ; 1 cahier et 2 stylos coûtent 500 F. On pose x = prix d’un cahier, y = prix d’un stylo, puis on résout.')+
X('Résous le problème des cahiers et des stylos.',R`\(3x+2y=1100\) et \(x+2y=500\). En soustrayant : \(2x=600\), \(x=300\) F, puis \(2y=200\), \(y=100\) F.`));
bank.push([R`La solution de \(\begin{cases}x+y=5\\x-y=1\end{cases}\) est :`,[R`\((3\,;2)\)`,R`\((2\,;3)\)`,R`\((4\,;1)\)`,R`\((1\,;4)\)`],0,'En additionnant : 2x = 6, x = 3, puis y = 2.'],
[R`Le déterminant de \(\begin{cases}2x+y=3\\4x+2y=6\end{cases}\) vaut :`,['0','8','−8','4'],0,'2×2 − 4×1 = 0 : droites confondues.'],
['Si le déterminant est non nul, le système a :',['une solution unique','aucune solution','une infinité de solutions','deux solutions'],0,'D ≠ 0 → solution unique.']);

addLesson(K,'Fonctions de référence : affine, carré, inverse',
ess([R`Fonction affine \(f(x)=ax+b\) : droite ; croissante si \(a>0\), décroissante si \(a<0\).`,R`Fonction carré \(x\mapsto x^2\) : parabole, décroissante sur \(]-\infty;0]\), croissante sur \([0;+\infty[\), minimum 0 en 0.`,R`Fonction inverse \(x\mapsto\dfrac1x\) (définie pour \(x\neq0\)) : hyperbole, décroissante sur chaque intervalle.`])+
H('1. La fonction affine')+P(R`\(a\) est le coefficient directeur (la pente) : \(a=\dfrac{f(x_2)-f(x_1)}{x_2-x_1}\). \(b=f(0)\) est l’ordonnée à l’origine. Si \(b=0\), la fonction est <b>linéaire</b> (proportionnalité).`)+
BOX(R`Exemple : la droite passe par A(1 ; 3) et B(3 ; 7). \(a=\dfrac{7-3}{3-1}=2\), puis \(3=2\times1+b\) donne \(b=1\) : \(f(x)=2x+1\).`)+
H('2. La fonction carré')+P(R`Elle est <b>paire</b> : \((-x)^2=x^2\), la courbe est symétrique par rapport à l’axe des ordonnées. Exemple : \(x^2=9\iff x=3\) ou \(x=-3\).`)+
H('3. La fonction inverse')+P(R`Elle est <b>impaire</b> : \(\dfrac1{-x}=-\dfrac1x\), la courbe est symétrique par rapport à l’origine. Attention : si \(0<a<b\), alors \(\dfrac1a>\dfrac1b\) (l’inverse renverse l’ordre).`)+
X(R`Compare \(\dfrac1{3}\) et \(\dfrac1{5}\), puis \((-4)^2\) et \(3^2\).`,R`\(3<5\) donc \(\dfrac13>\dfrac15\). \((-4)^2=16>9=3^2\).`));
bank.push(['La fonction f(x) = −3x + 2 est :',['décroissante','croissante','constante','paire'],0,'a = −3 < 0.'],
[R`La droite passant par (0 ; 1) et (2 ; 5) a pour coefficient directeur :`,['2','4','1/2','3'],0,'(5 − 1)/(2 − 0) = 2.'],
['La fonction carré est croissante sur :',['[0 ; +∞[',']−∞ ; 0]','ℝ','aucun intervalle'],0,'Minimum en 0 puis croissante.'],
[R`Si \(0<a<b\), alors :`,[R`\(\dfrac1a>\dfrac1b\)`,R`\(\dfrac1a<\dfrac1b\)`,R`\(\dfrac1a=\dfrac1b\)`,'on ne peut rien dire'],0,'La fonction inverse est décroissante sur ]0 ; +∞[.']);

addLesson(K,'Produit scalaire (initiation)',
ess([R`Définition : \(\vec u\cdot\vec v=\|\vec u\|\times\|\vec v\|\times\cos(\vec u,\vec v)\).`,R`En repère orthonormé : si \(\vec u(x;y)\) et \(\vec v(x';y')\), alors \(\vec u\cdot\vec v=xx'+yy'\).`,R`\(\vec u\perp\vec v\iff\vec u\cdot\vec v=0\). Et \(\vec u\cdot\vec u=\|\vec u\|^2\).`])+
H('1. Avec les coordonnées')+P(R`\(\vec u(3;-1)\) et \(\vec v(2;6)\) : \(\vec u\cdot\vec v=3\times2+(-1)\times6=0\). Les vecteurs sont orthogonaux.`)+
H('2. Avec les normes et l’angle')+P(R`Si \(AB=4\), \(AC=5\) et \(\widehat{BAC}=60°\) : \(\overrightarrow{AB}\cdot\overrightarrow{AC}=4\times5\times\cos60°=20\times\dfrac12=10\).`)+
H('3. Projection orthogonale')+P(R`Si H est le projeté orthogonal de C sur (AB), alors \(\overrightarrow{AB}\cdot\overrightarrow{AC}=\overrightarrow{AB}\cdot\overrightarrow{AH}\) : c’est \(AB\times AH\) si H est du côté de B, et \(-AB\times AH\) sinon.`)+
M(R`Montrer qu’un triangle est rectangle en A : on calcule \(\overrightarrow{AB}\cdot\overrightarrow{AC}\) avec les coordonnées et on trouve 0.`)+
X(R`A(1 ; 1), B(4 ; 2), C(0 ; 4). Le triangle ABC est-il rectangle en A ?`,R`\(\overrightarrow{AB}(3;1)\), \(\overrightarrow{AC}(-1;3)\). Produit scalaire : \(3\times(-1)+1\times3=0\). Oui, ABC est rectangle en A.`));
bank.push([R`\(\vec u(2;3)\cdot\vec v(4;-1)=\)`,['5','11','8','−3'],0,'2×4 + 3×(−1) = 5.'],
['Deux vecteurs sont orthogonaux si leur produit scalaire est :',['nul','égal à 1','négatif','égal au produit des normes'],0,'u·v = 0.'],
[R`\(\vec u\cdot\vec u\) est égal à :`,[R`\(\|\vec u\|^2\)`,R`\(\|\vec u\|\)`,'0','1'],0,'Le carré scalaire est le carré de la norme.'],
['AB = 3, AC = 4, angle BAC = 90°. AB·AC (vecteurs) =',['0','12','7','6'],0,'cos 90° = 0.']);

addLesson(K,'Transformations du plan : translation, rotation, homothétie',
ess([R`<b>Translation</b> de vecteur \(\vec u\) : \(M'=t_{\vec u}(M)\iff\overrightarrow{MM'}=\vec u\). Elle conserve les distances, les angles et la direction des droites.`,'<b>Rotation</b> de centre O et d’angle θ : OM’ = OM et l’angle (OM, OM’) = θ. Elle conserve les distances et les angles.',R`<b>Homothétie</b> de centre O et de rapport k : \(\overrightarrow{OM'}=k\,\overrightarrow{OM}\). Elle multiplie les longueurs par \(|k|\) et les aires par \(k^2\).`])+
H('1. Translation')+P(R`En coordonnées : si \(\vec u(a;b)\), l’image de \(M(x;y)\) est \(M'(x+a\,;y+b)\). Exemple : \(\vec u(2;-1)\), \(M(3;4)\) → \(M'(5;3)\).`)+
H('2. Rotation')+P(R`La rotation de centre O(0 ; 0) et d’angle 90° (sens direct) envoie \(M(x;y)\) sur \(M'(-y\,;x)\). Exemple : \(M(3;1)\) → \(M'(-1;3)\). Le demi-tour (angle 180°) est la symétrie centrale de centre O.`)+
H('3. Homothétie')+UL([R`Si \(k>1\) : agrandissement ; si \(0<k<1\) : réduction ; si \(k<0\) : l’image est de l’autre côté de O.`,R`Une homothétie transforme une droite en une droite <b>parallèle</b>. C’est le lien avec le théorème de Thalès.`])+
BOX(R`Homothétie de centre O et de rapport 3 : un triangle d’aire 2 cm² a pour image un triangle d’aire \(3^2\times2=18\) cm².`)+
X(R`Donne l’image de A(2 ; −1) par l’homothétie de centre O(0 ; 0) et de rapport −2.`,R`\(\overrightarrow{OA'}=-2\,\overrightarrow{OA}\) : \(A'(-4\,;2)\).`));
bank.push([R`L’image de M(1 ; 2) par la translation de vecteur \(\vec u(3;-5)\) est :`,['(4 ; −3)','(−2 ; 7)','(3 ; −10)','(4 ; 3)'],0,'On ajoute les coordonnées de u.'],
['Une homothétie de rapport 2 multiplie les aires par :',['4','2','8','1/2'],0,'k² = 4.'],
['La rotation de centre O et d’angle 180° est :',['la symétrie centrale de centre O','une translation','une homothétie de rapport 2','une symétrie axiale'],0,'Demi-tour = symétrie centrale.'],
['Une translation conserve :',['les distances et les angles','seulement les angles','seulement les aires','rien'],0,'C’est une isométrie.']);

addLesson(K,'Géométrie dans l’espace (introduction)',
ess(['Solides usuels : cube, pavé droit, prisme, pyramide, cylindre, cône, sphère.','Positions de deux droites : sécantes, parallèles, ou <b>non coplanaires</b> (elles ne se coupent pas et ne sont pas parallèles).',R`Volumes : pavé \(V=L\times l\times h\) ; prisme et cylindre \(V=\mathcal{B}\times h\) ; pyramide et cône \(V=\dfrac{\mathcal{B}\times h}{3}\) ; boule \(V=\dfrac43\pi r^3\).`])+
H('1. Règles d’incidence')+UL(['Par deux points distincts passe une seule droite.','Par trois points non alignés passe un seul plan.','Si deux plans sont parallèles, tout plan qui coupe l’un coupe l’autre, et les droites d’intersection sont parallèles.'])+
H('2. Perspective cavalière')+P('Les arêtes cachées sont en pointillés ; les droites parallèles restent parallèles sur le dessin ; la face avant est en vraie grandeur.')+
H('3. Calculs')+BOX(R`Un cône de rayon 3 cm et de hauteur 4 cm : \(V=\dfrac{\pi\times3^2\times4}{3}=12\pi\approx37{,}7\) cm³. Sa génératrice mesure \(\sqrt{3^2+4^2}=5\) cm.`)+
W('Dans un cube ABCDEFGH, les droites (AB) et (CG) ne sont ni parallèles ni sécantes : elles sont non coplanaires.')+
X(R`Calcule le volume d’une pyramide à base carrée de côté 6 cm et de hauteur 5 cm.`,R`\(V=\dfrac{6^2\times5}{3}=\dfrac{180}{3}=60\) cm³.`));
bank.push(['Le volume d’un cône est :',['(aire de la base × hauteur) ÷ 3','aire de la base × hauteur','4/3 π r³','π r² seulement'],0,'Comme la pyramide.'],
['Par trois points non alignés passe :',['un seul plan','une seule droite','une infinité de plans','aucun plan'],0,'Règle d’incidence.'],
['Deux droites de l’espace qui ne se coupent pas sont :',['parallèles ou non coplanaires','toujours parallèles','toujours perpendiculaires','confondues'],0,'Elles peuvent être non coplanaires.'],
['Le volume d’un cube d’arête 3 cm :',['27 cm³','9 cm³','18 cm³','12 cm³'],0,'3³ = 27.']);

C.push({bankAdd:{[K]:bank}});
})();
