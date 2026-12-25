/* Sunu Jàng — Génie en herbe : jeu de culture générale pour les écoles.
   Le présentateur (directeur, professeur) lit la question, l'équipe répond à voix haute,
   il touche Juste ou Faux : les points se calculent tout seuls.
   Questions : [thème, niveau p=primaire c=collège l=lycée, question, réponse] */
(function(){
const QB=[
// ---------------- Sénégal ----------------
['Sénégal','p',"Quelle est la capitale du Sénégal ?","Dakar"],
['Sénégal','p',"Quel jour célèbre-t-on la fête de l'indépendance du Sénégal ?","Le 4 avril"],
['Sénégal','p',"Qui fut le premier président du Sénégal ?","Léopold Sédar Senghor"],
['Sénégal','p',"Quelles sont les trois couleurs du drapeau du Sénégal ?","Vert, jaune, rouge (avec une étoile verte)"],
['Sénégal','p',"Quelle île, au large de Dakar, est un symbole de la traite négrière ?","L'île de Gorée"],
['Sénégal','p',"Quelle ville les Wolofs appellent-ils « Ndar » ?","Saint-Louis"],
['Sénégal','p',"Quel est le surnom de l'équipe nationale de football du Sénégal ?","Les Lions de la Teranga"],
['Sénégal','p',"Quel sport traditionnel est appelé « laamb » en wolof ?","La lutte sénégalaise"],
['Sénégal','p',"Quelle est la monnaie utilisée au Sénégal ?","Le franc CFA"],
['Sénégal','p',"Dans quelle ville se trouve la Grande Mosquée fondée par les mourides ?","Touba"],
['Sénégal','p',"Quel fleuve sépare le Sénégal de la Mauritanie ?","Le fleuve Sénégal"],
['Sénégal','c',"Combien de régions compte le Sénégal ?","14"],
['Sénégal','c',"Quel est le titre de l'hymne national du Sénégal ?","« Le Lion rouge »"],
['Sénégal','c',"Qui a écrit les paroles de l'hymne national du Sénégal ?","Léopold Sédar Senghor"],
['Sénégal','c',"Qui fut le deuxième président du Sénégal ?","Abdou Diouf"],
['Sénégal','c',"Qui fut le troisième président du Sénégal (2000-2012) ?","Abdoulaye Wade"],
['Sénégal','c',"Qui a été élu président du Sénégal en mars 2024 ?","Bassirou Diomaye Faye"],
['Sénégal','c',"Quel est le nom officiel du Lac Rose ?","Le lac Retba"],
['Sénégal','c',"Quel est le plus grand parc national du Sénégal ?","Le parc national du Niokolo-Koba"],
['Sénégal','c',"Près de quelle ville se trouve le parc des oiseaux du Djoudj ?","Saint-Louis"],
['Sénégal','c',"Comment s'appelle l'aéroport international de Diass ?","Aéroport international Blaise Diagne (AIBD)"],
['Sénégal','c',"En quelle année a été inauguré le Monument de la Renaissance africaine ?","2010"],
['Sénégal','c',"Quelle région du sud du Sénégal a pour chef-lieu Ziguinchor ?","La région de Ziguinchor (Casamance)"],
['Sénégal','c',"Quelle ville africaine a été choisie pour organiser les Jeux olympiques de la jeunesse 2026 ?","Dakar"],
['Sénégal','c',"Qui a écrit le roman « Une si longue lettre » ?","Mariama Bâ"],
['Sénégal','c',"Qui a écrit « L'Aventure ambiguë » ?","Cheikh Hamidou Kane"],
['Sénégal','c',"Quel historien sénégalais a donné son nom à l'université de Dakar ?","Cheikh Anta Diop"],
['Sénégal','l',"Qui fut le premier Africain noir élu député à l'Assemblée nationale française, en 1914 ?","Blaise Diagne"],
['Sénégal','l',"Quel damel du Cayor s'opposa à la construction du chemin de fer Dakar–Saint-Louis ?","Lat Dior Ngoné Latyr Diop"],
['Sénégal','l',"Quel événement tragique a eu lieu à Thiaroye le 1er décembre 1944 ?","Le massacre de tirailleurs sénégalais par l'armée coloniale française"],
['Sénégal','l',"Qui a écrit le roman « Les Bouts de bois de Dieu » ?","Ousmane Sembène"],
['Sénégal','l',"Avec quel pays le Sénégal a-t-il formé une fédération en 1959-1960 ?","Le Soudan français (Fédération du Mali)"],
['Sénégal','l',"Quelle ville fut la capitale de l'Afrique occidentale française (AOF) à partir de 1902 ?","Dakar"],
// ---------------- Afrique ----------------
['Afrique','p',"Quel est le plus long fleuve d'Afrique ?","Le Nil"],
['Afrique','p',"Quel est le plus grand désert d'Afrique ?","Le Sahara"],
['Afrique','p',"Quelle est la capitale du Mali ?","Bamako"],
['Afrique','p',"Quelle est la capitale du Burkina Faso ?","Ouagadougou"],
['Afrique','p',"Quelle est la capitale de l'Égypte ?","Le Caire"],
['Afrique','p',"Qui fut le premier président noir de l'Afrique du Sud ?","Nelson Mandela"],
['Afrique','c',"Quel est le plus grand pays d'Afrique par la superficie ?","L'Algérie"],
['Afrique','c',"Quel est le pays le plus peuplé d'Afrique ?","Le Nigeria"],
['Afrique','c',"Quel est le plus haut sommet d'Afrique ?","Le Kilimandjaro (en Tanzanie)"],
['Afrique','c',"Quel est le plus grand lac d'Afrique ?","Le lac Victoria"],
['Afrique','c',"Combien de pays compte l'Afrique ?","54"],
['Afrique','c',"Dans quelle ville se trouve le siège de l'Union africaine ?","Addis-Abeba (Éthiopie)"],
['Afrique','c',"Quelle est la capitale de la Mauritanie ?","Nouakchott"],
['Afrique','c',"Quelle est la capitale de la Gambie ?","Banjul"],
['Afrique','c',"Quelle est la capitale du Niger ?","Niamey"],
['Afrique','c',"Quelle est la capitale du Maroc ?","Rabat"],
['Afrique','c',"Quelle est la capitale du Nigeria ?","Abuja"],
['Afrique','c',"Quelle est la capitale politique de la Côte d'Ivoire ?","Yamoussoukro"],
['Afrique','c',"Quel canal relie la mer Méditerranée à la mer Rouge ?","Le canal de Suez"],
['Afrique','c',"Qui a fondé l'empire du Mali au XIIIe siècle ?","Soundiata Keïta"],
['Afrique','l',"Quel souverain du Mali est célèbre pour son pèlerinage à La Mecque en 1324 ?","Mansa Moussa (Kankou Moussa)"],
['Afrique','l',"Quel fut le premier pays d'Afrique subsaharienne à devenir indépendant, en 1957 ?","Le Ghana"],
['Afrique','l',"Qui fut le premier président du Ghana ?","Kwame Nkrumah"],
['Afrique','l',"Quelle conférence de 1884-1885 a organisé le partage de l'Afrique entre Européens ?","La conférence de Berlin"],
['Afrique','l',"Quel chef religieux et guerrier fonda l'empire toucouleur au XIXe siècle ?","El Hadji Omar Tall"],
['Afrique','l',"Dans quelle ville se trouve le siège de la CEDEAO ?","Abuja"],
// ---------------- Monde & géographie ----------------
['Monde','p',"Quel est le plus grand océan du monde ?","L'océan Pacifique"],
['Monde','p',"Quelle est la plus haute montagne du monde ?","L'Everest"],
['Monde','p',"Quel est le plus grand pays du monde ?","La Russie"],
['Monde','p',"Quelle est la capitale de la France ?","Paris"],
['Monde','p',"Quelle ligne imaginaire partage la Terre en hémisphère Nord et hémisphère Sud ?","L'équateur"],
['Monde','p',"Quelle est la capitale de l'Italie ?","Rome"],
['Monde','c',"Quel est aujourd'hui le pays le plus peuplé du monde ?","L'Inde"],
['Monde','c',"Quelle est la capitale du Brésil ?","Brasília"],
['Monde','c',"Quelle est la capitale du Canada ?","Ottawa"],
['Monde','c',"Quelle est la capitale de l'Arabie saoudite ?","Riyad"],
['Monde','c',"Dans quelle ville se trouve le siège de l'ONU ?","New York"],
['Monde','c',"En quelle année l'ONU a-t-elle été créée ?","1945"],
['Monde','c',"Quelle est la capitale du Japon ?","Tokyo"],
['Monde','l',"Quelle est la capitale de l'Australie ?","Canberra"],
['Monde','l',"Quelle est la capitale de la Turquie ?","Ankara"],
['Monde','l',"Quel détroit sépare l'Europe de l'Afrique ?","Le détroit de Gibraltar"],
// ---------------- Histoire ----------------
['Histoire','c',"En quelles années s'est déroulée la Première Guerre mondiale ?","De 1914 à 1918"],
['Histoire','c',"En quelles années s'est déroulée la Seconde Guerre mondiale ?","De 1939 à 1945"],
['Histoire','c',"En quelle année a commencé la Révolution française ?","1789"],
['Histoire','c',"Qui fut le premier homme à marcher sur la Lune, en 1969 ?","Neil Armstrong"],
['Histoire','c',"En quelle année Christophe Colomb est-il arrivé en Amérique ?","1492"],
['Histoire','c',"En quelle année a eu lieu l'Hégire (départ du Prophète de La Mecque à Médine) ?","622"],
['Histoire','l',"En quelle année l'esclavage a-t-il été aboli dans les colonies françaises ?","1848"],
['Histoire','l',"En quelle année le mur de Berlin est-il tombé ?","1989"],
['Histoire','l',"Comment appelait-on les soldats africains de l'armée coloniale française ?","Les tirailleurs sénégalais"],
['Histoire','l',"Quels poètes ont fondé le mouvement de la Négritude avec Léon-Gontran Damas ?","Léopold Sédar Senghor et Aimé Césaire"],
// ---------------- Sciences ----------------
['Sciences','p',"Quelle est la planète la plus proche du Soleil ?","Mercure"],
['Sciences','p',"Quelle est la plus grande planète du système solaire ?","Jupiter"],
['Sciences','p',"Quelle planète est surnommée la planète rouge ?","Mars"],
['Sciences','p',"Combien de planètes compte le système solaire ?","8"],
['Sciences','p',"Quel est le satellite naturel de la Terre ?","La Lune"],
['Sciences','p',"Quel organe pompe le sang dans le corps ?","Le cœur"],
['Sciences','p',"À quelle température l'eau bout-elle (au niveau de la mer) ?","100 °C"],
['Sciences','p',"À quelle température l'eau gèle-t-elle ?","0 °C"],
['Sciences','p',"Quel est le plus grand animal du monde ?","La baleine bleue"],
['Sciences','p',"Quel est l'animal terrestre le plus rapide ?","Le guépard"],
['Sciences','p',"Quel gaz respirons-nous pour vivre ?","L'oxygène"],
['Sciences','c',"Quelle est la formule chimique de l'eau ?","H₂O"],
['Sciences','c',"Quel gaz les plantes absorbent-elles pour faire la photosynthèse ?","Le dioxyde de carbone (CO₂)"],
['Sciences','c',"Quel est l'os le plus long du corps humain ?","Le fémur"],
['Sciences','c',"Combien d'os compte le squelette d'un adulte ?","206"],
['Sciences','c',"Combien de cavités (chambres) compte le cœur humain ?","4 (2 oreillettes et 2 ventricules)"],
['Sciences','c',"Quel insecte transmet le paludisme ?","Le moustique anophèle (femelle)"],
['Sciences','c',"Quelle vitamine la peau fabrique-t-elle grâce au soleil ?","La vitamine D"],
['Sciences','c',"Quel est le symbole chimique du fer ?","Fe"],
['Sciences','c',"Quel est le symbole chimique de l'or ?","Au"],
['Sciences','c',"Quelle est l'unité de la force ?","Le newton (N)"],
['Sciences','c',"Quelle est l'unité de la puissance ?","Le watt (W)"],
['Sciences','c',"Qui a formulé la loi de la gravitation universelle ?","Isaac Newton"],
['Sciences','c',"Qui est l'auteur de la théorie de la relativité ?","Albert Einstein"],
['Sciences','l',"Quelle est la vitesse de la lumière dans le vide (environ) ?","300 000 km/s"],
['Sciences','l',"Quelle est l'unité de la résistance électrique ?","L'ohm (Ω)"],
['Sciences','l',"Quel est le symbole chimique du sodium ?","Na"],
['Sciences','l',"Quelle est la formule chimique du sel de cuisine ?","NaCl (chlorure de sodium)"],
['Sciences','l',"Quel groupe sanguin est appelé « donneur universel » ?","O négatif"],
['Sciences','l',"Dans quelle partie de la cellule se trouve l'ADN chez les animaux ?","Dans le noyau"],
['Sciences','l',"Quel organite de la cellule végétale réalise la photosynthèse ?","Le chloroplaste"],
// ---------------- Maths ----------------
['Maths','p',"Combien font 7 × 8 ?","56"],
['Maths','p',"Combien font 12 × 12 ?","144"],
['Maths','p',"Combien de côtés a un hexagone ?","6"],
['Maths','p',"Quel est le périmètre d'un carré de 5 cm de côté ?","20 cm"],
['Maths','p',"Quelle est l'aire d'un rectangle de 4 m sur 6 m ?","24 m²"],
['Maths','p',"Combien de mètres y a-t-il dans un kilomètre ?","1 000"],
['Maths','p',"Combien de minutes y a-t-il dans une heure ?","60"],
['Maths','c',"Quelle est la racine carrée de 81 ?","9"],
['Maths','c',"Combien font 15 % de 200 ?","30"],
['Maths','c',"Quelle est la somme des angles d'un triangle ?","180°"],
['Maths','c',"Quel est le seul nombre premier pair ?","2"],
['Maths','c',"Quelle est la valeur approchée de π au centième ?","3,14"],
['Maths','c',"Combien de secondes y a-t-il dans une heure ?","3 600"],
['Maths','c',"Combien de minutes y a-t-il dans une journée ?","1 440"],
['Maths','c',"Résous : 2x + 3 = 11.","x = 4"],
['Maths','c',"Dans un triangle rectangle, les côtés de l'angle droit mesurent 3 et 4. Combien mesure l'hypoténuse ?","5"],
['Maths','c',"Quel théorème dit que a² + b² = c² dans un triangle rectangle ?","Le théorème de Pythagore"],
['Maths','l',"Combien vaut 2¹⁰ ?","1 024"],
['Maths','l',"Quelle est la dérivée de x² ?","2x"],
['Maths','l',"Combien vaut 0! (factorielle de zéro) ?","1"],
['Maths','l',"Combien vaut cos(0) ?","1"],
['Maths','l',"Quelle est la limite de 1/x quand x tend vers +∞ ?","0"],
// ---------------- Français & littérature ----------------
['Français','p',"Quel est le pluriel de « cheval » ?","Chevaux"],
['Français','p',"Quel est le féminin de « acteur » ?","Actrice"],
['Français','p',"Quel est le contraire de « généreux » ?","Avare"],
['Français','p',"Combien de lettres compte l'alphabet français ?","26"],
['Français','p',"À quel temps est conjugué « nous chanterons » ?","Au futur simple"],
['Français','c',"Quelle est la nature du mot « rapidement » ?","Un adverbe"],
['Français','c',"Qui a écrit « Les Misérables » ?","Victor Hugo"],
['Français','c',"Qui a écrit les « Fables » (Le Corbeau et le Renard…) ?","Jean de La Fontaine"],
['Français','c',"Qui a écrit « Le Petit Prince » ?","Antoine de Saint-Exupéry"],
['Français','c',"Comment appelle-t-on une figure de style qui compare avec « comme » ?","Une comparaison"],
['Français','l',"Qui a écrit la tragédie « Le Cid » ?","Pierre Corneille"],
['Français','l',"Quelle figure de style exagère volontairement la réalité ?","L'hyperbole"],
['Français','l',"Qui a écrit le « Cahier d'un retour au pays natal » ?","Aimé Césaire"],
['Français','l',"Combien de vers compte un sonnet ?","14"],
// ---------------- Sport ----------------
['Sport','p',"Combien de joueurs une équipe de football a-t-elle sur le terrain ?","11"],
['Sport','p',"Combien de joueurs une équipe de basket a-t-elle sur le terrain ?","5"],
['Sport','p',"Combien de temps dure un match de football (sans prolongation) ?","90 minutes"],
['Sport','p',"Combien d'anneaux compte le drapeau olympique ?","5"],
['Sport','p',"Tous les combien d'années ont lieu les Jeux olympiques d'été ?","Tous les 4 ans"],
['Sport','c',"Quel pays a organisé la Coupe du monde de football 2022 ?","Le Qatar"],
['Sport','c',"Quel pays a gagné la Coupe du monde de football 2022 ?","L'Argentine"],
['Sport','c',"Dans quel pays le Sénégal a-t-il remporté sa première Coupe d'Afrique des nations ?","Au Cameroun (CAN 2021, jouée en 2022)"],
['Sport','c',"Quelle équipe le Sénégal a-t-il battue au match d'ouverture de la Coupe du monde 2002 ?","La France (1-0)"],
['Sport','c',"Quel joueur sénégalais a été Ballon d'or africain en 2019 et 2022 ?","Sadio Mané"],
// ---------------- Religion & culture ----------------
['Religion & culture','p',"Combien y a-t-il de piliers de l'islam ?","5"],
['Religion & culture','p',"Combien de sourates compte le Coran ?","114"],
['Religion & culture','p',"Quelle fête marque la fin du mois de Ramadan ?","La Korité (Aïd el-Fitr)"],
['Religion & culture','p',"Comment appelle-t-on l'Aïd el-Kébir au Sénégal ?","La Tabaski"],
['Religion & culture','p',"Quel livre est le livre saint des chrétiens ?","La Bible"],
['Religion & culture','p',"Quel prophète a construit l'arche pour échapper au déluge ?","Noé (Nouh)"],
['Religion & culture','p',"Que célèbrent les chrétiens à Noël ?","La naissance de Jésus"],
['Religion & culture','c',"Quel est le rang du mois de Ramadan dans le calendrier musulman ?","Le 9e mois"],
['Religion & culture','c',"Qui fut le premier calife de l'islam ?","Abou Bakr"],
['Religion & culture','c',"Qui a fondé la confrérie mouride ?","Cheikh Ahmadou Bamba"],
['Religion & culture','c',"Que commémore le Grand Magal de Touba ?","Le départ en exil de Cheikh Ahmadou Bamba au Gabon (1895)"],
['Religion & culture','c',"Que célèbre le Gamou (Maouloud) ?","La naissance du Prophète Muhammad ﷺ"],
['Religion & culture','c',"Dans quelle ville se déroule le Gamou de la famille d'El Hadji Malick Sy ?","Tivaouane"],
['Religion & culture','l',"Quelle sourate est appelée « la mère du Coran » ?","Al-Fâtiha"],
['Religion & culture','l',"Dans quelle ville la Kaaba se trouve-t-elle ?","La Mecque"]
];
const THEMES=['Sénégal','Afrique','Monde','Histoire','Sciences','Maths','Français','Sport','Religion & culture'];
const LV={p:['p'],c:['p','c'],l:['c','l']};
const LVN={p:'Primaire',c:'Collège',l:'Lycée'};
const ls=(k,v)=>{try{if(v===undefined)return JSON.parse(localStorage.getItem(k)||'null');localStorage.setItem(k,JSON.stringify(v))}catch(e){return null}};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let G=null,CFG=Object.assign({solo:true,teams:['Équipe A','Équipe B'],lv:'c',th:THEMES.slice(),n:20,t:30,mine:false},ls('sj_gh_cfg')||{});
let timer=null,actx=null;
function beep(f,d){try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();const o=actx.createOscillator(),g=actx.createGain();o.frequency.value=f;o.connect(g);g.connect(actx.destination);g.gain.setValueAtTime(.25,actx.currentTime);g.gain.exponentialRampToValueAtTime(.001,actx.currentTime+d);o.start();o.stop(actx.currentTime+d)}catch(e){}}
function mine(){return (ls('sj_gh_mine')||'').split('\n').map(l=>l.split('|')).filter(a=>a.length>=2&&a[0].trim()&&a[1].trim()).map(a=>['Mes questions','c',a[0].trim(),a.slice(1).join('|').trim()])}
function root(){let r=document.getElementById('gh');if(!r){r=document.createElement('div');r.id='gh';document.body.appendChild(r)}return r}
function css(){if(document.getElementById('ghcss'))return;const s=document.createElement('style');s.id='ghcss';s.textContent=`
#gh{position:fixed;inset:0;z-index:9999;background:#0b5a43;color:#fff;overflow:auto;font-family:var(--body,system-ui);-webkit-tap-highlight-color:transparent}
#gh .g-w{max-width:900px;margin:0 auto;padding:18px 16px 40px}
#gh .g-hd{display:flex;align-items:center;gap:10px;margin-bottom:14px}#gh .g-hd h1{font-family:var(--display,inherit);font-size:1.5rem;margin:0;flex:1}
#gh .g-ib{background:rgba(255,255,255,.12);border:0;color:#fff;border-radius:12px;min-width:44px;height:44px;font-size:1.1rem;padding:0 12px;font-weight:700}
#gh .g-cd{background:#fff;color:#1d2a24;border-radius:20px;padding:16px;margin-bottom:12px}
#gh .g-cd h3{margin:0 0 10px;font-size:1rem}#gh .g-muted{color:#5d6b64;font-size:.88rem}
#gh input,#gh textarea{width:100%;box-sizing:border-box;border:1.5px solid #d9e2dd;border-radius:12px;padding:12px;font:inherit;font-size:1rem;margin-bottom:8px;color:#1d2a24;background:#fff}
#gh .g-seg{display:flex;flex-wrap:wrap;gap:8px}#gh .g-seg button{border:1.5px solid #d9e2dd;background:#fff;color:#1d2a24;border-radius:99px;padding:9px 14px;font:inherit;font-weight:600}
#gh .g-seg button.g-on{background:#0b5a43;border-color:#0b5a43;color:#fff}
#gh .g-go{width:100%;border:0;border-radius:16px;background:#f5a623;color:#073e2e;font:inherit;font-weight:800;font-size:1.15rem;padding:16px}
#gh .g-lk{background:none;border:0;color:#0b5a43;font:inherit;font-weight:700;text-decoration:underline;padding:6px 0}
#gh .g-sc{display:grid;gap:8px;margin-bottom:14px}#gh .g-tm{background:rgba(0,0,0,.18);border-radius:16px;padding:10px 12px;text-align:center;border:3px solid transparent}
#gh .g-tm.g-on{border-color:#f5a623;background:rgba(245,166,35,.18)}#gh .g-tm b{display:block;font-size:2.2rem;line-height:1.1;font-family:var(--display,inherit)}#gh .g-tm span{font-weight:700;font-size:.95rem}
#gh .g-qc{background:#fff;color:#14231c;border-radius:24px;padding:22px 20px;text-align:center}
#gh .g-qm{display:flex;justify-content:space-between;color:#5d6b64;font-weight:700;font-size:.9rem;margin-bottom:10px}
#gh .g-qt{font-family:var(--display,inherit);font-size:clamp(1.35rem,4.2vw,2.4rem);font-weight:800;line-height:1.25;margin:8px 0 14px}
#gh .g-who{display:inline-block;background:#0b5a43;color:#fff;border-radius:99px;padding:6px 16px;font-weight:800;margin-bottom:6px}#gh .g-who.g-rb{background:#c2410c}
#gh .g-ans{background:#fff7e6;border:2px dashed #f5a623;border-radius:16px;padding:12px;font-size:clamp(1.1rem,3.4vw,1.7rem);font-weight:800;color:#7a4a00;margin-top:8px}
#gh .g-bar{height:10px;background:#e6ece9;border-radius:99px;overflow:hidden;margin:4px 0 12px}#gh .g-bar i{display:block;height:100%;background:#0b5a43;transition:width 1s linear}
#gh .g-bar.g-lo i{background:#dc2626}
#gh .g-acts{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:14px}#gh .g-acts button{border:0;border-radius:16px;padding:18px 10px;font:inherit;font-weight:800;font-size:1.15rem}
#gh .g-ok{background:#16a34a;color:#fff}#gh .g-ko{background:#dc2626;color:#fff}#gh .g-sh{background:#f5a623;color:#073e2e;grid-column:1/-1}
#gh .g-tools{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:14px}
#gh .g-pod{text-align:center;padding:10px 0}#gh .g-pod .g-cup{font-size:4rem}#gh .g-pod h2{font-size:2rem;margin:6px 0}
#gh .g-rk{display:flex;align-items:center;gap:12px;background:#fff;color:#1d2a24;border-radius:16px;padding:12px 16px;margin-bottom:8px;font-weight:700;font-size:1.1rem}#gh .g-rk b{margin-left:auto;font-size:1.4rem}
#gh .g-how{background:rgba(255,255,255,.1);border-radius:16px;padding:12px 14px;font-size:.92rem;line-height:1.5;margin-bottom:12px}
#gh .g-hero{position:relative;text-align:center;background:linear-gradient(160deg,#127a5b,#0b5a43 60%,#084533);border-radius:26px;padding:26px 18px 20px;margin-bottom:12px;overflow:hidden}#gh .g-hero:before{content:'';position:absolute;right:-60px;top:-60px;width:180px;height:180px;border-radius:50%;background:rgba(245,166,35,.18)}#gh .g-x{position:absolute;right:12px;top:12px}#gh .g-cupb{width:84px;height:84px;margin:0 auto 8px;border-radius:26px;background:#f5a623;font-size:2.8rem;display:flex;align-items:center;justify-content:center;box-shadow:0 10px 24px rgba(0,0,0,.25)}#gh .g-hero h1{font-family:var(--display,inherit);font-size:1.8rem;margin:4px 0}#gh .g-hero p{margin:0 auto;max-width:420px;opacity:.9;font-size:.92rem;line-height:1.45}#gh .g-rec{display:inline-block;margin-top:12px;background:rgba(0,0,0,.2);border-radius:99px;padding:6px 14px;font-weight:700;font-size:.85rem}#gh .g-modes{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:12px}#gh .g-mode{border:2px solid rgba(255,255,255,.2);background:rgba(255,255,255,.08);color:#fff;border-radius:20px;padding:14px 10px;font:inherit;text-align:center;cursor:pointer}#gh .g-mode.g-on{background:#fff;color:#0b5a43;border-color:#f5a623;box-shadow:0 8px 20px rgba(0,0,0,.2)}#gh .g-mi{display:block;font-size:2rem}#gh .g-mode b{display:block;font-size:1.1rem;margin-top:4px}#gh .g-mode small{display:block;font-size:.8rem;opacity:.85;margin-top:2px;line-height:1.25}
@media(min-width:700px){#gh .g-acts button{font-size:1.35rem;padding:22px}}`;document.head.appendChild(s)}
function close(){stopT();const r=document.getElementById('gh');if(r)r.remove();if(location.hash==='#genie')history.replaceState(null,'',location.pathname);document.body.style.overflow=''}
function setup(){stopT();G=null;const r=root();const c=CFG;const nm=mine().length;
const best=ls('sj_gh_best_'+c.lv)||0;
r.innerHTML=`<div class="g-w"><div class="g-hero"><button class="g-ib g-x" onclick="SJGH.close()" aria-label="Fermer">✕</button><div class="g-cupb">🏆</div><h1>Génie en herbe</h1><p>Le jeu de culture générale de Sunu Jàng : ${QB.length} questions sur le Sénégal, l'Afrique, le monde, les sciences…</p>${best?`<span class="g-rec">⭐ Ton record (${LVN[c.lv]}) : ${best} bonnes réponses</span>`:''}</div>
<div class="g-modes"><button class="g-mode ${c.solo?'g-on':''}" onclick="SJGH.set('solo',true)"><span class="g-mi">🙋</span><b>Seul</b><small>Contre la montre, bats ton record</small></button><button class="g-mode ${!c.solo?'g-on':''}" onclick="SJGH.set('solo',false)"><span class="g-mi">👥</span><b>En équipes</b><small>En classe, avec un présentateur</small></button></div>
${c.solo?`<div class="g-how"><b>Comment ça marche ?</b> 1. Lis la question. 2. Trouve la réponse dans ta tête avant la fin du chrono. 3. Touche <b>Voir la réponse</b>, puis dis honnêtement si tu avais trouvé.</div>`:`<div class="g-how">Le présentateur lit la question à voix haute. L'équipe qui a la main répond : touchez <b>Juste</b> (+2 points) ou <b>Faux</b>. Si c'est faux, la question passe à l'autre équipe (rebond, +1 point). Les scores se calculent tout seuls.</div>
<div class="g-cd"><h3>Les équipes</h3>${c.teams.map((t,i)=>`<input value="${esc(t)}" maxlength="24" oninput="SJGH.tn(${i},this.value)" aria-label="Nom de l'équipe ${i+1}">`).join('')}
<div class="g-seg">${c.teams.length<4?`<button onclick="SJGH.addT()">+ Ajouter une équipe</button>`:''}${c.teams.length>2?`<button onclick="SJGH.delT()">− Retirer une équipe</button>`:''}</div></div>`}
<div class="g-cd"><h3>Niveau</h3><div class="g-seg">${Object.keys(LVN).map(k=>`<button class="${c.lv===k?'g-on':''}" onclick="SJGH.set('lv','${k}')">${LVN[k]}</button>`).join('')}</div></div>
<div class="g-cd"><h3>Thèmes</h3><div class="g-seg">${THEMES.map(t=>`<button class="${c.th.includes(t)?'g-on':''}" onclick="SJGH.th('${t}')">${t}</button>`).join('')}</div>
<div style="margin-top:10px">${nm?`<label style="display:flex;gap:8px;align-items:center;font-weight:600"><input type="checkbox" style="width:auto;margin:0" ${c.mine?'checked':''} onchange="SJGH.set('mine',this.checked)"> Ajouter mes ${nm} question${nm>1?'s':''}</label>`:''}<button class="g-lk" onclick="SJGH.mineEd()">✏️ Écrire mes propres questions</button></div></div>
<div class="g-cd"><h3>Nombre de questions</h3><div class="g-seg">${[10,20,30,40].map(n=>`<button class="${c.n===n?'g-on':''}" onclick="SJGH.set('n',${n})">${n}</button>`).join('')}</div>
<h3 style="margin-top:14px">Chrono par question</h3><div class="g-seg">${[[0,'Sans'],[15,'15 s'],[30,'30 s'],[60,'1 min']].map(([v,l])=>`<button class="${c.t===v?'g-on':''}" onclick="SJGH.set('t',${v})">${l}</button>`).join('')}</div></div>
<button class="g-go" onclick="SJGH.start()">▶ Commencer la partie</button>
${c.solo?'':`<p style="text-align:center;opacity:.8;font-size:.85rem;margin-top:14px">Astuce : utilisez une tablette ou un téléphone branché à un vidéoprojecteur. Le bouton ⛶ met le jeu en plein écran.</p>`}</div>`}
function pool(){const lv=LV[CFG.lv];let p=QB.filter(q=>CFG.th.includes(q[0])&&lv.includes(q[1]));if(CFG.mine)p=p.concat(mine());return p}
function start(){let p=pool();if(!p.length){alert('Choisissez au moins un thème.');return}
 const seen=ls('sj_gh_seen')||[];const key=q=>q[2];p=p.map(q=>[q,Math.random()+(seen.includes(key(q))?1:0)]).sort((a,b)=>a[1]-b[1]).map(x=>x[0]);
 const qs=p.slice(0,CFG.n);ls('sj_gh_seen',seen.concat(qs.map(key)).slice(-300));
 if(CFG.solo&&!CFG.t)CFG.t=20;G={qs,i:0,sc:CFG.solo?[0]:CFG.teams.map(()=>0),turn:0,phase:'main',show:false,hist:[],left:CFG.t};ls('sj_gh_cfg',CFG);if(CFG.solo)return play();try{document.documentElement.requestFullscreen&&!document.fullscreenElement&&document.documentElement.requestFullscreen().catch(()=>{})}catch(e){}play()}
function stopT(){if(timer){clearInterval(timer);timer=null}}
function startT(){stopT();if(!CFG.t)return;G.left=CFG.t;timer=setInterval(()=>{G.left--;const b=document.querySelector('#gh .g-bar');if(b){b.querySelector('i').style.width=(G.left/CFG.t*100)+'%';b.classList.toggle('g-lo',G.left<=5);const s=document.getElementById('ghs');if(s)s.textContent=G.left+' s'}
 if(G.left<=5&&G.left>0)beep(660,.08);if(G.left<=0){stopT();beep(220,.6);if(CFG.solo&&G&&!G.show){G.show=true;G.late=true;play()}}},1000)}
function playSolo(){const r=root();const q=G.qs[G.i];
 r.innerHTML=`<div class="g-w"><div class="g-hd"><h1>🙋 Génie en herbe · solo</h1><button class="g-ib" onclick="SJGH.quit()" aria-label="Quitter">✕</button></div>
 <div class="g-sc" style="grid-template-columns:1fr 1fr"><div class="g-tm g-on"><span>Ton score</span><b>${G.sc[0]}</b></div><div class="g-tm"><span>Question</span><b>${G.i+1}/${G.qs.length}</b></div></div>
 <div class="g-qc"><div class="g-qm"><span>${esc(q[0])}</span><span></span><span id="ghs">${G.show?'':G.left+' s'}</span></div>
 ${G.show?'':`<div class="g-bar"><i style="width:${G.left/CFG.t*100}%"></i></div>`}
 <div class="g-qt">${esc(q[2])}</div>
 ${G.show?`${G.late?'<div class="g-who g-rb">⏰ Temps écoulé !</div>':''}<div class="g-ans">✔ ${esc(q[3])}</div><div class="g-who">Avais-tu trouvé ?</div>
 <div class="g-acts"><button class="g-ok" onclick="SJGH.mark(1)">✅ Oui, j'avais trouvé (+1)</button><button class="g-ko" onclick="SJGH.mark(0)">❌ Non</button></div>`
 :`<div class="g-acts"><button class="g-sh" onclick="SJGH.reveal()">👁 Voir la réponse</button></div>`}</div></div>`;
 if(!G.show&&!G._tOn){G._tOn=1;startT()}}
function play(){if(CFG.solo)return playSolo();const r=root();const q=G.qs[G.i];const T=CFG.teams;const cur=G.phase==='main'?G.turn:(G.turn+1)%T.length;
 r.innerHTML=`<div class="g-w"><div class="g-hd"><h1>🏆 Génie en herbe</h1><button class="g-ib" onclick="SJGH.fs()" aria-label="Plein écran">⛶</button><button class="g-ib" onclick="SJGH.quit()" aria-label="Quitter">✕</button></div>
 <div class="g-sc" style="grid-template-columns:repeat(${T.length},1fr)">${T.map((t,i)=>`<div class="g-tm ${i===cur?'g-on':''}"><span>${esc(t)}</span><b>${G.sc[i]}</b></div>`).join('')}</div>
 <div class="g-qc"><div class="g-qm"><span>Question ${G.i+1} / ${G.qs.length}</span><span>${esc(q[0])}</span><span id="ghs">${CFG.t?G.left+' s':''}</span></div>
 ${CFG.t?`<div class="g-bar"><i style="width:${G.left/CFG.t*100}%"></i></div>`:''}
 <div class="g-who ${G.phase==='rebond'?'g-rb':''}">${G.phase==='rebond'?'Rebond → ':'À '}${esc(T[cur])}</div>
 <div class="g-qt">${esc(q[2])}</div>
 ${G.show?`<div class="g-ans">✔ ${esc(q[3])}</div>`:''}
 <div class="g-acts">${G.show?'':`<button class="g-sh" onclick="SJGH.reveal()">👁 Voir la réponse</button>`}
 <button class="g-ok" onclick="SJGH.mark(1)">✅ Juste (+${G.phase==='main'?2:1})</button>
 <button class="g-ko" onclick="SJGH.mark(0)">❌ ${G.phase==='main'?'Faux → rebond':'Faux'}</button></div></div>
 <div class="g-tools"><button class="g-ib" onclick="SJGH.undo()" ${G.hist.length?'':'disabled style="opacity:.4"'}>↩ Annuler</button><button class="g-ib" onclick="SJGH.skip()">⏭ Passer la question</button></div></div>`;
 if(G.phase==='main'||G.phase==='rebond'){if(!G._tOn){G._tOn=1;startT()}}}
function snapshot(){return JSON.stringify({i:G.i,sc:G.sc,turn:G.turn,phase:G.phase})}
function next(){G.i++;G.phase='main';G.show=false;G.late=false;G._tOn=0;G.turn=G.i%CFG.teams.length;if(G.i>=G.qs.length)return end();play()}
function mark(ok){if(CFG.solo){stopT();if(ok){G.sc[0]++;beep(880,.15)}else beep(180,.3);return next()}G.hist.push(snapshot());const T=CFG.teams.length;const cur=G.phase==='main'?G.turn:(G.turn+1)%T;stopT();
 if(ok){G.sc[cur]+=G.phase==='main'?2:1;beep(880,.15);setTimeout(()=>beep(1175,.2),130);next()}
 else{beep(180,.3);if(G.phase==='main'&&T>1){G.phase='rebond';G._tOn=0;play()}else next()}}
function undo(){const h=G.hist.pop();if(!h)return;stopT();Object.assign(G,JSON.parse(h));G.show=false;G._tOn=0;play()}
function endSolo(){const n=G.qs.length,sc=G.sc[0],k='sj_gh_best_'+CFG.lv,best=ls(k)||0,rec=sc>best;if(rec)ls(k,sc);
 beep(523,.15);setTimeout(()=>beep(659,.15),150);setTimeout(()=>beep(784,.3),300);
 root().innerHTML=`<div class="g-w"><div class="g-hd"><h1>🙋 Génie en herbe · solo</h1><button class="g-ib" onclick="SJGH.close()" aria-label="Fermer">✕</button></div>
 <div class="g-pod"><div class="g-cup">${sc/n>=.8?'🏆':sc/n>=.5?'👏':'💪'}</div><h2>${sc} / ${n}</h2><p style="opacity:.9">${rec?'🎉 Nouveau record !':'Ton record : '+best+' / '+n}</p><p style="opacity:.8">Niveau ${LVN[CFG.lv]}</p></div>
 <div style="display:grid;gap:10px;margin-top:16px"><button class="g-go" onclick="SJGH.start()">🔁 Rejouer avec d'autres questions</button><button class="g-ib" style="height:52px" onclick="SJGH.setup()">⚙️ Changer les réglages</button>
 <button class="g-ib" style="height:52px" onclick="SJGH.share()">📤 Défier un ami</button></div></div>`}
function end(){stopT();if(CFG.solo)return endSolo();const T=CFG.teams;const order=T.map((t,i)=>[t,G.sc[i]]).sort((a,b)=>b[1]-a[1]);const tie=order.length>1&&order[0][1]===order[1][1];
 beep(523,.15);setTimeout(()=>beep(659,.15),150);setTimeout(()=>beep(784,.3),300);
 root().innerHTML=`<div class="g-w"><div class="g-hd"><h1>🏆 Génie en herbe</h1><button class="g-ib" onclick="SJGH.close()" aria-label="Fermer">✕</button></div>
 <div class="g-pod"><div class="g-cup">${tie?'🤝':'🏆'}</div><h2>${tie?'Égalité !':esc(order[0][0])+' gagne !'}</h2><p style="opacity:.85">${G.qs.length} questions · niveau ${LVN[CFG.lv]}</p></div>
 ${order.map(([t,s],i)=>`<div class="g-rk"><span>${['🥇','🥈','🥉','4️⃣'][i]}</span>${esc(t)}<b>${s} pts</b></div>`).join('')}
 <div style="display:grid;gap:10px;margin-top:16px"><button class="g-go" onclick="SJGH.start()">🔁 Rejouer avec d'autres questions</button><button class="g-ib" style="height:52px" onclick="SJGH.setup()">⚙️ Changer les réglages</button>
 <button class="g-ib" style="height:52px" onclick="SJGH.share()">📤 Partager le résultat</button></div>
 <p style="text-align:center;opacity:.75;font-size:.85rem;margin-top:16px">Génie en herbe · Sunu Jàng · sunujang.org</p></div>`}
function share(){const T=CFG.teams;const txt=CFG.solo?`🙋 J'ai fait ${G.sc[0]}/${G.qs.length} au Génie en herbe de Sunu Jàng ! Tu fais mieux ? 👉 https://sunujang.org/#genie`:'🏆 Génie en herbe sur Sunu Jàng\n'+T.map((t,i)=>`${t} : ${G.sc[i]} pts`).join('\n')+'\n\nJouez gratuitement dans votre école : https://sunujang.org/#genie';
 if(navigator.share)navigator.share({text:txt}).catch(()=>{});else{try{navigator.clipboard.writeText(txt);alert('Résultat copié !')}catch(e){}}}
function mineEd(){const r=root();r.innerHTML=`<div class="g-w"><div class="g-hd"><h1>✏️ Mes questions</h1><button class="g-ib" onclick="SJGH.setup()" aria-label="Retour">‹</button></div>
 <div class="g-cd"><p class="g-muted" style="margin-top:0">Une question par ligne, avec la réponse après une barre verticale « | ».<br>Exemple : <b>Qui a fondé notre école ? | M. Diop</b></p>
 <textarea id="ghm" rows="12" placeholder="Quelle est la capitale du Sénégal ? | Dakar">${esc(ls('sj_gh_mine')||'')}</textarea>
 <button class="g-go" onclick="SJGH.mineSave()">Enregistrer</button></div>
 <p style="opacity:.8;font-size:.85rem">Vos questions restent sur cet appareil.</p></div>`}
window.SJGH={open(){css();document.body.style.overflow='hidden';setup()},close,setup,start,
 tn(i,v){CFG.teams[i]=v.trim()||('Équipe '+'ABCD'[i])},addT(){CFG.teams.push('Équipe '+'ABCD'[CFG.teams.length]);setup()},delT(){CFG.teams.pop();setup()},
 set(k,v){CFG[k]=v;ls('sj_gh_cfg',CFG);setup()},th(t){CFG.th=CFG.th.includes(t)?CFG.th.filter(x=>x!==t):CFG.th.concat(t);setup()},
 reveal(){if(CFG.solo)stopT();G.show=true;play()},mark,undo,skip(){G.hist.push(snapshot());stopT();next()},
 fs(){try{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()}catch(e){}},
 quit(){if(confirm('Arrêter la partie ? Les scores seront perdus.'))setup()},share,mineEd,
 mineSave(){ls('sj_gh_mine',document.getElementById('ghm').value);CFG.mine=true;ls('sj_gh_cfg',CFG);setup()},count:QB.length};
window.genieOpen=()=>window.SJGH.open();
function hashChk(){if(location.hash==='#genie'&&!document.getElementById('gh'))window.SJGH.open()}
addEventListener('hashchange',hashChk);if(document.readyState!=='loading')setTimeout(hashChk,300);else addEventListener('DOMContentLoaded',()=>setTimeout(hashChk,300));
})();
