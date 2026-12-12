/* Sunu Jàng — Mathématiques CI, CP, CE1, CE2 au format v2 (cartes). Leçons courtes et claires. */
(function(){const F=window.SJF;if(!F)return;const {ess,p,h,st,q,x,box,ex,meth,warn,info,fig,fr,T}=F;
const push=o=>(window.SJ_CONTENT=window.SJ_CONTENT||[]).push(o);
const dots=(n,e)=>`<span style="font-size:1.5rem;letter-spacing:4px">${e.repeat(n)}</span>`;

/* ================= CI ================= */
push(F.build('CI|Mathématiques',[
["Compter jusqu'à 10",
ess(["Je montre chaque objet <b>une seule fois</b>.","Le dernier nombre dit = le nombre d'objets.","0 (zéro) = il n'y a rien."])+
p("Compte avec ton doigt : "+dots(3,'🥭')+"<br>« un, deux, trois » → il y a <b>3</b> mangues.")+
T([['1','2','3','4','5'],['6','7','8','9','10']])+
q("Combien d'étoiles ? "+dots(6,'⭐'),["5","6","7"],1,"Un, deux, trois, quatre, cinq, six : 6 étoiles.")+
box("✋ Une main = <b>5</b> doigts. ✋✋ Deux mains = <b>10</b> doigts.")+
q("Combien de doigts sur deux mains ?",["5","8","10"],2,"5 + 5 = 10.")],
["Les nombres jusqu'à 20",
ess(["Après 10 : onze, douze, treize… jusqu'à vingt.","12 = 1 dizaine (paquet de 10) + 2."])+
p("11 onze · 12 douze · 13 treize · 14 quatorze · 15 quinze · 16 seize · 17 dix-sept · 18 dix-huit · 19 dix-neuf · <b>20 vingt</b>")+
ex("🖐🖐 + ✌ = 10 + 2 = <b>12</b>")+
q("Quel nombre vient après 15 ?",["14","16","51"],1,"15, puis 16.")+
q("Comment écrit-on « dix-huit » ?",["81","18","108"],1,"1 dizaine et 8 unités : 18.")],
["Plus et moins",
ess(["On compare deux groupes : <b>plus</b>, <b>moins</b> ou <b>autant</b>.","&gt; plus grand · &lt; plus petit · = égal."])+
p(dots(4,'🍊')+" et "+dots(2,'🍌')+"<br>Il y a <b>plus</b> d'oranges : <b>4 &gt; 2</b>.")+
box("La bouche du signe s'ouvre vers le <b>plus grand</b> nombre : 7 &gt; 3 ; 2 &lt; 9.")+
q("Complète : 7 … 3",["&gt;","&lt;","="],0,"7 est plus grand que 3.")+
q("Complète : 5 … 5",["&gt;","&lt;","="],2,"Ils sont égaux.")],
["Ajouter",
ess(["Ajouter = mettre ensemble.","On écrit avec <b>+</b> et <b>=</b>."])+
ex("Awa a "+dots(3,'🍬')+". Maman lui en donne "+dots(2,'🍬')+".<br>3 + 2 = <b>5</b>")+
st([["Je pars du premier nombre","4"],["Je compte en plus","5, 6, 7"],["J'ai le résultat","4 + 3 = <b>7</b>"]])+
q("2 + 2 = ?",["3","4","22"],1,"Deux et encore deux : 4.")+
q("Moussa a 6 billes. Il en gagne 4. Combien en a-t-il ?",["10","2","9"],0,"6 + 4 = 10.")],
["Enlever",
ess(["Enlever = retirer.","On écrit avec <b>−</b> (moins).","Le résultat est plus petit."])+
ex("5 oiseaux "+dots(5,'🐦')+". 2 s'envolent.<br>5 − 2 = <b>3</b> oiseaux.")+
q("6 − 1 = ?",["7","5","4"],1,"Je recule de 1 : 5.")+
q("Fatou a 7 mangues. Elle en mange 2. Il en reste…",["9","5","4"],1,"7 − 2 = 5.")],
["Les formes",
ess(["Carré : 4 côtés égaux.","Rectangle : 4 côtés, 2 longs et 2 courts.","Triangle : 3 côtés. Rond : pas de côté."])+
fig(`<svg viewBox="0 0 320 90" stroke="#0B5D44" stroke-width="3" fill="#E7F3EC"><rect x="10" y="15" width="60" height="60"/><rect x="85" y="25" width="90" height="50"/><polygon points="190,75 220,15 250,75"/><circle cx="285" cy="45" r="30"/></svg>`,'carré · rectangle · triangle · rond')+
q("Combien de côtés a un triangle ?",["3","4","0"],0,"Tri = trois.")+
q("Une assiette a la forme d'un…",["carré","rond","triangle"],1,"Elle est ronde.")],
["Ranger : avant, après, entre",
ess(["Avant 5 : 4. Après 5 : 6.","Entre 7 et 9 : 8.","Ranger = du plus petit au plus grand."])+
p("1 · 2 · 3 · 4 · <b>5</b> · 6 · 7 · 8 · 9 · 10")+
q("Quel nombre est entre 7 et 9 ?",["6","8","10"],1,"7, 8, 9.")+
q("Range : 4 · 1 · 3",["1, 3, 4","4, 3, 1","3, 1, 4"],0,"Du plus petit au plus grand.")],
["Les doubles",
ess(["Le double = deux fois le même nombre.","Double de 3 : 3 + 3 = 6."])+
T([['1 + 1','2'],['2 + 2','4'],['3 + 3','6'],['4 + 4','8'],['5 + 5','10']])+
q("Le double de 4 = ?",["8","6","44"],0,"4 + 4 = 8.")]
],[
 ["Combien de doigts sur une main ?",["4","5","10","6"],1,"5 doigts."],
 ["Après 9 vient…",["8","10","11","19"],1,"9, 10."],
 ["3 + 4 = ?",["6","7","8","34"],1,"3 puis 4, 5, 6, 7."],
 ["8 − 3 = ?",["5","4","11","6"],0,"8, 7, 6, 5."],
 ["Le double de 5 = ?",["10","55","15","25"],0,"5 + 5."],
 ["Quel signe ? 2 … 6",["&gt;","&lt;","=","+"],1,"2 est plus petit."],
 ["Un carré a combien de côtés ?",["3","4","5","0"],1,"4 côtés égaux."],
 ["Entre 12 et 14 :",["11","13","15","10"],1,"12, 13, 14."]
]));

/* ================= CP ================= */
push(F.build('CP|Mathématiques',[
["Les nombres jusqu'à 100",
ess(["Après 69 : soixante-dix, soixante et onze…","Après 79 : quatre-vingts. Après 99 : <b>cent</b>."])+
T([['10','20','30','40','50'],['dix','vingt','trente','quarante','cinquante'],['60','70','80','90','100'],['soixante','soixante-dix','quatre-vingts','quatre-vingt-dix','cent']])+
q("Comment écrit-on « soixante-quinze » ?",["65","75","605"],1,"Soixante + quinze = 60 + 15 = 75.")+
q("Quel nombre vient après 99 ?",["100","910","98"],0,"Cent.")],
["Dizaines et unités",
ess(["10 unités = 1 dizaine.","Dans 47 : <b>4</b> dizaines et <b>7</b> unités."])+
T([['4','7']],['dizaines','unités'])+
ex("47 = 40 + 7 = 4 paquets de 10 et 7 bâtonnets.")+
q("Dans 63, le chiffre des dizaines est…",["3","6","63"],1,"6 dizaines (60) et 3 unités.")+
q("5 dizaines et 2 unités = ?",["25","52","7"],1,"50 + 2 = 52.")],
["L'addition",
ess(["J'ajoute d'abord les <b>unités</b>, puis les <b>dizaines</b>.","Je pose en colonnes."])+
st([["Unités","4 + 3 = 7"],["Dizaines","2 + 1 = 3"],["Résultat","24 + 13 = <b>37</b>"]])+
q("32 + 25 = ?",["57","75","47"],0,"2 + 5 = 7 ; 3 + 2 = 5 → 57.")+
q("Dans le car il y a 20 hommes et 15 femmes. Combien de passagers ?",["35","25","5"],0,"20 + 15 = 35.")],
["La soustraction",
ess(["J'enlève d'abord les unités, puis les dizaines.","Je vérifie avec une addition."])+
st([["Unités","8 − 5 = 3"],["Dizaines","4 − 2 = 2"],["Résultat","48 − 25 = <b>23</b>"]])+
box("Vérification : 23 + 25 = 48 ✔")+
q("67 − 34 = ?",["33","43","101"],0,"7 − 4 = 3 ; 6 − 3 = 3 → 33.")],
["Les doubles et les moitiés",
ess(["Double = 2 fois : double de 6 = 12.","Moitié = partager en 2 : moitié de 12 = 6."])+
T([['2','4','1'],['5','10','2 et demi'],['10','20','5'],['20','40','10']],['Nombre','Double','Moitié'])+
q("La moitié de 10 = ?",["20","5","2"],1,"10 partagé en 2 : 5 et 5.")+
q("Le double de 20 = ?",["40","10","22"],0,"20 + 20.")],
["Mesurer des longueurs",
ess(["On mesure avec une <b>règle</b>, en centimètres (cm).","1 mètre (m) = 100 cm."])+
st([["Je pose le 0 au bout de l'objet",""],["Je lis le nombre à l'autre bout","Le crayon mesure 12 cm."]])+
q("Pour mesurer une table, on utilise plutôt…",["le cm","le m","le kg"],1,"Une table fait environ 1 m.")+
warn("Commence toujours au <b>0</b> de la règle, pas au bord !")],
["La monnaie : le franc",
ess(["Au Sénégal, on paie en <b>francs CFA</b> (F).","Pièces : 5, 10, 25, 50, 100, 200, 500 F."])+
ex("Un pain coûte 150 F. Je donne une pièce de 100 F et une de 50 F : 100 + 50 = <b>150 F</b>.")+
q("2 pièces de 50 F = ?",["100 F","500 F","50 F"],0,"50 + 50 = 100.")+
q("J'ai 200 F. J'achète un bonbon à 50 F. Il me reste…",["150 F","250 F","100 F"],0,"200 − 50 = 150.")],
["Les nombres pairs et impairs",
ess(["Pair : se partage en 2 sans reste (2, 4, 6, 8, 10…).","Impair : 1, 3, 5, 7, 9…"])+
p("Un nombre est pair s'il se termine par <b>0, 2, 4, 6 ou 8</b>.")+
q("Lequel est pair ?",["7","14","21"],1,"14 se termine par 4.")]
],[
 ["Après 79 vient…",["80","710","70","89"],0,"Quatre-vingts."],
 ["Dans 85, le chiffre des unités :",["8","5","85","13"],1,"5 unités."],
 ["45 + 23 = ?",["68","58","22","78"],0,"5+3, 4+2."],
 ["59 − 26 = ?",["33","35","85","23"],0,"9−6, 5−2."],
 ["La moitié de 8 :",["4","16","2","6"],0,"8 ÷ 2."],
 ["1 m = … cm",["10","100","1 000","50"],1,"100 cm."],
 ["3 pièces de 100 F = ?",["300 F","103 F","30 F","1 000 F"],0,"100 × 3."],
 ["Lequel est impair ?",["12","20","15","8"],2,"15 se termine par 5."]
]));

/* ================= CE1 ================= */
push(F.build('CE1|Mathématiques',[
["Les nombres jusqu'à 1 000",
ess(["c · d · u : centaines, dizaines, unités.","1 centaine = 10 dizaines = 100.","Après 999 : <b>mille</b>."])+
T([['3','4','5']],['c','d','u'])+
ex("345 = 300 + 40 + 5 → trois cent quarante-cinq.")+
q("Comment écrit-on « six cent huit » ?",["68","608","680"],1,"6 centaines, 0 dizaine, 8 unités.")+
q("Le plus grand :",["499","510","501"],1,"5 centaines et 1 dizaine.")],
["L'addition avec retenue",
ess(["Si une colonne dépasse 9, j'écris les unités et je <b>retiens</b> 1.","La retenue va dans la colonne suivante."])+
st([["Unités : 8 + 5 = 13","J'écris 3, je retiens 1."],["Dizaines : 1 + 4 + 2 = 7","J'écris 7."],["Résultat","48 + 25 = <b>73</b>"]])+
q("57 + 36 = ?",["93","83","813"],0,"7 + 6 = 13 (je retiens 1) ; 1 + 5 + 3 = 9.")],
["La soustraction avec retenue",
ess(["Si le chiffre du haut est trop petit, j'ajoute 10 en haut…","… et 1 au chiffre du bas de la colonne suivante."])+
st([["Unités : 2 − 7 impossible","12 − 7 = 5"],["Dizaines : 6 − (2 + 1)","= 3"],["Résultat","62 − 27 = <b>35</b>"]])+
box("Vérifie : 35 + 27 = 62 ✔")+
q("81 − 45 = ?",["36","46","44"],0,"11 − 5 = 6 ; 8 − (4 + 1) = 3.")],
["La multiplication",
ess(["Multiplier = ajouter plusieurs fois le même nombre.","4 × 3 = 3 + 3 + 3 + 3 = 12."])+
ex("4 sacs de 3 oranges : 4 × 3 = <b>12</b> oranges.")+
q("5 × 2 = ?",["7","10","52"],1,"2 + 2 + 2 + 2 + 2.")+
q("3 rangées de 6 chaises. Combien de chaises ?",["9","18","36"],1,"3 × 6 = 18.")],
["Les tables de multiplication",
ess(["Table de 2 : les doubles.","Table de 5 : se termine par 0 ou 5.","Table de 10 : j'ajoute un 0."])+
T([['×2','2','4','6','8','10','12','14','16','18','20'],['×5','5','10','15','20','25','30','35','40','45','50']])+
q("6 × 5 = ?",["30","11","35"],0,"Table de 5 : 30.")+
q("7 × 10 = ?",["17","70","710"],1,"J'ajoute un 0.")],
["Les mesures de longueur",
ess(["1 m = 100 cm ; 1 km = 1 000 m.","Petites longueurs : cm. Grandes distances : km."])+
q("La distance Dakar – Thiès se mesure en…",["cm","m","km"],2,"Une grande distance : en km.")+
q("2 m = … cm",["20","200","2 000"],1,"2 × 100.")],
["L'heure",
ess(["Petite aiguille : les <b>heures</b>.","Grande aiguille : les <b>minutes</b>.","1 heure = 60 minutes."])+
fig(`<svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="52" fill="#fff" stroke="#0B5D44" stroke-width="4"/><g font-size="12" text-anchor="middle"><text x="60" y="22">12</text><text x="100" y="64">3</text><text x="60" y="106">6</text><text x="20" y="64">9</text></g><line x1="60" y1="60" x2="60" y2="22" stroke="#123" stroke-width="3"/><line x1="60" y1="60" x2="85" y2="60" stroke="#C8102E" stroke-width="5"/></svg>`,'Il est 3 heures')+
q("La grande aiguille sur 12, la petite sur 8. Il est…",["12 h","8 h","8 h 12"],1,"Grande sur 12 = heure pile : 8 h.")+
box("Grande aiguille sur 6 = <b>et demie</b> (30 min).")],
["Les figures planes",
ess(["Carré : 4 côtés égaux, 4 angles droits.","Rectangle : 4 angles droits.","Triangle : 3 côtés. Cercle : tracé au compas."])+
q("Un rectangle a combien d'angles droits ?",["2","3","4"],2,"4 angles droits.")+
q("On trace un cercle avec…",["une équerre","un compas","une règle"],1,"Le compas.")],
["Partager",
ess(["Partager en parts égales = diviser.","12 bonbons pour 3 enfants : 4 chacun."])+
ex("12 ÷ 3 = 4 car 3 × 4 = 12.")+
q("10 mangues pour 2 enfants : chacun reçoit…",["5","8","12"],0,"10 ÷ 2 = 5.")]
],[
 ["Dans 572, le chiffre des centaines :",["5","7","2","57"],0,"5 centaines."],
 ["38 + 47 = ?",["85","75","715","81"],0,"8+7=15, je retiens 1."],
 ["70 − 26 = ?",["44","54","56","46"],0,"10−6 ; 7−3."],
 ["4 × 5 = ?",["9","20","45","25"],1,"Table de 5."],
 ["9 × 2 = ?",["18","11","16","92"],0,"Double de 9."],
 ["1 km = … m",["100","1 000","10","10 000"],1,"1 000 m."],
 ["1 heure = … minutes",["100","24","60","30"],2,"60 min."],
 ["15 ÷ 3 = ?",["5","3","45","12"],0,"3 × 5."]
]));

/* ================= CE2 ================= */
push(F.build('CE2|Mathématiques',[
["Les nombres jusqu'à 10 000",
ess(["m · c · d · u : mille, centaines, dizaines, unités.","Un espace sépare les milliers : 4 506."])+
T([['4','5','0','6']],['m','c','d','u'])+
ex("4 506 = 4 000 + 500 + 6 → quatre mille cinq cent six.")+
q("Comment écrit-on « deux mille quarante » ?",["2 400","2 040","2 004"],1,"2 mille, 0 centaine, 4 dizaines, 0 unité.")],
["Multiplier par un nombre à deux chiffres",
ess(["Je multiplie par les unités, puis par les dizaines (avec un 0).","J'additionne les deux lignes."])+
st([["34 × 2","= 68"],["34 × 20","= 680"],["68 + 680","34 × 22 = <b>748</b>"]])+
q("15 × 12 = ?",["180","150","27"],0,"15 × 2 = 30 ; 15 × 10 = 150 ; 30 + 150 = 180.")],
["La division",
ess(["Diviser = partager en parts égales.","Je cherche dans la table : 35 ÷ 5 = 7 car 5 × 7 = 35.","Le reste est plus petit que le diviseur."])+
ex("23 ÷ 4 = 5, reste 3 (car 4 × 5 = 20 et 23 − 20 = 3).")+
q("48 ÷ 6 = ?",["8","6","42"],0,"6 × 8 = 48.")+
q("17 ÷ 5 = 3, reste…",["1","2","3"],1,"5 × 3 = 15 ; 17 − 15 = 2.")],
["Les fractions simples",
ess([`${fr(1,2)} = une moitié ; ${fr(1,4)} = un quart.`,"Le chiffre du bas dit en combien de parts on coupe."])+
fig(`<svg viewBox="0 0 220 80"><g stroke="#123" stroke-width="2"><rect x="10" y="10" width="50" height="60" fill="#F4A21E"/><rect x="60" y="10" width="50" height="60" fill="#fff"/><rect x="130" y="10" width="20" height="60" fill="#F4A21E"/><rect x="150" y="10" width="20" height="60" fill="#fff"/><rect x="170" y="10" width="20" height="60" fill="#fff"/><rect x="190" y="10" width="20" height="60" fill="#fff"/></g></svg>`,'½ · ¼')+
q(`La moitié de 20 F = ?`,["5 F","10 F","40 F"],1,"20 ÷ 2 = 10.")+
q(`Le quart de 12 = ?`,["3","4","6"],0,"12 ÷ 4 = 3.")],
["Masses et capacités",
ess(["Masse : kg et g. 1 kg = 1 000 g.","Capacité : litre (L). 1 L = 100 cL."])+
q("Un sac de riz se pèse en…",["g","kg","L"],1,"En kilogrammes.")+
q("On mesure l'huile en…",["L","kg","m"],0,"C'est un liquide : en litres.")+
box("La balance mesure la masse ; la bouteille graduée mesure la capacité.")],
["Les durées",
ess(["1 h = 60 min ; 1 jour = 24 h ; 1 semaine = 7 jours.","Durée = heure de fin − heure de début."])+
ex("L'école commence à 8 h et finit à 13 h : 13 − 8 = <b>5 heures</b>.")+
q("Combien de minutes dans 2 heures ?",["60","120","200"],1,"60 × 2.")+
q("De 9 h à 11 h 30, il passe…",["2 h 30","3 h","2 h"],0,"9 h → 11 h = 2 h ; + 30 min.")],
["Le périmètre",
ess(["Périmètre = le <b>tour</b> d'une figure.","J'additionne la longueur de tous les côtés."])+
ex("Rectangle de 6 m sur 4 m : 6 + 4 + 6 + 4 = <b>20 m</b>.")+
q("Périmètre d'un carré de 5 cm de côté ?",["10 cm","20 cm","25 cm"],1,"4 côtés : 5 × 4 = 20.")],
["Résoudre un problème",
ess(["Je lis 2 fois et je trouve la <b>question</b>.","Je choisis l'opération.","Je finis par une phrase-réponse."])+
T([['en tout','+'],['il reste','−'],['chacun, partager','÷'],['fois, chaque','×']],['Mots-indices','Opération'])+
ex("Un cahier coûte 300 F. Combien coûtent 4 cahiers ?<br>4 × 300 = 1 200. <b>Les 4 cahiers coûtent 1 200 F.</b>")+
q("Il y a 36 élèves en 4 groupes égaux. Combien par groupe ?",["9","32","40"],0,"36 ÷ 4 = 9.")],
["Les tables de 6 à 9",
ess(["Astuce : 6 × 7 = 7 × 6.","Table de 9 : la somme des chiffres fait 9 (18, 27, 36…)."])+
T([['×6','6','12','18','24','30','36','42','48','54','60'],['×9','9','18','27','36','45','54','63','72','81','90']])+
q("8 × 7 = ?",["54","56","64"],1,"8 × 7 = 56.")+
q("9 × 6 = ?",["54","45","63"],0,"5 + 4 = 9 ✔.")]
],[
 ["3 207 se lit…",["trois mille deux cent sept","trois cent vingt-sept","trois mille vingt-sept","trente-deux mille sept"],0,"3 | 207."],
 ["23 × 11 = ?",["253","233","243","34"],0,"23 + 230."],
 ["56 ÷ 7 = ?",["8","9","7","6"],0,"7 × 8."],
 ["29 ÷ 6 = 4, reste…",["3","5","4","1"],1,"6 × 4 = 24."],
 ["Le quart de 20 :",["5","4","10","80"],0,"20 ÷ 4."],
 ["2 kg = … g",["200","2 000","20","20 000"],1,"× 1 000."],
 ["3 h = … min",["90","180","300","120"],1,"60 × 3."],
 ["Périmètre d'un carré de 7 m :",["14 m","28 m","49 m","21 m"],1,"7 × 4."],
 ["7 × 7 = ?",["49","42","56","77"],0,"49."]
]));
})();
