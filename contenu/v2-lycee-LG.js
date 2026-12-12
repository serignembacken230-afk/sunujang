/* Sunu Jàng — Séries L (maths) et G (STEG) au format v2 : « L'essentiel » + « À toi ! ». */
(function(){const F=window.SJF;if(!F)return;const {ess,q}=F;
const out={enrich:{},bankAdd:{}};(window.SJ_CONTENT=window.SJ_CONTENT||[]).push(out);
const E=(keys,arr,bank)=>[].concat(keys).forEach(key=>{arr.forEach((a,i)=>{out.enrich[key+'|'+i]={pre:ess(a[0]),post:a.slice(1).map(z=>q(...z)).join('')}});
 if(bank)out.bankAdd[key]=(out.bankAdd[key]||[]).concat(bank)});

/* ---------- Série L : Mathématiques ---------- */
E('2nde-L|Mathématiques',[
[["Priorités : parenthèses, puissances, × ÷, + −.","aᵐ × aⁿ = aᵐ⁺ⁿ ; 10⁻³ = 0,001."],["2 + 3 × 4² = ?",["50","200","98"],0,"4² = 16 ; 3 × 16 = 48 ; + 2."]],
[["t % de A = A × t ÷ 100.","Augmenter de 10 % = × 1,10 ; baisser de 20 % = × 0,80."],["Un pagne à 10 000 F augmente de 15 %. Nouveau prix ?",["11 500 F","10 015 F","15 000 F"],0,"10 000 × 1,15."]],
[["On isole x : même opération des deux côtés.","Inéquation : on inverse le sens si on divise par un négatif."],["−2x < 6 donne…",["x > −3","x < −3"],0,"On divise par −2 : le sens change."]],
[["Substitution ou combinaison."],["x + y = 7 et x − y = 1 : (x ; y) = ",["(4 ; 3)","(3 ; 4)","(5 ; 2)"],0,"2x = 8."]],
[["f(x) = ax + b : droite ; a = pente, b = ordonnée à l'origine."],["f(x) = 3x − 2 : f(0) = ",["−2","3","1"],0,"b = −2."]],
[["Effectifs, fréquences, moyenne, médiane, mode."],["Le mode d'une série est…",["la valeur la plus fréquente","la moyenne"],0,"Le mode."]]
],[["20 % de 3 500 :",["700","350","70","1 750"],0,"3 500 ÷ 5."],["2x + 1 = 9 → x =",["4","5","3","8"],0,"4."]]);

E('1ère-L|Mathématiques',[
[["ax² + bx + c ; Δ = b² − 4ac.","Δ < 0 : pas de racine réelle."],["Δ de x² + 2x + 1 :",["0","4","8"],0,"4 − 4 = 0 : racine double."]],
[["Dérivée : (xⁿ)' = nxⁿ⁻¹.","Signe de f' → variations de f."],["(x² + 3x)' = ",["2x + 3","x + 3","2x"],0,"Somme des dérivées."]],
[["uₙ₊₁ = uₙ + r ; uₙ = u₀ + nr.","Somme = nombre de termes × (premier + dernier) ÷ 2."],["u₀ = 5, r = 2 : u₁₀ = ",["25","20","15"],0,"5 + 20."]],
[["uₙ₊₁ = q·uₙ ; uₙ = u₀·qⁿ.","Intérêts composés : C × (1 + t)ⁿ."],["u₀ = 3, q = 2 : u₂ = ",["12","6","9"],0,"3 × 2²."]],
[["Moyenne ; écart-type = dispersion autour de la moyenne."],["Deux classes de même moyenne : celle à l'écart-type le plus faible est…",["plus homogène","plus dispersée"],0,"Notes plus proches."]],
[["Principe multiplicatif ; permutations n! ; combinaisons."],["De combien de façons ranger 3 livres ?",["6","3","9"],0,"3! = 6."]]
],[["4! = ",["24","16","12","4"],0,"24."],["u₀ = 100, q = 1,1 : u₁",["110","101","1,1","111"],0,"110."]]);

E('Tle-L|Mathématiques',[
[["Intérêts simples : C × t × n ; composés : C(1 + t)ⁿ."],["100 000 F placés à 10 % composés, 2 ans :",["121 000 F","120 000 F","110 000 F"],0,"100 000 × 1,1²."]],
[["Limites en l'infini : terme dominant.","f' et tableau de variations."],["lim (x→+∞) de 2x³ − x :",["+∞","0","2"],0,"2x³ domine."]],
[["ln(ab) = ln a + ln b ; ln 1 = 0 ; ln e = 1."],["ln(2) + ln(5) = ",["ln 10","ln 7","10"],0,"ln(2 × 5)."]],
[["eˣ > 0 ; (eˣ)' = eˣ ; ln(eˣ) = x."],["e⁰ = ",["1","0","e"],0,"e⁰ = 1."]],
[["Nuage de points, point moyen G, droite d'ajustement."],["Le point moyen G a pour coordonnées…",["(x̄ ; ȳ)","(0 ; 0)"],0,"Les moyennes."]],
[["p(A) = cas favorables ÷ cas possibles ; 0 ≤ p ≤ 1."],["Probabilité d'obtenir 6 avec un dé :",["1/6","1/2","6"],0,"1 cas sur 6."]],
[["Lire le sujet, justifier, présenter proprement.","Vérifier les calculs à la calculatrice."],["Au bac L, on gagne des points en…",["justifiant chaque étape","donnant le résultat seul"],0,"La démarche compte."]]
],[["ln(1) = ",["0","1","e","−1"],0,"0."],["Probabilité pile (pièce) :",["1/2","1","0","1/4"],0,"1/2."]]);

/* ---------- Série G : Comptabilité ---------- */
E('2nde-G|Comptabilité',[
[["Flux réels (biens, services) et flux financiers (argent).","Toute opération crée deux flux de sens contraire."],["Quand l'entreprise achète des marchandises au comptant, le flux financier…",["sort de l'entreprise","entre dans l'entreprise"],0,"Elle paie."]],
[["Bilan : actif (emplois) = passif (ressources).","Capitaux propres = actif − dettes."],["Actif 10 M, dettes 4 M : capitaux propres = ",["6 M","14 M","4 M"],0,"10 − 4."]],
[["Partie double : tout débit a un crédit d'égal montant.","Compte d'actif : augmente au débit."],["La banque (512) augmente au…",["débit","crédit"],0,"Compte d'actif."]],
[["SYSCOHADA : 9 classes.","Classe 6 : charges ; classe 7 : produits."],["Les comptes de charges sont en classe…",["6","7","4"],0,"Classe 6."]],
[["Journal (chronologique) → grand livre (par compte) → balance.","Balance : total débits = total crédits."],["Le document qui enregistre les opérations par ordre de date :",["le journal","la balance"],0,"Le journal."]],
[["Résultat = produits − charges.","Bénéfice si produits > charges."],["Produits 8 M, charges 6,5 M : résultat ?",["bénéfice de 1,5 M","perte de 1,5 M"],0,"8 − 6,5."]]
],[["Classe 7 :",["produits","charges","tiers","trésorerie"],0,"produits."],["Le capital est au…",["passif","actif"],0,"Ressource : passif."]]);

E('1ère-G|Comptabilité',[
[["Achats : 601 débité ; ventes : 701 crédité.","Fournisseur 401, client 411."],["Une vente à crédit débite le compte…",["411 Clients","401 Fournisseurs"],0,"Le client doit payer."]],
[["TVA facturée (4431) – TVA récupérable (445) = TVA due (4441).","Taux normal au Sénégal : 18 %."],["HT 100 000 F, TVA 18 % : TTC = ",["118 000 F","100 018 F","82 000 F"],0,"100 000 × 1,18."]],
[["Commerciales : rabais, remise, ristourne (hors comptabilisation sur facture).","Financière : escompte (compte 673/773)."],["L'escompte de règlement est une réduction…",["financière","commerciale"],0,"Pour paiement rapide."]],
[["Chèque, virement, effet de commerce (lettre de change, billet à ordre).","Effets à recevoir 412, à payer 402."],["Une lettre de change acceptée par le client devient pour l'entreprise un…",["effet à recevoir","effet à payer"],0,"Compte 412."]],
[["Escompte bancaire : la banque avance le montant moins des agios.","Net = valeur nominale − agios."],["Valeur nominale 500 000 F, agios 12 000 F : net = ",["488 000 F","512 000 F"],0,"500 000 − 12 000."]],
[["Salaire brut − retenues (IPRES, CSS, impôt) = net à payer.","Charges patronales en plus."],["Le net à payer =",["brut − retenues salariales","brut + charges patronales"],0,"Ce que touche le salarié."]],
[["Immobilisation : bien durable (classe 2).","Coût d'acquisition = prix + frais accessoires."],["Un camion acheté pour l'entreprise va en classe…",["2","6"],0,"Immobilisation."]]
],[["Taux normal de TVA au Sénégal :",["18 %","20 %","10 %","15 %"],0,"18 %."],["Compte Clients :",["411","401","512","601"],0,"411."]]);

E('Tle-G|Comptabilité',[
[["Amortissement linéaire = base ÷ durée.","Constate la perte de valeur des immobilisations."],["Machine de 5 M sur 5 ans : annuité = ",["1 M","5 M","0,5 M"],0,"5 ÷ 5."]],
[["Créance douteuse : risque de non-paiement → dépréciation.","Dotation (659) au débit."],["Une créance douteuse se déprécie sur la base…",["hors taxes","TTC"],0,"Montant HT."]],
[["Inventaire permanent ou intermittent.","Variation de stock = SI − SF."],["Stock initial 200, stock final 150 : variation = ",["50","−50","350"],0,"SI − SF."]],
[["Charges / produits constatés d'avance ; à payer / à recevoir.","Principe d'indépendance des exercices."],["Un loyer payé d'avance pour l'an prochain est…",["une charge constatée d'avance","un produit"],0,"Compte 476."]],
[["Bilan, compte de résultat, TAFIRE / tableau des flux.","SIG : marge commerciale, valeur ajoutée, EBE."],["Marge commerciale = ",["ventes de marchandises − coût d'achat des marchandises vendues","produits − charges"],0,"Premier SIG."]],
[["Coût complet = coût d'achat + production + distribution.","Résultat analytique = prix de vente − coût de revient."],["Prix de vente 15 000, coût de revient 12 000 : résultat analytique",["3 000","27 000"],0,"15 000 − 12 000."]]
],[["Compte des dotations aux amortissements :",["681","281","659","601"],0,"681."],["EBE est un…",["solde intermédiaire de gestion","impôt","compte de bilan","stock"],0,"SIG."]]);

/* ---------- Série G : Économie ---------- */
E('2nde-G|Économie',[
[["Besoins : primaires (manger) et secondaires.","Biens libres / économiques ; biens et services."],["L'air que l'on respire est un bien…",["libre","économique"],0,"Gratuit et abondant."]],
[["Agents : ménages, entreprises, État, banques, reste du monde.","Circuit économique : flux réels et monétaires."],["Les ménages fournissent aux entreprises…",["du travail","des impôts"],0,"Contre un salaire."]],
[["Facteurs de production : travail, capital.","Valeur ajoutée = production − consommations intermédiaires."],["Production 1 000, consommations intermédiaires 600 : VA = ",["400","1 600"],0,"1 000 − 600."]],
[["Revenu = consommation + épargne.","Propension à consommer."],["Revenu 200 000, consommation 170 000 : épargne = ",["30 000","370 000"],0,"200 − 170."]],
[["Fonctions : intermédiaire des échanges, unité de compte, réserve de valeur.","Franc CFA, BCEAO."],["La banque centrale de l'UEMOA :",["BCEAO","BEAC"],0,"BCEAO, à Dakar."]],
[["Loi de l'offre et de la demande.","Prix d'équilibre : offre = demande."],["Si la demande augmente et l'offre reste stable, le prix…",["augmente","baisse"],0,"Rareté."]]
],[["Monnaie de l'UEMOA :",["franc CFA","naira","cédi","dalasi"],0,"franc CFA."],["VA = ",["production − consommations intermédiaires","salaires + impôts","ventes + achats","profit"],0,"Définition."]]);

E('1ère-G|Économie',[
[["Primaire (agriculture, pêche), secondaire (industrie), tertiaire (services)."],["Une banque relève du secteur…",["tertiaire","primaire"],0,"Services."]],
[["Revenus primaires (salaires, profits) et de transfert (allocations).","Redistribution par l'État."],["Une pension de retraite est un revenu de…",["transfert","production"],0,"Redistribution."]],
[["Financement interne (autofinancement) et externe (crédit, actions).","Marché financier : BRVM (Abidjan)."],["La Bourse régionale de l'UEMOA :",["BRVM","Wall Street"],0,"BRVM."]],
[["Budget : recettes (impôts) et dépenses.","Déficit si dépenses > recettes."],["Recettes 5 000 Md, dépenses 5 600 Md : solde",["déficit de 600 Md","excédent de 600 Md"],0,"Dépenses supérieures."]],
[["Exportations, importations, balance commerciale.","Taux de couverture = X ÷ M × 100."],["X = 80, M = 100 : taux de couverture",["80 %","125 %"],0,"80/100."]],
[["UEMOA (1994) : monnaie commune ; CEDEAO (1975) : 15 pays.","Tarif extérieur commun, libre circulation."],["L'UEMOA a été créée en…",["1994","1975"],0,"1994."]]
],[["Secteur de l'industrie :",["secondaire","primaire","tertiaire","quaternaire"],0,"secondaire."],["Balance commerciale = ",["X − M","M − X","X + M","X × M"],0,"Exportations − importations."]]);

E('Tle-G|Économie',[
[["Croissance : hausse durable du PIB.","Développement : amélioration du bien-être (IDH)."],["La croissance se mesure par…",["le PIB","l'IDH seul"],0,"Variation du PIB."]],
[["Chômeur : sans emploi, disponible, cherche un travail.","Secteur informel important au Sénégal."],["Un vendeur ambulant non déclaré travaille dans le secteur…",["informel","public"],0,"Informel."]],
[["Inflation : hausse générale et durable des prix.","Mesurée par l'indice des prix à la consommation."],["L'inflation réduit…",["le pouvoir d'achat","les prix"],0,"La monnaie vaut moins."]],
[["Politique budgétaire (État) et monétaire (BCEAO, taux directeur)."],["La BCEAO agit surtout par…",["les taux d'intérêt","les impôts"],0,"Politique monétaire."]],
[["Échanges mondiaux, firmes multinationales, OMC."],["Une conséquence de la mondialisation :",["l'interdépendance des économies","l'isolement des pays"],0,"Interdépendance."]],
[["Développement durable : économique, social, environnemental.","Rapport Brundtland (1987)."],["Les 3 piliers du développement durable : économique, social et…",["environnemental","militaire"],0,"Environnement."]]
],[["Hausse générale des prix :",["inflation","déflation","croissance","chômage"],0,"inflation."],["Rapport Brundtland :",["1987","1992","2015","1975"],0,"1987."]]);

/* ---------- Série G : Management ---------- */
E('2nde-G|Management',[
[["Entreprise : produit des biens/services pour un marché.","Classement : taille, secteur, statut juridique."],["Une PME est classée selon…",["sa taille","sa couleur"],0,"Effectif, chiffre d'affaires."]],
[["Micro-environnement (clients, fournisseurs, concurrents).","Macro : politique, économique, social, technologique."],["Les concurrents font partie du…",["micro-environnement","macro-environnement"],0,"Environnement proche."]],
[["Fonctions : production, commerciale, financière, RH, administrative (Fayol)."],["Recruter du personnel relève de la fonction…",["ressources humaines","production"],0,"RH."]],
[["Structure : organigramme ; hiérarchique, fonctionnelle, divisionnelle."],["L'organigramme représente…",["la structure de l'entreprise","les comptes"],0,"Qui dirige qui."]],
[["Décisions stratégiques, tactiques, opérationnelles.","Étapes : problème → solutions → choix → contrôle."],["Une décision à long terme engageant l'avenir est…",["stratégique","opérationnelle"],0,"Stratégique."]],
[["Entrepreneur : idée, risque, création de valeur.","Soutien : DER/FJ, APIX."],["Créer son entreprise, c'est…",["l'entrepreneuriat","le salariat"],0,"Entrepreneuriat."]]
],[["Fonction qui gère l'argent :",["financière","commerciale","production","RH"],0,"financière."],["Décision du quotidien :",["opérationnelle","stratégique","tactique","politique"],0,"opérationnelle."]]);

E('1ère-G|Management',[
[["Recrutement, formation, rémunération, motivation (Maslow)."],["Au sommet de la pyramide de Maslow :",["l'accomplissement de soi","les besoins physiologiques"],0,"Accomplissement."]],
[["4P : Produit, Prix, Place (distribution), Promotion."],["La publicité appartient au P de…",["Promotion","Prix"],0,"Communication."]],
[["Gestion de stock, approvisionnement, flux tendu."],["Le « stock de sécurité » sert à…",["éviter la rupture","augmenter les prix"],0,"Éviter les ruptures."]],
[["Techniques de vente, fidélisation, service après-vente."],["Fidéliser un client, c'est…",["le faire revenir","le perdre"],0,"Relation durable."]],
[["Communication interne et externe ; médias, réseaux sociaux."],["Une publication sur TikTok de l'entreprise relève de la communication…",["externe","interne"],0,"Vers le public."]],
[["Qualité : satisfaire le client ; normes ISO ; amélioration continue."],["ISO 9001 concerne…",["la qualité","la comptabilité"],0,"Management de la qualité."]]
],[["Les 4P : produit, prix, place et…",["promotion","personnel","profit","plan"],0,"promotion."],["Maslow :",["besoins","bilan","TVA","stock"],0,"Pyramide des besoins."]]);

E('Tle-G|Management',[
[["Diagnostic SWOT : forces, faiblesses (interne), opportunités, menaces (externe)."],["Dans SWOT, le « T » signifie…",["menaces","forces"],0,"Threats."]],
[["Autofinancement, emprunt, augmentation de capital, crédit-bail."],["Le crédit-bail permet…",["d'utiliser un bien en le louant avec option d'achat","d'émettre des actions"],0,"Leasing."]],
[["Croissance interne (investissements) / externe (fusion, rachat)."],["Racheter une autre entreprise est une croissance…",["externe","interne"],0,"Externe."]],
[["RSE : responsabilité sociale et environnementale."],["Une action RSE :",["réduire ses déchets","frauder le fisc"],0,"Environnement."]],
[["Styles : autoritaire, participatif, délégatif (laisser-faire)."],["Un chef qui consulte son équipe avant de décider a un style…",["participatif","autoritaire"],0,"Participatif."]],
[["Business plan : projet, marché, stratégie, prévisions financières."],["Le business plan sert surtout à…",["convaincre des financeurs","décorer le bureau"],0,"Présenter le projet."]]
],[["SWOT : O = ",["opportunités","objectifs","organisation","offre"],0,"opportunités."],["Fusion = croissance…",["externe","interne"],0,"externe."]]);

/* ---------- Série G : Droit ---------- */
E('2nde-G|Droit',[
[["Droit objectif : règles qui organisent la société.","Droits subjectifs : prérogatives des personnes."],["La règle de droit est…",["générale, obligatoire, sanctionnée","facultative"],0,"Ses caractères."]],
[["Constitution, traités, lois, règlements, jurisprudence, coutume."],["La norme la plus élevée au Sénégal :",["la Constitution","un arrêté"],0,"Pyramide des normes."]],
[["Tribunaux d'instance, de grande instance, cours d'appel, Cour suprême."],["La plus haute juridiction de l'ordre judiciaire :",["la Cour suprême","le tribunal d'instance"],0,"Cour suprême."]],
[["Personne physique (être humain), personne morale (société, association)."],["Une SARL est une personne…",["morale","physique"],0,"Groupement doté de la personnalité juridique."]],
[["Droits patrimoniaux (propriété) et extrapatrimoniaux (nom, image)."],["Le droit à l'image est un droit…",["extrapatrimonial","patrimonial"],0,"Non évaluable en argent."]],
[["Charge de la preuve : à celui qui allègue.","Écrit, témoignage, aveu, serment."],["En principe, qui doit prouver ?",["celui qui réclame","le juge"],0,"Actori incumbit probatio."]]
],[["Personne morale :",["une association","un enfant","un salarié","un juge"],0,"association."],["Source du droit la plus haute :",["Constitution","coutume","contrat","règlement intérieur"],0,"Constitution."]]);

E('1ère-G|Droit',[
[["Conditions de validité : consentement, capacité, objet, cause licites."],["Un contrat signé sous la menace est vicié pour…",["violence","erreur"],0,"Vice du consentement."]],
[["Force obligatoire du contrat.","Inexécution : exécution forcée, résolution, dommages-intérêts."],["« Le contrat fait la loi des parties » exprime…",["la force obligatoire","la nullité"],0,"Force obligatoire."]],
[["Responsabilité civile : faute, dommage, lien de causalité."],["Pour engager la responsabilité, il faut un dommage, un fait générateur et…",["un lien de causalité","un contrat écrit"],0,"Les 3 conditions."]],
[["Commerçant (Acte uniforme OHADA) : actes de commerce à titre habituel.","Immatriculation au RCCM."],["Le registre des commerçants :",["RCCM","NINEA seulement"],0,"Registre du commerce et du crédit mobilier."]],
[["Fonds de commerce : clientèle, enseigne, droit au bail, matériel."],["L'élément essentiel du fonds de commerce :",["la clientèle","le comptable"],0,"Sans clientèle, pas de fonds."]],
[["Actes de commerce par nature, par la forme (lettre de change).","Obligations : comptabilité, immatriculation, impôts."],["La lettre de change est un acte de commerce…",["par la forme","par accident"],0,"Quel que soit l'auteur."]]
],[["OHADA :",["droit des affaires harmonisé en Afrique","banque centrale","parti politique","impôt"],0,"Droit des affaires."],["Vice du consentement :",["dol","capacité","objet","cause"],0,"dol."]]);

E('Tle-G|Droit',[
[["SARL, SA, SNC, SAS (OHADA).","Responsabilité limitée ou illimitée selon la forme."],["Dans une SNC, les associés répondent des dettes…",["indéfiniment et solidairement","jusqu'à leurs apports"],0,"Responsabilité illimitée."]],
[["Statuts, apports, immatriculation.","Organes : gérant, assemblée générale."],["La SARL est dirigée par…",["un ou plusieurs gérants","un roi"],0,"Gérant."]],
[["CDD / CDI ; période d'essai ; Code du travail sénégalais."],["Un contrat sans date de fin :",["CDI","CDD"],0,"Durée indéterminée."]],
[["Salaire minimum, congés payés, liberté syndicale, droit de grève."],["La grève est…",["un droit constitutionnel","interdite à tous"],0,"Reconnu, encadré."]],
[["Procédures collectives OHADA : conciliation, redressement, liquidation."],["Quand l'entreprise ne peut plus être sauvée :",["liquidation des biens","conciliation"],0,"Liquidation."]],
[["Information, sécurité, garantie, lutte contre les clauses abusives."],["Le consommateur a droit à…",["une information claire sur le prix","aucune garantie"],0,"Information."]]
],[["SA dirigée par :",["un conseil d'administration","un gérant seul","le maire","l'IPRES"],0,"CA (ou administrateur général)."],["CDD = ",["durée déterminée","durée indéterminée","stage","bénévolat"],0,"déterminée."]]);
})();
