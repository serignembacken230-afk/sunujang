/* Sunu Jàng — Terminale · Mathématiques, SVT, Sciences physiques, Informatique
   Programmes du second cycle (Sénégal), niveau des séries scientifiques (S2).
   Préparation au baccalauréat. */
(window.SJ_CONTENT=window.SJ_CONTENT||[]).push({
chapters:{
'Tle|Mathématiques':[
 'Limites et continuité',
 'Dérivation et étude de fonctions',
 'Fonction logarithme népérien',
 'Fonction exponentielle',
 'Primitives et calcul intégral',
 'Équations différentielles',
 'Suites numériques',
 'Nombres complexes',
 'Dénombrement et probabilités',
 'Statistiques à deux variables',
 'Réussir l\'épreuve du bac'
],
'Tle|SVT':[
 'Le neurone et le message nerveux',
 'La synapse et l\'intégration nerveuse',
 'Le muscle squelettique',
 'La régulation de la glycémie',
 'La régulation hormonale de la reproduction',
 'L\'immunologie',
 'La méiose et la fécondation',
 'Les lois statistiques de l\'hérédité'
],
'Tle|Sciences physiques':[
 'Cinématique du point',
 'Les lois de Newton',
 'Mouvements dans les champs uniformes',
 'Gravitation et satellites',
 'Les oscillateurs mécaniques',
 'Le dipôle RC et les oscillations électriques',
 'Interférences et nature de la lumière',
 'La radioactivité',
 'Alcools, acides carboxyliques et dérivés',
 'Cinétique chimique',
 'Acides et bases faibles, dosages'
],
'Tle|Informatique':[
 'Algorithmique : variables, conditions, boucles',
 'Tableaux, fonctions et tris',
 'Programmer en Python',
 'Bases de données et SQL',
 'Réseaux et Internet',
 'Créer une page web (HTML et CSS)'
]},
lessons:{
/* Les leçons de mathématiques sont dans tle-maths-formules.js (formules mises en forme). */
'Tle|SVT|0':{dur:8,html:`<p>Le <b>neurone</b> comprend un corps cellulaire, des dendrites et un axone (parfois entouré d'une gaine de myéline).</p>
<h4>Le potentiel de repos</h4>
<p>Au repos, la face interne de la membrane est négative par rapport à l'extérieur : environ <b>−70 mV</b>. Cette polarité est due à une répartition inégale des ions Na⁺ (plus nombreux à l'extérieur) et K⁺ (plus nombreux à l'intérieur), entretenue par la <b>pompe Na⁺/K⁺</b> qui consomme de l'ATP.</p>
<h4>Le potentiel d'action</h4>
<ul><li>Si la stimulation atteint le <b>seuil</b>, la membrane se dépolarise brusquement (entrée de Na⁺) puis se repolarise (sortie de K⁺).</li>
<li>Loi du « <b>tout ou rien</b> » : l'amplitude du potentiel d'action est constante.</li>
<li>L'intensité du stimulus est codée par la <b>fréquence</b> des potentiels d'action.</li>
<li>Période réfractaire : la fibre est momentanément inexcitable.</li></ul>
<p>La propagation est plus rapide dans les fibres <b>myélinisées</b> (conduction saltatoire, de nœud de Ranvier en nœud de Ranvier) et de gros diamètre.</p>`},
'Tle|SVT|1':{dur:7,html:`<p>La <b>synapse</b> est la zone de contact entre deux neurones (ou un neurone et un muscle : plaque motrice).</p>
<h4>La transmission synaptique (chimique)</h4>
<ol><li>Le potentiel d'action arrive dans la terminaison présynaptique.</li><li>Entrée de Ca²⁺, libération par exocytose d'un <b>neurotransmetteur</b> (ex. : acétylcholine) dans la fente synaptique.</li><li>Fixation sur des récepteurs postsynaptiques → potentiel postsynaptique.</li><li>Élimination du neurotransmetteur (enzyme, recapture).</li></ol>
<ul><li>Synapse excitatrice → PPSE (dépolarisation).</li><li>Synapse inhibitrice → PPSI (hyperpolarisation).</li></ul>
<h4>L'intégration</h4>
<p>Le neurone postsynaptique fait la somme des messages : <b>sommation spatiale</b> (plusieurs synapses en même temps) et <b>temporelle</b> (messages rapprochés). Un potentiel d'action naît si le seuil est atteint.</p>
<p>Drogues et médicaments agissent souvent au niveau des synapses.</p>`},
'Tle|SVT|2':{dur:7,html:`<p>Le muscle squelettique est formé de <b>fibres musculaires</b> contenant des myofibrilles. L'unité contractile est le <b>sarcomère</b>, délimité par deux stries Z.</p>
<h4>Le mécanisme de la contraction</h4>
<ul><li>Les filaments fins d'<b>actine</b> glissent entre les filaments épais de <b>myosine</b> : le sarcomère raccourcit.</li><li>Le signal est l'entrée du Ca²⁺ libéré par le réticulum sarcoplasmique.</li><li>L'énergie vient de l'hydrolyse de l'<b>ATP</b>.</li></ul>
<h4>La régénération de l'ATP</h4>
<table class="table"><tr><th>Voie</th><th>Caractères</th></tr><tr><td>Phosphocréatine</td><td>très rapide, de courte durée</td></tr><tr><td>Fermentation lactique</td><td>sans O₂, rapide, produit de l'acide lactique</td></tr><tr><td>Respiration</td><td>avec O₂, lente à démarrer, très rentable (environ 36 ATP par glucose)</td></tr></table>`},
'Tle|SVT|3':{dur:7,html:`<p>La <b>glycémie</b> (taux de glucose sanguin) est maintenue autour de <b>1 g/L</b> à jeun.</p>
<h4>Les acteurs</h4>
<ul><li>Le <b>pancréas</b> endocrine (îlots de Langerhans) : cellules β → <b>insuline</b> ; cellules α → <b>glucagon</b>.</li>
<li>Le <b>foie</b> : stocke le glucose sous forme de glycogène et le libère.</li></ul>
<table class="table"><tr><th>Situation</th><th>Hormone</th><th>Effet</th></tr><tr><td>Hyperglycémie (après repas)</td><td>insuline (hypoglycémiante)</td><td>stockage du glucose (glycogénogenèse), utilisation par les cellules</td></tr><tr><td>Hypoglycémie (jeûne, effort)</td><td>glucagon (hyperglycémiant)</td><td>libération du glucose par le foie (glycogénolyse)</td></tr></table>
<h4>Le diabète</h4>
<p>Type 1 : absence d'insuline (destruction des cellules β), traitement par insuline. Type 2 : insuline moins efficace, lié à l'alimentation et à la sédentarité.</p>`},
'Tle|SVT|4':{dur:8,html:`<h4>Chez l'homme</h4>
<p>L'hypothalamus sécrète la <b>GnRH</b> → l'hypophyse sécrète <b>FSH</b> et <b>LH</b> → les testicules produisent spermatozoïdes et <b>testostérone</b>. La testostérone exerce un <b>rétrocontrôle négatif</b> sur l'hypothalamus et l'hypophyse.</p>
<h4>Chez la femme</h4>
<ul><li><b>Phase folliculaire</b> : FSH → croissance d'un follicule qui sécrète des <b>œstrogènes</b>.</li>
<li>Pic d'œstrogènes → rétrocontrôle <b>positif</b> → <b>pic de LH</b> → <b>ovulation</b> (vers le 14e jour).</li>
<li><b>Phase lutéale</b> : le corps jaune sécrète œstrogènes et <b>progestérone</b> qui préparent l'utérus.</li>
<li>Sans fécondation, le corps jaune régresse, les hormones chutent → menstruation.</li></ul>
<p>En cas de grossesse, l'embryon sécrète l'<b>hCG</b> qui maintient le corps jaune (base des tests de grossesse).</p>
<p>La pilule contraceptive agit par rétrocontrôle négatif : elle bloque l'ovulation.</p>`},
'Tle|SVT|5':{dur:8,html:`<h4>Le soi et le non-soi</h4>
<p>Les cellules portent des marqueurs du <b>soi</b> (molécules du CMH / HLA). Tout élément étranger (antigène) est du <b>non-soi</b>.</p>
<h4>La réponse non spécifique</h4>
<p>Inflammation et phagocytose par les macrophages et granulocytes.</p>
<h4>La réponse spécifique</h4>
<ul><li><b>Immunité humorale</b> : les lymphocytes B, activés, deviennent des <b>plasmocytes</b> qui sécrètent des <b>anticorps</b>. Ceux-ci forment des complexes immuns avec l'antigène.</li>
<li><b>Immunité cellulaire</b> : les lymphocytes T8 deviennent des <b>T cytotoxiques</b> qui détruisent les cellules infectées.</li>
<li>Les <b>lymphocytes T4</b> (auxiliaires) coordonnent la réponse grâce à l'interleukine.</li></ul>
<h4>Mémoire et vaccination</h4>
<p>La réponse secondaire est plus rapide, plus ample et plus durable grâce aux cellules mémoire.</p>
<h4>Le sida</h4>
<p>Le VIH infecte les T4 : effondrement des défenses, maladies opportunistes.</p>`},
'Tle|SVT|6':{dur:8,html:`<p>La <b>méiose</b> transforme une cellule diploïde (2n) en 4 cellules haploïdes (n) : les gamètes.</p>
<ul><li><b>Division réductionnelle</b> : séparation des chromosomes homologues.</li><li><b>Division équationnelle</b> : séparation des chromatides.</li></ul>
<h4>Les brassages génétiques</h4>
<ul><li><b>Brassage interchromosomique</b> (anaphase I) : répartition aléatoire des homologues. Pour n paires : 2ⁿ gamètes différents.</li>
<li><b>Brassage intrachromosomique</b> (prophase I) : <b>crossing-over</b> entre chromatides homologues, qui recombine les gènes liés.</li></ul>
<h4>La fécondation</h4>
<p>Elle rétablit la diploïdie et réunit au hasard deux gamètes : elle amplifie la diversité.</p>
<div class="box">Cycle : 2n —méiose→ n (gamètes) —fécondation→ 2n (cellule-œuf).</div>`},
'Tle|SVT|7':{dur:9,html:`<h4>Monohybridisme</h4>
<p>Croisement de deux lignées pures différant par un caractère.</p>
<ul><li>F1 homogène : l'allèle exprimé est <b>dominant</b>.</li><li>F2 : <b>3/4</b> phénotype dominant, <b>1/4</b> récessif (dominance complète).</li><li>Codominance : F1 intermédiaire ; F2 : 1/4, 1/2, 1/4.</li></ul>
<h4>Le test-cross</h4>
<p>On croise un individu de phénotype dominant avec un homozygote récessif. Résultats 1/2 – 1/2 → l'individu testé était hétérozygote.</p>
<h4>Dihybridisme</h4>
<ul><li>Gènes <b>indépendants</b> : F2 en 9/16, 3/16, 3/16, 1/16 ; test-cross en 4 phénotypes à 25 %.</li><li>Gènes <b>liés</b> : au test-cross, phénotypes parentaux majoritaires et recombinés minoritaires (crossing-over).</li></ul>
<h4>Hérédité liée au sexe</h4>
<p>Gène porté par X : les résultats diffèrent selon le sexe et selon le sens du croisement (ex. : daltonisme, hémophilie, plus fréquents chez les garçons).</p>
<h4>Arbre généalogique</h4>
<p>Deux parents sains ayant un enfant malade → allèle récessif.</p>`},
/* Les leçons de sciences physiques sont dans tle-pc-formules.js (formules mises en forme). */
'Tle|Informatique|0':{dur:6,html:`<ul><li><b>Variable</b> : nom, type (entier, réel, booléen, chaîne), valeur. Affectation : x ← 5.</li>
<li><b>Entrées / sorties</b> : Lire(x), Écrire(x).</li>
<li><b>Condition</b> : SI … ALORS … SINON … FINSI.</li>
<li><b>Boucle POUR</b> (nombre de tours connu) ; <b>TANT QUE</b> (condition) ; RÉPÉTER … JUSQU'À.</li></ul>
<div class="ex">Algorithme : somme des entiers de 1 à n<br>Lire n ; s ← 0<br>POUR i DE 1 À n FAIRE s ← s + i FINPOUR<br>Écrire s</div>
<div class="ex">Nombre de chiffres d'un entier n > 0<br>c ← 0 ; TANT QUE n > 0 FAIRE n ← n div 10 ; c ← c + 1 FINTANTQUE</div>
<div class="box">Teste ton algorithme « à la main » avec un tableau de suivi des variables.</div>`},
'Tle|Informatique|1':{dur:7,html:`<h4>Les tableaux</h4>
<p>Un tableau T de n cases indicées : T[0] … T[n − 1] (ou de 1 à n selon la convention).</p>
<div class="ex">Maximum : max ← T[0] ; POUR i DE 1 À n−1 : SI T[i] > max ALORS max ← T[i]</div>
<h4>Fonctions et procédures</h4>
<p>Une <b>fonction</b> reçoit des paramètres et <b>renvoie</b> une valeur ; une procédure effectue une action. Elles évitent de répéter du code.</p>
<h4>Recherche</h4>
<ul><li>Séquentielle : on parcourt tout le tableau.</li><li><b>Dichotomique</b> : dans un tableau trié, on coupe en deux à chaque étape (beaucoup plus rapide).</li></ul>
<h4>Les tris</h4>
<ul><li><b>Tri par sélection</b> : on place le plus petit élément en premier, puis on recommence sur le reste.</li><li><b>Tri à bulles</b> : on échange les voisins mal rangés jusqu'à ce qu'il n'y ait plus d'échange.</li><li><b>Tri par insertion</b> : comme on range des cartes dans sa main.</li></ul>`},
'Tle|Informatique|2':{dur:7,html:`<p><b>Python</b> est un langage simple et très utilisé.</p>
<div class="ex">nom = input("Ton prénom : ")<br>age = int(input("Ton âge : "))<br>if age >= 18:<br>&nbsp;&nbsp;&nbsp;&nbsp;print(nom, "est majeur")<br>else:<br>&nbsp;&nbsp;&nbsp;&nbsp;print(nom, "est mineur")</div>
<ul><li>L'<b>indentation</b> (4 espaces) définit les blocs.</li><li>Boucles : <code>for i in range(1, 11):</code> ; <code>while x &gt; 0:</code></li><li>Listes : <code>notes = [12, 15, 9]</code> ; <code>notes.append(14)</code> ; <code>len(notes)</code> ; <code>sum(notes)</code></li><li>Fonctions : <code>def moyenne(L): return sum(L) / len(L)</code></li></ul>
<div class="box">Erreurs fréquentes : oublier les deux-points « : », mal indenter, confondre = (affectation) et == (comparaison).</div>`},
'Tle|Informatique|3':{dur:7,html:`<p>Une <b>base de données relationnelle</b> range les données dans des <b>tables</b> (lignes = enregistrements, colonnes = champs). Chaque table a une <b>clé primaire</b> (identifiant unique) ; une <b>clé étrangère</b> relie deux tables.</p>
<div class="ex">Eleve(id, nom, prenom, classe_id)<br>Classe(id, libelle)</div>
<h4>Le langage SQL</h4>
<div class="ex">SELECT nom, prenom FROM Eleve WHERE classe_id = 3 ORDER BY nom;<br>SELECT COUNT(*) FROM Eleve;<br>SELECT AVG(note) FROM Note WHERE matiere = 'Maths';<br>INSERT INTO Classe (id, libelle) VALUES (7, 'Tle S2');<br>UPDATE Eleve SET classe_id = 7 WHERE id = 12;<br>DELETE FROM Eleve WHERE id = 12;</div>
<p>Jointure : <code>SELECT Eleve.nom, Classe.libelle FROM Eleve JOIN Classe ON Eleve.classe_id = Classe.id;</code></p>
<p>Un <b>SGBD</b> (MySQL, PostgreSQL, SQLite…) gère la base.</p>`},
'Tle|Informatique|4':{dur:6,html:`<ul><li>Un <b>réseau</b> relie des appareils : LAN (local), WAN (étendu), Internet (réseau de réseaux).</li><li>Matériel : carte réseau, câble, Wi-Fi, switch, <b>routeur</b>.</li><li>Chaque appareil a une <b>adresse IP</b> (ex. 192.168.1.10) ; le <b>DNS</b> traduit un nom (www.exemple.sn) en adresse IP.</li><li><b>Protocoles</b> : TCP/IP (transport des paquets), HTTP/HTTPS (web), SMTP (envoi de courriels).</li><li>Architecture <b>client-serveur</b> : le navigateur (client) demande une page au serveur.</li></ul>
<div class="box">Sécurité : pare-feu, mises à jour, chiffrement (HTTPS), mots de passe forts, authentification à deux facteurs.</div>`},
'Tle|Informatique|5':{dur:7,html:`<p>Une page web est écrite en <b>HTML</b> (structure) et mise en forme avec <b>CSS</b> (style).</p>
<div class="ex">&lt;!DOCTYPE html&gt;<br>&lt;html lang="fr"&gt;<br>&lt;head&gt;&lt;title&gt;Mon lycée&lt;/title&gt;&lt;/head&gt;<br>&lt;body&gt;<br>&nbsp;&nbsp;&lt;h1&gt;Lycée de Thiès&lt;/h1&gt;<br>&nbsp;&nbsp;&lt;p&gt;Bienvenue sur notre site.&lt;/p&gt;<br>&nbsp;&nbsp;&lt;a href="contact.html"&gt;Contact&lt;/a&gt;<br>&nbsp;&nbsp;&lt;img src="logo.png" alt="Logo"&gt;<br>&lt;/body&gt;<br>&lt;/html&gt;</div>
<ul><li>Balises courantes : h1…h6 (titres), p, a (lien), img, ul/li (listes), table, form.</li><li>CSS : <code>h1 { color: green; font-size: 28px; }</code></li><li>JavaScript ajoute l'interactivité.</li></ul>
<p>Sunu Jàng elle-même est une page web : HTML, CSS et JavaScript !</p>`}
},
bank:{
'Tle|Mathématiques':[
 ["lim (3x² − x)/(x² + 1) en +∞ :",["0","1","3","+∞"],2,"Rapport des termes de plus haut degré : 3x²/x²."],
 ["Si lim f(x) = 2 en +∞, la courbe admet :",["une asymptote verticale x = 2","une asymptote horizontale y = 2","une tangente horizontale","aucune asymptote"],1,"Limite finie à l'infini."],
 ["Dérivée de (2x + 1)³ :",["3(2x + 1)²","6(2x + 1)²","2(2x + 1)³","6(2x + 1)"],1,"n u' uⁿ⁻¹ = 3 × 2 × (2x+1)²."],
 ["Équation de la tangente en a :",["y = f(a)(x − a) + f'(a)","y = f'(a)(x − a) + f(a)","y = f'(a)x","y = f(a)x + a"],1,"Formule de la tangente."],
 ["ln(e³) = ",["e³","3","1/3","3e"],1,"ln(eˣ) = x."],
 ["ln(ab) = ",["ln a × ln b","ln a + ln b","ln a − ln b","a ln b"],1,"Propriété fondamentale."],
 ["Dérivée de ln(x² + 1) :",["1/(x² + 1)","2x/(x² + 1)","2x ln x","x/(x² + 1)"],1,"u'/u."],
 ["lim x ln x en 0⁺ :",["−∞","0","1","+∞"],1,"Croissance comparée."],
 ["Solution de eˣ = 5 :",["x = 5e","x = ln 5","x = e⁵","x = 1/5"],1,"On applique ln."],
 ["Dérivée de e^(3x) :",["e^(3x)","3e^(3x)","3x e^(3x)","e^(3x)/3"],1,"u' eᵘ."],
 ["Une primitive de 1/x sur ]0 ; +∞[ :",["−1/x²","ln x","x ln x","eˣ"],1,"ln x."],
 ["∫₀¹ 2x dx = ",["1","2","1/2","0"],0,"[x²]₀¹ = 1."],
 ["Solutions de y' = 3y :",["y = 3x + C","y = C e^(3x)","y = e^(x/3)","y = C x³"],1,"y = C e^(ax)."],
 ["Suite géométrique u₀ = 2, q = 3 : u₄ = ",["14","162","24","54"],1,"2 × 3⁴ = 162."],
 ["Si 0 < q < 1, qⁿ tend vers :",["1","0","+∞","q"],1,"Convergence vers 0."],
 ["Module de 3 + 4i :",["7","5","25","1"],1,"√(9 + 16)."],
 ["Argument de i :",["0","π/2","π","π/4"],1,"i = e^(iπ/2)."],
 ["Solutions de z² + 1 = 0 :",["1 et −1","i et −i","2i","pas de solution"],1,"z² = −1 = i²."],
 ["z' = iz est :",["une translation","la rotation de centre O d'angle π/2","une homothétie de rapport 2","une symétrie"],1,"e^(iπ/2) = i."],
 ["Nombre de façons de choisir 3 élèves parmi 10 :",["30","120","720","1 000"],1,"C₁₀³ = 120."],
 ["A et B indépendants, P(A) = 0,5, P(B) = 0,4. P(A ∩ B) = ",["0,9","0,2","0,1","0,45"],1,"0,5 × 0,4."],
 ["Espérance d'une loi binomiale B(n ; p) :",["n + p","np","np(1 − p)","p/n"],1,"E(X) = np."],
 ["La droite de régression passe par :",["l'origine","le point moyen G","le premier point","aucun point"],1,"G(x̄ ; ȳ)."],
 ["Coefficient directeur de la droite de régression de Y en X :",["cov(X,Y)/V(X)","V(X)/cov(X,Y)","x̄/ȳ","r²"],0,"a = cov/V(X)."]
],
'Tle|SVT':[
 ["Valeur du potentiel de repos d'un neurone :",["+70 mV","−70 mV","0 mV","+30 mV"],1,"Intérieur négatif."],
 ["La dépolarisation du potentiel d'action est due à :",["la sortie de K⁺","l'entrée de Na⁺","l'entrée de Cl⁻","la pompe seule"],1,"Ouverture des canaux Na⁺."],
 ["L'intensité d'une stimulation est codée par :",["l'amplitude des PA","la fréquence des PA","la durée d'un PA","la myéline"],1,"Codage en fréquence."],
 ["La conduction saltatoire concerne les fibres :",["amyéliniques","myélinisées","musculaires","osseuses"],1,"De nœud de Ranvier en nœud."],
 ["Neurotransmetteur de la plaque motrice :",["insuline","acétylcholine","glucagon","adrénaline seulement"],1,"Acétylcholine."],
 ["Un PPSI correspond à :",["une dépolarisation","une hyperpolarisation","un PA","une contraction"],1,"Synapse inhibitrice."],
 ["Unité contractile du muscle :",["le neurone","le sarcomère","la synapse","l'alvéole"],1,"Entre deux stries Z."],
 ["Source directe d'énergie de la contraction :",["le glucose","l'ATP","l'oxygène","le Ca²⁺"],1,"Hydrolyse de l'ATP."],
 ["Hormone hypoglycémiante :",["glucagon","insuline","adrénaline","testostérone"],1,"Insuline."],
 ["Cellules qui sécrètent le glucagon :",["cellules β","cellules α","hépatocytes","lymphocytes"],1,"Îlots de Langerhans."],
 ["Le pic de LH déclenche :",["la menstruation","l'ovulation","la nidation","la puberté"],1,"Vers le 14e jour."],
 ["Hormone détectée par les tests de grossesse :",["FSH","hCG","LH","GnRH"],1,"Sécrétée par l'embryon."],
 ["Cellules qui sécrètent les anticorps :",["T8","plasmocytes","macrophages","globules rouges"],1,"Lymphocytes B différenciés."],
 ["Le VIH infecte principalement :",["les T4","les globules rouges","les plaquettes","les neurones"],0,"Lymphocytes T auxiliaires."],
 ["Le crossing-over a lieu en :",["anaphase II","prophase I","métaphase II","interphase"],1,"Brassage intrachromosomique."],
 ["Pour n = 3 paires de chromosomes, nombre de gamètes par brassage interchromosomique :",["3","6","8","9"],2,"2³ = 8."],
 ["Proportions en F2 en monohybridisme (dominance complète) :",["1/2 – 1/2","3/4 – 1/4","9/16 – 7/16","1/4 – 1/2 – 1/4"],1,"3/4 dominant."],
 ["Test-cross donnant 4 phénotypes à 25 % :",["gènes liés","gènes indépendants","codominance","hérédité liée au sexe"],1,"Brassage interchromosomique."]
],
'Tle|Sciences physiques':[
 ["Dans un mouvement circulaire uniforme, l'accélération est :",["nulle","centripète, a = v²/R","tangentielle","opposée à v"],1,"Accélération normale."],
 ["Départ au repos, a = 2 m/s². Vitesse à 5 s :",["5 m/s","10 m/s","25 m/s","2,5 m/s"],1,"v = a t."],
 ["2e loi de Newton :",["ΣF = 0","ΣF = m a","F = G m m'/d²","E = m c²"],1,"Théorème du centre d'inertie."],
 ["Accélération sur un plan incliné sans frottement :",["g","g sin α","g cos α","g tan α"],1,"Projection du poids."],
 ["Portée maximale d'un projectile pour α = ",["30°","45°","60°","90°"],1,"sin 2α = 1."],
 ["Rayon de la trajectoire dans un champ magnétique :",["R = |q|B/(mv)","R = mv/(|q|B)","R = qE/m","R = v²/g"],1,"Force de Lorentz."],
 ["Unité de G :",["N","N·m²·kg⁻²","m/s²","J"],1,"6,67 × 10⁻¹¹ N·m²·kg⁻²."],
 ["Période d'un satellite géostationnaire :",["1 h","environ 24 h","12 h","365 jours"],1,"Il suit la rotation de la Terre."],
 ["Période du pendule élastique :",["2π√(k/m)","2π√(m/k)","√(m/k)","2πmk"],1,"T₀ = 2π√(m/k)."],
 ["La période du pendule simple dépend :",["de la masse","de la longueur et de g","de l'amplitude seulement","de la couleur"],1,"T₀ = 2π√(L/g)."],
 ["Constante de temps d'un dipôle RC :",["R/C","RC","1/RC","R + C"],1,"τ = RC."],
 ["Période propre d'un circuit LC :",["2π√(LC)","2π√(L/C)","LC","1/(LC)"],0,"T₀ = 2π√(LC)."],
 ["Interfrange :",["i = aD/λ","i = λD/a","i = λa/D","i = D/λ"],1,"i = λD/a."],
 ["L'effet photoélectrique prouve :",["la nature ondulatoire de la lumière","la nature corpusculaire (photons)","la gravitation","la radioactivité"],1,"E = hν."],
 ["Une particule α est :",["un électron","un noyau d'hélium","un photon","un neutron"],1,"⁴₂He."],
 ["Demi-vie :",["t½ = λ ln 2","t½ = ln 2 / λ","t½ = 1/λ","t½ = λ/2"],1,"Loi de décroissance."],
 ["Oxydation ménagée d'un alcool secondaire :",["aldéhyde","cétone","acide","rien"],1,"Cétone."],
 ["L'estérification est :",["rapide et totale","lente et limitée","impossible","explosive"],1,"Équilibre."],
 ["La saponification produit :",["un ester","un savon et un alcool","de l'eau seule","un acide fort"],1,"Totale."],
 ["Un catalyseur :",["est consommé","accélère sans être consommé","change l'état final","ralentit la réaction"],1,"Facteur cinétique."],
 ["pH d'une solution de HCl à 10⁻² mol/L :",["2","12","7","1"],0,"pH = −log C."],
 ["À la demi-équivalence d'un acide faible par une base forte :",["pH = 7","pH = pKa","pH = 14","pH = 0"],1,"[A⁻] = [AH]."]
],
'Tle|Informatique':[
 ["Une boucle dont on connaît le nombre de tours :",["TANT QUE","POUR","SI","LIRE"],1,"POUR i DE 1 À n."],
 ["La recherche dichotomique nécessite un tableau :",["vide","trié","de chaînes","de taille paire"],1,"On coupe en deux."],
 ["En Python, les blocs sont définis par :",["des accolades","l'indentation","des points-virgules","des parenthèses"],1,"4 espaces."],
 ["En Python, == sert à :",["affecter","comparer","multiplier","commenter"],1,"Comparaison d'égalité."],
 ["range(1, 5) donne :",["1, 2, 3, 4, 5","1, 2, 3, 4","0, 1, 2, 3, 4","2, 3, 4"],1,"La borne de fin est exclue."],
 ["Une clé primaire :",["peut se répéter","identifie de façon unique un enregistrement","est toujours un nom","relie deux tables"],1,"Identifiant unique."],
 ["Requête SQL pour lire des données :",["INSERT","SELECT","DELETE","UPDATE"],1,"SELECT."],
 ["Le DNS sert à :",["traduire un nom de domaine en adresse IP","chiffrer les mots de passe","imprimer","créer des tables"],0,"Annuaire d'Internet."],
 ["Protocole des pages web sécurisées :",["SMTP","HTTPS","FTP","DNS"],1,"HTTPS."],
 ["Balise HTML d'un lien :",["<img>","<a>","<p>","<h1>"],1,"<a href=…>."],
 ["CSS sert à :",["structurer la page","mettre en forme la page","stocker des données","calculer"],1,"Le style."],
 ["Le tri par sélection :",["échange les voisins","place à chaque étape le plus petit élément restant","coupe le tableau en deux","ne trie pas"],1,"Sélection du minimum."]
]}
});
