/* Sunu Jàng — Histoire-Géographie 3e (BFEM) : programme officiel du Sénégal.
   Histoire : 5 parties (révolution industrielle → décolonisation). Géographie : 4 chapitres (la Terre).
   Textes rédigés pour Sunu Jàng. */
(function(){
const D={override:true,chapters:{},lessons:{},bank:{}};
const K='3e|Histoire-Géo';
const O=t=>`<div class="obj"><b>Dans cette leçon</b><ul>${t.map(x=>`<li>${x}</li>`).join('')}</ul></div>`;
const X=(q,a)=>`<div class="exo"><p><b>À toi :</b> ${q}</p><details><summary>Voir la correction</summary><p>${a}</p></details></div>`;
const T=(h,rows)=>`<table>${h?`<tr>${h.map(c=>`<th>${c}</th>`).join('')}</tr>`:''}${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const DEF=t=>`<div class="def">${t}</div>`, BOX=t=>`<div class="box">${t}</div>`, UL=a=>`<ul>${a.map(x=>`<li>${x}</li>`).join('')}</ul>`;
const L=[];const add=(t,h)=>L.push([t,h]);

/* ======================= HISTOIRE ======================= */
add("Histoire 1 · Les découvertes scientifiques et les mutations économiques",
O(['Expliquer les causes de la révolution industrielle','Citer les grandes inventions','Décrire les mutations économiques'])+
`<p>Au <b>XIX<sup>e</sup> siècle</b>, l'Europe puis les États-Unis connaissent une <b>deuxième révolution industrielle</b>, fondée sur de nouvelles énergies (électricité, pétrole) et sur les progrès des sciences.</p>
<h4>1. Les causes</h4>`+UL(['<b>Accumulation de capitaux</b> : profits du commerce (dont la traite atlantique), développement des banques.','<b>Nouvelles énergies</b> : charbon, puis pétrole et électricité.','<b>Rôle des États</b> : universités, laboratoires, aides aux chercheurs.','<b>Croissance démographique</b> : main-d\'œuvre nombreuse et consommateurs.'])+
`<h4>2. Les grandes découvertes</h4>`+T(['Domaine','Savant / inventeur','Découverte'],[['Physique','Volta (1800)','pile électrique'],['Physique','Faraday (1831)','induction électromagnétique'],['Physique','Bell (1876) · Edison (1879)','téléphone · lampe électrique'],['Physique','Röntgen (1895)','rayons X'],['Chimie','Mendeleïev (1869)','classification des éléments'],['Médecine','Pasteur (1885)','vaccin contre la rage'],['Industrie','Nobel (1867) · Benz (1886)','dynamite · automobile à moteur à essence']])+
`<h4>3. Les mutations économiques</h4>`+UL(['<b>Énergies</b> : pétrole exploité aux États-Unis (Pennsylvanie, 1859), électricité dans les villes.','<b>Agriculture</b> : machines (moissonneuse de McCormick, 1834), engrais chimiques → meilleurs rendements.','<b>Industrie</b> : chimie, électricité, automobile, sidérurgie ; production en série.','<b>Transports</b> : chemin de fer (1<sup>re</sup> ligne en Angleterre, 1825), bateaux à vapeur, canal de <b>Suez</b> (1869), canal de <b>Panama</b> (1914).','<b>Échanges</b> : le commerce mondial se multiplie.'])+
X("Cite trois causes de la révolution industrielle.","L'accumulation des capitaux, l'utilisation de nouvelles sources d'énergie (charbon, pétrole, électricité) et la croissance démographique (on peut aussi citer le rôle des États)."));

add("Histoire 2 · Le développement du capitalisme et les mutations sociales",
O(['Définir le capitalisme','Expliquer la concentration des entreprises','Décrire les nouvelles classes sociales'])+
DEF('Le <b>capitalisme</b> est un système économique fondé sur la <b>propriété privée des moyens de production</b>, la libre entreprise et la recherche du <b>profit</b>.')+
`<h4>1. Les structures du capitalisme</h4>`+UL(['<b>Sociétés anonymes</b> : le capital est divisé en <b>actions</b> vendues au public.','<b>Banques</b> : elles financent les entreprises.','<b>Bourse</b> : lieu où s\'achètent et se vendent les actions (Londres, Paris, New York).'])+
`<h4>2. La concentration des entreprises</h4>`+T(['Forme','Définition'],[['Concentration horizontale','union d\'entreprises qui font le même produit'],['Concentration verticale','une entreprise contrôle toutes les étapes, de la matière première au produit fini'],['Cartel','entente entre entreprises indépendantes pour fixer les prix'],['Trust (États-Unis)','grand groupe dominant un secteur : Standard Oil de Rockefeller'],['Konzern (Allemagne) · Zaibatsu (Japon)','grands groupes familiaux : Krupp · Mitsubishi']])+
`<h4>3. L'organisation du travail</h4><p><b>Taylorisme</b> : division du travail en tâches simples et chronométrées. <b>Fordisme</b> : travail à la chaîne (usines Ford, 1913) et production en série.</p>
<h4>4. Les mutations sociales</h4>`+UL(['<b>Bourgeoisie</b> : propriétaires des usines, banquiers ; riche et puissante.','<b>Prolétariat</b> : ouvriers qui n\'ont que leur force de travail ; longues journées, bas salaires, travail des enfants.','<b>Exode rural</b> et croissance des villes ; quartiers ouvriers insalubres.'])+
X("Quelle est la différence entre un cartel et un trust ?","Dans un cartel, les entreprises restent indépendantes mais s'entendent sur les prix. Dans un trust, elles sont réunies sous la direction d'un seul grand groupe."));

add("Histoire 3 · Les doctrines sociales : syndicalisme et socialisme",
O(['Expliquer la naissance du mouvement ouvrier','Distinguer les doctrines socialistes'])+
`<p>La misère ouvrière provoque des réactions : grèves, création de syndicats et de nouvelles idées pour changer la société.</p>
<h4>1. Le syndicalisme</h4>`+DEF('Un <b>syndicat</b> est une association de travailleurs qui défend leurs intérêts (salaires, horaires, conditions de travail).')+UL(['Grande-Bretagne : <b>trade unions</b>, autorisées dès 1824.','France : syndicats autorisés en <b>1884</b> ; création de la <b>CGT</b> en 1895.','Moyens d\'action : grève, manifestation, négociation.'])+
`<h4>2. Les doctrines socialistes</h4>`+T(['Doctrine','Penseurs','Idées'],[['Socialisme utopique','Saint-Simon, Fourier, Owen, Louis Blanc','sociétés idéales, coopératives ; l\'État doit organiser le travail'],['Socialisme scientifique (marxisme)','Karl Marx et Friedrich Engels : <i>Manifeste du parti communiste</i> (1848), <i>Le Capital</i> (1867)','lutte des classes ; révolution du prolétariat ; propriété collective'],['Anarchisme','Proudhon, Bakounine','suppression de l\'État'],['Doctrine sociale de l\'Église','pape Léon XIII : encyclique <i>Rerum Novarum</i> (1891)','justice sociale, juste salaire, refus de la lutte des classes']])+
BOX('Les ouvriers s\'unissent au niveau international : <b>1<sup>re</sup> Internationale</b> (Londres, 1864), <b>2<sup>e</sup> Internationale</b> (1889).')+
X("Qui a écrit le Manifeste du parti communiste et en quelle année ?","Karl Marx et Friedrich Engels, en 1848."));

add("Histoire 4 · Méthode : la dissertation historique",
O(['Analyser un sujet','Construire introduction, développement et conclusion'])+
`<h4>1. Analyser le sujet</h4>`+UL(['Souligne les <b>mots-clés</b>, les <b>dates</b> et les <b>lieux</b>.','Définis les termes importants.','Reformule la consigne : expliquer, décrire, montrer, comparer…'])+
`<h4>2. L'introduction (3 parties)</h4>`+UL(['<b>Présenter</b> le sujet (contexte, dates).','<b>Poser la problématique</b> (une question).','<b>Annoncer le plan</b>.'])+
`<h4>3. Le développement</h4><p>2 ou 3 parties. Chaque paragraphe : <b>une idée + une explication + un exemple</b> (date, nom, chiffre).</p>
<h4>4. La conclusion</h4><p><b>Bilan</b> qui répond à la problématique + <b>ouverture</b> sur un sujet voisin.</p>`+
BOX('Exemple de plan pour « Les causes et les conséquences de la Première Guerre mondiale » : I. Les causes — II. Le déroulement (rapide) — III. Les conséquences.')+
X("Quelles sont les trois parties d'une introduction ?","Présentation du sujet, problématique, annonce du plan."));

add("Histoire 5 · Les missions et les explorations en Afrique",
O(['Expliquer les buts des explorations','Citer les grands explorateurs et missionnaires'])+
`<p>Au XIX<sup>e</sup> siècle, l'intérieur de l'Afrique est encore mal connu des Européens. Explorateurs et missionnaires préparent, souvent sans le vouloir, la colonisation.</p>
<h4>1. Les motivations</h4>`+UL(['<b>Scientifiques</b> : connaître les fleuves (Niger, Nil, Congo), les peuples.','<b>Économiques</b> : trouver des matières premières et des marchés.','<b>Religieuses et « humanitaires »</b> : évangéliser, lutter contre l\'esclavage.','<b>Politiques</b> : préparer l\'occupation ; rôle des <b>sociétés de géographie</b>.'])+
`<h4>2. Les grands explorateurs</h4>`+T(['Explorateur','Exploration'],[['Mungo Park (Écosse)','le fleuve Niger (fin XVIII<sup>e</sup> – 1806)'],['René Caillié (France)','premier Européen à revenir de Tombouctou (1828)'],['Heinrich Barth (Allemagne)','le Sahara et le Soudan central'],['David Livingstone (GB)','le Zambèze, les chutes Victoria'],['Henry Stanley','retrouve Livingstone (1871), descend le Congo au service de Léopold II'],['Savorgnan de Brazza (France)','le Congo (Brazzaville)']])+
`<h4>3. Les missions religieuses</h4><p>Les missionnaires (Spiritains, <b>Pères Blancs</b> du cardinal Lavigerie…) ouvrent des écoles et des dispensaires et diffusent le christianisme.</p>
<h4>4. Conséquences</h4><p>Meilleure connaissance de l'Afrique en Europe, mais aussi signature de <b>traités</b> avec des chefs africains qui servent ensuite à justifier la conquête.</p>`+
X("Pourquoi dit-on que les explorations ont préparé la colonisation ?","Les explorateurs ont fait connaître les routes, les ressources et les peuples, et ont souvent signé des traités avec les chefs locaux, utilisés ensuite par les puissances européennes pour revendiquer ces territoires."));

add("Histoire 6 · Les rivalités coloniales : le congrès de Berlin et ses conséquences",
O(['Expliquer les causes du congrès de Berlin','Connaître ses décisions et ses conséquences'])+
`<h4>1. Le contexte</h4><p>Les puissances européennes (France, Grande-Bretagne, Allemagne, Portugal, Belgique de Léopold II…) se disputent l'Afrique, surtout le bassin du <b>Congo</b>. Pour éviter une guerre, le chancelier allemand <b>Bismarck</b> réunit une conférence.</p>`+
DEF('Le <b>congrès (conférence) de Berlin</b> se tient du <b>15 novembre 1884 au 26 février 1885</b> et réunit 14 États. Aucun Africain n\'y est invité.')+
`<h4>2. Les décisions (Acte général de Berlin)</h4>`+UL(['Liberté de navigation et de commerce sur le <b>Congo</b> et le <b>Niger</b>.','Pour posséder une côte, il faut l\'<b>occuper effectivement</b> et le <b>notifier</b> aux autres puissances.','Reconnaissance de l\'État indépendant du Congo, propriété de <b>Léopold II</b>.'])+
`<h4>3. Les conséquences</h4>`+UL(['« <b>Course au clocher</b> » : chaque puissance se dépêche d\'occuper l\'intérieur.','Conflits entre Européens : crise de <b>Fachoda</b> (1898, France / Grande-Bretagne), crises marocaines (1905, 1911).','Frontières tracées sans tenir compte des peuples africains.','En 1914, presque toute l\'Afrique est colonisée, sauf l\'<b>Éthiopie</b> et le <b>Liberia</b>.'])+
X("Quels pays africains restent indépendants en 1914 ?","L'Éthiopie et le Liberia."));

add("Histoire 7 · Les résistances africaines : formes, exemples, bilan",
O(['Distinguer les formes de résistance','Citer des résistants','Faire le bilan'])+
`<h4>1. La résistance armée</h4>`+T(['Résistant','Territoire','Fait marquant'],[['Lat Dior Ngoné Latyr Diop','Cayor (Sénégal)','refuse le chemin de fer Dakar–Saint-Louis ; tué à Dékheulé (1886)'],['Alboury Ndiaye','Djolof','combat les Français puis s\'exile'],['Mamadou Lamine Dramé','Haut-Sénégal','mort en 1887'],['Samory Touré','empire du Wassoulou','lutte près de 20 ans ; capturé en 1898, exilé au Gabon'],['Béhanzin','Dahomey (Bénin)','vaincu en 1894'],['Ménélik II','Éthiopie','bat les Italiens à <b>Adoua</b> (1896)']])+
`<h4>2. La résistance pacifique</h4>`+UL(['<b>Cheikh Ahmadou Bamba</b> : refus de l\'assimilation par la foi et le travail ; exilé au Gabon (1895–1902) puis en Mauritanie.','<b>El Hadji Malick Sy</b> : résistance par l\'enseignement religieux à Tivaouane.','Refus de l\'impôt, du travail forcé, fuite dans la brousse, migrations.'])+
`<h4>3. Le bilan</h4>`+UL(['<b>Échec militaire</b> : armes modernes européennes, divisions entre royaumes africains, ruse des traités.','Mais naissance d\'une <b>conscience nationale</b> : ces héros inspireront les luttes pour l\'indépendance.'])+
X("Pourquoi les résistances armées ont-elles échoué ?","À cause de la supériorité de l'armement européen, des divisions entre Africains et de la politique des traités qui opposait les chefs entre eux."));

add("Histoire 8 · Les systèmes coloniaux français et britannique",
O(['Comparer administration directe et indirecte','Connaître l\'AOF et l\'AEF'])+
T(['','Système français','Système britannique'],[['Principe','<b>administration directe</b>, très centralisée','<b>administration indirecte</b> (<i>indirect rule</i>)'],['Rôle des chefs','chefs traditionnels réduits au rôle d\'auxiliaires','chefs traditionnels gardés pour gouverner (Lugard au Nigeria)'],['Politique','<b>assimilation</b> : faire des Africains des « Français »','respect relatif des coutumes, développement séparé'],['Organisation','fédérations : <b>AOF</b> (1895, capitale Dakar en 1902) et <b>AEF</b> (1910, capitale Brazzaville)','colonies séparées : Nigeria, Gold Coast, Gambie, Sierra Leone…']])+
`<h4>La hiérarchie en AOF</h4><p>Gouverneur général (Dakar) → lieutenants-gouverneurs (chaque colonie) → commandants de cercle → chefs de canton → chefs de village.</p>
<h4>Les populations</h4>`+UL(['Les <b>citoyens</b> des <b>Quatre Communes</b> du Sénégal (Saint-Louis, Gorée, Rufisque, Dakar) votent et élisent un député.','Les <b>sujets</b> sont soumis au <b>code de l\'indigénat</b> : punitions sans jugement, <b>travail forcé</b>, impôt de capitation.'])+
X("Qu'est-ce que l'indirect rule ?","C'est le système britannique d'administration indirecte : les Britanniques gouvernent en s'appuyant sur les chefs traditionnels africains."));

add("Histoire 9 · L'exploitation économique des colonies",
O(['Expliquer l\'économie de traite','Mesurer les conséquences de la colonisation'])+
DEF('L\'<b>économie de traite</b> : la colonie produit des matières premières (arachide, coton, cacao…) exportées vers la métropole, et achète des produits fabriqués européens.')+
`<h4>1. Les moyens</h4>`+UL(['<b>Cultures de rente</b> : arachide au Sénégal, cacao en Gold Coast et en Côte d\'Ivoire, coton au Soudan français.','<b>Infrastructures</b> : chemin de fer Dakar–Saint-Louis (1885), Dakar–Niger (achevé en 1924), ports (Dakar).','<b>Maisons de commerce</b> : Maurel et Prom, CFAO, SCOA.','<b>Impôt</b> et <b>travail forcé</b> obligent les paysans à produire.'])+
`<h4>2. Les conséquences</h4>`+T(['Négatives','Positives (limitées)'],[['monoculture, recul des cultures vivrières, famines','routes, ports, chemins de fer'],['travail forcé, exode, déstructuration des sociétés','écoles, hôpitaux, lutte contre certaines maladies'],['économie dépendante de l\'Europe','naissance d\'une élite instruite']])+
X("Pourquoi parle-t-on de monoculture de l'arachide au Sénégal ?","Parce que la colonisation a poussé les paysans à cultiver presque uniquement l'arachide pour l'exportation, au détriment des cultures vivrières comme le mil."));

add("Histoire 10 · L'impérialisme japonais",
O(['Expliquer la modernisation du Japon','Retracer son expansion'])+
`<h4>1. L'ère Meiji (1868–1912)</h4><p>L'empereur <b>Mutsuhito</b> modernise le pays en copiant l'Occident : industrie, armée, école obligatoire, chemins de fer. Les <b>zaibatsu</b> (Mitsubishi, Mitsui) dominent l'économie.</p>
<h4>2. Les causes de l'expansion</h4>`+UL(['Manque de matières premières (fer, charbon, pétrole) et de terres.','Forte croissance démographique.','Nationalisme et puissance militaire.'])+
`<h4>3. Les étapes</h4>`+T(['Date','Événement'],[['1894–1895','guerre contre la Chine ; traité de <b>Shimonoseki</b> : le Japon obtient Taïwan'],['1904–1905','guerre contre la Russie ; victoire navale de <b>Tsushima</b> ; traité de Portsmouth'],['1910','annexion de la <b>Corée</b>'],['1931–1932','conquête de la <b>Mandchourie</b> (État du Mandchoukouo)'],['1937','guerre contre la Chine']])+
BOX('La victoire de 1905 est la première victoire d\'un pays asiatique sur une grande puissance européenne.')+
X("Quel traité met fin à la guerre sino-japonaise et que gagne le Japon ?","Le traité de Shimonoseki (1895) : le Japon obtient notamment Taïwan."));

add("Histoire 11 · L'impérialisme européen en Asie",
O(['Connaître la colonisation de l\'Inde et de l\'Indochine','Expliquer la mise sous tutelle de la Chine'])+
`<h4>1. L'Inde britannique</h4><p>D'abord contrôlée par la <b>Compagnie anglaise des Indes orientales</b>. Après la révolte des <b>cipayes</b> (1857), l'Inde passe sous l'autorité directe de la Couronne ; la reine Victoria devient impératrice des Indes (1877).</p>
<h4>2. L'Indochine française</h4><p>Conquête progressive (Cochinchine, Annam, Tonkin, Cambodge, Laos) ; création de l'<b>Union indochinoise</b> en 1887.</p>
<h4>3. La Chine « dépecée »</h4>`+UL(['<b>Guerres de l\'opium</b> (1839–1842 ; 1856–1860) : la Chine doit ouvrir ses ports.','<b>Traités inégaux</b> : traité de Nankin (1842), Hong Kong cédé à la Grande-Bretagne.','<b>Concessions</b> étrangères dans les ports ; zones d\'influence.','Réaction : révolte des <b>Boxers</b> (1900), écrasée par les puissances étrangères.'])+
BOX('Autres colonies : Indonésie (Pays-Bas), Philippines (Espagne puis États-Unis), Birmanie et Malaisie (Grande-Bretagne).')+
X("Qu'appelle-t-on les traités inégaux ?","Ce sont les traités imposés à la Chine par les puissances étrangères au XIX<sup>e</sup> siècle (comme le traité de Nankin, 1842) : ouverture de ports, cessions de territoires, avantages commerciaux, sans contrepartie."));

add("Histoire 12 · L'impérialisme américain",
O(['Expliquer les bases de l\'impérialisme des États-Unis','Retracer son expansion'])+
`<h4>1. Les bases</h4>`+UL(['<b>Doctrine Monroe</b> (1823) : « L\'Amérique aux Américains » ; refus de l\'intervention européenne.','Puissance industrielle, besoin de marchés et de matières premières.'])+
`<h4>2. L'expansion</h4>`+T(['Date','Événement'],[['1867','achat de l\'<b>Alaska</b> à la Russie'],['1898','guerre contre l\'Espagne : contrôle de <b>Cuba</b>, de <b>Porto Rico</b>, des <b>Philippines</b> et de Guam'],['1898','annexion d\'<b>Hawaï</b>'],['1903–1914','construction du canal de <b>Panama</b>']])+
`<h4>3. Les méthodes</h4>`+UL(['« <b>Big stick</b> » (gros bâton) de Theodore Roosevelt : interventions militaires en Amérique centrale.','« <b>Diplomatie du dollar</b> » : domination par les investissements et les prêts.'])+
X("Que dit la doctrine Monroe ?","Proclamée en 1823, elle affirme « l'Amérique aux Américains » : les Européens ne doivent plus intervenir sur le continent américain."));

add("Histoire 13 · Les révolutions chinoises de Sun Yat-sen à Mao Zedong",
O(['Retracer l\'histoire de la Chine de 1911 à 1949'])+
T(['Date','Événement'],[['1911','révolution : chute de l\'empire des Qing'],['1912','proclamation de la <b>République</b> ; Sun Yat-sen (Sun Wen) fonde le <b>Guomindang</b> (parti nationaliste)'],['1919','mouvement du <b>4 mai</b> contre l\'impérialisme étranger'],['1921','création du <b>Parti communiste chinois</b>'],['1927','Tchang Kaï-chek rompt avec les communistes : guerre civile'],['1934–1935','<b>Longue Marche</b> des communistes (environ 12 000 km) ; Mao Zedong devient leur chef'],['1937–1945','guerre contre le Japon'],['1946–1949','reprise de la guerre civile ; victoire des communistes'],['1<sup>er</sup> octobre 1949','Mao proclame la <b>République populaire de Chine</b> ; Tchang se réfugie à Taïwan']])+
BOX('Les « trois principes du peuple » de Sun Yat-sen : nationalisme, démocratie, bien-être du peuple.')+
X("Qu'est-ce que la Longue Marche ?","C'est la retraite de l'armée communiste chinoise (1934–1935), poursuivie par le Guomindang, sur environ 12 000 km ; Mao Zedong s'y impose comme chef."));

add("Histoire 14 · La Première Guerre mondiale (1914–1918)",
O(['Expliquer les causes','Retracer les phases','Mesurer les conséquences et le rôle de l\'Afrique'])+
`<h4>1. Les causes</h4>`+UL(['<b>Rivalités</b> économiques et coloniales entre puissances.','<b>Nationalismes</b> (Alsace-Lorraine, Balkans).','Deux systèmes d\'<b>alliances</b> : Triple Alliance (Allemagne, Autriche-Hongrie, Italie) / Triple Entente (France, Royaume-Uni, Russie).','<b>Étincelle</b> : assassinat de l\'archiduc François-Ferdinand à <b>Sarajevo</b> le <b>28 juin 1914</b>.'])+
`<h4>2. Les phases</h4>`+T(['Période','Caractéristiques'],[['1914','guerre de mouvement ; bataille de la <b>Marne</b>'],['1915–1917','guerre de position (tranchées) ; <b>Verdun</b> (1916)'],['1917','entrée en guerre des <b>États-Unis</b> ; la Russie se retire (révolution)'],['1918','offensives alliées ; <b>armistice du 11 novembre 1918</b>']])+
`<h4>3. L'Afrique dans la guerre</h4><p>Environ <b>200 000 tirailleurs</b> d'AOF sont mobilisés ; le député <b>Blaise Diagne</b> dirige le recrutement de 1918. Les colonies fournissent aussi vivres et matières premières.</p>
<h4>4. Les conséquences</h4>`+UL(['Environ <b>10 millions de morts</b>, des régions détruites.','<b>Traité de Versailles</b> (28 juin 1919) : l\'Allemagne, jugée responsable, perd ses colonies et paie des réparations.','Création de la <b>Société des Nations</b> (SDN, 1920).','Disparition des empires (austro-hongrois, ottoman, russe).'])+
X("Quel événement déclenche la Première Guerre mondiale ?","L'assassinat de l'archiduc héritier d'Autriche-Hongrie, François-Ferdinand, à Sarajevo le 28 juin 1914."));

add("Histoire 15 · La révolution russe et la consolidation du régime soviétique",
O(['Expliquer les causes de la révolution de 1917','Retracer la construction de l\'URSS'])+
`<h4>1. Les causes</h4>`+UL(['Pouvoir absolu du <b>tsar</b> Nicolas II.','Misère des <b>moujiks</b> (paysans, plus de 80 % de la population) et des ouvriers.','<b>Défaites</b> dans la Première Guerre mondiale, pénuries (pain).'])+
`<h4>2. Les deux révolutions de 1917</h4>`+T(['Date','Événement'],[['Février 1917','émeutes à Petrograd ; le tsar abdique ; gouvernement provisoire'],['Octobre 1917','les <b>bolcheviks</b> de <b>Lénine</b> prennent le pouvoir : « La paix, la terre, le pain »'],['Mars 1918','paix de <b>Brest-Litovsk</b> avec l\'Allemagne']])+
`<h4>3. La consolidation</h4>`+UL(['Guerre civile (1918–1921) entre <b>Rouges</b> (bolcheviks) et <b>Blancs</b> ; victoire des Rouges (Armée rouge de Trotski).','<b>NEP</b> (1921) : retour partiel au commerce privé.','Création de l\'<b>URSS</b> en 1922.','<b>Staline</b> (après 1924) : plans quinquennaux, <b>collectivisation</b> des terres (kolkhozes, sovkhozes), terreur et goulag.'])+
X("Qui dirige la révolution d'octobre 1917 ?","Lénine, chef des bolcheviks."));

add("Histoire 16 · La crise de 1929",
O(['Expliquer les causes du krach','Décrire ses conséquences dans le monde et en Afrique'])+
`<h4>1. Le krach</h4><p>Le <b>jeudi 24 octobre 1929</b> (« jeudi noir »), les actions s'effondrent à la Bourse de New York (<b>Wall Street</b>).</p>`+UL(['<b>Causes</b> : surproduction, spéculation, crédit trop facile.'])+
`<h4>2. La crise mondiale</h4>`+UL(['Faillites de banques et d\'entreprises, <b>chômage</b> massif (environ 13 millions aux États-Unis en 1932).','Les États-Unis rapatrient leurs capitaux : la crise touche l\'Europe.','Dans les colonies : chute du prix de l\'arachide, misère paysanne.'])+
`<h4>3. Les remèdes</h4><p>Aux États-Unis, le <b>New Deal</b> de Roosevelt (1933) : grands travaux, aides sociales, contrôle des banques. Ailleurs, la crise favorise la montée des dictatures.</p>`+
X("Pourquoi la crise de 1929 devient-elle mondiale ?","Parce que les États-Unis, première économie du monde, retirent leurs capitaux prêtés à l'Europe et achètent moins : le commerce mondial s'effondre."));

add("Histoire 17 · Les régimes totalitaires",
O(['Définir le totalitarisme','Comparer fascisme, nazisme et stalinisme'])+
DEF('Un régime <b>totalitaire</b> contrôle toute la vie des individus : parti unique, chef tout-puissant, propagande, police politique, terreur.')+
T(['Régime','Pays et chef','Idées'],[['Fascisme','Italie : <b>Mussolini</b> (marche sur Rome, 1922)','nationalisme, culte du chef, expansion'],['Nazisme','Allemagne : <b>Hitler</b> (chancelier en janvier 1933)','racisme, antisémitisme, « espace vital »'],['Stalinisme','URSS : <b>Staline</b>','communisme, culte de la personnalité, goulag']])+
BOX('Ces régimes, surtout l\'Allemagne nazie, conduisent le monde vers la Seconde Guerre mondiale.')+
X("Cite trois caractéristiques d'un régime totalitaire.","Un parti unique, un chef tout-puissant (culte de la personnalité), la propagande et la terreur (police politique, camps)."));

add("Histoire 18 · La Seconde Guerre mondiale (1939–1945)",
O(['Connaître les causes et les grandes phases','Expliquer le rôle de l\'Afrique et les conséquences'])+
`<h4>1. Les causes</h4>`+UL(['Politique d\'expansion de Hitler (Autriche, Tchécoslovaquie), du Japon et de l\'Italie.','Faiblesse de la SDN.','Invasion de la <b>Pologne</b> le <b>1<sup>er</sup> septembre 1939</b>.'])+
`<h4>2. Les grandes phases</h4>`+T(['Date','Événement'],[['1939–1941','victoires de l\'Axe ; défaite de la France (juin 1940) ; appel du général de Gaulle (18 juin)'],['1941','attaque de l\'URSS par l\'Allemagne ; attaque japonaise de <b>Pearl Harbor</b> : entrée en guerre des États-Unis'],['1942–1943','tournants : <b>Stalingrad</b>, El Alamein'],['6 juin 1944','débarquement allié en <b>Normandie</b>'],['8 mai 1945','capitulation de l\'Allemagne'],['Août 1945','bombes atomiques sur <b>Hiroshima</b> et <b>Nagasaki</b> ; capitulation du Japon (2 septembre)']])+
`<h4>3. L'Afrique dans la guerre</h4><p>Des milliers de <b>tirailleurs sénégalais</b> combattent ; l'Afrique fournit hommes et ressources. Le <b>1<sup>er</sup> décembre 1944</b>, des tirailleurs qui réclamaient leur solde sont tués au camp de <b>Thiaroye</b>.</p>
<h4>4. Les conséquences</h4>`+UL(['Plus de <b>50 millions de morts</b> ; génocide des Juifs (<b>Shoah</b>).','Création de l\'<b>ONU</b> (1945).','Le monde se divise entre États-Unis et URSS : la <b>guerre froide</b>.','Affaiblissement de l\'Europe : début de la décolonisation.'])+
X("Que s'est-il passé à Thiaroye le 1er décembre 1944 ?","Des tirailleurs sénégalais revenus de la guerre, qui réclamaient le paiement de leur solde, ont été tués par l'armée coloniale française."));

add("Histoire 19 · Méthode : le commentaire de document",
O(['Présenter un document','Expliquer et critiquer'])+
`<h4>1. Présenter le document</h4>`+UL(['<b>Nature</b> : texte, carte, tableau, image…','<b>Auteur</b>, <b>date</b>, <b>source</b>.','<b>Contexte</b> historique.','<b>Idée générale</b>.'])+
`<h4>2. Expliquer</h4><p>Suis les idées du document dans l'ordre ou par thèmes. <b>Cite</b> le document (entre guillemets) et <b>explique avec tes connaissances</b>.</p>
<h4>3. Critiquer (porter un jugement)</h4><p>Intérêt du document, limites (point de vue de l'auteur, oublis).</p>`+
BOX('Erreur à éviter : recopier ou paraphraser le document sans rien ajouter de ses connaissances.')+
X("Quels éléments faut-il donner pour présenter un document ?","Sa nature, son auteur, sa date, sa source, son contexte et son idée générale."));

add("Histoire 20 · La décolonisation : causes et formes",
O(['Expliquer les causes de la décolonisation','Distinguer décolonisation pacifique et violente'])+
DEF('La <b>décolonisation</b> est le processus par lequel les colonies accèdent à l\'indépendance.')+
`<h4>1. Les causes</h4>`+UL(['<b>Affaiblissement</b> des métropoles après 1945.','Rôle des <b>élites</b> formées à l\'école et des anciens combattants.','Montée des <b>nationalismes</b>, partis et syndicats.','Soutien de l\'<b>ONU</b>, des États-Unis et de l\'URSS ; exemple de l\'Asie.'])+
`<h4>2. Les formes</h4>`+T(['Pacifique (négociée)','Violente (guerre)'],[['Inde (1947, Gandhi : non-violence)','Indochine (défaite française de Dien Bien Phu, 1954)'],['Ghana (1957, Nkrumah)','Algérie (1954–1962)'],['Afrique de l\'Ouest française (1960)','Kenya (Mau-Mau), colonies portugaises (jusqu\'en 1974–1975)']])+
BOX('<b>1960</b> est appelée « l\'année de l\'Afrique » : 17 pays africains deviennent indépendants. La <b>Guinée</b> de Sékou Touré avait déjà choisi l\'indépendance en 1958 en votant « non » au référendum.')+
X("Cite un exemple de décolonisation pacifique et un exemple de décolonisation violente.","Pacifique : l'Inde (1947) ou le Sénégal (1960). Violente : l'Algérie (1954–1962) ou l'Indochine (1946–1954)."));

add("Histoire 21 · Le Sénégal : la vie politique de 1944 à 1962",
O(['Retracer les étapes vers l\'indépendance du Sénégal','Connaître les grands acteurs'])+
T(['Date','Événement'],[['1944','conférence de <b>Brazzaville</b> : de Gaulle promet des réformes ; massacre de <b>Thiaroye</b> (1<sup>er</sup> décembre)'],['1945','<b>Lamine Guèye</b> et <b>Léopold Sédar Senghor</b> élus députés à Paris'],['1946','loi <b>Lamine Guèye</b> : citoyenneté pour tous les habitants des colonies ; suppression de l\'indigénat et du travail forcé'],['1948','Senghor quitte la SFIO et fonde le <b>BDS</b> (Bloc démocratique sénégalais)'],['1956','<b>loi-cadre Defferre</b> : gouvernements locaux, suffrage universel'],['28 sept. 1958','référendum : le Sénégal vote « oui » à la Communauté française'],['1959','<b>Fédération du Mali</b> (Sénégal + Soudan français)'],['20 juin 1960','indépendance de la Fédération du Mali'],['20 août 1960','éclatement de la Fédération : le Sénégal devient indépendant seul'],['Septembre 1960','Senghor élu président de la République ; Mamadou Dia président du Conseil'],['Décembre 1962','crise politique entre Senghor et Mamadou Dia ; Dia est arrêté']])+
BOX('Le <b>4 avril</b> (accords de transfert des compétences, 1960) est devenu la fête nationale de l\'indépendance du Sénégal.')+
X("Que permet la loi Lamine Guèye de 1946 ?","Elle accorde la citoyenneté française à tous les habitants des colonies (et met fin au régime de l'indigénat)."));

add("Histoire 22 · Bandung et l'émergence du tiers-monde",
O(['Définir le tiers-monde','Expliquer l\'importance de Bandung et du non-alignement'])+
DEF('L\'expression <b>tiers-monde</b> (Alfred Sauvy, 1952) désigne les pays pauvres, souvent récemment décolonisés, qui ne veulent appartenir ni au bloc américain ni au bloc soviétique.')+
`<h4>1. La conférence de Bandung</h4><p>Du <b>18 au 24 avril 1955</b>, à Bandung (Indonésie), <b>29 pays</b> d'Asie et d'Afrique se réunissent autour de Sukarno, Nehru, Nasser et Zhou Enlai.</p>`+UL(['Condamnation du colonialisme et du racisme.','Droit des peuples à disposer d\'eux-mêmes.','Coexistence pacifique, coopération entre pays du Sud.'])+
`<h4>2. Le non-alignement</h4><p>Conférence de <b>Belgrade</b> (1961) : Tito, Nehru, Nasser fondent le <b>mouvement des non-alignés</b>, qui refuse de choisir entre les deux blocs de la guerre froide.</p>
<h4>3. Les difficultés</h4>`+UL(['Divisions entre pays du tiers-monde.','Pauvreté et dépendance économique.'])+
X("Quels pays et continents participent à la conférence de Bandung ?","29 pays d'Asie et d'Afrique, en avril 1955, en Indonésie."));

/* ======================= GÉOGRAPHIE ======================= */
add("Géographie 1 · La Terre, planète du système solaire",
O(['Situer la Terre dans le système solaire','Expliquer la rotation et la révolution','Comprendre l\'effet de serre'])+
T(['Repère','Valeur'],[['Planètes du système solaire','8 ; la Terre est la 3<sup>e</sup> à partir du Soleil'],['Superficie de la Terre','environ 510 millions de km², dont environ 71 % d\'eau'],['Circonférence à l\'équateur','environ 40 000 km'],['Distance Terre–Soleil','environ 150 millions de km (la lumière met environ 8 min 20 s)']])+
`<h4>1. Les mouvements de la Terre</h4>`+T(['Mouvement','Durée','Conséquences'],[['<b>Rotation</b> (sur elle-même, d\'ouest en est)','24 h','jour et nuit ; 24 fuseaux horaires de 15° ; déviation des vents (force de Coriolis)'],['<b>Révolution</b> (autour du Soleil)','365 jours ¼','saisons ; inégalité des jours et des nuits']])+
UL(['<b>Équinoxes</b> (vers le 21 mars et le 23 septembre) : jour = nuit partout.','<b>Solstice de juin</b> (vers le 21 juin) : jour le plus long dans l\'hémisphère Nord.','<b>Solstice de décembre</b> (vers le 21 décembre) : nuit la plus longue dans l\'hémisphère Nord.'])+
`<h4>2. L'atmosphère et l'effet de serre</h4><p>Couches : troposphère, stratosphère (couche d'<b>ozone</b>, qui filtre les rayons ultraviolets), mésosphère, thermosphère.</p>`+
DEF('L\'<b>effet de serre</b> est un phénomène naturel : certains gaz (vapeur d\'eau, CO₂, méthane) retiennent la chaleur. Sans lui, la température moyenne serait d\'environ <b>–18 °C</b> ; grâce à lui, elle est d\'environ <b>+15 °C</b>.')+
X("Quelles sont les conséquences de la révolution de la Terre ?","La succession des saisons et l'inégalité de la durée des jours et des nuits au cours de l'année."));

add("Géographie 2 · Les ressources de la Terre et les équilibres naturels",
O(['Distinguer ressources renouvelables et non renouvelables','Expliquer les grands équilibres naturels'])+
T(['','Renouvelables','Non renouvelables'],[['Définition','se reconstituent naturellement à l\'échelle humaine','s\'épuisent : stocks limités'],['Énergies','solaire, éolienne, hydraulique, géothermique, biomasse','charbon, pétrole, gaz, uranium'],['Autres','forêts, eau, sols bien gérés, poissons','minerais (fer, phosphate, or…)']])+
`<h4>Les équilibres naturels</h4>`+UL(['<b>Écosystème</b> : ensemble formé par les êtres vivants (biocénose) et leur milieu (biotope).','<b>Chaîne alimentaire</b> : producteurs (plantes) → consommateurs (animaux) → décomposeurs.','<b>Cycle de l\'eau</b> : évaporation → condensation (nuages) → précipitations → ruissellement et infiltration → retour à la mer.','Les <b>forêts</b> absorbent le CO₂, produisent de l\'oxygène, protègent les sols et abritent la biodiversité.'])+
BOX('Au Sénégal : phosphates (Taïba), pétrole et gaz offshore (Sangomar, GTA), énergie solaire et éolienne (Taïba Ndiaye).')+
X("Décris le cycle de l'eau.","L'eau s'évapore sous l'effet du soleil, se condense en nuages, retombe en pluie, puis ruisselle vers les cours d'eau ou s'infiltre dans le sol avant de revenir à la mer."));

add("Géographie 3 · La surexploitation des ressources et ses conséquences",
O(['Montrer que les ressources sont surexploitées','Expliquer les conséquences'])+
`<h4>1. Les ressources non renouvelables</h4>`+UL(['<b>Charbon</b> : pollution, pluies acides.','<b>Hydrocarbures</b> : gaz à effet de serre, <b>marées noires</b> (naufrages de l\'<i>Erika</i> en 1999, du <i>Prestige</i> en 2002).','<b>Nucléaire</b> : déchets radioactifs, risques d\'accident (Tchernobyl 1986, Fukushima 2011).','<b>Minerais</b> : certains gisements risquent de s\'épuiser en quelques décennies.'])+
`<h4>2. Les ressources renouvelables</h4>`+UL(['<b>Surpêche</b> : la pêche mondiale est passée d\'environ 20 millions de tonnes en 1950 à environ 90 millions dans les années 1990 ; certaines espèces disparaissent (thon rouge, baleines). Au Sénégal, les pirogues doivent aller toujours plus loin.','<b>Déforestation</b> : environ 10 millions d\'hectares de forêts perdus chaque année dans le monde → érosion, désertification.','<b>Eau</b> : pollution par les déchets et les engrais, nappes surexploitées.'])+
`<h4>3. Les conséquences</h4>`+UL(['Épuisement des ressources, hausse des prix.','Perte de biodiversité.','Conflits pour l\'eau, la pêche, les terres.'])+
X("Qu'est-ce que la surpêche ? Donne une conséquence.","C'est le fait de pêcher plus de poissons que la mer ne peut en renouveler. Conséquence : disparition de certaines espèces et baisse des prises pour les pêcheurs."));

add("Géographie 4 · Les conséquences climatiques de l'activité humaine",
O(['Distinguer les types de pollution','Expliquer le réchauffement climatique et l\'aridité'])+
`<h4>1. La pollution</h4>`+T(['Type','Causes'],[['Atmosphérique (air)','gaz à effet de serre (CO₂, méthane), CFC, fumées d\'usines et de voitures'],['Hydrosphérique (eau)','déchets industriels, marées noires, plastiques'],['Lithosphérique (sols)','pesticides, engrais chimiques, déchets']])+
BOX('Les plus gros émetteurs de CO₂ sont la <b>Chine</b> (environ 30 % des émissions mondiales) et les <b>États-Unis</b> (environ 13 %).')+
`<h4>2. Le réchauffement climatique</h4>`+UL(['<b>Causes</b> : renforcement de l\'effet de serre par les activités humaines ; les <b>CFC</b> ont aussi détruit une partie de la couche d\'ozone.','<b>Conséquences</b> : hausse des températures, fonte des glaces, <b>élévation du niveau de la mer</b> (érosion côtière à Saint-Louis, Rufisque), sécheresses, inondations, cyclones.','<b>Solutions</b> : énergies propres, reboisement, transports moins polluants, accords internationaux (Accord de Paris, 2015).'])+
`<h4>3. L'aridité et la désertification</h4><p>L'<b>aridité</b> est le manque de pluies. Avec la déforestation et le surpâturage, elle provoque la <b>désertification</b> (Sahel). Réponse africaine : la <b>Grande Muraille verte</b>.</p>`+
X("Cite deux conséquences du réchauffement climatique au Sénégal.","L'érosion côtière due à la montée de la mer (Saint-Louis, Rufisque) et des sécheresses ou pluies irrégulières qui menacent l'agriculture."));

add("Géographie 5 · Les inégalités de développement",
O(['Définir le développement et l\'IDH','Comparer pays développés et pays en développement','Expliquer l\'échange inégal'])+
DEF('Le <b>développement</b> est l\'amélioration des conditions de vie d\'une population (alimentation, santé, éducation, logement). On le mesure avec l\'<b>IDH</b> (Indice de développement humain) du PNUD : espérance de vie, éducation, revenu. Il va de 0 à 1.')+
T(['Pays','IDH (PNUD, données 2022)','Niveau'],[['Norvège','environ 0,97','très élevé'],['Chine','environ 0,79','élevé'],['Sénégal','environ 0,52','faible']])+
T(['','Pays développés (Nord)','Pays en développement (Sud)'],[['Économie','industrie et services, hauts revenus','agriculture, revenus faibles, chômage'],['Population','faible croissance, espérance de vie 80 ans et plus','forte croissance, espérance de vie plus faible'],['Société','scolarisation et soins pour presque tous','analphabétisme, accès limité aux soins']])+
`<h4>Les rapports Nord-Sud</h4>`+UL(['<b>Détérioration des termes de l\'échange</b> : le Sud vend ses matières premières bon marché et achète cher les produits fabriqués.','<b>Dette</b> et aide au développement insuffisante.'])+
X("Que mesure l'IDH ?","Le niveau de développement humain d'un pays à partir de trois éléments : l'espérance de vie (santé), le niveau d'éducation et le revenu par habitant."));

add("Géographie 6 · Les systèmes économiques : capitalisme et socialisme",
O(['Comparer capitalisme et socialisme','Connaître les autres modèles'])+
T(['','Capitalisme','Socialisme'],[['Propriété','privée','collective (État)'],['Moteur','profit, concurrence, marché','plan décidé par l\'État'],['Théoricien','Adam Smith (1723–1790) : l\'État doit peu intervenir','Karl Marx ; Louis Blanc'],['Structures','entreprises, sociétés par actions, banques, bourse','kolkhozes, sovkhozes, combinats (URSS)'],['Exemples','États-Unis, pays d\'Europe de l\'Ouest','ex-URSS, Chine de Mao, Cuba']])+
`<h4>Évolution</h4>`+UL(['Le <b>socialisme soviétique</b> s\'effondre : réformes de <b>Gorbatchev</b> (perestroïka, 1985), fin de l\'URSS en 1991.','Le capitalisme domine le monde ; l\'<b>OMC</b> (1995) organise le commerce mondial.','Autres modèles : <b>pays émergents</b> (Chine, Inde, Brésil), pays pétroliers de l\'<b>OPEP</b>.'])+
X("Quelle est la différence principale entre capitalisme et socialisme ?","Le capitalisme repose sur la propriété privée et le profit ; le socialisme sur la propriété collective et la planification par l'État."));

add("Géographie 7 · La coopération bilatérale",
O(['Définir la coopération bilatérale','Donner des exemples avec le Sénégal'])+
DEF('La <b>coopération bilatérale</b> est une aide ou un partenariat entre <b>deux</b> États (ou entre un État et une organisation).')+
T(['Partenaire','Agence / exemples au Sénégal'],[['France','AFD (Agence française de développement) ; premier partenaire historique'],['États-Unis','USAID ; Millennium Challenge Account (électricité)'],['Japon','JICA : écoles, forages, quai de pêche, pont'],['Chine','Grand Théâtre national, autoroute Ila Touba, stades régionaux'],['Inde','usine d\'assemblage de bus à Thiès']])+
`<h4>Limites</h4>`+UL(['Aide souvent <b>liée</b> (achats obligatoires dans le pays donateur).','Endettement, conditions imposées.'])+
BOX('Les <b>ONG</b> (Croix-Rouge, Médecins sans frontières, Plan International…) participent aussi à l\'aide.')+
X("Cite deux réalisations de la coopération sino-sénégalaise.","Le Grand Théâtre national de Dakar et l'autoroute Ila Touba (on peut aussi citer les stades régionaux)."));

add("Géographie 8 · La coopération multilatérale",
O(['Définir la coopération multilatérale','Connaître les grandes organisations'])+
DEF('La <b>coopération multilatérale</b> réunit <b>plusieurs</b> États au sein d\'organisations internationales ou régionales.')+
T(['Organisation','Création','Rôle'],[['ONU','1945','paix, sécurité, droits de l\'homme'],['UNESCO','1945','éducation, science, culture'],['UNICEF','1946','protection des enfants'],['OMS','1948','santé, lutte contre les épidémies'],['FAO','1945','lutte contre la faim, agriculture'],['PNUD','1965–1966','développement ; calcule l\'IDH'],['OMC','1995','commerce mondial'],['CEDEAO','1975','intégration de l\'Afrique de l\'Ouest'],['UEMOA','1994','union économique et monétaire (franc CFA)'],['Union africaine','2002 (OUA en 1963)','unité et paix en Afrique']])+
T(['Avantages','Limites'],[['paix, solidarité, aide au développement','domination des grandes puissances (droit de veto au Conseil de sécurité)'],['marchés plus grands (CEDEAO)','dépendance, endettement']])+
X("Quelle organisation calcule l'IDH ?","Le PNUD (Programme des Nations unies pour le développement)."));

add("Géographie 9 · Les formes et les problèmes de la communication",
O(['Distinguer les formes de communication','Expliquer la fracture numérique'])+
T(['Forme','Exemples'],[['Terrestre','routes, autoroutes, chemin de fer, trains à grande vitesse (au Sénégal : TER, autoroutes)'],['Maritime et fluviale','cargos, porte-conteneurs, paquebots, pirogues ; ports (Dakar)'],['Aérienne','avions (Boeing, Airbus) ; aéroport Blaise Diagne'],['Télécommunications','téléphone mobile, radio, télévision, satellites, Internet']])+
`<h4>Internet</h4><p>Né du réseau militaire américain <b>ARPANET</b> (1969) ; le <b>Web</b> est inventé par Tim Berners-Lee (1989–1991). Les <b>TIC</b> (technologies de l'information et de la communication) se diffusent dans le monde entier.</p>
<h4>Les problèmes</h4>`+UL(['<b>Fracture numérique</b> : inégal accès aux TIC entre pays riches et pays pauvres, entre villes et campagnes.','Embouteillages, accidents, pollution.','<b>Cybercriminalité</b> : virus, arnaques, piratage.'])+
X("Qu'est-ce que la fracture numérique ?","C'est l'inégalité d'accès aux technologies de l'information (Internet, téléphone…) entre pays riches et pays pauvres, ou entre villes et campagnes."));

add("Géographie 10 · La Terre, un village planétaire ?",
O(['Définir le village planétaire','Montrer que le monde reste divisé'])+
DEF('L\'expression <b>village planétaire</b> vient du Canadien <b>Marshall McLuhan</b> (années 1960) : grâce aux médias et aux TIC, le monde semble aussi petit qu\'un village.')+
`<h4>1. Un monde plus uni</h4>`+UL(['<b>Échanges</b> de marchandises, de capitaux et de services (OMC, mondialisation).','<b>Flux d\'informations</b> instantanés : Internet, satellites, réseaux sociaux.','Grandes places financières : New York, Londres, Tokyo, Paris.'])+
`<h4>2. Mais un monde encore divisé</h4>`+UL(['Inégalités Nord-Sud qui persistent.','Fracture numérique.','Pauvreté, dette, conflits.'])+
BOX('Conclusion : la mondialisation rapproche les peuples, mais le « village planétaire » reste très inégal.')+
X("Qui a inventé l'expression « village planétaire » ?","Le Canadien Marshall McLuhan, dans les années 1960."));

D.chapters[K]=L.map(x=>x[0]);
L.forEach(([t,h],i)=>{D.lessons[K+'|'+i]={dur:Math.max(6,Math.round(h.replace(/<[^>]+>/g,'').length/170)),html:h}});
D.bank[K]=[
["La première ligne de chemin de fer pour voyageurs ouvre en…",["Angleterre (1825)","France (1900)","Allemagne (1850)"],0,"Stockton–Darlington, 1825."],
["Le vaccin contre la rage est mis au point par…",["Louis Pasteur","Volta","Edison"],0,"En 1885."],
["Le canal de Suez est inauguré en…",["1869","1914","1945"],0,"1869 ; Panama en 1914."],
["Un trust est…",["un grand groupe qui domine un secteur","un syndicat ouvrier","une banque d'État"],0,"Ex. : Standard Oil de Rockefeller."],
["Le Manifeste du parti communiste date de…",["1848","1917","1891"],0,"Marx et Engels."],
["L'encyclique Rerum Novarum (1891) est l'œuvre de…",["Léon XIII","Karl Marx","Proudhon"],0,"Doctrine sociale de l'Église."],
["Premier Européen revenu de Tombouctou (1828) :",["René Caillié","Stanley","Livingstone"],0,"René Caillié."],
["Le congrès de Berlin a lieu en…",["1884–1885","1914","1945"],0,"15 nov. 1884 – 26 fév. 1885."],
["Qui réunit le congrès de Berlin ?",["Bismarck","Napoléon III","Léopold II"],0,"Le chancelier allemand Bismarck."],
["La crise de Fachoda (1898) oppose…",["la France et la Grande-Bretagne","l'Allemagne et la Russie","l'Italie et l'Éthiopie"],0,"Rivalité au Soudan."],
["Lat Dior est tué à Dékheulé en…",["1886","1898","1960"],0,"Damel du Cayor."],
["Ménélik II bat les Italiens à…",["Adoua (1896)","Verdun","Sarajevo"],0,"L'Éthiopie reste indépendante."],
["Samory Touré est capturé en…",["1898","1886","1914"],0,"Exilé au Gabon."],
["Cheikh Ahmadou Bamba est exilé au Gabon en…",["1895","1960","1914"],0,"De 1895 à 1902."],
["L'indirect rule est le système colonial…",["britannique","français","portugais"],0,"Administration indirecte."],
["L'AOF est créée en…",["1895","1910","1944"],0,"L'AEF en 1910."],
["Les Quatre Communes sont Saint-Louis, Gorée, Rufisque et…",["Dakar","Thiès","Kaolack"],0,"Leurs habitants étaient citoyens."],
["Au Sénégal colonial, la principale culture de rente était…",["l'arachide","le cacao","le café"],0,"Économie de traite."],
["Le chemin de fer Dakar–Saint-Louis est inauguré en…",["1885","1924","1960"],0,"Dakar–Niger achevé en 1924."],
["L'ère Meiji commence en…",["1868","1911","1945"],0,"Modernisation du Japon."],
["La victoire japonaise de Tsushima (1905) est contre…",["la Russie","la Chine","les États-Unis"],0,"Guerre russo-japonaise."],
["Le traité de Nankin (1842) cède Hong Kong à…",["la Grande-Bretagne","la France","le Japon"],0,"Guerre de l'opium."],
["« L'Amérique aux Américains » est la doctrine…",["Monroe","Truman","Marshall"],0,"1823."],
["En 1898, les États-Unis annexent…",["Hawaï","l'Alaska","le Mexique"],0,"Et prennent Cuba, Porto Rico, les Philippines."],
["Sun Yat-sen fonde le…",["Guomindang","Parti communiste chinois","Komintern"],0,"Parti nationaliste."],
["La République populaire de Chine est proclamée le…",["1er octobre 1949","4 avril 1960","11 novembre 1918"],0,"Par Mao Zedong."],
["L'assassinat de François-Ferdinand a lieu à…",["Sarajevo","Berlin","Verdun"],0,"28 juin 1914."],
["L'armistice de la Première Guerre mondiale est signé le…",["11 novembre 1918","8 mai 1945","28 juin 1919"],0,"11 novembre 1918."],
["Qui dirige le recrutement des tirailleurs en 1918 ?",["Blaise Diagne","Senghor","Lamine Guèye"],0,"Député du Sénégal."],
["La SDN est créée en…",["1920","1945","1955"],0,"Après la Première Guerre mondiale."],
["La révolution d'octobre 1917 est dirigée par…",["Lénine","Staline","Nicolas II"],0,"Les bolcheviks."],
["Les paysans russes s'appellent…",["les moujiks","les bolcheviks","les koulaks rouges"],0,"Plus de 80 % de la population."],
["L'URSS est créée en…",["1922","1917","1945"],0,"1922."],
["Le « jeudi noir » de Wall Street est le…",["24 octobre 1929","1er septembre 1939","6 juin 1944"],0,"Krach de 1929."],
["Le New Deal est la politique de…",["Roosevelt","Hitler","Staline"],0,"Réponse à la crise aux États-Unis."],
["Hitler devient chancelier en…",["1933","1922","1939"],0,"Janvier 1933."],
["La Seconde Guerre mondiale commence par l'invasion de…",["la Pologne","la France","l'URSS"],0,"1er septembre 1939."],
["Le massacre de Thiaroye a lieu le…",["1er décembre 1944","4 avril 1960","8 mai 1945"],0,"Tirailleurs tués à Thiaroye."],
["La loi Lamine Guèye date de…",["1946","1956","1958"],0,"Citoyenneté pour tous."],
["Senghor fonde le BDS en…",["1948","1960","1944"],0,"Bloc démocratique sénégalais."],
["La loi-cadre Defferre date de…",["1956","1946","1962"],0,"Autonomie interne."],
["La Fédération du Mali éclate le…",["20 août 1960","20 juin 1960","4 avril 1960"],0,"Le Sénégal devient indépendant seul."],
["La conférence de Bandung a lieu en…",["1955","1961","1945"],0,"29 pays d'Asie et d'Afrique."],
["Le mouvement des non-alignés naît à…",["Belgrade (1961)","Bandung (1955)","Paris (1919)"],0,"Tito, Nehru, Nasser."],
["L'expression « tiers-monde » est d'…",["Alfred Sauvy","Marshall McLuhan","Adam Smith"],0,"1952."],
["L'Inde devient indépendante en…",["1947","1960","1954"],0,"Décolonisation pacifique (Gandhi)."],
["Combien de planètes compte le système solaire ?",["8","9","7"],0,"La Terre est la 3e."],
["La rotation de la Terre dure…",["24 heures","365 jours","1 mois"],0,"Jour et nuit."],
["La révolution de la Terre entraîne…",["les saisons","le jour et la nuit","les marées"],0,"365 jours ¼."],
["Sans effet de serre, la température moyenne serait d'environ…",["–18 °C","+15 °C","0 °C"],0,"Avec : +15 °C."],
["La couche d'ozone se trouve dans la…",["stratosphère","troposphère","lithosphère"],0,"Elle filtre les UV."],
["Laquelle est une énergie renouvelable ?",["solaire","pétrole","charbon"],0,"Inépuisable à l'échelle humaine."],
["Biotope + biocénose =",["écosystème","biomasse","chaîne alimentaire"],0,"Écosystème."],
["Les naufrages de l'Erika et du Prestige ont provoqué…",["des marées noires","des séismes","des sécheresses"],0,"1999 et 2002."],
["Les CFC détruisent…",["la couche d'ozone","les forêts","les nappes"],0,"Gaz de frigos/climatiseurs."],
["Le Sénégal a un IDH…",["faible","très élevé","élevé"],0,"Environ 0,52."],
["L'IDH est calculé par…",["le PNUD","l'OMC","la FAO"],0,"Programme des Nations unies pour le développement."],
["Adam Smith est un théoricien du…",["capitalisme","socialisme","fascisme"],0,"1723–1790."],
["La perestroïka est lancée par…",["Gorbatchev","Lénine","Mao"],0,"1985."],
["L'agence de coopération du Japon :",["JICA","AFD","USAID"],0,"Japon."],
["L'UNICEF s'occupe…",["des enfants","du commerce","de la santé animale"],0,"Créée en 1946."],
["La CEDEAO est créée en…",["1975","1945","2002"],0,"Afrique de l'Ouest."],
["ARPANET est l'ancêtre…",["d'Internet","de la télévision","du téléphone"],0,"1969."],
["« Village planétaire » est une expression de…",["Marshall McLuhan","Alfred Sauvy","Adam Smith"],0,"Années 1960."],
["La fracture numérique désigne…",["l'inégal accès aux TIC","un tremblement de terre","une panne d'électricité"],0,"Entre Nord et Sud."]
];
(window.SJ_CONTENT=window.SJ_CONTENT||[]).forEach(c=>{if(c.enrich)for(const k in c.enrich)if(k.startsWith(K+'|'))delete c.enrich[k]});
(window.SJ_CONTENT=window.SJ_CONTENT||[]).push(D);
})();
