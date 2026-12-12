/* Sunu Jàng — Lycée (2nde, 1ère, Tle) au format v2 : « L'essentiel » + « À toi ! » autour des leçons existantes. */
(function(){const F=window.SJF;if(!F)return;const {ess,q}=F;
const out={enrich:{},bankAdd:{}};(window.SJ_CONTENT=window.SJ_CONTENT||[]).push(out);
const E=(keys,arr,bank)=>[].concat(keys).forEach(key=>{arr.forEach((a,i)=>{out.enrich[key+'|'+i]={pre:ess(a[0]),post:a.slice(1).map(z=>q(...z)).join('')}});
 if(bank)out.bankAdd[key]=(out.bankAdd[key]||[]).concat(bank)});

/* ======================= 2nde ======================= */
E('2nde|Mathématiques',[
[["|x| = distance de x à 0 ; |x − a| = distance de x à a.","Intervalle [a ; b] : crochets fermés = bornes incluses."],["|x − 2| ≤ 3 équivaut à x ∈ …",["[−1 ; 5]","[2 ; 3]","[−5 ; 1]"],0,"Distance à 2 inférieure à 3."]],
[["Polynôme : somme de termes axⁿ ; degré = plus grand exposant.","Si P(a) = 0, alors P est factorisable par (x − a)."],["P(x) = x² − 4 s'annule en…",["2 et −2","4","0"],0,"x² = 4."]],
[["ax² + bx + c = 0 : Δ = b² − 4ac.","Δ > 0 : 2 racines ; Δ = 0 : 1 racine ; Δ < 0 : aucune (dans ℝ)."],["x² − 5x + 6 = 0 : Δ = ",["1","49","−1"],0,"25 − 24 = 1 ; racines 2 et 3."]],
[["Ensemble de définition, image, antécédent.","Sens de variation : croissante / décroissante."],["f(x) = 1/x n'est pas définie en…",["0","1","−1"],0,"Division par 0 impossible."]],
[["Chasles : AB + BC = AC (vecteurs).","Barycentre de (A, a) et (B, b) : a·GA + b·GB = 0."],["Le milieu de [AB] est le barycentre de…",["(A,1) et (B,1)","(A,1) et (B,2)"],0,"Coefficients égaux."]],
[["Équation de droite : y = mx + p ou ax + by + c = 0.","Droites parallèles : même coefficient directeur."],["Coefficient directeur de y = −2x + 7 :",["−2","7","2"],0,"m = −2."]],
[["Radian : π rad = 180°.","cos² x + sin² x = 1."],["π/3 rad = ",["30°","60°","90°"],1,"180 ÷ 3."]],
[["Moyenne, médiane, quartiles, écart-type.","L'écart-type mesure la dispersion."],["Plus l'écart-type est grand, plus les valeurs sont…",["dispersées","proches de la moyenne"],0,"Dispersées."]]
],[["Δ de x² + x + 1 :",["−3","5","3","1"],0,"1 − 4."],["180° = … rad",["π","2π","π/2","1"],0,"π."],["|−7| = ",["7","−7","0","49"],0,"7."]]);

E('2nde|Français',[
[["Lire : titre, auteur, genre, thème, registre.","Repérer le champ lexical dominant."],["Un ensemble de mots liés au même thème s'appelle…",["un champ lexical","une rime"],0,"Champ lexical."]],
[["Roman, nouvelle, poésie, théâtre, essai.","Chaque genre a ses codes."],["Un texte en vers relève de…",["la poésie","l'essai"],0,"La poésie."]],
[["Narrateur interne, externe, omniscient.","Ellipse, retour en arrière, rythme du récit."],["Un narrateur qui sait tout des personnages est…",["omniscient","externe"],0,"Omniscient."]],
[["Vers, strophes, rimes (suivies, croisées, embrassées), alexandrin (12 syllabes).","Images : comparaison, métaphore."],["Un alexandrin compte…",["10 syllabes","12 syllabes","8 syllabes"],1,"12."]],
[["Commentaire : introduction, axes de lecture, conclusion.","Toujours citer et analyser (procédé → effet)."],["Dans un commentaire, on relie chaque citation à…",["son effet / son sens","sa longueur"],0,"Procédé + interprétation."]],
[["Analyser le sujet, problématique, plan, arguments + exemples."],["Une problématique est…",["une question qui guide la réflexion","un résumé"],0,"Une question."]],
[["Réduire au quart, garder l'enchaînement des idées, sans citer.","Respecter le nombre de mots."],["Dans un résumé, on…",["reformule avec ses mots","recopie des phrases"],0,"Reformulation."]]
],[["Rimes ABAB :",["croisées","suivies","embrassées","plates"],0,"croisées."],["Narrateur qui ne voit que l'extérieur :",["externe","interne","omniscient","auteur"],0,"externe."]]);

E(['2nde|SVT'],[
[["Cellule : membrane, cytoplasme, noyau.","Cellule végétale : paroi, vacuole, chloroplastes."],["Organite de la photosynthèse :",["chloroplaste","noyau","mitochondrie"],0,"Le chloroplaste."]],
[["Écosystème = biotope + biocénose.","Relations : prédation, symbiose, compétition."],["La biocénose, c'est…",["l'ensemble des êtres vivants","le sol et le climat"],0,"Les êtres vivants."]],
[["Producteurs → consommateurs → décomposeurs.","À chaque niveau, une partie de l'énergie est perdue."],["Dans un réseau trophique, les plantes sont…",["producteurs","décomposeurs"],0,"Producteurs."]],
[["6CO₂ + 6H₂O + lumière → C₆H₁₂O₆ + 6O₂.","Chlorophylle dans les chloroplastes."],["La photosynthèse libère…",["O₂","CO₂"],0,"Du dioxygène."]],
[["Croûte, manteau, noyau ; lithosphère rigide sur l'asthénosphère.","Étude grâce aux ondes sismiques."],["On connaît l'intérieur de la Terre grâce…",["aux ondes sismiques","aux forages jusqu'au noyau"],0,"Les ondes sismiques."]],
[["Plaques lithosphériques mobiles.","Divergence (dorsales), convergence (subduction, montagnes)."],["Une dorsale océanique est une zone de…",["divergence","subduction"],0,"Les plaques s'écartent."]]
],[["Organite de la respiration cellulaire :",["mitochondrie","chloroplaste","vacuole","paroi"],0,"mitochondrie."],["Écosystème = ",["biotope + biocénose","sol + air","plantes seules","animaux seuls"],0,"Biotope + biocénose."]]);

E('2nde|Sciences physiques',[
[["Vitesse moyenne v = d ÷ t (m/s).","Mouvement rectiligne uniforme : vitesse constante."],["36 km/h = … m/s",["10","36","3,6"],0,"36 ÷ 3,6."]],
[["Force : point d'application, direction, sens, intensité (N).","Équilibre : somme des forces = 0."],["Un objet immobile posé sur une table : somme des forces…",["nulle","égale au poids"],0,"Principe d'inertie."]],
[["Intensité (A) en série ; tension (V) en dérivation.","Loi des nœuds, loi des mailles."],["Loi des nœuds : la somme des courants qui arrivent…",["= somme de ceux qui partent","= 0 toujours"],0,"Conservation."]],
[["Loi d'Ohm : U = R·I.","Associations de résistances : série R = R₁ + R₂."],["R₁ = 10 Ω et R₂ = 20 Ω en série :",["30 Ω","200 Ω","6,7 Ω"],0,"On additionne."]],
[["Atome : noyau (protons, neutrons) + électrons.","Z = numéro atomique ; tableau de Mendeleïev."],["Z représente le nombre de…",["protons","neutrons"],0,"Protons."]],
[["n = m ÷ M (mol).","Concentration C = n ÷ V (mol/L)."],["0,5 mol dans 2 L : C = ",["0,25 mol/L","1 mol/L","4 mol/L"],0,"0,5 ÷ 2."]]
],[["v = d/t, 100 m en 20 s :",["5 m/s","2 000 m/s","0,2 m/s","120 m/s"],0,"5 m/s."],["Unité de quantité de matière :",["mole","gramme","litre","newton"],0,"mole."]]);

E('2nde|Histoire-Géo',[
[["Toumaï (Tchad, ~7 Ma), Lucy (Éthiopie, 3,2 Ma).","Homo sapiens apparaît en Afrique."],["Lucy a été découverte en…",["Éthiopie","Égypte","Afrique du Sud"],0,"En Éthiopie, en 1974."]],
[["Égypte pharaonique, Nubie (royaume de Koush, Méroé).","Cheikh Anta Diop : antériorité des civilisations nègres."],["Historien sénégalais de l'Égypte nègre :",["Cheikh Anta Diop","Senghor","Ki-Zerbo"],0,"Cheikh Anta Diop."]],
[["Ghana, Mali, Songhaï : or, sel, commerce transsaharien.","Tombouctou, centre intellectuel."],["Centre intellectuel de l'empire du Mali :",["Tombouctou","Dakar","Koumbi"],0,"Tombouctou."]],
[["Islam : VIIe siècle ; expansion de l'Arabie à l'Espagne.","Sciences, algèbre, médecine (Ibn Sina)."],["L'algèbre doit beaucoup à…",["Al-Khwarizmi","Charlemagne"],0,"Al-Khwarizmi."]],
[["XVe–XVIe s. : humanisme, imprimerie (Gutenberg).","Découvertes : Colomb (1492), Vasco de Gama."],["L'imprimerie est inventée par…",["Gutenberg","Colomb"],0,"Vers 1450."]],
[["Zones climatiques : chaude, tempérées, froides.","Milieux : forêt équatoriale, savane, désert."],["La savane domine en zone…",["tropicale","polaire"],0,"Tropicale."]],
[["Plus de 8 milliards d'habitants.","Transition démographique ; Afrique très jeune."],["La population mondiale dépasse…",["8 milliards","2 milliards"],0,"Depuis 2022."]],
[["Ressources : eau, sols, énergies.","Enjeux : épuisement, pollution, développement durable."],["Une ressource non renouvelable :",["le pétrole","le vent"],0,"Le pétrole."]]
],[["Berceau de l'humanité :",["Afrique","Europe","Asie","Amérique"],0,"Afrique."],["Christophe Colomb :",["1492","1789","1453","1600"],0,"1492."]]);

E('2nde|Anglais',[
[["Present perfect : have + past participle (lien avec le présent).","Simple past : moment terminé (yesterday, in 2010)."],["I … (see) him yesterday.",["saw","have seen"],0,"yesterday → simple past."]],
[["can, could, may, might, must, should."],["You … wear a seatbelt (obligation).",["must","might"],0,"Obligation."]],
[["be + past participle ; by + agent."],["The letter … by Awa.",["was written","wrote"],0,"Passive."]],
[["who, which, that, whose, where."],["The town … I was born is Kaolack.",["where","who"],0,"Lieu → where."]],
[["Positive sentence → negative tag : It's hot, isn't it?"],["You are Senegalese, …?",["aren't you","are you"],0,"Tag négatif."]],
[["Topic sentence, supporting details, concluding sentence."],["The first sentence of a paragraph is the…",["topic sentence","conclusion"],0,"Topic sentence."]]
],[["She has lived here … 2020.",["since","for","ago","during"],0,"since."],["He can't swim, … he?",["can","can't","does","is"],0,"can."]]);

const INFO2=[
[["Processeur, mémoire, stockage, périphériques.","Le processeur exécute les instructions."],["Le « cerveau » de l'ordinateur :",["le processeur","l'écran"],0,"Le processeur (CPU)."]],
[["Binaire : 0 et 1 ; 1 octet = 8 bits.","1 Ko ≈ 1 000 octets."],["1 octet = ",["8 bits","10 bits","2 bits"],0,"8 bits."]],
[["Références relatives (A1) et absolues ($A$1).","Fonctions : SI, SOMME, MOYENNE, NB.SI."],["Une référence absolue s'écrit…",["$A$1","A1","#A1"],0,"Avec des $."]],
[["Variables, conditions, boucles (pour, tant que).","Trace d'un algorithme pas à pas."],["« Tant que » est…",["une boucle","une condition simple"],0,"Une boucle."]],
[["print(), input(), if/elif/else, for, while.","L'indentation est obligatoire en Python."],["En Python, on affiche avec…",["print()","show()"],0,"print()."]],
[["Le Web fonctionne sur Internet (HTTP, HTTPS).","HTTPS = connexion chiffrée (cadenas)."],["Le cadenas dans le navigateur signifie…",["connexion chiffrée","site gratuit"],0,"HTTPS."]]];
E(['2nde|Informatique','1ère|Informatique'],INFO2,[["1 Ko ≈ ",["1 000 octets","100 octets","1 bit","8 octets"],0,"1 000."],["Python : boucle bornée :",["for","if","print","def"],0,"for."]]);

/* ======================= 1ère ======================= */
E('1ère|Mathématiques',[
[["f(x) = ax² + bx + c ; sommet en x = −b/(2a).","Signe : celui de a à l'extérieur des racines."],["Sommet de x² − 4x + 1 en x = ",["2","−2","4"],0,"−(−4)/2."]],
[["Limite en +∞ : terme de plus haut degré.","f continue en a si lim f(x) = f(a)."],["lim (x→+∞) de 3x² − x :",["+∞","0","3"],0,"3x² domine."]],
[["f'(a) = pente de la tangente en a.","(xⁿ)' = n xⁿ⁻¹ ; (uv)' = u'v + uv'."],["La dérivée de x³ :",["3x²","x²","3x"],0,"n xⁿ⁻¹."]],
[["f' > 0 ⇒ f croissante ; f' < 0 ⇒ décroissante.","Tableau de variations, extremums."],["Si f'(x) > 0 sur I, f est…",["croissante","décroissante"],0,"Croissante."]],
[["Arithmétique : uₙ₊₁ = uₙ + r ; géométrique : uₙ₊₁ = q·uₙ.","uₙ = u₀ + nr ; uₙ = u₀·qⁿ."],["u₀ = 2, raison r = 3 : u₄ = ",["14","11","162"],0,"2 + 4 × 3."]],
[["Barycentre et lignes de niveau : MA² + MB² = k, MA/MB = k…"],["L'ensemble des points M tels que MA = MB est…",["la médiatrice de [AB]","un cercle"],0,"La médiatrice."]],
[["u·v = xx' + yy' ; u·v = 0 ⇔ orthogonaux.","u·v = ‖u‖‖v‖cos θ."],["u(2 ; 1), v(1 ; −2) : u·v = ",["0","4","5"],0,"2 − 2 = 0 : orthogonaux."]],
[["cos(a + b) = cos a cos b − sin a sin b.","sin 2a = 2 sin a cos a."],["sin 2a = ",["2 sin a cos a","sin² a","2 sin a"],0,"Formule de duplication."]]
],[["(5x²)' = ",["10x","5x","10","x²"],0,"10x."],["Suite géométrique u₀=1, q=2 : u₃",["8","6","4","3"],0,"2³."],["lim (x→+∞) 1/x :",["0","+∞","1","−∞"],0,"0."]]);

E('1ère|Français',[
[["Thèse, arguments, exemples ; convaincre / persuader.","Connecteurs logiques."],["Persuader, c'est surtout toucher…",["les sentiments","la raison seulement"],0,"Les émotions."]],
[["Introduction (présentation, problématique, axes), 2 axes, conclusion.","Procédé → citation → interprétation."],["Un axe de lecture est…",["une idée directrice","un résumé"],0,"Idée directrice."]],
[["Thèse / antithèse / synthèse, ou plan analytique.","Exemples tirés des œuvres lues."],["Le plan dialectique comporte…",["thèse, antithèse, synthèse","un seul argument"],0,"3 temps."]],
[["Résumé : au quart, fidèle, sans citer.","Discussion : prendre position avec arguments et exemples."],["La discussion porte sur…",["une idée du texte","l'orthographe"],0,"Une idée à discuter."]],
[["Roman africain : colonisation, tradition et modernité.","Œuvres : L'Aventure ambiguë, Les Bouts de bois de Dieu."],["Auteur de « L'Aventure ambiguë » :",["Cheikh Hamidou Kane","Sembène Ousmane"],0,"1961."]],
[["Théâtre classique : règle des trois unités.","Théâtre africain : histoire, critique sociale."],["La règle des trois unités : action, lieu et…",["temps","personnages"],0,"Temps."]],
[["Négritude : Senghor, Césaire, Damas.","Affirmation des valeurs noires."],["Le mot « Négritude » est lancé par…",["Aimé Césaire","Molière"],0,"Césaire, années 1930."]]
],[["Auteur de « Les Bouts de bois de Dieu » :",["Sembène Ousmane","Senghor","Mariama Bâ","Birago Diop"],0,"1960."],["Pères de la Négritude :",["Senghor, Césaire, Damas","Hugo, Zola","Kane, Bâ","Diop, Laye"],0,"Senghor, Césaire, Damas."]]);

E('1ère|SVT',[
[["Enzymes digestives : amylase, protéases, lipases.","Absorption dans l'intestin grêle (villosités)."],["L'amylase digère…",["l'amidon","les protéines"],0,"L'amidon."]],
[["Respiration : glucose + O₂ → CO₂ + H₂O + beaucoup d'énergie.","Fermentation : sans O₂, peu d'énergie (levure, muscle)."],["La fermentation se fait…",["sans dioxygène","avec beaucoup d'O₂"],0,"En anaérobie."]],
[["Milieu intérieur : sang, lymphe.","Plasma, hématies, leucocytes, plaquettes."],["Les plaquettes servent à…",["la coagulation","transporter O₂"],0,"La coagulation."]],
[["Pollinisation, double fécondation, graine, fruit."],["Le transport du pollen jusqu'au pistil s'appelle…",["la pollinisation","la germination"],0,"Pollinisation."]],
[["Roches sédimentaires : en couches (strates).","Fossiles : témoins du passé."],["Un fossile se trouve surtout dans les roches…",["sédimentaires","volcaniques"],0,"Sédimentaires."]],
[["Datation relative (superposition) et absolue (radioactivité).","Échelle des temps géologiques."],["Principe de superposition : une couche est plus jeune que celle…",["qu'elle recouvre","qui la recouvre"],0,"En dessous = plus ancien."]]
],[["Respiration : produit",["CO₂ + H₂O","O₂ seul","glucose","amidon"],0,"CO₂ + H₂O."],["Cellules de défense du sang :",["leucocytes","hématies","plaquettes","plasma"],0,"leucocytes."]]);

E('1ère|Sciences physiques',[
[["W = F·d·cos α (J).","P = W ÷ t (W)."],["F = 10 N, d = 5 m, α = 0° : W = ",["50 J","2 J","15 J"],0,"10 × 5 × 1."]],
[["Ec = ½ m v² ; Epp = m g h.","Énergie mécanique Em = Ec + Ep."],["m = 2 kg, v = 3 m/s : Ec = ",["9 J","6 J","18 J"],0,"½ × 2 × 9."]],
[["F = q·E ; E en V/m.","Lignes de champ : du + vers le −."],["Une charge positive se déplace dans le sens…",["du champ E","opposé au champ"],0,"F = qE."]],
[["Q = C·U ; C en farads (F).","Énergie stockée : ½ C U²."],["C = 2 μF, U = 10 V : Q = ",["20 μC","5 μC","0,2 μC"],0,"2 × 10."]],
[["Alcanes CₙH₂ₙ₊₂ (liaisons simples), alcènes (double), alcynes (triple)."],["Le propane C₃H₈ est un…",["alcane","alcène"],0,"CₙH₂ₙ₊₂."]],
[["Oxydation = perte d'électrons ; réduction = gain.","Couple oxydant/réducteur (Cu²⁺/Cu)."],["Une oxydation est…",["une perte d'électrons","un gain d'électrons"],0,"Perte."]]
],[["Epp de 1 kg à 10 m (g = 10) :",["100 J","10 J","1 J","1 000 J"],0,"m g h."],["Formule générale des alcènes :",["CₙH₂ₙ","CₙH₂ₙ₊₂","CₙH₂ₙ₋₂","CₙHₙ"],0,"CₙH₂ₙ."]]);

E('1ère|Histoire-Géo',[
[["1re révolution : vapeur, charbon (XIXe s.).","2e : électricité, pétrole."],["L'énergie de la 1re révolution industrielle :",["le charbon","le nucléaire"],0,"Le charbon."]],
[["Causes : économiques, politiques, idéologiques.","Partage de l'Afrique (Berlin 1884-1885)."],["La conférence de Berlin organise…",["le partage de l'Afrique","la fin de la guerre"],0,"1884-1885."]],
[["1914-1918 ; tirailleurs sénégalais.","Traité de Versailles (1919)."],["La Première Guerre mondiale se termine en…",["1918","1945","1914"],0,"11 novembre 1918."]],
[["Crise de 1929 ; fascisme (Mussolini), nazisme (Hitler), stalinisme."],["Le régime d'Hitler :",["le nazisme","le communisme"],0,"Le nazisme."]],
[["1939-1945 ; Shoah ; Thiaroye (1944).","Création de l'ONU (1945)."],["Le massacre de tirailleurs à Thiaroye a lieu en…",["1944","1914","1960"],0,"1er décembre 1944."]],
[["Environ 18 millions d'habitants, population jeune et urbaine.","Fort exode rural vers Dakar."],["Région la plus peuplée :",["Dakar","Kédougou","Matam"],0,"Dakar."]],
[["Agriculture, pêche, phosphates, tourisme, services.","Pétrole et gaz depuis 2024 ; Plan Sénégal 2050."],["Le gisement pétrolier en production depuis 2024 :",["Sangomar","Taïba"],0,"Sangomar."]],
[["CEDEAO (1975), UEMOA (1994), Union africaine.","Libre circulation, monnaie commune."],["La CEDEAO est créée en…",["1975","1994","1963"],0,"Traité de Lagos, 1975."]]
],[["Fin de la Première Guerre mondiale :",["1918","1919","1914","1939"],0,"1918."],["Thiaroye :",["1944","1945","1960","1914"],0,"1944."],["CEDEAO :",["1975","1994","2002","1963"],0,"1975."]]);

E('1ère|Anglais',[
[["0 : If you heat ice, it melts. 1 : If + present, will. 2 : If + past, would. 3 : If + had + pp, would have + pp."],["If I had studied, I … passed.",["would have","will have"],0,"3rd conditional."]],
[["Tense shift : present → past ; will → would.","say / tell + object."],["He told me he … tired.",["was","is"],0,"Backshift."]],
[["enjoy, avoid, finish + -ing ; want, decide, hope + to."],["I enjoy … (read).",["reading","to read"],0,"enjoy + -ing."]],
[["However, moreover, therefore, although, in conclusion."],["« Therefore » exprime…",["la conséquence","l'opposition"],0,"Donc."]],
[["Skimming (idée générale), scanning (info précise).","Justify with a quotation."],["Chercher une date précise dans un texte, c'est…",["scanning","skimming"],0,"Scanning."]],
[["Youth unemployment, migration, education, digital jobs."],["« unemployment » = ",["chômage","emploi"],0,"Chômage."]]
],[["I want … (go).",["to go","going","go","went"],0,"to go."],["« Although » =",["bien que","donc","de plus","ensuite"],0,"bien que."]]);

/* ======================= Tle ======================= */
E('Tle|Mathématiques',[
[["Limites usuelles, formes indéterminées.","Théorème des valeurs intermédiaires."],["lim (x→0) sin x / x = ",["1","0","+∞"],0,"Limite usuelle."]],
[["(u∘v)' = v'·u'∘v ; (u/v)' = (u'v − uv')/v².","Asymptotes, branches infinies."],["La dérivée de √x :",["1/(2√x)","2√x","1/√x"],0,"Dérivée usuelle."]],
[["ln(ab) = ln a + ln b ; ln 1 = 0 ; (ln x)' = 1/x.","ln définie sur ]0 ; +∞[."],["ln(e) = ",["1","0","e"],0,"ln e = 1."]],
[["(eˣ)' = eˣ ; e⁰ = 1 ; eˣ > 0.","eᵃ⁺ᵇ = eᵃ·eᵇ ; ln(eˣ) = x."],["La dérivée de e²ˣ :",["2e²ˣ","e²ˣ","2xe²ˣ"],0,"(eᵘ)' = u'eᵘ."]],
[["F primitive de f : F' = f.","∫ₐᵇ f(x) dx = F(b) − F(a)."],["∫₀¹ 2x dx = ",["1","2","0"],0,"[x²]₀¹ = 1."]],
[["y' = ay ⇒ y = C e^{ax}.","y'' + ω²y = 0 ⇒ y = A cos ωx + B sin ωx."],["Solutions de y' = 3y :",["y = Ce³ˣ","y = 3x + C","y = C x³"],0,"Exponentielle."]],
[["Suite monotone et bornée ⇒ convergente.","Récurrence pour démontrer."],["Une suite croissante et majorée est…",["convergente","toujours divergente"],0,"Théorème de convergence monotone."]],
[["z = a + ib ; i² = −1 ; module |z| = √(a² + b²).","Forme exponentielle r e^{iθ}."],["|3 + 4i| = ",["5","7","25"],0,"√(9 + 16)."]],
[["Combinaisons C(n, p) ; p(A ∪ B) = p(A) + p(B) − p(A ∩ B).","Loi binomiale : n épreuves indépendantes."],["C(5, 2) = ",["10","20","5"],0,"5 × 4 ÷ 2."]],
[["Nuage de points, point moyen G.","Droite de régression ; coefficient de corrélation r (proche de ±1 : bon ajustement)."],["Si r = 0,98, l'ajustement affine est…",["bon","mauvais"],0,"Proche de 1."]],
[["Lire tout le sujet, gérer son temps.","Rédiger : justifier, conclure chaque question."],["Au bac, une réponse sans justification…",["perd des points","rapporte tout"],0,"Justifier est indispensable."]]
],[["(ln x)' = ",["1/x","x","ln x","eˣ"],0,"1/x."],["e^{ln 5} = ",["5","ln 5","e⁵","1"],0,"5."],["i² = ",["−1","1","i","0"],0,"−1."],["C(4,2) = ",["6","8","4","12"],0,"6."]]);

E('Tle|SVT',[
[["Potentiel de repos (−70 mV), potentiel d'action (tout ou rien).","Message codé en fréquence."],["Le potentiel d'action obéit à la loi…",["du tout ou rien","de la proportionnalité"],0,"Tout ou rien."]],
[["Synapse : neurotransmetteur (acétylcholine).","Sommation spatiale et temporelle."],["La transmission à la synapse est…",["chimique","uniquement mécanique"],0,"Par neurotransmetteur."]],
[["Sarcomère : actine et myosine.","Contraction : ATP + Ca²⁺."],["La contraction musculaire nécessite…",["de l'ATP","du sel uniquement"],0,"ATP."]],
[["Glycémie normale ≈ 1 g/L.","Insuline (hypoglycémiante), glucagon (hyperglycémiant)."],["L'insuline est sécrétée par…",["le pancréas","le foie"],0,"Cellules β du pancréas."]],
[["Hypothalamus → hypophyse (FSH, LH) → gonades.","Rétrocontrôle par les hormones sexuelles."],["FSH et LH sont sécrétées par…",["l'hypophyse","l'ovaire"],0,"Hypophyse antérieure."]],
[["Immunité innée et adaptative.","Lymphocytes B (anticorps) et T (cytotoxiques)."],["Les anticorps sont produits par…",["les plasmocytes (LB)","les hématies"],0,"Lymphocytes B différenciés."]],
[["Méiose : 2n → n (brassage inter- et intrachromosomique).","Fécondation : n + n → 2n."],["La méiose produit des cellules…",["haploïdes","diploïdes"],0,"n chromosomes."]],
[["Monohybridisme, dihybridisme ; lois de Mendel.","Croisement test (avec le récessif)."],["Croisement de deux hétérozygotes (monohybridisme, dominance) : proportions",["3/4 – 1/4","1/2 – 1/2","100 %"],0,"Loi de Mendel."]]
],[["Hormone hypoglycémiante :",["insuline","glucagon","adrénaline","FSH"],0,"insuline."],["Méiose : de 2n à",["n","2n","4n","3n"],0,"n."],["Neurotransmetteur classique :",["acétylcholine","insuline","hémoglobine","ADN"],0,"acétylcholine."]]);

E('Tle|Sciences physiques',[
[["v = dx/dt ; a = dv/dt.","MRUV : v = at + v₀ ; x = ½at² + v₀t + x₀."],["a = 2 m/s², v₀ = 0 : v après 5 s = ",["10 m/s","2,5 m/s","25 m/s"],0,"2 × 5."]],
[["1re loi : inertie ; 2e : ΣF = m·a ; 3e : actions réciproques."],["ΣF = 20 N, m = 4 kg : a = ",["5 m/s²","80 m/s²","0,2 m/s²"],0,"20 ÷ 4."]],
[["Champ de pesanteur : trajectoire parabolique.","Champ électrique : déviation des particules chargées."],["Un projectile lancé obliquement décrit…",["une parabole","un cercle"],0,"Une parabole."]],
[["F = G·m·M/d².","Satellite géostationnaire : période 24 h."],["Un satellite géostationnaire a une période de…",["24 h","1 h","365 j"],0,"Comme la rotation de la Terre."]],
[["Pendule élastique : T = 2π√(m/k).","Oscillations libres, amorties."],["Si m augmente, la période T…",["augmente","diminue"],0,"T ∝ √m."]],
[["Constante de temps τ = RC.","Circuit LC : T = 2π√(LC)."],["R = 1 kΩ, C = 1 μF : τ = ",["1 ms","1 s","1 μs"],0,"10³ × 10⁻⁶."]],
[["Interférences : franges, i = λD/a.","La lumière : onde et particule (photon, E = hν)."],["L'interfrange i = ",["λD/a","aD/λ","λa/D"],0,"Formule de Young."]],
[["Radioactivité α, β⁻, β⁺, γ.","Demi-vie : la moitié des noyaux se désintègre."],["Après 2 demi-vies, il reste…",["1/4 des noyaux","1/2","0"],0,"½ × ½."]],
[["Alcools (–OH), acides carboxyliques (–COOH), esters.","Estérification : acide + alcool ⇌ ester + eau."],["Acide + alcool donne…",["ester + eau","sel"],0,"Estérification."]],
[["Vitesse de réaction ; facteurs : température, concentration, catalyseur."],["Un catalyseur…",["accélère la réaction","est consommé"],0,"Il n'est pas consommé."]],
[["pH = −log[H₃O⁺] ; pKa.","Dosage : équivalence, indicateur coloré."],["À l'équivalence d'un dosage acide fort/base forte, pH = ",["7","1","14"],0,"Solution neutre à 25 °C."]]
],[["2e loi de Newton :",["ΣF = m·a","F = qE","E = mc²","U = RI"],0,"ΣF = ma."],["τ = ",["RC","R/C","LC","1/RC"],0,"RC."],["Rayonnement α = noyau de…",["hélium","hydrogène","carbone","uranium"],0,"hélium."]]);

E('Tle|Informatique',[
[["Variables, types, conditions, boucles."],["« Pour i de 1 à 10 » est une boucle…",["bornée","infinie"],0,"Nombre de tours connu."]],
[["Tableaux (indices à partir de 0), fonctions.","Tris : sélection, insertion, bulles."],["Dans beaucoup de langages, le premier indice d'un tableau est…",["0","1"],0,"0."]],
[["def f(x): return …","Listes, boucles for/while, chaînes."],["Mot-clé pour définir une fonction en Python :",["def","func"],0,"def."]],
[["Table, enregistrement, clé primaire.","SELECT … FROM … WHERE …"],["Pour lire des données en SQL :",["SELECT","DELETE"],0,"SELECT."]],
[["Adresse IP, routeur, protocole TCP/IP.","DNS : nom → adresse IP."],["Le DNS traduit…",["un nom de domaine en adresse IP","un texte en image"],0,"Annuaire d'Internet."]],
[["HTML : structure (balises). CSS : style.","<h1>, <p>, <a href>, <img>."],["La balise des liens :",["<a>","<p>"],0,"<a href=…>."]]
],[["SQL : filtrer :",["WHERE","FROM","SELECT","ORDER"],0,"WHERE."],["HTML sert à…",["structurer la page","styliser seulement","calculer","compiler"],0,"La structure."]]);

E('Tle|Français',[
[["Trois sujets au choix : résumé-discussion, commentaire, dissertation.","4 heures : bien gérer le temps."],["Combien de sujets au choix à l'épreuve de français ?",["3","1","5"],0,"Trois."]],
[["Au quart, fidèle, reformulé, nombre de mots indiqué."],["Le résumé respecte…",["l'ordre des idées du texte","l'ordre inverse"],0,"L'ordre du texte."]],
[["Introduction, développement argumenté, conclusion.","Prendre position avec nuance."],["Dans la discussion, chaque argument est illustré par…",["un exemple","une question"],0,"Un exemple."]],
[["Situer, problématiser, analyser en axes, conclure."],["Le commentaire analyse…",["le fond et la forme","seulement l'auteur"],0,"Fond + forme."]],
[["Sujet littéraire : citation à discuter.","Exemples précis tirés des œuvres."],["Une bonne dissertation s'appuie sur…",["des exemples d'œuvres","des opinions sans preuve"],0,"Des exemples littéraires."]],
[["Personnages, narration, thèmes, contexte."],["Le roman réaliste cherche à…",["représenter la réalité","inventer des dragons"],0,"Le réel."]],
[["Versification, images, lyrisme, engagement."],["La poésie lyrique exprime…",["les sentiments du poète","des faits scientifiques"],0,"Les sentiments."]],
[["Tragédie, comédie, drame ; didascalies, monologue."],["Un personnage seul qui parle sur scène :",["monologue","dialogue"],0,"Monologue."]],
[["Négritude : Senghor, Césaire, Damas, Birago Diop.","Littérature africaine postcoloniale."],["« Hosties noires » est un recueil de…",["Senghor","Césaire"],0,"Senghor (1948)."]],
[["Humanisme, classicisme, Lumières, romantisme, réalisme, surréalisme."],["Le mouvement des philosophes du XVIIIe siècle :",["les Lumières","le romantisme"],0,"Voltaire, Rousseau, Montesquieu."]]
],[["Mouvement de Victor Hugo :",["romantisme","classicisme","surréalisme","Lumières"],0,"romantisme."],["Recueil « Cahier d'un retour au pays natal » :",["Césaire","Senghor","Damas","Laye"],0,"Césaire."]]);

E('Tle|Philosophie',[
[["Philosopher : s'étonner, réfléchir, chercher la vérité.","« Je sais que je ne sais rien » (Socrate)."],["« Philosophie » signifie…",["amour de la sagesse","science du corps"],0,"Philo + sophia."]],
[["Introduction (problème), développement en parties, conclusion.","Définir les notions, argumenter, exemples."],["La première étape de la dissertation :",["analyser les termes du sujet","conclure"],0,"Analyse du sujet."]],
[["Thèse de l'auteur, structure du texte, discussion.","Expliquer, puis évaluer."],["Dans le commentaire, on dégage d'abord…",["la thèse du texte","sa propre biographie"],0,"La thèse."]],
[["Descartes : « Je pense, donc je suis ».","Freud : l'inconscient."],["« Je pense, donc je suis » est de…",["Descartes","Freud"],0,"Descartes."]],
[["Liberté : absence de contrainte ? pouvoir de choisir ?","Sartre : « l'homme est condamné à être libre »."],["« L'homme est condamné à être libre » :",["Sartre","Kant"],0,"Jean-Paul Sartre."]],
[["Travail : contrainte ou réalisation de soi (Marx, Hegel).","Technique : maîtrise de la nature, risques."],["Le travail aliéné est une idée de…",["Marx","Platon"],0,"Karl Marx."]],
[["État : monopole de la violence légitime (Weber).","Justice : égalité, équité."],["Le contrat social est associé à…",["Rousseau","Descartes"],0,"Rousseau, 1762."]],
[["Morale : bien et mal ; devoir (Kant, impératif catégorique)."],["L'impératif catégorique est de…",["Kant","Nietzsche"],0,"Kant."]],
[["Raison, expérience, vérité scientifique (Popper : réfutabilité)."],["Pour Popper, une théorie scientifique doit être…",["réfutable","indiscutable"],0,"Falsifiable."]],
[["Culture vs nature ; langage, propre de l'homme ; sens de l'histoire."],["Le langage articulé est souvent vu comme…",["le propre de l'homme","commun à toutes les plantes"],0,"Spécificité humaine."]],
[["Foi et raison ; fonction sociale de la religion (Durkheim)."],["Le sociologue qui étudie la fonction sociale de la religion :",["Durkheim","Descartes"],0,"Émile Durkheim."]]
],[["« Connais-toi toi-même » est associé à…",["Socrate","Sartre","Marx","Freud"],0,"Socrate."],["Auteur du « Contrat social » :",["Rousseau","Kant","Hegel","Platon"],0,"Rousseau."],["Inconscient :",["Freud","Descartes","Popper","Weber"],0,"Freud."]]);

E('Tle|Histoire-Géo',[
[["Guerre froide (1947-1991), détente, monde multipolaire.","ONU, Conseil de sécurité."],["La guerre froide se termine avec…",["la chute de l'URSS (1991)","la création de l'ONU"],0,"1991."]],
[["Bandung (1955) : naissance du tiers-monde.","Non-alignement."],["La conférence de Bandung a lieu en…",["1955","1945","1963"],0,"1955, Indonésie."]],
[["OUA (1963) → Union africaine (2002).","Objectifs : unité, paix, développement."],["Siège de l'Union africaine :",["Addis-Abeba","Dakar","Le Caire"],0,"Addis-Abeba."]],
[["1949 : Mao proclame la République populaire.","Réformes de Deng Xiaoping (1978) ; 2e puissance mondiale."],["Les réformes économiques chinoises commencent en…",["1978","1949","2000"],0,"Deng Xiaoping, 1978."]],
[["Hyperpuissance : économie, armée, soft power.","Dollar, multinationales, universités."],["Le « soft power » américain passe par…",["la culture (cinéma, Internet)","uniquement l'armée"],0,"Influence culturelle."]],
[["CEE (1957, Rome) → UE (1992, Maastricht).","Euro (2002)."],["Le traité qui crée l'Union européenne :",["Maastricht (1992)","Versailles (1919)"],0,"Maastricht."]],
[["Japon : puissance technologique.","Émergents : BRICS (Brésil, Russie, Inde, Chine, Afrique du Sud…)."],["Le « S » de BRICS désigne…",["l'Afrique du Sud","le Sénégal"],0,"South Africa."]],
[["Flux de marchandises, capitaux, personnes, informations.","OMC, multinationales, littoralisation."],["L'organisation qui régule le commerce mondial :",["l'OMC","l'OMS"],0,"OMC."]],
[["Inégalités Nord-Sud, dette, aide au développement.","Coopération Sud-Sud."],["L'IDH combine santé, éducation et…",["revenu","température"],0,"Revenu."]],
[["Dissertation : problématique, plan, exemples datés.","Commentaire : présenter, analyser, critiquer le document."],["Dans une copie d'histoire, chaque argument doit être…",["daté et précis","vague"],0,"Précis."]]
],[["Fin de l'URSS :",["1991","1989","1945","2001"],0,"1991."],["Bandung :",["1955","1945","1963","1975"],0,"1955."],["Euro en circulation :",["2002","1992","1957","1999"],0,"2002."]]);

E('Tle|Anglais',[
[["Simple / continuous / perfect ; since, for, ago, already, yet."],["I haven't finished … .",["yet","already"],0,"Négatif → yet."]],
[["I wish I were… ; If only I had… ; I regret + -ing."],["I wish I … taller.",["were","am"],0,"Subjunctive were."]],
[["stop + -ing / stop + to (sens différents).","remember to do / remember doing."],["He stopped … (smoke) : il a arrêté de fumer.",["smoking","to smoke"],0,"stop + -ing."]],
[["Introduction, body paragraphs, conclusion.","Firstly, moreover, however, to sum up."],["« To sum up » introduit…",["la conclusion","un exemple"],0,"Conclusion."]],
[["Read questions first ; skim then scan ; quote to justify."],["« True or false? Justify » : on justifie avec…",["une citation du texte","son avis"],0,"Citation."]],
[["globalization, Internet, social networks, digital divide."],["« digital divide » = ",["fracture numérique","division"],0,"Inégalité d'accès au numérique."]],
[["climate change, pollution, desertification, malaria, HIV."],["« desertification » touche particulièrement…",["le Sahel","l'Antarctique"],0,"Le Sahel."]],
[["girls' education, gender equality, brain drain, illegal migration."],["« brain drain » = ",["fuite des cerveaux","lavage de cerveau"],0,"Départ des diplômés."]]
],[["I wish I … (have) more time.",["had","have","will have","having"],0,"had."],["« However » =",["cependant","donc","de plus","enfin"],0,"cependant."]]);
})();
