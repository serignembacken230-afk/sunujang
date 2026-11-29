/* Sunu Jàng — Série G : Économie générale, 2nde G, 1ère G, Terminale G. Clés « niveau-G|Économie ». */
(function(){const R=String.raw;
const D={chapters:{},lessons:{},bank:{}};
function add(lv,chap,les,bank){const k=lv+'-G|Économie';D.chapters[k]=chap;les.forEach((h,i)=>{D.lessons[k+'|'+i]={dur:Math.max(8,Math.round(h.replace(/<[^>]+>/g,'').length/170)),html:h}});D.bank[k]=bank}

add('2nde',['Les besoins et les biens','Les agents économiques et le circuit','La production','La consommation et l\'épargne','La monnaie','Le marché et les prix'],[
R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Définir le besoin et ses caractéristiques</li><li>Classer les biens économiques</li><li>Comprendre la rareté</li></ul></div>
<h4>1. Le besoin</h4>
<div class="def">Un <b>besoin</b> est un sentiment de manque que l'on cherche à faire disparaître. Il devient <b>économique</b> quand sa satisfaction nécessite un bien rare, donc payant.</div>
<table><tr><th>Type</th><th>Exemples</th></tr><tr><td>Primaires (vitaux)</td><td>Se nourrir, boire, se loger, se soigner</td></tr><tr><td>Secondaires</td><td>Loisirs, téléphone, voyages</td></tr><tr><td>Individuels / collectifs</td><td>Un repas / une route, un hôpital</td></tr></table>
<p>Les besoins sont <b>illimités</b> en nombre, <b>évolutifs</b> (ils changent avec le revenu, l'âge, la société) et <b>relatifs</b> (ils varient d'une personne à l'autre).</p>
<h4>2. Les biens</h4>
<div class="def">Un <b>bien libre</b> est disponible sans limite et gratuit (l'air). Un <b>bien économique</b> est rare et résulte d'une production : il a un prix.</div>
<table><tr><th>Classement</th><th>Catégories</th></tr><tr><td>Selon la nature</td><td>Biens matériels / <b>services</b> (immatériels : transport, coiffure)</td></tr><tr><td>Selon l'usage</td><td>Biens de <b>consommation</b> / biens de <b>production</b> (machines, outils)</td></tr><tr><td>Selon la durée</td><td>Biens durables (réfrigérateur) / non durables (riz)</td></tr></table>
<h4>3. La rareté et les choix</h4>
<div class="box">Les ressources sont limitées alors que les besoins sont illimités : il faut <b>choisir</b>. Le <b>coût d'opportunité</b> est ce à quoi on renonce en faisant un choix.</div>
<div class="ex">Un élève qui dépense 2 000 F en crédit téléphonique renonce à acheter un livre de 2 000 F.</div>
<div class="exo"><p>Classez : un bus de Dakar Dem Dikk utilisé par une société de transport ; le pain du petit-déjeuner ; une consultation médicale.</p>
<details><summary>Voir la correction</summary><p>Bus : bien de production durable. Pain : bien de consommation non durable. Consultation : service.</p></details></div>`,
R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Identifier les agents économiques et leur fonction</li><li>Représenter le circuit économique</li></ul></div>
<h4>1. Les agents économiques</h4>
<table><tr><th>Agent</th><th>Fonction principale</th><th>Ressource principale</th></tr>
<tr><td>Ménages</td><td>Consommer</td><td>Revenus du travail et du patrimoine</td></tr>
<tr><td>Entreprises</td><td>Produire des biens et services marchands</td><td>Ventes</td></tr>
<tr><td>Administrations publiques (État, collectivités)</td><td>Produire des services non marchands, redistribuer</td><td>Impôts et cotisations</td></tr>
<tr><td>Institutions financières (banques)</td><td>Financer, collecter l'épargne</td><td>Intérêts</td></tr>
<tr><td>Reste du monde</td><td>Échanger avec l'économie nationale</td><td>—</td></tr></table>
<h4>2. Le circuit économique</h4>
<div class="box">Les ménages fournissent leur <b>travail</b> aux entreprises qui leur versent des <b>salaires</b> ; avec ces revenus, les ménages achètent des <b>biens</b> produits par les entreprises. Les flux réels et monétaires circulent en sens inverse.</div>
<p>L'État prélève des impôts et verse des prestations ; les banques financent ; le reste du monde achète nos exportations (arachide, phosphates, poisson, or…) et nous vend des importations.</p>
<h4>3. Les transferts des émigrés</h4>
<p>Au Sénégal, les envois d'argent des Sénégalais de l'extérieur sont une ressource importante pour de nombreux ménages : c'est un flux venant du reste du monde.</p>
<div class="exo"><p>Quel agent paie le salaire d'un professeur du lycée public ? Quelle est sa ressource ?</p>
<details><summary>Voir la correction</summary><p>L'État (administration publique), financé principalement par les impôts.</p></details></div>`,
R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Définir la production et ses facteurs</li><li>Mesurer la production : valeur ajoutée et PIB</li></ul></div>
<h4>1. Définition</h4>
<div class="def">La <b>production</b> est l'activité qui crée des biens et des services pour satisfaire des besoins. Elle est <b>marchande</b> (vendue à un prix) ou <b>non marchande</b> (fournie gratuitement ou presque, comme l'école publique).</div>
<h4>2. Les facteurs de production</h4>
<p>Le <b>travail</b> (activité humaine) et le <b>capital</b> : capital <b>fixe</b> (machines, bâtiments, utilisés plusieurs fois) et capital <b>circulant</b> (matières premières, détruites ou transformées lors de la production). On ajoute souvent la <b>terre</b> et le progrès technique.</p>
<h4>3. La valeur ajoutée</h4>
<div class="box">\[\text{Valeur ajoutée} = \text{Production} - \text{Consommations intermédiaires}\]Les consommations intermédiaires sont les biens et services détruits ou transformés pour produire.</div>
<div class="ex">Une boulangerie vend 3 000 000 F de pain dans le mois ; elle a acheté pour 1 800 000 F de farine, levure, gaz et électricité. VA \(= 1\,200\,000\) F.</div>
<p>La somme des valeurs ajoutées de toutes les entreprises d'un pays (plus les impôts sur les produits) donne le <b>produit intérieur brut</b> (PIB).</p>
<div class="warn">Une partie importante de la production sénégalaise se fait dans le <b>secteur informel</b> (petits commerces, artisans non déclarés) : elle est difficile à mesurer.</div>
<div class="exo"><p>Un menuisier vend une table 120 000 F ; le bois et le vernis lui ont coûté 70 000 F. Calculez la valeur ajoutée.</p>
<details><summary>Voir la correction</summary><p>\(120\,000 - 70\,000 = 50\,000\) F.</p></details></div>`,
R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Distinguer consommation et épargne</li><li>Calculer les propensions</li><li>Connaître les déterminants de la consommation</li></ul></div>
<h4>1. Le partage du revenu</h4>
<div class="box">\[\text{Revenu disponible} = \text{Consommation} + \text{Épargne}\]</div>
<h4>2. Les propensions</h4>
<div class="box">Propension moyenne à consommer : \(\text{PMC} = \dfrac{C}{R}\). Propension moyenne à épargner : \(\text{PME} = \dfrac{E}{R}\). Et \(\text{PMC} + \text{PME} = 1\).</div>
<div class="ex">Un ménage gagne 250 000 F par mois et en dépense 225 000 F. PMC \(= 0{,}9\) (90 %) ; épargne 25 000 F ; PME \(= 0{,}1\).</div>
<h4>3. Les déterminants de la consommation</h4>
<ul><li>Le <b>revenu</b> : plus il augmente, plus on consomme, mais la part de l'alimentation diminue (loi d'Engel).</li><li>Les <b>prix</b> et l'inflation.</li><li>Le <b>crédit</b>, la taille de la famille, les habitudes et la publicité.</li><li>Les cérémonies (baptêmes, mariages, Tabaski) qui pèsent fortement sur les budgets.</li></ul>
<h4>4. Les formes d'épargne</h4>
<p>Épargne liquide (compte, mobile money), placement (comptes d'épargne, actions), investissement (achat d'un terrain), épargne collective comme la <b>tontine</b>.</p>
<div class="exo"><p>Revenu 400 000 F, PME 15 %. Calculez la consommation.</p>
<details><summary>Voir la correction</summary><p>PMC \(= 85\,\%\) ; \(C = 400\,000 \times 0{,}85 = 340\,000\) F.</p></details></div>`,
R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Connaître les fonctions et formes de la monnaie</li><li>Comprendre le rôle de la BCEAO</li><li>Comprendre la création monétaire</li></ul></div>
<h4>1. Les fonctions de la monnaie</h4>
<p>Elle sert d'<b>intermédiaire des échanges</b> (on évite le troc), d'<b>unité de compte</b> (on mesure la valeur des biens) et de <b>réserve de valeur</b> (on peut épargner).</p>
<h4>2. Les formes</h4>
<p>Monnaie <b>fiduciaire</b> (billets et pièces), monnaie <b>scripturale</b> (soldes des comptes bancaires, utilisés par chèque, carte, virement) et <b>monnaie électronique</b> (porte-monnaie mobile).</p>
<h4>3. Le franc CFA et la BCEAO</h4>
<div class="box">Le Sénégal utilise le <b>franc CFA (XOF)</b>, émis par la <b>Banque centrale des États de l'Afrique de l'Ouest</b> (BCEAO), dont le siège est à Dakar. Il a une parité fixe avec l'euro : \(1\ €= 655{,}957\) F CFA.</div>
<p>La BCEAO fixe les taux directeurs, surveille les banques et cherche à maintenir la stabilité des prix dans l'UEMOA.</p>
<h4>4. La création monétaire</h4>
<p>Quand une banque accorde un crédit, elle crée de la monnaie scripturale (« les crédits font les dépôts ») ; quand le crédit est remboursé, la monnaie est détruite.</p>
<div class="exo"><p>Combien vaut 200 € en francs CFA ?</p>
<details><summary>Voir la correction</summary><p>\(200 \times 655{,}957 = 131\,191{,}4\) F, soit environ 131 191 F.</p></details></div>`,
R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Définir le marché</li><li>Comprendre l'offre, la demande et le prix d'équilibre</li><li>Connaître les structures de marché</li></ul></div>
<h4>1. Le marché</h4>
<div class="def">Un <b>marché</b> est le lieu, réel ou virtuel, où se rencontrent l'<b>offre</b> (vendeurs) et la <b>demande</b> (acheteurs) d'un bien, et où se forme un <b>prix</b>.</div>
<h4>2. L'offre et la demande</h4>
<p>Quand le prix augmente, la <b>demande diminue</b> et l'<b>offre augmente</b>. Le <b>prix d'équilibre</b> est le prix pour lequel la quantité offerte est égale à la quantité demandée.</p>
<div class="fig"><svg viewBox="0 0 260 170" width="100%" style="max-width:340px"><line x1="30" y1="150" x2="250" y2="150" stroke="currentColor"/><line x1="30" y1="150" x2="30" y2="10" stroke="currentColor"/><text x="215" y="166" font-size="11" fill="currentColor">Quantité</text><text x="34" y="14" font-size="11" fill="currentColor">Prix</text><line x1="45" y1="30" x2="225" y2="140" stroke="#C0392B" stroke-width="2.5"/><text x="200" y="128" font-size="12" fill="#C0392B">D</text><line x1="45" y1="140" x2="225" y2="30" stroke="#1D6E5C" stroke-width="2.5"/><text x="205" y="40" font-size="12" fill="#1D6E5C">O</text><circle cx="135" cy="85" r="4" fill="currentColor"/><line x1="30" y1="85" x2="135" y2="85" stroke="currentColor" stroke-dasharray="4"/><line x1="135" y1="85" x2="135" y2="150" stroke="currentColor" stroke-dasharray="4"/><text x="2" y="89" font-size="11" fill="currentColor">P*</text><text x="128" y="164" font-size="11" fill="currentColor">Q*</text></svg></div>
<div class="ex">À l'approche de la Tabaski, la demande de moutons augmente fortement : le prix monte. Si l'offre augmente aussi (arrivée de moutons du Mali, de Mauritanie), la hausse est freinée.</div>
<h4>3. Les structures de marché</h4>
<table><tr><th>Structure</th><th>Vendeurs</th></tr><tr><td>Concurrence</td><td>Nombreux</td></tr><tr><td>Oligopole</td><td>Quelques-uns (téléphonie mobile)</td></tr><tr><td>Monopole</td><td>Un seul</td></tr></table>
<p>L'État peut intervenir en fixant ou en homologuant certains prix (riz, sucre, carburant).</p>
<div class="exo"><p>Que se passe-t-il pour le prix de l'oignon local si une bonne récolte augmente fortement l'offre ?</p>
<details><summary>Voir la correction</summary><p>À demande inchangée, l'offre dépasse la demande : le prix baisse jusqu'à un nouvel équilibre.</p></details></div>`
],[
['Un bien libre est…',['rare et payant','disponible sans limite et gratuit','un service','un bien de production'],1,'Exemple : l\'air.'],
['Valeur ajoutée = ?',['Production + consommations intermédiaires','Production − consommations intermédiaires','Salaires − impôts','Ventes − salaires'],1,'On retire ce qui a été détruit ou transformé pour produire.'],
['Revenu = 200 000 F, consommation = 170 000 F. La PMC est…',['0,15','0,85','1,15','170 000'],1,'PMC = C ÷ R = 0,85.'],
['Le siège de la BCEAO est à…',['Abidjan','Dakar','Lomé','Paris'],1,'La BCEAO a son siège à Dakar.'],
['1 € = … F CFA',['500','600','655,957','1 000'],2,'Parité fixe : 655,957 F CFA.'],
['Quand le prix augmente, la demande…',['augmente','diminue','ne change pas','double'],1,'La demande est en général décroissante avec le prix.'],
['La fonction principale des ménages est…',['produire','consommer','financer','prélever des impôts'],1,'Les ménages consomment.'],
['Un marché avec quelques vendeurs seulement est…',['un monopole','un oligopole','une concurrence parfaite','un troc'],1,'Oligopole : quelques vendeurs.']
]);

add('1ère',['Les secteurs d\'activité','La répartition des revenus','Le financement de l\'économie','L\'État et le budget','Le commerce international','L\'intégration régionale : UEMOA et CEDEAO'],[
R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Classer les activités en secteurs</li><li>Décrire la structure de l'économie sénégalaise</li></ul></div>
<h4>1. Les trois secteurs</h4>
<table><tr><th>Secteur</th><th>Activités</th><th>Exemples au Sénégal</th></tr>
<tr><td>Primaire</td><td>Exploitation des ressources naturelles</td><td>Agriculture (arachide, mil, riz), élevage, pêche</td></tr>
<tr><td>Secondaire</td><td>Transformation, industrie, BTP, énergie</td><td>Huileries, cimenteries, phosphates et chimie, hydrocarbures</td></tr>
<tr><td>Tertiaire</td><td>Services</td><td>Commerce, transport, télécommunications, banques, tourisme</td></tr></table>
<h4>2. La structure de l'économie</h4>
<p>Au Sénégal, le <b>tertiaire</b> produit la plus grande part de la richesse ; le primaire emploie encore beaucoup de personnes, surtout en milieu rural. Le pétrole et le gaz produits depuis 2024 augmentent le poids du secondaire.</p>
<div class="box">Quand un pays se développe, la population active passe généralement du primaire vers le secondaire, puis vers le tertiaire : c'est la <b>tertiarisation</b>.</div>
<h4>3. Le secteur informel</h4>
<p>Activités non enregistrées : marchands ambulants, ateliers, transport non déclaré. Il fournit beaucoup d'emplois, mais ces emplois sont souvent sans protection sociale.</p>
<div class="exo"><p>Classez : un pêcheur de Kayar, une usine de conserves de thon, un vendeur de poisson au marché.</p>
<details><summary>Voir la correction</summary><p>Primaire, secondaire, tertiaire.</p></details></div>`,
R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Distinguer répartition primaire et redistribution</li><li>Connaître les types de revenus</li></ul></div>
<h4>1. La répartition primaire</h4>
<p>Les revenus naissent de la production : <b>revenus du travail</b> (salaires), <b>revenus du capital</b> (intérêts, dividendes, loyers) et <b>revenus mixtes</b> (agriculteurs, commerçants, artisans qui travaillent avec leur propre capital).</p>
<h4>2. La redistribution</h4>
<div class="def">La <b>redistribution</b> est l'action de l'État qui prélève des impôts et des cotisations pour verser des <b>revenus de transfert</b> (pensions, allocations familiales, bourses).</div>
<div class="box">Revenu disponible \(=\) revenus primaires \(+\) revenus de transfert \(-\) impôts directs et cotisations.</div>
<p>Elle vise à réduire les inégalités et à protéger contre les risques (maladie, vieillesse). Exemples : bourses de sécurité familiale, couverture maladie universelle.</p>
<h4>3. Les inégalités</h4>
<p>On les mesure par l'écart entre les revenus des plus riches et des plus pauvres, ou par la part des personnes sous le seuil de pauvreté.</p>
<div class="exo"><p>Un commerçant vend dans sa propre boutique. Quel type de revenu perçoit-il ?</p>
<details><summary>Voir la correction</summary><p>Un revenu mixte : il rémunère à la fois son travail et son capital.</p></details></div>`,
R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Distinguer autofinancement et financement externe</li><li>Connaître le rôle des banques et de la bourse</li></ul></div>
<h4>1. Les besoins de financement</h4>
<p>Les entreprises investissent (machines, bâtiments) ; l'État finance des routes, écoles ; les ménages achètent des logements.</p>
<h4>2. Les modes de financement</h4>
<table><tr><th>Mode</th><th>Principe</th></tr>
<tr><td><b>Autofinancement</b></td><td>L'entreprise utilise ses propres ressources (bénéfices mis en réserve)</td></tr>
<tr><td><b>Financement indirect</b> (intermédié)</td><td>Crédit bancaire : la banque prête l'épargne collectée</td></tr>
<tr><td><b>Financement direct</b></td><td>Émission d'actions ou d'obligations sur le marché financier</td></tr></table>
<h4>3. Les acteurs</h4>
<p>Banques commerciales, institutions de <b>microfinance</b> (très utilisées par les petits commerçants et les femmes), et la <b>Bourse régionale des valeurs mobilières</b> (BRVM), commune à l'UEMOA, installée à Abidjan.</p>
<div class="def">Une <b>action</b> est un titre de propriété d'une partie du capital (rapporte un dividende) ; une <b>obligation</b> est un titre de créance (rapporte un intérêt).</div>
<div class="exo"><p>Une entreprise utilise ses bénéfices pour acheter un camion. De quel mode de financement s'agit-il ?</p>
<details><summary>Voir la correction</summary><p>L'autofinancement.</p></details></div>`,
R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Connaître les fonctions de l'État</li><li>Lire un budget : recettes, dépenses, solde</li></ul></div>
<h4>1. Les fonctions de l'État</h4>
<ul><li><b>Allocation</b> : fournir des biens collectifs (sécurité, justice, routes, écoles).</li><li><b>Redistribution</b> : réduire les inégalités.</li><li><b>Régulation</b> : soutenir la croissance et l'emploi, stabiliser les prix.</li></ul>
<h4>2. Le budget de l'État</h4>
<p>C'est l'acte (la <b>loi de finances</b>) qui prévoit et autorise, pour une année, les recettes et les dépenses de l'État ; il est voté par l'Assemblée nationale.</p>
<table><tr><th>Recettes</th><th>Dépenses</th></tr><tr><td>Impôts directs (impôt sur le revenu, sur les sociétés)</td><td>Fonctionnement (salaires des fonctionnaires)</td></tr><tr><td>Impôts indirects (TVA, droits de douane)</td><td>Investissement (infrastructures)</td></tr><tr><td>Recettes non fiscales, dons</td><td>Intérêts de la dette</td></tr></table>
<div class="box">\[\text{Solde budgétaire} = \text{Recettes} - \text{Dépenses}\]Un solde négatif est un <b>déficit</b>, financé par l'<b>emprunt</b> (dette publique).</div>
<div class="exo"><p>Recettes : 4 000 milliards F ; dépenses : 4 600 milliards F. Calculez le solde.</p>
<details><summary>Voir la correction</summary><p>\(-600\) milliards F : déficit budgétaire.</p></details></div>`,
R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Comprendre pourquoi les pays échangent</li><li>Calculer la balance commerciale et le taux de couverture</li><li>Distinguer libre-échange et protectionnisme</li></ul></div>
<h4>1. Pourquoi échanger ?</h4>
<p>Aucun pays ne produit tout. Chacun a intérêt à se <b>spécialiser</b> dans ce qu'il produit le mieux et à échanger (théorie des avantages comparatifs de Ricardo).</p>
<h4>2. Mesurer les échanges</h4>
<div class="box">Balance commerciale \(=\) Exportations \(-\) Importations.\[\text{Taux de couverture} = \frac{\text{Exportations}}{\text{Importations}} \times 100\]</div>
<div class="ex">Exportations 2 500 milliards F ; importations 4 000 milliards F. Balance : \(-1\,500\) milliards (déficit). Taux de couverture \(= 62{,}5\,\%\).</div>
<h4>3. Les politiques commerciales</h4>
<p>Le <b>libre-échange</b> supprime les obstacles. Le <b>protectionnisme</b> protège les producteurs nationaux par des droits de douane, des quotas ou des normes (par exemple, la suspension temporaire d'importations d'oignons pendant la récolte locale).</p>
<div class="exo"><p>Taux de couverture de 120 % : la balance commerciale est-elle excédentaire ou déficitaire ?</p>
<details><summary>Voir la correction</summary><p>Excédentaire : les exportations dépassent les importations.</p></details></div>`,
R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Définir l'intégration régionale</li><li>Connaître l'UEMOA et la CEDEAO</li></ul></div>
<h4>1. Les étapes de l'intégration</h4>
<p>Zone de libre-échange → union douanière (tarif extérieur commun) → marché commun (libre circulation des personnes et des capitaux) → union économique et monétaire (monnaie commune).</p>
<h4>2. L'UEMOA</h4>
<div class="box">L'<b>Union économique et monétaire ouest-africaine</b> regroupe 8 pays : Bénin, Burkina Faso, Côte d'Ivoire, Guinée-Bissau, Mali, Niger, Sénégal, Togo. Ils partagent le franc CFA, la BCEAO et un tarif extérieur commun. La Commission siège à Ouagadougou.</div>
<h4>3. La CEDEAO</h4>
<p>La <b>Communauté économique des États de l'Afrique de l'Ouest</b>, créée en 1975, vise la libre circulation des personnes et des marchandises. En 2025, le Burkina Faso, le Mali et le Niger l'ont quittée pour former l'Alliance des États du Sahel.</p>
<h4>4. Avantages et limites</h4>
<p>Un marché plus grand, plus d'échanges, une monnaie stable ; mais des écarts de développement entre pays et des obstacles qui persistent (tracasseries aux frontières).</p>
<div class="exo"><p>Citez deux éléments communs aux pays de l'UEMOA.</p>
<details><summary>Voir la correction</summary><p>La monnaie (franc CFA), la banque centrale (BCEAO), le tarif extérieur commun, la bourse régionale (BRVM).</p></details></div>`
],[
['La pêche appartient au secteur…',['primaire','secondaire','tertiaire','quaternaire'],0,'Exploitation des ressources naturelles.'],
['Un revenu de transfert est par exemple…',['un salaire','une pension de retraite','un dividende','un loyer'],1,'Il est versé par la redistribution.'],
['L\'autofinancement, c\'est financer avec…',['un crédit bancaire','ses propres ressources','des actions','des dons'],1,'Les bénéfices mis en réserve.'],
['Taux de couverture = ?',['Importations ÷ Exportations × 100','Exportations ÷ Importations × 100','Exportations − Importations','PIB ÷ population'],1,'Il mesure dans quelle proportion les exportations paient les importations.'],
['Combien de pays compte l\'UEMOA ?',['5','8','15','17'],1,'Huit pays, dont le Sénégal.'],
['La BRVM est…',['une banque centrale','la bourse régionale de l\'UEMOA','un impôt','une ONG'],1,'Bourse régionale des valeurs mobilières, à Abidjan.'],
['Un budget en déficit signifie que…',['les recettes dépassent les dépenses','les dépenses dépassent les recettes','l\'État n\'a pas de dette','les impôts augmentent'],1,'Solde négatif.'],
['Une obligation rapporte…',['un dividende','un intérêt','un salaire','un loyer'],1,'L\'obligation est un titre de créance.']
]);

add('Tle',['Croissance et développement','Le chômage et l\'emploi','L\'inflation','Les politiques économiques','La mondialisation','Le développement durable'],[
R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Distinguer croissance et développement</li><li>Calculer un taux de croissance</li><li>Connaître l'IDH</li></ul></div>
<h4>1. La croissance</h4>
<div class="def">La <b>croissance économique</b> est l'augmentation durable de la production d'un pays, mesurée par le PIB en volume (sans l'effet des prix).</div>
<div class="box">\[\text{Taux de croissance} = \frac{\text{PIB}_{n} - \text{PIB}_{n-1}}{\text{PIB}_{n-1}} \times 100\]</div>
<div class="ex">PIB : 18 000 puis 19 080 milliards F. Taux \(= \dfrac{1\,080}{18\,000} \times 100 = 6\,\%\).</div>
<p>On compare aussi le <b>PIB par habitant</b> \(= \dfrac{\text{PIB}}{\text{population}}\) : si la population augmente plus vite que le PIB, le niveau de vie moyen baisse.</p>
<h4>2. Le développement</h4>
<div class="def">Le <b>développement</b> est l'amélioration durable du bien-être de toute la population : santé, éducation, niveau de vie, accès à l'eau et à l'électricité.</div>
<div class="box">L'<b>indice de développement humain</b> (IDH, PNUD) combine trois dimensions : santé (espérance de vie), éducation (années de scolarisation) et niveau de vie (revenu par habitant). Il va de 0 à 1.</div>
<div class="warn">La croissance est nécessaire mais ne suffit pas : un pays peut avoir de la croissance sans que la pauvreté recule, si la richesse est mal répartie.</div>
<div class="exo"><p>Le PIB augmente de 4 % et la population de 3 %. Le PIB par habitant augmente-t-il ?</p>
<details><summary>Voir la correction</summary><p>Oui, d'environ 1 % (\(1{,}04 \div 1{,}03 \approx 1{,}0097\)).</p></details></div>`,
R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Définir le chômage et le sous-emploi</li><li>Calculer un taux de chômage</li><li>Connaître les causes et les remèdes</li></ul></div>
<h4>1. Définitions</h4>
<div class="def">La <b>population active</b> regroupe les personnes qui ont un emploi et celles qui en cherchent. Un <b>chômeur</b> est une personne sans emploi, disponible et qui en cherche activement.</div>
<div class="box">\[\text{Taux de chômage} = \frac{\text{Chômeurs}}{\text{Population active}} \times 100\]</div>
<div class="ex">Population active 5 000 000 ; chômeurs 1 000 000 : taux de 20 %.</div>
<p>Le <b>sous-emploi</b> concerne ceux qui travaillent moins qu'ils le souhaitent ou dans des emplois précaires : il est très répandu dans le secteur informel.</p>
<h4>2. Les causes</h4>
<ul><li>Croissance insuffisante pour absorber l'arrivée des jeunes sur le marché du travail.</li><li>Inadéquation entre formation et besoins des entreprises.</li><li>Progrès technique qui remplace certains emplois.</li><li>Exode rural vers les villes.</li></ul>
<h4>3. Les remèdes</h4>
<p>Relancer l'activité, développer la formation professionnelle, soutenir l'entrepreneuriat des jeunes et des femmes (financements publics dédiés), encourager l'agriculture moderne.</p>
<div class="exo"><p>Population active 800 000, actifs occupés 680 000. Taux de chômage ?</p>
<details><summary>Voir la correction</summary><p>Chômeurs : 120 000 ; taux \(= 15\,\%\).</p></details></div>`,
R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Définir et mesurer l'inflation</li><li>Connaître ses causes et ses conséquences</li></ul></div>
<h4>1. Définition et mesure</h4>
<div class="def">L'<b>inflation</b> est une hausse générale et durable des prix. Elle est mesurée par l'<b>indice des prix à la consommation</b> (IPC), calculé au Sénégal par l'ANSD.</div>
<div class="box">\[\text{Taux d'inflation} = \frac{\text{IPC}_{n} - \text{IPC}_{n-1}}{\text{IPC}_{n-1}} \times 100\]</div>
<div class="ex">IPC 104 puis 109,2 : taux \(= \dfrac{5{,}2}{104} \times 100 = 5\,\%\).</div>
<h4>2. Les causes</h4>
<ul><li><b>Par la demande</b> : la demande dépasse la capacité de production.</li><li><b>Par les coûts</b> : hausse du prix du pétrole, des matières importées, des salaires.</li><li><b>Monétaire</b> : trop de monnaie en circulation.</li><li><b>Importée</b> : hausse des prix mondiaux (riz, blé, huile).</li></ul>
<h4>3. Les conséquences</h4>
<p>Baisse du <b>pouvoir d'achat</b> si les revenus n'augmentent pas autant que les prix ; perte de compétitivité ; l'épargne perd de sa valeur. La BCEAO vise une inflation modérée dans l'UEMOA.</p>
<div class="box">La <b>déflation</b> est l'inverse : une baisse générale et durable des prix, qui peut aussi être dangereuse (les achats sont reportés).</div>
<div class="exo"><p>Un salaire augmente de 3 % et les prix de 5 %. Le pouvoir d'achat augmente-t-il ?</p>
<details><summary>Voir la correction</summary><p>Non, il baisse d'environ 2 % (\(1{,}03 \div 1{,}05 \approx 0{,}981\)).</p></details></div>`,
R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Connaître les objectifs de la politique économique</li><li>Distinguer politique budgétaire et monétaire</li></ul></div>
<h4>1. Les objectifs</h4>
<p>On les résume souvent par le « carré magique » de Kaldor : <b>croissance</b> forte, <b>plein-emploi</b>, <b>stabilité des prix</b>, <b>équilibre extérieur</b>. Ces objectifs sont difficiles à atteindre en même temps.</p>
<h4>2. La politique budgétaire</h4>
<p>Menée par l'État avec les dépenses et les impôts. Une politique de <b>relance</b> augmente les dépenses ou baisse les impôts pour soutenir la demande (idée de Keynes) ; une politique de <b>rigueur</b> réduit le déficit.</p>
<h4>3. La politique monétaire</h4>
<p>Dans l'UEMOA, elle est menée par la <b>BCEAO</b>, pas par chaque État. Elle agit sur les <b>taux d'intérêt directeurs</b> : les baisser rend le crédit moins cher et stimule l'activité ; les relever freine l'inflation.</p>
<h4>4. Les politiques structurelles</h4>
<p>Actions de long terme : infrastructures, formation, énergie, réformes pour améliorer l'environnement des affaires. Le Sénégal les inscrit dans ses plans de développement nationaux.</p>
<div class="exo"><p>La BCEAO relève ses taux directeurs. Quel objectif poursuit-elle probablement ?</p>
<details><summary>Voir la correction</summary><p>Lutter contre l'inflation, en rendant le crédit plus cher pour freiner la demande.</p></details></div>`,
R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Définir la mondialisation</li><li>Identifier ses acteurs</li><li>Évaluer ses effets sur les pays africains</li></ul></div>
<h4>1. Définition</h4>
<div class="def">La <b>mondialisation</b> est l'intensification des échanges de biens, de services, de capitaux, d'informations et de personnes à l'échelle de la planète.</div>
<h4>2. Les facteurs</h4>
<p>Baisse des coûts de transport (conteneurs), révolution numérique (internet, téléphone mobile), libéralisation des échanges (OMC).</p>
<h4>3. Les acteurs</h4>
<p>Les <b>firmes multinationales</b>, les États, les organisations internationales (OMC, FMI, Banque mondiale) et les diasporas.</p>
<h4>4. Effets</h4>
<table><tr><th>Opportunités</th><th>Risques</th></tr><tr><td>Investissements étrangers, nouvelles technologies, débouchés à l'export</td><td>Concurrence des produits importés, dépendance aux prix mondiaux, fuite des cerveaux</td></tr></table>
<div class="exo"><p>Citez un exemple de mondialisation dans la vie quotidienne au Sénégal.</p>
<details><summary>Voir la correction</summary><p>Smartphones fabriqués en Asie, transferts d'argent de la diaspora, riz importé, services numériques internationaux.</p></details></div>`,
R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Définir le développement durable</li><li>Identifier les enjeux environnementaux au Sénégal</li></ul></div>
<h4>1. Définition</h4>
<div class="def">Le <b>développement durable</b> est un développement qui répond aux besoins du présent sans compromettre la capacité des générations futures à répondre aux leurs (rapport Brundtland, 1987).</div>
<p>Il repose sur trois piliers : <b>économique</b> (créer de la richesse), <b>social</b> (réduire la pauvreté et les inégalités) et <b>environnemental</b> (préserver les ressources).</p>
<h4>2. Les enjeux au Sénégal</h4>
<ul><li>Érosion côtière et avancée de la mer (Saint-Louis, Rufisque).</li><li>Surpêche qui réduit les ressources halieutiques.</li><li>Désertification et dégradation des sols ; projet de la Grande Muraille verte.</li><li>Déchets plastiques, notamment dans les villes.</li><li>Exploitation du pétrole et du gaz à concilier avec l'environnement.</li></ul>
<h4>3. Les réponses</h4>
<p>Énergies renouvelables (centrales solaires, parc éolien de Taïba Ndiaye), lois contre certains plastiques, reboisement, Objectifs de développement durable (ODD) de l'ONU à l'horizon 2030.</p>
<div class="exo"><p>Citez les trois piliers du développement durable.</p>
<details><summary>Voir la correction</summary><p>Économique, social, environnemental.</p></details></div>`
],[
['Taux de croissance si le PIB passe de 200 à 210 :',['5 %','10 %','2,1 %','4,8 %'],0,'10 ÷ 200 × 100 = 5 %.'],
['L\'IDH prend en compte…',['santé, éducation, revenu','PIB seulement','exportations','inflation et chômage'],0,'Trois dimensions du développement humain.'],
['Taux de chômage = ?',['Chômeurs ÷ population totale','Chômeurs ÷ population active × 100','Actifs ÷ chômeurs','Emplois ÷ population'],1,'On rapporte aux actifs.'],
['L\'inflation est…',['une baisse des prix','une hausse générale et durable des prix','une hausse du PIB','un impôt'],1,'Mesurée par l\'IPC.'],
['Dans l\'UEMOA, la politique monétaire est menée par…',['chaque gouvernement','la BCEAO','le FMI','la BRVM'],1,'La BCEAO fixe les taux directeurs.'],
['Une politique de relance budgétaire consiste à…',['augmenter les dépenses publiques','relever les taux d\'intérêt','supprimer la monnaie','réduire les salaires'],0,'Soutien à la demande (Keynes).'],
['Le développement durable a été défini par…',['le rapport Brundtland','Adam Smith','la BCEAO','Ricardo'],0,'Rapport Brundtland, 1987.'],
['Le « carré magique » comprend…',['croissance, emploi, prix, équilibre extérieur','impôts, dépenses, dette, TVA','actions, obligations, banques, bourse','primaire, secondaire, tertiaire, informel'],0,'Les quatre grands objectifs selon Kaldor.']
]);

(window.SJ_CONTENT=window.SJ_CONTENT||[]).push(D);
})();
