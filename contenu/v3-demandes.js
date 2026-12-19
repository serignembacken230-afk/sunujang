/* Sunu Jàng — sujets demandés par les élèves (décembre 2026). Contenus rédigés pour Sunu Jàng. */
(function(){
const C=window.SJ_CONTENT=window.SJ_CONTENT||[];
const addLesson=(K,title,html)=>{let e=null;for(const c of C)if(c.chapters&&c.chapters[K])e=c;if(!e)return;const arr=e.chapters[K];if(arr.includes(title))return;const i=arr.length;arr.push(title);const x={lessons:{}};x.lessons[K+'|'+i]={dur:Math.max(5,Math.round(html.replace(/<[^>]+>/g,'').length/170)),html};C.push(x)};
const ess=a=>`<div class="ess"><b>L’essentiel</b><ul>${a.map(x=>`<li>${x}</li>`).join('')}</ul></div>`;
const T=(h,rows)=>`<table class="table">${h?`<tr>${h.map(c=>`<th>${c}</th>`).join('')}</tr>`:''}${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const X=(q,a)=>`<div class="exo"><p><b>À toi :</b> ${q}</p><details><summary>Voir la correction</summary><p>${a}</p></details></div>`;
const H=t=>`<h4>${t}</h4>`,P=t=>`<p>${t}</p>`,UL=a=>`<ul>${a.map(x=>`<li>${x}</li>`).join('')}</ul>`,BOX=t=>`<div class="box">${t}</div>`,W=t=>`<div class="warn">${t}</div>`,M=t=>`<div class="meth">${t}</div>`;
const bank={};const B=(K,q)=>{(bank[K]=bank[K]||[]).push(...q)};

/* ---------- 3e Maths : tableau de signes ---------- */
addLesson('3e|Mathématiques','Signe de ax + b et tableau de signes',
ess(['ax + b s’annule pour x = −b/a.','Règle : ax + b a le signe de a à droite de −b/a, et le signe contraire à gauche.','Pour un produit ou un quotient, on fait un tableau de signes avec une ligne par facteur, puis on applique la règle des signes.'])+
H('1. Le signe de ax + b')+P('On cherche d’abord la valeur qui annule l’expression : ax + b = 0 donne <b>x = −b/a</b>.')+
T(['','x < −b/a','x = −b/a','x > −b/a'],[['ax + b','signe de −a','0','signe de a']])+
BOX('Exemple : 2x − 6 s’annule pour x = 3. Ici a = 2 > 0 : 2x − 6 est <b>négatif avant 3</b> et <b>positif après 3</b>. Vérification : pour x = 0, 2×0 − 6 = −6 (négatif ✔).')+
W('Si a est négatif, c’est l’inverse : −x + 4 est positif avant 4 et négatif après 4.')+
H('2. Tableau de signes d’un produit')+P('Pour étudier le signe de (2x − 6)(x + 1) :')+
UL(['On cherche les valeurs qui annulent chaque facteur : x = 3 et x = −1.','On les range dans l’ordre sur la première ligne : −1 puis 3.','Une ligne par facteur, puis une ligne pour le produit (règle des signes : + × + = +, − × − = +, + × − = −).'])+
T(['x','−∞ … −1','−1','−1 … 3','3','3 … +∞'],[['2x − 6','−','−','−','0','+'],['x + 1','−','0','+','+','+'],['(2x − 6)(x + 1)','+','0','−','0','+']])+
H('3. Résoudre une inéquation-produit')+P('(2x − 6)(x + 1) ≤ 0 : on lit dans le tableau où le produit est négatif ou nul : <b>S = [−1 ; 3]</b>.')+
M('Pour un quotient (A/B), on fait le même tableau, mais la valeur qui annule le dénominateur est <b>interdite</b> : on met une double barre ‖ dans la dernière ligne et on exclut cette valeur de la solution.')+
X('Dresse le tableau de signes de (x − 2)(3 − x) et résous (x − 2)(3 − x) > 0.','x − 2 s’annule en 2 (négatif avant, positif après) ; 3 − x s’annule en 3 (positif avant, négatif après, car a = −1). Produit : − avant 2, + entre 2 et 3, − après 3. Donc S = ]2 ; 3[.')+
X('Quel est le signe de −3x + 9 pour x = 5 ? Retrouve-le avec la règle.','−3x + 9 s’annule en 3 ; a = −3 est négatif, donc après 3 l’expression est négative. Pour x = 5 : −15 + 9 = −6, négatif ✔.'));
B('3e|Mathématiques',[
['2x − 6 s’annule pour x = ',['3','−3','6','2'],0,'2x − 6 = 0 donne x = 6 ÷ 2 = 3.'],
['Si a > 0, ax + b est positif :',['à droite de −b/a','à gauche de −b/a','toujours','jamais'],0,'ax + b a le signe de a après la valeur qui l’annule.'],
['−x + 4 pour x = 10 est :',['négatif','positif','nul','on ne peut pas savoir'],0,'−10 + 4 = −6.'],
['Dans un tableau de signes, − × − donne :',['+','−','0','on ne sait pas'],0,'Règle des signes : deux signes moins donnent plus.'],
['(x − 1)(x + 2) s’annule pour :',['x = 1 ou x = −2','x = −1 ou x = 2','x = 1 seulement','x = 2 seulement'],0,'Un produit est nul si un facteur est nul.'],
['Pour un quotient, la valeur qui annule le dénominateur est :',['interdite','toujours solution','égale à 0','à ignorer'],0,'On ne peut pas diviser par 0 : on met une double barre.']]);

/* ---------- 6e SVT : déplacements des animaux ---------- */
addLesson('6e|SVT','Les déplacements des animaux',
ess(['Les animaux se déplacent de façons différentes selon leur milieu : marcher, courir, sauter, ramper, nager, voler.','Ramper (la reptation) : déplacement sans pattes, en s’aidant du corps, comme le serpent ou le ver de terre.','Les organes du déplacement sont adaptés au milieu : nageoires dans l’eau, ailes dans l’air, pattes sur le sol.'])+
H('1. Les modes de déplacement')+T(['Mode','Animaux','Organes utilisés'],[['Marche, course','chèvre, chien, cheval, homme','pattes (membres)'],['Saut','grenouille, criquet, kangourou','pattes arrière longues et puissantes'],['Reptation (ramper)','serpent, ver de terre, escargot','tout le corps, muscles, écailles ou mucus'],['Nage','poisson, dauphin','nageoires, queue'],['Vol','oiseau, chauve-souris, mouche','ailes']])+
H('2. Les animaux sans pattes')+P('Le <b>serpent</b> n’a pas de pattes : il avance en faisant des <b>ondulations</b> (des S) avec son corps ; ses écailles du ventre s’accrochent au sol. Le <b>ver de terre</b> s’allonge et se raccourcit grâce à ses muscles et s’aide de petites soies. L’<b>escargot</b> glisse sur un pied musclé et un mucus (bave).')+
BOX('Le nom scientifique du déplacement en rampant est la <b>reptation</b>. Un animal sans pattes qui rampe est appelé un animal <b>apode</b> (a = sans, pode = pied).')+
H('3. Adaptation au milieu')+UL(['Le poisson a un corps fuselé et des nageoires : il est adapté à l’eau.','L’oiseau a des ailes, des plumes et des os légers : il est adapté au vol.','Le canard a des pattes palmées : il marche et nage.'])+
X('Classe ces animaux selon leur mode de déplacement : serpent, aigle, crapaud, thon, bœuf.','Reptation : serpent ; vol : aigle ; saut : crapaud ; nage : thon ; marche : bœuf.')+
X('Comment s’appelle le déplacement d’un animal sans pattes ? Donne deux exemples.','La reptation (il rampe). Exemples : le serpent, le ver de terre.'));
B('6e|SVT',[
['Comment s’appelle le déplacement en rampant ?',['la reptation','la nage','le vol','la course'],0,'Ramper = reptation.'],
['Quel animal n’a pas de pattes ?',['le serpent','la grenouille','le chat','le criquet'],0,'Le serpent est apode.'],
['Le poisson se déplace grâce à :',['ses nageoires','ses ailes','ses pattes','ses écailles seulement'],0,'Nageoires et queue.'],
['La grenouille se déplace surtout en :',['sautant','rampant','volant','nageant uniquement'],0,'Ses pattes arrière sont longues et puissantes.'],
['Un animal sans pattes est dit :',['apode','bipède','quadrupède','ovipare'],0,'a = sans, pode = pied.']]);

/* ---------- 2nde PC : 4 leçons ---------- */
const PC='2nde|Sciences physiques';
addLesson(PC,'Mélanges et corps purs',
ess(['Un corps pur est formé d’une seule espèce chimique ; un mélange en contient plusieurs.','Mélange homogène : on ne distingue pas ses constituants (eau salée) ; hétérogène : on les distingue (eau + sable).','Techniques de séparation : décantation, filtration, distillation, chromatographie.'])+
H('1. Corps pur ou mélange ?')+P('Un <b>corps pur</b> a des propriétés fixes : l’eau pure bout à 100 °C et gèle à 0 °C (sous pression normale). Un mélange n’a pas de température de changement d’état fixe.')+
T(['Mélange','Exemple','On voit les constituants ?'],[['Homogène','eau sucrée, air, eau de mer filtrée','non'],['Hétérogène','eau + huile, eau boueuse','oui']])+
H('2. Séparer les constituants')+T(['Technique','Principe','Exemple'],[['Décantation','on laisse reposer : le solide tombe au fond','eau boueuse'],['Filtration','un filtre retient le solide','eau + sable'],['Distillation','on chauffe : le liquide le plus volatil s’évapore puis se condense','obtenir de l’eau pure à partir d’eau salée'],['Évaporation','on évapore l’eau, le solide dissous reste','sel des salins du Sine-Saloum'],['Chromatographie','les espèces migrent à des vitesses différentes sur un papier','colorants d’une encre']])+
H('3. Corps pur simple ou composé')+P('Corps pur <b>simple</b> : un seul élément (dioxygène O₂, fer Fe). Corps pur <b>composé</b> : plusieurs éléments (eau H₂O, dioxyde de carbone CO₂). L’électrolyse de l’eau la décompose en dihydrogène et dioxygène : l’eau est donc un corps composé.')+
X('L’eau de mer est-elle un corps pur ? Comment obtenir de l’eau pure à partir d’eau de mer ?','Non, c’est un mélange (eau + sels dissous). On obtient de l’eau pure par distillation.')+
X('Classe : eau + huile ; air ; fer ; eau distillée ; jus de bissap filtré.','Hétérogène : eau + huile. Homogène : air, jus de bissap filtré. Corps purs : fer (simple), eau distillée (composé).'));
addLesson(PC,'Liaisons chimiques : molécules et ions',
ess(['Les atomes s’associent pour obtenir une structure stable (duet ou octet).','Liaison covalente : mise en commun d’une paire d’électrons, elle forme des molécules (H₂O, CH₄).','Un ion est un atome qui a perdu (cation +) ou gagné (anion −) des électrons ; les composés ioniques sont électriquement neutres (NaCl).'])+
H('1. La règle du duet et de l’octet')+P('Les gaz rares sont stables : leur couche externe est pleine (2 électrons pour l’hélium, 8 pour les autres). Les autres atomes cherchent à avoir la même structure : <b>2 électrons</b> (duet) pour H, <b>8 électrons</b> (octet) pour C, N, O, Cl…')+
H('2. La liaison covalente')+P('Deux atomes mettent en commun chacun un électron : ils forment un <b>doublet liant</b>. Nombre de liaisons d’un atome : H : 1 ; O : 2 ; N : 3 ; C : 4.')+
T(['Molécule','Formule','Liaisons'],[['eau','H₂O','O lié à 2 H'],['méthane','CH₄','C lié à 4 H'],['ammoniac','NH₃','N lié à 3 H'],['dioxygène','O₂','liaison double O=O']])+
H('3. Les ions')+UL(['Le sodium Na (1 électron externe) perd 1 électron : <b>Na⁺</b> (cation).','Le chlore Cl (7 électrons externes) gagne 1 électron : <b>Cl⁻</b> (anion).','Le chlorure de sodium (sel de cuisine) est formé d’ions Na⁺ et Cl⁻ : formule <b>NaCl</b>, électriquement neutre.'])+
BOX('Ions à connaître : Na⁺, K⁺, Ca²⁺, Mg²⁺, Al³⁺, Cl⁻, OH⁻ (hydroxyde), SO₄²⁻ (sulfate), NO₃⁻ (nitrate).')+
X('Combien de liaisons covalentes forme l’atome de carbone ? Donne la formule du méthane.','4 liaisons (il lui manque 4 électrons pour l’octet). Méthane : CH₄.')+
X('Écris la formule du composé formé d’ions Ca²⁺ et Cl⁻.','Il faut 2 Cl⁻ pour compenser la charge 2+ : CaCl₂.'));
addLesson(PC,'La réaction chimique et l’équation-bilan',
ess(['Une réaction chimique transforme des réactifs en produits.','Au cours d’une réaction, les éléments chimiques et la masse totale se conservent (loi de Lavoisier).','On équilibre une équation-bilan avec des coefficients placés devant les formules, jamais en changeant les formules.'])+
H('1. Réactifs et produits')+P('Exemple : la combustion du carbone dans le dioxygène donne du dioxyde de carbone. Réactifs : C et O₂ ; produit : CO₂.')+BOX('C + O₂ → CO₂')+
H('2. Conservation (Lavoisier)')+P('« Rien ne se perd, rien ne se crée, tout se transforme. » La masse des réactifs consommés est égale à la masse des produits formés. Il y a autant d’atomes de chaque élément avant et après.')+
H('3. Équilibrer une équation')+P('Combustion du méthane : CH₄ + O₂ → CO₂ + H₂O (non équilibrée).')+UL(['Carbone : 1 à gauche, 1 à droite ✔','Hydrogène : 4 à gauche, 2 à droite → on met 2 devant H₂O.','Oxygène : à droite 2 + 2 = 4 → on met 2 devant O₂.'])+BOX('CH₄ + 2 O₂ → CO₂ + 2 H₂O')+
W('On ne change jamais une formule (on n’écrit pas H₂O₂ pour équilibrer) : on change seulement les coefficients.')+
H('4. Bilan en quantité de matière')+P('Les coefficients donnent les proportions en moles : 1 mol de CH₄ réagit avec 2 mol de O₂ et forme 1 mol de CO₂ et 2 mol de H₂O.')+
X('Équilibre : H₂ + O₂ → H₂O','2 H₂ + O₂ → 2 H₂O')+
X('Équilibre : Fe + O₂ → Fe₃O₄','3 Fe + 2 O₂ → Fe₃O₄'));
addLesson(PC,'Le poids et la masse',
ess(['La masse m (en kg) est la quantité de matière ; elle ne change pas selon le lieu.','Le poids P (en newtons, N) est la force d’attraction de la Terre sur un objet : P = m × g.','g est l’intensité de la pesanteur : environ 9,8 N/kg sur Terre (souvent arrondie à 10), 1,6 N/kg sur la Lune.'])+
H('1. Masse et poids : deux grandeurs différentes')+T(['','Masse','Poids'],[['Nature','quantité de matière','force (attraction de la Terre)'],['Unité','kilogramme (kg)','newton (N)'],['Instrument','balance','dynamomètre'],['Varie selon le lieu ?','non','oui']])+
H('2. La relation P = m × g')+BOX('Exemple : un sac de riz de 50 kg sur Terre : P = 50 × 9,8 = 490 N. Sur la Lune : P = 50 × 1,6 = 80 N. Sa masse reste 50 kg.')+
H('3. Caractéristiques du poids')+UL(['Point d’application : le centre de gravité G de l’objet.','Direction : la verticale du lieu.','Sens : vers le bas (vers le centre de la Terre).','Intensité : P = m g.'])+
H('4. La gravitation universelle')+P('Deux corps de masses mA et mB séparés d’une distance d s’attirent avec une force F = G × mA × mB / d², où G = 6,67 × 10⁻¹¹ (unités SI). Le poids d’un objet est, en première approximation, la force de gravitation exercée par la Terre.')+
X('Un élève a une masse de 45 kg. Calcule son poids sur Terre (g = 10 N/kg) et sur la Lune (g = 1,6 N/kg).','Terre : 45 × 10 = 450 N. Lune : 45 × 1,6 = 72 N. Sa masse reste 45 kg.')+
X('Un objet pèse 30 N sur Terre (g = 10 N/kg). Quelle est sa masse ?','m = P / g = 30 / 10 = 3 kg.'));
B(PC,[
['L’eau salée est :',['un mélange homogène','un mélange hétérogène','un corps pur simple','un corps pur composé'],0,'On ne distingue pas le sel dissous.'],
['Pour obtenir de l’eau pure à partir d’eau salée, on utilise :',['la distillation','la décantation','la filtration','l’aimantation'],0,'L’eau s’évapore puis se condense, le sel reste.'],
['L’eau (H₂O) est un corps pur :',['composé','simple','mélangé','ionique'],0,'Elle contient deux éléments : H et O.'],
['Le carbone forme combien de liaisons covalentes ?',['4','2','1','3'],0,'Il lui manque 4 électrons pour l’octet.'],
['L’ion chlorure s’écrit :',['Cl⁻','Cl⁺','Cl²⁻','Cl'],0,'Le chlore gagne un électron.'],
['Formule du composé formé de Ca²⁺ et Cl⁻ :',['CaCl₂','CaCl','Ca₂Cl','Ca₂Cl₂'],0,'Deux Cl⁻ compensent la charge 2+.'],
['Équilibrer 2 H₂ + O₂ → … H₂O :',['2','1','3','4'],0,'4 H à gauche donc 2 H₂O.'],
['Au cours d’une réaction chimique, la masse totale :',['se conserve','augmente','diminue','double'],0,'Loi de Lavoisier.'],
['L’unité du poids est :',['le newton','le kilogramme','le gramme','le joule'],0,'Le poids est une force.'],
['Poids d’un objet de 2 kg (g = 10 N/kg) :',['20 N','2 N','0,2 N','200 N'],0,'P = m × g = 2 × 10.'],
['Sur la Lune, la masse d’un objet :',['ne change pas','diminue','augmente','devient nulle'],0,'Seul le poids change.']]);

/* ---------- Arabe élémentaire : leçons enrichies ---------- */
const AR=t=>`<span class="ar" lang="ar" dir="rtl">${t}</span>`;
const ARi=t=>`<bdi lang="ar" style="font-size:1.15em">${t}</bdi>`;
const ARP=t=>`<p class="ar" lang="ar" dir="rtl" style="font-size:1.25em;line-height:2">${t}</p>`;
const V=(rows)=>T(['بالعربية','Prononciation','En français'],rows.map(([a,b,c])=>[AR(a),b,c]));
const EA={};
EA[0]=ess([`L’arabe a 28 lettres et s’écrit de droite à gauche.`,`Une lettre change un peu de forme selon sa place dans le mot (début, milieu, fin).`,`Les voyelles courtes sont de petits signes : fatha (a), kasra (i), damma (ou).`])+
H('1. Les 28 lettres')+ARP('ا ب ت ث ج ح خ د ذ ر ز س ش ص ض ط ظ ع غ ف ق ك ل م ن هـ و ي')+
V([['أَسَد','asad','lion'],['بَاب','bâb','porte'],['تَمْر','tamr','datte'],['جَمَل','djamal','chameau'],['دَار','dâr','maison'],['قَلَم','qalam','stylo']])+
H('2. Les voyelles courtes')+T(['Signe','Nom','Son','Exemple'],[[AR('بَ'),'fatha (trait au-dessus)','a','ba'],[AR('بِ'),'kasra (trait en dessous)','i','bi'],[AR('بُ'),'damma (petit و au-dessus)','ou','bou']])+
X('Dans quel sens écrit-on l’arabe ?','De droite à gauche.')+X('Lis : بَ – بِ – بُ','ba – bi – bou.');
EA[1]=ess([`Pour saluer : As-salâmou ʿalaykoum ; on répond : wa ʿalaykoumou s-salâm.`,`Pour se présenter : ismî … (je m’appelle …).`,`Politesse : choukran (merci), ʿafwan (de rien), maʿa s-salâma (au revoir).`])+
H('1. Le dialogue')+ARP('— السَّلَامُ عَلَيْكُمْ.<br>— وَعَلَيْكُمُ السَّلَامُ.<br>— مَا اسْمُكَ؟<br>— اسْمِي أَحْمَد. وَأَنْتِ؟<br>— اسْمِي فَاطِمَة.<br>— كَيْفَ حَالُكِ؟<br>— بِخَيْرٍ، وَالْحَمْدُ لِلَّهِ.')+
H('2. Les mots utiles')+V([['صَبَاحَ الْخَيْرِ','sabâḥa l-khayr','bonjour (le matin)'],['مَسَاءَ الْخَيْرِ','masâ’a l-khayr','bonsoir'],['مَا اسْمُكَ؟','mâ smouka ?','comment tu t’appelles ?'],['كَيْفَ حَالُكَ؟','kayfa ḥâlouka ?','comment vas-tu ?'],['شُكْرًا','choukran','merci'],['عَفْوًا','ʿafwan','de rien'],['مَعَ السَّلَامَةِ','maʿa s-salâma','au revoir']])+
X('Que réponds-tu à « السَّلَامُ عَلَيْكُمْ » ?','وَعَلَيْكُمُ السَّلَامُ (wa ʿalaykoumou s-salâm).')+X('Comment dit-on « Je m’appelle Awa » ?','اسْمِي عَوَا (ismî Awa).');
EA[2]=ess([`${ARi('هَذَا')} (hâdhâ) pour un garçon ou un homme, ${ARi('هَذِهِ')} (hâdhihi) pour une fille ou une femme.`,`Pour dire « mon / ma », on ajoute ${ARi('ـِي')} (î) à la fin du mot : ${ARi('أَب')} (père) devient ${ARi('أَبِي')} (mon père).`])+
H('1. La famille')+V([['أَبِي','abî','mon père'],['أُمِّي','oummî','ma mère'],['أَخِي','akhî','mon frère'],['أُخْتِي','oukhtî','ma sœur'],['جَدِّي','djaddî','mon grand-père'],['جَدَّتِي','djaddatî','ma grand-mère'],['عَمِّي','ʿammî','mon oncle (paternel)']])+
H('2. Présenter sa famille')+ARP('هَذَا أَبِي، وَهَذِهِ أُمِّي. هَذَا أَخِي، وَهَذِهِ أُخْتِي.')+
BOX('Astuce : هَذَا = ceci (masculin) ; هَذِهِ = ceci (féminin).')+
X('Complète avec هَذَا ou هَذِهِ : … أُخْتِي','هَذِهِ أُخْتِي (c’est ma sœur, féminin).')+X('Comment dit-on « mon frère » ?','أَخِي (akhî).');
EA[3]=ess([`Les objets de la classe : ${ARi('قَلَم')} (stylo), ${ARi('كِتَاب')} (livre), ${ARi('دَفْتَر')} (cahier)…`,`On montre un objet avec ${ARi('هَذَا')} ou ${ARi('هَذِهِ')}.`])+
H('1. Dans la classe')+V([['قَلَمٌ','qalamoun','stylo'],['كِتَابٌ','kitâboun','livre'],['دَفْتَرٌ','daftaroun','cahier'],['مِسْطَرَةٌ','misṭaratoun','règle'],['مِمْحَاةٌ','mimḥâtoun','gomme'],['سَبُّورَةٌ','sabbouratoun','tableau'],['مُعَلِّمٌ','mouʿallimoun','maître'],['تِلْمِيذٌ','tilmîdhoun','élève']])+
H('2. Phrases')+ARP('هَذَا قَلَمٌ. هَذِهِ مِسْطَرَةٌ. هَذَا الْمُعَلِّمُ.')+
X('Comment dit-on « cahier » en arabe ?','دَفْتَرٌ (daftar).')+X('Traduis : هَذَا كِتَابٌ','C’est un livre.');
EA[4]=ess([`Les chiffres arabes orientaux : ${ARi('١ ٢ ٣ ٤ ٥ ٦ ٧ ٨ ٩ ١٠')}.`,`Ils se lisent de gauche à droite dans un nombre, comme nos chiffres.`])+
T(['Chiffre','بالعربية','Prononciation'],[['١ (1)',AR('وَاحِد'),'wâḥid'],['٢ (2)',AR('اِثْنَان'),'ithnân'],['٣ (3)',AR('ثَلَاثَة'),'thalâtha'],['٤ (4)',AR('أَرْبَعَة'),'arbaʿa'],['٥ (5)',AR('خَمْسَة'),'khamsa'],['٦ (6)',AR('سِتَّة'),'sitta'],['٧ (7)',AR('سَبْعَة'),'sabʿa'],['٨ (8)',AR('ثَمَانِيَة'),'thamâniya'],['٩ (9)',AR('تِسْعَة'),'tisʿa'],['١٠ (10)',AR('عَشَرَة'),'ʿachara']])+
X('Écris en chiffres arabes : 7 et 10.','٧ et ١٠.')+X('Comment dit-on 3 ?','ثَلَاثَة (thalâtha).');
EA[5]=ess([`Les couleurs : ${ARi('أَحْمَر')} (rouge), ${ARi('أَزْرَق')} (bleu), ${ARi('أَخْضَر')} (vert), ${ARi('أَصْفَر')} (jaune), ${ARi('أَبْيَض')} (blanc), ${ARi('أَسْوَد')} (noir).`,`Le drapeau du Sénégal : vert, jaune, rouge, avec une étoile verte.`])+
V([['أَحْمَر','aḥmar','rouge'],['أَزْرَق','azraq','bleu'],['أَخْضَر','akhḍar','vert'],['أَصْفَر','aṣfar','jaune'],['أَبْيَض','abyaḍ','blanc'],['أَسْوَد','aswad','noir']])+
ARP('عَلَمُ السِّنِغَالِ: أَخْضَرُ وَأَصْفَرُ وَأَحْمَرُ، وَفِي وَسَطِهِ نَجْمَةٌ خَضْرَاءُ.')+
X('Quelle est la couleur du ciel en arabe ?','أَزْرَق (azraq) : bleu.')+X('Cite les 3 couleurs du drapeau du Sénégal en arabe.','أَخْضَر، أَصْفَر، أَحْمَر.');
EA[6]=ess([`La semaine a 7 jours ; en arabe, elle commence souvent par le samedi ou le dimanche.`,`Le vendredi (${ARi('الجُمُعَة')}) est le jour de la grande prière.`])+
V([['السَّبْت','as-sabt','samedi'],['الأَحَد','al-aḥad','dimanche'],['الإِثْنَيْن','al-ithnayn','lundi'],['الثُّلَاثَاء','ath-thoulâthâ’','mardi'],['الأَرْبِعَاء','al-arbiʿâ’','mercredi'],['الخَمِيس','al-khamîs','jeudi'],['الجُمُعَة','al-djoumouʿa','vendredi']])+
ARP('الْيَوْمُ يَوْمُ الْأَحَدِ. غَدًا يَوْمُ الْإِثْنَيْنِ.')+
X('Quel jour vient après الخَمِيس ?','الجُمُعَة (vendredi).')+X('Comment dit-on « lundi » ?','الإِثْنَيْن (al-ithnayn).');
const LE={};for(const i in EA)LE['elem|Arabe|'+i]={dur:7,html:EA[i]};C.push({override:true,lessons:LE});
B('elem|Arabe',[
['« أَبِي » veut dire :',['mon père','ma mère','mon frère','ma sœur'],0,'أَب = père, ـِي = mon.'],
['« كِتَابٌ » veut dire :',['livre','stylo','cahier','table'],0,'kitâb = livre.'],
['Le chiffre ٧ correspond à :',['7','6','8','2'],0,'٧ = sabʿa.'],
['« أَخْضَر » veut dire :',['vert','rouge','jaune','bleu'],0,'akhḍar = vert.'],
['« شُكْرًا » veut dire :',['merci','bonjour','au revoir','de rien'],0,'choukran = merci.'],
['« الإِثْنَيْن » est :',['lundi','mardi','dimanche','jeudi'],0,'al-ithnayn = lundi.'],
['Pour une fille on dit :',['هَذِهِ','هَذَا','هُوَ','أَنْتَ'],0,'هَذِهِ est féminin.']]);

const arB=bank['elem|Arabe'];delete bank['elem|Arabe'];
let base=[];for(const c of C)if(c.bank&&c.bank['elem|Arabe'])base=c.bank['elem|Arabe'];
C.push({override:true,bank:{'elem|Arabe':base.concat(arB)}});
C.push({bankAdd:bank});
})();
