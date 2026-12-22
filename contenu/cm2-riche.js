/* Sunu Jàng — CM2 : leçons de Sciences et d'Histoire réécrites, plus détaillées
   (introduction, parties, définitions, exemples de la vie au Sénégal, « Le savais-tu ? », question en cours de leçon, exercice corrigé).
   Rédigé pour Sunu Jàng. Remplace les anciennes versions (override). */
(function(){
const C=window.SJ_CONTENT=window.SJ_CONTENT||[];
const ess=a=>`<div class="ess"><b>L’essentiel en 30 secondes</b><ul>${a.map(x=>`<li>${x}</li>`).join('')}</ul></div>`;
const H=t=>`<h4>${t}</h4>`,P=t=>`<p>${t}</p>`,UL=a=>`<ul>${a.map(x=>`<li>${x}</li>`).join('')}</ul>`;
const DEF=t=>`<div class="def">${t}</div>`,EX=t=>`<div class="ex">${t}</div>`,BOX=t=>`<div class="box">${t}</div>`,INFO=t=>`<div class="info">${t}</div>`,WARN=t=>`<div class="warn">${t}</div>`;
const Q=(q,ok,ko,exp)=>`<div class="qcm"><p>${q}</p>${((a,r)=>a.slice(r).concat(a.slice(0,r)))([[ok,1],...ko.map(k=>[k,0])],q.length%(ko.length+1)).map(([t,v])=>`<button class="qo" data-ok="${v}">${t}</button>`).join('')}<div class="qx" data-t="${exp.replace(/"/g,'&quot;')}"></div></div>`;
const QS=(q,opts,exp)=>`<div class="qcm"><p>${q}</p>${opts.map(([t,v])=>`<button class="qo" data-ok="${v?1:0}">${t}</button>`).join('')}<div class="qx" data-t="${exp.replace(/"/g,'&quot;')}"></div></div>`;
const X=(q,a)=>`<div class="exo"><p>${q}</p><details><summary>Voir la correction</summary><p>${a}</p></details></div>`;
const LS={};const put=(k,html)=>{LS[k]={dur:Math.max(6,Math.round(html.replace(/<[^>]+>/g,'').length/170)),html}};

/* ============================ SCIENCES (IST) ============================ */
const S='CM2|Sciences (IST)|';
put(S+0,ess(['La digestion transforme les aliments en nutriments, assez petits pour passer dans le sang.','Trajet : bouche → œsophage → estomac → intestin grêle → gros intestin → anus.','Les nutriments passent dans le sang au niveau de l’intestin grêle.'])+
P('Quand tu manges ton thiéboudienne, ton corps ne peut pas utiliser directement le riz, le poisson ou les légumes. Il doit d’abord les <b>découper en tout petits morceaux</b> : c’est la digestion.')+
DEF('La <b>digestion</b> est la transformation des aliments en <b>nutriments</b>, des éléments si petits qu’ils peuvent passer dans le sang et nourrir tout le corps.')+
H('1. Le trajet des aliments')+P('Les aliments traversent un long tuyau, le <b>tube digestif</b> : bouche → œsophage → estomac → intestin grêle → gros intestin → anus.')+
UL(['<b>La bouche</b> : les dents coupent et broient, la langue mélange, la <b>salive</b> mouille les aliments et commence à les digérer.','<b>L’œsophage</b> : un tuyau qui conduit les aliments jusqu’à l’estomac.','<b>L’estomac</b> : une poche qui brasse les aliments avec le <b>suc gastrique</b> pendant 2 à 4 heures.','<b>L’intestin grêle</b> : environ 6 à 7 mètres, replié dans le ventre ! La digestion s’y termine.','<b>Le gros intestin</b> : il récupère l’eau. Ce qui reste forme les selles.'])+
EX('Mâche un morceau de pain longtemps sans l’avaler : il devient légèrement sucré. C’est la salive qui commence déjà à transformer l’amidon en sucre.')+
H('2. Le passage dans le sang')+P('Dans l’intestin grêle, les nutriments traversent la paroi de l’intestin et passent dans le sang : c’est l’<b>absorption</b>. Le sang les transporte ensuite vers tous les organes : les muscles, le cerveau, le cœur…')+
P('Deux <b>glandes</b> aident à digérer : le <b>foie</b>, qui fabrique la bile, et le <b>pancréas</b>.')+
Q('Où les nutriments passent-ils dans le sang ?','Dans l’intestin grêle',['Dans l’estomac','Dans la bouche'],'Dans l’intestin grêle : c’est l’absorption.')+
H('3. Bien digérer')+BOX('Mâcher lentement · se laver les mains avant de manger · se brosser les dents après les repas · boire de l’eau propre · éviter de trop manger le soir.')+
INFO('Ton intestin grêle déplié mesurerait la longueur d’une salle de classe !')+
X('Range dans l’ordre : estomac, anus, bouche, intestin grêle, œsophage, gros intestin.','Bouche → œsophage → estomac → intestin grêle → gros intestin → anus.'));

put(S+1,ess(['Respirer, c’est faire entrer de l’air (inspiration) et le faire sortir (expiration).','L’air passe par : nez → trachée → bronches → poumons.','Dans les poumons, le sang prend l’oxygène et rejette le gaz carbonique.'])+
P('Tu respires environ <b>15 fois par minute</b>, même quand tu dors. Sans respirer, on ne peut pas vivre plus de quelques minutes : la respiration apporte au corps l’<b>oxygène</b> dont il a besoin.')+
H('1. Le trajet de l’air')+P('L’air entre par le <b>nez</b> (ou la bouche), descend par la <b>trachée</b>, puis par les deux <b>bronches</b> jusqu’aux <b>poumons</b>. Dans les poumons, il arrive dans des millions de petits sacs : les <b>alvéoles</b>.')+
WARN('Respire de préférence par le nez : les poils et le mucus du nez filtrent la poussière et réchauffent l’air.')+
H('2. Inspiration et expiration')+UL(['<b>Inspiration</b> : la poitrine se soulève, les poumons se remplissent d’air riche en oxygène.','<b>Expiration</b> : la poitrine s’abaisse, l’air chargé de <b>gaz carbonique</b> ressort.'])+
EX('Pose ta main sur ta poitrine : tu la sens monter quand tu inspires et descendre quand tu expires. Après une course ou un match de foot, tu respires beaucoup plus vite, car tes muscles ont besoin de plus d’oxygène.')+
H('3. Les échanges dans les poumons')+DEF('Dans les alvéoles, le sang <b>prend l’oxygène</b> de l’air et <b>rejette le gaz carbonique</b>. C’est pour cela que l’air expiré contient moins d’oxygène et plus de gaz carbonique.')+
Q('Quel gaz le corps rejette-t-il en expirant ?','Le gaz carbonique',['L’oxygène','La vapeur de sel'],'On rejette le gaz carbonique (et un peu de vapeur d’eau).')+
H('4. Protéger ses poumons')+BOX('Ne jamais fumer · éviter la fumée des feux de bois dans une pièce fermée · aérer la maison · faire du sport.')+
INFO('Le tabac abîme les alvéoles : un fumeur s’essouffle beaucoup plus vite qu’un non-fumeur.')+
X('Complète : l’air entre par le …, passe par la …, les … et arrive dans les … .','nez, trachée, bronches, poumons (alvéoles).'));

put(S+2,ess(['Le cœur est une pompe qui fait circuler le sang dans tout le corps.','Les artères partent du cœur, les veines y reviennent.','Le sang transporte l’oxygène et les nutriments, et ramasse les déchets.'])+
P('Pose deux doigts sur ton poignet : tu sens des petits coups réguliers. C’est ton <b>pouls</b> : à chaque battement, ton cœur pousse le sang dans tes vaisseaux.')+
H('1. Le cœur, une pompe')+P('Le cœur est un <b>muscle</b> de la taille de ton poing, placé dans la poitrine, un peu à gauche. Il bat environ <b>70 à 90 fois par minute</b> chez un enfant au repos, toute la vie, sans jamais s’arrêter.')+
H('2. Les vaisseaux sanguins')+UL(['Les <b>artères</b> conduisent le sang du cœur vers les organes.','Les <b>veines</b> ramènent le sang des organes vers le cœur.','Les <b>capillaires</b>, très fins, relient les artères aux veines dans les organes.'])+
H('3. À quoi sert le sang ?')+DEF('Le <b>sang</b> transporte l’<b>oxygène</b> (pris dans les poumons) et les <b>nutriments</b> (pris dans l’intestin) vers tous les organes. Au retour, il ramène les <b>déchets</b> : le gaz carbonique vers les poumons, les autres déchets vers les reins.')+
EX('Pendant un match de football, ton cœur bat plus vite : il envoie plus de sang, donc plus d’oxygène, à tes muscles qui travaillent.')+
Q('Quels vaisseaux conduisent le sang du cœur vers les organes ?','Les artères',['Les veines','Les bronches'],'Les artères partent du cœur ; les veines y reviennent.')+
H('4. Prendre soin de son cœur')+BOX('Faire du sport régulièrement · manger peu salé et peu gras · ne pas fumer · bien dormir.')+
INFO('En une journée, ton cœur bat plus de 100 000 fois !')+
X('Compte ton pouls pendant 15 secondes, puis multiplie par 4. Que trouves-tu ?','Tu obtiens ton nombre de battements par minute (environ 70 à 90 au repos). Refais-le après avoir couru : il est beaucoup plus élevé.'));

put(S+3,ess(['Il existe 3 groupes d’aliments : énergétiques, bâtisseurs, protecteurs.','Un repas équilibré contient les trois groupes, et de l’eau.','Trop de sucre, de sel ou de gras rend malade.'])+
P('Ton corps est comme une maison en construction : il a besoin de <b>combustible</b> pour avoir de l’énergie, de <b>briques</b> pour grandir et de <b>protections</b> pour rester en bonne santé.')+
H('1. Les trois groupes d’aliments')+UL(['<b>Aliments énergétiques</b> (donnent de la force) : riz, mil, maïs, pain, manioc, huile, sucre.','<b>Aliments bâtisseurs</b> (font grandir) : poisson, viande, œufs, lait, niébé, arachide.','<b>Aliments protecteurs</b> (protègent contre les maladies) : fruits et légumes, comme la mangue, l’orange, le bissap, le chou, la carotte, le gombo.'])+
EX('Un bon thiéboudienne est un repas équilibré : le riz (énergétique), le poisson (bâtisseur) et les légumes (protecteurs). Avec une orange au dessert, c’est parfait !')+
H('2. L’eau')+P('Le corps contient environ <b>60 % d’eau</b>. Il faut boire souvent de l’<b>eau potable</b>, surtout quand il fait chaud.')+
Q('Le niébé appartient au groupe des aliments…','bâtisseurs',['énergétiques','protecteurs'],'Le niébé est riche en protéines : il fait grandir.')+
H('3. Les maladies de la mauvaise alimentation')+UL(['<b>Kwashiorkor</b> : manque de protéines (ventre gonflé, cheveux qui changent de couleur).','<b>Marasme</b> : manque de nourriture en général (maigreur extrême).','Trop de sucre, de sel ou de gras : obésité, diabète, tension.'])+
BOX('Manger varié · 3 repas par jour avec un petit-déjeuner · des fruits et des légumes chaque jour · peu de bonbons et de boissons sucrées.')+
X('Classe ces aliments : mil, œuf, mangue, huile, poisson, salade.','Énergétiques : mil, huile. Bâtisseurs : œuf, poisson. Protecteurs : mangue, salade.'));

put(S+4,ess(['Les microbes (virus, bactéries, parasites) provoquent des maladies.','Le paludisme est transmis par la piqûre du moustique anophèle.','Se laver les mains, dormir sous moustiquaire et se faire vacciner protègent.'])+
P('Beaucoup de maladies sont causées par des êtres vivants invisibles à l’œil nu : les <b>microbes</b>. La bonne nouvelle : on peut éviter la plupart d’entre elles avec des gestes simples.')+
H('1. Le paludisme')+P('C’est l’une des maladies les plus fréquentes au Sénégal, surtout pendant l’hivernage. Il est causé par un parasite transmis par la piqûre du <b>moustique anophèle femelle</b>.')+
UL(['Signes : forte fièvre, frissons, maux de tête, fatigue.','Il faut aller vite au poste de santé : le paludisme se soigne, mais il peut être mortel s’il n’est pas traité.'])+
BOX('Dormir sous une <b>moustiquaire imprégnée</b> · vider les eaux stagnantes (pneus, boîtes) où pondent les moustiques · consulter dès la fièvre.')+
H('2. Les maladies de l’eau sale')+P('Le <b>choléra</b>, la <b>fièvre typhoïde</b> et les diarrhées viennent souvent de l’eau ou des aliments sales.')+
Q('Quel animal transmet le paludisme ?','Le moustique anophèle',['La mouche','Le criquet'],'C’est la femelle du moustique anophèle qui le transmet en piquant.')+
H('3. Se protéger')+UL(['<b>Se laver les mains</b> au savon avant de manger et après les toilettes.','<b>Se faire vacciner</b> : le vaccin protège contre la rougeole, la poliomyélite, le tétanos…','Couvrir les aliments contre les mouches.'])+
INFO('Se laver les mains au savon pendant 20 secondes élimine la plupart des microbes.')+
X('Donne trois gestes pour éviter le paludisme.','Dormir sous une moustiquaire imprégnée ; supprimer les eaux stagnantes ; aller au poste de santé dès les premiers signes de fièvre.'));

put(S+5,ess(['Une plante a besoin d’eau, de lumière, d’air et de sels minéraux.','Les racines absorbent l’eau ; les feuilles fabriquent la nourriture grâce à la lumière.','La fleur donne le fruit, et le fruit contient les graines.'])+
P('Le baobab, le mil, le manguier, l’arachide : les plantes nous nourrissent, nous soignent et nous donnent de l’ombre. Comment vivent-elles ?')+
H('1. Les parties de la plante')+UL(['<b>Les racines</b> : elles fixent la plante et absorbent l’eau et les sels minéraux du sol.','<b>La tige</b> : elle porte les feuilles et transporte la sève.','<b>Les feuilles</b> : elles fabriquent la nourriture de la plante.','<b>La fleur</b> : elle sert à la reproduction.'])+
H('2. Comment une plante se nourrit')+DEF('Grâce à la <b>lumière du soleil</b>, les feuilles vertes fabriquent leur nourriture à partir de l’eau et du gaz carbonique de l’air. En même temps, elles rejettent de l’<b>oxygène</b> : c’est la <b>photosynthèse</b>.')+
EX('Une plante gardée dans un placard sombre jaunit et finit par mourir : sans lumière, elle ne peut plus fabriquer sa nourriture.')+
Q('Quelle partie de la plante absorbe l’eau du sol ?','Les racines',['Les feuilles','La fleur'],'Les racines absorbent l’eau et les sels minéraux.')+
H('3. De la fleur à la graine')+P('Les insectes (abeilles, papillons) transportent le <b>pollen</b> d’une fleur à l’autre : c’est la <b>pollinisation</b>. La fleur se transforme alors en <b>fruit</b>, qui contient les <b>graines</b>. Une graine semée donne une nouvelle plante : c’est la <b>germination</b>.')+
INFO('Le baobab peut vivre plus de 1 000 ans et stocker des milliers de litres d’eau dans son tronc.')+
X('Que faut-il à une graine de mil pour germer ?','De l’eau, de l’air et une température douce (la chaleur de l’hivernage). La lumière devient nécessaire dès que les premières feuilles sortent.'));

put(S+6,ess(['Les animaux se nourrissent de plantes (herbivores), d’autres animaux (carnivores) ou des deux (omnivores).','Une chaîne alimentaire montre « qui est mangé par qui ».','Elle commence toujours par une plante verte.'])+
P('Dans la savane, le criquet mange les feuilles de mil, la poule mange le criquet… Tous les êtres vivants sont reliés par leur nourriture.')+
H('1. Les régimes alimentaires')+UL(['<b>Herbivores</b> : ils mangent des végétaux (vache, chèvre, mouton, criquet).','<b>Carnivores</b> : ils mangent d’autres animaux (lion, chat, serpent).','<b>Omnivores</b> : ils mangent des deux (poule, homme, porc).'])+
H('2. La chaîne alimentaire')+DEF('Une <b>chaîne alimentaire</b> est une suite d’êtres vivants où chacun est mangé par le suivant. La flèche se lit « <b>est mangé par</b> ».')+
EX('Mil → criquet → poule → serpent. Le mil est le <b>producteur</b> (il fabrique sa nourriture grâce au soleil) ; les autres sont des <b>consommateurs</b>.')+
Q('Par quoi commence toujours une chaîne alimentaire ?','Une plante verte',['Un carnivore','Un omnivore'],'Seules les plantes vertes fabriquent leur nourriture : elles sont au début de chaque chaîne.')+
H('3. L’équilibre de la nature')+P('Si on tue tous les serpents, les poules et les rats deviennent trop nombreux et mangent les récoltes. Chaque être vivant a sa place : il faut protéger la nature.')+
INFO('Les vautours et les termites sont des « nettoyeurs » : ils mangent les cadavres et les déchets.')+
X('Construis une chaîne avec : lion, herbe, gazelle.','Herbe → gazelle → lion.'));

put(S+7,ess(['L’eau existe sous trois états : solide (glace), liquide, gazeux (vapeur).','Chaleur : la glace fond, l’eau s’évapore ; froid : la vapeur se condense, l’eau gèle.','L’eau potable est une eau sans danger : on peut la rendre potable en la faisant bouillir, en la filtrant ou avec de l’eau de Javel.'])+
P('L’eau est partout : dans la mer, les fleuves, les nuages, et même dans ton corps. Elle change d’état selon la température.')+
H('1. Les trois états de l’eau')+UL(['<b>Solide</b> : la glace (dans le congélateur).','<b>Liquide</b> : l’eau du robinet, de la mer, du fleuve Sénégal.','<b>Gazeux</b> : la vapeur d’eau, invisible (au-dessus d’une marmite qui bout).'])+
H('2. Les changements d’état')+UL(['<b>Fusion</b> : la glace fond (solide → liquide).','<b>Évaporation</b> : l’eau devient vapeur (liquide → gaz).','<b>Condensation</b> : la vapeur redevient eau (gaz → liquide), comme la buée sur une bouteille froide.','<b>Solidification</b> : l’eau gèle (liquide → solide).'])+
EX('Le linge étendu au soleil sèche parce que l’eau s’évapore. Les marais salants du Lac Rose produisent du sel de la même façon : le soleil évapore l’eau et le sel reste.')+
Q('La buée sur une bouteille sortie du réfrigérateur est due à…','la condensation',['la fusion','l’évaporation'],'La vapeur d’eau de l’air se condense au contact du froid.')+
H('3. Le cycle de l’eau')+P('Le soleil évapore l’eau des mers ; la vapeur monte, se refroidit et forme les <b>nuages</b> ; il <b>pleut</b> ; l’eau ruisselle vers les fleuves et retourne à la mer.')+
H('4. Une eau potable')+BOX('Faire bouillir l’eau · la filtrer · ajouter quelques gouttes d’eau de Javel et attendre · couvrir les canaris et les seaux.')+
X('Comment rendre potable l’eau d’un puits ?','La filtrer puis la faire bouillir, ou ajouter quelques gouttes d’eau de Javel et attendre 30 minutes avant de la boire.'));

put(S+8,ess(['Un circuit électrique simple : une pile, des fils, une lampe et un interrupteur.','Le courant passe seulement si le circuit est fermé.','L’électricité est dangereuse : ne jamais toucher une prise ou un fil dénudé.'])+
P('La lampe, la télévision, le ventilateur, le téléphone qu’on recharge : l’électricité est partout. Comment fonctionne-t-elle ?')+
H('1. Le circuit électrique')+P('Pour allumer une lampe, il faut un <b>générateur</b> (une pile), des <b>fils conducteurs</b> et un <b>récepteur</b> (la lampe). Un <b>interrupteur</b> permet d’ouvrir ou de fermer le circuit.')+
DEF('Un circuit est <b>fermé</b> quand le courant peut faire le tour complet : la lampe s’allume. S’il est <b>ouvert</b> (fil coupé, interrupteur ouvert), la lampe s’éteint.')+
H('2. Conducteurs et isolants')+UL(['<b>Conducteurs</b> : ils laissent passer le courant (métaux : cuivre, fer, aluminium).','<b>Isolants</b> : ils ne le laissent pas passer (plastique, bois sec, caoutchouc, verre).'])+
EX('Les fils électriques sont en cuivre (conducteur) entourés de plastique (isolant), pour qu’on puisse les toucher sans danger.')+
Q('Lequel de ces objets est un conducteur ?','Une clé en fer',['Une règle en plastique','Une gomme'],'Les métaux sont conducteurs.')+
H('3. Les dangers de l’électricité')+WARN('Ne jamais mettre les doigts ou un objet dans une prise · ne pas toucher un appareil électrique avec les mains mouillées · s’éloigner d’un fil tombé par terre et prévenir un adulte.')+
INFO('L’eau conduit l’électricité : c’est pourquoi l’électricité est si dangereuse près de l’eau.')+
X('Pourquoi la lampe ne s’allume-t-elle pas si un fil est débranché ?','Parce que le circuit est ouvert : le courant ne peut plus faire le tour complet.'));

put(S+9,ess(['L’environnement, c’est tout ce qui nous entoure : air, eau, sol, plantes, animaux.','Il est menacé par les déchets plastiques, la coupe des arbres et la pollution.','Les énergies renouvelables (soleil, vent) ne s’épuisent pas et polluent peu.'])+
P('Les sachets plastiques dans les rues, les arbres coupés pour le charbon, la fumée des voitures : notre environnement est en danger. Chacun peut agir.')+
H('1. Les menaces')+UL(['<b>Les déchets plastiques</b> : ils mettent des centaines d’années à disparaître et tuent les animaux qui les avalent (moutons, tortues de mer).','<b>La déforestation</b> : couper les arbres sans en replanter fait avancer le désert et appauvrit le sol.','<b>La pollution</b> de l’air (fumées) et de l’eau (déchets jetés dans la mer).'])+
EX('La Grande Muraille Verte est un projet africain qui plante des arbres du Sénégal jusqu’à Djibouti pour arrêter l’avancée du désert.')+
H('2. Les sources d’énergie')+UL(['<b>Énergies non renouvelables</b> : pétrole, gaz, charbon. Elles s’épuisent et polluent.','<b>Énergies renouvelables</b> : le <b>soleil</b> (panneaux solaires), le <b>vent</b> (éoliennes), l’eau des barrages. Elles ne s’épuisent pas.'])+
INFO('Le Sénégal possède des centrales solaires et un grand parc éolien à Taïba Ndiaye, dans la région de Thiès.')+
Q('Laquelle de ces énergies est renouvelable ?','L’énergie solaire',['Le pétrole','Le charbon'],'Le soleil ne s’épuise pas.')+
H('3. Ce que je peux faire')+BOX('Jeter les déchets dans une poubelle · utiliser moins de sachets plastiques · planter et arroser un arbre · éteindre la lumière en quittant une pièce · ne pas gaspiller l’eau.')+
X('Donne deux actions pour protéger l’environnement à l’école.','Exemples : organiser un « set setal » (nettoyage) de la cour ; planter et entretenir des arbres ; trier les déchets.'));

/* ================================ HISTOIRE ================================ */
const Hh='CM2|Histoire|';
put(Hh+0,ess(['Le Ghana est le plus ancien grand empire d’Afrique de l’Ouest (du IVe au XIe siècle environ).','Sa capitale était Koumbi Saleh ; le roi portait le titre de Kaya Maghan, « le roi de l’or ».','Il s’enrichit grâce au commerce de l’or et du sel ; il disparaît après l’attaque des Almoravides (1076).'])+
P('Bien avant l’arrivée des Européens, l’Afrique de l’Ouest a connu de grands empires riches et organisés. Le premier d’entre eux est l’<b>empire du Ghana</b>, fondé par les <b>Soninkés</b>.')+
H('1. Où et quand ?')+P('L’empire du Ghana se trouvait entre le fleuve Sénégal et le fleuve Niger, dans le sud de la Mauritanie et l’ouest du Mali actuels. Il a duré du <b>IVe au XIe siècle</b> environ. (Attention : le pays actuel appelé Ghana a seulement repris son nom.)')+
H('2. Un empire riche')+P('Le roi, appelé <b>Kaya Maghan</b> (« le roi de l’or »), contrôlait les mines d’or du Bambouk et du Bouré. Les commerçants arabes et berbères traversaient le Sahara avec leurs caravanes de chameaux pour échanger du <b>sel</b> contre de l’<b>or</b> : c’est le <b>commerce transsaharien</b>.')+
EX('On raconte qu’à cette époque, le sel était si rare au sud du Sahara qu’il pouvait s’échanger contre son poids en or !')+
DEF('La capitale, <b>Koumbi Saleh</b>, avait deux villes : la ville royale et la ville des commerçants musulmans, avec ses mosquées.')+
Q('Que signifie le titre « Kaya Maghan » ?','Le roi de l’or',['Le roi du sel','Le chef de guerre'],'Le roi du Ghana contrôlait l’or : on l’appelait Kaya Maghan, le roi de l’or.')+
H('3. La fin de l’empire')+P('En <b>1076</b>, les <b>Almoravides</b>, des guerriers berbères venus du nord, s’emparent de Koumbi Saleh. L’empire s’affaiblit ensuite et se divise en petits royaumes. Plus tard, l’empire du Mali prend sa place.')+
INFO('Les ruines de Koumbi Saleh ont été retrouvées en Mauritanie par des archéologues.')+
X('Quels produits s’échangeaient dans le commerce transsaharien ?','Le sel (venu du Sahara) contre l’or (venu du sud), mais aussi des tissus, du cuivre et des chevaux.'));

put(Hh+1,ess(['L’empire du Mali est fondé par Soundiata Keïta après la bataille de Kirina (1235).','Il est organisé par la Charte du Mandé (Kouroukan Fouga).','Son roi le plus célèbre, Kankou Moussa, fit un pèlerinage à La Mecque en 1324.'])+
P('Après la chute du Ghana, un nouveau grand empire apparaît au XIIIe siècle : l’<b>empire du Mali</b>, l’un des plus vastes et des plus riches du monde à son époque.')+
H('1. Soundiata Keïta, le fondateur')+P('Les griots racontent l’histoire de <b>Soundiata Keïta</b>, un prince malinké qui, enfant, ne pouvait pas marcher. Devenu un grand guerrier, il bat le roi <b>Soumaoro Kanté</b> à la <b>bataille de Kirina en 1235</b> et fonde l’empire du Mali.')+
DEF('La <b>Charte du Mandé</b> (ou <b>Kouroukan Fouga</b>) est un ensemble de règles adoptées sous Soundiata : respect de la vie humaine, organisation de la société, entraide entre les familles.')+
H('2. Kankou Moussa, le roi le plus riche')+P('En <b>1324</b>, l’empereur (le <b>mansa</b>) <b>Kankou Moussa</b> part en pèlerinage à La Mecque avec des milliers de personnes et beaucoup d’or. Il en distribue tellement en Égypte que le prix de l’or y baisse pendant des années !')+
EX('À son retour, il fait construire des mosquées, comme la mosquée de <b>Djingareyber</b> à <b>Tombouctou</b>, qui devient un grand centre d’études.')+
Q('Qui a fondé l’empire du Mali ?','Soundiata Keïta',['Kankou Moussa','Sonni Ali Ber'],'Soundiata Keïta fonde l’empire après la bataille de Kirina (1235).')+
H('3. Le déclin')+P('À partir du XVe siècle, l’empire s’affaiblit à cause des disputes pour le pouvoir et des attaques de ses voisins, notamment l’empire songhaï.')+
INFO('Une partie de l’actuel Sénégal oriental faisait partie de l’empire du Mali.')+
X('Pourquoi Kankou Moussa est-il célèbre ?','Pour son pèlerinage à La Mecque en 1324, où il montra l’immense richesse de son empire, et pour les mosquées qu’il fit construire, notamment à Tombouctou.'));

put(Hh+2,ess(['L’empire songhaï a pour capitale Gao, sur le fleuve Niger.','Ses grands rois : Sonni Ali Ber (1464–1492) et Askia Mohammed (1493–1528).','Il tombe en 1591, battu par l’armée marocaine à Tondibi.'])+
P('Au XVe siècle, le plus grand empire d’Afrique de l’Ouest est celui des <b>Songhaï</b>, installés le long du <b>fleuve Niger</b>.')+
H('1. Sonni Ali Ber, le conquérant')+P('<b>Sonni Ali Ber</b> (1464–1492) est un grand chef militaire. Avec sa cavalerie et sa flotte de pirogues sur le Niger, il conquiert <b>Tombouctou</b> et <b>Djenné</b> et agrandit beaucoup l’empire.')+
H('2. Askia Mohammed, l’organisateur')+P('<b>Askia Mohammed</b> (1493–1528) organise l’empire : il le divise en provinces, crée une armée permanente, unifie les poids et mesures, et développe l’enseignement.')+
EX('À Tombouctou, l’université de <b>Sankoré</b> accueillait des milliers d’étudiants. Des manuscrits de cette époque sont encore conservés aujourd’hui.')+
Q('Quelle était la capitale de l’empire songhaï ?','Gao',['Koumbi Saleh','Niani'],'La capitale était Gao, sur le fleuve Niger.')+
H('3. La chute')+P('En <b>1591</b>, l’armée du sultan du Maroc, équipée d’<b>armes à feu</b>, bat les Songhaï à la <b>bataille de Tondibi</b>. L’empire se divise ensuite en petits royaumes.')+
DEF('Ghana, Mali et Songhaï sont les trois grands empires du Soudan occidental. Ils doivent leur richesse au commerce transsaharien et ont fait de villes comme Tombouctou de grands centres du savoir.')+
X('Range ces empires dans l’ordre chronologique : Songhaï, Ghana, Mali.','Ghana (IVe–XIe s.), Mali (XIIIe–XVe s.), Songhaï (XVe–XVIe s.).'));

put(Hh+3,ess(['Le Tekrour (vallée du fleuve Sénégal) est l’un des plus anciens royaumes du pays.','Le Djolof, fondé par Ndiadiane Ndiaye, réunit plusieurs royaumes wolofs.','Au XVIe siècle, il éclate : naissent le Cayor, le Baol, le Walo, puis le Sine et le Saloum restent indépendants.'])+
P('Avant la colonisation, le territoire du Sénégal était partagé entre plusieurs <b>royaumes</b>, chacun avec son roi, son armée et ses traditions.')+
H('1. Le Tekrour')+P('Dans la vallée du fleuve Sénégal, le <b>Tekrour</b> est l’un des plus anciens royaumes (il existe déjà au IXe siècle). Ses habitants, les ancêtres des Toucouleurs, sont parmi les premiers en Afrique de l’Ouest à adopter l’islam. Plus tard, cette région devient le <b>Fouta Toro</b>.')+
H('2. Le Djolof')+P('Selon la tradition, <b>Ndiadiane Ndiaye</b> fonde le <b>Djolof</b>, qui réunit sous son autorité les pays wolofs : le Walo, le Cayor, le Baol. Le roi du Djolof porte le titre de <b>Bourba</b>.')+
H('3. L’éclatement en royaumes')+P('Au milieu du <b>XVIe siècle</b>, le Cayor se libère du Djolof (bataille de Danki), puis les autres royaumes deviennent indépendants. Chaque roi a son titre :')+
UL(['<b>Damel</b> du Cayor','<b>Teigne</b> du Baol','<b>Brak</b> du Walo','<b>Bour</b> du Sine et <b>Bour</b> du Saloum (royaumes sérères)'])+
EX('Au sud, le royaume du <b>Gabou</b> (mandingue) dominait une partie de la Casamance et de la Guinée-Bissau actuelles.')+
Q('Quel était le titre du roi du Cayor ?','Le Damel',['Le Brak','Le Teigne'],'Damel du Cayor, Teigne du Baol, Brak du Walo.')+
INFO('La capitale du Cayor était Mboul. Les rois étaient choisis dans des familles royales précises.')+
X('Associe chaque titre à son royaume : Brak, Teigne, Bour.','Brak → Walo ; Teigne → Baol ; Bour → Sine (et Saloum).'));

put(Hh+4,ess(['La traite négrière est le commerce des esclaves africains, surtout du XVIe au XIXe siècle.','Des millions d’Africains ont été déportés vers les Amériques (commerce triangulaire).','L’île de Gorée est un symbole de cette tragédie ; la France abolit l’esclavage en 1848.'])+
P('Pendant plus de trois siècles, des millions d’hommes, de femmes et d’enfants africains ont été capturés, vendus et emmenés de force de l’autre côté de l’océan. C’est l’une des plus grandes tragédies de l’histoire.')+
H('1. Le commerce triangulaire')+UL(['Les navires partent d’<b>Europe</b> avec des tissus, des armes, de l’alcool.','En <b>Afrique</b>, ces marchandises sont échangées contre des captifs.','En <b>Amérique</b>, les esclaves sont vendus pour travailler dans les plantations (canne à sucre, coton, café). Les navires rentrent en Europe chargés de ces produits.'])+
DEF('On estime qu’au moins <b>12 millions</b> d’Africains ont été déportés vers les Amériques par la traite atlantique. Beaucoup sont morts pendant la traversée, entassés dans les cales des bateaux.')+
H('2. Gorée, un lieu de mémoire')+P('L’<b>île de Gorée</b>, en face de Dakar, avec sa <b>Maison des esclaves</b>, est devenue le symbole de la traite. Elle est inscrite au patrimoine mondial de l’UNESCO et reçoit des visiteurs du monde entier.')+
Q('Vers quel continent les esclaves étaient-ils surtout déportés ?','L’Amérique',['L’Asie','L’Océanie'],'Ils étaient emmenés de force vers les plantations des Amériques.')+
H('3. Les conséquences et l’abolition')+UL(['L’Afrique perd une grande partie de ses jeunes et de ses forces de travail.','Des guerres sont provoquées pour capturer des esclaves.','La France abolit définitivement l’esclavage en <b>1848</b>.'])+
X('Quelles sont les trois étapes du commerce triangulaire ?','Europe → Afrique (marchandises contre captifs) ; Afrique → Amérique (vente des esclaves) ; Amérique → Europe (sucre, coton, café).'));

put(Hh+5,ess(['Au XIXe siècle, la France conquiert le Sénégal par les armes.','Le gouverneur Faidherbe (à partir de 1854) dirige la conquête depuis Saint-Louis.','En 1895 est créée l’AOF (Afrique occidentale française) ; Dakar en devient la capitale en 1902.'])+
P('Au XIXe siècle, les pays européens veulent les richesses de l’Afrique et se partagent le continent. Le Sénégal passe peu à peu sous la domination de la <b>France</b>.')+
H('1. Les comptoirs')+P('Depuis le XVIIe siècle, les Français ont des <b>comptoirs</b> sur la côte : <b>Saint-Louis</b> et <b>Gorée</b>. Au XIXe siècle, ils veulent contrôler l’intérieur du pays, notamment pour la culture de l’<b>arachide</b>.')+
H('2. Faidherbe et la conquête')+P('Nommé gouverneur en <b>1854</b>, <b>Louis Faidherbe</b> mène des guerres contre les royaumes du fleuve et de l’intérieur. Il fait construire des forts, crée le corps des <b>tirailleurs sénégalais</b> (1857) et fonde la ville de Dakar comme port.')+
EX('Le <b>chemin de fer Dakar–Saint-Louis</b>, inauguré en 1885, permettait de transporter l’arachide et les soldats. Lat Dior s’y opposa, car il traversait son royaume, le Cayor.')+
Q('Quel gouverneur a dirigé la conquête du Sénégal à partir de 1854 ?','Faidherbe',['Blaise Diagne','Senghor'],'Louis Faidherbe, gouverneur à partir de 1854.')+
H('3. L’AOF')+DEF('En <b>1895</b>, la France crée l’<b>Afrique occidentale française (AOF)</b>, qui regroupe ses colonies d’Afrique de l’Ouest. <b>Dakar</b> en devient la capitale en <b>1902</b>.')+
INFO('Saint-Louis a été la capitale du Sénégal jusqu’en 1957.')+
X('Pourquoi la France voulait-elle contrôler l’intérieur du Sénégal ?','Pour ses richesses, surtout la culture de l’arachide, et pour développer son commerce et sa puissance.'));

put(Hh+6,ess(['De nombreux Sénégalais ont résisté à la conquête coloniale.','Lat Dior, Damel du Cayor, meurt au combat à Dékheulé en 1886.','Cheikh Ahmadou Bamba a mené une résistance pacifique ; Aline Sitoé Diatta a résisté en Casamance.'])+
P('La conquête du Sénégal n’a pas été facile pour la France : rois, chefs religieux et femmes courageuses se sont opposés à elle, par les armes ou de façon pacifique.')+
H('1. La résistance armée')+UL(['<b>Lat Dior Ngoné Latyr Diop</b>, Damel du Cayor, refuse le chemin de fer Dakar–Saint-Louis. Il meurt au combat à <b>Dékheulé</b> en <b>1886</b>.','<b>Alboury Ndiaye</b>, roi du Djolof, combat les Français puis part vers l’est pour continuer la lutte.','<b>El Hadji Omar Tall</b> combat les Français dans la vallée du fleuve (siège de Médine, 1857) puis fonde un grand empire au Mali actuel.','<b>Maba Diakhou Ba</b> résiste dans le Saloum et le Rip.'])+
EX('On raconte que Lat Dior partit au combat de Dékheulé sur son cheval Malaw, avec ses fidèles, sachant qu’il risquait de mourir.')+
H('2. La résistance pacifique')+P('<b>Cheikh Ahmadou Bamba</b>, fondateur du mouridisme, refuse de se soumettre au pouvoir colonial sans prendre les armes. Les Français l’exilent au <b>Gabon</b> (1895–1902), puis en Mauritanie. Il prône le travail et la foi.')+
Q('Où Lat Dior est-il mort au combat ?','À Dékheulé',['À Gorée','À Kirina'],'À Dékheulé, en 1886.')+
H('3. Une femme résistante')+P('En Casamance, <b>Aline Sitoé Diatta</b> appelle à refuser les réquisitions de riz et l’enrôlement forcé. Arrêtée en 1943, elle est déportée à Tombouctou, où elle meurt en 1944.')+
INFO('Le stade de Ziguinchor et un bateau reliant Dakar à Ziguinchor portent le nom d’Aline Sitoé Diatta.')+
X('Cite deux résistants et leur façon de résister.','Exemples : Lat Dior, résistance armée (Cayor) ; Cheikh Ahmadou Bamba, résistance pacifique ; Aline Sitoé Diatta, refus des réquisitions en Casamance.'));

put(Hh+7,ess(['La colonisation impose l’impôt, le travail forcé et la culture de l’arachide.','Elle apporte aussi des routes, le chemin de fer, des écoles et des hôpitaux, surtout au service de la colonie.','Des Sénégalais ont participé à la vie politique : Blaise Diagne, premier député africain (1914).'])+
P('Pendant la colonisation, la vie des Sénégalais change beaucoup. Certaines choses sont imposées par la force, d’autres transforment durablement le pays.')+
H('1. Une économie au service de la France')+UL(['La culture de l’<b>arachide</b> est développée pour être exportée en France, au détriment des cultures vivrières (mil, riz).','L’<b>impôt de capitation</b> oblige les paysans à cultiver l’arachide pour gagner de l’argent.','Le <b>travail forcé</b> sert à construire les routes et les voies ferrées.'])+
H('2. Les tirailleurs sénégalais')+P('Des milliers d’Africains, appelés <b>tirailleurs sénégalais</b>, ont combattu pour la France pendant les deux guerres mondiales. Beaucoup sont morts loin de chez eux.')+
EX('Le massacre de <b>Thiaroye</b> (1er décembre 1944) : des tirailleurs qui réclamaient leur salaire ont été tués par l’armée coloniale. C’est un moment douloureux de notre histoire.')+
H('3. Les transformations du pays')+UL(['Construction de routes, de ports (Dakar), du chemin de fer.','Ouverture d’écoles et d’hôpitaux, mais pour peu d’Africains.','Création des quatre communes (Saint-Louis, Gorée, Rufisque, Dakar), dont les habitants votaient.'])+
Q('Qui fut le premier député africain élu à l’Assemblée nationale française, en 1914 ?','Blaise Diagne',['Lamine Guèye','Faidherbe'],'Blaise Diagne, élu en 1914.')+
X('Pourquoi les paysans cultivaient-ils l’arachide plutôt que le mil ?','Parce que l’administration coloniale imposait l’impôt en argent et achetait l’arachide pour l’exporter vers la France.'));

put(Hh+8,ess(['Après 1945, les Africains réclament plus de droits puis l’indépendance.','Le Sénégal et le Soudan français forment la Fédération du Mali (1959), qui éclate le 20 août 1960.','Le 4 avril, fête de l’indépendance ; Léopold Sédar Senghor devient le premier président.'])+
P('Après la Seconde Guerre mondiale, les peuples colonisés veulent être libres. Au Sénégal, des hommes politiques mènent ce combat par la négociation.')+
H('1. Les premiers pas')+P('En <b>1946</b>, les habitants des colonies obtiennent la citoyenneté française et le travail forcé est supprimé. Des députés sénégalais, comme <b>Lamine Guèye</b> et <b>Léopold Sédar Senghor</b>, défendent les droits des Africains.')+
H('2. La Fédération du Mali')+P('En <b>1959</b>, le Sénégal et le Soudan français (le Mali actuel) s’unissent dans la <b>Fédération du Mali</b>. Elle obtient son indépendance en juin 1960 (après les accords du <b>4 avril 1960</b>), mais elle éclate le <b>20 août 1960</b>. Le Sénégal devient alors un État indépendant.')+
DEF('Le <b>4 avril</b> est la <b>fête nationale</b> du Sénégal : on célèbre l’indépendance avec un grand défilé.')+
Q('Qui fut le premier président du Sénégal ?','Léopold Sédar Senghor',['Abdou Diouf','Lamine Guèye'],'Senghor, élu président en septembre 1960.')+
H('3. Senghor, poète et président')+P('<b>Léopold Sédar Senghor</b>, né à Joal en 1906, est à la fois un grand poète (il a écrit l’hymne national, « Le Lion rouge ») et un homme politique. Il est le premier président du Sénégal, de 1960 à 1980.')+
INFO('Senghor a été le premier Africain élu à l’Académie française, en 1983.')+
X('Pourquoi fête-t-on l’indépendance le 4 avril ?','Le 4 avril 1960, les accords de transfert de compétences ont été signés avec la France : c’est la date choisie pour la fête de l’indépendance.'));

put(Hh+9,ess(['Le Sénégal est une république démocratique depuis son indépendance.','Ses présidents : Senghor, Abdou Diouf, Abdoulaye Wade, Macky Sall, puis Bassirou Diomaye Faye (élu en 2024).','Le pays a connu plusieurs alternances pacifiques au pouvoir (2000, 2012, 2024).'])+
P('Depuis 1960, le Sénégal a construit un État stable. Les présidents changent par les élections, sans coup d’État : c’est une fierté pour le pays.')+
H('1. Les présidents du Sénégal')+UL(['<b>Léopold Sédar Senghor</b> (1960–1980) : premier président.','<b>Abdou Diouf</b> (1981–2000).','<b>Abdoulaye Wade</b> (2000–2012) : sa victoire en 2000 est la première alternance.','<b>Macky Sall</b> (2012–2024).','<b>Bassirou Diomaye Faye</b> : élu en mars 2024.'])+
DEF('Une <b>alternance</b>, c’est quand le pouvoir passe pacifiquement d’un parti à un autre grâce aux élections.')+
H('2. La démocratie')+P('Les Sénégalais élisent leur président et leurs députés. Plusieurs partis politiques existent : c’est le <b>multipartisme</b>. La presse et les citoyens peuvent s’exprimer librement.')+
Q('Quel président a été élu lors de la première alternance, en 2000 ?','Abdoulaye Wade',['Abdou Diouf','Macky Sall'],'Abdoulaye Wade a battu Abdou Diouf en 2000.')+
H('3. Un pays qui se développe')+UL(['Construction d’écoles, d’universités, de routes et d’hôpitaux.','Nouveaux projets : le TER (train express régional), l’aéroport Blaise-Diagne, le pont de la Sénégambie à Farafenni.','Découverte de pétrole et de gaz au large des côtes.'])+
INFO('Le Sénégal participe souvent aux missions de paix des Nations unies en Afrique.')+
X('Cite dans l’ordre les cinq présidents du Sénégal.','Senghor, Abdou Diouf, Abdoulaye Wade, Macky Sall, Bassirou Diomaye Faye.'));

C.push({override:true,lessons:LS});
})();
