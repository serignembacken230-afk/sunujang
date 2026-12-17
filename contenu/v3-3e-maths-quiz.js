/* Sunu Jàng — 3e Maths : questions de quiz « pas à pas » (BFEM), avec correction. Contenus rédigés pour Sunu Jàng. */
(function(){
const C=window.SJ_CONTENT=window.SJ_CONTENT||[];
const Q=[
// Racines carrées
['√49 = ',['7','49','24,5','−7'],0,'7 × 7 = 49, et une racine carrée est toujours positive.'],
['√12 s\'écrit aussi :',['2√3','3√2','4√3','6√2'],0,'12 = 4 × 3, donc √12 = √4 × √3 = 2√3.'],
['√2 × √8 = ',['4','√10','16','2√2'],0,'√2 × √8 = √16 = 4.'],
['(√5)² = ',['5','25','√25','10'],0,'Le carré d\'une racine redonne le nombre : (√5)² = 5.'],
['2√3 + 5√3 = ',['7√3','7√6','10√3','7√9'],0,'On additionne comme des « paquets » de √3 : 2 + 5 = 7, donc 7√3.'],
['Pour rendre rationnel le dénominateur de 2/√5, on multiplie en haut et en bas par :',['√5','5','2','√2'],0,'2/√5 = (2 × √5)/(√5 × √5) = 2√5/5.'],
// Calcul littéral
['Développer 3(x − 4) donne :',['3x − 12','3x − 4','x − 12','3x + 12'],0,'On multiplie 3 par chaque terme : 3 × x − 3 × 4 = 3x − 12.'],
['(x − 5)² = ',['x² − 10x + 25','x² − 25','x² + 25','x² − 5x + 25'],0,'(a − b)² = a² − 2ab + b² : x² − 2 × x × 5 + 25 = x² − 10x + 25.'],
['x² + 6x + 9 se factorise en :',['(x + 3)²','(x + 9)²','(x + 3)(x − 3)','x(x + 6) + 9'],0,'C\'est a² + 2ab + b² avec a = x et b = 3 : (x + 3)².'],
['4x² − 25 se factorise en :',['(2x − 5)(2x + 5)','(4x − 5)(x + 5)','(2x − 5)²','(4x − 25)(x + 1)'],0,'4x² − 25 = (2x)² − 5² = (2x − 5)(2x + 5).'],
['Facteur commun de 5x(x + 1) + 2(x + 1) :',['(x + 1)','5x','2','x'],0,'(x + 1) apparaît dans les deux termes : (x + 1)(5x + 2).'],
// Équations, inéquations
['Solution de 2x + 6 = 0 :',['x = −3','x = 3','x = 6','x = −6'],0,'2x = −6, donc x = −6 ÷ 2 = −3.'],
['Solution de 5x − 3 = 2x + 9 :',['x = 4','x = 2','x = 12','x = −4'],0,'5x − 2x = 9 + 3, donc 3x = 12 et x = 4.'],
['Un produit de facteurs est nul si :',['l\'un au moins des facteurs est nul','tous les facteurs sont égaux','les facteurs sont opposés','la somme est nulle'],0,'Règle du produit nul : A × B = 0 ⇔ A = 0 ou B = 0.'],
['Quand on multiplie les deux membres d\'une inéquation par un nombre négatif :',['on change le sens de l\'inégalité','rien ne change','on change de signe à droite seulement','l\'inéquation n\'a plus de solution'],0,'Exemple : −x < 2 devient x > −2.'],
['Solution de 3x − 6 > 0 :',['x > 2','x < 2','x > −2','x > 6'],0,'3x > 6, donc x > 2 (3 est positif, le sens ne change pas).'],
// Systèmes
['Dans { x + y = 7 ; x − y = 1 }, en additionnant les deux équations on obtient :',['2x = 8','2y = 6','x = 6','2x = 6'],0,'(x + y) + (x − y) = 7 + 1 donne 2x = 8, donc x = 4 puis y = 3.'],
['Solution de { x + y = 7 ; x − y = 1 } :',['(4 ; 3)','(3 ; 4)','(5 ; 2)','(6 ; 1)'],0,'2x = 8 donc x = 4 ; puis y = 7 − 4 = 3. Vérification : 4 − 3 = 1.'],
['Un cahier coûte x F et un stylo y F. 2 cahiers et 1 stylo coûtent 700 F : l\'équation est',['2x + y = 700','x + 2y = 700','2xy = 700','2(x + y) = 700'],0,'2 cahiers : 2x ; 1 stylo : y ; total : 2x + y = 700.'],
// Applications
['f linéaire avec f(2) = 6. Le coefficient de f est :',['3','2','6','12'],0,'f(x) = ax et f(2) = 2a = 6, donc a = 3.'],
['f(x) = 2x − 1. L\'image de 4 est :',['7','9','3','8'],0,'f(4) = 2 × 4 − 1 = 8 − 1 = 7.'],
['f(x) = 2x − 1. L\'antécédent de 5 est :',['3','9','2','11'],0,'On résout 2x − 1 = 5 : 2x = 6, x = 3.'],
['Une application affine f(x) = ax + b est croissante si :',['a > 0','b > 0','a < 0','b = 0'],0,'Le signe du coefficient directeur a donne le sens de variation.'],
['Un prix de 2 000 F augmente de 10 %. Le nouveau prix est :',['2 200 F','2 010 F','2 100 F','3 000 F'],0,'10 % de 2 000 = 200 ; 2 000 + 200 = 2 200 F.'],
// Statistiques
['Effectif total de la série : 2 ; 5 ; 3 ; 10 (effectifs) :',['20','10','5','4'],0,'On additionne les effectifs : 2 + 5 + 3 + 10 = 20.'],
['Médiane de la série 3 ; 5 ; 7 ; 9 ; 11 :',['7','5','9','35'],0,'Série rangée de 5 valeurs : la médiane est la 3e valeur, 7.'],
['Moyenne de 10, 12 et 14 :',['12','36','13','11'],0,'(10 + 12 + 14) ÷ 3 = 36 ÷ 3 = 12.'],
['Angle d\'un secteur pour un effectif 5 sur un total de 20 :',['90°','5°','25°','72°'],0,'5/20 = 1/4 ; 1/4 de 360° = 90°.'],
// Thalès
['Dans la configuration de Thalès, si AM/AB = 2/5 et AC = 10, alors AN = ',['4','2','5','25'],0,'AN/AC = AM/AB, donc AN = 10 × 2/5 = 4.'],
['Le théorème de Thalès sert à :',['calculer des longueurs quand deux droites sont parallèles','prouver qu\'un triangle est rectangle','calculer un angle','calculer une aire'],0,'Avec (MN) ∥ (BC), les rapports AM/AB = AN/AC = MN/BC permettent de calculer des longueurs.'],
['AM/AB = 3/6 et AN/AC = 4/8, points dans le même ordre. Alors :',['(MN) ∥ (BC)','(MN) ⊥ (BC)','on ne peut rien dire','MN = BC'],0,'3/6 = 1/2 et 4/8 = 1/2 : les rapports sont égaux, la réciproque de Thalès donne (MN) ∥ (BC).'],
// Trigonométrie / Pythagore
['Triangle rectangle de côtés 6 et 8 autour de l\'angle droit. L\'hypoténuse mesure :',['10','14','√14','48'],0,'6² + 8² = 36 + 64 = 100, donc l\'hypoténuse vaut √100 = 10.'],
['Dans un triangle rectangle, sin d\'un angle aigu = ',['côté opposé / hypoténuse','côté adjacent / hypoténuse','côté opposé / côté adjacent','hypoténuse / côté opposé'],0,'Moyen mnémotechnique SOH-CAH-TOA : Sinus = Opposé / Hypoténuse.'],
['tan d\'un angle aigu = ',['opposé / adjacent','adjacent / opposé','opposé / hypoténuse','adjacent / hypoténuse'],0,'TOA : Tangente = Opposé / Adjacent.'],
['cos² x + sin² x = ',['1','0','2','tan x'],0,'C\'est la relation fondamentale de trigonométrie.'],
['cos 60° = ',['1/2','√3/2','√2/2','1'],0,'Valeur à retenir : cos 60° = sin 30° = 1/2.'],
// Angles inscrits / géométrie
['Deux angles inscrits qui interceptent le même arc sont :',['égaux','supplémentaires','complémentaires','opposés'],0,'Ils sont égaux, chacun vaut la moitié de l\'angle au centre associé.'],
['Un angle inscrit mesure 35°. L\'angle au centre associé mesure :',['70°','35°','17,5°','145°'],0,'Angle au centre = 2 × angle inscrit = 70°.'],
// Vecteurs, repère
['A(1 ; 2) et B(4 ; 6). Les coordonnées du vecteur AB sont :',['(3 ; 4)','(5 ; 8)','(−3 ; −4)','(4 ; 6)'],0,'AB(xB − xA ; yB − yA) = (4 − 1 ; 6 − 2) = (3 ; 4).'],
['Avec AB(3 ; 4), la distance AB vaut :',['5','7','25','√7'],0,'AB = √(3² + 4²) = √25 = 5.'],
['Deux vecteurs u(x ; y) et v(x\' ; y\') sont colinéaires si :',['xy\' − x\'y = 0','xx\' + yy\' = 0','x = y','x + y = x\' + y\''],0,'Condition de colinéarité : xy\' − x\'y = 0. (xx\' + yy\' = 0 est la condition d\'orthogonalité.)'],
// Droites
['La droite y = 3x − 2 coupe l\'axe des ordonnées au point :',['(0 ; −2)','(0 ; 3)','(−2 ; 0)','(3 ; 0)'],0,'Pour x = 0, y = −2 : c\'est l\'ordonnée à l\'origine.'],
['Deux droites parallèles ont :',['le même coefficient directeur','la même ordonnée à l\'origine','des coefficients opposés','des coefficients dont le produit vaut −1'],0,'(D) ∥ (D\') ⇔ a = a\'. Le produit −1 correspond à des droites perpendiculaires.'],
['Le point A(2 ; 5) est-il sur la droite y = 2x + 1 ?',['Oui','Non','Seulement si x = 0','On ne peut pas savoir'],0,'2 × 2 + 1 = 5 : les coordonnées vérifient l\'équation, donc A est sur la droite.'],
// Espace
['Volume d\'un cylindre de rayon 2 cm et de hauteur 5 cm :',['20π cm³','10π cm³','40π cm³','20 cm³'],0,'V = π × r² × h = π × 4 × 5 = 20π cm³.'],
['Volume d\'un cône de rayon 3 cm et de hauteur 4 cm :',['12π cm³','36π cm³','4π cm³','48π cm³'],0,'V = (1/3) × π × r² × h = (1/3) × π × 9 × 4 = 12π cm³.'],
['On agrandit une figure avec un coefficient k = 3. Son aire est multipliée par :',['9','3','27','6'],0,'Les aires sont multipliées par k² = 9 (et les volumes par k³ = 27).']
];
C.push({bankAdd:{'3e|Mathématiques':Q}});
})();
