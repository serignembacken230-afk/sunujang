/* Sunu Jàng — Collège 6e, 5e, 4e au format v2 : « L'essentiel » + questions « À toi ! » autour des leçons existantes, et questions de quiz en plus. */
(function(){const F=window.SJF;if(!F)return;const {ess,q}=F;
const out={enrich:{},bankAdd:{}};(window.SJ_CONTENT=window.SJ_CONTENT||[]).push(out);
// E(clés, [[ [points essentiels], [question, options, bonne, explication], … ], …], banque)
const E=(keys,arr,bank)=>[].concat(keys).forEach(key=>{arr.forEach((a,i)=>{out.enrich[key+'|'+i]={pre:ess(a[0]),post:a.slice(1).map(z=>q(...z)).join('')}});
 if(bank)out.bankAdd[key]=(out.bankAdd[key]||[]).concat(bank)});

/* ======================= 6e ======================= */
E('6e|Mathématiques',[
[["Un espace sépare les classes : 12 450 ; la virgule sépare la partie entière.","Pour comparer des décimaux : même nombre de chiffres après la virgule (2,5 = 2,50)."],["Le plus grand :",["3,09","3,9","3,19"],1,"3,90 > 3,19 > 3,09."]],
[["Addition / soustraction : j'aligne les virgules.","Multiplication : je compte les chiffres après la virgule.","× 10, × 100 : la virgule avance vers la droite."],["2,5 × 100 = ?",["25","250","2,500"],1,"La virgule avance de 2 rangs."]],
[["Diviseur de 24 : 1, 2, 3, 4, 6, 8, 12, 24.","Critères : par 2 (pair), 3 (somme des chiffres), 5 (0 ou 5), 9, 10."],["Lequel est divisible par 9 ?",["234","325","418"],0,"2 + 3 + 4 = 9."]],
[["Numérateur sur dénominateur : 3/4.","On ne change pas une fraction en multipliant haut et bas par le même nombre : 1/2 = 2/4."],["2/3 = … /12",["6","8","4"],1,"× 4 en haut et en bas."]],
[["Segment [AB] : limité. Droite (AB) : infinie. Demi-droite [AB) : un côté infini.","Cercle de centre O et de rayon r : tous les points à la distance r de O."],["Une droite a…",["deux extrémités","une extrémité","aucune extrémité"],2,"Elle est infinie des deux côtés."]],
[["Aigu < 90° ; droit = 90° ; obtus entre 90° et 180° ; plat = 180°.","On mesure avec le rapporteur, en partant du 0."],["Un angle de 120° est…",["aigu","obtus","plat"],1,"Entre 90° et 180°."]],
[["Symétrie axiale = pliage le long d'un axe.","Le symétrique garde les longueurs et les angles."],["Le symétrique d'un segment de 5 cm mesure…",["5 cm","10 cm","2,5 cm"],0,"La symétrie conserve les longueurs."]],
[["Périmètre = tour (m) ; aire = surface (m²).","Rectangle : A = L × l ; triangle : A = b × h ÷ 2 ; disque : A = π × r²."],["Aire d'un triangle de base 6 cm et hauteur 4 cm :",["24 cm²","12 cm²","10 cm²"],1,"6 × 4 ÷ 2 = 12."]],
[["Proportionnel : on multiplie toujours par le même nombre.","20 % de 500 = 500 × 20 ÷ 100 = 100."],["10 % de 3 000 F = ?",["30 F","300 F","3 000 F"],1,"3 000 ÷ 10."]]
],[["0,5 + 0,25 = ?",["0,30","0,75","0,525","7,5"],1,"Aligne les virgules."],["Divisible par 3 :",["124","312","401","215"],1,"3+1+2 = 6."],["1/4 = … /20",["4","5","10","2"],1,"× 5."],["Angle droit = ",["45°","90°","180°","360°"],1,"90°."],["25 % de 400 = ",["25","100","40","250"],1,"Le quart de 400."],["Aire d'un carré de 7 cm :",["28 cm²","49 cm²","14 cm²","21 cm²"],1,"7 × 7."]]);

E('6e|Français',[
[["Une phrase : majuscule + sens + ponctuation finale.","Point, point d'interrogation, point d'exclamation."],["« Quel beau temps ! » se termine par…",["un point d'exclamation","un point d'interrogation","un point"],0,"Exclamation : émotion."]],
[["Classes variables : nom, déterminant, adjectif, pronom, verbe.","Invariables : adverbe, préposition, conjonction."],["« rapidement » est…",["un adjectif","un adverbe","un verbe"],1,"Il est invariable et précise le verbe."]],
[["Déterminants : articles (le, un), possessifs (mon), démonstratifs (ce).","Ils s'accordent avec le nom."],["Dans « ces livres », « ces » est un déterminant…",["possessif","démonstratif","article"],1,"ce, cet, cette, ces."]],
[["Présent : ce qui se passe maintenant ou vérité générale.","Futur : -rai, -ras, -ra, -rons, -rez, -ront."],["Nous … (finir) demain.",["finissons","finirons","finirions"],1,"Futur : -rons."]],
[["Le conte commence souvent par « Il était une fois »…","Situation initiale → élément perturbateur → péripéties → dénouement → situation finale.","Personnages typiques : Leuk le lièvre, Bouki l'hyène."],["Dans les contes sénégalais, Leuk le lièvre est…",["bête et lent","rusé","méchant"],1,"Il gagne par la ruse."]],
[["Décrire = faire voir : couleurs, formes, sons, odeurs.","Organiser : de près à loin, de haut en bas."],["Quel mot aide à situer dans une description ?",["à gauche","hier","mais"],0,"Indicateur de lieu."]],
[["Famille de mots : même radical (terre, terrain, atterrir).","Sens propre / sens figuré : « une tête de lion » / « la tête de la classe »."],["« Il a un cœur de pierre » est au sens…",["propre","figuré"],1,"Il n'a pas vraiment un cœur en pierre."]]
],[["Classe de « et » :",["adverbe","conjonction","préposition","nom"],1,"Conjonction de coordination."],["Futur de « aller », je…",["vais","irai","allais","aille"],1,"irai."],["« Mon », « ta », « leurs » sont des déterminants…",["démonstratifs","possessifs","articles","numéraux"],1,"possessifs."],["Le moment qui lance l'action d'un conte :",["situation initiale","élément perturbateur","dénouement","morale"],1,"Élément perturbateur."]]);

E('6e|Histoire-Géo',[
[["Sources écrites, orales (griots), matérielles (objets, monuments).","Av. J.-C. / apr. J.-C. ; 1 siècle = 100 ans."],["L'an 2026 est au … siècle.",["XXe","XXIe","XIXe"],1,"De 2001 à 2100 : XXIe siècle."]],
[["L'Afrique est le berceau de l'humanité.","Paléolithique (pierre taillée, chasse) → Néolithique (agriculture, élevage)."],["Au Néolithique, l'homme devient…",["chasseur","agriculteur","pilote"],1,"Il cultive et élève : il se sédentarise."]],
[["Civilisation née le long du Nil, en Afrique.","Pharaon, pyramides, hiéroglyphes."],["L'écriture égyptienne s'appelle…",["l'alphabet","les hiéroglyphes","le cunéiforme"],1,"Les hiéroglyphes."]],
[["Cités-États (Athènes, Sparte).","Athènes invente la démocratie ; Jeux olympiques."],["La démocratie est née à…",["Rome","Athènes","Memphis"],1,"Athènes, Ve siècle av. J.-C."]],
[["Rome : de la royauté à la République puis à l'Empire.","Routes, aqueducs, droit romain, latin."],["La langue des Romains :",["le grec","le latin","l'arabe"],1,"Le latin."]],
[["La Terre tourne sur elle-même en 24 h (jour/nuit).","Elle tourne autour du Soleil en 365 jours (une année)."],["Le jour et la nuit sont dus à…",["la rotation de la Terre","la Lune","les nuages"],0,"La Terre tourne sur elle-même."]],
[["Équateur, méridien de Greenwich.","Latitude (Nord/Sud), longitude (Est/Ouest)."],["Le Sénégal est dans l'hémisphère…",["Nord","Sud"],0,"Au nord de l'équateur."]],
[["6 continents (Afrique, Amérique, Asie, Europe, Océanie, Antarctique).","5 océans : Pacifique, Atlantique, Indien, Arctique, Austral."],["Le plus grand océan :",["Atlantique","Pacifique","Indien"],1,"Le Pacifique."]]
],[["Le Néolithique invente…",["l'agriculture","l'écriture","la roue de voiture","internet"],0,"L'agriculture."],["Le fleuve de l'Égypte ancienne :",["Niger","Nil","Sénégal","Congo"],1,"Le Nil."],["La Terre fait le tour du Soleil en…",["24 h","1 mois","365 jours","10 ans"],2,"Environ 365 jours."],["Océan qui borde le Sénégal :",["Indien","Atlantique","Pacifique","Arctique"],1,"Atlantique."]]);

E('6e|Anglais',[
[["Hello! / Good morning! / My name is…","How are you? — I'm fine, thank you."],["« How are you? » → réponse :",["I'm ten.","I'm fine, thanks.","I'm Awa."],1,"How are you? = Comment vas-tu ?"]],
[["A, B, C… ; one, two, three… twenty.","What's your phone number?"],["« twelve » = ?",["2","12","20"],1,"twelve = 12."]],
[["father, mother, brother, sister, grandfather.","This is my sister."],["La sœur de ton père est ton…",["uncle","aunt","cousin"],1,"aunt = tante."]],
[["Monday … Sunday ; January … December.","Colours: red, green, yellow, blue."],["Les couleurs du drapeau sénégalais :",["red, white, blue","green, yellow, red","black, green"],1,"green, yellow, red."]],
[["classroom, teacher, pupil, book, pen.","What's this? — It's a ruler."],["« teacher » = ?",["élève","professeur","livre"],1,"teacher = professeur."]],
[["I am, you are, he/she is…","I have got, he has got…"],["She … a sister.",["have got","has got","is"],1,"he/she/it → has got."]]
],[["« Good night » se dit…",["le matin","le soir en partant dormir","à midi","en arrivant"],1,"Bonne nuit."],["« Wednesday » = ",["mardi","mercredi","jeudi","samedi"],1,"mercredi."],["We … pupils.",["is","are","am","be"],1,"we are."]]);

E('6e|SVT',[
[["Le vivant naît, se nourrit, respire, grandit, se reproduit, meurt.","Une pierre n'est pas vivante."],["Lequel est vivant ?",["un caillou","un baobab","l'eau"],1,"Le baobab grandit, respire, se reproduit."]],
[["La cellule est l'unité du vivant.","Membrane, cytoplasme, noyau ; les plantes ont aussi une paroi et des chloroplastes."],["On observe une cellule avec…",["une loupe simple","un microscope","des jumelles"],1,"Elle est trop petite : le microscope."]],
[["On classe selon ce que les êtres vivants <b>possèdent</b> (vertèbres, poils, plumes…).","Vertébrés : poissons, amphibiens, reptiles, oiseaux, mammifères."],["La chauve-souris a des poils et allaite : c'est…",["un oiseau","un mammifère","un reptile"],1,"Poils + mamelles = mammifère."]],
[["Racine, tige, feuilles, fleur.","La fleur donne le fruit, qui contient les graines."],["Le fruit vient de…",["la racine","la fleur","la feuille"],1,"La fleur se transforme en fruit."]],
[["Peuplement d'un milieu = êtres vivants qui y vivent.","Il varie selon les saisons (hivernage / saison sèche)."],["Pendant l'hivernage, la végétation…",["disparaît","augmente","ne change pas"],1,"Avec la pluie, les plantes poussent."]],
[["Le sol : couche superficielle, avec humus, sable, argile.","Il abrite vers de terre, insectes, champignons."],["L'humus vient…",["des roches","de la décomposition des débris","de l'eau"],1,"Feuilles mortes et cadavres décomposés."]]
],[["Unité du vivant :",["l'atome","la cellule","l'organe","le sang"],1,"La cellule."],["Le poisson est un…",["vertébré","invertébré","végétal","minéral"],0,"Il a des vertèbres."],["La graine est dans…",["la racine","le fruit","la tige","la feuille"],1,"Le fruit."]]);

E(['6e|Informatique','5e|Informatique','4e|Informatique'],[
[["Unité centrale (le cerveau), écran, clavier, souris.","Matériel = ce qu'on touche ; logiciel = les programmes."],["Le logiciel, c'est…",["l'écran","les programmes","le câble"],1,"Ce qu'on ne touche pas."]],
[["Clavier : écrire. Souris : pointer, cliquer.","Majuscule : touche ⇧ Maj."],["Pour écrire une majuscule, j'utilise…",["Entrée","Maj (⇧)","Espace"],1,"La touche Maj."]],
[["Un fichier = un document. Un dossier = une boîte qui range les fichiers.","Enregistrer : Ctrl + S."],["Pour enregistrer :",["Ctrl + S","Ctrl + P","Alt + F4"],0,"S comme Save."]],
[["Word ou LibreOffice Writer.","Gras, italique, souligné ; aligner ; insérer une image."],["Pour mettre en gras :",["Ctrl + G","Ctrl + B ou le bouton G","Ctrl + Z"],1,"Bold / Gras."]],
[["Navigateur (Chrome) pour visiter des sites.","E-mail : destinataire, objet, message."],["Dans un e-mail, l'« objet » c'est…",["le titre du message","la pièce jointe","l'adresse"],0,"Le sujet du message."]],
[["Ne jamais donner son mot de passe ni son adresse à un inconnu.","Vérifier les informations : tout n'est pas vrai sur Internet."],["Un inconnu te demande ton mot de passe :",["je le donne","je refuse et j'en parle à un adulte"],1,"On ne partage jamais son mot de passe."]]
],[["Annuler la dernière action :",["Ctrl + Z","Ctrl + S","Ctrl + C","Ctrl + V"],0,"Ctrl + Z."],["Copier :",["Ctrl + V","Ctrl + C","Ctrl + X","Ctrl + A"],1,"Ctrl + C."],["Un navigateur :",["Chrome","Word","Excel","Paint"],0,"Chrome."]]);

const SP=[
[["Solide (forme propre), liquide (prend la forme du récipient), gaz (occupe tout l'espace)."],["L'eau dans un verre est…",["solide","liquide","gazeuse"],1,"Elle prend la forme du verre."]],
[["Masse en kg (balance) ; volume en L ou m³ (éprouvette).","1 L = 1 dm³ ; 1 mL = 1 cm³."],["On mesure un volume avec…",["une balance","une éprouvette graduée","un thermomètre"],1,"L'éprouvette graduée."]],
[["Mélange homogène : on ne distingue qu'une seule partie (eau salée).","Hétérogène : plusieurs parties visibles (eau + sable). Séparer : décantation, filtration."],["Eau + sable est un mélange…",["homogène","hétérogène"],1,"On voit le sable."]],
[["Thermomètre, en degrés Celsius (°C).","L'eau gèle à 0 °C et bout à 100 °C."],["L'eau bout à…",["0 °C","37 °C","100 °C"],2,"100 °C."]],
[["Générateur + fils + récepteur, circuit fermé.","Conducteurs (métaux) / isolants (plastique, bois)."],["Le plastique est…",["conducteur","isolant"],1,"Il ne laisse pas passer le courant."]],
[["La lumière se propage en ligne droite.","L'ombre se forme derrière un objet opaque."],["Un objet qui ne laisse pas passer la lumière est…",["transparent","opaque"],1,"Opaque."]]];
const SPB=[["La glace est…",["solide","liquide","gaz","plasma"],0,"solide."],["1 L = ",["100 mL","1 000 mL","10 mL","1 mL"],1,"1 000 mL."],["Le cuivre est…",["isolant","conducteur"],1,"Métal conducteur."],["L'eau gèle à…",["0 °C","10 °C","100 °C","−10 °C"],0,"0 °C."]];
E(['6e|Sciences physiques','5e|Sciences physiques'],SP,SPB);

const EC=[
[["Drapeau vert-jaune-rouge avec étoile verte.","Hymne : « Le Lion rouge ». Devise : Un Peuple – Un But – Une Foi."],["L'auteur de l'hymne national :",["Senghor","Lat Dior","Abdou Diouf"],0,"Léopold Sédar Senghor."]],
[["Droits : éducation, santé, expression.","Devoirs : respecter la loi, payer l'impôt, voter, défendre la patrie."],["Voter est…",["un droit et un devoir","interdit","réservé aux enfants"],0,"Un droit et un devoir civique."]],
[["Le règlement intérieur fixe les règles de vie à l'école.","Ponctualité, respect, tenue correcte."],["Le règlement intérieur sert à…",["organiser la vie à l'école","punir les profs"],0,"Bien vivre ensemble."]],
[["Décentralisation : l'État confie des pouvoirs aux collectivités (communes, départements).","Le conseil municipal est élu ; il élit le maire."],["Qui élit le maire ?",["le président","le conseil municipal","le préfet"],1,"Le conseil municipal."]],
[["Hygiène, vaccins, sécurité routière.","Numéros utiles : pompiers 18, police 17."],["Le numéro des sapeurs-pompiers au Sénégal :",["17","18","15"],1,"18."]],
[["Ne pas jeter les sachets, planter des arbres, économiser l'eau.","La pollution menace la santé et les animaux."],["Un geste pour l'environnement :",["brûler les plastiques","planter un arbre","laisser couler l'eau"],1,"Planter un arbre."]]];
E(['6e|Éducation civique','5e|Éducation civique','4e|Éducation civique'],EC,[["Devise du Sénégal :",["Un Peuple – Un But – Une Foi","Travail – Paix","Liberté – Égalité","Union – Discipline – Travail"],0,"Un Peuple – Un But – Une Foi."],["La police au Sénégal :",["17","18","15","112"],0,"17."]]);

/* ======================= 5e ======================= */
E('5e|Mathématiques',[
[["Nombres relatifs : positifs (+3) et négatifs (−3).","Sur une droite graduée, −5 est plus petit que −2."],["Le plus petit :",["−2","−7","0"],1,"Plus on est à gauche, plus c'est petit."]],
[["Même dénominateur : j'additionne les numérateurs.","Multiplier : haut × haut, bas × bas."],["2/7 + 3/7 = ?",["5/14","5/7","6/7"],1,"Même dénominateur 7."]],
[["Priorités : parenthèses, puis × et ÷, puis + et −."],["3 + 4 × 2 = ?",["14","11","10"],1,"4 × 2 = 8 d'abord, puis + 3."]],
[["Résoudre : trouver la valeur de x qui rend l'égalité vraie.","x + 5 = 12 → x = 12 − 5 = 7."],["3x = 18 donne x = ",["6","15","54"],0,"18 ÷ 3."]],
[["La somme des angles d'un triangle = 180°.","Médiatrice, hauteur, médiane, bissectrice."],["Un triangle a deux angles de 50° et 60°. Le troisième ?",["70°","90°","80°"],0,"180 − 110 = 70."]],
[["Parallélogramme : côtés opposés parallèles et égaux.","Diagonales qui se coupent en leur milieu."],["Un rectangle est un parallélogramme ?",["oui","non"],0,"Oui, avec des angles droits."]],
[["Symétrie centrale = demi-tour autour d'un point O.","O est le milieu de [AA']."],["Dans une symétrie de centre O, O est…",["le milieu de [AA']","sur l'axe","loin de A"],0,"Le centre est le milieu."]],
[["Prisme droit : V = aire de la base × hauteur.","Cylindre : V = π × r² × h."],["Un pavé 4 × 3 × 2 cm a un volume de…",["9 cm³","24 cm³","14 cm³"],1,"4 × 3 × 2."]],
[["Moyenne = somme des valeurs ÷ nombre de valeurs."],["Notes 12, 14, 10. Moyenne ?",["12","36","13"],0,"36 ÷ 3 = 12."]]
],[["(−3) + (+5) = ",["+2","−8","−2","+8"],0,"5 − 3."],["1/2 × 3/4 = ",["3/8","4/6","3/6","1/4"],0,"1×3 / 2×4."],["(2 + 3) × 4 = ",["14","20","24","9"],1,"Parenthèses d'abord."],["x − 4 = 10 → x = ",["6","14","40","2,5"],1,"10 + 4."],["Somme des angles d'un triangle :",["90°","180°","360°","270°"],1,"180°."]]);

E('5e|Français',[
[["Sujet, verbe, COD, COI, compléments circonstanciels, attribut."],["« Ma sœur est infirmière » : « infirmière » est…",["COD","attribut du sujet","COI"],1,"Après le verbe être : attribut."]],
[["Imparfait (décor, habitude), passé simple (actions), passé composé (récit oral)."],["« Soudain, la porte … (claquer). »",["claquait","claqua"],1,"Action soudaine → passé simple."]],
[["Le verbe s'accorde avec son sujet, même éloigné.","« Les enfants du village jouent »."],["Les filles de ma classe … (chanter).",["chante","chantent"],1,"Sujet : les filles (pluriel)."]],
[["Narrateur, personnages, lieu, temps.","Schéma narratif en 5 étapes."],["Qui raconte l'histoire ?",["l'auteur toujours","le narrateur","le lecteur"],1,"Le narrateur."]],
[["Guillemets, tirets, verbes de parole (dit, répondit, demanda)."],["Pour montrer qu'un personnage change, on met…",["un tiret","une virgule","un point-virgule"],0,"Un tiret à chaque nouvelle réplique."]],
[["Vers, strophes, rimes, rythme.","Images : comparaison (comme), métaphore."],["« Ses yeux brillent comme des étoiles » est…",["une comparaison","une métaphore","une rime"],0,"Il y a « comme »."]],
[["Familier (t'inquiète), courant (ne t'inquiète pas), soutenu (ne vous alarmez point)."],["« Bouquin » est un mot…",["soutenu","courant","familier"],2,"« livre » en langage familier."]]
],[["Le COD répond à :",["quoi ? / qui ?","où ?","quand ?","comment ?"],0,"quoi / qui."],["Passé simple de « finir », ils…",["finirent","finissaient","finiront","ont fini"],0,"finirent."],["« Il est malin comme un singe » :",["métaphore","comparaison","personnification","hyperbole"],1,"comme."]]);

E('5e|Histoire-Géo',[
[["Afrique riche en royaumes et en commerce (or, sel).","Routes transsahariennes."],["Le commerce transsaharien échangeait surtout…",["or et sel","pétrole","téléphones"],0,"L'or du Sud contre le sel du Nord."]],
[["Islam né au VIIe siècle en Arabie, avec le Prophète Muhammad (PSL).","L'Hégire (622) marque le début du calendrier musulman."],["L'Hégire a eu lieu en…",["622","1960","1492"],0,"622."]],
[["Seigneurs, vassaux, serfs ; le château fort.","Société d'ordres : clergé, noblesse, paysans."],["Le paysan qui dépend du seigneur est un…",["serf","roi","moine"],0,"Un serf."]],
[["Ghana, Mali (Soundiata, Kankou Moussa), Songhaï (Askia Mohammed)."],["Le célèbre pèlerinage à La Mecque (1324) est celui de…",["Kankou Moussa","Lat Dior","Senghor"],0,"Mansa Kankou Moussa, empereur du Mali."]],
[["Djolof (Ndiadiane Ndiaye), Cayor, Baol, Sine, Saloum, Walo, Fouta."],["Le fondateur légendaire du Djolof :",["Ndiadiane Ndiaye","Soundiata","Alboury"],0,"Ndiadiane Ndiaye."]],
[["Relief : plateaux, Rift, monts (Kilimandjaro).","Climats : équatorial, tropical, désertique."],["Le plus haut sommet d'Afrique :",["Kilimandjaro","Mont Cameroun","Atlas"],0,"5 895 m, en Tanzanie."]],
[["Population jeune, en forte croissance.","Les villes grandissent vite (exode rural)."],["L'exode rural, c'est…",["partir de la campagne vers la ville","partir à l'étranger"],0,"Campagne → ville."]],
[["Agriculture, mines (or, phosphates), pétrole, gaz, forêts.","Défi : transformer sur place."],["Le Sénégal exporte des…",["phosphates","diamants rouges","glaces"],0,"Les phosphates (Taïba)."]]
],[["Fondateur de l'empire du Mali :",["Soundiata Keïta","Askia","Sonni Ali","Ndiadiane"],0,"Soundiata."],["L'islam naît au…",["VIIe siècle","XVe siècle","Ier siècle","XIXe siècle"],0,"VIIe."],["Plus long fleuve d'Afrique :",["Nil","Niger","Congo","Sénégal"],0,"Le Nil."]]);

E('5e|Anglais',[
[["I play, he plays (+s).","Do you…? / Does he…?"],["She … football.",["play","plays","playing"],1,"he/she → +s."]],
[["be + verbe-ing : I am reading.","Pour une action en cours, maintenant."],["Look! It … (rain).",["rains","is raining"],1,"Action en cours."]],
[["There is + singulier ; there are + pluriel."],["There … three books.",["is","are"],1,"Pluriel."]],
[["in, on, under, next to, between, behind."],["The cat is … the table (sous).",["on","under","in"],1,"under = sous."]],
[["can + verbe : I can swim.","can't = cannot."],["Birds … fly.",["can","can't"],0,"Les oiseaux savent voler."]],
[["rice, fish, bread, water, juice.","I like… / I don't like…"],["« poisson » en anglais :",["fish","chicken","bread"],0,"fish."]]
],[["He … to school every day.",["go","goes","going","gone"],1,"goes."],["They … watching TV now.",["is","are","am","be"],1,"they are."],["« next to » = ",["derrière","à côté de","sous","dans"],1,"à côté de."]]);

E('5e|SVT',[
[["La plante verte fabrique sa matière avec lumière, eau, sels minéraux et CO₂ (photosynthèse).","Elle rejette de l'oxygène."],["La photosynthèse a besoin de…",["lumière","obscurité totale","sucre"],0,"La lumière."]],
[["Respirer : prendre O₂, rejeter CO₂.","Poumons, branchies, trachées, peau."],["Le poisson respire avec…",["des poumons","des branchies"],1,"Des branchies."]],
[["Bouche → œsophage → estomac → intestin grêle → gros intestin.","Les nutriments passent dans le sang."],["Les nutriments passent dans le sang au niveau…",["de l'estomac","de l'intestin grêle","de la bouche"],1,"Intestin grêle."]],
[["Le cœur pompe le sang dans les vaisseaux.","Artères (partent du cœur), veines (reviennent)."],["Les artères…",["partent du cœur","reviennent au cœur"],0,"Elles partent du cœur."]],
[["Les reins filtrent le sang et produisent l'urine.","La sueur élimine aussi des déchets."],["L'urine est produite par…",["le foie","les reins","les poumons"],1,"Les reins."]],
[["Ration équilibrée : énergétiques, bâtisseurs, protecteurs.","Éviter excès de sucre, sel, gras."],["Trop de sucre peut provoquer…",["des caries et du diabète","une meilleure vue"],0,"Caries, surpoids, diabète."]]
],[["La plante rejette, à la lumière :",["oxygène","CO₂ seulement","sucre","sel"],0,"Oxygène."],["Organe qui pompe le sang :",["poumon","cœur","rein","foie"],1,"cœur."],["Les reins produisent…",["la bile","l'urine","la salive","le sang"],1,"l'urine."]]);

/* ======================= 4e ======================= */
E('4e|Mathématiques',[
[["aⁿ = a × a × … (n fois).","10³ = 1 000 ; 10⁻² = 0,01 ; aᵐ × aⁿ = aᵐ⁺ⁿ."],["2³ = ?",["6","8","9"],1,"2 × 2 × 2."]],
[["Développer : k(a + b) = ka + kb.","Réduire : regrouper les termes semblables (3x + 2x = 5x)."],["3(x + 4) = ?",["3x + 4","3x + 12","x + 12"],1,"3 × x + 3 × 4."]],
[["On isole x en faisant la même opération des deux côtés.","Inéquation : on change le sens si on multiplie par un négatif."],["2x + 3 = 11 → x = ",["4","7","5"],0,"2x = 8 ; x = 4."]],
[["Triangle rectangle : hypoténuse² = somme des carrés des deux autres côtés.","BC² = AB² + AC²."],["Côtés 3 et 4 : l'hypoténuse mesure…",["5","7","25"],0,"9 + 16 = 25 = 5²."]],
[["Triangle rectangle inscrit dans un cercle : l'hypoténuse est un diamètre."],["Le centre du cercle circonscrit à un triangle rectangle est…",["le milieu de l'hypoténuse","un sommet"],0,"Le milieu de l'hypoténuse."]],
[["cos(angle) = côté adjacent ÷ hypoténuse.","Le cosinus est toujours entre 0 et 1 (angle aigu)."],["Adjacent 4, hypoténuse 8 : cos = ",["0,5","2","0,25"],0,"4 ÷ 8."]],
[["Une translation fait glisser une figure sans la tourner.","Elle est définie par un vecteur (direction, sens, longueur)."],["La translation conserve…",["les longueurs","rien"],0,"Longueurs, angles, aires."]],
[["Pyramide et cône : V = aire de la base × hauteur ÷ 3."],["Pyramide de base 9 cm² et hauteur 5 cm : V = ",["45 cm³","15 cm³","14 cm³"],1,"9 × 5 ÷ 3."]],
[["Fréquence = effectif ÷ effectif total (souvent en %)."],["8 filles sur 40 élèves : fréquence ?",["20 %","8 %","32 %"],0,"8 ÷ 40 = 0,2."]]
],[["10⁴ = ",["40","1 000","10 000","100 000"],2,"Quatre zéros."],["Réduis : 5x − 2x",["3x","7x","3","−3x"],0,"3x."],["Pythagore : 6 et 8 →",["10","14","48","100"],0,"36 + 64 = 100."],["cos 60° = ",["0,5","1","0","0,87"],0,"0,5."]]);

E('4e|Français',[
[["Proposition = groupe autour d'un verbe conjugué.","Juxtaposées (,), coordonnées (et, mais), subordonnées (que, qui, quand)."],["« Je pense qu'il viendra » contient une proposition…",["subordonnée","juxtaposée"],0,"Introduite par « que »."]],
[["Indicatif (réel), subjonctif (souhait, doute), conditionnel (hypothèse), impératif (ordre)."],["« Viens ici ! » est à l'…",["indicatif","impératif","subjonctif"],1,"Un ordre."]],
[["Conditionnel : -rais, -rait (je voudrais).","Subjonctif après « il faut que » (que je fasse)."],["Il faut que tu … (venir).",["viens","viennes","viendras"],1,"Subjonctif."]],
[["Thèse, arguments, exemples, connecteurs (d'abord, de plus, enfin, donc)."],["« Donc » sert à…",["conclure","ajouter","opposer"],0,"Conclure."]],
[["Actes, scènes, répliques, didascalies (indications de jeu)."],["Les indications pour les acteurs s'appellent…",["didascalies","répliques","strophes"],0,"Didascalies."]],
[["Réduire le texte au quart environ, sans le trahir, sans dire « l'auteur dit »."],["Dans un résumé, on écrit…",["à la 1re personne de l'auteur","avec des citations entières","selon l'énonciation du texte, plus court"],2,"On garde le point de vue du texte."]],
[["Lettre : lieu/date, formule d'appel, corps, politesse, signature.","Compte rendu : faits dans l'ordre, objectif."],["Un compte rendu doit être…",["objectif","imaginaire"],0,"Fidèle aux faits."]]
],[["Mode du souhait :",["indicatif","subjonctif","impératif","infinitif"],1,"subjonctif."],["Conditionnel de « pouvoir », je…",["pourrai","pourrais","puisse","peux"],1,"pourrais."],["Connecteur d'opposition :",["mais","donc","ensuite","car"],0,"mais."]]);

E('4e|Histoire-Géo',[
[["XVe–XVIe siècles : Portugais et Espagnols explorent (Colomb 1492, Vasco de Gama).","Les Portugais atteignent les côtes du Sénégal (cap Vert, 1444)."],["Christophe Colomb atteint l'Amérique en…",["1492","1789","1960"],0,"1492."]],
[["Commerce triangulaire : Europe → Afrique → Amérique.","Des millions d'Africains déportés ; abolition au XIXe siècle."],["L'esclavage est aboli dans les colonies françaises en…",["1848","1960","1492"],0,"1848."]],
[["Révolution anglaise (1688), américaine (1776), française (1789).","Déclaration des droits de l'homme et du citoyen."],["La Révolution française commence en…",["1789","1848","1914"],0,"1789."]],
[["Machine à vapeur, usines, chemins de fer (XIXe s.).","Naissance de la classe ouvrière."],["Une grande invention de la révolution industrielle :",["la machine à vapeur","le smartphone"],0,"La machine à vapeur."]],
[["Conférence de Berlin (1884-1885) : partage de l'Afrique.","AOF créée en 1895, capitale Saint-Louis puis Dakar."],["La conférence de Berlin a lieu en…",["1884-1885","1945","1960"],0,"1884-1885."]],
[["Lat Dior (Cayor), Alboury Ndiaye (Djolof), El Hadj Omar, Samory Touré, Aline Sitoé Diatta.","Résistance armée et résistance pacifique (Cheikh Ahmadou Bamba)."],["Lat Dior meurt à Dékhelé en…",["1886","1960","1800"],0,"Le 26 octobre 1886."]],
[["Union européenne, grandes puissances industrielles.","Densités fortes, population vieillissante."],["La monnaie de nombreux pays de l'UE :",["l'euro","le franc CFA","le dollar"],0,"L'euro."]],
[["États-Unis : 1re puissance économique.","Chine, Inde, Japon : puissances asiatiques."],["Le pays le plus peuplé du monde aujourd'hui :",["l'Inde","le Brésil","la France"],0,"L'Inde a dépassé la Chine en 2023."]]
],[["Commerce triangulaire : départ de…",["l'Europe","l'Afrique","l'Amérique","l'Asie"],0,"Europe."],["Résistante de Casamance :",["Aline Sitoé Diatta","Ndatté Yalla","Yacine Boubou","Mame Diarra"],0,"Aline Sitoé Diatta."],["AOF créée en…",["1895","1960","1848","1914"],0,"1895."]]);

E('4e|Anglais',[
[["Regular: +ed (played). Irregular: went, saw, ate.","Did you…? — Yes, I did."],["Yesterday, I … (go) to the market.",["go","went","goed"],1,"go → went."]],
[["was/were + -ing : I was sleeping.","Action en cours dans le passé."],["They … playing when it rained.",["was","were"],1,"they → were."]],
[["Short: bigger, the biggest. Long: more beautiful, the most beautiful.","Irregular: good → better → best."],["Dakar is … than Thiès.",["big","bigger","biggest"],1,"Comparatif : bigger."]],
[["will : décision, prédiction. going to : projet prévu."],["Look at the clouds! It … rain.",["is going to","will to"],0,"Indice visible : going to."]],
[["must : obligation (règle). have to : obligation extérieure.","mustn't : interdiction."],["You … smoke here (interdit).",["mustn't","don't have to"],0,"mustn't = interdiction."]],
[["Address and date, Dear…, body, Best wishes, signature."],["Une lettre amicale commence par…",["Dear Moussa,","Yours faithfully"],0,"Dear + prénom."]]
],[["Past of « eat » :",["eated","ate","eaten","eat"],1,"ate."],["The … (good) student",["goodest","best","better","most good"],1,"best."],["I … (be) at home yesterday.",["was","were","am","been"],0,"was."]]);

E('4e|SVT',[
[["Puberté : transformations du corps (10-16 ans).","Organes reproducteurs, règles, fécondation."],["La fécondation, c'est la rencontre…",["d'un ovule et d'un spermatozoïde","de deux ovules"],0,"Ovule + spermatozoïde."]],
[["Sexuée : fleur → graine. Asexuée : bouture, tubercule (manioc)."],["Planter une tige de manioc, c'est une reproduction…",["sexuée","asexuée"],1,"Bouturage : asexuée."]],
[["Organes des sens → nerfs → cerveau → muscles.","Réflexe : réponse rapide et automatique."],["Retirer la main d'un objet brûlant est…",["un réflexe","une décision lente"],0,"Un réflexe."]],
[["Microbes : bactéries, virus.","Défenses : peau, globules blancs, anticorps ; vaccination."],["Les anticorps sont produits par…",["les globules blancs","les globules rouges"],0,"Les globules blancs (lymphocytes)."]],
[["Pollution de l'air, de l'eau, du sol (plastiques).","Solutions : recycler, reboiser, Grande Muraille verte."],["La Grande Muraille verte lutte contre…",["la désertification","la pluie"],0,"Le désert qui avance."]],
[["Roches sédimentaires (calcaire, sable), magmatiques (basalte du cap Vert)."],["Les Mamelles de Dakar sont d'origine…",["volcanique","glaciaire"],0,"D'anciens volcans."]]
],[["Les globules blancs servent à…",["défendre l'organisme","transporter l'oxygène","digérer","voir"],0,"Défense."],["Bouturage :",["asexuée","sexuée"],0,"asexuée."],["Le basalte est une roche…",["volcanique","sédimentaire","organique","métallique"],0,"volcanique."]]);

E('4e|Sciences physiques',[
[["Masse volumique ρ = masse ÷ volume.","Eau : 1 g/cm³ (1 kg/L)."],["100 g dans 50 cm³ : ρ = ",["2 g/cm³","0,5 g/cm³","5 000 g/cm³"],0,"100 ÷ 50."]],
[["Intensité I en ampères (A), ampèremètre en série.","Tension U en volts (V), voltmètre en dérivation."],["La tension se mesure en…",["ampères","volts","ohms"],1,"Volts."]],
[["Série : un seul chemin ; si une lampe grille, tout s'éteint.","Dérivation : plusieurs branches indépendantes (maison)."],["À la maison, les lampes sont montées en…",["série","dérivation"],1,"Chacune s'allume seule."]],
[["Atome : la plus petite partie de la matière (H, O, C).","Molécule : atomes liés (H₂O, CO₂)."],["La molécule d'eau :",["H₂O","CO₂","O₂"],0,"2 hydrogènes, 1 oxygène."]],
[["Combustion : combustible + comburant (oxygène) + chaleur.","Charbon → CO₂ ; mauvaise combustion → CO, dangereux."],["Le comburant d'une combustion est…",["le bois","l'oxygène","l'eau"],1,"Le dioxygène de l'air."]],
[["Lentille convergente : rassemble la lumière (loupe).","Divergente : l'écarte."],["Une loupe est une lentille…",["convergente","divergente"],0,"Convergente."]]
],[["Unité d'intensité :",["volt","ampère","watt","gramme"],1,"ampère."],["Formule du dioxyde de carbone :",["CO₂","H₂O","O₂","CO"],0,"CO₂."],["L'ampèremètre se branche en…",["série","dérivation"],0,"série."]]);
})();
