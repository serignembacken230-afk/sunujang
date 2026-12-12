/* Sunu Jàng — Français CI, CP, CE1, CE2, CM1 au format v2 (cartes). */
(function(){const F=window.SJF;if(!F)return;const {ess,p,h,st,q,x,box,ex,meth,warn,info,T}=F;
const push=o=>(window.SJ_CONTENT=window.SJ_CONTENT||[]).push(o);
const big=t=>`<p style="font-size:1.6rem;text-align:center;letter-spacing:2px;margin:10px 0"><b>${t}</b></p>`;

/* ================= CI ================= */
push(F.aug(F.build('CI|Français',[
["Les voyelles",
ess(["Les 6 voyelles : <b>a e i o u y</b>.","On les entend bien quand on les dit."])+
big("a · e · i · o · u · y")+
ex("<b>a</b> comme <b>a</b>nanas 🍍 · <b>i</b> comme <b>i</b>gname · <b>o</b> comme <b>o</b>rdinateur 💻 · <b>u</b> comme <b>u</b>sine")+
q("Quelle lettre est une voyelle ?",["b","o","m"],1,"o est une voyelle.")+
q("Par quelle voyelle commence « ami » ?",["a","i","e"],0,"a-mi.")],
["Les premières consonnes",
ess(["Les autres lettres sont des <b>consonnes</b> : b, c, d, f, l, m, p, r, s, t…","Une consonne + une voyelle = une syllabe."])+
big("m · l · p · r · s · t")+
ex("<b>m</b> comme <b>m</b>angue 🥭 · <b>p</b> comme <b>p</b>oisson 🐟 · <b>t</b> comme <b>t</b>able")+
q("Par quelle lettre commence « lune » ?",["n","l","u"],1,"l-une.")],
["Lire des syllabes",
ess(["m + a = <b>ma</b>","p + a = <b>pa</b> ; l + i = <b>li</b>"])+
T([['ma','me','mi','mo','mu'],['la','le','li','lo','lu'],['pa','pe','pi','po','pu']])+
q("t + o = ?",["ot","to","ta"],1,"t puis o : to.")+
q("Quelle syllabe entends-tu au début de « papa » ?",["pa","po","ap"],0,"pa-pa.")],
["Lire des mots",
ess(["Un mot = des syllabes collées.","pa + pa = <b>papa</b> ; ma + li = <b>Mali</b>."])+
big("ma·man · ta·ble · mo·to")+
q("Combien de syllabes dans « tomate » ?",["2","3","4"],1,"to-ma-te.")+
q("li + me = ?",["mile","lime","lame"],1,"li-me.")],
["Se présenter et saluer",
ess(["« Bonjour ! Je m'appelle … »","« J'ai … ans. J'habite à … »"])+
ex("— Bonjour ! Je m'appelle <b>Awa</b>. J'ai <b>6 ans</b>. J'habite à <b>Thiès</b>.<br>— Bonjour Awa ! Moi, c'est Moussa.")+
q("Le matin, je dis…",["Bonsoir","Bonjour","Bonne nuit"],1,"Bonjour.")+
q("Pour dire son nom, on dit…",["J'ai…","Je m'appelle…","J'habite…"],1,"Je m'appelle…")],
["Écrire son prénom",
ess(["Un prénom commence par une <b>majuscule</b>.","Awa, Moussa, Fatou, Ibrahima."])+
p("Majuscule = grande lettre : A, M, F, I.")+
q("Comment écrire le prénom ?",["awa","Awa","aWA"],1,"Grande lettre au début : Awa.")]
],[
 ["Une voyelle :",["t","e","s","p"],1,"e."],
 ["m + i = ?",["im","mi","ma","me"],1,"mi."],
 ["Combien de syllabes dans « banane » ?",["2","3","1","4"],1,"ba-na-ne."],
 ["Un prénom commence par…",["une minuscule","une majuscule","un point","un chiffre"],1,"Une majuscule."],
 ["Le soir, je dis…",["Bonjour","Bonsoir","Au revoir ma nuit","Merci"],1,"Bonsoir."]
])));

/* ================= CP ================= */
push(F.aug(F.build('CP|Français',[
["Les sons simples",
ess(["Un son peut s'écrire avec une lettre : a, i, o, l, r…","On écoute bien chaque son du mot."])+
ex("rat → r-a · lit → l-i · vélo → v-é-l-o")+
q("Quel son entends-tu au début de « riz » ?",["l","r","s"],1,"r-iz.")],
["Les sons complexes (ou, on, an, oi)",
ess(["Deux lettres pour un son : <b>ou</b>, <b>on</b>, <b>an</b>, <b>oi</b>.","« oi » se lit [wa]."])+
T([['ou','loup, mouton'],['on','ballon, savon'],['an','maman, banane'],['oi','roi, poisson']],['Son','Exemples'])+
q("Dans « bouteille », j'entends…",["on","ou","oi"],1,"b-ou-teille.")+
q("Quel mot contient le son « oi » ?",["voiture","vache","vélo"],0,"v-oi-ture.")],
["Lire une phrase",
ess(["Une phrase commence par une majuscule.","Elle finit par un point."])+
big("Moussa lit un livre.")+
q("Qui lit un livre ?",["Awa","Moussa","Maman"],1,"Moussa lit un livre.")+
q("Combien de mots dans « Le chat dort. » ?",["2","3","4"],1,"Le · chat · dort.")],
["La majuscule et le point",
ess(["<b>Majuscule</b> au début de la phrase et des prénoms.","<b>Point</b> à la fin de la phrase."])+
ex("<b>F</b>atou va à l'école<b>.</b>")+
q("Quelle phrase est bien écrite ?",["fatou mange.","Fatou mange.","Fatou mange"],1,"Majuscule et point.")],
["Le nom et l'article",
ess(["Le <b>nom</b> désigne une personne, un animal, une chose.","Devant : un, une, le, la, les (les articles)."])+
ex("<b>le</b> chat · <b>une</b> table · <b>les</b> enfants")+
q("Dans « la maison », le nom est…",["la","maison"],1,"maison est le nom ; la est l'article.")+
q("Quel article ? … orange",["un","une"],1,"une orange.")],
["Écrire une petite phrase",
ess(["Qui ? + fait quoi ? : <b>Awa danse.</b>","Majuscule au début, point à la fin."])+
st([["Qui ?","Le bébé"],["Fait quoi ?","dort"],["J'écris","Le bébé dort."]])+
q("Remets dans l'ordre : mange / Ali / riz / du",["Ali mange du riz.","Riz Ali mange du.","Mange du riz Ali."],0,"Qui ? Ali. Fait quoi ? mange du riz.")]
],[
 ["Dans « mouton » j'entends…",["oi","ou","an","in"],1,"m-ou-ton."],
 ["« Roi » contient le son…",["oi","ou","on","ri"],0,"r-oi."],
 ["Une phrase finit par…",["une virgule","un point","une majuscule","rien"],1,"Un point."],
 ["Article :",["chien","les","mange","grand"],1,"les."],
 ["Quel est le nom ? « un ballon »",["un","ballon"],1,"ballon."]
])));

/* ================= CE1 ================= */
push(F.aug(F.build('CE1|Français',[
["La phrase",
ess(["Une phrase a un <b>sens</b>.","Majuscule au début, point à la fin (. ? !)."])+
ex("✅ Le pêcheur répare son filet.<br>❌ filet pêcheur le son.")+
q("Laquelle est une phrase ?",["La pirogue rentre au port.","pirogue la port au.","rentre port la"],0,"Elle a un sens, une majuscule et un point.")],
["Le nom : genre et nombre",
ess(["Genre : <b>masculin</b> (un, le) ou <b>féminin</b> (une, la).","Nombre : <b>singulier</b> (1) ou <b>pluriel</b> (plusieurs, souvent + s)."])+
T([['un garçon','une fille'],['le lion','la lionne']],['Masculin','Féminin'])+
ex("un livre → des livre<b>s</b>")+
q("« Une table » est…",["masculin","féminin"],1,"une → féminin.")+
q("Le pluriel de « un mouton » :",["des mouton","des moutons","les mouton"],1,"On ajoute s.")],
["Le verbe et le sujet",
ess(["Le <b>verbe</b> dit l'action : danser, manger.","Le <b>sujet</b> dit qui fait l'action."])+
ex("<b>Awa</b> (sujet) <b>danse</b> (verbe).")+
meth("Pour trouver le sujet : « <b>Qui est-ce qui</b> danse ? » → Awa.")+
q("Dans « Le coq chante », le verbe est…",["Le coq","chante"],1,"L'action : chante.")+
q("Dans « Les enfants jouent », le sujet est…",["Les enfants","jouent"],0,"Qui est-ce qui joue ? Les enfants.")],
["Le présent des verbes en -er",
ess(["Terminaisons : <b>-e, -es, -e, -ons, -ez, -ent</b>.","On entend pareil : je chante, tu chantes, il chante."])+
T([['je','chante'],['tu','chantes'],['il / elle','chante'],['nous','chantons'],['vous','chantez'],['ils / elles','chantent']],['','chanter'])+
q("Nous … (jouer)",["jouons","jouez","joue"],0,"nous → -ons.")+
q("Elles … (parler)",["parle","parlent","parlez"],1,"ils/elles → -ent.")],
["Les sons qui se ressemblent",
ess(["Bien écouter : <b>p/b</b>, <b>t/d</b>, <b>f/v</b>, <b>s/z</b>.","Main sur la gorge : b, d, v, z font vibrer."])+
ex("poule / boule · tôt / dos · fou / vous")+
q("Complète : une …oule (on joue avec)",["p","b"],1,"une boule.")],
["Lire et comprendre une histoire",
ess(["Je cherche : <b>qui ?</b> <b>où ?</b> <b>quand ?</b> <b>que se passe-t-il ?</b>"])+
ex("« Ce matin, Ndèye va au marché avec sa grand-mère. Elle achète des tomates et du poisson. »")+
q("Qui va au marché ?",["Ndèye et sa grand-mère","Ndèye et son père","La grand-mère seule"],0,"Ndèye va au marché avec sa grand-mère.")+
q("Quand ?",["Ce soir","Ce matin","Hier"],1,"Ce matin.")],
["Écrire un petit texte",
ess(["3 phrases : début, milieu, fin.","Je relis : majuscules, points, accords."])+
st([["Début","Samedi, je suis allé à la plage."],["Milieu","J'ai joué au ballon avec mon cousin."],["Fin","Le soir, nous sommes rentrés fatigués mais contents."]])+
box("Je relis toujours mon texte avant de le rendre.")]
],[
 ["Le féminin de « le chat » :",["la chate","la chatte","une chat","le chatte"],1,"la chatte."],
 ["Le pluriel de « une fleur » :",["des fleur","des fleurs","les fleure","une fleurs"],1,"des fleurs."],
 ["Dans « Papa lit », le verbe :",["Papa","lit"],1,"lit."],
 ["Tu … (danser)",["danse","danses","dansez","dansent"],1,"tu → -es."],
 ["Vous … (marcher)",["marchons","marchez","marchent","marche"],1,"vous → -ez."]
])));

/* ================= CE2 ================= */
push(F.aug(F.build('CE2|Français',[
["Les types de phrases",
ess(["Déclarative : raconte → <b>.</b>","Interrogative : pose une question → <b>?</b>","Exclamative : émotion → <b>!</b> · Impérative : ordre."])+
T([['déclarative','Il pleut.'],['interrogative','Il pleut ?'],['exclamative','Quelle pluie !'],['impérative','Ferme la fenêtre.']])+
q("« Où vas-tu ? » est une phrase…",["déclarative","interrogative","exclamative"],1,"Elle pose une question.")],
["Le groupe nominal et l'adjectif",
ess(["Groupe nominal = article + nom (+ adjectif).","L'adjectif dit comment est le nom."])+
ex("une <b>grande</b> maison <b>blanche</b>")+
q("Dans « un vieux baobab », l'adjectif est…",["un","vieux","baobab"],1,"vieux décrit le baobab.")+
box("L'adjectif s'accorde : une robe vert<b>e</b>, des pagnes neuf<b>s</b>.")],
["Présent, futur et passé composé",
ess(["Présent : maintenant. Futur : plus tard. Passé composé : c'est fini.","Futur : -rai, -ras, -ra… Passé composé : avoir/être + participe."])+
T([['Aujourd\'hui, je mange.'],['Demain, je mangerai.'],['Hier, j\'ai mangé.']])+
q("« Demain, nous … au stade. » (aller)",["allons","irons","sommes allés"],1,"Demain → futur : nous irons.")+
q("« Hier, Awa … une lettre. » (écrire)",["écrit","écrira","a écrit"],2,"Hier → passé composé.")],
["Le pluriel des noms",
ess(["En général + <b>s</b>.","-eau, -au, -eu → + <b>x</b> (des bateaux).","-al → <b>-aux</b> (un cheval, des chevaux)."])+
q("Le pluriel de « un journal » :",["des journals","des journaux","des journales"],1,"-al → -aux.")+
q("Le pluriel de « un cadeau » :",["des cadeaus","des cadeaux"],1,"-eau → x.")],
["a/à, et/est, son/sont",
ess(["<b>a</b> = avait · <b>à</b> sinon.","<b>est</b> = était · <b>et</b> = et puis.","<b>sont</b> = étaient · <b>son</b> = le sien."])+
ex("Il <b>a</b> (avait ✔) un vélo. Il va <b>à</b> Kaolack.")+
q("Il va … l'école.",["a","à"],1,"« avait l'école » ne marche pas → à.")+
q("Les fruits … mûrs.",["son","sont"],1,"Les fruits étaient mûrs → sont.")],
["Les synonymes et les contraires",
ess(["Synonyme : même sens (content = joyeux).","Contraire : sens opposé (grand ≠ petit)."])+
q("Un synonyme de « rapide » :",["lent","vite","grand"],1,"rapide = vite.")+
q("Le contraire de « ouvrir » :",["fermer","partir","sortir"],0,"ouvrir ≠ fermer.")],
["Raconter une histoire",
ess(["Situation de départ → problème → solution → fin.","Mots utiles : d'abord, ensuite, soudain, enfin."])+
st([["D'abord","Lamine part pêcher."],["Soudain","Le vent se lève, la pirogue tangue."],["Ensuite","Il rame de toutes ses forces."],["Enfin","Il arrive au rivage, sain et sauf."]])+
q("Quel mot sert à introduire la fin ?",["Soudain","Enfin","D'abord"],1,"Enfin.")]
],[
 ["« Quelle belle journée ! » est…",["déclarative","exclamative","interrogative","impérative"],1,"Le point d'exclamation."],
 ["Le pluriel de « un animal » :",["des animals","des animaux","des animales","des animeaux"],1,"-al → -aux."],
 ["Il … faim. (a / à)",["a","à"],0,"Il avait faim."],
 ["Le chien … malade. (est / et)",["est","et"],0,"était malade."],
 ["Contraire de « propre » :",["sale","beau","neuf","clair"],0,"sale."],
 ["Demain, tu … (finir)",["finis","finiras","as fini","finissais"],1,"Futur."]
])));

/* ================= CM1 ================= */
push(F.aug(F.build('CM1|Français',[
["La phrase et ses groupes",
ess(["Groupe sujet + groupe verbal (+ compléments).","On peut déplacer ou supprimer certains groupes."])+
ex("[<b>Les pêcheurs</b>] [<b>rentrent</b>] [au port] [le soir].")+
q("Dans « Mon oncle cultive du mil », le groupe sujet est…",["Mon oncle","cultive","du mil"],0,"Qui est-ce qui cultive ? Mon oncle.")],
["Les compléments du verbe",
ess(["COD : répond à « quoi ? / qui ? » sans préposition.","COI : après à / de.","Compléments circonstanciels : où ? quand ? comment ?"])+
ex("Awa offre <b>un livre</b> (COD) <b>à son frère</b> (COI) <b>ce matin</b> (CC de temps).")+
q("« Il pense à ses vacances » : « à ses vacances » est un…",["COD","COI","sujet"],1,"Après « à » : COI.")+
q("« Nous jouons dans la cour » : « dans la cour » répond à…",["quand ?","où ?","comment ?"],1,"Complément de lieu.")],
["L'imparfait et le passé simple",
ess(["Imparfait : description, habitude (-ais, -ait, -aient).","Passé simple : action courte du récit (il chanta, ils finirent)."])+
ex("Le soleil <b>brillait</b> (décor). Soudain, un lion <b>sortit</b> (action).")+
T([['je','chantais','chantai'],['il','chantait','chanta'],['ils','chantaient','chantèrent']],['','Imparfait','Passé simple'])+
q("« Chaque jour, il … (marcher) jusqu'à l'école. »",["marcha","marchait"],1,"Habitude → imparfait.")],
["Les accords dans le groupe nominal",
ess(["L'article et l'adjectif s'accordent avec le nom.","Féminin : + e ; pluriel : + s."])+
ex("un petit garçon → des petit<b>s</b> garçon<b>s</b> · une petit<b>e</b> fille")+
q("Accorde : des cases (rond)",["rond","ronde","rondes"],2,"féminin pluriel : rondes.")],
["Le dictionnaire et les familles de mots",
ess(["Les mots sont rangés dans l'<b>ordre alphabétique</b>.","Une famille : mots avec le même radical (terre, terrain, enterrer)."])+
q("Quel mot vient en premier dans le dictionnaire ?",["mangue","maison","marché"],1,"mai < man < mar.")+
q("Quel mot est de la famille de « dent » ?",["dentiste","danse","dans"],0,"dent → dentiste.")],
["La lettre",
ess(["Lieu et date · formule d'appel · message · formule de politesse · signature."])+
ex("Touba, le 12 décembre 2026<br>Cher cousin,<br>Je t'écris pour t'annoncer…<br>Je t'embrasse.<br>Moussa")+
q("Où met-on la date ?",["À la fin","En haut","Au milieu"],1,"En haut, avec le lieu.")],
["Le résumé d'un texte",
ess(["Garder l'<b>essentiel</b> : qui, quoi, où, quand.","Phrases courtes, avec ses propres mots."])+
meth("<ol><li>Je lis le texte deux fois.</li><li>Je souligne les idées importantes.</li><li>J'écris 2 ou 3 phrases.</li></ol>")+
q("Un bon résumé est…",["plus long que le texte","court et fidèle","une copie"],1,"Court et fidèle.")]
],[
 ["« Les élèves écoutent le maître » : le COD est…",["Les élèves","écoutent","le maître"],2,"Écoutent qui ? le maître."],
 ["Imparfait de « finir », il… ",["finit","finissait","finira","a fini"],1,"-ait."],
 ["Passé simple de « parler », ils…",["parlaient","parlèrent","parleront","parlent"],1,"-èrent."],
 ["Accord : des fleurs (blanc)",["blanc","blancs","blanches","blanche"],2,"féminin pluriel."],
 ["Ordre alphabétique : le premier",["école","éclair","écrire","écureuil"],1,"écl < éco < écr < écu."]
])));
})();
