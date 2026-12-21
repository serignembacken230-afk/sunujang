/* Sunu Jàng — Espagnol LV2 (4e et 3e). Leçons et quiz rédigés pour Sunu Jàng.
   Les mots en espagnol marqués « say » se lisent à voix haute quand on les touche. */
(function(){
const C=window.SJ_CONTENT=window.SJ_CONTENT||[];
const E=w=>`<span class="say" data-l="es-ES" role="button" tabindex="0">${w}</span>`;
const ess=a=>`<div class="ess"><b>L’essentiel en 30 secondes</b><ul>${a.map(x=>`<li>${x}</li>`).join('')}</ul></div>`;
const T=(h,rows)=>`<table class="table">${h?`<tr>${h.map(c=>`<th>${c}</th>`).join('')}</tr>`:''}${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const X=(q,a)=>`<div class="exo"><p><b>À toi :</b> ${q}</p><details><summary>Voir la correction</summary><p>${a}</p></details></div>`;
const H=t=>`<h4>${t}</h4>`,P=t=>`<p>${t}</p>`,UL=a=>`<ul>${a.map(x=>`<li>${x}</li>`).join('')}</ul>`,BOX=t=>`<div class="box">${t}</div>`,W=t=>`<div class="warn">${t}</div>`;
const say='<p class="muted" style="font-size:.85rem;margin-top:6px">🔊 Touche un mot en espagnol pour l’entendre.</p>';
const LV={};
const GO={"Les verbes irréguliers au présent": ["Conjuguer querer, poder et pedir", "Reconnaître les verbes qui changent de voyelle", "Les verbes en -go : hago, tengo, salgo", "Le verbe ir (aller)"], "Exprimer ses goûts : gustar": ["Dire ce que tu aimes : me gusta", "La différence gusta / gustan", "Dire ce que tu n’aimes pas"], "Le passé composé (pretérito perfecto)": ["Raconter ce que tu as fait aujourd’hui", "Former haber + participe", "Les participes irréguliers"], "Le passé simple (pretérito indefinido)": ["Raconter ce qui s’est passé hier", "Les terminaisons -é, -ó, -aron…", "Les verbes irréguliers : fui, hice, tuve"], "Le futur et « ir a + infinitif »": ["Parler de tes projets", "Le futur proche : voy a…", "Le futur simple : hablaré"], "L’obligation et le conseil": ["Dire ce qu’il faut faire : hay que", "Dire ce que tu dois faire : tengo que", "Donner un ordre : ¡Habla!"], "Comparer et décrire (personnes, ville, transports)": ["Comparer : más… que, tan… como", "Décrire une personne", "Parler de ta ville et des transports"]};
const L=(K,title,html,qs)=>{const e=LV[K]=LV[K]||{ch:[],ls:{},bk:[]};const i=e.ch.length;e.ch.push(title);e.ls[K+'|'+i]={dur:Math.max(6,Math.round(html.replace(/<[^>]+>/g,'').length/160)),html:(window.LV2FMT?LV2FMT(html,title,'🇪🇸',GO[title]):html)};e.bk.push(...qs)};

/* =============================== 4e =============================== */
const K4='4e|Espagnol';
L(K4,'¡Hola! Saluer et se présenter',
ess(['Saluer : '+E('¡Hola!')+', '+E('Buenos días')+' (le matin), '+E('Buenas tardes')+' (l’après-midi), '+E('Buenas noches')+' (le soir).','Se présenter : '+E('Me llamo Awa')+'. '+E('Tengo trece años')+'. '+E('Soy de Senegal')+'.','En espagnol, une question commence par ¿ et une exclamation par ¡.'])+
H('1. Saluer et prendre congé')+T(['Espagnol','Français'],[[E('¡Hola!'),'Salut / Bonjour'],[E('Buenos días'),'Bonjour (le matin)'],[E('Buenas tardes'),'Bonjour (l’après-midi)'],[E('Buenas noches'),'Bonsoir / Bonne nuit'],[E('¿Qué tal?'),'Ça va ?'],[E('Muy bien, gracias'),'Très bien, merci'],[E('Adiós'),'Au revoir'],[E('Hasta mañana'),'À demain']])+
H('2. Se présenter')+T(['Question','Réponse'],[[E('¿Cómo te llamas?'),E('Me llamo Moussa.')+' (Je m’appelle Moussa.)'],[E('¿Cuántos años tienes?'),E('Tengo catorce años.')+' (J’ai 14 ans.)'],[E('¿De dónde eres?'),E('Soy de Senegal.')+' / '+E('Soy senegalés')+' (garçon), '+E('senegalesa')+' (fille)'],[E('¿Dónde vives?'),E('Vivo en Thiès.')+' (J’habite à Thiès.)']])+
W('Attention : pour l’âge, l’espagnol utilise <b>tener</b> (avoir) comme le français : '+E('Tengo 13 años')+'. On ne dit jamais « soy 13 años ».')+
BOX('Petit dialogue : — '+E('¡Hola! ¿Cómo te llamas?')+' — '+E('Me llamo Fatou. ¿Y tú?')+' — '+E('Me llamo Ibrahima. Encantado.')+' (Enchanté.)')+
X('Présente-toi en 3 phrases : ton prénom, ton âge, ta ville.','Exemple : '+E('Me llamo Aïda. Tengo trece años. Vivo en Kaolack.')),
[['« Buenas noches » se dit :',['le soir','le matin','à midi','pour dire merci'],0,'Buenas noches = bonsoir / bonne nuit.'],
['Comment dit-on « Je m’appelle Awa » ?',['Me llamo Awa','Yo llamo Awa','Soy llamo Awa','Tengo Awa'],0,'Me llamo = je m’appelle.'],
['« ¿Cuántos años tienes? » veut dire :',['Quel âge as-tu ?','Comment t’appelles-tu ?','D’où viens-tu ?','Où habites-tu ?'],0,'años = ans ; tienes = tu as.'],
['« J’ai 14 ans » se dit :',['Tengo catorce años','Soy catorce años','Estoy catorce años','Hay catorce años'],0,'On utilise tener pour l’âge.'],
['Une fille sénégalaise dit : « Soy … »',['senegalesa','senegalés','senegalesas','senegala'],0,'Au féminin : senegalesa.'],
['Comment commence une question en espagnol ?',['par ¿','par ?','par ¡','par aucun signe'],0,'¿ au début, ? à la fin.']]);

L(K4,'L’alphabet et la prononciation',
ess(['L’espagnol se prononce presque comme il s’écrit : toutes les lettres se lisent.','Lettres spéciales : '+E('ñ')+' (gn), '+E('ll')+' (y), '+E('j')+' (r raclé), '+E('h')+' (muette), '+E('rr')+' (r roulé).','Le <b>u</b> se prononce « ou » et le <b>e</b> se prononce « é ».'])+
H('1. Les sons à retenir')+T(['Lettre','Son','Exemple'],[['u','« ou »',E('uno')+' (un)'],['e','« é »',E('leche')+' (lait)'],['ñ','« gn »',E('España')+', '+E('niño')],['ll / y','« y »',E('llamar')+', '+E('yo')],['j / g (devant e, i)','r raclé du fond de la gorge',E('jugar')+', '+E('gente')],['h','muette',E('hola')+' se dit « ola »'],['ch','« tch »',E('chico')],['rr','r roulé fort',E('perro')+' (chien)'],['z / c (devant e, i)','« th » en Espagne, « s » en Amérique',E('zapato')+', '+E('cinco')],['v','comme b',E('vivir')]])+
H('2. L’accent tonique')+UL(['Les mots terminés par une <b>voyelle, n ou s</b> sont accentués sur l’avant-dernière syllabe : '+E('casa')+', '+E('hablan')+'.','Les autres sont accentués sur la dernière : '+E('hablar')+', '+E('ciudad')+'.','Si le mot ne suit pas la règle, on met un accent écrit : '+E('café')+', '+E('lápiz')+', '+E('canción')+'.'])+
X('Comment se prononce « hola » ?','On ne prononce pas le h : « ola ».'),
[['La lettre « ñ » se prononce comme :',['gn dans « montagne »','n','ny en anglais seulement','elle est muette'],0,'España se dit « Espagna ».'],
['Dans « hola », le h :',['ne se prononce pas','se prononce comme r','se prononce comme ch','se prononce fort'],0,'Le h est toujours muet.'],
['Le « u » espagnol se prononce :',['ou','u comme en français','i','o'],0,'uno se dit « ouno ».'],
['« ll » dans « llamar » se prononce :',['comme y','comme l','comme ll en français','comme j'],0,'llamar se dit « yamar ».'],
['« perro » (chien) a un r :',['roulé fort','muet','comme en français','comme h'],0,'rr = r roulé fort.'],
['Le « e » espagnol se prononce toujours :',['é','e muet','è','i'],0,'leche = « létché ».']]);

L(K4,'Les articles, le genre et le pluriel',
ess(['Articles définis : '+E('el')+' (masc.), '+E('la')+' (fém.), '+E('los')+', '+E('las')+' (pluriel).','Articles indéfinis : '+E('un')+', '+E('una')+', '+E('unos')+', '+E('unas')+'.','Pluriel : on ajoute <b>-s</b> après une voyelle ('+E('casa → casas')+'), <b>-es</b> après une consonne ('+E('ciudad → ciudades')+').'])+
H('1. Les articles')+T(['','Masculin','Féminin'],[['Défini singulier',E('el libro'),E('la mesa')],['Défini pluriel',E('los libros'),E('las mesas')],['Indéfini singulier',E('un chico'),E('una chica')],['Indéfini pluriel',E('unos chicos'),E('unas chicas')]])+
H('2. Le genre')+UL(['Les mots en <b>-o</b> sont souvent masculins : '+E('el cuaderno')+' (le cahier).','Les mots en <b>-a</b> sont souvent féminins : '+E('la casa')+' (la maison).','Attention aux exceptions : '+E('el día')+' (le jour), '+E('el mapa')+', '+E('la mano')+' (la main).'])+
W('Contractions : a + el = <b>al</b> ('+E('Voy al colegio')+'), de + el = <b>del</b> ('+E('el libro del profesor')+').')+
X('Mets au pluriel : el lápiz, la ciudad, el chico.','los lápices (z devient c), las ciudades, los chicos.'),
[['« la mesa » au pluriel :',['las mesas','los mesas','las mesa','la mesas'],0,'la → las, mesa → mesas.'],
['« un chico » au féminin :',['una chica','un chica','la chica','una chico'],0,'una + chica.'],
['Le pluriel de « ciudad » :',['ciudades','ciudads','ciudadas','ciudad'],0,'Après une consonne on ajoute -es.'],
['« Voy a el colegio » devient :',['Voy al colegio','Voy a la colegio','Voy del colegio','Voy el colegio'],0,'a + el = al.'],
['« el día » est :',['masculin malgré le -a','féminin','pluriel','une erreur'],0,'día est une exception masculine.'],
['« le livre du professeur » :',['el libro del profesor','el libro de el profesor','la libro del profesor','el libro al profesor'],0,'de + el = del.']]);

L(K4,'Les nombres, les jours et les mois',
ess(['0 à 10 : '+E('cero, uno, dos, tres, cuatro, cinco, seis, siete, ocho, nueve, diez')+'.','Les dizaines : '+E('veinte')+' (20), '+E('treinta')+' (30), '+E('cuarenta')+', '+E('cincuenta')+', '+E('sesenta')+', '+E('setenta')+', '+E('ochenta')+', '+E('noventa')+', '+E('cien')+' (100).','La date : '+E('Hoy es lunes, 21 de diciembre')+'.'])+
H('1. De 11 à 30')+T(['11–15','16–19','21–29'],[[E('once, doce, trece, catorce, quince'),E('dieciséis, diecisiete, dieciocho, diecinueve'),E('veintiuno, veintidós… veintinueve')]])+
P('À partir de 31, on relie avec <b>y</b> : '+E('treinta y uno')+' (31), '+E('cuarenta y cinco')+' (45), '+E('noventa y nueve')+' (99).')+
H('2. Les jours de la semaine')+P(E('lunes, martes, miércoles, jueves, viernes, sábado, domingo')+'. Ils s’écrivent sans majuscule.')+
H('3. Les mois')+P(E('enero, febrero, marzo, abril, mayo, junio, julio, agosto, septiembre, octubre, noviembre, diciembre')+'.')+
BOX(E('¿Qué día es hoy?')+' — '+E('Hoy es viernes.')+' '+E('¿Cuándo es tu cumpleaños?')+' — '+E('Es el 4 de abril.')+' (Mon anniversaire est le 4 avril.)')+
X('Écris en lettres : 16, 38, 72.','dieciséis, treinta y ocho, setenta y dos.'),
[['« quince » =',['15','5','50','14'],0,'quince = 15.'],
['45 se dit :',['cuarenta y cinco','cuatro y cinco','cuarenta cinco','cincuenta y cuatro'],0,'Dizaine + y + unité.'],
['« miércoles » est :',['mercredi','mardi','jeudi','samedi'],0,'miércoles = mercredi.'],
['Le mois de « julio » :',['juillet','juin','janvier','août'],0,'julio = juillet ; junio = juin.'],
['100 se dit :',['cien','ciento','diez','mil'],0,'cien = 100 ; mil = 1000.'],
['« Hoy es domingo » veut dire :',['Aujourd’hui c’est dimanche','Demain c’est dimanche','Hier c’était lundi','C’est le week-end'],0,'hoy = aujourd’hui.']]);

L(K4,'Le présent des verbes réguliers (-ar, -er, -ir)',
ess(['Trois groupes : '+E('hablar')+' (parler), '+E('comer')+' (manger), '+E('vivir')+' (vivre/habiter).','On enlève -ar/-er/-ir et on ajoute les terminaisons.','Le pronom sujet est souvent omis : '+E('Hablo español')+' = Je parle espagnol.'])+
T(['Pronom','hablar','comer','vivir'],[[E('yo'),E('hablo'),E('como'),E('vivo')],[E('tú'),E('hablas'),E('comes'),E('vives')],[E('él / ella / usted'),E('habla'),E('come'),E('vive')],[E('nosotros/as'),E('hablamos'),E('comemos'),E('vivimos')],[E('vosotros/as'),E('habláis'),E('coméis'),E('vivís')],[E('ellos / ellas / ustedes'),E('hablan'),E('comen'),E('viven')]])+
BOX(E('Usted')+' (vous de politesse) se conjugue comme él : '+E('¿Usted habla francés?'))+
P('Verbes utiles en -ar : '+E('estudiar')+' (étudier), '+E('trabajar')+' (travailler), '+E('escuchar')+' (écouter), '+E('mirar')+' (regarder). En -er : '+E('beber')+' (boire), '+E('leer')+' (lire), '+E('aprender')+'. En -ir : '+E('escribir')+' (écrire), '+E('abrir')+' (ouvrir).')+
X('Conjugue « estudiar » avec nosotros, puis « escribir » avec ellos.',E('estudiamos')+', '+E('escriben')+'.'),
[['« yo » + comer :',['como','comes','come','comemos'],0,'yo → -o.'],
['« nosotros » + vivir :',['vivimos','vivemos','vivamos','viven'],0,'-ir → -imos.'],
['« Ellos … (hablar) wolof » :',['hablan','hablas','hablamos','habla'],0,'ellos → -an.'],
['« Tú bebes » veut dire :',['Tu bois','Je bois','Il boit','Vous buvez'],0,'beber = boire ; tú → -es.'],
['« ella escribe » =',['elle écrit','elle lit','elle boit','elle parle'],0,'escribir = écrire.'],
['Le pronom « yo » est souvent :',['omis','obligatoire','placé après le verbe','au pluriel'],0,'La terminaison suffit : hablo = je parle.']]);

L(K4,'Ser, estar, tener et hay',
ess([E('ser')+' : l’identité, l’origine, la profession, le caractère ('+E('Soy alumno')+').',E('estar')+' : le lieu et l’état passager ('+E('Estoy en casa')+', '+E('Estoy cansado')+').',E('tener')+' = avoir (posséder, l’âge). '+E('hay')+' = il y a.'])+
T(['','ser','estar','tener'],[[E('yo'),E('soy'),E('estoy'),E('tengo')],[E('tú'),E('eres'),E('estás'),E('tienes')],[E('él/ella'),E('es'),E('está'),E('tiene')],[E('nosotros'),E('somos'),E('estamos'),E('tenemos')],[E('vosotros'),E('sois'),E('estáis'),E('tenéis')],[E('ellos'),E('son'),E('están'),E('tienen')]])+
H('Ser ou estar ?')+UL([E('Dakar es una ciudad grande')+' (caractéristique durable → ser).',E('Dakar está en Senegal')+' (lieu → estar).',E('Mi hermano es alto')+' (il est grand de taille) / '+E('Mi hermano está enfermo')+' (il est malade, en ce moment).'])+
BOX(E('Hay')+' ne change jamais : '+E('Hay un mercado en mi barrio')+' (Il y a un marché dans mon quartier). '+E('Hay muchos alumnos')+'.')+
X('Complète : Nosotros … senegaleses. Mi madre … en el mercado. Yo … dos hermanos.',E('somos')+' ; '+E('está')+' ; '+E('tengo')+'.'),
[['« Je suis élève » :',['Soy alumno','Estoy alumno','Tengo alumno','Hay alumno'],0,'Identité → ser.'],
['« Il est à la maison » :',['Está en casa','Es en casa','Tiene en casa','Hay en casa'],0,'Lieu → estar.'],
['« Il y a un arbre » :',['Hay un árbol','Es un árbol','Está un árbol','Tiene un árbol'],0,'Il y a = hay.'],
['« ellos » + tener :',['tienen','tenen','tienes','tenemos'],0,'tener → tienen.'],
['« Je suis fatigué » (aujourd’hui) :',['Estoy cansado','Soy cansado','Tengo cansado','Hay cansado'],0,'État passager → estar.'],
['« tú » + ser :',['eres','es','eras','sois'],0,'tú eres.']]);

L(K4,'La famille, la maison et les possessifs',
ess(['La famille : '+E('el padre')+', '+E('la madre')+', '+E('el hermano')+', '+E('la hermana')+', '+E('el abuelo')+', '+E('la abuela')+', '+E('el tío')+', '+E('la tía')+', '+E('el primo')+'.','Possessifs : '+E('mi')+' (mon/ma), '+E('tu')+' (ton/ta), '+E('su')+' (son/sa/leur), '+E('nuestro/a')+' (notre). Pluriel : '+E('mis, tus, sus')+'.','La maison : '+E('la cocina')+' (cuisine), '+E('el dormitorio')+' (chambre), '+E('el patio')+' (cour), '+E('el salón')+'.'])+
H('1. Ma famille')+BOX(E('En mi familia somos seis. Mi padre se llama Ousmane, es comerciante. Mi madre es profesora. Tengo dos hermanos y una hermana.'))+
H('2. Les possessifs')+T(['','Singulier','Pluriel'],[['mon/ma, mes',E('mi casa'),E('mis libros')],['ton/ta, tes',E('tu madre'),E('tus amigos')],['son/sa, ses (et leur)',E('su hermano'),E('sus primos')],['notre, nos',E('nuestro barrio')+' / '+E('nuestra casa'),E('nuestros padres')]])+
H('3. La maison')+P(E('Mi casa tiene tres dormitorios, una cocina y un patio grande.')+' On y trouve '+E('la mesa')+' (table), '+E('la silla')+' (chaise), '+E('la cama')+' (lit).')+
X('Traduis : « mes cousins », « notre maison », « sa grand-mère ».',E('mis primos')+', '+E('nuestra casa')+', '+E('su abuela')+'.'),
[['« la hermana » =',['la sœur','le frère','la tante','la mère'],0,'hermana = sœur.'],
['« mes livres » :',['mis libros','mi libros','mis libro','tus libros'],0,'Pluriel → mis.'],
['« el abuelo » =',['le grand-père','l’oncle','le cousin','le père'],0,'abuelo = grand-père.'],
['« notre maison » :',['nuestra casa','nuestro casa','nuestros casa','su casa'],0,'casa est féminin → nuestra.'],
['« la cocina » est :',['la cuisine','la chambre','la cour','le salon'],0,'cocina = cuisine.'],
['« su » peut vouloir dire :',['son, sa ou leur','mon','ton','notre'],0,'su = son/sa/leur.']]);

L(K4,'L’école, l’heure et la journée',
ess(['Les matières : '+E('las matemáticas')+', '+E('el francés')+', '+E('el inglés')+', '+E('la historia')+', '+E('las ciencias')+'.','L’heure : '+E('¿Qué hora es?')+' — '+E('Es la una')+' / '+E('Son las ocho y media')+'.','Verbes de la journée (pronominaux) : '+E('me levanto')+' (je me lève), '+E('me ducho')+', '+E('me acuesto')+' (je me couche).'])+
H('1. Dire l’heure')+T(['Heure','Espagnol'],[['1 h',E('Es la una')],['8 h',E('Son las ocho')],['8 h 15',E('Son las ocho y cuarto')],['8 h 30',E('Son las ocho y media')],['8 h 45',E('Son las nueve menos cuarto')]])+
H('2. Ma journée')+BOX(E('Me levanto a las seis. Desayuno pan y café con leche. Voy al colegio a pie. Las clases empiezan a las ocho. Por la tarde hago los deberes y me acuesto a las diez.'))+
P('Les verbes pronominaux : '+E('levantarse')+' → '+E('me levanto, te levantas, se levanta, nos levantamos, os levantáis, se levantan')+'.')+
X('Dis en espagnol : « Je me lève à 7 h et je vais à l’école à pied ».',E('Me levanto a las siete y voy al colegio a pie.')),
[['« Son las ocho y media » =',['8 h 30','8 h 15','7 h 30','8 h 45'],0,'y media = et demie.'],
['« Il est 1 h » :',['Es la una','Son la una','Es las una','Son las uno'],0,'Pour 1 h on dit es la una.'],
['« Me levanto » =',['Je me lève','Je me couche','Je me lave','Je me promène'],0,'levantarse = se lever.'],
['« las matemáticas » est :',['une matière','un professeur','une classe','un jour'],0,'Les maths.'],
['« 9 h moins le quart » :',['Son las nueve menos cuarto','Son las nueve y cuarto','Son las ocho menos cuarto','Es la nueve menos cuarto'],0,'menos cuarto = moins le quart.'],
['« nosotros » + levantarse :',['nos levantamos','se levantamos','nos levantan','me levantamos'],0,'nos levantamos.']]);

/* =============================== 3e =============================== */
const K3='3e|Espagnol';
L(K3,'Les verbes irréguliers au présent',
ess(['Diphtongue e → ie : '+E('querer')+' → '+E('quiero')+' ; o → ue : '+E('poder')+' → '+E('puedo')+' ; e → i : '+E('pedir')+' → '+E('pido')+'.','La diphtongue ne touche pas nosotros et vosotros : '+E('queremos')+', '+E('podéis')+'.','Irréguliers en -go à la 1re personne : '+E('hacer → hago')+', '+E('tener → tengo')+', '+E('salir → salgo')+', '+E('decir → digo')+'. Et '+E('ir')+' : '+E('voy, vas, va, vamos, vais, van')+'.'])+
T(['','querer (e→ie)','poder (o→ue)','pedir (e→i)'],[[E('yo'),E('quiero'),E('puedo'),E('pido')],[E('tú'),E('quieres'),E('puedes'),E('pides')],[E('él'),E('quiere'),E('puede'),E('pide')],[E('nosotros'),E('queremos'),E('podemos'),E('pedimos')],[E('vosotros'),E('queréis'),E('podéis'),E('pedís')],[E('ellos'),E('quieren'),E('pueden'),E('piden')]])+
P('Autres verbes à diphtongue : '+E('empezar')+' (commencer), '+E('pensar')+', '+E('dormir')+' ('+E('duermo')+'), '+E('volver')+' ('+E('vuelvo')+'), '+E('jugar')+' ('+E('juego')+').')+
X('Conjugue : « dormir » (yo), « empezar » (nosotros), « ir » (ellos).',E('duermo')+', '+E('empezamos')+' (pas de diphtongue), '+E('van')+'.'),
[['« poder » avec yo :',['puedo','podo','pudo','puedemos'],0,'o → ue.'],
['« querer » avec nosotros :',['queremos','quieremos','quiero','quieren'],0,'Pas de diphtongue avec nosotros.'],
['« hacer » avec yo :',['hago','haco','hace','hizo'],0,'Irrégulier en -go.'],
['« ir » avec nosotros :',['vamos','imos','vais','van'],0,'ir : voy, vas, va, vamos…'],
['« jugar » avec ella :',['juega','juga','jugue','jueja'],0,'u → ue : juega.'],
['« pedir » avec ellos :',['piden','peden','pedimos','pidan'],0,'e → i : piden.']]);

L(K3,'Exprimer ses goûts : gustar',
ess([E('gustar')+' s’accorde avec la chose aimée : '+E('Me gusta el fútbol')+' / '+E('Me gustan los libros')+'.','Pronoms : '+E('me, te, le, nos, os, les')+'.','Pour insister : '+E('A mí me gusta…')+' ; pour la négation : '+E('No me gusta…')+'.'])+
T(['Pronom','+ singulier','+ pluriel'],[['(à moi)',E('me gusta'),E('me gustan')],['(à toi)',E('te gusta'),E('te gustan')],['(à lui/elle)',E('le gusta'),E('le gustan')],['(à nous)',E('nos gusta'),E('nos gustan')],['(à eux)',E('les gusta'),E('les gustan')]])+
W('On ne dit pas « yo gusto el fútbol ». La phrase se construit comme « le football me plaît » : '+E('Me gusta el fútbol')+'.')+
P('Même construction : '+E('encantar')+' (adorer) → '+E('Me encanta la música')+' ; '+E('interesar')+' → '+E('Me interesan las ciencias')+'.')+
X('Traduis : « J’aime les mangues », « Ma sœur aime danser ».',E('Me gustan los mangos.')+' '+E('A mi hermana le gusta bailar.')+' (avec un verbe → gusta).'),
[['« J’aime le riz » :',['Me gusta el arroz','Me gustan el arroz','Yo gusto el arroz','Te gusta el arroz'],0,'Un seul objet → gusta.'],
['« Nous aimons les films » :',['Nos gustan las películas','Nos gusta las películas','Nosotros gustamos las películas','Les gustan las películas'],0,'Pluriel → gustan ; à nous → nos.'],
['« Te gusta » veut dire :',['tu aimes','j’aime','il aime','nous aimons'],0,'te = à toi.'],
['Avec un infinitif (« aimer lire ») on dit :',['me gusta leer','me gustan leer','me gusto leer','yo gusta leer'],0,'Infinitif → singulier.'],
['« Me encanta » veut dire :',['j’adore','je déteste','je veux','je peux'],0,'encantar = adorer.'],
['« A ellos … el baloncesto » :',['les gusta','le gusta','les gustan','nos gusta'],0,'à eux → les ; objet singulier → gusta.']]);

L(K3,'Le passé composé (pretérito perfecto)',
ess(['Formation : '+E('haber')+' au présent + participe passé : '+E('he hablado')+' (j’ai parlé).','Participe : -ar → <b>-ado</b>, -er/-ir → <b>-ido</b> : '+E('comido')+', '+E('vivido')+'.','On l’utilise pour un passé récent, lié au présent : '+E('hoy')+', '+E('esta semana')+', '+E('este año')+', '+E('ya')+' (déjà).'])+
T(['haber','+ participe'],[[E('he'),E('hablado')],[E('has'),E('comido')],[E('ha'),E('vivido')],[E('hemos'),E('estudiado')],[E('habéis'),E('bebido')],[E('han'),E('salido')]])+
H('Participes irréguliers')+P(E('hacer → hecho')+', '+E('decir → dicho')+', '+E('ver → visto')+', '+E('escribir → escrito')+', '+E('poner → puesto')+', '+E('volver → vuelto')+', '+E('abrir → abierto')+'.')+
W('En espagnol, on utilise toujours <b>haber</b> (jamais ser) : '+E('He ido al mercado')+' = Je suis allé au marché.')+
X('Traduis : « Aujourd’hui j’ai fait mes devoirs ».',E('Hoy he hecho mis deberes.')),
[['« J’ai mangé » :',['He comido','Soy comido','He comado','Tengo comido'],0,'haber + participe en -ido.'],
['Le participe de « hacer » :',['hecho','hacido','hizo','haciendo'],0,'Irrégulier : hecho.'],
['« Nosotros … (estudiar) » :',['hemos estudiado','habemos estudiado','hemos estudiando','somos estudiado'],0,'hemos + estudiado.'],
['« Je suis allé » se dit :',['He ido','Soy ido','Estoy ido','He iba'],0,'Toujours haber.'],
['Le participe de « escribir » :',['escrito','escribido','escribió','escribiendo'],0,'Irrégulier : escrito.'],
['Le passé composé s’emploie avec :',['hoy, esta semana, ya','ayer, el año pasado','mañana','siempre au futur'],0,'Passé récent lié au présent.']]);

L(K3,'Le passé simple (pretérito indefinido)',
ess(['Action terminée à un moment précis du passé : '+E('ayer')+' (hier), '+E('el año pasado')+', '+E('en 1960')+'.','-ar : '+E('hablé, hablaste, habló, hablamos, hablasteis, hablaron')+'.','-er/-ir : '+E('comí, comiste, comió, comimos, comisteis, comieron')+'.'])+
T(['','hablar','comer / vivir'],[[E('yo'),E('hablé'),E('comí')],[E('tú'),E('hablaste'),E('comiste')],[E('él'),E('habló'),E('comió')],[E('nosotros'),E('hablamos'),E('comimos')],[E('vosotros'),E('hablasteis'),E('comisteis')],[E('ellos'),E('hablaron'),E('comieron')]])+
H('Irréguliers très fréquents')+T(['Infinitif','yo','él'],[[E('ser / ir'),E('fui'),E('fue')],[E('hacer'),E('hice'),E('hizo')],[E('tener'),E('tuve'),E('tuvo')],[E('estar'),E('estuve'),E('estuvo')],[E('poder'),E('pude'),E('pudo')],[E('decir'),E('dije'),E('dijo')]])+
BOX(E('Senegal fue independiente en 1960.')+' '+E('Ayer fui al mercado con mi madre y compramos pescado.'))+
X('Mets au passé simple : « Ellos viven en Saint-Louis » (en 2020).',E('En 2020 vivieron en Saint-Louis.')),
[['« yo » + hablar (passé simple) :',['hablé','hablí','habló','hablaba'],0,'-ar → -é.'],
['« ella » + comer :',['comió','comé','comía','comiste'],0,'-er → -ió.'],
['« Je suis allé » (hier) :',['fui','fue','iba','he ido'],0,'ir → fui.'],
['« él » + hacer :',['hizo','hació','hice','haciò'],0,'Irrégulier : hizo.'],
['« ellos » + vivir :',['vivieron','vivaron','vivimos','vivían'],0,'-ir → -ieron.'],
['On emploie l’indefinido avec :',['ayer, el año pasado','hoy, ya','mañana','ahora'],0,'Passé terminé et daté.']]);

L(K3,'Le futur et « ir a + infinitif »',
ess(['Futur proche : '+E('ir a')+' + infinitif : '+E('Voy a estudiar')+' (je vais étudier).','Futur simple : infinitif + '+E('-é, -ás, -á, -emos, -éis, -án')+' : '+E('hablaré')+'.','Irréguliers : '+E('tener → tendré')+', '+E('hacer → haré')+', '+E('poder → podré')+', '+E('decir → diré')+', '+E('salir → saldré')+'.'])+
T(['','hablar','vivir'],[[E('yo'),E('hablaré'),E('viviré')],[E('tú'),E('hablarás'),E('vivirás')],[E('él'),E('hablará'),E('vivirá')],[E('nosotros'),E('hablaremos'),E('viviremos')],[E('vosotros'),E('hablaréis'),E('viviréis')],[E('ellos'),E('hablarán'),E('vivirán')]])+
BOX(E('Mañana voy a jugar al fútbol.')+' '+E('El año que viene estudiaré en el liceo.')+' '+E('De mayor seré médico.')+' (Plus tard je serai médecin.)')+
X('Dis ce que tu feras après le BFEM (2 phrases).','Exemple : '+E('Después del BFEM, iré al liceo. Estudiaré mucho para ser ingeniero.')),
[['« Je vais étudier » :',['Voy a estudiar','Voy estudiar','Iré a estudiar','Voy a estudio'],0,'ir a + infinitif.'],
['« nosotros » + hablar (futur) :',['hablaremos','hablamos','hablaréis','hablarán'],0,'-emos.'],
['Futur de « tener » (yo) :',['tendré','teneré','tenré','tuve'],0,'Irrégulier : tendré.'],
['« ella » + vivir (futur) :',['vivirá','vivirás','vivió','vive'],0,'-á.'],
['Futur de « hacer » (yo) :',['haré','haceré','hice','hago'],0,'Irrégulier : haré.'],
['« Mañana » veut dire :',['demain','hier','aujourd’hui','ce soir'],0,'mañana = demain.']]);

L(K3,'L’obligation et le conseil',
ess(['Obligation personnelle : '+E('tener que')+' + infinitif : '+E('Tengo que estudiar')+'.','Obligation générale : '+E('hay que')+' + infinitif : '+E('Hay que respetar a los mayores')+'.',E('deber')+' (devoir) : '+E('Debes dormir más')+' ; le conseil : '+E('Es necesario')+', '+E('Es importante')+' + infinitif.'])+
T(['Expression','Exemple','Sens'],[[E('tener que'),E('Tienes que hacer los deberes'),'Tu dois faire tes devoirs'],[E('hay que'),E('Hay que proteger la naturaleza'),'Il faut protéger la nature'],[E('deber'),E('Debemos llegar a tiempo'),'Nous devons arriver à l’heure'],[E('es importante'),E('Es importante beber agua'),'Il est important de boire de l’eau']])+
H('L’impératif (tú) des verbes réguliers')+P('On prend la forme « él » du présent : '+E('¡Habla!')+', '+E('¡Come!')+', '+E('¡Escribe!')+'. Irréguliers : '+E('ven')+' (viens), '+E('haz')+' (fais), '+E('ten')+', '+E('pon')+', '+E('sal')+', '+E('di')+'.')+
X('Donne 2 règles pour protéger l’environnement avec « hay que ».',E('Hay que plantar árboles.')+' '+E('Hay que reciclar el plástico.')),
[['« Il faut travailler » (en général) :',['Hay que trabajar','Tengo que trabajar','Hay trabajar','Es que trabajar'],0,'Obligation générale → hay que.'],
['« Je dois partir » :',['Tengo que salir','Hay que salir','Tengo salir','Soy que salir'],0,'Obligation personnelle → tener que.'],
['Impératif de « comer » (tú) :',['¡Come!','¡Comes!','¡Comer!','¡Coma!'],0,'Forme él du présent.'],
['Impératif de « venir » (tú) :',['¡Ven!','¡Viene!','¡Vene!','¡Venir!'],0,'Irrégulier : ven.'],
['« Debemos » veut dire :',['nous devons','nous pouvons','nous voulons','nous allons'],0,'deber = devoir.'],
['« Es importante dormir » =',['Il est important de dormir','Je dois dormir','Il faut manger','C’est l’heure de dormir'],0,'Conseil général.']]);

L(K3,'Comparer et décrire (personnes, ville, transports)',
ess(['Comparatifs : '+E('más … que')+' (plus que), '+E('menos … que')+' (moins que), '+E('tan … como')+' (aussi que).','Irréguliers : '+E('mejor')+' (meilleur), '+E('peor')+' (pire), '+E('mayor')+' (plus âgé), '+E('menor')+'.','Superlatif : '+E('el/la más … de')+' ; absolu : '+E('-ísimo')+' ('+E('grandísimo')+').'])+
H('1. Comparer')+BOX(E('Dakar es más grande que Thiès.')+' '+E('El tren es más rápido que el autobús.')+' '+E('Mi hermano es tan alto como mi padre.')+' '+E('El Lac Rose es el lago más famoso de Senegal.'))+
H('2. Décrire une personne')+P(E('Es alto / bajo')+' (grand / petit), '+E('delgado')+' (mince), '+E('simpático')+' (sympathique), '+E('trabajador')+' (travailleur). '+E('Tiene los ojos negros y el pelo corto')+'.')+
H('3. La ville et les transports')+P(E('el mercado')+' (marché), '+E('la mezquita')+' (mosquée), '+E('el hospital')+', '+E('la playa')+' (plage). Transports : '+E('el autobús')+', '+E('el taxi')+', '+E('el coche')+' (voiture), '+E('el tren')+', '+E('en moto')+', '+E('a pie')+'.')+
X('Compare la ville et le village en 2 phrases.','Exemple : '+E('La ciudad es más ruidosa que el pueblo.')+' '+E('El pueblo es más tranquilo que la ciudad.')),
[['« plus grand que » :',['más grande que','más grande como','tan grande que','mucho grande que'],0,'más … que.'],
['« aussi rapide que » :',['tan rápido como','tan rápido que','más rápido como','como rápido que'],0,'tan … como.'],
['« meilleur » se dit :',['mejor','más bueno','bueno más','mayor'],0,'Comparatif irrégulier.'],
['« el coche » =',['la voiture','le car','le train','le vélo'],0,'coche = voiture.'],
['« à pied » :',['a pie','en pie','con pie','por pie'],0,'ir a pie.'],
['« grandísimo » veut dire :',['très très grand','le plus petit','assez grand','plus grand que'],0,'-ísimo = superlatif absolu.']]);

const ch={},ls={},bk={};
for(const k in LV){ch[k]=LV[k].ch;Object.assign(ls,LV[k].ls);bk[k]=LV[k].bk}
C.push({chapters:ch,lessons:ls,bank:bk});
})();
