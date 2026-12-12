/* Sunu Jàng — CM1 Mathématiques, format v2 (12 leçons). */
(function(){const F=window.SJF;if(!F)return;const {ess,p,h,st,q,x,def,box,ex,meth,warn,info,fig,fr,T}=F;
const L=[
["Les nombres jusqu'au million",
ess(["Un grand nombre se lit par <b>classes</b> de 3 chiffres : millions, mille, unités.","1 million = 1 000 000 = mille milliers.","Pour comparer : d'abord le <b>nombre de chiffres</b>, puis les chiffres de gauche à droite."])+
p("Le Sénégal compte environ <b>18 millions</b> d'habitants. Dakar en compte plus de <b>3 millions</b>. Pour lire et écrire ces grands nombres sans se tromper, on utilise le <b>tableau de numération</b>.")+
T([['1','3','5','0','2','0','8']].map(r=>r.map(c=>`<b>${c}</b>`)),['M','c','d','u','c','d','u'])+
ex("Dans le tableau : <b>1</b> million, <b>350</b> mille, <b>208</b> unités.<br>On lit : <b>un million trois cent cinquante mille deux cent huit</b>.<br>On écrit avec un espace entre les classes : <b>1 350 208</b>.")+
st([["Je sépare en classes de 3 chiffres","en partant de la <b>droite</b> : 2 450 090 → 2 | 450 | 090."],["Je lis chaque classe","« deux » millions, « quatre cent cinquante » mille, « quatre-vingt-dix »."],["J'assemble","deux millions quatre cent cinquante mille quatre-vingt-dix."]])+
q("Comment écrit-on « trois millions vingt mille » ?",["3 200 000","3 020 000","3 000 020","320 000"],1,"3 millions → 3 ; vingt mille → 020 ; unités → 000. Donc 3 020 000.")+
h("Comparer et ranger")+
p("Le nombre qui a le plus de chiffres est le plus grand. S'ils ont autant de chiffres, je compare chiffre par chiffre en partant de la gauche.")+
ex("486 312 et 1 002 000 : le second a 7 chiffres, donc <b>1 002 000 &gt; 486 312</b>.<br>745 210 et 754 120 : même nombre de chiffres ; 7 = 7, puis 4 &lt; 5, donc <b>745 210 &lt; 754 120</b>.")+
q("Quel est le plus grand nombre ?",["98 999","100 001","99 990","10 999"],1,"100 001 a 6 chiffres, les autres en ont 5.")+
box("Le chiffre des <b>dizaines de mille</b> dans 486 312 est <b>8</b>. Le <b>nombre</b> de milliers est 486 (tout ce qui est à gauche de la classe des unités).")+
info("Un million de secondes, c'est environ <b>11 jours et demi</b>. Un milliard de secondes, c'est plus de <b>31 ans</b> !")+
x("Écris en chiffres : deux millions quarante mille.","<b>2 040 000</b>.")+x("Range du plus petit au plus grand : 405 000 ; 450 000 ; 45 000 ; 4 500 000.","45 000 &lt; 405 000 &lt; 450 000 &lt; 4 500 000.")],

["Les quatre opérations",
ess(["Je pose les nombres en colonnes, unités sous unités.","La retenue s'ajoute à la colonne suivante.","Je vérifie : soustraction ↔ addition, division ↔ multiplication."])+
p("Au marché de Sandaga, un commerçant additionne ses ventes, soustrait ses dépenses, multiplie le prix par la quantité et partage ses bénéfices. Ce sont les <b>quatre opérations</b>.")+
T([['Addition','+','la somme'],['Soustraction','−','la différence'],['Multiplication','×','le produit'],['Division','÷','le quotient']],['Opération','Signe','Le résultat s\'appelle'])+
h("La multiplication à deux chiffres")+
st([["246 × 5 (unités)","= 1 230"],["246 × 3 dizaines","= 7 380 (je décale d'un rang : j'écris un 0)"],["J'additionne","1 230 + 7 380 = <b>8 610</b>"]])+
ex("Donc 246 × 35 = <b>8 610</b>.")+
q("125 × 24 = ?",["2 500","3 000","2 900","3 125"],1,"125 × 4 = 500 et 125 × 20 = 2 500 ; 500 + 2 500 = 3 000.")+
h("La division")+
p("Diviser, c'est partager en parts égales. Dans 864 ÷ 24, on cherche combien de fois 24 « va » dans 864.")+
ex("864 ÷ 24 = <b>36</b>. Vérification : 24 × 36 = 864 ✔.<br>S'il reste quelque chose, c'est le <b>reste</b> : 50 ÷ 8 = 6, reste 2, car 8 × 6 + 2 = 50.")+
q("Pour vérifier 5 647 = 8 004 − 2 357, je calcule…",["5 647 − 2 357","5 647 + 2 357","8 004 + 2 357","5 647 × 2 357"],1,"La différence plus le petit nombre doit redonner le grand : 5 647 + 2 357 = 8 004.")+
warn("Le reste d'une division est toujours <b>plus petit</b> que le diviseur.")+
x("3 075 + 948 = ?","<b>4 023</b>.")+x("912 ÷ 8 = ?","<b>114</b> (8 × 114 = 912).")+x("Un car rapide transporte 25 passagers. Combien de passagers pour 18 voyages ?","25 × 18 = <b>450</b> passagers.")],

["Les nombres décimaux",
ess(["Partie entière , partie décimale.","1 dixième = 0,1 ; 1 centième = 0,01.","Pour additionner : j'aligne les <b>virgules</b>."])+
p("Sur une étiquette : 2,5 kg de riz ; au mètre du tailleur : 1,75 m de tissu. Ces nombres à virgule sont des <b>nombres décimaux</b>.")+
T([['3',',','4','5']],['Unités',',','dixièmes','centièmes'])+
ex("3,45 = 3 unités + 4 dixièmes + 5 centièmes.<br>3,45 m = 3 m 45 cm.")+
q("Dans 12,58, quel est le chiffre des dixièmes ?",["1","2","5","8"],2,"Juste après la virgule : le chiffre des dixièmes, 5.")+
h("Comparer des décimaux")+
st([["Je compare les parties entières","4,9 &lt; 5,1 car 4 &lt; 5."],["Si elles sont égales, j'ajoute des zéros","2,7 et 2,65 → 2,70 et 2,65."],["Je compare chiffre à chiffre","70 &gt; 65 donc <b>2,7 &gt; 2,65</b>."]])+
q("Quel nombre est le plus grand ?",["4,08","4,8","4,079","4,7"],1,"4,8 = 4,80 ; c'est plus que 4,70, 4,08 et 4,079.")+
h("Additionner et soustraire")+
ex("12,5 + 3,75 : j'écris 12,50 + 3,75 = <b>16,25</b>.<br>10 − 2,4 : j'écris 10,0 − 2,4 = <b>7,6</b>.")+
warn("2,65 n'est pas plus grand que 2,7 même s'il a « plus de chiffres » !")+
box("On peut ajouter des zéros à droite de la partie décimale sans changer le nombre : 2,5 = 2,50 = 2,500.")+
x("5,6 + 2,45 = ?","<b>8,05</b>.")+x("Awa achète 1,5 kg de sucre et 2,25 kg de farine. Masse totale ?","1,50 + 2,25 = <b>3,75 kg</b>.")],

["Les fractions",
ess([`Dans ${fr(3,4)} : 4 = <b>dénominateur</b> (parts égales), 3 = <b>numérateur</b> (parts prises).`,`Fraction d'un nombre : je <b>divise</b> par le dénominateur puis je <b>multiplie</b> par le numérateur.`,`${fr(1,2)} = 0,5 ; ${fr(1,4)} = 0,25 ; ${fr(3,4)} = 0,75.`])+
p("Maman coupe un gâteau en 4 parts égales. Moussa en mange 3. Il a mangé les "+fr(3,4)+" (trois quarts) du gâteau.")+
fig(`<svg viewBox="0 0 300 120"><g stroke="#123" stroke-width="2"><rect x="20" y="20" width="60" height="80" fill="#F4A21E"/><rect x="80" y="20" width="60" height="80" fill="#F4A21E"/><rect x="140" y="20" width="60" height="80" fill="#F4A21E"/><rect x="200" y="20" width="60" height="80" fill="#fff"/></g></svg>`,'3 parts coloriées sur 4 : ¾')+
st([["Les 3/4 de 20 F ?","Je divise par 4 : 20 ÷ 4 = 5."],["Je multiplie par 3","5 × 3 = <b>15</b>. Les 3/4 de 20 F = 15 F."]])+
q(`Combien font les ${fr(2,3)} de 30 ?`,["10","15","20","60"],2,"30 ÷ 3 = 10, puis 10 × 2 = 20.")+
h("Comparer à 1")+
p(`Si le numérateur est plus petit que le dénominateur, la fraction est plus petite que 1 (${fr(3,5)} &lt; 1). S'ils sont égaux, elle vaut 1 (${fr(4,4)} = 1). S'il est plus grand, elle est plus grande que 1 (${fr(7,4)} &gt; 1).`)+
q(`Quelle fraction est égale à 1 ?`,[fr(1,2),fr(5,5),fr(6,3),fr(2,5)],1,"Même numérateur et même dénominateur : 5/5 = 1.")+
info("Le mot « dénominateur » vient de « dénommer » : il donne le <b>nom</b> des parts (des quarts, des tiers…).")+
x(`Écris ${fr(1,2)} en nombre décimal.`,"<b>0,5</b>.")+x(`Une classe de 40 élèves : les ${fr(3,8)} sont des garçons. Combien de garçons ?`,"40 ÷ 8 = 5 ; 5 × 3 = <b>15</b> garçons.")],

["Les mesures et conversions",
ess(["Chaque unité vaut <b>10 fois</b> l'unité à sa droite (longueur, masse, capacité).","Vers une unité plus petite : le nombre grandit.","1 km = 1 000 m ; 1 kg = 1 000 g ; 1 L = 100 cL."])+
p("Le tailleur mesure en cm, le boutiquier pèse en kg, le vendeur d'huile vend en litres. Pour passer d'une unité à l'autre, on utilise le <b>tableau de conversion</b>.")+
T([['','','','1','2','5','0']],['km','hm','dam','<b>m</b>','dm','cm','mm'])+
ex("1,25 m : je place l'unité (1) dans la colonne m, puis 2 et 5 à droite. Je lis en cm : <b>125 cm</b>. En mm : 1 250 mm.")+
st([["Je repère l'unité de départ","et j'y place le chiffre des unités."],["J'écris un chiffre par colonne","j'ajoute des 0 si besoin."],["Je lis dans l'unité demandée","la virgule se met après cette colonne."]])+
q("3,5 km = … m",["35 m","350 m","3 500 m","35 000 m"],2,"km → m : 3 colonnes vers la droite, donc × 1 000.")+
T([['kg','hg','dag','<b>g</b>','dg','cg','mg'],['L','dL','cL','mL','','','']])+
q("3 600 g = … kg",["36 kg","3,6 kg","0,36 kg","360 kg"],1,"g → kg : ÷ 1 000.")+
box("1 tonne (t) = 1 000 kg. Un sac de riz pèse souvent 50 kg : il faut 20 sacs pour faire 1 tonne.")+
x("4,25 m = … cm","<b>425 cm</b>.")+x("Une bouteille contient 1,5 L. Combien de cL ?","<b>150 cL</b>.")],

["Périmètre et aire du rectangle",
ess(["<b>Périmètre</b> = le tour (en m, cm).","<b>Aire</b> = la surface intérieure (en m², cm²).","Rectangle : P = (L + l) × 2 ; A = L × l."])+
p("Baye Fall veut clôturer son champ (il a besoin du <b>périmètre</b>) puis semer de l'arachide sur toute la surface (il a besoin de l'<b>aire</b>).")+
fig(`<svg viewBox="0 0 300 150"><rect x="40" y="25" width="220" height="100" fill="#E7F3EC" stroke="#0B5D44" stroke-width="3"/><text x="150" y="18" text-anchor="middle" font-size="14">L = 12 m</text><text x="268" y="80" font-size="14">l = 7 m</text></svg>`)+
st([["Périmètre","(12 + 7) × 2 = 19 × 2 = <b>38 m</b> de grillage."],["Aire","12 × 7 = <b>84 m²</b> à semer."]])+
q("Aire d'un carré de 6 cm de côté ?",["24 cm²","36 cm²","12 cm²","36 cm"],1,"Carré : côté × côté = 6 × 6 = 36 cm². L'aire s'écrit en cm².")+
q("Périmètre d'un carré de 9 m de côté ?",["18 m","81 m","36 m","27 m"],2,"Le carré a 4 côtés égaux : 9 × 4 = 36 m.")+
warn("Ne confonds pas : périmètre en <b>m</b>, aire en <b>m²</b>. Les deux longueurs doivent être dans la même unité.")+
box("Carré : P = côté × 4 ; A = côté × côté.")+
x("Un champ rectangulaire de 50 m sur 30 m. Périmètre et aire ?","P = (50 + 30) × 2 = <b>160 m</b> ; A = 50 × 30 = <b>1 500 m²</b>.")+x("Une salle de 8 m sur 6 m. Le carrelage coûte 5 000 F le m². Prix ?","8 × 6 = 48 m² ; 48 × 5 000 = <b>240 000 F</b>.")],

["Angles et droites",
ess(["Droites <b>parallèles</b> : ne se coupent jamais.","Droites <b>perpendiculaires</b> : se coupent en angle droit.","On vérifie un angle droit avec l'<b>équerre</b>."])+
fig(`<svg viewBox="0 0 300 110" stroke="currentColor" stroke-width="3" fill="none"><line x1="20" y1="30" x2="130" y2="30"/><line x1="20" y1="70" x2="130" y2="70"/><text x="30" y="100" font-size="13" stroke="none" fill="currentColor">parallèles</text><line x1="170" y1="70" x2="280" y2="70"/><line x1="225" y1="10" x2="225" y2="90"/><rect x="225" y="58" width="12" height="12" stroke-width="2"/><text x="185" y="105" font-size="13" stroke="none" fill="currentColor">perpendiculaires</text></svg>`)+
p("Les rails du train Dakar–Diamniadio (TER) sont parallèles. Le coin d'une feuille de cahier forme un angle droit.")+
T([['aigu','plus petit qu\'un angle droit'],['droit','comme le coin d\'une feuille'],['obtus','plus grand qu\'un angle droit']],['Angle','Description'])+
q("Les deux bords d'une route droite sont…",["perpendiculaires","parallèles","sécants en angle droit","obtus"],1,"Ils ne se coupent jamais : ils sont parallèles.")+
q("Un angle plus grand qu'un angle droit est…",["aigu","droit","obtus","plat"],2,"Plus grand que l'angle droit : obtus.")+
meth("<ol><li>Je place un côté de l'angle droit de l'équerre sur la droite.</li><li>Je fais glisser jusqu'au point.</li><li>Je trace le long de l'autre côté : j'obtiens la perpendiculaire.</li></ol>")+
x("Cite deux objets de la classe qui ont des côtés perpendiculaires.","Le tableau, le cahier, la porte… (leurs coins sont des angles droits).")],

["La proportionnalité",
ess(["Deux grandeurs sont proportionnelles si on passe de l'une à l'autre en multipliant <b>toujours par le même nombre</b>.","Méthode facile : je cherche le prix de <b>1</b> (règle de trois)."])+
p("Au marché, 1 kg de tomates coûte 600 F. 2 kg coûtent 1 200 F, 3 kg coûtent 1 800 F. Le prix est <b>proportionnel</b> à la masse.")+
T([['Masse (kg)','1','2','3','5'],['Prix (F)','600','1 200','1 800','3 000']])+
st([["4 pains coûtent 600 F. Prix de 1 pain ?","600 ÷ 4 = 150 F."],["Prix de 7 pains","150 × 7 = <b>1 050 F</b>."]])+
q("3 cahiers coûtent 900 F. Combien coûtent 5 cahiers ?",["1 200 F","1 500 F","1 800 F","4 500 F"],1,"1 cahier : 900 ÷ 3 = 300 F ; 5 cahiers : 300 × 5 = 1 500 F.")+
q("Ce tableau est-il proportionnel ? 1 → 4 ; 2 → 8 ; 3 → 13",["Oui","Non"],1,"1 × 4 = 4, 2 × 4 = 8, mais 3 × 4 = 12 et non 13.")+
warn("L'âge et la taille ne sont pas proportionnels : à 20 ans, on ne mesure pas deux fois plus qu'à 10 ans !")+
x("Une voiture consomme 6 L pour 100 km. Combien pour 300 km ?","6 × 3 = <b>18 L</b>.")+x("5 m de tissu coûtent 7 500 F. Prix de 2 m ?","1 m = 1 500 F ; 2 m = <b>3 000 F</b>.")],

["Multiples, diviseurs et calcul mental",
ess(["Les multiples de 5 se terminent par 0 ou 5.","Un nombre pair (divisible par 2) se termine par 0, 2, 4, 6 ou 8.","× 10 : j'ajoute un 0 ; × 100 : deux 0."])+
p("Calculer vite dans sa tête, c'est utile pour rendre la monnaie ou vérifier un prix. Quelques astuces suffisent.")+
T([['par 2','se termine par 0, 2, 4, 6, 8','346'],['par 5','se termine par 0 ou 5','1 235'],['par 10','se termine par 0','780'],['par 3','la somme des chiffres est divisible par 3','123 (1+2+3=6)']],['Divisible…','Règle','Exemple'])+
q("Lequel est divisible par 3 ?",["124","215","231","430"],2,"2 + 3 + 1 = 6, divisible par 3.")+
h("Astuces de calcul mental")+
st([["× 10, × 100","45 × 10 = 450 ; 45 × 100 = 4 500."],["× 5","× 10 puis ÷ 2 : 48 × 5 = 480 ÷ 2 = 240."],["+ 9","+ 10 − 1 : 37 + 9 = 47 − 1 = 46."],["× 4","double du double : 25 × 4 → 50 → 100."]])+
q("64 × 5 = ?",["320","300","340","3 200"],0,"64 × 10 = 640, puis 640 ÷ 2 = 320.")+
box("Un nombre est un <b>multiple</b> de 6 s'il est dans la table de 6 : 6, 12, 18, 24… 6 est alors un <b>diviseur</b> de ce nombre.")+
x("Calcule de tête : 58 + 99.","58 + 100 − 1 = <b>157</b>.")+x("Cite les diviseurs de 12.","1, 2, 3, 4, 6, 12.")],

["Les durées et la monnaie",
ess(["1 h = 60 min ; 1 min = 60 s ; 1 jour = 24 h.","Durée = heure de fin − heure de début.","Monnaie rendue = somme donnée − prix."])+
h("Calculer une durée")+
p("Le car part de Dakar à <b>7 h 45</b> et arrive à Touba à <b>11 h 20</b>. Combien de temps dure le voyage ?")+
st([["De 7 h 45 à 8 h","15 min"],["De 8 h à 11 h","3 h"],["De 11 h à 11 h 20","20 min"],["J'additionne","3 h + 15 min + 20 min = <b>3 h 35 min</b>"]])+
q("Un film commence à 20 h 30 et dure 1 h 45. Il finit à…",["21 h 75","22 h 15","22 h 05","21 h 15"],1,"20 h 30 + 1 h = 21 h 30 ; + 45 min = 22 h 15.")+
warn("Les minutes ne vont que jusqu'à 59 : 21 h 75 n'existe pas, c'est 22 h 15.")+
h("La monnaie")+
ex("Fatou achète un pagne à 3 750 F. Elle donne un billet de 5 000 F.<br>On lui rend : 5 000 − 3 750 = <b>1 250 F</b>.")+
q("Je donne 2 000 F pour un achat de 1 350 F. On me rend…",["650 F","750 F","550 F","1 650 F"],0,"2 000 − 1 350 = 650 F.")+
info("Le franc CFA est utilisé dans 14 pays d'Afrique. Au Sénégal, les pièces vont de 5 à 500 F et les billets de 500 à 10 000 F.")+
x("Combien de minutes dans 2 h 15 ?","120 + 15 = <b>135 min</b>.")+x("3 kg de poisson à 2 500 F le kg. Je paie avec 10 000 F. Monnaie ?","3 × 2 500 = 7 500 ; 10 000 − 7 500 = <b>2 500 F</b>.")],

["Triangles, quadrilatères et cercle",
ess(["Triangle : 3 côtés. Quadrilatère : 4 côtés.","Carré : 4 côtés égaux + 4 angles droits. Rectangle : 4 angles droits.","Cercle : tous les points à la même distance du <b>centre</b> (le rayon)."])+
fig(`<svg viewBox="0 0 320 110" stroke="#0B5D44" stroke-width="3" fill="#E7F3EC"><polygon points="20,95 70,15 120,95"/><rect x="140" y="25" width="70" height="70"/><circle cx="270" cy="60" r="40"/><line x1="270" y1="60" x2="310" y2="60" stroke="#C8102E"/><circle cx="270" cy="60" r="3" fill="#C8102E" stroke="none"/></svg>`,'triangle · carré · cercle (rayon en rouge)')+
T([['triangle équilatéral','3 côtés égaux'],['triangle isocèle','2 côtés égaux'],['triangle rectangle','1 angle droit']],['Triangle','Particularité'])+
q("Un quadrilatère avec 4 angles droits et 4 côtés égaux est un…",["rectangle","losange","carré","triangle"],2,"4 angles droits + 4 côtés égaux = carré.")+
h("Le cercle")+
p("Le <b>rayon</b> va du centre au cercle. Le <b>diamètre</b> traverse le cercle en passant par le centre : diamètre = 2 × rayon. On trace un cercle avec le <b>compas</b>.")+
q("Un cercle a un rayon de 4 cm. Son diamètre mesure…",["2 cm","4 cm","8 cm","16 cm"],2,"Diamètre = 2 × rayon = 8 cm.")+
box("Un carré est un rectangle particulier (ses 4 côtés sont égaux).")+
x("Combien de côtés a un pentagone ? un hexagone ?","Pentagone : <b>5</b>. Hexagone : <b>6</b>.")],

["Résoudre un problème",
ess(["Je lis deux fois et je trouve la <b>question</b>.","Je relève les <b>données utiles</b>.","Je calcule et je finis par une <b>phrase-réponse</b>."])+
meth("<ol><li>Je lis l'énoncé deux fois.</li><li>Je souligne la question.</li><li>J'entoure les données utiles.</li><li>Je choisis l'opération (ou les étapes).</li><li>Je calcule, je vérifie, j'écris la phrase-réponse.</li></ol>")+
T([['en tout, ensemble','+'],['reste, de moins, de plus que','−'],['chacun reçoit, partager','÷'],['fois, chaque, le prix de …','×']],['Mots-indices','Opération (souvent)'])+
ex("Une maman achète 3 kg de viande à 3 500 F le kg. Elle paie avec 15 000 F. Combien lui rend-on ?<br>Étape 1 — prix : 3 × 3 500 = 10 500 F.<br>Étape 2 — monnaie : 15 000 − 10 500 = 4 500 F.<br><b>Réponse : on lui rend 4 500 F.</b>")+
q("« 120 mangues sont partagées entre 8 enfants. Combien chacun en reçoit-il ? » Quelle opération ?",["120 + 8","120 − 8","120 × 8","120 ÷ 8"],3,"« Partager… chacun » : division. 120 ÷ 8 = 15 mangues.")+
q("Un car part avec 45 passagers ; 12 descendent puis 7 montent. Combien maintenant ?",["50","40","26","64"],1,"45 − 12 + 7 = 40.")+
warn("Une réponse sans unité (F, kg, m…) ou sans phrase est incomplète.")+
x("Un élève lit 15 pages par jour. Combien de jours pour un livre de 180 pages ?","180 ÷ 15 = <b>12 jours</b>.")+x("Moussa a 5 000 F. Il achète 2 cahiers à 600 F et un stylo à 250 F. Combien lui reste-t-il ?","2 × 600 + 250 = 1 450 ; 5 000 − 1 450 = <b>3 550 F</b>.")]
];
const B=[
 ["Comment lit-on 2 450 090 ?",["deux millions quatre cent cinquante mille quatre-vingt-dix","deux cent quarante-cinq mille quatre-vingt-dix","deux millions quarante-cinq mille neuf","vingt-quatre millions"],0,"Classes : 2 | 450 | 090."],
 ["1 million = ",["1 000","100 000","1 000 000","10 000 000"],2,"Six zéros."],
 ["246 × 35 = ",["8 610","7 380","8 160","1 230"],0,"1 230 + 7 380."],
 ["50 ÷ 8 = 6, reste…",["1","2","3","4"],1,"8 × 6 = 48 ; 50 − 48 = 2."],
 ["Le plus grand : ",["2,7","2,65","2,09","2,699"],0,"2,70 > 2,699."],
 ["10 − 2,4 = ",["8,6","7,6","8,4","7,4"],1,"10,0 − 2,4."],
 ["Les 3/4 de 20 = ",["5","12","15","16"],2,"20 ÷ 4 × 3."],
 ["3/4 en décimal = ",["0,34","0,75","0,43","3,4"],1,"3 ÷ 4 = 0,75."],
 ["1,5 L = … cL",["15","150","1 500","0,15"],1,"1 L = 100 cL."],
 ["2,4 kg = … g",["240","24","2 400","24 000"],2,"× 1 000."],
 ["Périmètre d'un rectangle 10 m × 4 m :",["40 m","28 m","14 m","40 m²"],1,"(10 + 4) × 2."],
 ["Aire d'un rectangle 10 m × 4 m :",["40 m²","28 m²","14 m²","40 m"],0,"10 × 4."],
 ["Deux droites qui ne se coupent jamais sont…",["perpendiculaires","parallèles","sécantes","obliques"],1,"Parallèles."],
 ["Un angle plus petit que l'angle droit est…",["obtus","plat","aigu","droit"],2,"Aigu."],
 ["2 kg d'oignons = 1 000 F. 5 kg = ?",["2 000 F","2 500 F","5 000 F","3 000 F"],1,"1 kg = 500 F."],
 ["Divisible par 5 :",["342","1 235","418","901"],1,"Se termine par 5."],
 ["Divisible par 3 :",["124","232","231","401"],2,"2+3+1 = 6."],
 ["48 × 5 = ",["240","200","480","2 400"],0,"480 ÷ 2."],
 ["De 7 h 45 à 11 h 20 :",["3 h 35 min","4 h 25 min","3 h 75 min","4 h 35 min"],0,"15 min + 3 h + 20 min."],
 ["1 h 30 min = … min",["130","90","100","80"],1,"60 + 30."],
 ["Je paie 5 000 F un pagne à 3 750 F. Monnaie ?",["1 250 F","2 250 F","1 750 F","1 350 F"],0,"5 000 − 3 750."],
 ["Rayon 5 cm → diamètre :",["2,5 cm","10 cm","25 cm","5 cm"],1,"2 × rayon."],
 ["Triangle avec 3 côtés égaux :",["isocèle","rectangle","équilatéral","scalène"],2,"Équilatéral."],
 ["« Partager entre » indique souvent…",["+","−","×","÷"],3,"La division."]
];
(window.SJ_CONTENT=window.SJ_CONTENT||[]).push(F.build('CM1|Mathématiques',L,B));
})();
