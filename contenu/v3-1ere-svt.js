/* Sunu Jàng — SVT 1ère S : programme officiel du Sénégal (Première S2)
   3 parties, 10 thèmes, 28 leçons. Un chapitre de l'appli = un thème du programme.
   Textes rédigés pour Sunu Jàng. */
(function(){const F=window.SJF;if(!F)return;const R=String.raw;
const prog=()=>'';const lab=t=>"L'essentiel · programme 1ère S, "+t.charAt(0).toLowerCase()+t.slice(1);
const L=[
/* ===================== CYTOLOGIE ===================== */
["Thème 1 · Organisation de la cellule", F.ess(["La <b>cytologie</b> étudie la cellule, plus petite unité vivante.","On l'observe au <b>microscope optique</b> (pouvoir séparateur ≈ 0,2 µm) et au <b>microscope électronique</b> (≈ 1 nm) qui montre l'<b>ultrastructure</b>.","Cellule végétale : <b>paroi pectocellulosique, chloroplastes, grande vacuole</b>. Cellule animale : <b>centrosome</b>.","<b>Eucaryotes</b> : vrai noyau. <b>Procaryotes</b> (bactéries) : pas d'enveloppe nucléaire. Les <b>virus</b> sont des parasites obligatoires."],lab('Leçons 1, 2 et 3'))+
F.h("1. Les techniques d'étude de la cellule")+
F.T([["Prélèvement","frottis (sang), biopsie, raclage (joue), ponction"],["Fixation","garde la cellule proche de l'état vivant (formol, tétroxyde d'osmium…)"],["Coloration vitale","colore sans tuer : rouge neutre (vacuoles), vert de Janus (mitochondries)"],["Coloration létale","tue la cellule : vert de méthyle + pyronine (ADN en vert, ARN en rouge)"],["Séparation","centrifugation différentielle, chromatographie, électrophorèse"],["Traçage","molécules radioactives pour suivre leur trajet"]],["Technique","À retenir"])+
F.box("<b>Grossissement</b> = G<sub>oculaire</sub> × G<sub>objectif</sub>. Sur un schéma : G = taille apparente ÷ taille réelle (mêmes unités !).")+
F.ex("Oculaire ×10, objectif ×40 → G = ×400. Une cellule mesure 2 cm sur le dessin : taille réelle = 20 mm ÷ 400 = 0,05 mm = <b>50 µm</b>.")+
F.h("2. Organisation de la cellule")+
F.p("Au microscope optique on voit la membrane, le cytoplasme et le noyau. Le microscope électronique révèle les <b>organites</b> :")+
F.T([["Membrane plasmique","bicouche de phospholipides + protéines mobiles (modèle de la <b>mosaïque fluide</b> de Singer et Nicolson) ; contrôle les échanges"],["Réticulum endoplasmique granuleux (REG)","porte les ribosomes ; synthèse des protéines"],["Réticulum lisse","synthèse des lipides"],["Appareil de Golgi","empile des saccules (dictyosomes) ; emballe et exporte les produits"],["Mitochondrie","double membrane avec crêtes ; respiration et production d'ATP"],["Chloroplaste","thylakoïdes empilés (grana) ; photosynthèse"],["Lysosome","enzymes de digestion intracellulaire"],["Centrosome","2 centrioles ; organise le fuseau de division (cellule animale)"],["Noyau","enveloppe à pores, chromatine (ADN), nucléole ; dirige la cellule"]],["Élément","Structure et rôle"])+
F.info("Expériences de <b>mérotomie</b> (amibe, acétabulaire) : le fragment <b>sans noyau</b> finit par mourir et ne régénère pas → le noyau contrôle la vie et les caractères de la cellule.")+
F.h("3. Cas des bactéries et des virus")+
F.T([["Organisation","cellule procaryote : ADN libre (chromosome + plasmides), ribosomes, membrane, paroi, parfois capsule et flagelle","pas de cellule : un seul acide nucléique (ADN <i>ou</i> ARN) dans une capside protéique"],["Taille","1 à quelques µm (microscope optique)","20 à 300 nm (microscope électronique)"],["Reproduction","seule, par division (scissiparité)","seulement dans une cellule hôte"],["Exemples","vibrion du choléra, bacille de la tuberculose ; utiles : yaourt, fixation de l'azote","VIH (ARN), bactériophage (ADN)"]],["","Bactérie","Virus"])+
F.q("Quel organite est absent de la cellule animale ?",["La mitochondrie","Le chloroplaste","L'appareil de Golgi"],1,"Les chloroplastes (et la paroi pectocellulosique) sont propres aux cellules végétales chlorophylliennes.")+
F.x("Un microorganisme observé à l'oculaire ×20 donne un grossissement final ×800. Quel est le grossissement de l'objectif ?","G<sub>objectif</sub> = 800 ÷ 20 = <b>×40</b>.")],

["Thème 2 · Mouvements et échanges cellulaires", F.ess(["Mouvements <b>externes</b> : pseudopodes (amibe, globule blanc), cils (paramécie), flagelle (spermatozoïde). Mouvement <b>interne</b> : la <b>cyclose</b>.","<b>Osmose</b> : l'eau va du milieu <b>hypotonique</b> vers le milieu <b>hypertonique</b>.","Cellule végétale : <b>turgescence</b> ou <b>plasmolyse</b>. Hématie : gonflement, <b>hémolyse</b> ou crénelure.","Transport <b>passif</b> (sans énergie) ou <b>actif</b> (avec ATP, ex. pompe Na⁺/K⁺). Particules : <b>endocytose</b> et <b>exocytose</b>."],lab('Leçons 4 et 5'))+
F.h("1. Les mouvements cellulaires")+
F.st([["Amiboïde","le cytoplasme s'étire en pseudopode puis le reste de la cellule suit"],["Ciliaire","battements pendulaires : phase active (cil raide) puis phase de retour (cil souple)"],["Flagellaire","ondulations du flagelle qui propulsent la cellule"],["Cyclose","courant interne du cytoplasme qui entraîne les organites"]])+
F.p("Tous ces mouvements consomment de l'énergie fournie par l'<b>ATP</b>.")+
F.h("2. Les échanges d'eau")+
F.T([["Hypotonique (moins concentré)","l'eau entre","turgescence","gonfle puis éclate : hémolyse"],["Isotonique","équilibre","état normal","normale"],["Hypertonique (plus concentré)","l'eau sort","plasmolyse (membrane décollée de la paroi)","crénelée"]],["Milieu extérieur","Eau","Cellule végétale","Hématie"])+
F.box("La cellule végétale n'éclate pas grâce à sa <b>paroi</b>. Une cellule plasmolysée remise dans l'eau pure redevient turgescente : <b>déplasmolyse</b>.")+
F.p("L'<b>osmomètre</b> montre le phénomène : une solution sucrée séparée de l'eau pure par une membrane voit son niveau monter (entrée d'eau = osmose). Si la membrane laisse aussi passer le sucre, il diffuse vers l'eau : c'est la <b>dialyse</b>.")+
F.h("3. La pression osmotique")+
F.box("Loi de Van't Hoff : <b>P = i · C · R · T</b> (P en atm, C en mol/L, R = 0,082, T en kelvins = °C + 273, i = nombre de particules libérées par molécule : glucose i = 1, NaCl i = 2).")+
F.ex("Solution de glucose à 54 g/L (M = 180 g/mol) à 37 °C : C = 0,3 mol/L ; P = 1 × 0,3 × 0,082 × 310 ≈ <b>7,6 atm</b>, comme le plasma : elle est isotonique, on peut l'injecter.")+
F.h("4. Les échanges de substances et de particules")+
F.T([["Diffusion simple","du plus concentré vers le moins concentré, sans énergie"],["Diffusion facilitée","même sens, grâce à des protéines transporteuses (perméases)"],["Transport actif","contre le gradient, avec ATP : la pompe Na⁺/K⁺ garde K⁺ dedans et Na⁺ dehors"],["Endocytose","entrée par déformation de la membrane : phagocytose (solides), pinocytose (liquides)"],["Exocytose","une vésicule fusionne avec la membrane et libère son contenu dehors"]],["Mode","Principe"])+
F.q("Des hématies placées dans de l'eau distillée…",["se rétractent","éclatent (hémolyse)","ne changent pas"],1,"L'eau pure est hypotonique : l'eau entre par osmose jusqu'à l'éclatement.")+
F.x("Pourquoi un axone empoisonné au cyanure perd-il sa différence de concentration en Na⁺ et K⁺ ?","Le cyanure bloque la production d'ATP. Sans ATP la pompe Na⁺/K⁺ s'arrête, les ions diffusent librement et les concentrations s'égalisent : le maintien du déséquilibre est un <b>transport actif</b>.")],

["Thème 2 · La synthèse des protéines", F.ess(["L'<b>ADN</b> (noyau) porte l'information ; l'<b>ARN</b> est dans le nucléole et le cytoplasme.","ADN : double hélice, bases A–T et C–G (A/T = C/G = 1). ARN : un brin, U remplace T.","<b>Transcription</b> (noyau) : ADN → ARNm. <b>Traduction</b> (ribosomes) : ARNm → protéine, grâce au <b>code génétique</b>.","Une <b>mutation</b> (substitution, insertion, délétion) peut changer la protéine."],lab('Leçon 6'))+
F.h("1. Localiser les acides nucléiques")+
F.p("Coloration au <b>vert de méthyle–pyronine</b> (expérience de Brachet) : le noyau est vert (ADN), le nucléole et le cytoplasme rouges (ARN). Avec une ARNase, le rouge disparaît ; avec une ADNase, le vert disparaît.")+
F.h("2. Structure de l'ADN et de l'ARN")+
F.T([["Sucre","désoxyribose","ribose"],["Bases","A, T, C, G","A, U, C, G"],["Brins","2 brins antiparallèles (double hélice, Watson et Crick 1953)","1 brin (ARNm, ARNt, ARNr)"]],["","ADN","ARN"])+
F.box("Un <b>nucléotide</b> = acide phosphorique + sucre + base azotée. Complémentarité : <b>A=T</b> (2 liaisons hydrogène), <b>C≡G</b> (3 liaisons).")+
F.p("<b>Réplication</b> : avant chaque division, l'ADN s'ouvre et chaque brin sert de modèle (ADN polymérase). Chaque molécule fille garde un ancien brin : réplication <b>semi-conservative</b>.")+
F.h("3. Du gène à la protéine")+
F.st([["Transcription","dans le noyau, l'ARN polymérase copie le brin transcrit de l'ADN en ARNm (bases complémentaires, U au lieu de T)"],["Migration","l'ARNm sort par les pores nucléaires"],["Initiation","le ribosome se place sur le codon <b>AUG</b> (méthionine)"],["Élongation","chaque ARNt apporte l'acide aminé correspondant à son anticodon ; liaisons peptidiques"],["Terminaison","au codon stop (UAA, UAG, UGA) la protéine est libérée"]])+
F.info("Le code génétique : 64 codons pour 20 acides aminés. Il est <b>redondant</b> (plusieurs codons pour un même acide aminé) et <b>universel</b> (le même de la bactérie à l'homme).")+
F.h("4. Les mutations")+
F.T([["Substitution faux-sens","un acide aminé est remplacé"],["Substitution silencieuse","même acide aminé (codon synonyme)"],["Substitution non-sens","apparition d'un codon stop : protéine tronquée"],["Insertion / délétion","décalage de la lecture : protéine très modifiée"]],["Type","Conséquence"])+
F.q("Le brin transcrit d'ADN est TAC GGA. Quel est l'ARNm ?",["ATG CCT","AUG CCU","UAC GGA"],1,"On prend les bases complémentaires, avec U à la place de T : AUG CCU.")+
F.x("Une molécule d'ADN contient 30 % d'adénine. Quel est le pourcentage de guanine ?","A = T = 30 %, donc A + T = 60 %. Il reste 40 % pour C + G, donc G = <b>20 %</b>.")],

["Thème 2 · Division cellulaire et chromosomes", F.ess(["Le <b>cycle cellulaire</b> = interphase (G1, S, G2) + mitose.","En phase <b>S</b> la quantité d'ADN double (Q → 2Q) ; à l'anaphase elle revient à Q.","Mitose : <b>prophase, métaphase, anaphase, télophase</b> → 2 cellules filles identiques.","Le <b>caryotype</b> classe les chromosomes par paires ; l'homme : <b>2n = 46</b>."],lab('Leçons 7 et 8'))+
F.h("1. Les étapes de la mitose")+
F.st([["Prophase","la chromatine se condense en chromosomes à 2 chromatides ; l'enveloppe nucléaire et le nucléole disparaissent ; le fuseau se forme"],["Métaphase","les chromosomes, très condensés, s'alignent sur la <b>plaque équatoriale</b>"],["Anaphase","les centromères se divisent ; les chromatides sœurs migrent vers les pôles opposés"],["Télophase","les chromosomes se décondensent, deux noyaux se reforment, puis le cytoplasme se divise"]])+
F.T([["Fuseau","calottes polaires","asters issus du centrosome"],["Division du cytoplasme","formation d'une nouvelle paroi (phragmoplaste) du centre vers la périphérie","étranglement (sillon) de la périphérie vers le centre"]],["","Cellule végétale","Cellule animale"])+
F.h("2. Le cycle cellulaire")+
F.T([["G1","croissance de la cellule","Q"],["S","réplication de l'ADN","Q → 2Q"],["G2","préparation de la division","2Q"],["Mitose","séparation des chromatides","2Q → Q"]],["Phase","Ce qui se passe","Quantité d'ADN"])+
F.info("Le déclenchement de la mitose dépend notamment du <b>rapport nucléoplasmique</b> et de <b>signaux du cytoplasme</b>. Les <b>cancers</b> sont des multiplications anarchiques de cellules.")+
F.h("3. Les chromosomes")+
F.p("En métaphase, chaque chromosome a 2 chromatides réunies par un <b>centromère</b>. On les classe selon la taille et la position du centromère pour faire le <b>caryotype</b>.")+
F.box("Espèce humaine : 22 paires d'autosomes + 1 paire de chromosomes sexuels (<b>XX</b> femme, <b>XY</b> homme). Formule : <b>2n = 46</b>.")+
F.p("Anomalies : <b>trisomie 21</b> (3 chromosomes 21, 47 chromosomes), syndrome de Turner (45, X0), délétions, translocations.")+
F.q("Pendant quelle phase la quantité d'ADN double-t-elle ?",["G1","S","Anaphase"],1,"La phase S (synthèse) est celle de la réplication de l'ADN.")+
F.x("Une cellule a 7,3 pg d'ADN en G1. Combien en a-t-elle en G2 et après la mitose ?","En G2 : <b>14,6 pg</b> (ADN répliqué). Chaque cellule fille : <b>7,3 pg</b>.")],

/* ===================== PHYSIOLOGIE ===================== */
["Thème 3 · Alimentation et nutrition", F.ess(["Les aliments simples : <b>eau, sels minéraux, glucides, lipides, protides, vitamines</b>.","La digestion transforme les aliments en <b>nutriments</b> grâce aux <b>enzymes</b> des sucs digestifs.","Une enzyme est <b>spécifique</b> de son substrat et a une <b>température</b> (37 °C) et un <b>pH</b> optimaux.","Les nutriments sont absorbés dans l'<b>intestin grêle</b> (villosités) et passent dans le sang ou la lymphe."],lab('Leçons 9, 10 et 11'))+
F.h("1. Identifier les aliments simples")+
F.T([["Amidon","eau iodée","bleu-violet"],["Sucres réducteurs (glucose)","liqueur de Fehling à chaud","précipité rouge brique"],["Protides","réaction du biuret / acide nitrique","violet / jaune"],["Lipides","papier","tache translucide"],["Chlorures (sels)","nitrate d'argent","précipité blanc qui noircit à la lumière"]],["Aliment simple","Test","Résultat positif"])+
F.h("2. Des aliments aux nutriments")+
F.T([["Bouche","salive","amylase salivaire","amidon → maltose"],["Estomac","suc gastrique (acide)","pepsine","protéines → polypeptides"],["Intestin grêle","suc pancréatique","amylase, trypsine, lipase","amidon → maltose ; peptides → acides aminés ; lipides → acides gras + glycérol"],["Intestin grêle","bile (foie)","pas d'enzyme","émulsionne les graisses"],["Intestin grêle","suc intestinal","maltase…","maltose → glucose"]],["Lieu","Suc","Enzyme","Action"])+
F.box("Enzyme = protéine catalyseur : elle accélère une réaction sans être consommée. Elle agit grâce à son <b>site actif</b> (modèle clé–serrure). Détruite par la chaleur forte ; inactive à 0 °C (mais pas détruite).")+
F.h("3. Absorption et destinée des nutriments")+
F.p("L'intestin grêle présente des plis, des <b>villosités</b> et des microvillosités qui multiplient la surface d'échange (environ 200 m²).")+
F.st([["Voie sanguine","glucose, acides aminés, eau, sels → veine porte → foie"],["Voie lymphatique","acides gras + glycérol (reconstitués en graisses) → lymphe → sang"],["Utilisation","énergie (glucose), construction (acides aminés), réserves (glycogène dans le foie et les muscles, graisses)"]])+
F.q("Quelle enzyme digère les protéines dans l'estomac ?",["L'amylase","La pepsine","La lipase"],1,"La pepsine agit en milieu acide (pH ≈ 2) dans l'estomac.")+
F.x("Un tube contient de l'empois d'amidon + salive à 0 °C. Après 30 min, l'eau iodée donne encore du bleu. Expliquer.","À 0 °C l'amylase est <b>inactive</b> : l'amidon n'est pas digéré. Placée ensuite à 37 °C, elle redevient active.")],

["Thème 4 · Libération de l'énergie", F.ess(["La cellule tire son énergie de l'oxydation du <b>glucose</b> et la stocke sous forme d'<b>ATP</b>.","<b>Respiration</b> (avec O₂) : glycolyse puis mitochondrie → <b>36 à 38 ATP</b> par glucose.","<b>Fermentation</b> (sans O₂) : seulement <b>2 ATP</b>, déchets organiques (alcool, acide lactique).","ATP → ADP + P + énergie utilisable par la cellule."],lab('Leçons 12 et 13'))+
F.h("1. La respiration cellulaire")+
F.box("C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O + énergie (≈ 2 860 kJ/mol)")+
F.st([["Glycolyse (hyaloplasme)","glucose → 2 acides pyruviques + 2 ATP, sans O₂"],["Cycle de Krebs (matrice de la mitochondrie)","l'acide pyruvique est décarboxylé (libère du CO₂) et déshydrogéné"],["Chaîne respiratoire (crêtes)","les hydrogènes sont transférés jusqu'à l'O₂ qui devient de l'eau ; grande production d'ATP"]])+
F.h("2. Les fermentations")+
F.T([["Alcoolique","levure de bière","glucose → éthanol + CO₂","pain, bière, vin"],["Lactique","bactéries lactiques, muscle en effort intense","glucose → acide lactique","lait caillé (sow), crampes"],["Acétique","Acetobacter (besoin d'O₂)","alcool → acide acétique","vinaigre"]],["Fermentation","Agent","Réaction","Exemple"])+
F.T([["Dioxygène","oui","non (sauf acétique)"],["Dégradation du glucose","complète (CO₂ + H₂O)","incomplète (déchets organiques)"],["Rendement","36–38 ATP","2 ATP"],["Lieu","hyaloplasme + mitochondrie","hyaloplasme"]],["","Respiration","Fermentation"])+
F.q("Combien d'ATP une fermentation produit-elle par molécule de glucose ?",["2","18","38"],0,"Seule la glycolyse produit de l'ATP : 2 molécules.")+
F.x("Pourquoi la levure grossit-elle beaucoup plus vite en présence d'O₂ ?","Avec O₂ elle respire : environ 18 fois plus d'ATP par glucose qu'en fermentation. Plus d'énergie → plus de croissance et de multiplication.")],

["Thème 5 · Besoins en matière et en énergie", F.ess(["L'organisme a des besoins en <b>matière</b> (construction, entretien) et en <b>énergie</b>.","Le <b>métabolisme de base</b> = énergie minimale au repos complet.","Valeurs : 1 g de glucide ou de protide ≈ <b>17 kJ</b> ; 1 g de lipide ≈ <b>38 kJ</b>.","Une <b>ration équilibrée</b> respecte la règle <b>GPL 4-1-1</b> et apporte vitamines, sels et eau."],lab('Leçons 14 et 15'))+
F.h("1. Les besoins de l'organisme")+
F.T([["Énergétiques","fonctionnement des organes, travail musculaire, chaleur (37 °C)"],["Plastiques (de construction)","protides surtout, calcium, phosphore, fer"],["Fonctionnels","vitamines et oligoéléments (en très petites quantités)"],["Eau","environ 60 % de la masse du corps adulte ; 2 à 2,5 L/jour"]],["Besoin","Sert à"])+
F.p("Les besoins varient selon l'<b>âge</b>, le <b>sexe</b>, l'<b>activité physique</b>, le <b>climat</b> et l'état (croissance, grossesse, allaitement).")+
F.info("Certains acides aminés sont <b>indispensables</b> (lysine, tryptophane…) : le corps ne sait pas les fabriquer. La farine de maïs seule en manque ; il faut la compléter (lait, poisson, niébé).")+
F.h("2. Les rations alimentaires")+
F.box("Règle <b>GPL 4-1-1</b> (en masse) : 4 parts de glucides pour 1 part de protides et 1 part de lipides. En énergie : environ 55 % glucides, 30 % lipides, 15 % protides.")+
F.ex("Repas : 300 g de riz (78 % glucides, 7 % protides) → 234 g glucides + 21 g protides = 255 g × 17 kJ = <b>4 335 kJ</b>.")+
F.p("Déséquilibres : <b>sous-alimentation</b> (pas assez), <b>malnutrition</b> (mauvaise répartition, ex. kwashiorkor par manque de protéines), <b>suralimentation</b> (obésité, diabète), <b>avitaminoses</b> (scorbut : vitamine C ; rachitisme : vitamine D).")+
F.q("Combien d'énergie apportent 10 g de lipides ?",["170 kJ","380 kJ","38 kJ"],1,"1 g de lipide ≈ 38 kJ, donc 10 g ≈ 380 kJ.")+
F.x("Un adolescent consomme 300 g de glucides, 80 g de protides et 70 g de lipides par jour. Calcule l'énergie apportée.","(300 + 80) × 17 = 6 460 kJ ; 70 × 38 = 2 660 kJ. Total ≈ <b>9 120 kJ</b>.")],

/* ===================== GÉOLOGIE ===================== */
["Thème 6 · Introduction à la géologie et géologie du Sénégal", F.ess(["La <b>géologie</b> étudie la Terre : roches, structure, histoire.","Une <b>carte géologique</b> représente les terrains qui affleurent ; la couleur indique l'âge, la légende la nature.","Le Sénégal comprend un <b>bassin sédimentaire</b> (environ 3/4 du pays) et un <b>socle ancien</b> au Sénégal oriental.","Le <b>volcanisme du Cap-Vert</b> (Mamelles, Gorée) est récent."],lab('Leçons 16, 17 et 18'))+
F.h("1. La géologie et ses branches")+
F.T([["Pétrographie","étude des roches"],["Minéralogie","étude des minéraux"],["Stratigraphie","étude des couches et de leur succession"],["Paléontologie","étude des fossiles"],["Tectonique","étude des déformations (plis, failles)"]],["Branche","Objet"])+
F.p("Un <b>affleurement</b> est un endroit où la roche est visible à la surface (falaise, carrière, berge).")+
F.h("2. Lire une carte géologique")+
F.st([["Titre et échelle","quelle région, quelles distances"],["Légende","chaque couleur = un âge et un type de terrain ; les plus anciens en bas de la légende"],["Symboles","failles, pendages, gisements"],["Coupe géologique","on trace un profil et on représente les couches en profondeur"]])+
F.h("3. La géologie du Sénégal")+
F.T([["Socle (Sénégal oriental : Kédougou)","Précambrien (Birimien)","granites, schistes, roches métamorphiques ; or, fer, marbre"],["Chaîne des Mauritanides","Primaire","roches plissées à l'est du pays"],["Bassin sédimentaire","Secondaire à Quaternaire","calcaires, sables, argiles ; phosphates, nappe du Maestrichtien"],["Presqu'île du Cap-Vert","Tertiaire et Quaternaire","basaltes et volcans éteints (Mamelles)"]],["Ensemble","Âge","Roches et ressources"])+
F.q("Où se trouve le socle ancien du Sénégal ?",["Dans la presqu'île du Cap-Vert","Au Sénégal oriental","Dans la vallée du fleuve"],1,"Le socle précambrien affleure au Sénégal oriental, vers Kédougou.")+
F.x("Sur une carte géologique, la couche A est en bas de la légende et la couche B en haut. Laquelle est la plus ancienne ?","Dans la légende, les terrains sont rangés du plus ancien (en bas) au plus récent (en haut) : <b>A est la plus ancienne</b>.")],

["Thème 7 · Les roches : constitution et genèse", F.ess(["Trois grands types : roches <b>magmatiques</b>, <b>sédimentaires</b> (et résiduelles), <b>métamorphiques</b>.","Refroidissement <b>lent</b> en profondeur → roche <b>grenue</b> (granite). <b>Rapide</b> en surface → roche <b>microlitique</b> (basalte).","Roche sédimentaire : <b>érosion → transport → dépôt → diagenèse</b>.","Le <b>cycle des roches</b> relie les trois types entre eux."],lab('Leçons 19 à 23'))+
F.h("1. Les roches magmatiques")+
F.T([["Lieu de formation","en profondeur (plutonique)","en surface (volcanique)"],["Refroidissement","lent","rapide"],["Structure","grenue : tous les cristaux visibles","microlitique : petits cristaux (microlites) dans un verre"],["Minéraux","quartz, feldspaths, micas","feldspaths plagioclases, pyroxènes, olivine"],["Où","croûte continentale","croûte océanique, volcans (Cap-Vert)"]],["","Granite","Basalte"])+
F.h("2. Les roches sédimentaires et résiduelles")+
F.st([["Altération et érosion","l'eau, le vent, la température désagrègent les roches"],["Transport","par l'eau ou le vent ; les gros grains se déposent en premier"],["Sédimentation","dépôt en couches horizontales (strates)"],["Diagenèse","compaction et cimentation : le sédiment meuble devient roche dure (sable → grès)"]])+
F.p("Types : <b>détritiques</b> (sable, grès, argile), <b>chimiques</b> (sel, certains calcaires), <b>biologiques</b> (calcaire à coquilles, charbon, pétrole). Les roches <b>résiduelles</b> restent sur place après altération : <b>latérite</b>, cuirasse ferrugineuse, très fréquentes au Sénégal.")+
F.h("3. Les roches métamorphiques")+
F.p("Une roche soumise à une forte <b>pression</b> et/ou <b>température</b> se transforme <b>sans fondre</b> : argile → schiste → micaschiste → gneiss ; calcaire → <b>marbre</b> ; grès → quartzite. Métamorphisme de <b>contact</b> (autour d'un magma) ou <b>régional</b> (chaînes de montagnes).")+
F.h("4. Le cycle des roches")+
F.box("Magma → roche magmatique → érosion → sédiments → roche sédimentaire → enfouissement → roche métamorphique → fusion → magma… Le cycle dure des millions d'années.")+
F.q("Le basalte a une structure microlitique car…",["il a refroidi lentement en profondeur","il a refroidi rapidement en surface","il s'est formé par sédimentation"],1,"Un refroidissement rapide ne laisse pas le temps aux gros cristaux de se former.")+
F.x("Comment un sable devient-il un grès ?","Par la <b>diagenèse</b> : les grains sont tassés (compaction) puis collés par un ciment (calcaire ou silice) qui précipite entre eux.")],

["Thèmes 8, 9 et 10 · Histoire de la Terre, globe et ressources", F.ess(["<b>Datation relative</b> : superposition, recoupement, continuité, identité paléontologique.","<b>Datation absolue</b> : radioactivité (période ou demi-vie), ex. carbone 14.","Le globe : <b>croûte, manteau, noyau</b> ; la lithosphère est découpée en <b>plaques</b> mobiles.","Ressources du Sénégal : eau (nappes), phosphates, or, zircon, fer, pétrole et gaz, matériaux de construction."],lab('Leçons 24 à 28'))+
F.h("1. Dater les événements géologiques")+
F.T([["Superposition","une couche est plus récente que celle qu'elle recouvre"],["Recoupement","une faille ou un filon est plus récent que les couches qu'il traverse"],["Continuité","une même couche a le même âge partout"],["Identité paléontologique","deux couches avec les mêmes fossiles stratigraphiques ont le même âge"]],["Principe","Énoncé"])+
F.p("Un bon <b>fossile stratigraphique</b> a vécu peu de temps mais s'est répandu largement (ex. trilobites au Primaire, ammonites au Secondaire). Les <b>fossiles de faciès</b> renseignent sur l'ancien milieu (récifs coralliens = mer chaude et peu profonde) : c'est la <b>paléogéographie</b>.")+
F.box("Datation absolue : après une <b>période</b> T, la moitié des atomes radioactifs s'est désintégrée. Carbone 14 : T ≈ 5 730 ans, utile jusqu'à environ 50 000 ans.")+
F.h("2. La structure interne du globe")+
F.T([["Croûte continentale","≈ 30 km","granite"],["Croûte océanique","≈ 7 km","basalte"],["Manteau","jusqu'à 2 900 km","péridotite"],["Noyau","jusqu'à 6 370 km","fer et nickel (externe liquide)"]],["Enveloppe","Profondeur","Constitution"])+
F.p("On connaît cette structure grâce aux <b>ondes sismiques</b> (P et S) : leur vitesse change aux limites (discontinuités de Moho et de Gutenberg). Les ondes S ne traversent pas le noyau externe liquide.")+
F.h("3. La tectonique des plaques")+
F.T([["Divergence (dorsale)","les plaques s'écartent","création de croûte océanique, volcanisme effusif"],["Convergence (subduction)","une plaque plonge sous l'autre","fosses, séismes, volcanisme explosif"],["Collision","deux continents se heurtent","chaînes de montagnes"],["Coulissage","les plaques glissent côte à côte","failles, séismes"]],["Limite","Mouvement","Conséquences"])+
F.h("4. Les ressources géologiques du Sénégal")+
F.T([["Eau","nappes du Quaternaire, du Paléocène et du Maestrichtien (très grande réserve)"],["Minières","phosphates (Taïba, Thiès), or (Sabodala, Kédougou), zircon (Grande-Côte), fer (Falémé)"],["Énergétiques","pétrole et gaz offshore (Sangomar, Grand Tortue Ahmeyim), tourbe"],["Matériaux","calcaire et argile (ciment), basalte, latérite, sable"]],["Type","Exemples"])+
F.q("Une faille traverse les couches A et B. Elle est…",["plus ancienne que A et B","plus récente que A et B","du même âge que A"],1,"Principe de recoupement : ce qui recoupe est plus récent que ce qui est recoupé.")+
F.x("Un fossile contient 25 % du carbone 14 qu'il avait à sa mort. Quel est son âge ?","100 % → 50 % → 25 % : 2 périodes. Âge ≈ 2 × 5 730 = <b>11 460 ans</b>.")]
];
const bank=[
["L'unité structurale et fonctionnelle des êtres vivants est…",["l'organe","la cellule","le tissu","l'organite"],1,"La cellule est la plus petite unité vivante."],
["Le pouvoir séparateur du microscope optique est d'environ…",["0,2 µm","0,2 mm","1 nm","2 cm"],0,"Le microscope optique distingue deux points séparés d'environ 0,2 µm."],
["Le modèle actuel de la membrane plasmique est…",["le modèle de Danielli et Dawson","la mosaïque fluide de Singer et Nicolson","le modèle de Watson et Crick","la double hélice"],1,"Protéines mobiles dans une bicouche de phospholipides : la mosaïque fluide."],
["Le siège de la respiration cellulaire est…",["le chloroplaste","la mitochondrie","le noyau","le lysosome"],1,"La mitochondrie produit l'essentiel de l'ATP."],
["Les bactéries sont des cellules…",["eucaryotes","procaryotes","sans ADN","sans membrane"],1,"Leur ADN n'est pas entouré d'une enveloppe nucléaire."],
["Une cellule végétale dans un milieu hypertonique devient…",["turgescente","plasmolysée","hémolysée","inchangée"],1,"L'eau sort, la membrane se décolle de la paroi : plasmolyse."],
["La pompe Na⁺/K⁺ est un exemple de…",["diffusion simple","transport actif","osmose","pinocytose"],1,"Elle fonctionne contre le gradient de concentration avec de l'ATP."],
["L'entrée de particules solides dans une cellule s'appelle…",["l'exocytose","la phagocytose","la dialyse","la cyclose"],1,"La phagocytose est une forme d'endocytose."],
["Dans l'ADN, l'adénine s'associe à…",["la guanine","la thymine","l'uracile","la cytosine"],1,"A–T et C–G."],
["La transcription se déroule dans…",["le cytoplasme","le noyau","le ribosome","la mitochondrie"],1,"L'ADN est copié en ARNm dans le noyau."],
["Le codon initiateur est…",["UAA","AUG","UGA","GGA"],1,"AUG code la méthionine et démarre la traduction."],
["Une substitution qui ne change pas l'acide aminé est dite…",["faux-sens","non-sens","silencieuse","décalante"],2,"Grâce à la redondance du code génétique."],
["La quantité d'ADN double pendant la phase…",["G1","S","G2","métaphase"],1,"La phase S est celle de la réplication."],
["Les chromosomes s'alignent sur la plaque équatoriale en…",["prophase","métaphase","anaphase","télophase"],1,"C'est la métaphase."],
["Le caryotype humain normal compte…",["23 chromosomes","46 chromosomes","44 chromosomes","48 chromosomes"],1,"2n = 46 : 22 paires d'autosomes + XX ou XY."],
["La liqueur de Fehling à chaud met en évidence…",["l'amidon","les sucres réducteurs","les lipides","les protides"],1,"Précipité rouge brique avec le glucose."],
["La bile…",["contient la lipase","émulsionne les graisses","digère l'amidon","est produite par le pancréas"],1,"Elle est produite par le foie et ne contient pas d'enzyme."],
["Les acides aminés sont absorbés par…",["la voie lymphatique","la voie sanguine","l'estomac","le gros intestin"],1,"Glucose et acides aminés passent dans le sang vers le foie."],
["La respiration produit par molécule de glucose environ…",["2 ATP","36 à 38 ATP","100 ATP","0 ATP"],1,"Contre seulement 2 ATP pour une fermentation."],
["La fermentation alcoolique de la levure produit…",["acide lactique","éthanol et CO₂","acide acétique","eau et CO₂"],1,"Glucose → éthanol + CO₂."],
["1 g de lipide libère environ…",["17 kJ","38 kJ","4 kJ","100 kJ"],1,"Les lipides sont les nutriments les plus énergétiques."],
["Le granite a une structure…",["microlitique","grenue","vitreuse","stratifiée"],1,"Refroidissement lent en profondeur : tous les cristaux sont visibles."],
["La transformation d'un sédiment meuble en roche s'appelle…",["l'érosion","la diagenèse","le métamorphisme","la fusion"],1,"Compaction et cimentation."],
["Le calcaire transformé par métamorphisme donne…",["le grès","le marbre","le basalte","la latérite"],1,"Calcaire → marbre."],
["Selon le principe de superposition, une couche est…",["plus ancienne que celle qui la recouvre","plus récente que celle qu'elle recouvre","toujours du même âge","sans rapport d'âge"],1,"Les couches du dessus sont les plus récentes."],
["Le socle ancien du Sénégal affleure…",["à Dakar","au Sénégal oriental","à Saint-Louis","en Casamance"],1,"Vers Kédougou (Birimien)."],
["Au niveau d'une dorsale, les plaques…",["se rapprochent","s'écartent","coulissent","entrent en collision"],1,"Il se forme de la nouvelle croûte océanique."],
["Les phosphates du Sénégal sont exploités notamment à…",["Taïba","Kédougou","Ziguinchor","Matam"],0,"Taïba, dans la région de Thiès."]
];
const o=F.build('1ère|SVT',L);o.bank={'1ère|SVT':o.bankAdd['1ère|SVT']||bank};delete o.bankAdd;o.bank['1ère|SVT']=bank;
(window.SJ_CONTENT=window.SJ_CONTENT||[]).push(o);
})();
