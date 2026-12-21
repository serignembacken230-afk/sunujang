/* Sunu Jàng — Italien LV2 (4e et 3e), bases pour débutants. Leçons et quiz rédigés pour Sunu Jàng. */
(function(){
const C=window.SJ_CONTENT=window.SJ_CONTENT||[];
const E=w=>`<span class="say" data-l="it-IT" role="button" tabindex="0">${w}</span>`;
const ess=a=>`<div class="ess"><b>L’essentiel en 30 secondes</b><ul>${a.map(x=>`<li>${x}</li>`).join('')}</ul></div>`;
const T=(h,rows)=>`<table class="table">${h?`<tr>${h.map(c=>`<th>${c}</th>`).join('')}</tr>`:''}${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const X=(q,a)=>`<div class="exo"><p><b>À toi :</b> ${q}</p><details><summary>Voir la correction</summary><p>${a}</p></details></div>`;
const H=t=>`<h4>${t}</h4>`,P=t=>`<p>${t}</p>`,UL=a=>`<ul>${a.map(x=>`<li>${x}</li>`).join('')}</ul>`,BOX=t=>`<div class="box">${t}</div>`,W=t=>`<div class="warn">${t}</div>`;
const say='<p class="muted" style="font-size:.85rem;margin-top:6px">🔊 Touche un mot en italien pour l’entendre.</p>';
const LV={};
const GO={"Les verbes irréguliers au présent": ["Conjuguer andare, fare, volere, potere", "Les verbes venire et dovere", "Faire des phrases : voglio studiare"], "Exprimer ses goûts : piacere": ["Dire ce que tu aimes : mi piace", "La différence piace / piacciono", "Dire ce que tu n’aimes pas"], "Le passé composé (passato prossimo)": ["Raconter ce que tu as fait", "Choisir avere ou essere", "Les participes irréguliers"], "Le futur et les projets": ["Parler de tes projets", "Le futur : parlerò", "Les irréguliers : sarò, avrò, andrò"], "L’obligation et les conseils": ["Dire ce que tu dois faire : devo", "Dire ce qu’il faut faire : bisogna", "Donner un ordre : Parla !"], "Comparer et décrire": ["Comparer : più… di", "Décrire une personne", "Parler de ta ville et des transports"]};
const L=(K,title,html,qs)=>{const e=LV[K]=LV[K]||{ch:[],ls:{},bk:[]};const i=e.ch.length;e.ch.push(title);e.ls[K+'|'+i]={dur:Math.max(6,Math.round(html.replace(/<[^>]+>/g,'').length/160)),html:(window.LV2FMT?LV2FMT(html,title,'🇮🇹',GO[title]):html)};e.bk.push(...qs)};

/* =============================== 4e =============================== */
const K4='4e|Italien';
L(K4,'Ciao ! Saluer et se présenter',
ess(['Saluer : '+E('Ciao!')+' (entre amis), '+E('Buongiorno')+' (bonjour), '+E('Buonasera')+' (bonsoir), '+E('Buonanotte')+' (bonne nuit).','Se présenter : '+E('Mi chiamo Awa')+', '+E('Ho tredici anni')+', '+E('Sono senegalese')+'.','Poli : '+E('per favore')+' (s’il te plaît), '+E('grazie')+' (merci), '+E('prego')+' (de rien).'])+
T(['Italien','Français'],[[E('Ciao!'),'Salut (et au revoir)'],[E('Buongiorno'),'Bonjour'],[E('Buonasera'),'Bonsoir'],[E('Come stai?'),'Comment vas-tu ?'],[E('Sto bene, grazie'),'Je vais bien, merci'],[E('Arrivederci'),'Au revoir'],[E('A domani'),'À demain']])+
H('Se présenter')+T(['Question','Réponse'],[[E('Come ti chiami?'),E('Mi chiamo Moussa.')],[E('Quanti anni hai?'),E('Ho quattordici anni.')],[E('Di dove sei?'),E('Sono del Senegal. Sono senegalese.')],[E('Dove abiti?'),E('Abito a Thiès.')]])+
W('Comme en français, l’âge se dit avec <b>avere</b> (avoir) : '+E('Ho 13 anni')+'.')+
X('Présente-toi en 3 phrases.','Exemple : '+E('Mi chiamo Aïda. Ho tredici anni. Abito a Kaolack.')),
[['« Buonasera » =',['bonsoir','bonjour','bonne nuit','au revoir'],0,'sera = soir.'],
['« Je m’appelle Awa » :',['Mi chiamo Awa','Io chiamo Awa','Sono chiamo Awa','Ho Awa'],0,'chiamarsi = s’appeler.'],
['« Quanti anni hai? » =',['Quel âge as-tu ?','Comment t’appelles-tu ?','Où habites-tu ?','Comment vas-tu ?'],0,'anni = ans.'],
['« grazie » =',['merci','s’il te plaît','de rien','pardon'],0,'grazie = merci.'],
['« prego » répond à :',['grazie','ciao','buongiorno','arrivederci'],0,'prego = de rien.'],
['« J’ai 14 ans » :',['Ho quattordici anni','Sono quattordici anni','Ho quattro anni','Sto quattordici anni'],0,'avere + anni.']]);

L(K4,'L’alphabet et la prononciation',
ess(['On prononce toutes les lettres ; le <b>u</b> se dit « ou », le <b>e</b> se dit « é ».','<b>c</b> et <b>g</b> devant e, i : « tch » et « dj » ('+E('ciao')+', '+E('gelato')+'). Avec <b>h</b> : son dur ('+E('che')+' = « ké », '+E('spaghetti')+').',E('gn')+' = gn ('+E('lasagna')+'), '+E('gli')+' = ill ('+E('famiglia')+'), '+E('sc')+' + e/i = ch ('+E('pesce')+').'])+
T(['Écrit','Son','Exemple'],[['ce, ci','tch',E('cinema')+', '+E('dieci')],['ge, gi','dj',E('giorno')],['che, chi','ké, ki',E('chiave')+' (clé)'],['ghe, ghi','gué, gui',E('spaghetti')],['gn','gn',E('bagno')+' (salle de bain)'],['gli','ill',E('figlio')+' (fils)'],['sce, sci','ch',E('scienze')],['z','ts ou dz',E('pizza')+', '+E('zero')]])+
W('Les consonnes doubles se prononcent plus longues : '+E('nono')+' (neuvième) ≠ '+E('nonno')+' (grand-père).')+
X('Comment se prononce « ciao » ?','« tchao ».'),
[['« ci » se prononce :',['tchi','ki','si','chi'],0,'c + i = tch.'],
['« che » se prononce :',['ké','tché','ché','sé'],0,'Le h rend le son dur.'],
['« gli » dans « famiglia » se prononce :',['ill','gli','gl','ji'],0,'famiglia = « famiya ».'],
['« sc » devant e/i se prononce :',['ch','sk','s','tch'],0,'pesce = « péché ».'],
['« nonno » veut dire :',['grand-père','neuvième','non','neuf'],0,'Double n !'],
['« gn » se prononce :',['gn comme « montagne »','g + n','n','ng'],0,'lasagna.']]);

L(K4,'Les articles, le genre et le pluriel',
ess(['Masculin : '+E('il')+' (devant consonne), '+E('lo')+' (devant s+consonne, z), '+E('l’')+' (devant voyelle). Pluriel : '+E('i')+', '+E('gli')+'.','Féminin : '+E('la')+', '+E('l’')+' ; pluriel : '+E('le')+'.','Pluriel des noms : <b>-o → -i</b> ('+E('libro → libri')+'), <b>-a → -e</b> ('+E('casa → case')+'), <b>-e → -i</b> ('+E('studente → studenti')+').'])+
T(['','Singulier','Pluriel'],[['masc.',E('il libro'),E('i libri')],['masc. (s+cons., z)',E('lo studente'),E('gli studenti')],['masc. (voyelle)',E('l’amico'),E('gli amici')],['fém.',E('la casa'),E('le case')],['fém. (voyelle)',E('l’amica'),E('le amiche')]])+
P('Indéfinis : '+E('un')+' ('+E('un libro')+'), '+E('uno')+' ('+E('uno zaino')+', un cartable), '+E('una')+' ('+E('una penna')+'), '+E('un’')+' ('+E('un’aula')+').')+
X('Mets au pluriel : il ragazzo, la scuola, lo zaino.',E('i ragazzi')+', '+E('le scuole')+', '+E('gli zaini')+'.'),
[['Pluriel de « il libro » :',['i libri','il libri','gli libri','le libri'],0,'il → i ; -o → -i.'],
['Pluriel de « la casa » :',['le case','la case','le casi','i case'],0,'-a → -e.'],
['Devant « studente » on met :',['lo','il','la','l’'],0,'s + consonne → lo.'],
['Pluriel de « lo zaino » :',['gli zaini','i zaini','le zaini','lo zaini'],0,'lo → gli.'],
['« una » est :',['indéfini féminin','défini masculin','pluriel','un verbe'],0,'una penna.'],
['Pluriel de « lo studente » :',['gli studenti','i studenti','gli studente','le studenti'],0,'-e → -i.']]);

L(K4,'Les nombres, les jours et les mois',
ess(['0 à 10 : '+E('zero, uno, due, tre, quattro, cinque, sei, sette, otto, nove, dieci')+'.','Dizaines : '+E('venti, trenta, quaranta, cinquanta, sessanta, settanta, ottanta, novanta, cento')+'. On colle : '+E('ventidue')+' (22), '+E('trentacinque')+'.','Les jours et les mois s’écrivent sans majuscule.'])+
T(['11–15','16–19'],[[E('undici, dodici, tredici, quattordici, quindici'),E('sedici, diciassette, diciotto, diciannove')]])+
W('Devant uno et otto, la voyelle tombe : '+E('ventuno')+' (21), '+E('ventotto')+' (28).')+
H('Les jours')+P(E('lunedì, martedì, mercoledì, giovedì, venerdì, sabato, domenica')+'.')+
H('Les mois')+P(E('gennaio, febbraio, marzo, aprile, maggio, giugno, luglio, agosto, settembre, ottobre, novembre, dicembre')+'.')+
X('Écris : 16, 38, 72.',E('sedici')+', '+E('trentotto')+', '+E('settantadue')+'.'),
[['« quindici » =',['15','5','50','14'],0,'quindici = 15.'],
['21 :',['ventuno','ventiuno','venti e uno','vent’uno'],0,'La voyelle de venti tombe.'],
['« venerdì » =',['vendredi','mardi','dimanche','jeudi'],0,'venerdì = vendredi.'],
['« giugno » =',['juin','juillet','janvier','août'],0,'luglio = juillet.'],
['100 :',['cento','cien','cem','mille'],0,'cento.'],
['« domenica » =',['dimanche','samedi','lundi','mercredi'],0,'domenica = dimanche.']]);

L(K4,'Le présent des verbes réguliers (-are, -ere, -ire)',
ess(['Trois groupes : '+E('parlare')+' (parler), '+E('scrivere')+' (écrire), '+E('dormire')+' (dormir).','Le pronom sujet est souvent omis : '+E('Parlo italiano')+'.',E('Lei')+' (vous de politesse) se conjugue comme '+E('lui / lei')+'.'])+
T(['Pronom','parlare','scrivere','dormire'],[[E('io'),E('parlo'),E('scrivo'),E('dormo')],[E('tu'),E('parli'),E('scrivi'),E('dormi')],[E('lui / lei'),E('parla'),E('scrive'),E('dorme')],[E('noi'),E('parliamo'),E('scriviamo'),E('dormiamo')],[E('voi'),E('parlate'),E('scrivete'),E('dormite')],[E('loro'),E('parlano'),E('scrivono'),E('dormono')]])+
P('Verbes utiles : '+E('studiare')+', '+E('lavorare')+' (travailler), '+E('abitare')+' (habiter), '+E('mangiare')+', '+E('leggere')+' (lire), '+E('prendere')+' (prendre), '+E('aprire')+' (ouvrir). Certains -ire prennent <b>-isc-</b> : '+E('capire → capisco')+' (je comprends).')+
X('Conjugue « studiare » avec noi, « leggere » avec loro.',E('studiamo')+', '+E('leggono')+'.'),
[['« io » + parlare :',['parlo','parli','parla','parliamo'],0,'io → -o.'],
['« tu » + scrivere :',['scrivi','scrive','scrivo','scrivete'],0,'tu → -i.'],
['« noi » + dormire :',['dormiamo','dormimo','dormono','dormite'],0,'noi → -iamo.'],
['« loro » + parlare :',['parlano','parlono','parlate','parla'],0,'-are → -ano.'],
['« capisco » =',['je comprends','je capture','je parle','je cours'],0,'capire avec -isc-.'],
['« voi » + scrivere :',['scrivete','scrivite','scriviamo','scrivono'],0,'-ere → -ete.']]);

L(K4,'Essere, avere, stare et c’è / ci sono',
ess([E('essere')+' = être ; '+E('avere')+' = avoir.',E('stare')+' : la santé et certaines expressions : '+E('Come stai? Sto bene')+'.',E('c’è')+' = il y a (singulier) ; '+E('ci sono')+' = il y a (pluriel).'])+
T(['','essere','avere','stare'],[[E('io'),E('sono'),E('ho'),E('sto')],[E('tu'),E('sei'),E('hai'),E('stai')],[E('lui / lei'),E('è'),E('ha'),E('sta')],[E('noi'),E('siamo'),E('abbiamo'),E('stiamo')],[E('voi'),E('siete'),E('avete'),E('state')],[E('loro'),E('sono'),E('hanno'),E('stanno')]])+
W('Le h de '+E('ho, hai, ha, hanno')+' ne se prononce pas. Il distingue '+E('ha')+' (il a) de '+E('a')+' (à).')+
BOX(E('Dakar è una città grande.')+' '+E('Nel mio quartiere c’è un mercato.')+' '+E('Nella classe ci sono quaranta studenti.'))+
X('Complète : Noi … senegalesi. Io … due fratelli. Nella scuola … molti alunni.',E('siamo')+' ; '+E('ho')+' ; '+E('ci sono')+'.'),
[['« io » + essere :',['sono','è','sei','siamo'],0,'io sono.'],
['« loro » + avere :',['hanno','avono','hai','abbiamo'],0,'loro hanno.'],
['« il y a un marché » :',['c’è un mercato','ci sono un mercato','è un mercato','ha un mercato'],0,'Singulier → c’è.'],
['« il y a des élèves » :',['ci sono degli studenti','c’è degli studenti','sono studenti c’è','hanno studenti'],0,'Pluriel → ci sono.'],
['« Sto bene » =',['je vais bien','je suis grand','j’ai bien','il va bien'],0,'stare = aller (santé).'],
['« tu » + essere :',['sei','sono','è','siete'],0,'tu sei.']]);

L(K4,'La famille, la maison et les possessifs',
ess(['Famille : '+E('il padre')+', '+E('la madre')+', '+E('il fratello')+', '+E('la sorella')+', '+E('il nonno')+', '+E('la nonna')+', '+E('lo zio')+', '+E('la zia')+', '+E('il cugino')+'.','Possessifs avec article : '+E('il mio libro')+', '+E('la mia casa')+', '+E('i miei amici')+', '+E('le mie amiche')+'.','Sans article pour un membre de la famille au singulier : '+E('mio padre')+', '+E('mia madre')+'.'])+
T(['','Masc. sing.','Fém. sing.','Masc. plur.','Fém. plur.'],[['mon',E('il mio'),E('la mia'),E('i miei'),E('le mie')],['ton',E('il tuo'),E('la tua'),E('i tuoi'),E('le tue')],['son',E('il suo'),E('la sua'),E('i suoi'),E('le sue')],['notre',E('il nostro'),E('la nostra'),E('i nostri'),E('le nostre')]])+
BOX(E('Nella mia famiglia siamo sei. Mio padre fa il commerciante e mia madre è insegnante. Ho due fratelli e una sorella.'))+
P('Maison : '+E('la cucina')+' (cuisine), '+E('la camera')+' (chambre), '+E('il bagno')+', '+E('il cortile')+' (cour).')+
X('Traduis : « ma sœur », « mes cousins ».',E('mia sorella')+', '+E('i miei cugini')+'.'),
[['« la sorella » =',['la sœur','la tante','la mère','la grand-mère'],0,'sorella = sœur.'],
['« mon père » :',['mio padre','il mio padre','mia padre','mi padre'],0,'Famille au singulier : sans article.'],
['« mes amis » :',['i miei amici','i mio amici','le mie amici','miei amici'],0,'Pluriel : avec article.'],
['« il nonno » =',['le grand-père','l’oncle','le cousin','le frère'],0,'nonno = grand-père.'],
['« la cucina » =',['la cuisine','la cousine','la chambre','la cour'],0,'Faux ami : cucina = cuisine !'],
['« notre maison » :',['la nostra casa','il nostro casa','nostra la casa','la nostro casa'],0,'casa est féminin.']]);

L(K4,'L’école, l’heure et la journée',
ess(['Matières : '+E('la matematica')+', '+E('il francese')+', '+E('l’inglese')+', '+E('la storia')+', '+E('le scienze')+'.','L’heure : '+E('Che ore sono?')+' — '+E('È l’una')+' / '+E('Sono le otto e mezza')+'.','Verbes réfléchis : '+E('mi alzo')+' (je me lève), '+E('mi lavo')+', '+E('vado a letto')+' (je vais au lit).'])+
T(['Heure','Italien'],[['1 h',E('È l’una')],['8 h',E('Sono le otto')],['8 h 15',E('Sono le otto e un quarto')],['8 h 30',E('Sono le otto e mezza')],['8 h 45',E('Sono le nove meno un quarto')]])+
BOX(E('Mi alzo alle sei. Faccio colazione e vado a scuola a piedi. Le lezioni cominciano alle otto. Il pomeriggio faccio i compiti e vado a letto alle dieci.'))+
X('Dis : « Je me lève à 7 h ».',E('Mi alzo alle sette.')),
[['« Sono le otto e mezza » =',['8 h 30','8 h 15','7 h 30','8 h 45'],0,'mezza = demie.'],
['« Il est 1 h » :',['È l’una','Sono le una','È uno','Sono l’una'],0,'Seule exception au singulier.'],
['« mi alzo » =',['je me lève','je me couche','je me lave','je m’assois'],0,'alzarsi = se lever.'],
['« i compiti » =',['les devoirs','les comptes','les cours','les copains'],0,'compiti = devoirs.'],
['« la storia » =',['l’histoire','l’histoire-géo seulement','le sport','la science'],0,'storia = histoire.'],
['« a piedi » =',['à pied','en voiture','en bus','à vélo'],0,'piede = pied.']]);

/* =============================== 3e =============================== */
const K3='3e|Italien';
L(K3,'Les verbes irréguliers au présent',
ess(['Très fréquents : '+E('andare')+' (aller), '+E('fare')+' (faire), '+E('venire')+' (venir), '+E('volere')+' (vouloir), '+E('potere')+' (pouvoir), '+E('dovere')+' (devoir).','Après volere, potere, dovere : infinitif ('+E('Voglio studiare')+').'])+
T(['','andare','fare','volere','potere'],[[E('io'),E('vado'),E('faccio'),E('voglio'),E('posso')],[E('tu'),E('vai'),E('fai'),E('vuoi'),E('puoi')],[E('lui'),E('va'),E('fa'),E('vuole'),E('può')],[E('noi'),E('andiamo'),E('facciamo'),E('vogliamo'),E('possiamo')],[E('voi'),E('andate'),E('fate'),E('volete'),E('potete')],[E('loro'),E('vanno'),E('fanno'),E('vogliono'),E('possono')]])+
P(E('venire')+' → '+E('vengo, vieni, viene, veniamo, venite, vengono')+' ; '+E('dovere')+' → '+E('devo, devi, deve, dobbiamo, dovete, devono')+'.')+
X('Conjugue : andare (loro), fare (io), potere (noi).',E('vanno')+', '+E('faccio')+', '+E('possiamo')+'.'),
[['« io » + fare :',['faccio','faro','fa','fo'],0,'Irrégulier.'],
['« loro » + andare :',['vanno','andano','vano','andiamo'],0,'Irrégulier.'],
['« io » + volere :',['voglio','volo','vuole','vogliamo'],0,'Irrégulier.'],
['« lui » + potere :',['può','pote','puoi','posso'],0,'Avec accent.'],
['« noi » + dovere :',['dobbiamo','doviamo','devono','dobbiate'],0,'Irrégulier.'],
['« io » + venire :',['vengo','veno','viene','venio'],0,'Irrégulier en -go.']]);

L(K3,'Exprimer ses goûts : piacere',
ess([E('piacere')+' s’accorde avec la chose aimée : '+E('Mi piace il calcio')+' / '+E('Mi piacciono i libri')+'.','Pronoms : '+E('mi, ti, gli')+' (à lui), '+E('le')+' (à elle), '+E('ci, vi, gli')+' (à eux).','Négation : '+E('Non mi piace…')+'.'])+
T(['','+ singulier','+ pluriel'],[['à moi',E('mi piace'),E('mi piacciono')],['à toi',E('ti piace'),E('ti piacciono')],['à lui / à elle',E('gli piace')+' / '+E('le piace'),E('gli piacciono')],['à nous',E('ci piace'),E('ci piacciono')]])+
W('Comme en espagnol : on ne dit pas « io piaccio il calcio », mais '+E('Mi piace il calcio')+' (le football me plaît).')+
X('Traduis : « J’aime les mangues », « Ma sœur aime danser ».',E('Mi piacciono i manghi.')+' '+E('A mia sorella piace ballare.')),
[['« J’aime le riz » :',['Mi piace il riso','Mi piacciono il riso','Io piaccio il riso','Ti piace il riso'],0,'Un objet → piace.'],
['« J’aime les livres » :',['Mi piacciono i libri','Mi piace i libri','Mi piacciono il libro','Piaccio i libri'],0,'Pluriel → piacciono.'],
['« Ti piace » =',['tu aimes','j’aime','il aime','nous aimons'],0,'ti = à toi.'],
['« à nous » :',['ci','mi','gli','vi'],0,'ci piace.'],
['« aimer lire » :',['mi piace leggere','mi piacciono leggere','piaccio leggere','mi piace a leggere'],0,'Infinitif → singulier.'],
['« Non mi piace » =',['je n’aime pas','j’adore','je veux','je peux'],0,'non = ne… pas.']]);

L(K3,'Le passé composé (passato prossimo)',
ess(['Formation : '+E('avere')+' ou '+E('essere')+' au présent + participe : '+E('ho parlato')+', '+E('sono andato')+'.','Participe : -are → <b>-ato</b>, -ere → <b>-uto</b>, -ire → <b>-ito</b>.','Avec essere (verbes de mouvement, de changement), le participe s’accorde : '+E('sono andata')+' (fille), '+E('siamo arrivati')+'.'])+
T(['avere + participe','essere + participe'],[[E('ho mangiato'),E('sono andato / andata')],[E('hai venduto'),E('sei venuto / venuta')],[E('ha dormito'),E('è partito / partita')],[E('abbiamo studiato'),E('siamo arrivati / arrivate')],[E('hanno capito'),E('sono usciti / uscite')]])+
H('Participes irréguliers')+P(E('fare → fatto')+', '+E('dire → detto')+', '+E('vedere → visto')+', '+E('scrivere → scritto')+', '+E('leggere → letto')+', '+E('prendere → preso')+', '+E('essere → stato')+', '+E('venire → venuto')+'.')+
BOX(E('Ieri sono andato al mercato con mia madre e abbiamo comprato il pesce.')+' '+E('Il Senegal è diventato indipendente nel 1960.'))+
X('Traduis : « Hier, elle est partie » et « J’ai fait mes devoirs ».',E('Ieri è partita.')+' '+E('Ho fatto i compiti.')),
[['« J’ai mangé » :',['Ho mangiato','Sono mangiato','Ho mangiuto','Mangiato ho'],0,'avere + -ato.'],
['« Je suis allé » :',['Sono andato','Ho andato','Sono andare','Vado andato'],0,'Mouvement → essere.'],
['Participe de « fare » :',['fatto','fato','faciuto','fare'],0,'Irrégulier.'],
['Une fille dit « je suis partie » :',['sono partita','sono partito','ho partita','ho partito'],0,'Accord avec essere.'],
['Participe de « vedere » :',['visto','vidto','vedito','vedato'],0,'visto est la forme courante.'],
['« Ieri » =',['hier','demain','aujourd’hui','avant'],0,'ieri = hier.']]);

L(K3,'Le futur et les projets',
ess(['Futur : '+E('-ò, -ai, -à, -emo, -ete, -anno')+' : '+E('parlerò')+' (je parlerai).','Les verbes en -are changent le a en e : '+E('parlare → parlerò')+'.','Irréguliers : '+E('essere → sarò')+', '+E('avere → avrò')+', '+E('andare → andrò')+', '+E('fare → farò')+', '+E('venire → verrò')+'.'])+
T(['','parlare','scrivere'],[[E('io'),E('parlerò'),E('scriverò')],[E('tu'),E('parlerai'),E('scriverai')],[E('lui'),E('parlerà'),E('scriverà')],[E('noi'),E('parleremo'),E('scriveremo')],[E('voi'),E('parlerete'),E('scriverete')],[E('loro'),E('parleranno'),E('scriveranno')]])+
BOX(E('Domani giocherò a calcio.')+' '+E('L’anno prossimo andrò al liceo.')+' '+E('Da grande sarò medico.'))+
X('Écris 2 projets après le BFEM.','Exemple : '+E('Dopo il BFEM andrò al liceo. Studierò molto per diventare ingegnere.')),
[['« io » + parlare (futur) :',['parlerò','parlarò','parlo','parlerei'],0,'a → e, puis -ò.'],
['« noi » + scrivere (futur) :',['scriveremo','scriviamo','scriveranno','scriverete'],0,'-emo.'],
['Futur de « essere » (io) :',['sarò','esserò','sono','sarei'],0,'Irrégulier.'],
['Futur de « andare » (io) :',['andrò','anderò','vado','andarò'],0,'Irrégulier.'],
['« Domani » =',['demain','hier','aujourd’hui','dimanche'],0,'domani = demain.'],
['« loro » + avere (futur) :',['avranno','averanno','hanno','avremo'],0,'avere → avr-.']]);

L(K3,'L’obligation et les conseils',
ess(['Obligation personnelle : '+E('dovere')+' + infinitif : '+E('Devo studiare')+'.','Obligation générale : '+E('bisogna')+' + infinitif : '+E('Bisogna rispettare gli anziani')+'.',E('è importante')+' / '+E('è necessario')+' + infinitif.'])+
T(['Expression','Exemple','Sens'],[[E('dovere'),E('Devi fare i compiti'),'Tu dois faire tes devoirs'],[E('bisogna'),E('Bisogna proteggere la natura'),'Il faut protéger la nature'],[E('è importante'),E('È importante bere acqua'),'Il est important de boire de l’eau']])+
H('L’impératif (tu)')+P('-are → <b>-a</b> : '+E('Parla!')+' ; -ere/-ire → <b>-i</b> : '+E('Scrivi!')+', '+E('Dormi!')+'. Irréguliers : '+E('va’')+' (va), '+E('fa’')+' (fais), '+E('vieni')+' (viens). Négatif : '+E('non')+' + infinitif : '+E('Non parlare!')+'.')+
X('Donne 2 règles pour l’environnement avec « bisogna ».',E('Bisogna piantare alberi.')+' '+E('Bisogna riciclare la plastica.')),
[['« Je dois partir » :',['Devo partire','Bisogna partire io','Ho partire','Sono dovere partire'],0,'dovere + infinitif.'],
['« Il faut travailler » :',['Bisogna lavorare','Devo lavorare','C’è lavorare','È lavorare'],0,'Obligation générale.'],
['Impératif de « parlare » (tu) :',['Parla!','Parli!','Parlare!','Parlo!'],0,'-are → -a.'],
['Impératif de « scrivere » (tu) :',['Scrivi!','Scrive!','Scriva!','Scrivere!'],0,'-ere → -i.'],
['« Ne parle pas ! » :',['Non parlare!','Non parla!','Non parli!','Parla non!'],0,'non + infinitif.'],
['« Vieni! » =',['Viens !','Va !','Fais !','Vois !'],0,'Impératif de venire.']]);

L(K3,'Comparer et décrire',
ess(['Comparatifs : '+E('più … di')+' (plus que), '+E('meno … di')+' (moins que), '+E('così … come')+' / '+E('tanto … quanto')+' (aussi que).','Irréguliers : '+E('migliore')+' (meilleur), '+E('peggiore')+' (pire), '+E('maggiore')+' (plus grand, plus âgé), '+E('minore')+'.','Superlatif : '+E('il più … di')+' ; absolu : '+E('-issimo')+' ('+E('bellissimo')+').'])+
BOX(E('Dakar è più grande di Thiès.')+' '+E('Il treno è più veloce dell’autobus.')+' '+E('Mio fratello è alto come mio padre.')+' '+E('Il Lago Rosa è il lago più famoso del Senegal.'))+
H('Décrire')+P(E('alto / basso')+' (grand / petit), '+E('magro')+' (mince), '+E('simpatico')+', '+E('gentile')+'. '+E('Ha gli occhi neri e i capelli corti.')+' Ville : '+E('il mercato')+', '+E('la moschea')+', '+E('la spiaggia')+' (plage). Transports : '+E('la macchina')+' (voiture), '+E('l’autobus')+', '+E('il treno')+', '+E('a piedi')+'.')+
X('Compare la ville et le village.','Exemple : '+E('La città è più rumorosa del villaggio.')),
[['« plus grand que Thiès » :',['più grande di Thiès','più grande che Thiès','tanto grande di Thiès','più grande come Thiès'],0,'più … di.'],
['« aussi … que » :',['così … come','più … di','meno … di','così … di'],0,'Égalité.'],
['« migliore » =',['meilleur','pire','plus petit','plus vieux'],0,'buono → migliore.'],
['« la macchina » =',['la voiture','la machine à laver','le train','la moto'],0,'Faux ami : macchina = voiture.'],
['« la spiaggia » =',['la plage','l’espace','la place','le marché'],0,'spiaggia = plage.'],
['« bellissimo » =',['très beau','plus beau','moins beau','beau'],0,'-issimo = superlatif absolu.']]);

const ch={},ls={},bk={};
for(const k in LV){ch[k]=LV[k].ch;Object.assign(ls,LV[k].ls);bk[k]=LV[k].bk}
C.push({chapters:ch,lessons:ls,bank:bk});
})();
