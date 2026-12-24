/* Sunu Jàng — Sciences physiques 2nde S : chapitres du programme qui manquaient
   (solutions, acides, bases, pH, ions, électrisation, intensité, tension, dipôles actifs,
   moments, lumière). Structure alignée sur le programme officiel ; contenu rédigé pour Sunu Jàng. */
(function(){
const C=window.SJ_CONTENT=window.SJ_CONTENT||[];
const R=String.raw;
const addLesson=(K,title,html)=>{let e=null;for(const c of C)if(c.chapters&&c.chapters[K])e=c;if(!e)return;const arr=e.chapters[K];if(arr.includes(title))return;const i=arr.length;arr.push(title);const x={lessons:{}};x.lessons[K+'|'+i]={dur:Math.max(6,Math.round(html.replace(/<[^>]+>/g,'').length/170)),html};C.push(x)};
const ess=a=>`<div class="ess"><b>L’essentiel en 30 secondes</b><ul>${a.map(x=>`<li>${x}</li>`).join('')}</ul></div>`;
const X=(q,a)=>`<div class="exo"><p>${q}</p><details><summary>Voir la correction</summary><p>${a}</p></details></div>`;
const H=t=>`<h4>${t}</h4>`,P=t=>`<p>${t}</p>`,UL=a=>`<ul>${a.map(x=>`<li>${x}</li>`).join('')}</ul>`,BOX=t=>`<div class="box">${t}</div>`,W=t=>`<div class="warn">${t}</div>`,M=t=>`<div class="meth">${t}</div>`,D=t=>`<div class="def">${t}</div>`,EX=t=>`<div class="ex">${t}</div>`,INF=t=>`<div class="info">${t}</div>`;
const T=(h,rows)=>`<table class="table"><tr>${h.map(x=>`<th>${x}</th>`).join('')}</tr>${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const K='2nde|Sciences physiques';const bank=[];

/* ===== C6 Généralités sur les solutions aqueuses ===== */
addLesson(K,'Généralités sur les solutions aqueuses',
ess(['Une solution = un soluté dissous dans un solvant ; si le solvant est l’eau, c’est une solution aqueuse.',R`Concentration massique : \(C_m=\dfrac{m}{V}\) (g/L) ; concentration molaire : \(C=\dfrac{n}{V}\) (mol/L).`,R`Lors d’une dilution, la quantité de soluté ne change pas : \(C_1V_1=C_2V_2\).`])+
P('Le sucre dans le café Touba, le sel dans l’eau de cuisson, le sirop de bissap : ce sont des solutions. Les chimistes les décrivent avec précision grâce à la concentration.')+
H('1. Solvant, soluté, solution')+D('Le <b>solvant</b> est le liquide majoritaire qui dissout ; le <b>soluté</b> est la substance dissoute (solide, liquide ou gaz). Une solution est <b>saturée</b> quand on ne peut plus dissoudre de soluté.')+
EX('Dans l’eau salée, l’eau est le solvant et le chlorure de sodium (NaCl) le soluté. En se dissolvant, NaCl se sépare en ions Na⁺ et Cl⁻ : la solution conduit le courant électrique.')+
H('2. Les concentrations')+T(['Grandeur','Formule','Unité'],[['Concentration massique',R`\(C_m=\dfrac{m}{V}\)`,'g/L'],['Concentration molaire',R`\(C=\dfrac{n}{V}\)`,'mol/L'],['Relation',R`\(C_m=C\times M\)`,'M en g/mol']])+
M(R`<b>Préparer 250 mL de solution de sucre à 20 g/L :</b> \(m=C_m\times V=20\times0{,}250=5\) g. On pèse 5 g, on les met dans une fiole jaugée de 250 mL, on ajoute de l’eau, on agite, puis on complète jusqu’au trait de jauge.`)+
H('3. La dilution')+P(R`Diluer, c’est ajouter du solvant : la concentration diminue mais la quantité de soluté reste la même. D’où \(C_1V_1=C_2V_2\). Le facteur de dilution est \(F=\dfrac{C_1}{C_2}=\dfrac{V_2}{V_1}\).`)+
W('Les volumes doivent être exprimés dans la même unité dans la relation de dilution, et en litres dans le calcul d’une concentration.')+
INF('Le sérum physiologique utilisé dans les hôpitaux est une solution de chlorure de sodium à 9 g/L.')+
X(R`On dissout 0,1 mol de NaCl dans 500 mL d’eau. Calcule C, puis \(C_m\) (M(NaCl) = 58,5 g/mol).`,R`\(C=\dfrac{0{,}1}{0{,}5}=0{,}2\) mol/L ; \(C_m=0{,}2\times58{,}5=11{,}7\) g/L.`)+
X(R`Quel volume de solution à 1 mol/L faut-il prélever pour préparer 200 mL à 0,1 mol/L ?`,R`\(V_1=\dfrac{C_2V_2}{C_1}=\dfrac{0{,}1\times200}{1}=20\) mL.`));
bank.push(['Dans l’eau sucrée, le soluté est :',['le sucre','l’eau','le verre','l’air'],0,'Le soluté est la substance dissoute.'],
[R`La concentration massique s’exprime en :`,['g/L','mol','g','L/g'],0,'Masse divisée par volume.'],
['Lors d’une dilution, ce qui ne change pas :',['la quantité de soluté','la concentration','le volume','la couleur'],0,'C₁V₁ = C₂V₂.'],
['10 g de sel dans 0,5 L donnent :',['20 g/L','5 g/L','10 g/L','0,05 g/L'],0,'10 ÷ 0,5 = 20 g/L.']);

/* ===== C7 Solutions acides ===== */
addLesson(K,'Solutions aqueuses acides',
ess([R`Une solution acide contient plus d’ions hydronium \(\mathrm{H_3O^+}\) que d’ions hydroxyde \(\mathrm{OH^-}\).`,'Son pH est inférieur à 7 ; elle rend le BBT jaune.','Elle attaque le calcaire (dégagement de CO₂) et certains métaux comme le fer et le zinc (dégagement de H₂).'])+
P('Le jus de citron, le vinaigre, le jus de bouye (pain de singe) et les boissons gazeuses ont un goût acide. Au laboratoire, l’acide le plus utilisé est l’acide chlorhydrique.')+
H('1. L’acide chlorhydrique')+P(R`Le chlorure d’hydrogène HCl est un gaz très soluble dans l’eau. En se dissolvant, il réagit avec l’eau : \(\mathrm{HCl+H_2O\to H_3O^++Cl^-}\). La solution obtenue, l’acide chlorhydrique, contient des ions \(\mathrm{H_3O^+}\) et \(\mathrm{Cl^-}\).`)+
D(R`L’ion responsable du caractère acide est l’ion <b>hydronium</b> \(\mathrm{H_3O^+}\).`)+
H('2. Propriétés des solutions acides')+T(['Test','Observation'],[['BBT','coloration jaune'],['Papier pH','pH &lt; 7'],['Calcaire (craie)','effervescence : dégagement de CO₂ qui trouble l’eau de chaux'],['Fer, zinc','dégagement de dihydrogène H₂ (détonation à l’approche d’une flamme)']])+
EX(R`Attaque du zinc : \(\mathrm{Zn+2H_3O^+\to Zn^{2+}+H_2+2H_2O}\). Le cuivre, lui, n’est pas attaqué par l’acide chlorhydrique.`)+
H('3. Sécurité')+W('On verse toujours l’acide dans l’eau, jamais l’eau dans l’acide (risque de projections). Port de lunettes et de gants obligatoire avec les acides concentrés.')+
INF('L’estomac fabrique de l’acide chlorhydrique pour digérer les aliments : son pH est d’environ 2.')+
X('Écris l’équation de l’attaque du fer par l’acide chlorhydrique, sachant qu’il se forme des ions Fe²⁺.',R`\(\mathrm{Fe+2H_3O^+\to Fe^{2+}+H_2+2H_2O}\).`)+
X('Comment reconnaître le gaz dégagé quand on verse de l’acide sur du calcaire ?','Il trouble l’eau de chaux : c’est le dioxyde de carbone CO₂.'));
bank.push(['L’ion responsable de l’acidité :',['H₃O⁺','OH⁻','Cl⁻','Na⁺'],0,'L’ion hydronium.'],
['Le BBT dans une solution acide devient :',['jaune','bleu','vert','rouge'],0,'Jaune en milieu acide.'],
['Le zinc attaqué par un acide dégage :',['du dihydrogène','du dioxygène','du CO₂','du diazote'],0,'H₂, qui détone à la flamme.'],
['Pour diluer un acide, on verse :',['l’acide dans l’eau','l’eau dans l’acide','les deux en même temps','peu importe'],0,'Pour éviter les projections.']);

/* ===== C8 Solutions basiques ===== */
addLesson(K,'Solutions aqueuses basiques',
ess([R`Une solution basique contient plus d’ions \(\mathrm{OH^-}\) que d’ions \(\mathrm{H_3O^+}\) ; son pH est supérieur à 7.`,'Elle rend le BBT bleu et la phénolphtaléine rose.','Avec certains ions métalliques, les ions OH⁻ donnent des précipités colorés (hydroxydes).'])+
P('L’eau de Javel, le savon, la soude caustique utilisée pour fabriquer le savon traditionnel : ce sont des produits basiques. Ils sont glissants au toucher et peuvent brûler la peau.')+
H('1. La soude')+P(R`L’hydroxyde de sodium (soude) NaOH est un solide blanc. En se dissolvant dans l’eau, il libère des ions : \(\mathrm{NaOH\to Na^++OH^-}\). La solution obtenue est appelée <b>solution d’hydroxyde de sodium</b>.`)+
D(R`L’ion responsable du caractère basique est l’ion <b>hydroxyde</b> \(\mathrm{OH^-}\).`)+
H('2. Les précipités d’hydroxydes')+T(['Ion métallique','Précipité avec OH⁻','Couleur'],[['Cu²⁺',R`\(\mathrm{Cu(OH)_2}\)`,'bleu'],['Fe²⁺',R`\(\mathrm{Fe(OH)_2}\)`,'vert'],['Fe³⁺',R`\(\mathrm{Fe(OH)_3}\)`,'rouille'],['Zn²⁺',R`\(\mathrm{Zn(OH)_2}\)`,'blanc'],['Al³⁺',R`\(\mathrm{Al(OH)_3}\)`,'blanc']])+
EX(R`\(\mathrm{Cu^{2+}+2OH^-\to Cu(OH)_2}\) : un précipité bleu apparaît quand on verse de la soude dans une solution de sulfate de cuivre.`)+
H('3. Réaction acide-base')+P(R`Quand on mélange un acide et une base, les ions \(\mathrm{H_3O^+}\) et \(\mathrm{OH^-}\) réagissent : \(\mathrm{H_3O^++OH^-\to2H_2O}\). La réaction dégage de la chaleur.`)+
W('La soude est très corrosive : elle attaque la peau et les yeux. Manipule-la avec des gants et des lunettes.')+
INF('La saponification, fabrication du savon à partir d’huile et de soude, est pratiquée artisanalement dans beaucoup de quartiers et de villages.')+
X('On ajoute de la soude à une solution inconnue : un précipité vert apparaît. Quel ion contient-elle ?','Des ions fer II, Fe²⁺ (précipité vert d’hydroxyde de fer II).')+
X('Écris l’équation de la réaction entre les ions H₃O⁺ et OH⁻.',R`\(\mathrm{H_3O^++OH^-\to2H_2O}\).`));
bank.push(['L’ion responsable du caractère basique :',['OH⁻','H₃O⁺','Na⁺','Cl⁻'],0,'L’ion hydroxyde.'],
['La phénolphtaléine en milieu basique est :',['rose','incolore','jaune','verte'],0,'Rose en milieu basique.'],
['Cu²⁺ + soude donne un précipité :',['bleu','vert','rouille','blanc'],0,'Hydroxyde de cuivre II, bleu.'],
['Le pH d’une solution basique est :',['supérieur à 7','inférieur à 7','égal à 7','toujours 0'],0,'pH > 7.']);

/* ===== C9 pH et indicateurs ===== */
addLesson(K,'Notion de pH et indicateurs colorés',
ess(['Le pH mesure l’acidité d’une solution aqueuse, sur une échelle de 0 à 14 à 25 °C.','pH < 7 : acide ; pH = 7 : neutre ; pH > 7 : basique.','Un indicateur coloré change de couleur selon le pH (zone de virage).'])+
P('Les agriculteurs mesurent le pH de leur sol, les piscines contrôlent celui de l’eau, et notre sang doit rester à un pH proche de 7,4. Le pH est partout.')+
H('1. L’échelle de pH')+T(['pH','Nature','Exemples'],[['1 à 3','très acide','acide chlorhydrique, jus de citron'],['4 à 6','peu acide','café, lait caillé'],['7','neutre','eau pure'],['8 à 10','peu basique','eau de mer, savon'],['11 à 14','très basique','eau de Javel, soude']])+
D(R`Plus le pH est petit, plus la concentration en ions \(\mathrm{H_3O^+}\) est grande. Diluer une solution acide fait <b>augmenter</b> son pH vers 7.`)+
H('2. Mesurer le pH')+UL(['<b>Papier pH</b> : on dépose une goutte et on compare la couleur à une échelle (précision : une unité).','<b>pH-mètre</b> : appareil électronique, plus précis (au dixième).'])+
H('3. Les indicateurs colorés')+T(['Indicateur','Milieu acide','Zone de virage','Milieu basique'],[['Hélianthine','rouge','3,1 – 4,4','jaune'],['BBT','jaune','6,0 – 7,6','bleu'],['Phénolphtaléine','incolore','8,2 – 10','rose']])+
EX('Le jus de chou rouge est un indicateur naturel : il devient rouge en milieu acide, violet en milieu neutre et vert-jaune en milieu basique.')+
W('Ne trempe jamais le papier pH dans la solution : dépose une goutte avec un agitateur en verre.')+
INF('Le jus de bissap change aussi de couleur selon le pH : il devient plus rouge avec du citron.')+
X('Une solution a un pH de 3. On la dilue 10 fois. Son pH augmente-t-il ou diminue-t-il ?','Il <b>augmente</b> (il se rapproche de 7) : la solution devient moins acide.')+
X('Quelle couleur prend le BBT dans une eau savonneuse de pH 9 ?','Bleu (pH supérieur à la zone de virage 6,0 – 7,6).'));
bank.push(['Une solution de pH 7 est :',['neutre','acide','basique','saturée'],0,'pH 7 = neutre à 25 °C.'],
['Si on dilue un acide, son pH :',['augmente','diminue','reste le même','devient négatif'],0,'Il se rapproche de 7.'],
['Le BBT en milieu neutre est :',['vert','jaune','bleu','rose'],0,'Teinte sensible : vert.'],
['L’appareil qui mesure le pH avec précision :',['le pH-mètre','l’ampèremètre','le voltmètre','la balance'],0,'pH-mètre.']);

/* ===== C10 Identification des ions ===== */
addLesson(K,'Identification des ions',
ess(['On identifie un ion grâce à un réactif qui donne un précipité ou une coloration caractéristique.','Ions métalliques : test à la soude (couleur du précipité d’hydroxyde).','Cl⁻ : précipité blanc avec Ag⁺ qui noircit à la lumière ; SO₄²⁻ : précipité blanc avec Ba²⁺.'])+
P('Comment savoir si une eau de puits contient du fer ou du chlore ? Les chimistes utilisent des tests simples qui font apparaître des couleurs.')+
H('1. Tests des ions métalliques (avec la soude)')+T(['Ion','Précipité','Couleur'],[['Cu²⁺','Cu(OH)₂','bleu'],['Fe²⁺','Fe(OH)₂','vert'],['Fe³⁺','Fe(OH)₃','rouille'],['Zn²⁺','Zn(OH)₂','blanc (soluble dans un excès de soude)'],['Al³⁺','Al(OH)₃','blanc (soluble dans un excès de soude)']])+
H('2. Tests des ions non métalliques')+T(['Ion','Réactif','Observation'],[['Chlorure Cl⁻','nitrate d’argent (Ag⁺)','précipité blanc AgCl qui noircit à la lumière'],['Sulfate SO₄²⁻','chlorure de baryum (Ba²⁺)','précipité blanc BaSO₄'],['Carbonate CO₃²⁻','acide','effervescence, CO₂ qui trouble l’eau de chaux']])+
M('<b>Démarche :</b> 1) prélever un peu de solution dans un tube à essai ; 2) ajouter quelques gouttes de réactif ; 3) observer ; 4) conclure en nommant l’ion et le précipité ; 5) écrire l’équation.')+
EX(R`Une eau minérale donne un précipité blanc avec le nitrate d’argent : elle contient des ions chlorure. \(\mathrm{Ag^++Cl^-\to AgCl}\).`)+
W('Un test ne vaut que pour un seul ion : pour identifier un composé, il faut tester son ion positif et son ion négatif.')+
INF('Le chlorure d’argent noircit à la lumière : c’est le principe des anciennes photographies argentiques.')+
X('Une solution donne un précipité bleu avec la soude et un précipité blanc avec le chlorure de baryum. Nomme-la.','Ions Cu²⁺ et SO₄²⁻ : c’est une solution de <b>sulfate de cuivre</b>.')+
X('Écris l’équation de la formation du précipité de sulfate de baryum.',R`\(\mathrm{Ba^{2+}+SO_4^{2-}\to BaSO_4}\).`));
bank.push(['Le réactif des ions chlorure :',['le nitrate d’argent','la soude','le BBT','l’eau de chaux'],0,'Précipité blanc AgCl.'],
['Fe³⁺ + soude donne un précipité :',['rouille','bleu','vert','blanc'],0,'Hydroxyde de fer III.'],
['Le précipité blanc avec Ba²⁺ révèle :',['les ions sulfate','les ions chlorure','les ions cuivre','les ions fer'],0,'BaSO₄.'],
['AgCl à la lumière :',['noircit','devient bleu','disparaît','devient rouge'],0,'Il noircit.']);

/* ===== P1 Électrisation ===== */
addLesson(K,'Phénomènes d’électrisation',
ess(['Un corps peut s’électriser par frottement, par contact ou par influence.','Il existe deux sortes de charges : positive et négative. Charges de même signe : répulsion ; de signes contraires : attraction.','L’électrisation est due à un transfert d’électrons ; la charge s’exprime en coulombs (C), e = 1,6 × 10⁻¹⁹ C.'])+
P('Une règle en plastique frottée sur les cheveux attire de petits morceaux de papier ; on reçoit parfois une petite décharge en touchant une portière de voiture. C’est l’électricité statique.')+
H('1. Les modes d’électrisation')+UL(['<b>Par frottement</b> : une règle frottée avec un chiffon.','<b>Par contact</b> : un corps neutre touche un corps chargé et se charge à son tour.','<b>Par influence</b> : un corps chargé approché (sans contact) fait apparaître des charges dans un conducteur.'])+
H('2. Interprétation électronique')+D(R`Un corps qui <b>gagne</b> des électrons se charge <b>négativement</b> ; un corps qui en <b>perd</b> se charge <b>positivement</b>. La charge d’un corps est toujours un multiple de la charge élémentaire : \(q=n\times e\) avec \(e=1{,}6\times10^{-19}\) C.`)+
EX(R`Une règle porte une charge \(q=-3{,}2\times10^{-9}\) C. Elle a gagné \(n=\dfrac{3{,}2\times10^{-9}}{1{,}6\times10^{-19}}=2\times10^{10}\) électrons.`)+
H('3. Conducteurs et isolants')+P('Dans un <b>conducteur</b> (métaux), les charges se déplacent librement ; dans un <b>isolant</b> (verre, plastique), elles restent là où elles sont apparues.')+
W('Ce sont les électrons qui se déplacent, jamais les protons : un corps chargé positivement a perdu des électrons.')+
INF('La foudre est une gigantesque décharge électrique entre un nuage chargé et le sol ; le paratonnerre la conduit sans danger vers la terre.')+
X('Une boule chargée positivement attire une boule A et repousse une boule B. Que peux-tu dire de B ? de A ?','B est chargée <b>positivement</b> (même signe : répulsion). A est soit chargée négativement, soit neutre (attraction par influence).')+
X(R`Combien d’électrons a perdus un corps de charge \(q=+8\times10^{-19}\) C ?`,R`\(n=\dfrac{8\times10^{-19}}{1{,}6\times10^{-19}}=5\) électrons.`));
bank.push(['Deux charges de même signe :',['se repoussent','s’attirent','s’annulent','ne font rien'],0,'Même signe : répulsion.'],
['Un corps chargé négativement a :',['gagné des électrons','perdu des électrons','gagné des protons','perdu des neutrons'],0,'Excès d’électrons.'],
['La charge élémentaire vaut :',['1,6 × 10⁻¹⁹ C','1,6 × 10¹⁹ C','9,1 × 10⁻³¹ C','1 C'],0,'e = 1,6 × 10⁻¹⁹ C.'],
['Un isolant :',['ne laisse pas circuler les charges','conduit bien le courant','est toujours un métal','est toujours chargé'],0,'Les charges restent localisées.']);

/* ===== P3 Intensité ===== */
addLesson(K,'Intensité du courant électrique',
ess(['L’intensité I mesure le débit de charges électriques ; elle s’exprime en ampères (A).',R`\(Q=I\times t\) : quantité d’électricité (C) = intensité (A) × durée (s).`,'Dans un circuit en série, l’intensité est la même partout ; à un nœud, la somme des intensités qui arrivent = somme de celles qui partent.'])+
P('Une ampoule, un ventilateur, une recharge de téléphone : chaque appareil a besoin d’un certain courant. L’intensité dit « combien » d’électricité circule.')+
H('1. Définition et mesure')+D(R`L’intensité est la quantité d’électricité qui traverse une section du conducteur par seconde : \(I=\dfrac{Q}{t}\). On la mesure avec un <b>ampèremètre</b> branché <b>en série</b>.`)+
M('<b>Lire un ampèremètre à aiguille :</b> I = calibre × (lecture ÷ nombre total de divisions). Exemple : calibre 1 A, aiguille sur 60 divisions sur 100 → I = 1 × 60/100 = 0,6 A.')+
H('2. Les lois des intensités')+UL(['<b>Circuit série</b> : l’intensité est la même en tout point.','<b>Loi des nœuds</b> : \\(I=I_1+I_2\\) en dérivation.'])+
EX(R`Une lampe est traversée par 0,3 A pendant 2 heures : \(Q=0{,}3\times7200=2160\) C.`)+
H('3. Sens conventionnel')+P('Par convention, le courant circule de la borne + vers la borne − du générateur à l’extérieur ; les électrons, eux, circulent en sens inverse.')+
W('Ne branche jamais un ampèremètre en dérivation aux bornes d’un générateur : il serait détruit (court-circuit).')+
INF('Une intensité de quelques dizaines de milliampères traversant le corps humain peut être dangereuse : prudence avec le courant du secteur.')+
X('En un nœud arrivent 2 A et 0,5 A ; une branche en part avec 1,8 A. Quelle intensité dans l’autre branche sortante ?',R`\(2+0{,}5=1{,}8+I\Rightarrow I=0{,}7\) A.`)+
X(R`Quelle quantité d’électricité traverse un appareil parcouru par 5 A pendant 10 min ?`,R`\(Q=5\times600=3000\) C.`));
bank.push(['L’ampèremètre se branche :',['en série','en dérivation','à la terre','sans fil'],0,'Il doit être traversé par le courant.'],
['Q = I × t, Q s’exprime en :',['coulombs','ampères','volts','watts'],0,'Coulomb (C).'],
['À un nœud, la somme des intensités entrantes est :',['égale à celle des sortantes','plus grande','nulle','doublée'],0,'Loi des nœuds.'],
['Calibre 3 A, aiguille 50/100 : I =',['1,5 A','3 A','0,5 A','50 A'],0,'3 × 50/100.']);

/* ===== P4 Tension ===== */
addLesson(K,'Tension électrique',
ess(['La tension U entre deux points se mesure en volts (V) avec un voltmètre branché en dérivation.','Loi d’additivité des tensions : en série, la tension totale est la somme des tensions.','En dérivation, les tensions aux bornes des branches sont égales. Un oscilloscope permet de visualiser une tension.'])+
P('Une pile de 1,5 V, une batterie de moto de 12 V, la prise de courant à 220 V : la tension indique la « force » qui pousse les charges dans le circuit.')+
H('1. Tension et potentiel')+D(R`La tension entre A et B est une différence de potentiel : \(U_{AB}=V_A-V_B\). On a \(U_{BA}=-U_{AB}\). On la représente par une flèche qui va de B vers A.`)+
H('2. Les lois des tensions')+UL(['<b>Additivité (série)</b> : \\(U_{AC}=U_{AB}+U_{BC}\\).','<b>Dérivation</b> : les tensions aux bornes de dipôles en parallèle sont égales.','<b>Loi des mailles</b> : la somme algébrique des tensions le long d’une maille fermée est nulle.'])+
EX(R`Une pile de 9 V alimente deux lampes en série. Si \(U_1=5{,}5\) V, alors \(U_2=9-5{,}5=3{,}5\) V.`)+
H('3. L’oscilloscope')+M(R`Tension = nombre de divisions verticales × sensibilité verticale. Exemple : 3 divisions, sensibilité 2 V/div → U = 6 V. Pour une tension alternative, la période T = nombre de divisions horizontales × base de temps, et \(f=\dfrac1T\).`)+
W('Le voltmètre se branche en dérivation, aux bornes du dipôle : sa borne COM côté borne − du générateur.')+
INF('Au Sénégal, le courant du secteur est alternatif : 220 V et 50 Hz.')+
X('Sur un oscilloscope, une période occupe 4 divisions avec une base de temps de 5 ms/div. Calcule T et f.',R`\(T=4\times5=20\) ms \(=0{,}02\) s ; \(f=\dfrac{1}{0{,}02}=50\) Hz.`)+
X(R`On a \(V_A=12\) V et \(V_B=4\) V. Calcule \(U_{AB}\) et \(U_{BA}\).`,R`\(U_{AB}=12-4=8\) V ; \(U_{BA}=-8\) V.`));
bank.push(['Le voltmètre se branche :',['en dérivation','en série','à la place du générateur','jamais'],0,'Aux bornes du dipôle.'],
['U_BA = …',['−U_AB','U_AB','2U_AB','0'],0,'La tension change de signe.'],
['3 divisions à 2 V/div donnent :',['6 V','1,5 V','5 V','2 V'],0,'3 × 2.'],
['La fréquence du secteur au Sénégal :',['50 Hz','60 Hz','220 Hz','12 Hz'],0,'220 V, 50 Hz.']);

/* ===== P6 Dipôles actifs ===== */
addLesson(K,'Dipôles actifs : le générateur',
ess([R`Un générateur est caractérisé par sa f.é.m. E et sa résistance interne r : \(U=E-rI\).`,R`Court-circuit : \(I_{cc}=\dfrac{E}{r}\). À vide (I = 0) : U = E.`,'Associer des piles en série additionne les f.é.m. et les résistances internes.'])+
P('Piles, batteries, panneaux solaires : ces dipôles fournissent de l’énergie au circuit. On les appelle dipôles actifs.')+
H('1. Caractéristique d’un générateur')+D(R`La tension aux bornes d’un générateur diminue quand il débite : \(U_{PN}=E-rI\). E est la <b>force électromotrice</b> (en V), r la <b>résistance interne</b> (en Ω). La caractéristique U = f(I) est une droite décroissante.`)+
EX(R`Une pile de f.é.m. E = 4,5 V et r = 1,5 Ω débite 0,5 A : \(U=4{,}5-1{,}5\times0{,}5=3{,}75\) V.`)+
H('2. Point de fonctionnement')+P(R`Si le générateur alimente un conducteur ohmique de résistance R : \(U=RI\) et \(U=E-rI\), donc \(I=\dfrac{E}{R+r}\) (loi de Pouillet).`)+
H('3. Associations de générateurs')+UL(['<b>En série</b> (+ relié à −) : \\(E=E_1+E_2\\), \\(r=r_1+r_2\\).','<b>En opposition</b> : les f.é.m. se soustraient.','<b>En parallèle</b> (générateurs identiques) : même E, résistance interne divisée par le nombre de générateurs.'])+
W('Ne court-circuite jamais une batterie : l’intensité de court-circuit très élevée provoque un échauffement dangereux.')+
INF('Les panneaux solaires installés dans de nombreux villages du Sénégal sont des générateurs : leur f.é.m. dépend de l’ensoleillement.')+
X('Une pile (E = 9 V, r = 2 Ω) alimente un résistor de 16 Ω. Calcule I et U.',R`\(I=\dfrac{9}{16+2}=0{,}5\) A ; \(U=16\times0{,}5=8\) V.`)+
X('Calcule l’intensité de court-circuit d’une pile E = 1,5 V, r = 0,5 Ω.',R`\(I_{cc}=\dfrac{1{,}5}{0{,}5}=3\) A.`));
bank.push(['La loi d’un générateur s’écrit :',['U = E − rI','U = E + rI','U = RI','U = E/I'],0,'Loi d’Ohm pour un générateur.'],
['À vide, la tension aux bornes du générateur vaut :',['E','0','rI','Icc'],0,'I = 0 donc U = E.'],
['Deux piles 1,5 V en série donnent :',['3 V','1,5 V','0,75 V','2,25 V'],0,'Les f.é.m. s’ajoutent.'],
['Icc = …',['E/r','rE','E − r','r/E'],0,'Intensité de court-circuit.']);

/* ===== P12 Solide mobile autour d’un axe ===== */
addLesson(K,'Équilibre d’un solide mobile autour d’un axe fixe',
ess([R`Le moment d’une force par rapport à un axe : \(\mathcal{M}=\pm F\times d\), d étant la distance de l’axe à la droite d’action (bras de levier).`,'Théorème des moments : à l’équilibre, la somme algébrique des moments est nulle.','Une force dont la droite d’action passe par l’axe a un moment nul.'])+
P('Ouvrir une porte, utiliser une clé, une brouette, une balançoire : on fait tourner des objets autour d’un axe. Plus on pousse loin de l’axe, plus c’est facile.')+
H('1. Le moment d’une force')+D(R`\(\mathcal{M}_\Delta(\vec F)=\pm F\cdot d\) en newton-mètre (N·m). On choisit un sens positif de rotation : le moment est positif si la force tend à faire tourner dans ce sens.`)+
EX('Pour ouvrir une porte, on pousse près de la poignée (grand bras de levier) : il faut moins de force que si on poussait près des gonds.')+
H('2. Théorème des moments')+P(R`Un solide mobile autour d’un axe fixe est en équilibre si \(\sum\mathcal{M}_\Delta=0\) (et \(\sum\vec F=\vec0\)).`)+
M(R`<b>Méthode :</b> 1) choisir le système ; 2) faire le bilan des forces ; 3) choisir un sens positif ; 4) calculer chaque moment ; 5) écrire \(\sum\mathcal M=0\) et résoudre.`)+
H('3. Applications : les leviers')+P('Balance romaine, pied-de-biche, ciseaux, brouette : ils permettent de soulever de lourdes charges avec une petite force grâce à un grand bras de levier.')+
W('La distance d est mesurée perpendiculairement à la droite d’action de la force, pas jusqu’au point d’application.')+
INF('« Donnez-moi un point d’appui et je soulèverai le monde » : cette phrase est attribuée à Archimède, qui a étudié les leviers.')+
X('Une tige horizontale mobile autour de son milieu O porte un poids de 20 N à 30 cm de O. À quelle distance de O faut-il placer 15 N de l’autre côté pour l’équilibre ?',R`\(20\times0{,}30=15\times d\Rightarrow d=0{,}40\) m = 40 cm.`)+
X('Calcule le moment d’une force de 50 N appliquée à 0,8 m de l’axe, perpendiculairement à la porte.',R`\(\mathcal M=50\times0{,}8=40\) N·m.`));
bank.push(['Le moment d’une force s’exprime en :',['N·m','N','J/s','kg'],0,'Newton-mètre.'],
['Une force qui passe par l’axe a un moment :',['nul','maximal','négatif','infini'],0,'Bras de levier nul.'],
['Pour ouvrir une porte facilement, on pousse :',['loin des gonds','près des gonds','sur les gonds','en haut seulement'],0,'Grand bras de levier.'],
['À l’équilibre, la somme des moments est :',['nulle','positive','égale au poids','maximale'],0,'Théorème des moments.']);

/* ===== P13 Propagation de la lumière ===== */
addLesson(K,'Propagation rectiligne de la lumière',
ess(['Dans un milieu transparent et homogène, la lumière se propage en ligne droite.','Dans le vide, sa vitesse est c = 3 × 10⁸ m/s.','L’ombre, la pénombre, les éclipses et la chambre noire s’expliquent par la propagation rectiligne.'])+
P('Les rayons du soleil qui passent entre les feuilles d’un manguier, le faisceau d’une lampe torche dans la nuit : la lumière va tout droit.')+
H('1. Sources et récepteurs')+UL(['<b>Sources primaires</b> : elles produisent leur lumière (Soleil, lampe, flamme).','<b>Objets diffusants</b> : ils renvoient la lumière qu’ils reçoivent (Lune, tableau, mur).','<b>Récepteurs</b> : œil, capteur photo, cellule photoélectrique.'])+
H('2. Rayon et faisceau')+D('On représente le trajet de la lumière par un <b>rayon lumineux</b> : une droite fléchée. Un faisceau peut être convergent, divergent ou parallèle.')+
H('3. Applications')+UL(['<b>Ombre et pénombre</b> : derrière un objet opaque éclairé.','<b>Éclipses</b> : la Lune passe dans l’ombre de la Terre (éclipse de Lune) ou cache le Soleil (éclipse de Soleil).',R`<b>Chambre noire</b> : l’image est renversée ; \(\dfrac{A'B'}{AB}=\dfrac{d'}{d}\).`])+
EX(R`La lumière du Soleil met environ \(t=\dfrac{1{,}5\times10^{11}}{3\times10^8}=500\) s, soit 8 min 20 s, pour arriver sur Terre.`)+
W('L’année-lumière est une unité de distance (distance parcourue par la lumière en un an), pas une unité de temps.')+
INF('Il ne faut jamais regarder une éclipse de Soleil à l’œil nu ni avec des lunettes de soleil : on utilise des lunettes spéciales homologuées.')+
X('Un arbre de 4 m est placé à 20 m d’une chambre noire de profondeur 10 cm. Quelle est la taille de son image ?',R`\(A'B'=4\times\dfrac{0{,}10}{20}=0{,}02\) m = 2 cm (image renversée).`)+
X(R`Calcule une année-lumière en km (1 an ≈ \(3{,}15\times10^7\) s).`,R`\(3\times10^5\text{ km/s}\times3{,}15\times10^7\text{ s}\approx9{,}5\times10^{12}\) km.`));
bank.push(['Dans le vide, la lumière va à :',['3 × 10⁸ m/s','340 m/s','3 × 10⁵ m/s','300 km/h'],0,'c = 300 000 km/s.'],
['La Lune est :',['un objet diffusant','une source primaire','un récepteur','une étoile'],0,'Elle renvoie la lumière du Soleil.'],
['L’image dans une chambre noire est :',['renversée','droite','toujours plus grande','colorée'],0,'Elle est renversée.'],
['L’année-lumière est une unité de :',['distance','temps','vitesse','masse'],0,'Distance parcourue en un an.']);

/* ===== P14 Réflexion et réfraction ===== */
addLesson(K,'Réflexion et réfraction de la lumière',
ess(['Réflexion : le rayon réfléchi est dans le plan d’incidence et l’angle de réflexion est égal à l’angle d’incidence.',R`Réfraction (loi de Descartes) : \(n_1\sin i_1=n_2\sin i_2\).`,'En passant dans un milieu plus réfringent, le rayon se rapproche de la normale ; la réflexion totale est possible dans l’autre sens.'])+
P('Ton reflet dans un miroir, un bâton qui semble cassé dans un seau d’eau, l’arc-en-ciel : la lumière change de direction quand elle rencontre une surface.')+
H('1. Lois de la réflexion')+D('Le rayon incident, la normale et le rayon réfléchi sont dans un même plan ; l’angle de réflexion r est égal à l’angle d’incidence i (angles mesurés par rapport à la normale).')+
EX('Dans un miroir plan, l’image d’un objet est symétrique de l’objet par rapport au miroir : elle est à la même distance derrière le miroir.')+
H('2. La réfraction')+P(R`Quand la lumière passe d’un milieu transparent à un autre, elle change de direction. L’indice de réfraction d’un milieu est \(n=\dfrac{c}{v}\) : air ≈ 1, eau ≈ 1,33, verre ≈ 1,5.`)+
BOX(R`<b>Loi de Descartes :</b> \(n_1\sin i_1=n_2\sin i_2\).`)+
M(R`<b>Exemple :</b> rayon de l’air (n = 1) vers l’eau (n = 1,33) avec i₁ = 45° : \(\sin i_2=\dfrac{\sin45°}{1{,}33}\approx0{,}53\) donc \(i_2\approx32°\) : le rayon se rapproche de la normale.`)+
H('3. Réflexion totale')+P(R`Si la lumière passe d’un milieu plus réfringent à un milieu moins réfringent (eau → air), il existe un angle limite \(\lambda\) avec \(\sin\lambda=\dfrac{n_2}{n_1}\). Au-delà, toute la lumière est réfléchie : c’est le principe de la fibre optique.`)+
W('Les angles sont toujours mesurés par rapport à la normale (perpendiculaire à la surface), jamais par rapport à la surface.')+
INF('Les câbles sous-marins en fibre optique qui relient Dakar à Internet transportent l’information grâce à la réflexion totale.')+
X('Un rayon arrive sur un miroir avec un angle d’incidence de 35°. Quel est l’angle de réflexion ?','35° : l’angle de réflexion est égal à l’angle d’incidence.')+
X('Calcule l’angle limite pour le passage verre (n = 1,5) → air.',R`\(\sin\lambda=\dfrac{1}{1{,}5}\approx0{,}67\) donc \(\lambda\approx42°\).`));
bank.push(['L’angle de réflexion est égal :',['à l’angle d’incidence','au double de l’angle d’incidence','à 90°','à 0°'],0,'Loi de la réflexion.'],
['Loi de Descartes pour la réfraction :',['n₁ sin i₁ = n₂ sin i₂','n₁ i₁ = n₂','sin i₁ = sin i₂','n₁ + n₂ = 1'],0,'Loi de la réfraction.'],
['L’indice de l’eau vaut environ :',['1,33','1','1,5','2,4'],0,'n(eau) ≈ 1,33.'],
['La fibre optique utilise :',['la réflexion totale','la diffusion','l’électrisation','la dilution'],0,'Réflexion totale.']);

C.push({bankAdd:{[K]:bank}});
})();
