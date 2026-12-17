/* Sunu Jàng — CM2 et 3e au format v2 : « L'essentiel » + « À toi ! » autour des leçons existantes, et questions de quiz en plus. */
(function(){const F=window.SJF;if(!F)return;const {ess,q}=F;
const out={enrich:{},bankAdd:{}};(window.SJ_CONTENT=window.SJ_CONTENT||[]).push(out);
const E=(keys,arr,bank)=>[].concat(keys).forEach(key=>{arr.forEach((a,i)=>{out.enrich[key+'|'+i]={pre:ess(a[0]),post:a.slice(1).map(z=>q(...z)).join('')}});
 if(bank)out.bankAdd[key]=(out.bankAdd[key]||[]).concat(bank)});

/* ======================= CM2 ======================= */
E('CM2|Mathématiques',[
[["Classes de 3 chiffres : milliards, millions, mille, unités.","Pour comparer : nombre de chiffres, puis chiffre par chiffre."],["Comment écrit-on « cinq millions trois cent mille » ?",["5 300 000","5 003 000","530 000"],0,"5 | 300 | 000."]],
[["Je pose en colonnes, unités sous unités.","Soustraction vérifiée par une addition."],["8 000 − 2 375 = ?",["5 625","6 375","5 735"],0,"Vérifie : 5 625 + 2 375 = 8 000."]],
[["Je multiplie par chaque chiffre, en décalant.","Preuve par 9 : vérification rapide (pas une garantie absolue)."],["125 × 8 = ?",["1 000","900","1 250"],0,"125 × 8 = 1 000."]],
[["Dividende = diviseur × quotient + reste.","Le reste < diviseur."],["1 250 ÷ 25 = ?",["50","500","5"],0,"25 × 50 = 1 250."]],
[["Par 2 : pair. Par 5 : 0 ou 5. Par 3 et 9 : somme des chiffres.","Par 4 : les deux derniers chiffres forment un multiple de 4."],["Lequel est divisible par 4 ?",["1 314","2 316","4 118"],1,"16 est divisible par 4."]],
[["Aligner les virgules pour + et −.","× 0,5 = moitié ; × 0,25 = quart."],["4,5 × 10 = ?",["4,50","45","450"],1,"La virgule avance d'un rang."]],
[["Fraction d'une quantité : ÷ dénominateur, × numérateur.","Fractions égales : 1/2 = 2/4 = 5/10."],["Les 3/5 de 2 000 F = ?",["600 F","1 200 F","1 000 F"],1,"2 000 ÷ 5 = 400 ; × 3 = 1 200."]],
[["Pourcentage : 15 % de 200 = 200 × 15 ÷ 100 = 30.","Échelle 1/100 000 : 1 cm sur la carte = 1 km en vrai."],["Échelle 1/100 000 : 3 cm sur la carte =",["3 km","30 km","300 m"],0,"1 cm = 100 000 cm = 1 km."]],
[["Chaque unité vaut 10 fois l'unité à droite.","1 t = 1 000 kg ; 1 L = 1 dm³."],["2,5 t = … kg",["250","2 500","25 000"],1,"× 1 000."]],
[["Vitesse = distance ÷ temps ; distance = vitesse × temps.","1 h = 60 min."],["Un car roule à 60 km/h pendant 3 h. Distance ?",["20 km","180 km","63 km"],1,"60 × 3."]],
[["Rectangle : P = (L + l) × 2. Carré : P = c × 4.","Cercle : P = diamètre × 3,14."],["Périmètre d'un cercle de diamètre 10 m :",["31,4 m","314 m","3,14 m"],0,"10 × 3,14."]],
[["Rectangle L × l ; triangle b × h ÷ 2 ; disque r × r × 3,14.","1 ha = 10 000 m²."],["Aire d'un disque de rayon 2 m :",["12,56 m²","6,28 m²","4 m²"],0,"2 × 2 × 3,14."]],
[["Pavé : V = L × l × h ; cube : c × c × c.","1 m³ = 1 000 dm³ = 1 000 L."],["Un réservoir de 2 m³ contient…",["200 L","2 000 L","20 L"],1,"1 m³ = 1 000 L."]],
[["Parallèles, perpendiculaires ; angles aigu, droit, obtus.","Triangles et quadrilatères particuliers."],["Un losange a…",["4 côtés égaux","4 angles droits obligatoirement","3 côtés"],0,"4 côtés égaux."]],
[["Bénéfice = prix de vente − prix d'achat.","Intérêt = capital × taux × durée ÷ 100."],["Acheté 8 000 F, vendu 10 000 F. Bénéfice ?",["2 000 F","18 000 F","8 000 F"],0,"10 000 − 8 000."]],
[["Moyenne = somme ÷ nombre.","Partage inégal : on fait d'abord les parts égales."],["Notes 8, 12, 13, 15 : moyenne ?",["12","48","11"],0,"48 ÷ 4 = 12."]]
],[["Divisible par 9 :",["1 236","4 518","2 341","7 105"],1,"4+5+1+8 = 18."],["20 % de 1 500 F :",["150 F","300 F","200 F","30 F"],1,"1 500 ÷ 5."],["Vitesse : 150 km en 2 h :",["75 km/h","300 km/h","152 km/h","50 km/h"],0,"150 ÷ 2."],["1 ha = … m²",["100","1 000","10 000","100 000"],2,"10 000 m²."],["Volume d'un cube de 3 cm :",["9 cm³","27 cm³","12 cm³","18 cm³"],1,"3×3×3."],["3/4 de 800 :",["600","200","400","300"],0,"800 ÷ 4 × 3."]]);

E('CM2|Français',[
[["Types : déclarative, interrogative, exclamative, impérative.","Formes : affirmative / négative (ne… pas)."],["« Ne cours pas ! » est une phrase…",["impérative négative","interrogative","déclarative affirmative"],0,"Un ordre, à la forme négative."]],
[["Nature = ce que le mot est (nom, verbe…).","Fonction = son rôle dans la phrase (sujet, COD…)."],["Dans « Awa chante », « Awa » a pour fonction…",["sujet","COD","verbe"],0,"Qui chante ? Awa."]],
[["CC de lieu (où ?), de temps (quand ?), de manière (comment ?).","On peut souvent les déplacer ou les supprimer."],["« Ce soir, nous mangerons » : « ce soir » est un CC de…",["lieu","temps","manière"],1,"Quand ? ce soir."]],
[["Déterminants : articles, possessifs, démonstratifs.","L'adjectif s'accorde en genre et en nombre avec le nom."],["Accorde : des mangues (mûr)",["mûr","mûrs","mûres"],2,"Féminin pluriel."]],
[["Le pronom remplace un nom : il, elle, le, la, lui, leur…","« leur » devant un verbe ne prend jamais de s."],["« Je donne le livre à Moussa » → Je … donne le livre.",["le","lui","leur"],1,"à Moussa → lui."]],
[["Une proposition = un verbe conjugué.","Indépendante, principale, subordonnée (qui, que, quand…)."],["Combien de propositions dans « Je mange et je dors » ?",["1","2","3"],1,"Deux verbes conjugués."]],
[["Verbes du 1er groupe : -e, -es, -e, -ons, -ez, -ent.","Être, avoir, aller, faire : à apprendre par cœur."],["Ils … (faire) leurs devoirs.",["faisent","font","faient"],1,"Ils font."]],
[["Imparfait : -ais, -ais, -ait, -ions, -iez, -aient.","Passé simple : il chanta, il finit, il prit."],["Hier, le vent … (souffler) fort quand soudain l'arbre … (tomber).",["soufflait / tomba","souffla / tombait"],0,"Décor à l'imparfait, action au passé simple."]],
[["Futur : -rai, -ras, -ra… Conditionnel : -rais, -rais, -rait…","Je chanterai (futur) / je chanterais (conditionnel)."],["Si j'étais riche, j'… (aider) les pauvres.",["aiderai","aiderais"],1,"Hypothèse → conditionnel."]],
[["Passé composé : avoir/être au présent + participe.","Plus-que-parfait : avoir/être à l'imparfait + participe."],["Plus-que-parfait de « partir », il…",["est parti","était parti","partit"],1,"était + participe."]],
[["Impératif sans sujet : chante, chantons, chantez.","Subjonctif après « il faut que » : que je fasse."],["Il faut que nous … (partir).",["partons","partions","partirons"],1,"Subjonctif : que nous partions."]],
[["Pluriel : +s ; -au, -eau, -eu : +x ; -al : -aux.","Exceptions : bijou, caillou, chou, genou… prennent x."],["Le pluriel de « un genou » :",["des genous","des genoux"],1,"Exception en -oux."]],
[["Avec être : accord avec le sujet (elles sont venues).","Avec avoir : pas d'accord avec le sujet."],["Les filles sont (arriver)…",["arrivé","arrivées","arrivés"],1,"Avec être : accord avec « les filles »."]],
[["a/à, et/est, son/sont, on/ont, ces/ses, ce/se.","Astuce : remplacer (avait, était, étaient…)."],["Mes cousins … arrivés. (on / ont)",["on","ont"],1,"avaient arrivés → ont."]],
[["Synonymes, contraires (préfixes in-, dé-, mal-).","Famille de mots : même radical."],["Le contraire de « honnête » :",["malhonnête","inhonnête","dishonnête"],0,"mal + honnête."]],
[["Lire le titre, les questions, puis le texte.","Répondre par des phrases complètes, avec ses mots."],["Pour répondre à une question de texte, on écrit…",["un seul mot","une phrase complète"],1,"Une phrase complète."]],
[["Lieu et date, formule d'appel, corps, formule finale, signature.","Adapter le ton : ami (tu) ou officiel (vous)."],["À un directeur, on écrit…",["Salut !","Monsieur le Directeur,"],1,"Ton officiel."]],
[["Introduction, développement, conclusion.","Brouillon, plan, relecture."],["Avant d'écrire la rédaction au propre, je fais…",["un brouillon et un plan","rien"],0,"Brouillon et plan."]]
],[["Pluriel de « un bijou » :",["des bijous","des bijoux","des bijou","des bijeaux"],1,"bijoux."],["Elles … (avoir) peur.",["ont","on","sont","son"],0,"ont."],["Futur de « venir », tu…",["viendras","viendrais","venais","vins"],0,"viendras."],["Accord : la robe que j'ai (acheter)",["acheté","achetée","achetés","achetées"],1,"COD placé avant : achetée."]]);

E('CM2|Histoire',[
[["Empire du Ghana (IVe–XIe s.), capitale Koumbi Saleh.","Richesse : l'or. Fin vers 1076 (Almoravides)."],["La richesse du Ghana venait surtout de…",["l'or","le pétrole","le café"],0,"L'or."]],
[["Fondé par Soundiata Keïta après la bataille de Kirina (1235).","Kankou Moussa : pèlerinage à La Mecque (1324)."],["La bataille de Kirina oppose Soundiata à…",["Soumaoro Kanté","Askia","Lat Dior"],0,"Soumaoro Kanté."]],
[["Capitale Gao ; Sonni Ali Ber, Askia Mohammed.","Fin en 1591 (bataille de Tondibi)."],["La capitale de l'empire songhaï :",["Gao","Niani","Koumbi Saleh"],0,"Gao."]],
[["Djolof, Cayor, Baol, Walo, Sine, Saloum, Fouta Toro.","Chefs : damel (Cayor), bour (Sine), brak (Walo)."],["Le roi du Cayor s'appelait…",["le damel","le brak","le bour"],0,"Le damel."]],
[["XVIe–XIXe s. : commerce triangulaire.","Gorée, symbole ; abolition en 1848 (colonies françaises)."],["L'abolition de l'esclavage (colonies françaises) :",["1848","1960","1789"],0,"1848."]],
[["Faidherbe conquiert le Sénégal (milieu XIXe s.).","Chemin de fer Dakar–Saint-Louis (1885)."],["Le gouverneur associé à la conquête du Sénégal :",["Faidherbe","Senghor","Blaise Diagne"],0,"Louis Faidherbe."]],
[["Lat Dior, Alboury Ndiaye, El Hadj Omar, Mamadou Lamine Dramé, Aline Sitoé Diatta.","Résistance pacifique : Cheikh Ahmadou Bamba."],["Qui a mené une résistance pacifique ?",["Cheikh Ahmadou Bamba","Faidherbe","Soundiata"],0,"Cheikh Ahmadou Bamba, exilé au Gabon en 1895."]],
[["Travaux forcés, impôt de capitation, culture de l'arachide imposée.","Écoles et routes, mais au service de la colonie."],["La culture imposée au Sénégal colonial :",["l'arachide","le cacao","le thé"],0,"L'arachide."]],
[["Blaise Diagne, premier député noir (1914).","Indépendance : 4 avril 1960 (Fédération du Mali puis 20 août 1960)."],["Le premier député africain élu à l'Assemblée française :",["Blaise Diagne","Lamine Guèye","Senghor"],0,"Blaise Diagne, en 1914."]],
[["Présidents : Senghor, Abdou Diouf, Abdoulaye Wade, Macky Sall, Bassirou Diomaye Faye (depuis 2024).","Alternances pacifiques (2000, 2012, 2024)."],["Président élu en 2024 :",["Bassirou Diomaye Faye","Macky Sall","Abdou Diouf"],0,"Bassirou Diomaye Faye."]]
],[["Fondateur de l'empire du Mali :",["Soundiata","Sonni Ali","Kankou Moussa","Askia"],0,"Soundiata Keïta."],["Île symbole de la traite :",["Gorée","Ngor","Carabane","Sangomar"],0,"Gorée."],["Fin de l'empire songhaï :",["1591","1235","1960","1076"],0,"Tondibi, 1591."],["Indépendance du Sénégal :",["1960","1848","1914","1958"],0,"1960."]]);

E('CM2|Géographie',[
[["Afrique de l'Ouest, environ 197 000 km².","Voisins : Mauritanie, Mali, Guinée, Guinée-Bissau ; la Gambie enclavée ; océan Atlantique."],["Le pays enclavé dans le Sénégal :",["Gambie","Mali","Guinée"],0,"La Gambie."]],
[["14 régions, 46 départements.","Chaque région a un gouverneur."],["Qui représente l'État dans la région ?",["le gouverneur","le maire","le chef de village"],0,"Le gouverneur."]],
[["Relief plat ; point haut au Sud-Est (environ 580 m).","Sols : dior (sableux), deck (argileux), latéritiques."],["Le sol sableux s'appelle…",["dior","deck","latérite"],0,"Le dior."]],
[["Climat tropical : saison sèche / saison des pluies (hivernage).","Harmattan : vent chaud et sec venu du Sahara."],["L'harmattan est un vent…",["chaud et sec","froid et humide"],0,"Venu du désert."]],
[["Fleuves : Sénégal, Gambie, Casamance, Saloum.","Lac de Guiers : eau potable pour Dakar."],["Le lac qui alimente Dakar en eau :",["lac de Guiers","lac Rose","lac Tanma"],0,"Le lac de Guiers."]],
[["Nord : steppe ; Centre : savane ; Sud : forêt.","Mangrove dans les estuaires (Saloum, Casamance)."],["La mangrove pousse…",["dans l'eau salée des estuaires","dans le désert"],0,"Au bord des estuaires."]],
[["Environ 18 millions d'habitants, population jeune.","Wolof, Peul, Sérère, Diola, Mandingue, Soninké…"],["La population sénégalaise est surtout…",["jeune","âgée"],0,"Plus de la moitié a moins de 20 ans."]],
[["Arachide, mil, riz (vallée du fleuve), maraîchage (Niayes).","Pêche artisanale (pirogues), élevage (Ferlo)."],["La zone du maraîchage :",["les Niayes","le Ferlo","le Fouta"],0,"Les Niayes."]],
[["Industries : phosphates, ciment, huileries, pétrole et gaz (depuis 2024).","Port de Dakar, TER, autoroutes."],["Le Sénégal produit du pétrole depuis…",["2024","1960","1990"],0,"Champ de Sangomar, 2024."]],
[["Membre de la CEDEAO, de l'UEMOA, de l'Union africaine, de l'ONU."],["La monnaie de l'UEMOA :",["le franc CFA","l'euro","le dollar"],0,"Le franc CFA."]]
],[["Nombre de régions :",["12","14","11","16"],1,"14."],["Vent chaud du Sahara :",["harmattan","alizé","mousson","mistral"],0,"harmattan."],["Zone d'élevage :",["Ferlo","Niayes","Casamance","Saloum"],0,"Ferlo."]]);

E('CM2|Sciences (IST)',[
[["Bouche → œsophage → estomac → intestins.","Les nutriments passent dans le sang (intestin grêle)."],["Où les nutriments passent-ils dans le sang ?",["intestin grêle","estomac","bouche"],0,"Dans l'intestin grêle."]],
[["Inspiration (O₂) / expiration (CO₂).","Le tabac abîme les poumons."],["L'air expiré contient plus de…",["gaz carbonique","oxygène"],0,"CO₂."]],
[["Le cœur pompe le sang dans les artères et les veines.","Le sang transporte O₂, nutriments, déchets."],["Le cœur est…",["un muscle","un os","un poumon"],0,"Un muscle."]],
[["3 groupes : énergétiques, bâtisseurs, protecteurs.","Repas varié, eau, peu de sucre."],["Le haricot (niébé) est riche en…",["protéines","sucre pur"],0,"Aliment bâtisseur."]],
[["Paludisme (moustique), choléra (eau sale), rougeole (vaccin).","Prévention : hygiène, moustiquaire, vaccins."],["La rougeole se prévient par…",["la vaccination","les bonbons"],0,"Le vaccin."]],
[["Photosynthèse : lumière + eau + CO₂ → matière + O₂.","Reproduction : fleur → fruit → graine."],["La plante verte rejette à la lumière…",["de l'oxygène","du sel"],0,"De l'oxygène."]],
[["Chaîne alimentaire : herbe → mouton → lion.","Producteurs, consommateurs, décomposeurs."],["Dans « herbe → gazelle → lion », le producteur est…",["l'herbe","la gazelle","le lion"],0,"La plante produit sa matière."]],
[["Solide, liquide, gaz.","Rendre l'eau potable : filtrer, faire bouillir, javelliser."],["Pour rendre l'eau potable, on peut…",["la faire bouillir","y mettre du sable"],0,"La faire bouillir."]],
[["Circuit fermé : le courant passe.","Conducteurs (métaux), isolants (plastique). Danger : prise, fils nus."],["Un isolant :",["le cuivre","le plastique","le fer"],1,"Le plastique."]],
[["Énergies renouvelables : soleil, vent, eau.","Non renouvelables : pétrole, charbon, gaz."],["Une énergie renouvelable :",["le solaire","le pétrole","le charbon"],0,"Le soleil."]]
],[["Organe de la respiration :",["poumons","reins","foie","estomac"],0,"poumons."],["Vecteur du paludisme :",["moustique","mouche","rat","chien"],0,"moustique."],["Énergie renouvelable :",["vent","gaz","charbon","pétrole"],0,"vent."]]);

E('CM2|Éducation civique',[
[["Drapeau, hymne « Le Lion rouge », devise « Un Peuple – Un But – Une Foi ».","Sceau : baobab et lion."],["Les paroles de l'hymne national sont de…",["Senghor","Wade","Diouf"],0,"Léopold Sédar Senghor."]],
[["Président de la République, Gouvernement, Assemblée nationale, Justice.","Séparation des pouvoirs."],["Qui vote les lois ?",["l'Assemblée nationale","le maire","l'armée"],0,"Les députés."]],
[["Maire et conseil municipal élus.","État civil, marchés, propreté, écoles élémentaires."],["L'acte de naissance se fait à…",["la mairie","l'hôpital seulement","l'école"],0,"Au centre d'état civil de la mairie."]],
[["Droits : nom, école, santé, protection, jeu.","Devoirs : respecter, travailler, obéir aux lois."],["Un devoir de l'enfant :",["respecter les autres","travailler à la mine"],0,"Respecter les autres."]],
[["Piéton : passage, regarder à gauche puis à droite.","Casque à moto, ceinture en voiture."],["En moto, on porte…",["un casque","une casquette"],0,"Le casque protège la tête."]],
[["Laver les mains, eau potable, latrines.","Vaccins et visites au poste de santé."],["Avant de manger, je…",["me lave les mains au savon","joue avec la terre"],0,"Savon et eau."]],
[["Ne pas jeter les sachets ; reboiser ; économiser l'eau.","Set Setal : nettoyer le quartier ensemble."],["Le « Set Setal », c'est…",["nettoyer ensemble le quartier","une fête"],0,"Une action citoyenne de propreté."]],
[["Tolérance religieuse et ethnique, cousinage à plaisanterie.","Régler les conflits par le dialogue."],["Le cousinage à plaisanterie aide à…",["vivre en paix","se battre"],0,"Il détend les relations entre groupes."]]
],[["Institution qui vote les lois :",["Assemblée nationale","Mairie","Préfecture","Cour"],0,"Assemblée."],["Équipement obligatoire à moto :",["casque","gants","lunettes","sac"],0,"casque."]]);

/* ======================= 3e ======================= */
E('3e|Mathématiques',[
[["√a × √b = √(ab) ; √(a²) = a (a ≥ 0).","On ne simplifie pas √a + √b."],["√50 = ?",["5√2","25√2","10√5"],0,"√50 = √(25 × 2) = 5√2."]],
[["(a + b)² = a² + 2ab + b² ; (a − b)² = a² − 2ab + b².","(a + b)(a − b) = a² − b²."],["(x + 3)² = ?",["x² + 9","x² + 6x + 9","x² + 3x + 9"],1,"a² + 2ab + b²."]],
[["Équation produit : A × B = 0 ⇔ A = 0 ou B = 0.","Inéquation : on inverse le sens si on multiplie par un négatif."],["(x − 2)(x + 5) = 0 donne…",["x = 2 ou x = −5","x = −2 ou x = 5","x = 3"],0,"Chaque facteur nul."]],
[["Substitution ou combinaison.","Vérifier la solution dans les deux équations."],["x + y = 10 et x − y = 2 : x = ?",["6","4","8"],0,"2x = 12."]],
[["Linéaire : f(x) = ax (droite par l'origine).","Affine : f(x) = ax + b ; a = coefficient directeur."],["f(x) = 2x + 3 ; f(4) = ?",["11","9","14"],0,"2 × 4 + 3."]],
[["Moyenne, médiane, mode, fréquences.","Médiane : valeur du milieu (série rangée)."],["Médiane de 3 ; 7 ; 8 ; 12 ; 15 :",["8","9","12"],0,"Valeur du milieu."]],
[["Si (MN) // (BC) : AM/AB = AN/AC = MN/BC.","Réciproque : pour prouver le parallélisme."],["AM = 3, AB = 6, BC = 10 et (MN)//(BC) : MN = ?",["5","20","3"],0,"MN = 10 × 3/6."]],
[["sin = opposé/hyp ; cos = adjacent/hyp ; tan = opposé/adjacent.","SOH-CAH-TOA."],["tan = …",["opposé ÷ adjacent","adjacent ÷ hypoténuse","opposé ÷ hypoténuse"],0,"TOA."]],
[["Angle inscrit = moitié de l'angle au centre qui intercepte le même arc.","Deux angles inscrits interceptant le même arc sont égaux."],["Angle au centre 80° : l'angle inscrit vaut…",["40°","80°","160°"],0,"La moitié."]],
[["Coordonnées du vecteur AB : (xB − xA ; yB − yA).","Milieu : ((xA + xB)/2 ; (yA + yB)/2)."],["A(1 ; 2), B(5 ; 6) : milieu de [AB] ?",["(3 ; 4)","(6 ; 8)","(4 ; 4)"],0,"(1+5)/2 ; (2+6)/2."]],
[["y = ax + b ; a = (yB − yA)/(xB − xA).","Droites parallèles : même coefficient directeur."],["La droite y = 3x − 1 a pour coefficient directeur…",["3","−1","2"],0,"a = 3."]],
[["Pyramide, cône : V = base × h ÷ 3 ; sphère : V = 4/3 π r³.","Section d'un cube par un plan parallèle : un carré."],["Volume d'un cône de base 12 cm² et de hauteur 5 cm :",["20 cm³","60 cm³","17 cm³"],0,"12 × 5 ÷ 3."]],
[["Lire tout le sujet, commencer par ce qu'on sait faire.","Justifier chaque calcul ; soigner la figure."],["Au BFEM, on commence…",["par l'exercice qu'on maîtrise le mieux","toujours par le dernier"],0,"Pour prendre confiance et des points."]]
],[["(x − 4)(x + 4) = ",["x² − 16","x² + 16","x² − 8x + 16","2x"],0,"a² − b²."],["√36 + √64 = ",["10","14","√100","100"],1,"6 + 8."],["f(x) = −2x + 1, f(3) = ",["−5","7","5","−7"],0,"−6 + 1."],["Dans un triangle rectangle, le sinus d'un angle aigu = ",["opposé/hypoténuse","adjacent/hypoténuse","opposé/adjacent","hyp/opposé"],0,"SOH."],["Milieu de A(2;0), B(4;6) :",["(3;3)","(6;6)","(2;3)","(3;6)"],0,"(3 ; 3)."]]);

E('3e|Français',[
[["Relative (qui, que, dont, où), complétive (que), circonstancielle.","La subordonnée dépend de la principale."],["« Le livre que je lis » : la subordonnée est…",["relative","complétive","circonstancielle"],0,"Introduite par « que » relatif, elle complète « livre »."]],
[["Cause : parce que, puisque. Conséquence : si bien que. But : pour que (+ subjonctif)."],["« Il travaille pour qu'il réussisse » exprime…",["la cause","le but","la conséquence"],1,"pour que = but."]],
[["Temps : quand, lorsque, avant que. Opposition : bien que (+ subj.). Condition : si."],["« Bien qu'il pleuve, nous sortons » exprime…",["l'opposition","la cause","le temps"],0,"bien que = concession / opposition."]],
[["Indirect : plus de guillemets, verbe introducteur + que/si, changement de pronoms et de temps."],["Il dit : « Je viens. » → Il dit qu'il…",["vient","viens","venait"],0,"Verbe introducteur au présent : il vient."]],
[["Passive : le COD devient sujet, être + participe, complément d'agent (par)."],["« Le chat mange la souris » au passif :",["La souris est mangée par le chat.","La souris mange le chat."],0,"être + participe + par."]],
[["Indicatif, subjonctif, conditionnel, impératif.","Concordance : principale au passé → subordonnée à l'imparfait (simultanéité)."],["Il croyait que tu … (être) malade.",["es","étais","seras"],1,"Concordance au passé."]],
[["Être : accord avec le sujet. Avoir : accord avec le COD placé avant.","Pronominaux : souvent comme avec être."],["Les lettres qu'il a (écrire)…",["écrit","écrites"],1,"COD « qu' » (les lettres) placé avant."]],
[["ce/se, ces/ses, c'est/s'est, quand/quant/qu'en, la/l'a/là."],["… à moi, je reste. (quand / quant)",["Quand","Quant"],1,"Quant à = en ce qui concerne."]],
[["Écouter la 1re lecture, écrire au rythme, relire en vérifiant les accords.","Pièges : participes, homophones, pluriels."],["À la relecture de la dictée, je vérifie surtout…",["les accords","la couleur du stylo"],0,"Accords, homophones, ponctuation."]],
[["Comparaison, métaphore, personnification, hyperbole, antithèse."],["« Je meurs de faim » est…",["une hyperbole","une antithèse","une comparaison"],0,"Une exagération."]],
[["Narratif, descriptif, explicatif, argumentatif.","Connecteurs : d'abord, ensuite, en effet, cependant, donc."],["« Cependant » exprime…",["l'opposition","l'addition","la conséquence"],0,"Opposition."]],
[["Lire le texte deux fois, puis les questions.","Répondre avec des phrases complètes et citer le texte."],["Pour justifier une réponse, on…",["cite le texte entre guillemets","invente"],0,"On cite le texte."]],
[["Repérer les mots-clés et la consigne.","Reformuler le sujet en question."],["Première étape de la dissertation :",["analyser le sujet","écrire la conclusion"],0,"Comprendre le sujet."]],
[["Plan : 2 ou 3 parties.","Introduction : amorce, sujet, problématique, annonce du plan."],["L'introduction se termine par…",["l'annonce du plan","un exemple long"],0,"L'annonce du plan."]],
[["Un paragraphe = un argument + un exemple.","Conclusion : bilan + ouverture."],["La conclusion contient…",["un bilan et une ouverture","de nouveaux arguments"],0,"Bilan + ouverture."]],
[["Récit : schéma narratif, temps du passé.","Lettre : forme et ton adaptés au destinataire."],["Dans une lettre officielle, on termine par…",["une formule de politesse","« bisous »"],0,"Une formule de politesse."]],
[["Œuvres africaines : romans, poèmes, théâtre (Senghor, Birago Diop, Mariama Bâ…).","Résumer l'œuvre, connaître les personnages et les thèmes."],["L'auteur d'« Une si longue lettre » :",["Mariama Bâ","Camara Laye","Sembène Ousmane"],0,"Mariama Bâ (1979)."]]
],[["« Il est fort comme un lion » :",["comparaison","métaphore","hyperbole","litote"],0,"comme."],["Passif : « On a fermé la porte » →",["La porte a été fermée.","La porte ferme.","La porte fermait."],0,"Passif."],["« Afin que » exprime :",["le but","la cause","le temps","l'opposition"],0,"le but."],["Auteur des « Contes d'Amadou Koumba » :",["Birago Diop","Senghor","Mariama Bâ","Cheikh Hamidou Kane"],0,"Birago Diop."]]);

E('3e|Histoire-Géo',[
[["Krach de Wall Street (octobre 1929).","Chômage, faillites ; la crise touche aussi les colonies."],["La crise de 1929 commence…",["aux États-Unis","en Afrique","au Japon"],0,"Krach de Wall Street."]],
[["1939-1945 : Axe (Allemagne, Italie, Japon) contre Alliés.","Tirailleurs sénégalais ; Shoah ; bombes atomiques (1945)."],["La Seconde Guerre mondiale se termine en…",["1945","1918","1960"],0,"1945."]],
[["ONU créée en 1945 (San Francisco).","Maintenir la paix ; Conseil de sécurité (5 membres permanents)."],["Le siège de l'ONU est à…",["New York","Genève","Dakar"],0,"New York."]],
[["1947-1991 : États-Unis (capitalisme) contre URSS (communisme).","Mur de Berlin (1961-1989)."],["Le mur de Berlin tombe en…",["1989","1945","1961"],0,"Novembre 1989."]],
[["Asie : Inde 1947, Indochine. Afrique : années 1950-1960.","Indépendance du Sénégal : 1960."],["L'Inde devient indépendante en…",["1947","1960","1900"],0,"1947, avec Gandhi."]],
[["OUA (1963) puis Union africaine (2002).","Défis : développement, démocratie, conflits."],["L'OUA est créée en…",["1963","1945","2002"],0,"1963, à Addis-Abeba."]],
[["IDH : santé, éducation, revenu.","Causes du sous-développement : historiques, économiques, politiques."],["L'IDH mesure…",["le développement humain","la température"],0,"Indice de développement humain."]],
[["États-Unis, Chine, Union européenne, Japon.","Puissance : économie, technologie, armée, influence."],["La 2e économie mondiale :",["la Chine","le Brésil","le Nigeria"],0,"La Chine."]],
[["Échanges mondiaux de biens, capitaux, informations.","Firmes multinationales, Internet, conteneurs."],["Un acteur de la mondialisation :",["les firmes multinationales","les forgerons du village seulement"],0,"Les multinationales."]],
[["Réchauffement climatique, désertification, pollution.","Accord de Paris (2015), Grande Muraille verte."],["L'accord de Paris sur le climat date de…",["2015","1992","2000"],0,"2015 (COP21)."]],
[["Dissertation : introduction, 2-3 parties, conclusion.","Commentaire de document : présenter, expliquer, critiquer."],["Pour commenter un document, on commence par…",["le présenter (nature, auteur, date)","donner son avis"],0,"La présentation."]]
],[["Création de l'ONU :",["1945","1919","1960","1989"],0,"1945."],["Les deux blocs de la guerre froide :",["USA et URSS","France et Allemagne","Chine et Japon","Inde et Pakistan"],0,"USA / URSS."],["L'Union africaine remplace l'OUA en…",["2002","1963","1990","2010"],0,"2002."]]);

E('3e|SVT',[
[["L'ADN, dans les chromosomes du noyau, porte l'information héréditaire.","L'être humain a 46 chromosomes (23 paires)."],["Combien de chromosomes dans une cellule humaine ?",["23","46","48"],1,"23 paires."]],
[["Gène : portion d'ADN ; allèles : versions d'un gène.","Dominant / récessif."],["Un allèle qui s'exprime toujours est dit…",["récessif","dominant"],1,"Dominant."]],
[["Fécondation, nidation, grossesse (environ 9 mois), accouchement."],["La fécondation a lieu dans…",["la trompe","l'estomac","le cœur"],0,"Dans la trompe (oviducte)."]],
[["Contraception ; IST : VIH/sida, syphilis.","Le préservatif protège des IST."],["Le seul moyen qui protège aussi des IST :",["le préservatif","la pilule"],0,"Le préservatif."]],
[["Défense non spécifique (phagocytose) et spécifique (anticorps, lymphocytes).","Vaccin : mémoire immunitaire."],["Le vaccin agit grâce à…",["la mémoire immunitaire","le sucre"],0,"Il prépare l'organisme."]],
[["Récepteur → nerf sensitif → centre nerveux → nerf moteur → effecteur.","Alcool et drogues perturbent le système nerveux."],["Le centre nerveux d'un réflexe est souvent…",["la moelle épinière","l'estomac"],0,"La moelle épinière."]],
[["Croûte, manteau, noyau.","Séismes : mouvements des plaques ; mesurés sur l'échelle de Richter."],["La couche la plus externe de la Terre :",["la croûte","le noyau","le manteau"],0,"La croûte terrestre."]],
[["Volcan : lave, cendres ; roches magmatiques (basalte).","Les Mamelles (Dakar) : anciens volcans."],["Le basalte est une roche…",["magmatique","sédimentaire"],0,"Issue de la lave."]],
[["Sol : minéraux + humus + êtres vivants.","Érosion, salinisation ; reboisement et jachère pour le protéger."],["Pour lutter contre l'érosion, on…",["plante des arbres","coupe tous les arbres"],0,"Le reboisement."]]
],[["Support de l'information héréditaire :",["ADN","sang","os","peau"],0,"ADN."],["Protège des IST :",["préservatif","antibiotique","pilule","vitamine"],0,"préservatif."],["Échelle de mesure des séismes :",["Richter","Celsius","Beaufort","pH"],0,"Richter."]]);

E('3e|Sciences physiques',[
[["Lentille convergente : foyer F, distance focale f.","Vergence C = 1/f (en dioptries, f en m)."],["f = 0,5 m : vergence = ",["2 δ","0,5 δ","5 δ"],0,"1 ÷ 0,5."]],
[["Le prisme décompose la lumière blanche en couleurs (arc-en-ciel).","Rouge, orangé, jaune, vert, bleu, indigo, violet."],["L'arc-en-ciel montre…",["la dispersion de la lumière","l'électrisation"],0,"La lumière blanche décomposée."]],
[["Force en newtons (N), mesurée au dynamomètre.","Poids : P = m × g (g ≈ 10 N/kg)."],["Poids d'une masse de 5 kg (g = 10 N/kg) :",["50 N","5 N","0,5 N"],0,"5 × 10."]],
[["Travail W = F × d (en joules).","Puissance P = W ÷ t (en watts)."],["F = 20 N sur 3 m : W = ",["60 J","23 J","6,7 J"],0,"20 × 3."]],
[["Loi d'Ohm : U = R × I.","R en ohms (Ω)."],["R = 10 Ω, I = 2 A : U = ",["20 V","5 V","12 V"],0,"10 × 2."]],
[["Énergie E = P × t (Wh ou J).","Compteur en kWh ; économiser l'électricité."],["Lampe de 100 W allumée 10 h :",["1 kWh","10 kWh","100 kWh"],0,"100 × 10 = 1 000 Wh."]],
[["pH < 7 : acide ; = 7 : neutre ; > 7 : basique.","Le jus de citron est acide."],["Une solution de pH 12 est…",["acide","neutre","basique"],2,"> 7."]],
[["Électrolyse de l'eau : 2 volumes de dihydrogène pour 1 de dioxygène.","Synthèse : 2H₂ + O₂ → 2H₂O."],["L'électrolyse de l'eau produit…",["H₂ et O₂","CO₂","du sel"],0,"Dihydrogène et dioxygène."]],
[["Hydrocarbures : C et H (méthane CH₄, butane C₄H₁₀).","Combustion complète → CO₂ + H₂O."],["Formule du méthane :",["CH₄","H₂O","CO₂"],0,"CH₄."]],
[["Le fer rouille (oxydation) à l'air humide.","Protection : peinture, galvanisation."],["La rouille se forme en présence…",["d'eau et d'air","de sable sec"],0,"Humidité + dioxygène."]]
],[["Loi d'Ohm :",["U = R × I","P = U × I","E = P × t","W = F × d"],0,"U = RI."],["pH du neutre :",["0","7","14","1"],1,"7."],["Unité de puissance :",["watt","joule","volt","newton"],0,"watt."],["Poids de 2 kg (g = 10) :",["20 N","2 N","12 N","0,2 N"],0,"20 N."]]);

E('3e|Anglais',[
[["Simple present (habits), present continuous (now), present perfect (have + past participle)."],["I … (live) in Dakar since 2015.",["live","have lived","am living"],1,"since → present perfect."]],
[["Simple past (finished), past continuous (was/were + -ing)."],["When I arrived, they … (eat).",["ate","were eating"],1,"Action en cours."]],
[["will (prediction), going to (plan), present continuous (arrangement)."],["I … visit my uncle tomorrow (c'est prévu).",["am going to","will to"],0,"Projet : going to."]],
[["can, could, must, should, may.","should = conseil."],["You … see a doctor (conseil).",["should","mustn't"],0,"should."]],
[["If + present, will + verb (1st).","If + past, would + verb (2nd)."],["If I … rich, I would build a school.",["am","were"],1,"2nd conditional : If I were…"]],
[["be + past participle : The house was built in 1990."],["English … (speak) here.",["is spoken","speaks"],0,"Passive."]],
[["He said (that) he was tired.","Changes: am → was, will → would, here → there."],["She said: « I am happy. » → She said she … happy.",["is","was"],1,"am → was."]],
[["who (people), which (things), whose (possession).","bigger than, more interesting than."],["The man … lives here is a doctor.",["who","which"],0,"Personne → who."]],
[["Read the questions first, then the text.","True/False: justify with a quotation."],["« Justify your answer » means…",["quote the text","give your opinion only"],0,"Citer le texte."]],
[["Letter: address, date, Dear…, body, Yours sincerely.","Essay: introduction, body, conclusion."],["« Yours sincerely » est utilisé…",["à la fin d'une lettre formelle","au début"],0,"Formule finale."]]
],[["If it rains, we … stay home.",["will","would","are","did"],0,"1st conditional."],["The car … (repair) yesterday.",["was repaired","repaired","is repairing","has repair"],0,"Passive past."],["« whose » indique…",["la possession","le lieu","le temps","la personne sujet"],0,"possession."]]);

E('3e|Éducation civique',[
[["État : territoire, population, gouvernement souverain.","Constitution : loi suprême (Sénégal : 2001, révisée)."],["La loi suprême d'un pays :",["la Constitution","un décret"],0,"La Constitution."]],
[["Président (5 ans), Gouvernement (Premier ministre), Assemblée nationale, Conseil constitutionnel."],["Durée du mandat présidentiel au Sénégal :",["5 ans","7 ans","10 ans"],0,"5 ans depuis la révision de 2016."]],
[["Déclaration universelle des droits de l'homme (1948).","Droits civils, politiques, économiques et sociaux."],["La DUDH est adoptée en…",["1948","1789","1960"],0,"10 décembre 1948."]],
[["Démocratie : pouvoir du peuple, élections libres, pluralisme.","Vote à 18 ans au Sénégal."],["Âge du droit de vote au Sénégal :",["18 ans","16 ans","21 ans"],0,"18 ans."]],
[["ONU, Union africaine, CEDEAO, UEMOA, OCI, Francophonie."],["Organisation régionale de l'Afrique de l'Ouest :",["la CEDEAO","l'OTAN","l'ASEAN"],0,"La CEDEAO."]],
[["Développement durable : répondre aux besoins d'aujourd'hui sans compromettre demain.","Gestes citoyens : tri, économie d'eau et d'énergie."],["Un geste de développement durable :",["éteindre la lumière en sortant","brûler les déchets plastiques"],0,"Économiser l'énergie."]]
],[["Durée du mandat de député :",["5 ans","7 ans","2 ans","10 ans"],0,"5 ans."],["La DUDH date de :",["1948","1945","1989","1960"],0,"1948."]]);

E('3e|Informatique',[
[["Processeur, mémoire vive (RAM), disque dur/SSD, carte mère.","Périphériques d'entrée et de sortie."],["La RAM est…",["une mémoire temporaire","un écran"],0,"Elle s'efface à l'arrêt."]],
[["Système d'exploitation : Windows, Linux, Android.","Arborescence : dossiers et sous-dossiers."],["Android est…",["un système d'exploitation","un navigateur"],0,"OS des téléphones."]],
[["Mise en forme, styles, tableaux, images, mise en page.","Enregistrer régulièrement (Ctrl + S)."],["Pour centrer un titre, on utilise…",["l'alignement centré","le gras"],0,"Alignement."]],
[["Cellule = colonne + ligne (B3).","Formules : =SOMME(A1:A5), =MOYENNE(…)."],["Une formule de tableur commence par…",["=","#","@"],0,"Le signe =."]],
[["Navigateur, moteur de recherche, adresse e-mail (nom@domaine).","Pièce jointe, CC, objet."],["Dans « awa@gmail.com », le domaine est…",["gmail.com","awa"],0,"Après @."]],
[["Mot de passe solide, ne pas le partager.","Attention aux arnaques, au cyberharcèlement ; vérifier les sources."],["Un mot de passe solide contient…",["lettres, chiffres et symboles","ton prénom"],0,"Mélange long et varié."]],
[["Algorithme : suite d'instructions pour résoudre un problème.","Variables, conditions (si… alors), boucles (répéter)."],["« Si il pleut alors prendre un parapluie » est…",["une condition","une boucle"],0,"Une structure conditionnelle."]]
],[["Formule de la moyenne :",["=MOYENNE(A1:A5)","=SOMME(A1:A5)","MOY A1","=A1+A5"],0,"MOYENNE."],["« Répéter 10 fois » est…",["une boucle","une condition","une variable","un fichier"],0,"une boucle."]]);
})();
