/* Sunu Jàng — Arabe LV2 (écoles classiques), 4e et 3e, selon le programme officiel du Sénégal.
   Explications en français, mots et phrases en arabe vocalisé. Leçons et quiz rédigés pour Sunu Jàng. */
(function(){
const C=window.SJ_CONTENT=window.SJ_CONTENT||[];
const A=w=>`<bdi class="say arw" lang="ar" dir="rtl" data-l="ar-SA" role="button" tabindex="0">${w}</bdi>`;
const ess=a=>`<div class="ess"><b>L’essentiel en 30 secondes</b><ul>${a.map(x=>`<li>${x}</li>`).join('')}</ul></div>`;
const T=(h,rows)=>`<table class="table">${h?`<tr>${h.map(c=>`<th>${c}</th>`).join('')}</tr>`:''}${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const X=(q,a)=>`<div class="exo"><p><b>À toi :</b> ${q}</p><details><summary>Voir la correction</summary><p>${a}</p></details></div>`;
const H=t=>`<h4>${t}</h4>`,P=t=>`<p>${t}</p>`,UL=a=>`<ul>${a.map(x=>`<li>${x}</li>`).join('')}</ul>`,BOX=t=>`<div class="box">${t}</div>`,W=t=>`<div class="warn">${t}</div>`;
const say='<p class="muted" style="font-size:.85rem;margin-top:6px">🔊 Touche un mot en arabe pour l’entendre. L’arabe se lit de droite à gauche.</p>';
const LV={};
const L=(K,title,html,qs)=>{const e=LV[K]=LV[K]||{ch:[],ls:{},bk:[]};const i=e.ch.length;e.ch.push(title);e.ls[K+'|'+i]={dur:Math.max(6,Math.round(html.replace(/<[^>]+>/g,'').length/150)),html:html.replace('</ul></div>','</ul>'+say+'</div>')};e.bk.push(...qs.map(q=>[q[0].replace(/[\u0600-\u06FF]+(?:[\s\u060C]+[\u0600-\u06FF]+)*/g,m=>'\u2067'+m+'\u2069'),q[1],q[2],q[3]]))};

/* =============================== 4e =============================== */
const K4='4e|Arabe LV2';
const LET=[['ا','alif','a'],['ب','bâ’','b'],['ت','tâ’','t'],['ث','thâ’','th (anglais « think »)'],['ج','jîm','dj'],['ح','ḥâ’','h soufflé'],['خ','khâ’','kh (j espagnol)'],['د','dâl','d'],['ذ','dhâl','dh (anglais « this »)'],['ر','râ’','r roulé'],['ز','zây','z'],['س','sîn','s'],['ش','shîn','ch'],['ص','ṣâd','s emphatique'],['ض','ḍâd','d emphatique'],['ط','ṭâ’','t emphatique'],['ظ','ẓâ’','dh emphatique'],['ع','‘ayn','son de gorge'],['غ','ghayn','r grasseyé'],['ف','fâ’','f'],['ق','qâf','k du fond de la gorge'],['ك','kâf','k'],['ل','lâm','l'],['م','mîm','m'],['ن','nûn','n'],['ه','hâ’','h expiré'],['و','wâw','w / ou'],['ي','yâ’','y / i']];
L(K4,'L’alphabet arabe et ses formes',
ess(['L’alphabet arabe a <b>28 lettres</b>, toutes des consonnes (alif, wâw et yâ’ servent aussi de voyelles longues).','On écrit et on lit <b>de droite à gauche</b>.','Une lettre change de forme selon sa place : isolée, au début, au milieu, à la fin du mot.'])+
H('1. Les 28 lettres')+T(['Lettre','Nom','Son'],LET.map(([l,n,s])=>[A(l),n,s]))+
H('2. Les quatre formes d’une lettre')+T(['Isolée','Début','Milieu','Fin'],[[A('ب'),A('بـ'),A('ـبـ'),A('ـب')],[A('ع'),A('عـ'),A('ـعـ'),A('ـع')],[A('ه'),A('هـ'),A('ـهـ'),A('ـه')]])+
W('Six lettres ne s’attachent jamais à la lettre suivante : '+A('ا د ذ ر ز و')+'. Exemple : '+A('دَرَسَ')+' (il a étudié).')+
X('Écris les lettres du mot '+A('كِتَاب')+' (livre) une par une.',A('ك')+' + '+A('ت')+' + '+A('ا')+' + '+A('ب')+'.'),
[['Combien l’alphabet arabe a-t-il de lettres ?',['28','26','30','24'],0,'28 lettres.'],
['L’arabe s’écrit :',['de droite à gauche','de gauche à droite','de haut en bas','dans les deux sens'],0,'De droite à gauche.'],
['La lettre « ب » se nomme :',['bâ’','tâ’','nûn','yâ’'],0,'ب = bâ’ (son b).'],
['Laquelle de ces lettres ne s’attache pas à la suivante ?',['د','ب','م','س'],0,'ا د ذ ر ز و ne s’attachent pas à gauche.'],
['La lettre « ش » se prononce :',['ch','s','z','kh'],0,'shîn = ch.'],
['« م » est la lettre :',['mîm','nûn','lâm','fâ’'],0,'mîm = m.']]);

L(K4,'Les voyelles : fatḥa, ḍamma, kasra, sukûn, shadda, tanwîn',
ess(['Les voyelles brèves s’écrivent au-dessus ou au-dessous de la lettre : fatḥa '+A('بَ')+' (ba), ḍamma '+A('بُ')+' (bou), kasra '+A('بِ')+' (bi).','Le sukûn '+A('بْ')+' = pas de voyelle ; la shadda '+A('بّ')+' = lettre doublée.','Le tanwîn ajoute un « n » à la fin : '+A('كِتَابٌ')+' (kitâboun).'])+
T(['Signe','Nom','Son','Exemple'],[[A('ـَ'),'fatḥa','a',A('كَتَبَ')+' kataba (il a écrit)'],[A('ـُ'),'ḍamma','ou',A('كُتُب')+' koutoub (livres)'],[A('ـِ'),'kasra','i',A('بِنْت')+' bint (fille)'],[A('ـْ'),'sukûn','aucune voyelle',A('مَكْتَب')+' mak-tab (bureau) : le k n’a pas de voyelle'],[A('ـّ'),'shadda','consonne doublée',A('مُدَرِّس')+' moudarris (professeur)']])+
H('Les voyelles longues')+P(A('ا')+' allonge le a ('+A('بَاب')+' bâb, porte), '+A('و')+' allonge le ou ('+A('نُور')+' noûr, lumière), '+A('ي')+' allonge le i ('+A('كَبِير')+' kabîr, grand).')+
H('Le tanwîn')+T(['','Exemple','Lecture'],[['-oun',A('وَلَدٌ'),'waladoun'],['-an',A('وَلَدًا'),'waladan'],['-in',A('وَلَدٍ'),'waladin']])+
X('Lis : '+A('دَرَسَ')+' , '+A('مَدْرَسَةٌ'),'darasa (il a étudié), madrasatoun (une école).'),
[['La fatḥa donne le son :',['a','i','ou','aucun son'],0,'fatḥa = a.'],
['La kasra se place :',['sous la lettre','sur la lettre','après la lettre','dans la lettre'],0,'La kasra est sous la lettre.'],
['La shadda indique :',['une consonne doublée','une voyelle longue','l’absence de voyelle','la fin du mot'],0,'مُدَرِّس : le r est doublé.'],
['Le sukûn indique :',['l’absence de voyelle','un son « ou »','un « n » final','une lettre doublée'],0,'sukûn = pas de voyelle.'],
['« كِتَابٌ » se lit :',['kitâboun','kitâb','koutoub','kataba'],0,'Le tanwîn ajoute « oun ».'],
['Quelle lettre allonge le son « i » ?',['ي','و','ا','ب'],0,'yâ’ = i long.']]);

L(K4,'Les lettres solaires et lunaires',
ess(['L’article « le, la » se dit '+A('الـ')+' (al-).','Devant une <b>lettre lunaire</b>, le lâm se prononce : '+A('القَمَر')+' (al-qamar, la lune).','Devant une <b>lettre solaire</b>, le lâm ne se prononce pas et la lettre est doublée : '+A('الشَّمْس')+' (ach-chams, le soleil).'])+
H('1. Les 14 lettres solaires')+P(A('ت ث د ذ ر ز س ش ص ض ط ظ ل ن'))+
H('2. Les 14 lettres lunaires')+P(A('ا ب ج ح خ ع غ ف ق ك م ه و ي'))+
T(['Mot','Type','Lecture'],[[A('الكِتَاب'),'lunaire','al-kitâb (le livre)'],[A('البَيْت'),'lunaire','al-bayt (la maison)'],[A('الدَّرْس'),'solaire','ad-dars (la leçon)'],[A('النُّور'),'solaire','an-noûr (la lumière)'],[A('السَّيَّارَة'),'solaire','as-sayyâra (la voiture)']])+
BOX('Astuce : dans un mot avec une lettre solaire, on met une shadda sur la lettre après '+A('الـ')+' et pas de sukûn sur le lâm.')+
X('Lis et classe : '+A('الوَلَد')+' , '+A('التِّلْمِيذ'),'al-walad (lunaire, le garçon) ; at-tilmîdh (solaire, l’élève).'),
[['« الشَّمْس » se lit :',['ach-chams','al-chams','al-chamsou','chams'],0,'ش est solaire : le lâm ne se lit pas.'],
['« القَمَر » se lit :',['al-qamar','aq-qamar','qamar','al-qamarou'],0,'ق est lunaire : le lâm se lit.'],
['« ب » est une lettre :',['lunaire','solaire','muette','longue'],0,'ب est lunaire.'],
['« د » est une lettre :',['solaire','lunaire','longue','faible'],0,'د est solaire : ad-dars.'],
['Devant une lettre solaire, la lettre suivante porte :',['une shadda','un sukûn','un tanwîn','une kasra'],0,'Elle est doublée.'],
['« الـ » veut dire :',['le / la','un / une','et','dans'],0,'C’est l’article défini.']]);

L(K4,'Les pronoms isolés et affixes',
ess(['Pronoms isolés : '+A('أَنَا')+' (je), '+A('أَنْتَ')+' (tu, masc.), '+A('أَنْتِ')+' (tu, fém.), '+A('هُوَ')+' (il), '+A('هِيَ')+' (elle), '+A('نَحْنُ')+' (nous), '+A('أَنْتُمْ')+' (vous), '+A('هُمْ')+' (ils).','Pronoms affixes (attachés au nom) = possessifs : '+A('كِتَابِي')+' (mon livre), '+A('كِتَابُكَ')+' (ton livre).'])+
T(['Personne','Isolé','Affixe','Exemple'],[['je / mon',A('أَنَا'),A('ـِي'),A('قَلَمِي')+' mon stylo'],['tu (m.) / ton',A('أَنْتَ'),A('ـكَ'),A('قَلَمُكَ')],['tu (f.) / ton',A('أَنْتِ'),A('ـكِ'),A('قَلَمُكِ')],['il / son',A('هُوَ'),A('ـهُ'),A('قَلَمُهُ')],['elle / son',A('هِيَ'),A('ـهَا'),A('قَلَمُهَا')],['nous / notre',A('نَحْنُ'),A('ـنَا'),A('قَلَمُنَا')],['vous / votre',A('أَنْتُمْ'),A('ـكُمْ'),A('قَلَمُكُمْ')],['ils / leur',A('هُمْ'),A('ـهُمْ'),A('قَلَمُهُمْ')]])+
W('Avec un pronom affixe, on enlève '+A('الـ')+' : on dit '+A('بَيْتِي')+' (ma maison) et jamais « البيتي ».')+
X('Traduis : « sa maison (à elle) », « notre école ».',A('بَيْتُهَا')+' , '+A('مَدْرَسَتُنَا')+' (la tâ’ marbûṭa devient ت).'),
[['« أَنَا » veut dire :',['je','tu','il','nous'],0,'anâ = je.'],
['« هِيَ » veut dire :',['elle','il','tu','vous'],0,'hiya = elle.'],
['« mon livre » :',['كِتَابِي','كِتَابُكَ','كِتَابُهُ','الكِتَابِي'],0,'ـي = mon.'],
['« نَحْنُ » veut dire :',['nous','vous','ils','je'],0,'naḥnou = nous.'],
['L’affixe « ـهَا » signifie :',['son (à elle)','son (à lui)','ton','notre'],0,'ـهَا = à elle.'],
['On dit « ma maison » :',['بَيْتِي','البَيْتِي','بَيْتُ أَنَا','أَنَا بَيْت'],0,'Pas d’article avec l’affixe.']]);

L(K4,'La phrase nominale (sujet et attribut)',
ess(['La phrase nominale commence par un nom : le <b>sujet nominal</b> '+A('المُبْتَدَأ')+' et l’<b>attribut</b> '+A('الخَبَر')+'.','Il n’y a pas de verbe « être » au présent : '+A('البَيْتُ كَبِيرٌ')+' = La maison (est) grande.','Le sujet est défini (avec الـ), l’attribut est indéfini (avec tanwîn).'])+
T(['Phrase','Sujet (المبتدأ)','Attribut (الخبر)','Sens'],[[A('الوَلَدُ مُجْتَهِدٌ'),A('الوَلَدُ'),A('مُجْتَهِدٌ'),'Le garçon est travailleur.'],[A('البِنْتُ مُجْتَهِدَةٌ'),A('البِنْتُ'),A('مُجْتَهِدَةٌ'),'La fille est travailleuse.'],[A('المَدْرَسَةُ جَمِيلَةٌ'),A('المَدْرَسَةُ'),A('جَمِيلَةٌ'),'L’école est belle.'],[A('أَنَا تِلْمِيذٌ'),A('أَنَا'),A('تِلْمِيذٌ'),'Je suis élève.']])+
BOX('Le féminin : on ajoute la tâ’ marbûṭa '+A('ـة')+' : '+A('كَبِيرٌ')+' → '+A('كَبِيرَةٌ')+'. L’attribut s’accorde avec le sujet.')+
X('Forme une phrase nominale : « Le maître est gentil ».',A('المُعَلِّمُ لَطِيفٌ')),
[['« البَيْتُ كَبِيرٌ » veut dire :',['La maison est grande','La grande maison','Une maison','La maison était grande'],0,'Phrase nominale sans verbe être.'],
['Le sujet de la phrase nominale s’appelle :',['المُبْتَدَأ','الخَبَر','الفِعْل','الفَاعِل'],0,'al-moubtada’.'],
['L’attribut s’appelle :',['الخَبَر','المُبْتَدَأ','المَفْعُول','الحَرْف'],0,'al-khabar.'],
['Le féminin de « كَبِيرٌ » :',['كَبِيرَةٌ','كَبِيرُونَ','كُبْرَى','كَبِيرَانِ'],0,'On ajoute ـة.'],
['« Je suis élève » :',['أَنَا تِلْمِيذٌ','أَنَا التِّلْمِيذُ','هُوَ تِلْمِيذٌ','تِلْمِيذِي'],0,'Pronom + attribut indéfini.'],
['Dans la phrase nominale au présent, le verbe « être » :',['n’est pas exprimé','se met au début','se met à la fin','est obligatoire'],0,'Il est sous-entendu.']]);

L(K4,'La phrase verbale et l’accompli (passé)',
ess(['La phrase verbale commence par un <b>verbe</b> : '+A('كَتَبَ التِّلْمِيذُ الدَّرْسَ')+' (L’élève a écrit la leçon).','La plupart des verbes ont <b>3 lettres de racine</b> (trilitères) : '+A('كَتَبَ')+' (k-t-b).','L’accompli exprime une action terminée (passé).'])+
H('Conjugaison de كَتَبَ (écrire) à l’accompli')+T(['Pronom','Verbe','Sens'],[[A('أَنَا'),A('كَتَبْتُ'),'j’ai écrit'],[A('أَنْتَ'),A('كَتَبْتَ'),'tu as écrit (m.)'],[A('أَنْتِ'),A('كَتَبْتِ'),'tu as écrit (f.)'],[A('هُوَ'),A('كَتَبَ'),'il a écrit'],[A('هِيَ'),A('كَتَبَتْ'),'elle a écrit'],[A('نَحْنُ'),A('كَتَبْنَا'),'nous avons écrit'],[A('أَنْتُمْ'),A('كَتَبْتُمْ'),'vous avez écrit'],[A('هُمْ'),A('كَتَبُوا'),'ils ont écrit']])+
P('Autres verbes : '+A('دَرَسَ')+' (étudier), '+A('ذَهَبَ')+' (aller), '+A('جَلَسَ')+' (s’asseoir), '+A('فَتَحَ')+' (ouvrir), '+A('شَرِبَ')+' (boire).')+
X('Conjugue '+A('ذَهَبَ')+' avec أَنَا et هِيَ.',A('ذَهَبْتُ')+' (je suis allé), '+A('ذَهَبَتْ')+' (elle est allée).'),
[['« كَتَبْتُ » veut dire :',['j’ai écrit','il a écrit','tu as écrit','nous avons écrit'],0,'ـتُ = je.'],
['« هِيَ » + دَرَسَ :',['دَرَسَتْ','دَرَسْتُ','دَرَسَ','دَرَسُوا'],0,'ـَتْ = elle.'],
['« نَحْنُ » + فَتَحَ :',['فَتَحْنَا','فَتَحُوا','فَتَحْتُ','فَتَحَتْ'],0,'ـنَا = nous.'],
['La phrase verbale commence par :',['un verbe','un nom','une préposition','un pronom'],0,'C’est sa définition.'],
['La racine de « كَتَبَ » a :',['3 lettres','2 lettres','4 lettres','5 lettres'],0,'Verbe trilitère : k-t-b.'],
['« ils sont allés » :',['ذَهَبُوا','ذَهَبْنَا','ذَهَبَتْ','ذَهَبْتُمْ'],0,'ـُوا = ils.']]);

L(K4,'L’inaccompli (présent)',
ess(['L’inaccompli exprime le présent ou le futur.','Il se forme avec un préfixe : '+A('أَ')+' (je), '+A('تَ')+' (tu, elle), '+A('يَ')+' (il, ils), '+A('نَ')+' (nous).','Exemple : '+A('يَكْتُبُ')+' (il écrit).'])+
T(['Pronom','Verbe','Sens'],[[A('أَنَا'),A('أَكْتُبُ'),'j’écris'],[A('أَنْتَ'),A('تَكْتُبُ'),'tu écris (m.)'],[A('أَنْتِ'),A('تَكْتُبِينَ'),'tu écris (f.)'],[A('هُوَ'),A('يَكْتُبُ'),'il écrit'],[A('هِيَ'),A('تَكْتُبُ'),'elle écrit'],[A('نَحْنُ'),A('نَكْتُبُ'),'nous écrivons'],[A('أَنْتُمْ'),A('تَكْتُبُونَ'),'vous écrivez'],[A('هُمْ'),A('يَكْتُبُونَ'),'ils écrivent']])+
BOX(A('أَذْهَبُ إِلَى المَدْرَسَةِ كُلَّ يَوْمٍ')+' : Je vais à l’école chaque jour. '+A('تَشْرَبُ البِنْتُ المَاءَ')+' : La fille boit de l’eau.')+
X('Conjugue '+A('دَرَسَ')+' à l’inaccompli avec نَحْنُ et هُمْ.',A('نَدْرُسُ')+' , '+A('يَدْرُسُونَ')),
[['« أَكْتُبُ » veut dire :',['j’écris','il écrit','nous écrivons','tu écris'],0,'Préfixe أَ = je.'],
['« نَحْنُ » + يَذْهَبُ :',['نَذْهَبُ','يَذْهَبُونَ','أَذْهَبُ','تَذْهَبُ'],0,'Préfixe نَ = nous.'],
['« elle écrit » :',['تَكْتُبُ','يَكْتُبُ','أَكْتُبُ','كَتَبَتْ'],0,'Préfixe تَ pour elle.'],
['L’inaccompli exprime :',['le présent ou le futur','le passé','l’ordre seulement','la négation'],0,'Action non terminée.'],
['« يَكْتُبُونَ » veut dire :',['ils écrivent','il écrit','vous écrivez','nous écrivons'],0,'يَـ… ـُونَ = ils.'],
['Quel est le préfixe de « je » ?',['أَ','يَ','نَ','تَ'],0,'أَكْتُبُ.']]);

L(K4,'Les démonstratifs et les mots interrogatifs',
ess(['Démonstratifs : '+A('هَذَا')+' (ceci, masc.), '+A('هَذِهِ')+' (ceci, fém.), '+A('ذَلِكَ')+' (cela, masc.), '+A('تِلْكَ')+' (cela, fém.).','Interrogatifs : '+A('مَا')+' (quoi), '+A('مَنْ')+' (qui), '+A('أَيْنَ')+' (où), '+A('كَيْفَ')+' (comment), '+A('مَتَى')+' (quand), '+A('كَمْ')+' (combien), '+A('هَلْ')+' (est-ce que).'])+
T(['Mot','Sens','Exemple'],[[A('هَذَا'),'ceci (m.)',A('هَذَا قَلَمٌ')+' Ceci est un stylo.'],[A('هَذِهِ'),'ceci (f.)',A('هَذِهِ سَبُّورَةٌ')+' Ceci est un tableau.'],[A('ذَلِكَ'),'cela (m.)',A('ذَلِكَ بَابٌ')],[A('تِلْكَ'),'cela (f.)',A('تِلْكَ نَافِذَةٌ')+' Cela est une fenêtre.']])+
T(['Question','Réponse'],[[A('مَا هَذَا؟'),A('هَذَا كِتَابٌ')],[A('مَنْ هَذَا؟'),A('هَذَا أَخِي')],[A('أَيْنَ المُعَلِّمُ؟'),A('المُعَلِّمُ فِي الفَصْلِ')],[A('كَيْفَ حَالُكَ؟'),A('بِخَيْرٍ، الحَمْدُ لِلَّهِ')],[A('هَلْ أَنْتَ تِلْمِيذٌ؟'),A('نَعَمْ، أَنَا تِلْمِيذٌ')]])+
X('Pose la question pour savoir où est l’école.',A('أَيْنَ المَدْرَسَةُ؟')),
[['« هَذِهِ » s’utilise pour :',['un nom féminin proche','un nom masculin proche','un nom lointain masculin','le pluriel'],0,'هَذِهِ = ceci (f.).'],
['« مَنْ » veut dire :',['qui','quoi','où','quand'],0,'man = qui.'],
['« أَيْنَ » veut dire :',['où','comment','combien','quand'],0,'ayna = où.'],
['« كَيْفَ حَالُكَ؟ » veut dire :',['Comment vas-tu ?','Qui es-tu ?','Où vas-tu ?','Quel âge as-tu ?'],0,'kayfa = comment.'],
['« هَلْ » sert à :',['poser une question oui/non','dire non','montrer un objet','compter'],0,'hal = est-ce que.'],
['« Ceci est un stylo » :',['هَذَا قَلَمٌ','هَذِهِ قَلَمٌ','تِلْكَ قَلَمٌ','مَا قَلَمٌ'],0,'قَلَمٌ est masculin → هَذَا.']]);

L(K4,'Prépositions, conjonctions et annexion',
ess(['Prépositions : '+A('فِي')+' (dans), '+A('عَلَى')+' (sur), '+A('مِنْ')+' (de), '+A('إِلَى')+' (vers, à), '+A('مَعَ')+' (avec). Le nom qui suit prend la kasra.','Conjonctions : '+A('وَ')+' (et), '+A('ثُمَّ')+' (puis), '+A('أَوْ')+' (ou).','Annexion (الإِضَافَة) : deux noms collés = « le … de … » : '+A('بَابُ البَيْتِ')+' (la porte de la maison).'])+
H('1. Les prépositions')+T(['Phrase','Sens'],[[A('الكِتَابُ عَلَى المَكْتَبِ'),'Le livre est sur le bureau.'],[A('التِّلْمِيذُ فِي الفَصْلِ'),'L’élève est dans la classe.'],[A('ذَهَبْتُ إِلَى السُّوقِ'),'Je suis allé au marché.'],[A('جِئْتُ مِنَ المَدْرَسَةِ'),'Je viens de l’école.']])+
H('2. L’annexion')+UL(['Le 1er nom n’a <b>ni الـ ni tanwîn</b> : '+A('كِتَابُ')+'.','Le 2e nom est au cas indirect (kasra) : '+A('التِّلْمِيذِ')+'.',''+A('كِتَابُ التِّلْمِيذِ')+' = le livre de l’élève. '+A('مُدِيرُ المَدْرَسَةِ')+' = le directeur de l’école.'])+
H('3. Quelques adverbes')+P(A('هُنَا')+' (ici), '+A('هُنَاكَ')+' (là-bas), '+A('الآنَ')+' (maintenant), '+A('أَمَامَ')+' (devant), '+A('خَلْفَ')+' (derrière).')+
X('Traduis : « la porte de la classe ».',A('بَابُ الفَصْلِ')),
[['« فِي » veut dire :',['dans','sur','avec','vers'],0,'fî = dans.'],
['« عَلَى » veut dire :',['sur','sous','dans','de'],0,'‘alâ = sur.'],
['Après une préposition, le nom prend :',['la kasra','la fatḥa','la ḍamma','le sukûn'],0,'فِي البَيْتِ.'],
['« le livre de l’élève » :',['كِتَابُ التِّلْمِيذِ','الكِتَابُ التِّلْمِيذُ','كِتَابٌ التِّلْمِيذِ','الكِتَابُ لِلتِّلْمِيذُ'],0,'1er nom sans الـ ni tanwîn.'],
['« ثُمَّ » veut dire :',['puis','et','ou','mais'],0,'thoumma = puis.'],
['« هُنَا » veut dire :',['ici','là-bas','maintenant','devant'],0,'hounâ = ici.']]);

L(K4,'Les nombres de 0 à 10 et les jours de la semaine',
ess(['Les chiffres utilisés en Orient : ٠ ١ ٢ ٣ ٤ ٥ ٦ ٧ ٨ ٩ (0 à 9).','Les nombres : '+A('صِفْر، وَاحِد، اثْنَان، ثَلَاثَة، أَرْبَعَة، خَمْسَة، سِتَّة، سَبْعَة، ثَمَانِيَة، تِسْعَة، عَشَرَة')+'.','Les jours commencent par '+A('يَوْمُ')+' : '+A('يَوْمُ الجُمُعَةِ')+' (vendredi).'])+
T(['Chiffre','Nombre','Lecture'],[['٠ (0)',A('صِفْر'),'ṣifr'],['١ (1)',A('وَاحِد'),'wâḥid'],['٢ (2)',A('اثْنَان'),'ithnân'],['٣ (3)',A('ثَلَاثَة'),'thalâtha'],['٤ (4)',A('أَرْبَعَة'),'arba‘a'],['٥ (5)',A('خَمْسَة'),'khamsa'],['٦ (6)',A('سِتَّة'),'sitta'],['٧ (7)',A('سَبْعَة'),'sab‘a'],['٨ (8)',A('ثَمَانِيَة'),'thamâniya'],['٩ (9)',A('تِسْعَة'),'tis‘a'],['١٠ (10)',A('عَشَرَة'),'‘ashara']])+
H('Les jours de la semaine')+T(['Arabe','Français'],[[A('الأَحَد'),'dimanche'],[A('الإِثْنَيْن'),'lundi'],[A('الثُّلَاثَاء'),'mardi'],[A('الأَرْبِعَاء'),'mercredi'],[A('الخَمِيس'),'jeudi'],[A('الجُمُعَة'),'vendredi'],[A('السَّبْت'),'samedi']])+
X('Comment dit-on « jeudi » et « 7 » ?',A('الخَمِيس')+' et '+A('سَبْعَة')+' (٧).'),
[['« خَمْسَة » =',['5','4','6','15'],0,'khamsa = 5.'],
['Le chiffre « ٣ » vaut :',['3','2','7','4'],0,'٣ = 3.'],
['« الجُمُعَة » est :',['vendredi','samedi','jeudi','dimanche'],0,'al-jumu‘a = vendredi.'],
['« 10 » se dit :',['عَشَرَة','تِسْعَة','ثَمَانِيَة','وَاحِد'],0,'‘ashara = 10.'],
['« الأَحَد » est :',['dimanche','lundi','mardi','mercredi'],0,'al-aḥad = dimanche (premier jour).'],
['« اثْنَان » =',['2','1','3','12'],0,'ithnân = 2.']]);

L(K4,'Vocabulaire : l’école, la maison, le village et la ville',
ess(['L’école : '+A('المَدْرَسَة')+', '+A('الفَصْل')+' (classe), '+A('المُعَلِّم')+' (maître), '+A('التِّلْمِيذ')+' (élève), '+A('الكِتَاب')+', '+A('القَلَم')+', '+A('الكُرَّاسَة')+' (cahier).','La maison : '+A('البَيْت')+', '+A('الغُرْفَة')+' (chambre), '+A('المَطْبَخ')+' (cuisine), '+A('البَاب')+', '+A('النَّافِذَة')+'.','Le village et la ville : '+A('القَرْيَة')+', '+A('المَدِينَة')+', '+A('السُّوق')+' (marché), '+A('المَسْجِد')+' (mosquée), '+A('الشَّارِع')+' (rue).'])+
T(['Arabe','Français'],[[A('السَّبُّورَة'),'le tableau'],[A('المَكْتَب'),'le bureau'],[A('الحَقِيبَة'),'le cartable'],[A('الأُسْرَة'),'la famille'],[A('الأَب / الأُمّ'),'le père / la mère'],[A('الأَخ / الأُخْت'),'le frère / la sœur'],[A('المُسْتَشْفَى'),'l’hôpital'],[A('الحَقْل'),'le champ']])+
BOX(A('أَسْكُنُ فِي قَرْيَةٍ صَغِيرَةٍ. فِي قَرْيَتِنَا مَسْجِدٌ وَسُوقٌ وَمَدْرَسَةٌ.')+' : J’habite dans un petit village. Dans notre village il y a une mosquée, un marché et une école.')+
X('Traduis : « la chambre de mon frère ».',A('غُرْفَةُ أَخِي')),
[['« المُعَلِّم » =',['le maître','l’élève','le directeur','le livre'],0,'al-mou‘allim = le maître.'],
['« le marché » :',['السُّوق','المَسْجِد','الشَّارِع','الحَقْل'],0,'as-soûq = le marché.'],
['« المَطْبَخ » =',['la cuisine','la chambre','la porte','la fenêtre'],0,'al-maṭbakh = la cuisine.'],
['« القَرْيَة » =',['le village','la ville','la rue','la maison'],0,'al-qarya = le village.'],
['« le cahier » :',['الكُرَّاسَة','الكِتَاب','القَلَم','السَّبُّورَة'],0,'al-kourrâsa.'],
['« الأُخْت » =',['la sœur','le frère','la mère','la tante'],0,'al-oukht = la sœur.']]);

L(K4,'Vocabulaire : transports, sports, corps, animaux, couleurs',
ess(['Transports : '+A('السَّيَّارَة')+' (voiture), '+A('الحَافِلَة')+' (bus), '+A('القِطَار')+' (train), '+A('الطَّائِرَة')+' (avion), '+A('الدَّرَّاجَة')+' (vélo).','Le corps : '+A('الرَّأْس')+' (tête), '+A('العَيْن')+' (œil), '+A('اليَد')+' (main), '+A('الرِّجْل')+' (jambe/pied).','Couleurs : '+A('أَحْمَر')+' (rouge), '+A('أَخْضَر')+' (vert), '+A('أَصْفَر')+' (jaune), '+A('أَزْرَق')+' (bleu), '+A('أَبْيَض')+' (blanc), '+A('أَسْوَد')+' (noir).'])+
T(['Arabe','Français'],[[A('كُرَةُ القَدَمِ'),'le football'],[A('السِّبَاحَة'),'la natation'],[A('الجَرْي'),'la course'],[A('الحِصَان'),'le cheval'],[A('الجَمَل'),'le chameau'],[A('البَقَرَة'),'la vache'],[A('الأَسَد'),'le lion'],[A('القِطّ'),'le chat']])+
BOX('Le drapeau du Sénégal est '+A('أَخْضَرُ وَأَصْفَرُ وَأَحْمَرُ')+' (vert, jaune et rouge), avec une étoile '+A('خَضْرَاءُ')+' (verte).')+
W('Les couleurs ont un féminin spécial : '+A('أَحْمَر')+' → '+A('حَمْرَاء')+', '+A('أَخْضَر')+' → '+A('خَضْرَاء')+'. Exemple : '+A('سَيَّارَةٌ حَمْرَاءُ')+' (une voiture rouge).')+
X('Dis : « Je vais à l’école à vélo ».',A('أَذْهَبُ إِلَى المَدْرَسَةِ بِالدَّرَّاجَةِ')),
[['« الطَّائِرَة » =',['l’avion','le train','le bus','la voiture'],0,'aṭ-ṭâ’ira = l’avion.'],
['« أَخْضَر » =',['vert','rouge','jaune','bleu'],0,'akhḍar = vert.'],
['« اليَد » =',['la main','la tête','l’œil','le pied'],0,'al-yad = la main.'],
['Le féminin de « أَحْمَر » :',['حَمْرَاء','أَحْمَرَة','حُمْر','أَحْمَرِيّ'],0,'Féminin spécial des couleurs.'],
['« كُرَةُ القَدَمِ » =',['le football','la natation','la course','le basket'],0,'Le football.'],
['« الجَمَل » =',['le chameau','le cheval','la vache','le lion'],0,'al-jamal = le chameau.']]);

/* =============================== 3e =============================== */
const K3='3e|Arabe LV2';
L(K3,'Rappel : accompli et inaccompli des verbes trilitères',
ess(['Accompli (passé) : suffixes '+A('ـتُ ـتَ ـتِ ـَ ـَتْ ـنَا ـتُمْ ـُوا')+'.','Inaccompli (présent) : préfixes '+A('أَ تَ يَ نَ')+' et suffixes '+A('ـِينَ ـُونَ')+'.','L’impératif se forme à partir de l’inaccompli : '+A('تَكْتُبُ')+' → '+A('اُكْتُبْ')+' (écris !).'])+
T(['Pronom','Accompli','Inaccompli'],[[A('أَنَا'),A('دَرَسْتُ'),A('أَدْرُسُ')],[A('أَنْتَ'),A('دَرَسْتَ'),A('تَدْرُسُ')],[A('هُوَ'),A('دَرَسَ'),A('يَدْرُسُ')],[A('هِيَ'),A('دَرَسَتْ'),A('تَدْرُسُ')],[A('نَحْنُ'),A('دَرَسْنَا'),A('نَدْرُسُ')],[A('هُمْ'),A('دَرَسُوا'),A('يَدْرُسُونَ')]])+
H('L’impératif')+T(['Verbe','Impératif (tu, m.)','Sens'],[[A('كَتَبَ'),A('اُكْتُبْ'),'écris !'],[A('جَلَسَ'),A('اِجْلِسْ'),'assieds-toi !'],[A('فَتَحَ'),A('اِفْتَحْ'),'ouvre !']])+
X('Donne l’accompli et l’inaccompli de '+A('ذَهَبَ')+' avec نَحْنُ.',A('ذَهَبْنَا')+' / '+A('نَذْهَبُ')),
[['« دَرَسْنَا » veut dire :',['nous avons étudié','nous étudions','ils ont étudié','vous avez étudié'],0,'Accompli, ـنَا = nous.'],
['« يَدْرُسُونَ » veut dire :',['ils étudient','il étudie','nous étudions','ils ont étudié'],0,'Inaccompli pluriel.'],
['L’impératif de « فَتَحَ » :',['اِفْتَحْ','يَفْتَحُ','فَتَحْتَ','تَفْتَحُ'],0,'ifta‘ = ouvre !'],
['« هِيَ » à l’accompli de « كَتَبَ » :',['كَتَبَتْ','كَتَبْتُ','تَكْتُبُ','كَتَبُوا'],0,'ـَتْ = elle.'],
['L’inaccompli exprime :',['le présent','le passé','l’ordre','la négation'],0,'Action en cours.'],
['« اِجْلِسْ » veut dire :',['assieds-toi !','il s’assoit','je m’assois','ils se sont assis'],0,'Impératif de جَلَسَ.']]);

L(K3,'Le sujet du verbe (الفَاعِل)',
ess(['Dans la phrase verbale, le sujet '+A('الفَاعِل')+' vient <b>après</b> le verbe et prend la ḍamma : '+A('جَاءَ المُعَلِّمُ')+'.','Le verbe placé avant reste au <b>singulier</b>, même si le sujet est au pluriel : '+A('حَضَرَ التَّلَامِيذُ')+'.','Le verbe s’accorde en genre : '+A('جَاءَتِ البِنْتُ')+' (la fille est venue).'])+
T(['Phrase','Verbe','Sujet (الفاعل)'],[[A('ذَهَبَ الوَلَدُ'),A('ذَهَبَ'),A('الوَلَدُ')],[A('ذَهَبَتِ البِنْتُ'),A('ذَهَبَتِ'),A('البِنْتُ')],[A('نَجَحَ التَّلَامِيذُ'),A('نَجَحَ'),A('التَّلَامِيذُ')+' (pluriel, verbe au singulier)']])+
W('Si le sujet est placé avant le verbe, la phrase devient nominale : '+A('التَّلَامِيذُ نَجَحُوا')+' (le verbe s’accorde alors au pluriel).')+
X('Trouve le sujet : '+A('قَرَأَ الطَّالِبُ القِصَّةَ'),'Le sujet est '+A('الطَّالِبُ')+' (avec ḍamma).'),
[['Le sujet du verbe s’appelle :',['الفَاعِل','المَفْعُول بِهِ','المُبْتَدَأ','الخَبَر'],0,'al-fâ‘il.'],
['Le sujet du verbe porte :',['la ḍamma','la fatḥa','la kasra','le sukûn'],0,'Cas nominatif.'],
['« Les élèves ont réussi » (phrase verbale) :',['نَجَحَ التَّلَامِيذُ','نَجَحُوا التَّلَامِيذُ','نَجَحَتِ التَّلَامِيذُ','التَّلَامِيذَ نَجَحَ'],0,'Verbe au singulier en tête de phrase.'],
['« La fille est venue » :',['جَاءَتِ البِنْتُ','جَاءَ البِنْتُ','جَاءُوا البِنْتُ','البِنْتَ جَاءَ'],0,'Accord au féminin.'],
['Dans « قَرَأَ الطَّالِبُ القِصَّةَ », le sujet est :',['الطَّالِبُ','القِصَّةَ','قَرَأَ','aucun'],0,'Celui qui fait l’action.'],
['Dans la phrase verbale, le sujet se place :',['après le verbe','avant le verbe','à la fin seulement','il n’y en a pas'],0,'Verbe + sujet.']]);

L(K3,'Le complément d’objet (المَفْعُول بِهِ)',
ess(['Le complément d’objet '+A('المَفْعُول بِهِ')+' reçoit l’action. Il porte la <b>fatḥa</b> : '+A('كَتَبَ التِّلْمِيذُ الدَّرْسَ')+'.','Ordre habituel : verbe + sujet + complément.','Le complément peut être un pronom affixe : '+A('رَأَيْتُهُ')+' (je l’ai vu).'])+
T(['Phrase','Sujet','Complément'],[[A('شَرِبَ الوَلَدُ الحَلِيبَ'),A('الوَلَدُ'),A('الحَلِيبَ')+' (le lait)'],[A('قَرَأَتِ البِنْتُ الكِتَابَ'),A('البِنْتُ'),A('الكِتَابَ')],[A('أَكَلْنَا الأَرُزَّ'),'(nous, dans le verbe)',A('الأَرُزَّ')+' (le riz)']])+
BOX('Avec tanwîn : '+A('اشْتَرَيْتُ كِتَابًا')+' (j’ai acheté un livre) : la fatḥa devient tanwîn « -an ».')+
X('Souligne le complément : '+A('فَتَحَ المُدِيرُ البَابَ'),A('البَابَ')+' (la porte), avec fatḥa.'),
[['Le complément d’objet porte :',['la fatḥa','la ḍamma','la kasra','le sukûn'],0,'Cas direct (accusatif).'],
['« J’ai acheté un livre » :',['اشْتَرَيْتُ كِتَابًا','اشْتَرَيْتُ كِتَابٌ','اشْتَرَيْتُ كِتَابٍ','كِتَابٌ اشْتَرَيْتُ'],0,'Complément indéfini → -an.'],
['Dans « شَرِبَ الوَلَدُ الحَلِيبَ », le complément est :',['الحَلِيبَ','الوَلَدُ','شَرِبَ','il n’y en a pas'],0,'Ce que l’on boit.'],
['« رَأَيْتُهُ » veut dire :',['je l’ai vu','il m’a vu','je t’ai vu','nous l’avons vu'],0,'ـهُ = le (lui).'],
['L’ordre habituel est :',['verbe + sujet + complément','sujet + complément + verbe','complément + verbe + sujet','verbe + complément seulement'],0,'Ordre de base de la phrase verbale.'],
['Le complément d’objet s’appelle :',['المَفْعُول بِهِ','الفَاعِل','الخَبَر','الحَال'],0,'al-maf‘oûl bihi.']]);

L(K3,'Le participe actif et le participe passé',
ess(['Participe actif '+A('اسْمُ الفَاعِل')+' (celui qui fait) : schème '+A('فَاعِل')+' → '+A('كَاتِب')+' (écrivain), '+A('لَاعِب')+' (joueur).','Participe passé '+A('اسْمُ المَفْعُول')+' (ce qui subit) : schème '+A('مَفْعُول')+' → '+A('مَكْتُوب')+' (écrit), '+A('مَفْتُوح')+' (ouvert).','On les forme à partir des verbes trilitères.'])+
T(['Verbe','Participe actif','Participe passé'],[[A('كَتَبَ')+' écrire',A('كَاتِب')+' qui écrit',A('مَكْتُوب')+' écrit'],[A('فَتَحَ')+' ouvrir',A('فَاتِح'),A('مَفْتُوح')+' ouvert'],[A('شَرِبَ')+' boire',A('شَارِب'),A('مَشْرُوب')+' boisson'],[A('عَرَفَ')+' connaître',A('عَارِف'),A('مَعْرُوف')+' connu'],[A('دَرَسَ')+' étudier',A('دَارِس'),A('مَدْرُوس')+' étudié']])+
BOX(A('البَابُ مَفْتُوحٌ')+' : La porte est ouverte. '+A('هَذَا الشَّاعِرُ مَعْرُوفٌ')+' : Ce poète est connu.')+
X('Donne le participe passé de '+A('سَمِعَ')+' (entendre).',A('مَسْمُوع')+' (entendu).'),
[['Le schème du participe actif est :',['فَاعِل','مَفْعُول','مِفْعَال','فَعِيل'],0,'fâ‘il.'],
['Le participe passé de « كَتَبَ » :',['مَكْتُوب','كَاتِب','كِتَاب','مَكْتَب'],0,'Schème maf‘oûl.'],
['« لَاعِب » veut dire :',['joueur','joué','jeu','il a joué'],0,'Participe actif de لَعِبَ.'],
['« البَابُ مَفْتُوحٌ » :',['La porte est ouverte','La porte a ouvert','Ouvre la porte','La porte est fermée'],0,'مَفْتُوح = ouvert.'],
['« مَعْرُوف » veut dire :',['connu','connaisseur','connaissance','il a connu'],0,'Participe passé de عَرَفَ.'],
['Le participe actif de « دَرَسَ » :',['دَارِس','مَدْرُوس','دَرْس','مَدْرَسَة'],0,'Schème fâ‘il.']]);

L(K3,'La règle de la hamza (ء)',
ess(['La hamza ('+A('ء')+') est un arrêt de la voix. Elle s’écrit sur un « support » selon la voyelle la plus forte.','Force des voyelles : <b>kasra</b> (support '+A('ئ')+') &gt; <b>ḍamma</b> (support '+A('ؤ')+') &gt; <b>fatḥa</b> (support '+A('أ')+').','Au début du mot, la hamza s’écrit toujours sur alif : '+A('أَخ')+', '+A('إِسْلَام')+', '+A('أُمّ')+'.'])+
T(['Support','Quand','Exemple'],[[A('أ / إ'),'début de mot, ou fatḥa la plus forte',A('سَأَلَ')+' (il a demandé)'],[A('ؤ'),'ḍamma la plus forte',A('سُؤَال')+' (question)'],[A('ئ'),'kasra la plus forte',A('سُئِلَ')+' (il a été interrogé)'],[A('ء'),'seule, après une voyelle longue en fin de mot',A('سَمَاء')+' (ciel)']])+
W('Au début du mot : '+A('أ')+' avec fatḥa ou ḍamma ('+A('أَكَلَ')+', '+A('أُمّ')+'), '+A('إ')+' avec kasra ('+A('إِلَى')+').')+
X('Sur quel support écrit-on la hamza de « question » (sou’âl) ?','Sur wâw : '+A('سُؤَال')+' (la ḍamma est plus forte que la fatḥa).'),
[['Au début d’un mot, la hamza s’écrit sur :',['alif','wâw','yâ’','rien'],0,'أَخ، إِلَى، أُمّ.'],
['La voyelle la plus forte est :',['la kasra','la ḍamma','la fatḥa','le sukûn'],0,'kasra > ḍamma > fatḥa.'],
['« سُؤَال » : la hamza est sur :',['wâw','alif','yâ’','rien'],0,'La ḍamma domine.'],
['« سُئِلَ » : la hamza est sur :',['yâ’ (ئ)','wâw','alif','rien'],0,'La kasra domine.'],
['« سَمَاء » : la hamza est :',['seule','sur alif','sur wâw','sur yâ’'],0,'Après un â long en fin de mot.'],
['« إِلَى » commence par une hamza :',['sous l’alif (kasra)','sur l’alif (fatḥa)','sur wâw','sur yâ’'],0,'Kasra → إ.']]);

L(K3,'Le diptote (المَمْنُوع مِنَ الصَّرْف) : couleurs et noms',
ess(['Un diptote ne prend <b>jamais de tanwîn</b> et prend la fatḥa à la place de la kasra.','Les adjectifs de couleur au masculin ('+A('أَفْعَل')+') : '+A('أَحْمَرُ، أَخْضَرُ')+', et au féminin ('+A('فَعْلَاء')+') : '+A('حَمْرَاءُ، خَضْرَاءُ')+'.','Certains noms propres : '+A('أَحْمَدُ، فَاطِمَةُ، مَكَّةُ')+'.'])+
T(['Mot','Avec un nom normal','Avec un diptote'],[['nominatif',A('قَلَمٌ'),A('أَحْمَرُ')+' (sans tanwîn)'],['accusatif',A('قَلَمًا'),A('أَحْمَرَ')],['génitif',A('قَلَمٍ'),A('أَحْمَرَ')+' (fatḥa au lieu de kasra)']])+
BOX(A('مَرَرْتُ بِأَحْمَدَ')+' : Je suis passé près d’Ahmad (fatḥa, pas de kasra). '+A('لَبِسْتُ ثَوْبًا أَبْيَضَ')+' : J’ai mis un boubou blanc.')+
W('Si le diptote a l’article '+A('الـ')+' ou est annexé, il reprend la kasra : '+A('فِي الثَّوْبِ الأَبْيَضِ')+'.')+
X('Le mot '+A('فَاطِمَةُ')+' peut-il avoir le tanwîn ?','Non, c’est un nom propre féminin diptote : jamais de tanwîn.'),
[['Un diptote ne prend jamais :',['le tanwîn','la ḍamma','la fatḥa','l’article'],0,'C’est sa caractéristique.'],
['Au génitif, le diptote prend :',['la fatḥa','la kasra','le tanwîn kasra','le sukûn'],0,'fatḥa à la place de la kasra.'],
['Lequel est un diptote ?',['أَحْمَرُ','قَلَمٌ','بَيْتٌ','كِتَابٌ'],0,'Couleur au schème af‘al.'],
['« مَرَرْتُ بِأَحْمَدَ » : Ahmad porte :',['la fatḥa','la kasra','le tanwîn','la ḍamma'],0,'Diptote au génitif.'],
['Le féminin diptote de « أَبْيَض » :',['بَيْضَاء','أَبْيَضَة','بِيض','بَيْضَاتٌ'],0,'Schème fa‘lâ’.'],
['Avec الـ, le diptote :',['reprend la kasra au génitif','garde la fatḥa','prend le tanwîn','ne change jamais'],0,'فِي الثَّوْبِ الأَبْيَضِ.']]);

L(K3,'Les verbes faibles : assimilé, concave, défectueux',
ess(['Un verbe est « faible » (مُعْتَلّ) s’il contient '+A('و')+' ou '+A('ي')+' dans sa racine.','<b>Assimilé</b> (1re lettre faible) : '+A('وَعَدَ')+' → '+A('يَعِدُ')+' (le wâw tombe au présent).','<b>Concave</b> (2e lettre faible) : '+A('قَالَ')+' → '+A('يَقُولُ')+'. <b>Défectueux</b> (3e lettre faible) : '+A('دَعَا')+' → '+A('يَدْعُو')+', '+A('مَشَى')+' → '+A('يَمْشِي')+'.'])+
T(['Type','Accompli','Inaccompli','Sens'],[['assimilé',A('وَصَلَ'),A('يَصِلُ'),'arriver'],['assimilé',A('وَجَدَ'),A('يَجِدُ'),'trouver'],['concave',A('قَالَ'),A('يَقُولُ'),'dire'],['concave',A('نَامَ'),A('يَنَامُ'),'dormir'],['défectueux',A('دَعَا'),A('يَدْعُو'),'appeler, invoquer'],['défectueux',A('مَشَى'),A('يَمْشِي'),'marcher']])+
W('Au concave, la voyelle longue se raccourcit devant un sukûn : '+A('قَالَ')+' mais '+A('قُلْتُ')+' (j’ai dit), '+A('نَامَ')+' mais '+A('نِمْتُ')+' (j’ai dormi).')+
X('Conjugue '+A('قَالَ')+' avec أَنَا à l’accompli et à l’inaccompli.',A('قُلْتُ')+' (j’ai dit) / '+A('أَقُولُ')+' (je dis).'),
[['Un verbe assimilé a :',['la 1re lettre faible','la 2e lettre faible','la 3e lettre faible','deux lettres identiques'],0,'وَعَدَ : le wâw est en 1re position.'],
['L’inaccompli de « وَصَلَ » :',['يَصِلُ','يَوْصِلُ','يُصِلُ','يَوْصُلُ'],0,'Le wâw tombe.'],
['« قَالَ » est un verbe :',['concave','assimilé','défectueux','sain'],0,'La 2e lettre est faible.'],
['« J’ai dit » :',['قُلْتُ','قَالْتُ','قِلْتُ','أَقُولُ'],0,'La voyelle longue se raccourcit.'],
['L’inaccompli de « مَشَى » :',['يَمْشِي','يَمْشَى','يَمْشُو','يَمْشُ'],0,'Défectueux en yâ’.'],
['« دَعَا » est :',['défectueux','assimilé','concave','sain'],0,'La 3e lettre est faible.']]);

L(K3,'Le duel et le pluriel',
ess(['Le duel (المُثَنَّى) désigne <b>deux</b> : on ajoute '+A('ـَانِ')+' (sujet) ou '+A('ـَيْنِ')+' (complément, après préposition) : '+A('كِتَابَانِ')+' / '+A('كِتَابَيْنِ')+'.','Pluriel masculin régulier : '+A('ـُونَ / ـِينَ')+' ('+A('مُعَلِّمُونَ')+').','Pluriel féminin régulier : '+A('ـَاتٌ')+' ('+A('مُعَلِّمَاتٌ')+'). Beaucoup de noms ont un pluriel brisé : '+A('كِتَاب → كُتُب')+', '+A('وَلَد → أَوْلَاد')+'.'])+
T(['Singulier','Duel','Pluriel'],[[A('تِلْمِيذٌ'),A('تِلْمِيذَانِ'),A('تَلَامِيذُ')+' (brisé)'],[A('مُسْلِمٌ'),A('مُسْلِمَانِ'),A('مُسْلِمُونَ')],[A('مُعَلِّمَةٌ'),A('مُعَلِّمَتَانِ'),A('مُعَلِّمَاتٌ')],[A('بَيْتٌ'),A('بَيْتَانِ'),A('بُيُوتٌ')+' (brisé)']])+
BOX(A('فِي الفَصْلِ تِلْمِيذَانِ')+' : Dans la classe il y a deux élèves. '+A('رَأَيْتُ تِلْمِيذَيْنِ')+' : J’ai vu deux élèves.')+
W('Au duel féminin, la tâ’ marbûṭa devient '+A('ت')+' : '+A('مَدْرَسَة → مَدْرَسَتَانِ')+'.')+
X('Mets au duel : '+A('قَلَمٌ')+' et '+A('سَيَّارَةٌ'),A('قَلَمَانِ')+' , '+A('سَيَّارَتَانِ')),
[['Le duel désigne :',['deux personnes ou choses','trois ou plus','une seule','aucune'],0,'Duel = deux.'],
['« deux livres » (sujet) :',['كِتَابَانِ','كُتُبٌ','كِتَابُونَ','كِتَابَاتٌ'],0,'On ajoute ـَانِ.'],
['Après une préposition, le duel se termine par :',['ـَيْنِ','ـَانِ','ـُونَ','ـَاتٌ'],0,'Cas indirect.'],
['Le pluriel de « مُعَلِّمَة » :',['مُعَلِّمَاتٌ','مُعَلِّمُونَ','مُعَلِّمَتَانِ','مَعَالِم'],0,'Pluriel féminin régulier.'],
['Le pluriel de « كِتَاب » :',['كُتُب','كِتَابُونَ','كِتَابَات','أَكْتَاب'],0,'Pluriel brisé.'],
['Le duel de « سَيَّارَة » :',['سَيَّارَتَانِ','سَيَّارَةَانِ','سَيَّارَاتٌ','سَيَّارَانِ'],0,'La ة devient ت.']]);

const ch={},ls={},bk={};
for(const k in LV){ch[k]=LV[k].ch;Object.assign(ls,LV[k].ls);bk[k]=LV[k].bk}
C.push({chapters:ch,lessons:ls,bank:bk});
})();
