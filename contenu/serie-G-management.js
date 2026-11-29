/* Sunu Jàng — Série G (STEG) : Management des organisations, 2nde, 1ère, Terminale. Clés « niveau-G|Management ». */
(function(){const R=String.raw;
const D={chapters:{},lessons:{},bank:{}};
function add(lv,chap,les,bank){const k=lv+'-G|Management';D.chapters[k]=chap;les.forEach((h,i)=>{D.lessons[k+'|'+i]={dur:Math.max(8,Math.round(h.replace(/<[^>]+>/g,'').length/170)),html:h}});D.bank[k]=bank}
const O=t=>`<div class="obj"><b>Dans ce chapitre</b><ul>${t.map(x=>`<li>${x}</li>`).join('')}</ul></div>`;
const X=(q,a)=>`<div class="exo"><p>${q}</p><details><summary>Voir la correction</summary><p>${a}</p></details></div>`;

add('2nde',['L\'entreprise : définitions et classifications','L\'environnement de l\'entreprise','Les fonctions de l\'entreprise','L\'organisation et la structure','La prise de décision','L\'entrepreneuriat'],[
O(['Définir l\'organisation et l\'entreprise','Classer les entreprises selon plusieurs critères'])+R`<h4>1. Les organisations</h4>
<div class="def">Une <b>organisation</b> est un groupe de personnes qui coordonnent leurs actions pour atteindre des objectifs communs, avec des ressources. On distingue les <b>entreprises</b> (but lucratif), les <b>organisations publiques</b> (ministères, mairies, hôpitaux) et les <b>associations</b> (ONG, GIE de femmes, dahiras, ASC).</div>
<h4>2. Classer les entreprises</h4>
<table><tr><th>Critère</th><th>Catégories</th></tr>
<tr><td>Secteur d'activité</td><td>Primaire, secondaire, tertiaire</td></tr>
<tr><td>Taille (effectif, chiffre d'affaires)</td><td>Très petite, petite, moyenne, grande entreprise</td></tr>
<tr><td>Statut juridique</td><td>Entreprise individuelle, société (SARL, SA…), GIE, entreprise publique</td></tr>
<tr><td>Propriété</td><td>Privée, publique, mixte</td></tr></table>
<div class="ex">Un atelier de couture tenu par son propriétaire avec deux apprentis : entreprise individuelle, très petite, secteur secondaire (artisanat de transformation), privée.</div>
<h4>3. Les finalités</h4><p>Réaliser un profit, mais aussi survivre, grandir, créer des emplois, satisfaire les clients, et assumer une responsabilité sociale.</p>`+X('Classez la Sonatel selon la taille et le secteur.','Grande entreprise du secteur tertiaire (télécommunications).'),
O(['Distinguer environnement général et environnement proche','Identifier opportunités et menaces'])+R`<h4>1. L'environnement général (macro)</h4>
<p>On l'analyse souvent avec la grille <b>PESTEL</b> : <b>P</b>olitique, <b>É</b>conomique, <b>S</b>ocioculturel, <b>T</b>echnologique, <b>É</b>cologique, <b>L</b>égal.</p>
<div class="ex">Pour une entreprise de transport à Dakar : mise en service du BRT et du TER (technologique et politique), prix du carburant (économique), règles de circulation (légal).</div>
<h4>2. L'environnement proche (micro)</h4>
<p>Clients, fournisseurs, concurrents, banques, État, syndicats : ce sont les <b>parties prenantes</b> qui influencent directement l'entreprise.</p>
<div class="box">Une <b>opportunité</b> est un élément favorable de l'environnement ; une <b>menace</b> est un élément défavorable. L'entreprise doit s'adapter.</div>`+X('L\'arrivée d\'un nouveau concurrent qui vend moins cher : opportunité ou menace ?','Menace (environnement concurrentiel).'),
O(['Connaître les fonctions de l\'entreprise selon Fayol','Relier chaque fonction à un service'])+R`<h4>1. Les fonctions de Fayol</h4>
<p>Henri Fayol (1916) distingue six fonctions :</p>
<table><tr><th>Fonction</th><th>Rôle</th></tr>
<tr><td>Technique</td><td>Produire, fabriquer</td></tr><tr><td>Commerciale</td><td>Acheter et vendre</td></tr>
<tr><td>Financière</td><td>Trouver et gérer les capitaux</td></tr><tr><td>Sécurité</td><td>Protéger les biens et les personnes</td></tr>
<tr><td>Comptable</td><td>Enregistrer les opérations, calculer les coûts</td></tr><tr><td>Administrative</td><td>Prévoir, organiser, commander, coordonner, contrôler</td></tr></table>
<div class="box">La fonction administrative correspond au <b>management</b> : « prévoir, organiser, commander, coordonner, contrôler » (POCCC).</div>
<h4>2. Les fonctions modernes</h4><p>Production, marketing, ressources humaines, finance, approvisionnement, logistique, recherche et développement, système d'information.</p>`+X('Le service qui recrute et forme le personnel correspond à quelle fonction ?','La fonction ressources humaines (dans l\'analyse de Fayol, elle relevait de la fonction administrative).'),
O(['Lire un organigramme','Distinguer les structures d\'organisation'])+R`<h4>1. L'organigramme</h4>
<div class="def">Un <b>organigramme</b> représente graphiquement la structure de l'entreprise : services, niveaux hiérarchiques et liens d'autorité.</div>
<div class="fig"><svg viewBox="0 0 300 130" width="100%" style="max-width:360px" font-size="10" fill="currentColor"><rect x="110" y="5" width="80" height="24" rx="4" fill="none" stroke="currentColor"/><text x="150" y="21" text-anchor="middle">Direction</text><line x1="150" y1="29" x2="150" y2="50" stroke="currentColor"/><line x1="45" y1="50" x2="255" y2="50" stroke="currentColor"/><g><line x1="45" y1="50" x2="45" y2="65" stroke="currentColor"/><rect x="5" y="65" width="80" height="24" rx="4" fill="none" stroke="currentColor"/><text x="45" y="81" text-anchor="middle">Production</text></g><g><line x1="150" y1="50" x2="150" y2="65" stroke="currentColor"/><rect x="110" y="65" width="80" height="24" rx="4" fill="none" stroke="currentColor"/><text x="150" y="81" text-anchor="middle">Commercial</text></g><g><line x1="255" y1="50" x2="255" y2="65" stroke="currentColor"/><rect x="215" y="65" width="80" height="24" rx="4" fill="none" stroke="currentColor"/><text x="255" y="81" text-anchor="middle">Finances</text></g><text x="150" y="118" text-anchor="middle" opacity=".7">Structure fonctionnelle simple</text></svg></div>
<h4>2. Les structures</h4>
<table><tr><th>Structure</th><th>Principe</th><th>Avantage / limite</th></tr>
<tr><td>Hiérarchique</td><td>Un seul chef par salarié (unité de commandement)</td><td>Clarté / rigidité</td></tr>
<tr><td>Fonctionnelle</td><td>Plusieurs chefs spécialisés</td><td>Compétence / conflits d'ordres</td></tr>
<tr><td>Divisionnelle</td><td>Divisions par produit ou région</td><td>Adaptation / coûts</td></tr>
<tr><td>Matricielle</td><td>Croisement fonctions × projets</td><td>Souplesse / complexité</td></tr></table>`+X('Dans quelle structure un salarié peut-il recevoir des ordres de deux chefs ?','Dans la structure fonctionnelle (et aussi la matricielle).'),
O(['Distinguer les types de décisions','Suivre le processus de décision'])+R`<h4>1. Les niveaux de décision (Ansoff)</h4>
<table><tr><th>Décision</th><th>Qui ?</th><th>Horizon</th><th>Exemple</th></tr>
<tr><td>Stratégique</td><td>Direction générale</td><td>Long terme</td><td>Ouvrir une usine à Thiès</td></tr>
<tr><td>Tactique (de gestion)</td><td>Cadres</td><td>Moyen terme</td><td>Choisir un fournisseur</td></tr>
<tr><td>Opérationnelle</td><td>Agents de maîtrise, employés</td><td>Court terme</td><td>Organiser le planning de la semaine</td></tr></table>
<h4>2. Le processus de décision (Simon)</h4>
<div class="box">1. <b>Intelligence</b> : identifier le problème et s'informer. 2. <b>Conception</b> : imaginer les solutions. 3. <b>Choix</b> de la solution. 4. <b>Évaluation</b> et contrôle des résultats.</div>
<p>La décision se prend souvent avec une information incomplète : c'est la <b>rationalité limitée</b>.</p>`+X('Une boutique décide d\'ouvrir une succursale à Kaolack. Quel type de décision ?','Décision stratégique : elle engage l\'entreprise à long terme.'),
O(['Définir l\'entrepreneur','Connaître les étapes de la création d\'entreprise'])+R`<h4>1. L'entrepreneur</h4>
<div class="def">L'<b>entrepreneur</b> est la personne qui repère une opportunité, réunit des ressources et prend des risques pour créer une activité.</div>
<p>Qualités utiles : initiative, persévérance, sens de l'organisation, capacité à convaincre, gestion du risque.</p>
<h4>2. Les étapes</h4>
<ol><li>Trouver une idée qui répond à un besoin.</li><li>Étudier le marché (clients, concurrents, prix).</li><li>Préparer le projet : moyens, financement, prévisions (business plan).</li><li>Choisir la forme juridique.</li><li>Accomplir les formalités (au Sénégal, le guichet unique de l'APIX à Dakar ; immatriculation au RCCM, numéro NINEA).</li><li>Lancer l'activité et la suivre.</li></ol>
<div class="box">Les jeunes peuvent obtenir des financements ou un accompagnement auprès de structures publiques d'appui à l'entrepreneuriat, de la microfinance, ou des incubateurs.</div>`+X('Citez deux qualités d\'un entrepreneur.','Initiative, persévérance, goût du risque mesuré, organisation, leadership…')
],[
['Une organisation à but lucratif est…',['une association','une entreprise','un ministère','une ONG'],1,'L\'entreprise recherche un profit.'],
['PESTEL analyse…',['l\'environnement général','les comptes','les salaires','la production'],0,'Politique, économique, socioculturel, technologique, écologique, légal.'],
['Fayol distingue combien de fonctions ?',['3','4','6','8'],2,'Technique, commerciale, financière, sécurité, comptable, administrative.'],
['L\'unité de commandement caractérise la structure…',['fonctionnelle','hiérarchique','matricielle','divisionnelle'],1,'Un salarié n\'a qu\'un seul chef.'],
['Une décision de long terme prise par la direction est…',['opérationnelle','tactique','stratégique','courante'],2,'Elle engage l\'avenir de l\'entreprise.'],
['Un organigramme représente…',['les comptes','la structure de l\'entreprise','les ventes','le marché'],1,'Services et liens hiérarchiques.'],
['POCCC signifie…',['Prévoir, organiser, commander, coordonner, contrôler','Produire, organiser, compter, calculer, contrôler','Payer, ordonner, créer, coordonner, conclure','Planifier, observer, choisir, créer, compter'],0,'Les cinq actes du management selon Fayol.'],
['Le guichet unique de création d\'entreprise au Sénégal est géré par…',['l\'APIX','la BCEAO','la BRVM','l\'IPRES'],0,'L\'APIX centralise les formalités.']
]);

add('1ère',['La gestion des ressources humaines','Le marketing et le marchéage (4P)','La production et l\'approvisionnement','La vente et la relation client','La communication','La qualité'],[
O(['Connaître les missions de la GRH','Décrire le processus de recrutement','Comprendre la motivation'])+R`<h4>1. Les missions de la GRH</h4>
<p>Recruter, former, rémunérer, évaluer, gérer les carrières, assurer de bonnes conditions de travail et le dialogue social.</p>
<h4>2. Le recrutement</h4>
<ol><li>Définir le besoin (fiche de poste, profil recherché).</li><li>Rechercher les candidats : en <b>interne</b> (promotion) ou en <b>externe</b> (annonces, réseaux, cabinets).</li><li>Sélectionner : CV, lettres, tests, entretiens.</li><li>Intégrer le nouveau salarié.</li></ol>
<h4>3. La motivation</h4>
<div class="box"><b>Maslow</b> classe les besoins en pyramide : physiologiques → sécurité → appartenance → estime → accomplissement. <b>Herzberg</b> distingue les facteurs d'<b>hygiène</b> (salaire, conditions de travail : leur absence crée l'insatisfaction) et les facteurs de <b>motivation</b> (reconnaissance, responsabilités, intérêt du travail).</div>`+X('Selon Herzberg, une augmentation de salaire suffit-elle à motiver durablement ?','Non : le salaire est un facteur d\'hygiène. Il évite l\'insatisfaction mais la motivation vient de la reconnaissance, des responsabilités, de l\'intérêt du travail.'),
O(['Définir le marketing','Construire un plan de marchéage (4P)','Segmenter et cibler'])+R`<h4>1. Le marketing</h4>
<div class="def">Le <b>marketing</b> est l'ensemble des actions qui visent à connaître les besoins des consommateurs et à y répondre de manière rentable.</div>
<p>Démarche : étude de marché → <b>segmentation</b> (diviser les clients en groupes homogènes) → <b>ciblage</b> → <b>positionnement</b> (l'image voulue dans l'esprit des clients) → plan de marchéage.</p>
<h4>2. Les 4P</h4>
<table><tr><th>P</th><th>Décisions</th></tr>
<tr><td><b>Produit</b></td><td>Qualité, gamme, marque, emballage</td></tr>
<tr><td><b>Prix</b></td><td>Prix bas (pénétration) ou élevé (écrémage), selon coûts, demande, concurrence</td></tr>
<tr><td><b>Place</b> (distribution)</td><td>Circuit direct, court ou long ; boutiques, marchés, vente en ligne</td></tr>
<tr><td><b>Promotion</b> (communication)</td><td>Publicité (radio, télé, réseaux sociaux), promotions, parrainage</td></tr></table>
<div class="ex">Un jus de bissap local : produit naturel en bouteille de 33 cl, prix accessible, vendu dans les boutiques de quartier, promu sur TikTok et WhatsApp.</div>`+X('Quel P correspond au choix de vendre dans les stations-service ?','La Place (distribution).'),
O(['Distinguer les modes de production','Gérer les stocks'])+R`<h4>1. Les modes de production</h4>
<table><tr><th>Mode</th><th>Principe</th></tr><tr><td>Unitaire</td><td>Un produit à la fois, sur mesure (tailleur)</td></tr><tr><td>En série</td><td>Grandes quantités identiques (usine de boissons)</td></tr><tr><td>Production à la commande / pour stock</td><td>On produit après la commande (flux tiré) ou à l'avance (flux poussé)</td></tr></table>
<h4>2. L'approvisionnement et les stocks</h4>
<p>Il faut éviter la <b>rupture</b> (perte de ventes) et le <b>surstockage</b> (argent immobilisé, produits abîmés).</p>
<div class="box">\[\text{Stock moyen} = \frac{\text{SI} + \text{SF}}{2} \qquad \text{Stock de sécurité} : \text{quantité gardée en réserve}\]Le <b>stock d'alerte</b> est le niveau auquel il faut recommander.</div>
<div class="ex">Une boutique vend 20 sacs de riz par jour ; le fournisseur livre en 3 jours ; stock de sécurité 20 sacs. Stock d'alerte \(= 20 \times 3 + 20 = 80\) sacs.</div>
<p>Le <b>juste-à-temps</b> vise des stocks proches de zéro (méthode Toyota).</p>`+X('Consommation 15 unités/jour, délai 4 jours, stock de sécurité 30. Stock d\'alerte ?','\\(15 \\times 4 + 30 = 90\\) unités.'),
O(['Connaître les étapes de la vente','Fidéliser le client'])+R`<h4>1. Les étapes de l'entretien de vente</h4>
<ol><li>Prise de contact (accueil, sourire, salutations).</li><li>Découverte des besoins (questions, écoute).</li><li>Argumentation : présenter les avantages du produit qui répondent aux besoins.</li><li>Traitement des objections.</li><li>Conclusion (la vente) et prise de congé.</li></ol>
<div class="box">Méthode <b>CAP</b> : <b>C</b>aractéristique → <b>A</b>vantage → <b>P</b>reuve. « Ce téléphone a une batterie de 5 000 mAh (C), il tient deux jours (A), regardez ce test (P). »</div>
<h4>2. La relation client</h4><p>Un client satisfait revient et recommande. Outils : service après-vente, cartes de fidélité, suivi par WhatsApp, traitement rapide des réclamations.</p>`+X('Un client dit : « C\'est trop cher. » À quelle étape sommes-nous ?','Le traitement des objections.'),
O(['Comprendre le schéma de la communication','Distinguer communication interne et externe'])+R`<h4>1. Le schéma de la communication</h4>
<div class="box">Émetteur → (codage) → <b>message</b> → canal → (décodage) → récepteur → <b>rétroaction</b> (feedback). Les <b>bruits</b> (obstacles) peuvent déformer le message.</div>
<h4>2. Interne et externe</h4>
<table><tr><th>Communication</th><th>Cible</th><th>Outils</th></tr><tr><td>Interne</td><td>Salariés</td><td>Réunions, notes de service, groupe WhatsApp, journal interne</td></tr><tr><td>Externe</td><td>Clients, partenaires, public</td><td>Publicité, site web, réseaux sociaux, salons, relations presse</td></tr></table>
<h4>3. Les écrits professionnels</h4><p>Lettre commerciale, note de service, compte rendu, procès-verbal, courriel : clairs, polis, structurés.</p>`+X('Une note affichée pour informer le personnel du nouvel horaire : interne ou externe ?','Communication interne.'),
O(['Définir la qualité','Connaître les outils de la qualité'])+R`<h4>1. Définition</h4>
<div class="def">La <b>qualité</b> est l'aptitude d'un produit ou d'un service à satisfaire les besoins des clients.</div>
<h4>2. Les outils</h4>
<ul><li><b>Roue de Deming (PDCA)</b> : Plan (prévoir), Do (faire), Check (vérifier), Act (améliorer), en boucle.</li><li><b>Diagramme d'Ishikawa</b> (5M) : chercher les causes d'un problème dans la Main-d'œuvre, le Matériel, les Matières, la Méthode, le Milieu.</li><li><b>Normes ISO</b> (ISO 9001) et certification ; au Sénégal, l'ASN (Association sénégalaise de normalisation).</li></ul>
<div class="box">La non-qualité coûte cher : retours, réclamations, perte de clients, mauvaise réputation.</div>`+X('Que signifie le « C » de PDCA ?','Check : vérifier les résultats.')
],[
['Selon Maslow, le besoin au sommet de la pyramide est…',['la sécurité','l\'accomplissement','l\'appartenance','les besoins physiologiques'],1,'L\'accomplissement de soi.'],
['Les 4P sont…',['Produit, Prix, Place, Promotion','Prévoir, Produire, Payer, Placer','Plan, Do, Check, Act','Personnel, Prix, Projet, Profit'],0,'Le plan de marchéage.'],
['Un prix bas pour gagner vite des parts de marché est une stratégie de…',['écrémage','pénétration','alignement','luxe'],1,'Prix de pénétration.'],
['Stock d\'alerte = ?',['Consommation × délai + stock de sécurité','SI + SF','Achats − ventes','Stock de sécurité ÷ 2'],0,'Niveau auquel il faut recommander.'],
['CAP signifie…',['Caractéristique, Avantage, Preuve','Client, Achat, Prix','Coût, Analyse, Profit','Conseil, Accueil, Politesse'],0,'Méthode d\'argumentation.'],
['Le feedback est…',['le bruit','la réponse du récepteur','le canal','le codage'],1,'La rétroaction.'],
['Le diagramme d\'Ishikawa sert à…',['calculer un prix','chercher les causes d\'un problème','recruter','faire la publicité'],1,'Méthode des 5M.'],
['Selon Herzberg, le salaire est un facteur…',['de motivation','d\'hygiène','d\'accomplissement','de marketing'],1,'Il évite l\'insatisfaction.']
]);

add('Tle',['Le diagnostic et la stratégie','Les choix de financement','La croissance de l\'entreprise','La responsabilité sociale (RSE)','Le leadership et les styles de direction','Le plan d\'affaires (business plan)'],[
O(['Réaliser un diagnostic SWOT','Connaître les stratégies génériques de Porter'])+R`<h4>1. Le diagnostic SWOT</h4>
<table><tr><th></th><th>Positif</th><th>Négatif</th></tr><tr><th>Interne</th><td><b>Forces</b> (Strengths)</td><td><b>Faiblesses</b> (Weaknesses)</td></tr><tr><th>Externe</th><td><b>Opportunités</b> (Opportunities)</td><td><b>Menaces</b> (Threats)</td></tr></table>
<div class="ex">Une boulangerie de Mbacké — Forces : bon pain, clientèle fidèle. Faiblesses : four ancien. Opportunités : croissance de la ville, livraisons à domicile. Menaces : hausse du prix de la farine, nouvelle boulangerie concurrente.</div>
<h4>2. Les stratégies de Porter</h4>
<ul><li><b>Domination par les coûts</b> : être le moins cher.</li><li><b>Différenciation</b> : offrir quelque chose d'unique (qualité, service, marque).</li><li><b>Focalisation</b> (concentration) : se spécialiser sur un segment.</li></ul>`+X('Le four ancien de la boulangerie est-il une faiblesse ou une menace ?','Une faiblesse : c\'est un élément interne négatif.'),
O(['Distinguer financement propre et externe','Comparer emprunt et augmentation de capital'])+R`<h4>1. Les sources</h4>
<table><tr><th>Source</th><th>Exemples</th><th>Avantage / inconvénient</th></tr>
<tr><td>Fonds propres</td><td>Autofinancement, apport des associés, augmentation de capital</td><td>Indépendance / montant limité, partage du pouvoir</td></tr>
<tr><td>Endettement</td><td>Emprunt bancaire, microcrédit, crédit-bail (leasing)</td><td>Pas de partage du pouvoir / intérêts à payer, garanties</td></tr>
<tr><td>Autres</td><td>Subventions, financement participatif, financement islamique (mourabaha)</td><td>—</td></tr></table>
<div class="box">La <b>capacité d'autofinancement</b> (CAF) mesure les ressources dégagées par l'activité, disponibles pour financer.</div>`+X('Quel inconvénient l\'augmentation de capital présente-t-elle pour les anciens associés ?','Ils partagent le pouvoir et les bénéfices avec les nouveaux associés.'),
O(['Distinguer croissance interne et externe','Connaître les formes d\'intégration'])+R`<h4>1. Les modes de croissance</h4>
<p><b>Croissance interne</b> : l'entreprise crée de nouvelles capacités elle-même (nouvelles agences, machines). <b>Croissance externe</b> : elle rachète ou fusionne avec d'autres entreprises.</p>
<h4>2. Les directions</h4>
<ul><li><b>Spécialisation</b> : rester dans son métier.</li><li><b>Diversification</b> : entrer dans de nouvelles activités.</li><li><b>Intégration verticale</b> : contrôler l'amont (fournisseurs) ou l'aval (distribution).</li><li><b>Intégration horizontale</b> : racheter des concurrents.</li></ul>
<div class="ex">Une minoterie qui achète des boulangeries fait une intégration verticale vers l'aval.</div>`+X('Une compagnie de transport qui rachète une autre compagnie de transport : quel type d\'intégration ?','Intégration horizontale (croissance externe).'),
O(['Définir la RSE','Identifier les parties prenantes'])+R`<h4>1. Définition</h4>
<div class="def">La <b>responsabilité sociétale des entreprises</b> (RSE) est la prise en compte volontaire des préoccupations sociales et environnementales dans les activités de l'entreprise et ses relations avec ses parties prenantes.</div>
<h4>2. Les parties prenantes</h4><p>Internes : salariés, dirigeants, actionnaires. Externes : clients, fournisseurs, populations locales, État, ONG.</p>
<h4>3. Exemples d'actions</h4>
<ul><li>Bonnes conditions de travail, sécurité, formation.</li><li>Réduction des déchets et de la pollution, énergie solaire.</li><li>Soutien à l'éducation et à la santé des communautés voisines.</li><li>Achats auprès de fournisseurs locaux.</li></ul>`+X('Citez deux parties prenantes externes.','Clients, fournisseurs, populations riveraines, État, ONG…'),
O(['Définir le leadership','Distinguer les styles de direction'])+R`<h4>1. Le leadership</h4>
<div class="def">Le <b>leadership</b> est la capacité d'un individu à influencer un groupe et à l'entraîner vers des objectifs.</div>
<h4>2. Les styles de direction (Likert)</h4>
<table><tr><th>Style</th><th>Caractéristiques</th></tr>
<tr><td>Autoritaire exploiteur</td><td>Le chef décide seul, menace, sanctions</td></tr>
<tr><td>Autoritaire paternaliste</td><td>Décide seul mais avec bienveillance</td></tr>
<tr><td>Consultatif</td><td>Demande l'avis avant de décider</td></tr>
<tr><td>Participatif</td><td>Décisions prises avec le groupe</td></tr></table>
<p>Il n'y a pas de style idéal : le bon style dépend de la situation et de l'expérience des salariés (approche situationnelle).</p>`+X('Un chef réunit son équipe et décide avec elle du planning. Quel style ?','Participatif.'),
O(['Connaître le contenu d\'un business plan','Calculer un seuil de rentabilité simple'])+R`<h4>1. Le contenu</h4>
<ol><li>Présentation du projet et du porteur.</li><li>Étude de marché.</li><li>Stratégie commerciale (4P).</li><li>Moyens humains et matériels.</li><li>Prévisions financières : investissements, financement, compte de résultat prévisionnel, trésorerie.</li><li>Forme juridique.</li></ol>
<h4>2. Le seuil de rentabilité</h4>
<div class="box">C'est le chiffre d'affaires pour lequel le résultat est nul.\[\text{SR} = \frac{\text{Charges fixes}}{\text{Taux de marge sur coût variable}}\]avec taux de MCV \(= \dfrac{\text{CA} - \text{charges variables}}{\text{CA}}\).</div>
<div class="ex">CA prévu 12 000 000 F ; charges variables 7 200 000 F ; charges fixes 3 000 000 F. Taux de MCV \(= 0{,}4\). SR \(= \dfrac{3\,000\,000}{0{,}4} = 7\,500\,000\) F.</div>`+X('Charges fixes 1 800 000 F, taux de MCV 30 %. Seuil de rentabilité ?','\\(1\\,800\\,000 \\div 0{,}3 = 6\\,000\\,000\\) F.')
],[
['Dans un SWOT, une menace est un élément…',['interne négatif','externe négatif','interne positif','externe positif'],1,'Les menaces viennent de l\'environnement.'],
['Être le moins cher du marché est une stratégie de…',['différenciation','domination par les coûts','focalisation','diversification'],1,'Porter.'],
['Racheter un concurrent est une intégration…',['verticale','horizontale','interne','sociale'],1,'Même métier.'],
['La RSE concerne…',['seulement le profit','les impacts sociaux et environnementaux','la TVA','les stocks'],1,'Responsabilité sociétale.'],
['Le style où le groupe décide avec le chef est…',['autoritaire','participatif','paternaliste','exploiteur'],1,'Likert.'],
['SR = ?',['Charges fixes ÷ taux de MCV','CA − charges','Charges variables ÷ CA','Bénéfice ÷ CA'],0,'Seuil de rentabilité.'],
['L\'emprunt présente l\'inconvénient de…',['partager le pouvoir','payer des intérêts','perdre l\'entreprise','réduire le capital'],1,'Coût de l\'endettement.'],
['Croissance externe = ?',['ouvrir une agence','racheter ou fusionner','former le personnel','baisser les prix'],1,'Acquisition d\'entreprises existantes.']
]);

(window.SJ_CONTENT=window.SJ_CONTENT||[]).push(D);
})();
