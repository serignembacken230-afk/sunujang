/* Sunu Jàng — Terminale S · SVT : leçons complètes (cours, méthodes, exemples, exercices corrigés).
   Chargé après les autres fichiers : remplace les résumés de tle-sciences.js. */
(function(){const R=String.raw;
(window.SJ_CONTENT=window.SJ_CONTENT||[]).push({lessons:{

'Tle|SVT|0':{dur:20,html:R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Décrire le neurone et la fibre nerveuse</li><li>Expliquer le potentiel de repos et le potentiel d'action</li><li>Comprendre la propagation et le codage du message nerveux</li></ul></div>
<h4>1. Le neurone</h4>
<div class="def">Le <b>neurone</b> est la cellule nerveuse. Il comprend un <b>corps cellulaire</b> (avec le noyau), des <b>dendrites</b> qui reçoivent les messages et un <b>axone</b> qui les conduit jusqu'aux terminaisons. Un nerf est un ensemble de fibres nerveuses (axones).</div>
<p>Certaines fibres sont entourées d'une <b>gaine de myéline</b>, interrompue au niveau des <b>nœuds de Ranvier</b> : ce sont les fibres myélinisées.</p>
<h4>2. Le potentiel de repos</h4>
<p>Avec deux électrodes (l'une à l'intérieur, l'autre à l'extérieur de la fibre) reliées à un oscilloscope, on mesure une différence de potentiel permanente :</p>
<div class="box">Potentiel de repos ≈ \(-70\) mV : l'intérieur de la fibre est <b>négatif</b> par rapport à l'extérieur.</div>
<p>Il s'explique par une répartition inégale des ions : plus de \(\mathrm{K^+}\) à l'intérieur, plus de \(\mathrm{Na^+}\) à l'extérieur. Cette inégalité est entretenue par la <b>pompe Na⁺/K⁺</b>, qui consomme de l'ATP.</p>
<h4>3. Le potentiel d'action (PA)</h4>
<p>Une stimulation efficace déclenche une variation brève (environ 1 ms) du potentiel de membrane :</p>
<table><tr><th>Phase</th><th>Ce qui se passe</th></tr>
<tr><td>Dépolarisation</td><td>Entrée massive de \(\mathrm{Na^+}\) : le potentiel monte jusqu'à environ \(+30\) mV</td></tr>
<tr><td>Repolarisation</td><td>Sortie de \(\mathrm{K^+}\) : retour vers \(-70\) mV</td></tr>
<tr><td>Hyperpolarisation</td><td>Le potentiel descend un peu sous \(-70\) mV, puis revient au repos</td></tr></table>
<div class="box"><ul><li><b>Seuil</b> : en dessous d'une certaine intensité, aucune réponse.</li><li><b>Loi du tout ou rien</b> (pour une fibre) : au-dessus du seuil, le PA a toujours la même amplitude.</li><li><b>Période réfractaire</b> : juste après un PA, la fibre ne peut pas en produire un autre.</li></ul></div>
<div class="warn">Pour un <b>nerf</b> (plusieurs fibres), la réponse augmente avec l'intensité de la stimulation : c'est le phénomène de <b>recrutement</b> des fibres. Le nerf n'obéit donc pas à la loi du tout ou rien.</div>
<h4>4. Propagation</h4>
<ul><li>Fibre <b>amyélinisée</b> : propagation de proche en proche, lente (environ 1 m/s).</li><li>Fibre <b>myélinisée</b> : propagation <b>saltatoire</b> d'un nœud de Ranvier à l'autre, rapide (jusqu'à 100 m/s).</li></ul>
<div class="ex">Deux électrodes réceptrices sont distantes de 5 cm et le PA met 2 ms pour aller de l'une à l'autre : \(v = \dfrac{0{,}05}{0{,}002} = 25\) m/s.</div>
<h4>5. Le codage du message nerveux</h4>
<div class="box">Le message nerveux est codé en <b>fréquence de potentiels d'action</b> : plus la stimulation est forte, plus les PA sont nombreux par seconde (leur amplitude ne change pas).</div>
<div class="exo"><p>Pourquoi l'amplitude de la réponse d'un nerf augmente-t-elle avec l'intensité de stimulation, alors que celle d'une fibre isolée reste constante ?</p>
<details><summary>Voir la correction</summary><p>Un nerf contient des fibres de seuils différents. Quand l'intensité augmente, de plus en plus de fibres atteignent leur seuil et répondent : c'est le recrutement. Chaque fibre obéit à la loi du tout ou rien, mais la réponse globale du nerf est la somme des réponses des fibres activées.</p></details></div>`},

'Tle|SVT|1':{dur:18,html:R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Décrire la synapse et la transmission synaptique</li><li>Distinguer synapses excitatrices et inhibitrices</li><li>Expliquer l'intégration par le neurone postsynaptique</li></ul></div>
<h4>1. Structure de la synapse</h4>
<div class="def">Une <b>synapse</b> est la zone de jonction entre deux neurones (ou entre un neurone et une cellule effectrice). Elle comprend l'élément <b>présynaptique</b> (bouton terminal avec des vésicules), la <b>fente synaptique</b> et l'élément <b>postsynaptique</b> (avec des récepteurs).</div>
<h4>2. Fonctionnement</h4>
<div class="meth"><ol><li>Le PA arrive au bouton présynaptique.</li><li>Des ions \(\mathrm{Ca^{2+}}\) entrent dans le bouton.</li><li>Les vésicules libèrent le <b>neurotransmetteur</b> dans la fente (exocytose).</li><li>Le neurotransmetteur se fixe sur des <b>récepteurs</b> de la membrane postsynaptique.</li><li>Des canaux ioniques s'ouvrent : un potentiel postsynaptique apparaît.</li><li>Le neurotransmetteur est ensuite dégradé (par exemple par l'acétylcholinestérase) ou recapté.</li></ol></div>
<div class="box">Le message est <b>électrique</b> dans les neurones et <b>chimique</b> dans la fente. La transmission est <b>unidirectionnelle</b> et entraîne un <b>délai synaptique</b> (environ 0,5 ms).</div>
<p>Dans la synapse, le message est codé en <b>concentration de neurotransmetteur</b>.</p>
<h4>3. Synapses excitatrices et inhibitrices</h4>
<table><tr><th>Synapse</th><th>Effet</th><th>Potentiel produit</th></tr>
<tr><td>Excitatrice</td><td>Dépolarise la membrane postsynaptique</td><td>PPSE</td></tr>
<tr><td>Inhibitrice</td><td>Hyperpolarise la membrane postsynaptique</td><td>PPSI</td></tr></table>
<p>Exemples : l'acétylcholine (jonction neuromusculaire) est excitatrice ; le GABA est inhibiteur.</p>
<h4>4. L'intégration nerveuse</h4>
<p>Un neurone reçoit des milliers de synapses. Au niveau du <b>segment initial</b> de l'axone, il fait la somme des PPSE et des PPSI :</p>
<ul><li><b>Sommation spatiale</b> : des potentiels arrivant <b>en même temps</b> par des synapses différentes s'additionnent.</li><li><b>Sommation temporelle</b> : des potentiels arrivant <b>rapidement l'un après l'autre</b> par la même synapse s'additionnent.</li></ul>
<div class="box">Si la somme atteint le <b>seuil</b>, le neurone postsynaptique émet des potentiels d'action. Sinon, il reste silencieux.</div>
<h4>5. Drogues et médicaments</h4>
<p>Beaucoup de substances agissent sur les synapses : elles miment un neurotransmetteur, bloquent ses récepteurs ou empêchent sa dégradation. Le curare, par exemple, bloque les récepteurs à acétylcholine du muscle et provoque la paralysie.</p>
<div class="exo"><p>Un neurone reçoit simultanément deux PPSE de \(+8\) mV et un PPSI de \(-6\) mV. Son potentiel de repos est \(-70\) mV et son seuil \(-60\) mV. Émet-il un PA ?</p>
<details><summary>Voir la correction</summary><p>Sommation spatiale : \(-70 + 8 + 8 - 6 = -60\) mV. Le seuil est atteint : le neurone émet un potentiel d'action.</p></details></div>`},

'Tle|SVT|2':{dur:18,html:R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Décrire l'organisation du muscle strié squelettique</li><li>Expliquer le mécanisme de la contraction</li><li>Connaître les sources d'énergie de la contraction</li></ul></div>
<h4>1. Organisation du muscle</h4>
<p>Le muscle est formé de faisceaux de <b>fibres musculaires</b> (cellules géantes à plusieurs noyaux). Chaque fibre contient des <b>myofibrilles</b>, faites d'une succession de <b>sarcomères</b>.</p>
<div class="def">Le <b>sarcomère</b> est l'unité de contraction, compris entre deux stries Z. Il contient des filaments fins d'<b>actine</b> et des filaments épais de <b>myosine</b>. On y voit des bandes sombres (A) et des bandes claires (I).</div>
<h4>2. La commande nerveuse</h4>
<p>Le motoneurone forme avec la fibre une <b>plaque motrice</b> (jonction neuromusculaire). L'acétylcholine libérée déclenche un potentiel d'action musculaire, qui provoque la libération d'ions \(\mathrm{Ca^{2+}}\) par le réticulum sarcoplasmique.</p>
<h4>3. Le mécanisme de la contraction</h4>
<div class="meth"><ol><li>Les ions \(\mathrm{Ca^{2+}}\) libèrent les sites de fixation sur l'actine.</li><li>Les têtes de myosine se fixent à l'actine (pont d'union).</li><li>Les têtes basculent : les filaments d'actine glissent vers le centre du sarcomère.</li><li>L'<b>ATP</b> se fixe sur la myosine et permet le détachement ; son hydrolyse prépare un nouveau cycle.</li></ol></div>
<div class="box">Lors de la contraction, les filaments <b>glissent</b> les uns sur les autres sans changer de longueur : la bande I et la zone H raccourcissent, la bande A ne change pas, le sarcomère raccourcit.</div>
<h4>4. Secousse et tétanos</h4>
<ul><li>Une stimulation unique donne une <b>secousse musculaire</b> : temps de latence, phase de contraction, phase de relâchement.</li><li>Des stimulations rapprochées donnent une fusion des secousses : <b>tétanos imparfait</b>, puis <b>tétanos parfait</b> (contraction maintenue).</li></ul>
<h4>5. L'énergie de la contraction</h4>
<p>La seule source directe d'énergie est l'<b>ATP</b>, mais sa réserve est très faible. Il est régénéré par :</p>
<table><tr><th>Voie</th><th>Caractéristiques</th></tr>
<tr><td>Phosphocréatine</td><td>Très rapide, quelques secondes (effort bref et intense)</td></tr>
<tr><td>Fermentation lactique</td><td>Rapide, sans dioxygène, produit de l'acide lactique, peu rentable (2 ATP par glucose)</td></tr>
<tr><td>Respiration</td><td>Plus lente, avec dioxygène, très rentable (36 à 38 ATP par glucose), efforts longs</td></tr></table>
<div class="warn">Le muscle transforme l'énergie chimique en énergie mécanique, mais une grande partie est perdue sous forme de <b>chaleur</b>. C'est pourquoi on a chaud pendant l'effort.</div>
<div class="exo"><p>Lors d'une contraction, la bande A garde la même longueur. Que peut-on en déduire sur les filaments de myosine ?</p>
<details><summary>Voir la correction</summary><p>La bande A correspond à la longueur des filaments de myosine. Comme elle ne change pas, les filaments de myosine ne raccourcissent pas : la contraction est due au <b>glissement</b> des filaments d'actine entre les filaments de myosine.</p></details></div>`},

'Tle|SVT|3':{dur:18,html:R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Connaître la valeur normale de la glycémie</li><li>Expliquer le rôle du pancréas, de l'insuline et du glucagon</li><li>Comprendre les diabètes</li></ul></div>
<h4>1. La glycémie</h4>
<div class="def">La <b>glycémie</b> est le taux de glucose dans le sang. À jeun, elle reste proche de <b>1 g/L</b> (entre 0,8 et 1,2 g/L) : c'est une constante biologique régulée.</div>
<p>Après un repas, elle augmente (hyperglycémie passagère) ; pendant un jeûne ou un effort, elle tend à baisser. Le système de régulation la ramène toujours vers sa valeur normale.</p>
<h4>2. Les organes de stockage</h4>
<ul><li><b>Foie</b> : stocke le glucose sous forme de <b>glycogène</b> (glycogénogenèse) et le libère dans le sang (glycogénolyse). Il peut aussi fabriquer du glucose (néoglucogenèse).</li><li><b>Muscles</b> : stockent du glycogène pour leur propre usage.</li><li><b>Tissu adipeux</b> : transforme le glucose en graisses.</li></ul>
<h4>3. Le pancréas endocrine</h4>
<p>Les <b>îlots de Langerhans</b> du pancréas contiennent deux types de cellules :</p>
<table><tr><th>Cellules</th><th>Hormone</th><th>Effet</th></tr>
<tr><td>\(\beta\)</td><td><b>Insuline</b></td><td>Hypoglycémiante : fait entrer le glucose dans les cellules, favorise le stockage en glycogène</td></tr>
<tr><td>\(\alpha\)</td><td><b>Glucagon</b></td><td>Hyperglycémiant : provoque la libération du glucose par le foie</td></tr></table>
<div class="box">C'est un système de régulation par <b>rétrocontrôle négatif</b> : un écart de la glycémie déclenche la sécrétion d'une hormone qui corrige cet écart.</div>
<div class="meth"><b>Schéma fonctionnel à savoir faire</b> : glycémie (variable réglée) → capteurs (cellules des îlots) → hormone (message) → organes effecteurs (foie, muscles, tissu adipeux) → retour de la glycémie à la normale.</div>
<h4>4. Les preuves expérimentales</h4>
<ul><li>L'ablation du pancréas chez un chien provoque un diabète (hyperglycémie, sucre dans les urines).</li><li>La greffe de pancréas ou l'injection d'insuline corrige ces troubles : le pancréas agit par voie sanguine (hormones).</li></ul>
<h4>5. Les diabètes</h4>
<table><tr><th></th><th>Type 1</th><th>Type 2</th></tr>
<tr><td>Cause</td><td>Destruction des cellules \(\beta\) (maladie auto-immune)</td><td>Les cellules répondent mal à l'insuline (insulinorésistance)</td></tr>
<tr><td>Âge</td><td>Souvent jeune</td><td>Souvent adulte, lié au surpoids et à la sédentarité</td></tr>
<tr><td>Traitement</td><td>Injections d'insuline</td><td>Alimentation, activité physique, médicaments</td></tr></table>
<div class="exo"><p>On injecte du glucagon à un animal à jeun. Comment évoluent sa glycémie et ses réserves de glycogène du foie ?</p>
<details><summary>Voir la correction</summary><p>Le glucagon stimule la glycogénolyse dans le foie : le glycogène hépatique diminue et la glycémie augmente.</p></details></div>`},

'Tle|SVT|4':{dur:20,html:R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Expliquer le contrôle hormonal des fonctions reproductrices chez l'homme et chez la femme</li><li>Décrire le cycle sexuel féminin</li><li>Comprendre les rétrocontrôles et la contraception hormonale</li></ul></div>
<h4>1. L'axe hypothalamo-hypophysaire</h4>
<div class="box">L'<b>hypothalamus</b> sécrète la <b>GnRH</b>, qui stimule l'<b>hypophyse</b>. L'hypophyse sécrète deux hormones (gonadostimulines) : la <b>FSH</b> et la <b>LH</b>, qui agissent sur les gonades.</div>
<h4>2. Chez l'homme</h4>
<ul><li>La <b>LH</b> stimule les cellules de Leydig, qui produisent la <b>testostérone</b>.</li><li>La <b>FSH</b> agit sur les cellules de Sertoli et favorise la spermatogenèse.</li><li>La testostérone exerce un <b>rétrocontrôle négatif</b> sur l'hypothalamus et l'hypophyse : son taux reste à peu près constant.</li></ul>
<h4>3. Le cycle sexuel féminin</h4>
<p>Il dure en moyenne <b>28 jours</b> et associe un cycle ovarien et un cycle utérin.</p>
<table><tr><th>Phase</th><th>Ovaire</th><th>Hormones</th><th>Utérus</th></tr>
<tr><td>Folliculaire (J1–J14)</td><td>Croissance d'un follicule</td><td>Œstrogènes en hausse</td><td>Règles, puis épaississement de l'endomètre</td></tr>
<tr><td>Ovulation (≈ J14)</td><td>Libération de l'ovocyte</td><td>Pic de LH</td><td>—</td></tr>
<tr><td>Lutéale (J14–J28)</td><td>Corps jaune</td><td>Progestérone et œstrogènes</td><td>Muqueuse prête à la nidation</td></tr></table>
<p>Sans fécondation, le corps jaune dégénère, les hormones chutent et les règles commencent : nouveau cycle.</p>
<h4>4. Les rétrocontrôles</h4>
<div class="box"><ul><li>En général, les hormones ovariennes exercent un <b>rétrocontrôle négatif</b> sur l'axe hypothalamo-hypophysaire.</li><li>Juste avant l'ovulation, un taux élevé d'œstrogènes exerce un <b>rétrocontrôle positif</b> : il provoque le <b>pic de LH</b>, qui déclenche l'ovulation.</li></ul></div>
<h4>5. Grossesse et contraception</h4>
<ul><li>En cas de grossesse, l'embryon sécrète l'<b>hormone HCG</b>, qui maintient le corps jaune (c'est l'hormone détectée par les tests de grossesse).</li><li>La <b>pilule</b> contient des hormones de synthèse qui exercent un rétrocontrôle négatif permanent : pas de pic de LH, donc pas d'ovulation.</li></ul>
<div class="warn">Bien distinguer les hormones <b>hypophysaires</b> (FSH, LH) des hormones <b>ovariennes</b> (œstrogènes, progestérone).</div>
<div class="exo"><p>Chez une femme, on supprime les ovaires. Comment évoluent les taux de FSH et de LH ? Justifier.</p>
<details><summary>Voir la correction</summary><p>Sans ovaires, il n'y a plus d'œstrogènes ni de progestérone, donc plus de rétrocontrôle négatif sur l'hypothalamus et l'hypophyse. Les taux de FSH et de LH <b>augmentent</b> fortement.</p></details></div>`},

'Tle|SVT|5':{dur:22,html:R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Distinguer le soi et le non-soi</li><li>Décrire les réponses immunitaires non spécifique et spécifiques</li><li>Comprendre la vaccination et le VIH/sida</li></ul></div>
<h4>1. Le soi et le non-soi</h4>
<div class="def">Le <b>soi</b> est l'ensemble des molécules propres à l'individu, notamment les marqueurs du <b>CMH</b> (complexe majeur d'histocompatibilité) à la surface de ses cellules. Le <b>non-soi</b> regroupe tout ce qui est étranger (microbes, greffons, cellules cancéreuses). Un <b>antigène</b> est une molécule capable de déclencher une réponse immunitaire.</div>
<h4>2. La réponse non spécifique (innée)</h4>
<ul><li><b>Barrières naturelles</b> : peau, muqueuses, mucus, larmes.</li><li><b>Réaction inflammatoire</b> : rougeur, chaleur, gonflement, douleur.</li><li><b>Phagocytose</b> par les macrophages et les polynucléaires : fixation, ingestion, digestion de l'élément étranger.</li></ul>
<h4>3. La réponse spécifique (acquise)</h4>
<p>Elle est assurée par les <b>lymphocytes</b>, chacun spécifique d'un antigène. Les macrophages présentent l'antigène aux lymphocytes T4.</p>
<table><tr><th>Réponse</th><th>Acteurs</th><th>Mode d'action</th></tr>
<tr><td>À médiation <b>humorale</b></td><td>Lymphocytes B → plasmocytes</td><td>Production d'<b>anticorps</b> qui neutralisent l'antigène (complexe immun), ensuite éliminé par phagocytose</td></tr>
<tr><td>À médiation <b>cellulaire</b></td><td>Lymphocytes T8 → LT cytotoxiques</td><td>Destruction des cellules infectées par un virus ou des cellules cancéreuses</td></tr></table>
<div class="box">Les <b>lymphocytes T4</b> sont les <b>chefs d'orchestre</b> : activés, ils sécrètent des interleukines qui stimulent la multiplication des LB et des LT8.</div>
<h4>4. La mémoire immunitaire</h4>
<p>Après un premier contact, il reste des <b>cellules mémoire</b>. Lors d'un second contact avec le même antigène, la réponse est <b>plus rapide, plus forte et plus durable</b>.</p>
<div class="box">La <b>vaccination</b> utilise ce principe : on introduit un antigène rendu inoffensif pour créer des cellules mémoire, sans tomber malade. La <b>sérothérapie</b>, elle, apporte directement des anticorps (protection immédiate mais courte).</div>
<h4>5. Le VIH et le sida</h4>
<p>Le VIH infecte et détruit les <b>lymphocytes T4</b>. Comme les T4 coordonnent toutes les réponses spécifiques, le système immunitaire s'effondre : des maladies opportunistes apparaissent (stade sida). Le test de dépistage recherche les anticorps anti-VIH (séropositivité).</p>
<div class="warn">Un séropositif n'est pas forcément malade du sida : la maladie apparaît quand le nombre de LT4 devient très faible. Les traitements actuels permettent de bloquer cette évolution.</div>
<div class="exo"><p>Pourquoi un enfant vacciné contre la rougeole ne tombe-t-il pas malade quand il rencontre le virus ?</p>
<details><summary>Voir la correction</summary><p>Le vaccin a créé des cellules mémoire spécifiques du virus. Au contact du vrai virus, la réponse secondaire est immédiate et intense : les anticorps et les LT cytotoxiques éliminent le virus avant qu'il provoque la maladie.</p></details></div>`},

'Tle|SVT|6':{dur:20,html:R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Décrire les étapes de la méiose</li><li>Expliquer les brassages génétiques</li><li>Comprendre le rôle de la fécondation</li></ul></div>
<h4>1. Le cycle de développement</h4>
<div class="def">Une cellule <b>diploïde</b> (\(2n\)) possède des paires de chromosomes homologues ; une cellule <b>haploïde</b> (\(n\)) n'en possède qu'un exemplaire de chaque. Chez l'Homme, \(2n = 46\) et les gamètes ont \(n = 23\).</div>
<div class="box">La <b>méiose</b> fait passer de \(2n\) à \(n\) (formation des gamètes). La <b>fécondation</b> rétablit \(2n\). Ces deux phénomènes maintiennent le caryotype constant de génération en génération.</div>
<h4>2. Les étapes de la méiose</h4>
<p>Elle comprend <b>deux divisions</b> successives, précédées d'une seule réplication de l'ADN.</p>
<table><tr><th>Division</th><th>Événement principal</th><th>Résultat</th></tr>
<tr><td>1re division (réductionnelle)</td><td>Appariement des homologues en <b>tétrades</b> (prophase I), puis séparation des chromosomes homologues (anaphase I)</td><td>2 cellules à \(n\) chromosomes doubles</td></tr>
<tr><td>2e division (équationnelle)</td><td>Séparation des chromatides (anaphase II), comme une mitose</td><td>4 cellules à \(n\) chromosomes simples</td></tr></table>
<h4>3. Le brassage interchromosomique</h4>
<p>En anaphase I, chaque paire d'homologues se sépare <b>au hasard</b>, indépendamment des autres paires.</p>
<div class="box">Nombre de combinaisons possibles de gamètes : \(2^n\). Chez l'Homme : \(2^{23} \approx 8{,}4\) millions.</div>
<h4>4. Le brassage intrachromosomique</h4>
<p>En prophase I, les chromatides des chromosomes homologues peuvent s'échanger des portions : c'est le <b>crossing-over</b>. Il crée de nouvelles combinaisons d'allèles sur un même chromosome (gamètes <b>recombinés</b>).</p>
<h4>5. La fécondation</h4>
<p>Elle unit au hasard un gamète mâle et un gamète femelle. Elle multiplie encore la diversité : chaque individu issu de la reproduction sexuée est <b>unique</b> (sauf les vrais jumeaux).</p>
<div class="meth"><b>Reconnaître une cellule en méiose sur un schéma</b> : présence de tétrades (paires d'homologues accolés) → prophase ou métaphase I ; chromosomes doubles qui migrent sans leur homologue → anaphase I ; nombre de chromosomes impair ou égal à \(n\) avec des chromatides qui se séparent → méiose II.</div>
<div class="exo"><p>Une espèce a \(2n = 8\) chromosomes. Combien de gamètes génétiquement différents peut-elle produire par le seul brassage interchromosomique ?</p>
<details><summary>Voir la correction</summary><p>\(n = 4\), donc \(2^4 = 16\) combinaisons de gamètes différentes.</p></details></div>`},

'Tle|SVT|7':{dur:24,html:R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Interpréter un croisement de monohybridisme</li><li>Interpréter un croisement de dihybridisme (gènes indépendants ou liés)</li><li>Reconnaître l'hérédité liée au sexe</li></ul></div>
<h4>1. Vocabulaire</h4>
<ul><li><b>Gène</b> : portion d'ADN qui détermine un caractère ; il occupe un <b>locus</b>.</li><li><b>Allèles</b> : versions différentes d'un même gène.</li><li><b>Génotype</b> : les allèles d'un individu (écrit entre parenthèses ou en fraction). <b>Phénotype</b> : le caractère visible, noté entre crochets.</li><li><b>Homozygote</b> : deux allèles identiques ; <b>hétérozygote</b> : deux allèles différents.</li><li>Un allèle <b>dominant</b> s'exprime chez l'hétérozygote ; un allèle <b>récessif</b> ne s'exprime qu'à l'état homozygote. <b>Codominance</b> : les deux s'expriment.</li></ul>
<h4>2. Monohybridisme</h4>
<div class="ex">On croise deux lignées pures de pois : graines lisses × graines ridées. Toute la F1 est lisse : l'allèle « lisse » (L) est <b>dominant</b>, « ridé » (r) est récessif.
<p>F1 × F1 : (L//r) × (L//r). Échiquier de croisement :</p>
<table><tr><th>Gamètes</th><th>L</th><th>r</th></tr><tr><th>L</th><td>L//L [lisse]</td><td>L//r [lisse]</td></tr><tr><th>r</th><td>L//r [lisse]</td><td>r//r [ridé]</td></tr></table>
<p>En F2 : <b>3/4 lisses et 1/4 ridés</b>.</p></div>
<div class="box"><ul><li>Dominance complète : F2 en proportions <b>3/4 – 1/4</b>.</li><li>Codominance : F2 en proportions <b>1/4 – 1/2 – 1/4</b>.</li><li><b>Test-cross</b> (croisement avec un homozygote récessif) : un hétérozygote donne <b>1/2 – 1/2</b>.</li></ul></div>
<h4>3. Dihybridisme : gènes indépendants</h4>
<p>Deux gènes situés sur des chromosomes différents se répartissent indépendamment (brassage interchromosomique).</p>
<div class="box">F1 × F1 donne en F2 : <b>9/16 – 3/16 – 3/16 – 1/16</b>. Le test-cross de la F1 donne <b>4 phénotypes en proportions égales (1/4 chacun)</b>.</div>
<h4>4. Dihybridisme : gènes liés</h4>
<p>Deux gènes situés sur le même chromosome sont transmis ensemble, sauf en cas de crossing-over.</p>
<ul><li><b>Liaison totale</b> : le test-cross donne seulement les 2 phénotypes parentaux (1/2 – 1/2).</li><li><b>Liaison partielle</b> : 4 phénotypes, mais les parentaux sont <b>majoritaires</b> et les recombinés minoritaires.</li></ul>
<div class="meth"><b>Démarche d'analyse d'un croisement</b><ol><li>Regarder la F1 : uniforme → parents de lignée pure ; trouver l'allèle dominant.</li><li>Compter les phénotypes et calculer leurs proportions.</li><li>Comparer aux proportions théoriques (3/4–1/4, 9/3/3/1, 1/4 chacun, parentaux majoritaires…).</li><li>Conclure (dominance, gènes indépendants ou liés) et vérifier avec un échiquier.</li></ol></div>
<h4>5. Hérédité liée au sexe</h4>
<p>Si un gène est porté par le chromosome X, les résultats des croisements <b>réciproques</b> sont différents, et les mâles (XY) expriment l'allèle récessif dès qu'ils le portent. Exemples chez l'Homme : daltonisme, hémophilie.</p>
<div class="warn">Pour l'hérédité liée au sexe, écrire les génotypes avec les chromosomes : \(X^A X^a\), \(X^a Y\)…</div>
<div class="exo"><p>Le test-cross d'une F1 donne : 410 [AB], 395 [ab], 92 [Ab], 103 [aB]. Les gènes sont-ils indépendants ou liés ?</p>
<details><summary>Voir la correction</summary><p>On n'a pas 4 phénotypes à 1/4 chacun : les phénotypes parentaux [AB] et [ab] sont majoritaires (805 sur 1 000) et les recombinés minoritaires (195 sur 1 000).</p><p>Les gènes sont <b>liés</b>, avec crossing-over (liaison partielle). Pourcentage de recombinés : 19,5 %.</p></details></div>`}
}});
})();
