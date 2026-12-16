/* Sunu Jàng — Éducation civique 3e (BFEM) : programme officiel du Sénégal (3 chapitres, 9 leçons + activité).
   Textes rédigés pour Sunu Jàng. */
(function(){
const D={override:true,chapters:{},lessons:{},bank:{}};const K='3e|Éducation civique';
const O=t=>`<div class="ess"><b>Dans cette leçon</b><ul>${t.map(x=>`<li>${x}</li>`).join('')}</ul></div>`;
const X=(q,a)=>`<div class="exo"><p><b>À toi :</b> ${q}</p><details><summary>Voir la correction</summary><p>${a}</p></details></div>`;
const T=(h,rows)=>`<table>${h?`<tr>${h.map(c=>`<th>${c}</th>`).join('')}</tr>`:''}${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const DEF=t=>`<div class="def">${t}</div>`, BOX=t=>`<div class="box">${t}</div>`, UL=a=>`<ul>${a.map(x=>`<li>${x}</li>`).join('')}</ul>`;
const L=[];const add=(ti,h)=>L.push([ti,h]);

add("Leçon 1 · Le patrimoine naturel du Sénégal",
O(['Définir le patrimoine naturel','Identifier ses différents types au Sénégal'])+
DEF('Le <b>patrimoine naturel</b> est l\'ensemble des richesses de la nature (sols, eaux, forêts, faune, sites, ressources du sous-sol) héritées des générations passées, que nous devons transmettre aux générations futures.')+
`<h4>1. Les facteurs géographiques</h4><p>Situé entre <b>12°30' et 16°30' de latitude Nord</b>, le Sénégal connaît un climat tropical avec trois grandes zones : <b>sahélienne</b> au nord (steppe), <b>soudanienne</b> au centre (savane) et <b>subguinéenne</b> au sud (forêt claire, Casamance).</p>
<h4>2. Les types de patrimoine naturel</h4>`+T(['Type','Exemples au Sénégal'],[['Végétation','forêts classées, savanes, mangroves du Saloum et de Casamance, baobabs'],['Faune','oiseaux du Djoudj, lions, éléphants, chimpanzés du Niokolo-Koba, lamantins'],['Eaux','fleuves Sénégal, Gambie, Casamance, Saloum ; lac de Guiers ; nappes'],['Littoral et mer','700 km de côtes, poissons'],['Sous-sol','phosphates (Taïba), or (Sabodala), zircon, pétrole et gaz (Sangomar, GTA)'],['Parcs et réserves','parc du Niokolo-Koba, parc des oiseaux du Djoudj, delta du Saloum, réserve de Bandia']])+
BOX('Le Niokolo-Koba et le Djoudj sont inscrits au <b>patrimoine mondial de l\'UNESCO</b> depuis 1981.')+
X("Cite trois éléments du patrimoine naturel sénégalais.","Par exemple : le parc national du Niokolo-Koba, les mangroves du delta du Saloum et les phosphates de Taïba."));

add("Leçon 2 · La protection du patrimoine naturel : les codes",
O(['Identifier les causes de la dégradation','Connaître les codes qui protègent la nature'])+
`<h4>1. Les causes de la dégradation</h4>`+T(['Causes naturelles','Causes humaines'],[['sécheresse, baisse des pluies','coupe abusive du bois, charbon de bois'],['érosion éolienne et hydrique','feux de brousse'],['avancée de la mer','surpâturage, braconnage, surpêche'],['salinisation des terres','pollution, extraction de sable de mer, urbanisation']])+
DEF('Un <b>code</b> est un ensemble de lois et de règlements qui organisent un domaine précis.')+
T(['Code','Ce qu\'il protège'],[['<b>Code de l\'environnement</b> (1983, révisé en 2001 puis en 2023)','la nature, la lutte contre les pollutions ; il impose les <b>études d\'impact</b>'],['<b>Code forestier</b> (révisé en 2018)','les forêts : autorisations de coupe, lutte contre les feux'],['<b>Code minier</b> (révisé en 2016)','l\'exploitation des mines et la réhabilitation des sites'],['<b>Code de l\'hygiène</b> (1983)','la salubrité des habitations, de l\'eau, des aliments'],['<b>Code de l\'eau</b> (1981)','les ressources en eau']])+
`<h4>2. Les structures</h4>`+UL(['Ministère de l\'Environnement ; <b>Eaux et Forêts</b> ; Direction des parcs nationaux.','Collectivités territoriales, ONG (Océanium…), associations de jeunes.'])+
X("Qu'est-ce qu'une étude d'impact environnemental ?","C'est une étude obligatoire avant un grand projet (usine, mine, route) pour mesurer ses effets sur la nature et prévoir des mesures de protection."));

add("Leçon 3 · Le patrimoine historique et culturel",
O(['Distinguer patrimoine historique et culturel','Connaître les moyens de protection et de promotion'])+
T(['Patrimoine','Définition','Exemples'],[['<b>Historique</b>','monuments et sites qui rappellent le passé','île de <b>Gorée</b> (UNESCO 1978), île de <b>Saint-Louis</b> (2000), cercles mégalithiques de <b>Sine Ngayène et Wanar</b> (2006), Fort de Podor, mosquées et églises anciennes'],['<b>Culturel matériel</b>','objets et créations','masques, tissages, poteries, instruments (kora, sabar)'],['<b>Culturel immatériel</b>','traditions vivantes','langues, contes, griots, lutte, <b>kankourang</b>, cousinage à plaisanterie, le <b>ceebu jën</b> (UNESCO 2021)']])+
`<h4>Protection et promotion</h4>`+UL(['Lois sur les monuments historiques ; classement des sites.','<b>Direction du patrimoine culturel</b>, musées (IFAN, <b>Musée des civilisations noires</b>, 2018).','Festivals (Fesman, Biennale de Dakar), enseignement à l\'école, tourisme.','Chaque citoyen : respecter les sites, ne pas les dégrader, transmettre les traditions.'])+
X("Pourquoi l'île de Gorée est-elle inscrite au patrimoine mondial ?","Parce qu'elle est un symbole de la traite négrière et de la mémoire de millions d'Africains déportés."));

add("Activité · Le reboisement et la lutte contre les feux de brousse",
O(['Expliquer l\'intérêt du reboisement','Connaître les moyens de lutte contre les feux'])+
DEF('Le <b>reboisement</b> consiste à planter des arbres sur un terrain qui a perdu sa forêt.')+
`<h4>1. Pourquoi reboiser ?</h4>`+UL(['Freiner la désertification et l\'érosion.','Protéger les sols et les cultures (brise-vent), fournir bois, fruits et pharmacopée.','Absorber le CO₂.'])+
`<h4>2. Des actions au Sénégal</h4>`+UL(['La <b>Grande Muraille verte</b> : bande d\'arbres du Sénégal à Djibouti.','Les journées et campagnes nationales de reboisement.','La replantation de <b>mangroves</b> dans le Saloum et en Casamance (Océanium, villages).'])+
`<h4>3. Les feux de brousse</h4><p>Causes : défrichements, mégots, chasseurs, apiculteurs, foyers mal éteints. Conséquences : destruction de la végétation, des récoltes, de la faune ; appauvrissement des sols.</p>`+
UL(['<b>Pare-feu</b> (bandes débroussaillées).','<b>Comités villageois</b> de lutte contre les feux.','Sensibilisation, sanctions prévues par le code forestier.'])+
X("Cite deux moyens de lutter contre les feux de brousse.","Les pare-feu (bandes débroussaillées) et les comités villageois de lutte contre les feux ; on peut aussi citer la sensibilisation."));

add("Leçon 4 · La culture de la paix : tolérance et dialogue",
O(['Définir la culture de la paix','Montrer comment le Sénégal la pratique'])+
DEF('La <b>culture de la paix</b> est l\'ensemble des valeurs et des comportements qui refusent la violence et privilégient le dialogue pour régler les conflits.')+
T(['Valeur','Signification'],[['<b>Tolérance</b>','accepter les différences de religion, d\'ethnie, d\'opinion'],['<b>Dialogue des cultures</b>','échanger et se respecter entre cultures différentes'],['<b>Dialogue des religions</b>','respect entre musulmans et chrétiens'],['<b>Non-violence</b>','régler les désaccords par la parole']])+
`<h4>Au Sénégal</h4>`+UL(['Musulmans et chrétiens vivent ensemble, se rendent visite pendant la Tabaski, Noël, Pâques ; familles mixtes.','Le <b>cousinage à plaisanterie</b> (<i>kal</i>, <i>sanakuya</i>) entre ethnies et noms de famille (Diop/Ndiaye, Sérères/Diolas…) apaise les tensions.','Rôle des guides religieux, des chefs coutumiers et de la médiation.'])+
X("Comment le cousinage à plaisanterie favorise-t-il la paix ?","Il permet de se moquer gentiment les uns des autres sans se fâcher : il crée des liens entre groupes et désamorce les conflits."));

add("Leçon 5 · Solidarité et intégration en Afrique : UA, CEDEAO, UEMOA, OMVS",
O(['Définir l\'intégration','Connaître les grandes organisations africaines et leurs problèmes'])+
DEF('L\'<b>intégration</b> est l\'union de plusieurs États pour mettre en commun leurs moyens (politiques, économiques) et former un ensemble plus fort.')+
T(['Organisation','Création','Membres et rôle'],[['<b>Union africaine (UA)</b>','OUA en 1963 (Addis-Abeba) → UA en 2002','55 États ; paix, démocratie, développement ; siège : Addis-Abeba'],['<b>CEDEAO</b>','1975 (Lagos)','Afrique de l\'Ouest : libre circulation des personnes et des biens ; siège : Abuja ; en 2025, le Mali, le Burkina Faso et le Niger l\'ont quittée'],['<b>UEMOA</b>','1994 (Dakar)','8 pays du franc CFA ; monnaie commune (BCEAO) ; siège : Ouagadougou'],['<b>OMVS</b>','1972','Sénégal, Mali, Mauritanie (et Guinée depuis 2006) ; barrages de <b>Diama</b> et de <b>Manantali</b> : irrigation, électricité, navigation']])+
`<h4>Les problèmes de l'intégration</h4>`+UL(['Conflits et coups d\'État, instabilité.','Égoïsme des États, tracasseries aux frontières.','Manque de moyens, dépendance de l\'aide extérieure.','Langues et monnaies différentes.'])+
X("Quels barrages l'OMVS a-t-elle construits ?","Le barrage de Diama (anti-sel, près de Saint-Louis) et le barrage de Manantali (au Mali)."));

add("Leçon 6 · Le système des Nations unies",
O(['Connaître l\'histoire et les objectifs de l\'ONU','Connaître ses organes et institutions','Faire le bilan'])+
`<p>L'<b>ONU</b> est créée le <b>24 octobre 1945</b> (Charte de San Francisco) par 51 États pour remplacer la SDN. Elle compte aujourd'hui <b>193 États</b>. Siège : <b>New York</b>.</p>
<h4>Objectifs</h4>`+UL(['Maintenir la paix et la sécurité internationales.','Développer l\'amitié entre les nations.','Promouvoir les droits de l\'homme et le développement.'])+
T(['Organe principal','Rôle'],[['Assemblée générale','tous les États, une voix chacun'],['Conseil de sécurité','15 membres dont 5 permanents avec <b>droit de veto</b> (États-Unis, Russie, Chine, France, Royaume-Uni)'],['Secrétariat général','administration ; dirigé par le Secrétaire général'],['Cour internationale de justice','règle les conflits entre États (La Haye)'],['Conseil économique et social','questions économiques et sociales']])+
T(['Institution spécialisée','Domaine'],[['UNESCO','éducation, science, culture'],['OMS','santé'],['FAO','alimentation, agriculture'],['UNICEF','enfance'],['PNUD','développement'],['HCR','réfugiés']])+
`<h4>Bilan</h4><p>Succès : opérations de maintien de la paix (casques bleus), aide humanitaire, vaccinations. Limites : le <b>droit de veto</b> bloque des décisions, manque de moyens, guerres qui continuent.</p>`+
X("Quels pays ont le droit de veto au Conseil de sécurité ?","Les États-Unis, la Russie, la Chine, la France et le Royaume-Uni."));

add("Leçon 7 · La lutte contre la pauvreté au Sénégal",
O(['Définir la pauvreté','Connaître les objectifs, les structures et les résultats de la lutte'])+
DEF('La <b>pauvreté</b> est la situation d\'une personne qui ne peut pas satisfaire ses besoins essentiels : se nourrir, se soigner, se loger, s\'instruire.')+
`<h4>Causes</h4>`+UL(['Chômage, sous-emploi, faibles revenus agricoles.','Sécheresses, maladies, forte croissance démographique.','Inégalités entre villes et campagnes.'])+
`<h4>Objectifs</h4><p>Réduire la pauvreté et les inégalités, donner accès à la santé, à l'eau, à l'école et à l'emploi (Objectifs de développement durable de l'ONU, horizon 2030).</p>
<h4>Structures et programmes</h4>`+T(['Programme','Action'],[['<b>Bourses de sécurité familiale</b>','aide financière aux familles pauvres'],['<b>Couverture maladie universelle (CMU)</b>','soins gratuits ou moins chers (enfants de moins de 5 ans, mutuelles)'],['<b>PUDC</b>','pistes, forages, électricité dans le monde rural'],['Financement des jeunes et des femmes','crédits pour créer des activités'],['ONG et associations, mutuelles, tontines','solidarité locale']])+
X("Cite deux programmes de lutte contre la pauvreté au Sénégal.","Les bourses de sécurité familiale et la Couverture maladie universelle (on peut aussi citer le PUDC)."));

add("Leçon 8 · La lutte contre le paludisme et le sida",
O(['Connaître les causes et la prévention','Connaître les structures de lutte'])+
T(['','Paludisme','Sida'],[['Cause','parasite (<b>Plasmodium</b>) transmis par la piqûre du moustique <b>anophèle</b> femelle','virus <b>VIH</b>'],['Transmission','piqûre de moustique','rapports non protégés, sang, mère → enfant'],['Prévention','<b>moustiquaires imprégnées</b>, assainissement (eaux stagnantes), traitement préventif des femmes enceintes','abstinence, fidélité, préservatif, dépistage, ne pas partager d\'objets tranchants'],['Traitement','médicaments antipaludiques ; consulter vite en cas de fièvre','antirétroviraux (ARV)'],['Structure','Programme national de lutte contre le paludisme (<b>PNLP</b>)','Conseil national de lutte contre le sida (<b>CNLS</b>)']])+
`<h4>Résultats et perspectives</h4><p>Le paludisme a beaucoup reculé grâce aux moustiquaires et aux tests rapides, mais reste dangereux pour les enfants et les femmes enceintes. Le taux de VIH au Sénégal est faible (moins de 1 %), mais la discrimination des malades doit cesser.</p>`+
X("Pourquoi faut-il supprimer les eaux stagnantes ?","Parce que les moustiques anophèles y pondent leurs œufs : sans eau stagnante, moins de moustiques et donc moins de paludisme."));

add("Leçon 9 · La lutte contre la drogue et la toxicomanie",
O(['Définir drogue et toxicomanie','Connaître les dangers et les structures de lutte'])+
DEF('Une <b>drogue</b> est une substance qui modifie le fonctionnement du cerveau et crée une <b>dépendance</b>. La <b>toxicomanie</b> est l\'usage répété d\'une drogue dont on ne peut plus se passer.')+
`<h4>Exemples</h4><p>Chanvre indien (cannabis), cocaïne, héroïne, solvants et diluants inhalés, médicaments détournés, alcool et tabac (drogues licites).</p>
<h4>Conséquences</h4>`+T(['Sur la santé','Sur la société'],[['troubles mentaux, maladies du cœur et des poumons, overdose, VIH (seringues)','échec scolaire, vol, violence, délinquance, accidents'],['dépendance physique et psychique','dépenses pour la famille, perte d\'emploi']])+
`<h4>Structures de lutte au Sénégal</h4>`+UL(['Comité interministériel de lutte contre la drogue (<b>CILD</b>) : prévention et sensibilisation.','<b>OCRTIS</b> (police) et douanes : répression du trafic.','<b>CEPIAD</b> (Dakar) : soins pour les personnes dépendantes.','Écoles, familles, associations, guides religieux.'])+
BOX('Savoir dire « non » : choisir ses amis, parler à un adulte de confiance, pratiquer le sport et des activités saines.')+
X("Qu'est-ce que la dépendance ?","C'est le besoin irrésistible de consommer une drogue : la personne ne peut plus s'en passer sans souffrir."));

D.chapters[K]=L.map(x=>x[0]);
L.forEach(([ti,h],i)=>{D.lessons[K+'|'+i]={dur:Math.max(5,Math.round(h.replace(/<[^>]+>/g,'').length/170)),html:h}});
D.bank[K]=[
["Le Sénégal est situé entre…",["12°30' et 16°30' Nord","0° et 5° Nord","20° et 30° Sud"],0,"Zone tropicale."],
["Le parc du Niokolo-Koba est inscrit à l'UNESCO depuis…",["1981","2011","1960"],0,"Comme le Djoudj."],
["Le parc du Djoudj est célèbre pour…",["ses oiseaux","ses éléphants","ses mines d'or"],0,"Près de Saint-Louis."],
["Un code est…",["un ensemble de lois sur un domaine","un mot de passe","une carte"],0,"Ex. : code forestier."],
["Le code qui protège les forêts :",["code forestier","code minier","code de l'eau"],0,"Révisé en 2018."],
["L'étude d'impact est exigée par…",["le code de l'environnement","le code de la route","le code de la famille"],0,"Avant un grand projet."],
["Cause humaine de dégradation de la nature :",["les feux de brousse","la sécheresse","le vent"],0,"Souvent provoqués par l'homme."],
["L'île de Gorée est inscrite à l'UNESCO en…",["1978","2000","2021"],0,"Mémoire de la traite."],
["Le ceebu jën est inscrit au patrimoine immatériel de l'UNESCO en…",["2021","1960","1978"],0,"Patrimoine culinaire."],
["Un exemple de patrimoine immatériel :",["le kankourang","l'île de Gorée","le parc du Djoudj"],0,"Tradition vivante."],
["La Grande Muraille verte sert à…",["lutter contre la désertification","protéger une ville","arrêter les animaux"],0,"Du Sénégal à Djibouti."],
["Un pare-feu est…",["une bande débroussaillée","un pompier","un extincteur"],0,"Arrête la progression du feu."],
["Le cousinage à plaisanterie favorise…",["la paix sociale","les conflits","le commerce"],0,"Kal, sanakuya."],
["L'OUA devient l'Union africaine en…",["2002","1963","1975"],0,"Siège : Addis-Abeba."],
["La CEDEAO est créée en…",["1975","1994","1963"],0,"Traité de Lagos."],
["Le siège de l'UEMOA est à…",["Ouagadougou","Dakar","Abuja"],0,"Créée à Dakar en 1994."],
["Le barrage anti-sel de l'OMVS :",["Diama","Manantali","Assouan"],0,"Près de Saint-Louis."],
["L'ONU est créée le…",["24 octobre 1945","4 avril 1960","11 novembre 1918"],0,"Charte de San Francisco."],
["Nombre de membres permanents du Conseil de sécurité :",["5","15","193"],0,"Avec droit de veto."],
["L'UNICEF s'occupe…",["des enfants","de l'agriculture","des réfugiés"],0,"Enfance."],
["Les bourses de sécurité familiale aident…",["les familles pauvres","les étudiants étrangers","les entreprises"],0,"Lutte contre la pauvreté."],
["La CMU permet…",["l'accès aux soins","l'accès au permis","l'accès au crédit"],0,"Couverture maladie universelle."],
["Le paludisme est transmis par…",["le moustique anophèle","la mouche tsé-tsé","l'eau du robinet"],0,"Femelle."],
["Le meilleur moyen de se protéger du paludisme la nuit :",["la moustiquaire imprégnée","un ventilateur","boire du lait"],0,"MILDA."],
["Le CNLS lutte contre…",["le sida","le paludisme","la drogue"],0,"Conseil national de lutte contre le sida."],
["La toxicomanie est…",["la dépendance à une drogue","une maladie du rein","un sport"],0,"Usage répété avec dépendance."],
["Le CEPIAD à Dakar…",["soigne les personnes dépendantes","vend des médicaments","forme les policiers"],0,"Prise en charge des addictions."]
];
(window.SJ_CONTENT||[]).forEach(c=>{if(c.enrich)for(const k in c.enrich)if(k.startsWith(K+'|'))delete c.enrich[k]});
(window.SJ_CONTENT=window.SJ_CONTENT||[]).push(D);
})();
