/* Sunu Jàng — CM2 : leçons de Géographie et d'Éducation civique réécrites, plus détaillées. Rédigé pour Sunu Jàng. */
(function(){
const C=window.SJ_CONTENT=window.SJ_CONTENT||[];
const ess=a=>`<div class="ess"><b>L’essentiel en 30 secondes</b><ul>${a.map(x=>`<li>${x}</li>`).join('')}</ul></div>`;
const H=t=>`<h4>${t}</h4>`,P=t=>`<p>${t}</p>`,UL=a=>`<ul>${a.map(x=>`<li>${x}</li>`).join('')}</ul>`;
const DEF=t=>`<div class="def">${t}</div>`,EX=t=>`<div class="ex">${t}</div>`,BOX=t=>`<div class="box">${t}</div>`,INFO=t=>`<div class="info">${t}</div>`,WARN=t=>`<div class="warn">${t}</div>`;
const Q=(q,ok,ko,exp)=>`<div class="qcm"><p>${q}</p>${((a,r)=>a.slice(r).concat(a.slice(0,r)))([[ok,1],...ko.map(k=>[k,0])],q.length%(ko.length+1)).map(([t,v])=>`<button class="qo" data-ok="${v}">${t}</button>`).join('')}<div class="qx" data-t="${exp.replace(/"/g,'&quot;')}"></div></div>`;
const X=(q,a)=>`<div class="exo"><p>${q}</p><details><summary>Voir la correction</summary><p>${a}</p></details></div>`;
const LS={};const put=(k,html)=>{LS[k]={dur:Math.max(6,Math.round(html.replace(/<[^>]+>/g,'').length/170)),html}};

/* =============================== GÉOGRAPHIE =============================== */
const G='CM2|Géographie|';
put(G+0,ess(['Le Sénégal est en Afrique de l’Ouest, au bord de l’océan Atlantique.','Il a pour voisins la Mauritanie, le Mali, la Guinée, la Guinée-Bissau, et la Gambie qui est enclavée à l’intérieur.','Sa superficie est d’environ 197 000 km² ; sa capitale est Dakar.'])+
P('Sur une carte de l’Afrique, cherche la pointe la plus à l’ouest du continent : c’est la presqu’île du <b>Cap-Vert</b>, où se trouve Dakar. Tu es au Sénégal !')+
H('1. La situation du Sénégal')+P('Le Sénégal est situé en <b>Afrique de l’Ouest</b>, dans la zone tropicale, au bord de l’<b>océan Atlantique</b>. Sa côte mesure environ 700 km.')+
INFO('La <b>pointe des Almadies</b>, à Dakar, est le point le plus occidental (le plus à l’ouest) de toute l’Afrique continentale.')+
H('2. Les frontières')+UL(['Au <b>nord</b> : la Mauritanie (séparée par le fleuve Sénégal).','À l’<b>est</b> : le Mali.','Au <b>sud</b> : la Guinée et la Guinée-Bissau.','À l’<b>ouest</b> : l’océan Atlantique.','La <b>Gambie</b> est un petit pays enfoncé à l’intérieur du Sénégal, le long du fleuve Gambie.'])+
Q('Quel pays est enclavé à l’intérieur du Sénégal ?','La Gambie',['La Guinée','Le Mali'],'La Gambie est entourée par le Sénégal, sauf du côté de la mer.')+
H('3. La superficie')+DEF('La <b>superficie</b> est la taille d’un territoire. Celle du Sénégal est d’environ <b>197 000 km²</b>. C’est plus petit que le Mali ou la Mauritanie, mais plus grand que la Gambie ou la Guinée-Bissau.')+
EX('Pour aller de Dakar à Kédougou, à l’autre bout du pays, il faut parcourir environ 700 km.')+
X('Cite les pays voisins du Sénégal en indiquant leur position.','Nord : Mauritanie ; est : Mali ; sud : Guinée et Guinée-Bissau ; la Gambie est enclavée à l’intérieur.'));

put(G+1,ess(['Le Sénégal compte 14 régions administratives.','Chaque région est divisée en départements, eux-mêmes divisés en communes.','Le gouverneur représente l’État dans la région, le préfet dans le département.'])+
P('Pour bien administrer un pays, on le découpe en territoires plus petits. Chaque Sénégalais habite dans une <b>commune</b>, un <b>département</b> et une <b>région</b>.')+
H('1. Les 14 régions')+P('Dakar, Thiès, Diourbel, Fatick, Kaolack, Kaffrine, Louga, Saint-Louis, Matam, Tambacounda, Kédougou, Kolda, Sédhiou et Ziguinchor.')+
EX('La région de <b>Dakar</b> est la plus petite, mais la plus peuplée. La région de <b>Tambacounda</b> est la plus grande par sa superficie.')+
H('2. Du plus grand au plus petit')+UL(['La <b>région</b>, dirigée par un <b>gouverneur</b>.','Le <b>département</b> (46 au total), dirigé par un <b>préfet</b>.','L’<b>arrondissement</b>, dirigé par un <b>sous-préfet</b>.','La <b>commune</b>, dirigée par un <b>maire</b> élu.'])+
Q('Qui représente l’État dans une région ?','Le gouverneur',['Le maire','Le préfet'],'Le gouverneur dans la région ; le préfet dans le département.')+
H('3. Pourquoi ce découpage ?')+P('Il permet de rapprocher l’administration des habitants : faire un extrait de naissance, construire une école ou un poste de santé, entretenir les routes.')+
BOX('Connais ton adresse administrative : ta commune, ton département, ta région.')+
X('Dans quelle région, quel département et quelle commune habites-tu ?','Réponse personnelle. Exemple : commune de Mbour, département de Mbour, région de Thiès.'));

put(G+2,ess(['Le Sénégal est un pays plat : la plupart des terres sont à moins de 100 m d’altitude.','Les points les plus hauts (environ 600 m) sont au sud-est, dans la région de Kédougou.','Les principaux sols : le sol dior (sableux), le sol deck (argileux), les sols des vallées.'])+
P('Si tu traverses le Sénégal en bus, tu vois surtout des plaines. Le relief devient plus élevé seulement tout au sud-est du pays.')+
H('1. Un pays de plaines')+DEF('Le <b>relief</b> est la forme du sol : plaines, plateaux, collines, montagnes. Le Sénégal est surtout formé de <b>plaines</b> et de <b>bas plateaux</b>.')+
UL(['Au sud-est, près de Kédougou, les collines du <b>Fouta-Djalon</b> dépassent 500 m.','À Dakar, les <b>Mamelles</b> sont deux petites collines (environ 100 m).','Sur la côte nord, entre Dakar et Saint-Louis, se trouvent les <b>Niayes</b> : des dunes et des cuvettes humides.'])+
Q('Où se trouvent les terres les plus hautes du Sénégal ?','Au sud-est (région de Kédougou)',['Sur la côte','Au nord, près du fleuve'],'Ce sont les contreforts du Fouta-Djalon, au sud-est.')+
H('2. Les sols')+UL(['Le sol <b>dior</b> : sableux et léger, idéal pour l’<b>arachide</b> et le mil (centre du pays).','Le sol <b>deck</b> : plus argileux et plus riche, il garde mieux l’eau.','Les sols des <b>vallées</b> (fleuve Sénégal, Casamance) : humides, bons pour le <b>riz</b>.','Les sols <b>latéritiques</b>, durs et rouges, au sud-est.'])+
EX('Les maraîchers des Niayes cultivent oignons, tomates et choux grâce à l’eau qui est proche de la surface.')+
X('Quel sol convient le mieux à l’arachide ?','Le sol dior, sableux et léger.'));

put(G+3,ess(['Le Sénégal a un climat tropical avec deux saisons : la saison sèche et la saison des pluies (hivernage).','L’hivernage dure environ de juillet à octobre.','Il pleut peu au nord et beaucoup au sud (Casamance).'])+
P('Au Sénégal, on ne parle pas d’été et d’hiver comme en Europe, mais de <b>saison sèche</b> et d’<b>hivernage</b>.')+
H('1. Les deux saisons')+UL(['<b>La saison sèche</b> (environ de novembre à juin) : pas de pluie ; il fait frais de décembre à février, très chaud en avril-mai.','<b>L’hivernage</b> (environ de juillet à octobre) : saison des pluies, chaude et humide. C’est la période des cultures.'])+
H('2. Les vents')+UL(['L’<b>harmattan</b> : vent chaud et sec venant du Sahara, chargé de poussière.','L’<b>alizé maritime</b> : vent frais et humide venant de l’océan, sur la côte.','La <b>mousson</b> : vent humide venu du sud-ouest, qui apporte les pluies de l’hivernage.'])+
Q('Comment s’appelle le vent chaud et sec venu du Sahara ?','L’harmattan',['La mousson','L’alizé'],'L’harmattan souffle du Sahara pendant la saison sèche.')+
H('3. Pluies du nord au sud')+DEF('Plus on va vers le <b>sud</b>, plus il pleut : environ 300 mm par an au nord (Podor) et plus de 1 200 mm en Casamance (Ziguinchor).')+
EX('C’est pour cela que la Casamance est verte, avec des forêts et des rizières, alors que le nord ressemble au Sahel.')+
X('Pourquoi les paysans attendent-ils l’hivernage avec impatience ?','Parce que les cultures (mil, arachide, maïs) ont besoin des pluies pour pousser.'));

put(G+4,ess(['Les principaux fleuves : le Sénégal, la Gambie et la Casamance ; le Saloum est un estuaire.','Le fleuve Sénégal naît en Guinée (Fouta-Djalon) et mesure environ 1 750 km.','Les barrages de Diama et de Manantali régulent l’eau du fleuve.'])+
P('L’eau des fleuves et des lacs sert à boire, à cultiver, à pêcher et à produire de l’électricité. Le Sénégal en compte plusieurs.')+
H('1. Le fleuve Sénégal')+P('Il prend sa source en Guinée, dans le massif du <b>Fouta-Djalon</b>, traverse le Mali, puis forme la frontière avec la Mauritanie avant de se jeter dans l’océan à <b>Saint-Louis</b>. Il mesure environ <b>1 750 km</b>.')+
DEF('Les pays du fleuve se sont unis dans l’<b>OMVS</b> (Organisation pour la mise en valeur du fleuve Sénégal), qui a construit le barrage de <b>Diama</b> (contre la remontée de l’eau salée) et celui de <b>Manantali</b> (au Mali, pour l’électricité).')+
H('2. Les autres cours d’eau')+UL(['La <b>Gambie</b> : elle traverse le Sénégal oriental (parc du Niokolo-Koba) puis la Gambie.','La <b>Casamance</b> : au sud, entourée de mangroves et de rizières.','Le <b>Saloum</b> : un grand estuaire où l’eau de mer remonte dans les terres (le delta du Saloum).'])+
Q('Où le fleuve Sénégal prend-il sa source ?','En Guinée (Fouta-Djalon)',['Au Mali','À Saint-Louis'],'Il naît dans le Fouta-Djalon, en Guinée.')+
H('3. Les lacs')+UL(['Le <b>lac de Guiers</b> : il fournit une grande partie de l’eau potable de Dakar.','Le <b>lac Rose</b> (Retba) : très salé, on y récolte du sel.'])+
INFO('Le lac Rose doit sa couleur à une petite algue qui aime l’eau très salée.')+
X('À quoi sert le barrage de Diama ?','À empêcher l’eau salée de la mer de remonter dans le fleuve, pour garder de l’eau douce pour l’agriculture et la boisson.'));

put(G+5,ess(['Du nord au sud, on trouve la steppe, la savane, puis la forêt.','La mangrove pousse dans l’eau salée des estuaires (Saloum, Casamance).','Les parcs nationaux protègent la nature : Niokolo-Koba, Djoudj, delta du Saloum.'])+
P('La végétation dépend de la pluie : peu de pluie, peu d’arbres ; beaucoup de pluie, beaucoup d’arbres. Elle change donc du nord au sud.')+
H('1. Du nord au sud')+UL(['<b>La steppe</b> (nord) : herbes courtes et arbres épineux comme les <b>acacias</b> (gommier).','<b>La savane</b> (centre) : hautes herbes et grands arbres dispersés : <b>baobab</b>, <b>rônier</b>, <b>kad</b>.','<b>La forêt</b> (sud, Casamance) : arbres plus serrés, fromagers, palmiers à huile, forêts-galeries le long des rivières.'])+
H('2. La mangrove')+DEF('La <b>mangrove</b> est une forêt de <b>palétuviers</b> qui pousse dans l’eau salée, au bord de la mer et des estuaires. Elle abrite des poissons, des huîtres et des oiseaux.')+
EX('Dans le delta du Saloum et en Casamance, les femmes récoltent des huîtres accrochées aux racines des palétuviers.')+
Q('Quel arbre est le symbole de la savane sénégalaise ?','Le baobab',['Le palétuvier','Le sapin'],'Le baobab est présent dans toute la savane.')+
H('3. Protéger la végétation')+UL(['Les <b>parcs nationaux</b> : Niokolo-Koba (lions, éléphants, chimpanzés), Djoudj (des millions d’oiseaux migrateurs), delta du Saloum.','Lutter contre les <b>feux de brousse</b> et la coupe abusive du bois.','Reboiser.'])+
X('Pourquoi y a-t-il plus d’arbres en Casamance qu’à Podor ?','Parce qu’il pleut beaucoup plus au sud (Casamance) qu’au nord (Podor).'));

put(G+6,ess(['Le Sénégal compte environ 18 millions d’habitants (recensement de 2023).','La population est jeune et inégalement répartie : très dense à l’ouest, peu dense à l’est.','Plusieurs ethnies vivent ensemble : Wolof, Pulaar, Sérère, Diola, Mandingue, Soninké…'])+
P('Qui sont les Sénégalais ? Combien sont-ils et où vivent-ils ? C’est ce qu’étudie la géographie de la population.')+
H('1. Combien d’habitants ?')+P('Au recensement de 2023, le Sénégal comptait environ <b>18 millions d’habitants</b>. La population augmente vite, car il naît beaucoup d’enfants.')+
DEF('La population sénégalaise est <b>jeune</b> : plus de la moitié des habitants ont moins de 20 ans.')+
H('2. Où vivent les Sénégalais ?')+UL(['L’<b>ouest</b> (Dakar, Thiès) est très peuplé : Dakar regroupe environ un quart de la population.','L’<b>est</b> (Tambacounda, Kédougou) est peu peuplé.','Beaucoup de jeunes quittent les villages pour la ville : c’est l’<b>exode rural</b>.'])+
Q('Quelle région est la plus peuplée ?','Dakar',['Tambacounda','Kédougou'],'Dakar concentre une grande partie de la population.')+
H('3. Une population diverse')+P('Les principaux groupes ethniques sont les <b>Wolofs</b>, les <b>Pulaar</b> (Peuls et Toucouleurs), les <b>Sérères</b>, les <b>Diolas</b>, les <b>Mandingues</b> et les <b>Soninkés</b>. Le français est la langue officielle ; le wolof, le pulaar, le sérère, le diola, le mandingue, le soninké et d’autres sont des langues nationales.')+
EX('Le <b>cousinage à plaisanterie</b> (entre Sérères et Diolas, par exemple) permet de se taquiner sans se fâcher : il renforce la paix entre les groupes.')+
X('Qu’est-ce que l’exode rural ?','C’est le départ des habitants des campagnes (surtout les jeunes) vers les villes, pour chercher du travail.'));

put(G+7,ess(['L’agriculture occupe une grande partie des Sénégalais : arachide, mil, riz, maïs, niébé, légumes.','L’élevage (bovins, moutons, chèvres) est surtout pratiqué par les Peuls.','La pêche est très importante : le Sénégal est un grand pays de pêche en Afrique.'])+
P('La terre, les troupeaux et la mer nourrissent le Sénégal et font vivre des millions de familles.')+
H('1. L’agriculture')+UL(['<b>Cultures d’exportation</b> : l’<b>arachide</b> (bassin arachidier : Kaolack, Kaffrine, Diourbel, Fatick), le coton (sud-est).','<b>Cultures vivrières</b> (pour se nourrir) : mil, sorgho, maïs, niébé, manioc.','<b>Le riz</b> : vallée du fleuve Sénégal et Casamance.','<b>Le maraîchage</b> : légumes des Niayes (oignons, choux, tomates).'])+
EX('Le Sénégal importe encore beaucoup de riz pour nourrir sa population : produire plus de riz dans la vallée du fleuve est un grand objectif du pays.')+
H('2. L’élevage')+P('On élève des bovins, des moutons, des chèvres et des volailles. Les éleveurs peuls pratiquent souvent la <b>transhumance</b> : ils déplacent leurs troupeaux à la recherche de pâturages et d’eau.')+
Q('Quelle culture est surtout produite dans le bassin arachidier ?','L’arachide',['Le riz','Le coton'],'Le bassin arachidier (centre-ouest) est la zone de l’arachide.')+
H('3. La pêche')+DEF('La <b>pêche artisanale</b> se fait en <b>pirogues</b> à Kayar, Joal, Mbour, Saint-Louis, Soumbédioune… Le poisson est un aliment essentiel et un produit d’exportation.')+
WARN('Trop de pêche fait diminuer les poissons : il faut respecter les périodes de repos biologique et protéger les jeunes poissons.')+
X('Quelle est la différence entre une culture vivrière et une culture d’exportation ?','La culture vivrière sert à nourrir la population (mil, maïs) ; la culture d’exportation est vendue à l’étranger (arachide, coton).'));

put(G+8,ess(['Industries : phosphates, ciment, huile d’arachide, transformation du poisson ; pétrole et gaz depuis peu.','Le port de Dakar est l’un des plus importants d’Afrique de l’Ouest.','Transports : routes et autoroute, TER, aéroport international Blaise-Diagne.'])+
P('Usines, marchés, ports, routes : ces activités créent des emplois et font circuler les marchandises.')+
H('1. L’industrie')+UL(['Les <b>phosphates</b> (Taïba, Thiès) servent à fabriquer des engrais.','Le <b>ciment</b>, l’huile d’arachide, les conserves de poisson.','Le <b>pétrole</b> (gisement de Sangomar) et le <b>gaz</b> exploités en mer depuis 2024–2025.'])+
H('2. Le commerce')+P('Le <b>port autonome de Dakar</b> accueille des navires du monde entier. Le Sénégal exporte du poisson, de l’arachide, des phosphates, de l’or ; il importe du riz, du pétrole raffiné, des véhicules, des médicaments.')+
EX('Dans les grands marchés comme Sandaga ou Tilène, et dans les loumas (marchés hebdomadaires) des villages, se fait aussi un commerce très important.')+
Q('Que fabrique-t-on avec les phosphates ?','Des engrais',['Du ciment','Du tissu'],'Les phosphates servent surtout à fabriquer des engrais.')+
H('3. Les transports')+UL(['Les <b>routes</b> et l’<b>autoroute à péage</b> Dakar–Diamniadio–AIBD.','Le <b>TER</b> (train express régional) entre Dakar et Diamniadio.','L’<b>aéroport international Blaise-Diagne</b> (AIBD), ouvert en 2017.','Les bateaux entre Dakar et Ziguinchor.'])+
X('Pourquoi le port de Dakar est-il important ?','Parce que la plupart des marchandises importées et exportées par le Sénégal (et en partie par le Mali) passent par lui.'));

put(G+9,ess(['L’Afrique compte 54 pays.','Le Sénégal est membre de la CEDEAO, de l’UEMOA, de l’Union africaine et de l’ONU.','Ces organisations favorisent la paix, le commerce et la coopération.'])+
P('Le Sénégal n’est pas seul : il travaille avec ses voisins africains et avec le reste du monde.')+
H('1. L’Afrique')+P('L’Afrique est le deuxième continent le plus peuplé du monde. Elle compte <b>54 pays</b>. Le Sénégal fait partie de l’<b>Afrique de l’Ouest</b>.')+
H('2. Les organisations africaines')+UL(['La <b>CEDEAO</b> (Communauté économique des États de l’Afrique de l’Ouest) : coopération et libre circulation entre ses pays membres.','L’<b>UEMOA</b> : 8 pays qui utilisent la même monnaie, le <b>franc CFA</b>.','L’<b>Union africaine</b> (UA), qui a remplacé l’OUA : elle réunit presque tous les pays d’Afrique.','L’<b>OMVS</b> : pour le fleuve Sénégal (avec la Mauritanie, le Mali et la Guinée).'])+
DEF('Grâce à la CEDEAO, un Sénégalais peut voyager dans les pays membres avec sa carte d’identité, sans visa.')+
Q('Quelle monnaie utilise le Sénégal ?','Le franc CFA',['L’euro','Le dalasi'],'Le Sénégal utilise le franc CFA, comme les autres pays de l’UEMOA.')+
H('3. Le Sénégal dans le monde')+P('Le Sénégal est membre de l’<b>ONU</b> depuis 1960 et de la <b>Francophonie</b>, dont le président Senghor fut l’un des fondateurs.')+
INFO('Des soldats sénégalais participent aux missions de paix de l’ONU dans plusieurs pays.')+
X('Cite deux organisations dont le Sénégal est membre et leur rôle.','Exemples : CEDEAO (coopération et libre circulation en Afrique de l’Ouest) ; UEMOA (monnaie commune, le franc CFA) ; ONU (paix dans le monde).'));

/* =========================== ÉDUCATION CIVIQUE =========================== */
const E='CM2|Éducation civique|';
put(E+0,ess(['Le drapeau du Sénégal : trois bandes verticales vert, or et rouge, avec une étoile verte au centre.','La devise : « Un Peuple – Un But – Une Foi ».','L’hymne national, « Le Lion rouge », a été écrit par Léopold Sédar Senghor.'])+
P('Chaque pays a des symboles qui le représentent et qui unissent ses habitants. Les connaître et les respecter, c’est être un bon citoyen.')+
H('1. Le drapeau')+P('Trois bandes verticales de même largeur : <b>vert</b>, <b>or</b> (jaune) et <b>rouge</b>, avec une <b>étoile verte à cinq branches</b> au centre.')+
UL(['<b>Vert</b> : l’espérance et la végétation.','<b>Or</b> : la richesse et les arts.','<b>Rouge</b> : le sang versé, le courage, la vie.','<b>L’étoile</b> : l’unité et l’espoir.'])+
H('2. La devise et l’hymne')+DEF('La devise du Sénégal est « <b>Un Peuple – Un But – Une Foi</b> ». L’hymne national s’intitule « <b>Le Lion rouge</b> » ; il commence par « Pincez tous vos koras, frappez les balafons ».')+
Q('Quelle est la devise du Sénégal ?','Un Peuple – Un But – Une Foi',['Liberté – Égalité – Fraternité','Travail – Famille – Patrie'],'La devise est « Un Peuple – Un But – Une Foi ».')+
H('3. Respecter les symboles')+BOX('Se lever et rester calme pendant l’hymne national · respecter le drapeau lors de la montée des couleurs · ne jamais l’abîmer.')+
INFO('Les armoiries du Sénégal montrent un lion et un baobab.')+
X('Que représente le rouge du drapeau ?','Le sang versé, le courage et la vie.'));

put(E+1,ess(['Le Sénégal est une république démocratique : le pouvoir appartient au peuple.','Le Président de la République est élu pour 5 ans ; le gouvernement applique la politique du pays.','L’Assemblée nationale vote les lois ; la justice fait respecter les lois.'])+
P('Dans une république, il y a des règles pour organiser le pouvoir. Elles sont écrites dans la <b>Constitution</b>, la loi la plus importante du pays.')+
H('1. Le pouvoir exécutif')+UL(['Le <b>Président de la République</b> est élu par tous les citoyens pour <b>5 ans</b>. Il est le chef de l’État et le chef des armées.','Le <b>Premier ministre</b> et les <b>ministres</b> forment le <b>gouvernement</b>, qui fait appliquer les lois.'])+
H('2. Le pouvoir législatif')+DEF('L’<b>Assemblée nationale</b> est formée de <b>députés</b> élus par le peuple. Ils <b>votent les lois</b> et contrôlent l’action du gouvernement.')+
H('3. Le pouvoir judiciaire')+P('Les <b>juges</b> et les <b>tribunaux</b> font respecter les lois et règlent les conflits. Le <b>Conseil constitutionnel</b> vérifie que les lois respectent la Constitution et proclame les résultats de l’élection présidentielle.')+
Q('Qui vote les lois ?','L’Assemblée nationale',['Le Président seul','Les maires'],'Les députés de l’Assemblée nationale votent les lois.')+
EX('Pour voter, il faut avoir 18 ans et être inscrit sur les listes électorales. Voter est un droit et un devoir du citoyen.')+
BOX('Séparer les trois pouvoirs (exécutif, législatif, judiciaire) évite qu’une seule personne ait tout le pouvoir.')+
X('Quels sont les trois pouvoirs et qui les exerce ?','Exécutif : le Président et le gouvernement ; législatif : l’Assemblée nationale ; judiciaire : les juges et tribunaux.'));

put(E+2,ess(['La commune est la collectivité la plus proche des habitants.','Elle est dirigée par un maire et un conseil municipal élus.','Elle s’occupe de l’état civil, de la propreté, des marchés, des écoles et des postes de santé.'])+
P('Pour déclarer une naissance, entretenir le marché ou éclairer les rues, on s’adresse à la <b>mairie</b>.')+
H('1. Qui dirige la commune ?')+DEF('Les habitants élisent un <b>conseil municipal</b>, qui choisit le <b>maire</b>. Le maire et ses adjoints gèrent la commune pendant leur mandat.')+
H('2. Que fait la commune ?')+UL(['L’<b>état civil</b> : actes de naissance, de mariage, de décès.','La <b>propreté</b> : ramassage des ordures, entretien des rues.','Les <b>marchés</b>, les <b>écoles</b> élémentaires, les <b>postes de santé</b>, l’éclairage public.'])+
EX('Quand un bébé naît, ses parents doivent le déclarer à la mairie. L’<b>acte de naissance</b> est indispensable pour s’inscrire à l’école et passer le CFEE.')+
Q('Qui dirige la commune ?','Le maire',['Le gouverneur','Le ministre'],'Le maire, choisi par le conseil municipal élu.')+
H('3. Le rôle des habitants')+P('Les habitants paient des impôts et taxes locales, participent aux journées de <b>set setal</b> (nettoyage), respectent les biens publics et votent aux élections locales.')+
BOX('Un bon citoyen prend soin de sa commune : il ne jette pas ses ordures dans la rue et respecte les équipements publics.')+
X('Pourquoi l’acte de naissance est-il important ?','Il prouve l’identité de l’enfant (nom, date et lieu de naissance, parents) ; il est nécessaire pour l’école, les examens et la carte d’identité.'));

put(E+3,ess(['Tous les enfants ont des droits, protégés par la Convention relative aux droits de l’enfant (1989).','Droits : un nom, l’éducation, la santé, la protection contre la violence et le travail dangereux, les loisirs.','Les enfants ont aussi des devoirs : respecter les autres, travailler à l’école, aider en famille.'])+
P('Un enfant a besoin d’être protégé et aidé pour grandir. C’est pourquoi le monde entier a reconnu des droits particuliers aux enfants.')+
H('1. Les droits de l’enfant')+DEF('La <b>Convention relative aux droits de l’enfant</b> a été adoptée par l’ONU en <b>1989</b>. Le Sénégal l’a signée et s’est engagé à la respecter.')+
UL(['Le droit à un <b>nom</b> et à une <b>nationalité</b>.','Le droit à l’<b>éducation</b> : aller à l’école.','Le droit à la <b>santé</b> : être soigné, vacciné, bien nourri.','Le droit d’être <b>protégé</b> contre la violence, les abus et le travail dangereux.','Le droit aux <b>loisirs</b> et au jeu, et le droit de donner son <b>avis</b>.'])+
Q('Quel texte international protège les droits de l’enfant ?','La Convention relative aux droits de l’enfant',['Le code de la route','La Charte du Mandé'],'Adoptée par l’ONU en 1989.')+
H('2. Les devoirs de l’enfant')+UL(['Respecter ses parents, ses maîtres et les autres.','Travailler sérieusement à l’école.','Aider dans les tâches de la maison selon son âge.','Respecter les biens d’autrui et l’environnement.'])+
WARN('Si un enfant est maltraité, il doit en parler à un adulte de confiance (parent, maître, directeur). Il existe aussi un numéro vert gratuit pour la protection des enfants.')+
X('Cite deux droits et deux devoirs de l’enfant.','Droits : aller à l’école, être soigné. Devoirs : respecter les autres, bien travailler à l’école.'));

put(E+4,ess(['Le piéton marche sur le trottoir et traverse au passage piéton, après avoir regardé à gauche, à droite, puis encore à gauche.','Le feu rouge veut dire stop ; le vert, on peut passer.','En moto, on porte un casque ; en voiture, on attache sa ceinture.'])+
P('Chaque année, beaucoup de personnes, dont des enfants, sont blessées sur les routes du Sénégal. Connaître les règles peut sauver des vies.')+
H('1. Le piéton')+UL(['Marcher sur le <b>trottoir</b>, ou sur le bord gauche de la route s’il n’y a pas de trottoir, pour voir les véhicules arriver.','Traverser au <b>passage piéton</b> (bandes blanches).','Avant de traverser : regarder à <b>gauche</b>, à <b>droite</b>, puis encore à <b>gauche</b>.','Ne jamais jouer au ballon sur la route.'])+
H('2. Les feux et les panneaux')+UL(['<b>Feu rouge</b> : on s’arrête. <b>Feu orange</b> : on ralentit. <b>Feu vert</b> : on passe.','Les panneaux ronds à bord rouge <b>interdisent</b> ; les triangles à bord rouge signalent un <b>danger</b>.'])+
Q('Que faut-il faire avant de traverser la route ?','Regarder à gauche, à droite, puis à gauche',['Courir vite','Fermer les yeux'],'On regarde à gauche, à droite, puis encore à gauche.')+
H('3. Dans les véhicules')+BOX('En voiture : <b>ceinture</b> attachée, enfants à l’arrière · en moto ou à vélo : <b>casque</b> · ne pas monter dans un véhicule surchargé · ne pas distraire le chauffeur.')+
EX('Sur la route de l’école, les « patrouilleurs scolaires » aident les élèves à traverser en sécurité.')+
X('Pourquoi faut-il marcher sur le bord gauche de la route quand il n’y a pas de trottoir ?','Pour voir les véhicules qui arrivent en face et pouvoir s’écarter.'));

put(E+5,ess(['L’hygiène, c’est l’ensemble des gestes qui protègent la santé.','Hygiène du corps : se laver, se brosser les dents, couper ses ongles.','Hygiène de l’alimentation et du milieu : eau potable, aliments propres, maison et cour propres.'])+
P('Beaucoup de maladies peuvent être évitées par des gestes simples de propreté.')+
H('1. L’hygiène du corps')+UL(['Prendre une douche chaque jour.','Se brosser les dents après les repas.','Couper ses ongles et se laver les mains au savon souvent.','Porter des vêtements propres.'])+
H('2. L’hygiène de l’alimentation')+UL(['Boire de l’<b>eau potable</b>.','Laver les fruits et les légumes.','Couvrir les aliments contre les mouches.','Ne pas manger d’aliments vendus au bord de la route dans la poussière.'])+
Q('Quand faut-il se laver les mains ?','Avant de manger et après les toilettes',['Une fois par semaine','Seulement le matin'],'Avant de manger et après les toilettes, au savon.')+
H('3. L’hygiène du milieu')+P('Balayer la maison et la cour, jeter les ordures dans une poubelle, ne pas laisser d’eau stagnante (moustiques), utiliser les toilettes.')+
WARN('Le tabac, l’alcool et la drogue détruisent la santé. Il ne faut jamais y toucher.')+
EX('Avec les vaccins, les campagnes de lavage des mains et les moustiquaires, des milliers de vies d’enfants sont sauvées chaque année au Sénégal.')+
X('Donne trois gestes d’hygiène que tu fais chaque jour.','Exemples : je me lave les mains avant de manger, je me brosse les dents, je prends une douche.'));

put(E+6,ess(['Protéger l’environnement, c’est protéger notre santé et l’avenir.','Les sachets plastiques et les ordures jetées partout polluent les sols, l’eau et tuent les animaux.','Chacun peut agir : set setal, planter des arbres, économiser l’eau et l’électricité.'])+
P('Notre quartier, notre école, nos plages et nos forêts sont notre bien commun. Les protéger est le devoir de chaque citoyen.')+
H('1. Les problèmes')+UL(['Les <b>déchets plastiques</b> jetés partout.','Les <b>feux de brousse</b> et la coupe abusive des arbres.','La <b>pollution</b> de l’air (fumées) et de la mer.'])+
DEF('Le Sénégal a adopté des lois pour réduire les <b>plastiques à usage unique</b> (sachets d’eau, gobelets), car ils ne se décomposent pas et bouchent les canalisations.')+
H('2. Les solutions')+UL(['Participer au <b>set setal</b> : nettoyer son quartier et son école.','<b>Trier</b> et recycler les déchets.','<b>Planter</b> et arroser des arbres (reboisement).','Économiser l’eau et l’électricité.'])+
Q('Comment appelle-t-on les journées de nettoyage du quartier au Sénégal ?','Le set setal',['La Tabaski','Le Magal'],'Le set setal signifie « rendre propre ».')+
EX('Des clubs environnement dans les écoles créent des jardins scolaires et plantent des arbres dans la cour.')+
BOX('Un geste chaque jour : ma poubelle, pas la rue !')+
X('Pourquoi ne faut-il pas brûler les sachets plastiques ?','Parce que leur fumée est toxique et dangereuse pour la santé.'));

put(E+7,ess(['Vivre ensemble, c’est respecter les autres, même s’ils sont différents (religion, ethnie, langue).','Au Sénégal, la tolérance religieuse, la teranga et le cousinage à plaisanterie favorisent la paix.','Les conflits se règlent par le dialogue, pas par la violence.'])+
P('Dans ta classe, il y a des élèves de différentes ethnies, langues et religions. Pourtant, vous apprenez et jouez ensemble : c’est le vivre ensemble.')+
H('1. La tolérance')+DEF('La <b>tolérance</b>, c’est accepter que les autres aient des idées, une religion ou une culture différentes des nôtres, et les respecter.')+
EX('Au Sénégal, musulmans et chrétiens vivent en paix : ils se rendent visite lors des fêtes de Tabaski, de Korité, de Noël ou de Pâques, et certaines familles comptent des membres des deux religions.')+
H('2. Les valeurs sénégalaises')+UL(['La <b>teranga</b> : l’hospitalité, l’accueil chaleureux des visiteurs.','Le <b>cousinage à plaisanterie</b> (kal) : se taquiner entre familles ou ethnies sans se fâcher.','La <b>solidarité</b> : s’entraider dans les moments difficiles.'])+
Q('Comment appelle-t-on l’hospitalité sénégalaise ?','La teranga',['Le set setal','Le kal'],'La teranga, c’est l’accueil chaleureux.')+
H('3. Régler les conflits')+BOX('Écouter l’autre · parler calmement · demander l’aide d’un adulte ou d’un médiateur · accepter de s’excuser et de pardonner.')+
WARN('La violence, les insultes et les moqueries sur l’origine ou la religion d’une personne sont interdites et blessent.')+
X('Que fais-tu si deux camarades se disputent dans la cour ?','Je les invite à se calmer et à s’expliquer, et si ça ne suffit pas, je préviens un maître.'));

C.push({override:true,lessons:LS});
})();
