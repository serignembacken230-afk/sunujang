/* Sunu Jàng — Portugais LV2 (4e et 3e), bases pour débutants. Leçons et quiz rédigés pour Sunu Jàng. */
(function(){
const C=window.SJ_CONTENT=window.SJ_CONTENT||[];
const E=w=>`<span class="say" data-l="pt-PT" role="button" tabindex="0">${w}</span>`;
const ess=a=>`<div class="ess"><b>L’essentiel en 30 secondes</b><ul>${a.map(x=>`<li>${x}</li>`).join('')}</ul></div>`;
const T=(h,rows)=>`<table class="table">${h?`<tr>${h.map(c=>`<th>${c}</th>`).join('')}</tr>`:''}${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const X=(q,a)=>`<div class="exo"><p><b>À toi :</b> ${q}</p><details><summary>Voir la correction</summary><p>${a}</p></details></div>`;
const H=t=>`<h4>${t}</h4>`,P=t=>`<p>${t}</p>`,UL=a=>`<ul>${a.map(x=>`<li>${x}</li>`).join('')}</ul>`,BOX=t=>`<div class="box">${t}</div>`,W=t=>`<div class="warn">${t}</div>`;
const say='<p class="muted" style="font-size:.85rem;margin-top:6px">🔊 Touche un mot en portugais pour l’entendre.</p>';
const LV={};
const GO={"Les verbes irréguliers au présent": ["Conjuguer ir, fazer, poder, querer", "Parler au futur proche : vou estudar", "Les verbes dizer, ver et dar"], "Exprimer ses goûts : gostar de": ["Dire ce que tu aimes : gosto de…", "Les contractions do / da", "Dire ce que tu n’aimes pas"], "Le passé (pretérito perfeito)": ["Raconter ce que tu as fait hier", "Les terminaisons -ei, -ou, -aram", "Les irréguliers : fui, fiz, tive"], "Le futur et les projets": ["Parler de tes projets", "Le futur proche : vou + verbe", "Le futur simple : falarei"], "L’obligation et les conseils": ["Dire ce que tu dois faire : tenho de", "Dire ce qu’il faut faire : é preciso", "Donner un ordre : Fala !"], "Comparer et décrire": ["Comparer : mais… do que", "Décrire une personne", "Parler de ta ville et des transports"]};
const L=(K,title,html,qs)=>{const e=LV[K]=LV[K]||{ch:[],ls:{},bk:[]};const i=e.ch.length;e.ch.push(title);e.ls[K+'|'+i]={dur:Math.max(6,Math.round(html.replace(/<[^>]+>/g,'').length/160)),html:(window.LV2FMT?LV2FMT(html,title,'🇵🇹',GO[title]):html)};e.bk.push(...qs)};

/* =============================== 4e =============================== */
const K4='4e|Portugais';
L(K4,'Olá ! Saluer et se présenter',
ess(['Saluer : '+E('Olá!')+', '+E('Bom dia')+' (le matin), '+E('Boa tarde')+' (l’après-midi), '+E('Boa noite')+' (le soir).','Se présenter : '+E('Chamo-me Awa')+' (je m’appelle Awa), '+E('Tenho treze anos')+', '+E('Sou do Senegal')+'.','Le portugais est parlé au Portugal, au Brésil, au Cap-Vert et en Guinée-Bissau, nos voisins.'])+
T(['Portugais','Français'],[[E('Olá!'),'Salut / Bonjour'],[E('Bom dia'),'Bonjour (matin)'],[E('Boa tarde'),'Bonjour (après-midi)'],[E('Boa noite'),'Bonsoir / Bonne nuit'],[E('Como estás?'),'Comment vas-tu ?'],[E('Estou bem, obrigado'),'Je vais bien, merci (dit par un garçon)'],[E('obrigada'),'merci (dit par une fille)'],[E('Adeus'),'Au revoir'],[E('Até amanhã'),'À demain']])+
H('Se présenter')+T(['Question','Réponse'],[[E('Como te chamas?'),E('Chamo-me Moussa.')],[E('Quantos anos tens?'),E('Tenho catorze anos.')],[E('De onde és?'),E('Sou do Senegal. Sou senegalês')+' / '+E('senegalesa')],[E('Onde moras?'),E('Moro em Ziguinchor.')]])+
W('Au Brésil, on dit plutôt '+E('Meu nome é Awa')+' et '+E('você')+' pour « tu ». Les deux sont compris partout.')+
X('Présente-toi en 3 phrases.','Exemple : '+E('Chamo-me Fatou. Tenho treze anos. Moro em Dakar.')),
[['« Boa noite » se dit :',['le soir','le matin','à midi','pour dire merci'],0,'Boa noite = bonsoir.'],
['Une fille dit merci :',['obrigada','obrigado','gracias','grazie'],0,'Le mot s’accorde avec la personne qui parle.'],
['« Quantos anos tens? » =',['Quel âge as-tu ?','Comment t’appelles-tu ?','Où habites-tu ?','D’où viens-tu ?'],0,'anos = ans.'],
['« Je m’appelle Awa » :',['Chamo-me Awa','Sou Awa anos','Tenho Awa','Moro Awa'],0,'chamar-se = s’appeler.'],
['« Até amanhã » =',['À demain','Au revoir','Bonne nuit','À bientôt'],0,'amanhã = demain.'],
['Le portugais est parlé :',['au Cap-Vert et en Guinée-Bissau','seulement au Portugal','en Espagne','au Mali'],0,'Nos voisins lusophones.']]);

L(K4,'L’alphabet et la prononciation',
ess(['Les sons nasaux : '+E('ão')+' ('+E('pão')+', le pain), '+E('õe')+', '+E('ãe')+' ('+E('mãe')+', la mère).',E('nh')+' = gn ('+E('amanhã')+'), '+E('lh')+' = ill ('+E('filho')+', le fils), '+E('ç')+' = s ('+E('praça')+').','Le <b>o</b> final se prononce souvent « ou » et le <b>e</b> final est presque muet : '+E('obrigado')+'.'])+
T(['Écrit','Son','Exemple'],[['ão','« an » nasal + ou',E('não')+' (non), '+E('pão')],['nh','gn',E('vinho')+', '+E('senhor')],['lh','ill (comme « fille »)',E('trabalho')+' (travail)'],['ch','ch',E('chá')+' (thé)'],['j / g (+e, i)','j',E('janela')+', '+E('gente')],['ç','s',E('coração')+' (cœur)'],['r au début / rr','r raclé fort',E('rio')+', '+E('carro')],['s entre voyelles','z',E('casa')]])+
P('Les accents : '+E('á, é, ó')+' (ouvert), '+E('â, ê, ô')+' (fermé), '+E('ã, õ')+' (nasal).')+
X('Comment se prononce « mãe » ?','Comme « main » + i, nasal : la mère.'),
[['« nh » se prononce :',['gn','n','nh anglais','ill'],0,'amanhã.'],
['« lh » dans « filho » se prononce :',['ill','l','li','h'],0,'Comme dans « fille ».'],
['« ç » se prononce :',['s','k','ch','z'],0,'praça = « prassa ».'],
['« não » veut dire :',['non','oui','pain','main'],0,'não = non.'],
['Le tilde (~) indique :',['un son nasal','une voyelle longue','une lettre muette','une question'],0,'ã, õ.'],
['Le « s » entre deux voyelles se prononce :',['z','s','ch','muet'],0,'casa = « caza ».']]);

L(K4,'Les articles, le genre et le pluriel',
ess(['Articles définis : '+E('o')+' (le), '+E('a')+' (la), '+E('os')+', '+E('as')+'. Indéfinis : '+E('um, uma, uns, umas')+'.','Mots en <b>-o</b> souvent masculins ('+E('o livro')+'), en <b>-a</b> souvent féminins ('+E('a casa')+').','Pluriel : <b>-s</b> ('+E('casas')+') ; <b>-ão → -ões</b> ('+E('lição → lições')+') ; <b>-l → -is</b> ('+E('animal → animais')+').'])+
T(['','Masculin','Féminin'],[['le / la',E('o menino'),E('a menina')],['les',E('os meninos'),E('as meninas')],['un / une',E('um livro'),E('uma mesa')]])+
H('Les contractions')+T(['','o','a','os','as'],[[E('de')+' (de)',E('do'),E('da'),E('dos'),E('das')],[E('em')+' (dans)',E('no'),E('na'),E('nos'),E('nas')],[E('a')+' (à)',E('ao'),E('à'),E('aos'),E('às')]])+
BOX(E('Vou à escola.')+' (Je vais à l’école.) '+E('O livro do professor está na mesa.')+' (Le livre du professeur est sur la table.)')+
X('Mets au pluriel : a lição, o animal, a casa.',E('as lições')+', '+E('os animais')+', '+E('as casas')+'.'),
[['« la maison » :',['a casa','o casa','as casa','um casa'],0,'casa est féminin.'],
['Pluriel de « lição » :',['lições','lição','liçãos','liçãs'],0,'-ão → -ões.'],
['« de + o » donne :',['do','de o','da','dos'],0,'Contraction obligatoire.'],
['« na mesa » veut dire :',['sur/dans la table','de la table','à la table','les tables'],0,'em + a = na.'],
['Pluriel de « animal » :',['animais','animals','animales','animaus'],0,'-al → -ais.'],
['« uma » est :',['un article indéfini féminin','un article défini','un pronom','un verbe'],0,'uma = une.']]);

L(K4,'Les nombres, les jours et les mois',
ess(['0 à 10 : '+E('zero, um, dois, três, quatro, cinco, seis, sete, oito, nove, dez')+'.','Dizaines : '+E('vinte')+' (20), '+E('trinta')+', '+E('quarenta')+', '+E('cinquenta')+', '+E('sessenta')+', '+E('setenta')+', '+E('oitenta')+', '+E('noventa')+', '+E('cem')+' (100). On relie avec <b>e</b> : '+E('vinte e um')+'.','Les jours de travail se comptent : '+E('segunda-feira')+' (lundi), '+E('terça-feira')+' (mardi)…'])+
T(['11–15','16–19'],[[E('onze, doze, treze, catorze, quinze'),E('dezasseis, dezassete, dezoito, dezanove')]])+
H('Les jours')+P(E('segunda-feira')+' (lundi), '+E('terça-feira')+' (mardi), '+E('quarta-feira')+' (mercredi), '+E('quinta-feira')+' (jeudi), '+E('sexta-feira')+' (vendredi), '+E('sábado')+', '+E('domingo')+'.')+
H('Les mois')+P(E('janeiro, fevereiro, março, abril, maio, junho, julho, agosto, setembro, outubro, novembro, dezembro')+'.')+
W('Au Brésil, 16 à 19 s’écrivent '+E('dezesseis, dezessete, dezoito, dezenove')+'.')+
X('Écris en lettres : 25, 48, 100.',E('vinte e cinco')+', '+E('quarenta e oito')+', '+E('cem')+'.'),
[['« três » =',['3','13','30','2'],0,'três = 3.'],
['« sexta-feira » est :',['vendredi','samedi','sixième jour','jeudi'],0,'On compte à partir de dimanche.'],
['45 :',['quarenta e cinco','quatro e cinco','quarenta cinco','cinquenta e quatro'],0,'Dizaine + e + unité.'],
['« segunda-feira » est :',['lundi','mardi','dimanche','seconde'],0,'segunda = deuxième jour.'],
['Le mois de « junho » :',['juin','juillet','janvier','août'],0,'junho = juin ; julho = juillet.'],
['100 :',['cem','cento','mil','dez'],0,'cem = 100.']]);

L(K4,'Le présent des verbes réguliers (-ar, -er, -ir)',
ess(['Trois groupes : '+E('falar')+' (parler), '+E('comer')+' (manger), '+E('partir')+' (partir).','On enlève -ar/-er/-ir et on ajoute les terminaisons.',E('você')+' (vous de politesse, ou « tu » au Brésil) se conjugue comme '+E('ele')+'.'])+
T(['Pronom','falar','comer','partir'],[[E('eu'),E('falo'),E('como'),E('parto')],[E('tu'),E('falas'),E('comes'),E('partes')],[E('ele / ela / você'),E('fala'),E('come'),E('parte')],[E('nós'),E('falamos'),E('comemos'),E('partimos')],[E('eles / elas / vocês'),E('falam'),E('comem'),E('partem')]])+
P('Verbes utiles : '+E('estudar')+' (étudier), '+E('trabalhar')+' (travailler), '+E('morar')+' (habiter), '+E('beber')+' (boire), '+E('aprender')+' (apprendre), '+E('escrever')+' (écrire), '+E('abrir')+' (ouvrir).')+
X('Conjugue « estudar » avec nós et « escrever » avec eles.',E('estudamos')+', '+E('escrevem')+'.'),
[['« eu » + falar :',['falo','falas','fala','falamos'],0,'eu → -o.'],
['« nós » + comer :',['comemos','comimos','comamos','comem'],0,'-er → -emos.'],
['« eles » + partir :',['partem','partam','partimos','partes'],0,'-ir → -em.'],
['« Tu moras » =',['tu habites','je mange','il parle','nous partons'],0,'morar = habiter.'],
['« você » se conjugue comme :',['ele','tu','nós','eu'],0,'3e personne.'],
['« ela escreve » =',['elle écrit','elle lit','elle parle','elle boit'],0,'escrever = écrire.']]);

L(K4,'Ser, estar, ter et há',
ess([E('ser')+' : identité, origine, caractère ('+E('Sou aluno')+').',E('estar')+' : lieu, état passager ('+E('Estou em casa')+', '+E('Estou cansado')+').',E('ter')+' = avoir ; '+E('há')+' = il y a.'])+
T(['','ser','estar','ter'],[[E('eu'),E('sou'),E('estou'),E('tenho')],[E('tu'),E('és'),E('estás'),E('tens')],[E('ele / você'),E('é'),E('está'),E('tem')],[E('nós'),E('somos'),E('estamos'),E('temos')],[E('eles / vocês'),E('são'),E('estão'),E('têm')]])+
BOX(E('Dakar é uma cidade grande.')+' '+E('Dakar fica no Senegal.')+' '+E('Há um mercado no meu bairro.')+' (Il y a un marché dans mon quartier.)')+
X('Complète : Nós … senegaleses. A minha mãe … no mercado. Eu … dois irmãos.',E('somos')+' ; '+E('está')+' ; '+E('tenho')+'.'),
[['« Je suis élève » :',['Sou aluno','Estou aluno','Tenho aluno','Há aluno'],0,'Identité → ser.'],
['« Il est à la maison » :',['Está em casa','É em casa','Tem em casa','Há em casa'],0,'Lieu → estar.'],
['« Il y a » :',['há','é','tem','está'],0,'há = il y a.'],
['« eles » + ser :',['são','sou','é','somos'],0,'eles são.'],
['« tu » + ter :',['tens','tem','tenho','temos'],0,'tu tens.'],
['« Je suis fatigué » (maintenant) :',['Estou cansado','Sou cansado','Tenho cansado','Há cansado'],0,'État passager → estar.']]);

L(K4,'La famille, la maison et les possessifs',
ess(['Famille : '+E('o pai')+', '+E('a mãe')+', '+E('o irmão')+', '+E('a irmã')+', '+E('o avô')+', '+E('a avó')+', '+E('o tio')+', '+E('a tia')+', '+E('o primo')+'.','Possessifs (avec l’article au Portugal) : '+E('o meu livro')+', '+E('a minha casa')+', '+E('o teu')+', '+E('a tua')+', '+E('o seu')+', '+E('o nosso')+'.','Maison : '+E('a cozinha')+' (cuisine), '+E('o quarto')+' (chambre), '+E('a sala')+' (salon), '+E('o quintal')+' (cour).'])+
T(['','Masculin','Féminin'],[['mon / ma',E('o meu pai'),E('a minha mãe')],['ton / ta',E('o teu irmão'),E('a tua irmã')],['son / sa',E('o seu tio'),E('a sua tia')],['notre',E('o nosso bairro'),E('a nossa escola')]])+
BOX(E('Na minha família somos sete. O meu pai é comerciante e a minha mãe é professora. Tenho dois irmãos e uma irmã.'))+
X('Traduis : « ma sœur », « nos cousins ».',E('a minha irmã')+', '+E('os nossos primos')+'.'),
[['« a irmã » =',['la sœur','le frère','la mère','la tante'],0,'irmã = sœur.'],
['« ma maison » :',['a minha casa','o meu casa','a meu casa','minha o casa'],0,'casa est féminin.'],
['« o avô » =',['le grand-père','l’oncle','le cousin','le père'],0,'avô = grand-père ; avó = grand-mère.'],
['« a cozinha » =',['la cuisine','la chambre','le salon','la cour'],0,'cozinha = cuisine.'],
['« notre école » :',['a nossa escola','o nosso escola','a nosso escola','nossa o escola'],0,'escola est féminin.'],
['« o quarto » =',['la chambre','le quart','la cuisine','la porte'],0,'quarto = chambre.']]);

L(K4,'L’école, l’heure et la journée',
ess(['Matières : '+E('a matemática')+', '+E('o francês')+', '+E('o inglês')+', '+E('a história')+', '+E('as ciências')+'.','L’heure : '+E('Que horas são?')+' — '+E('É uma hora')+' / '+E('São oito e meia')+'.','Verbes pronominaux : '+E('levanto-me')+' (je me lève), '+E('deito-me')+' (je me couche).'])+
T(['Heure','Portugais'],[['1 h',E('É uma hora')],['8 h',E('São oito horas')],['8 h 15',E('São oito e um quarto')],['8 h 30',E('São oito e meia')],['8 h 45',E('São nove menos um quarto')]])+
BOX(E('Levanto-me às seis. Tomo o pequeno-almoço e vou para a escola a pé. As aulas começam às oito. À tarde faço os trabalhos de casa e deito-me às dez.'))+
X('Dis : « Je me lève à 7 h ».',E('Levanto-me às sete.')),
[['« São oito e meia » =',['8 h 30','8 h 15','7 h 30','8 h 45'],0,'e meia = et demie.'],
['« Il est 1 h » :',['É uma hora','São uma hora','É um hora','São um'],0,'É uma hora.'],
['« Levanto-me » =',['je me lève','je me couche','je me lave','je pars'],0,'levantar-se = se lever.'],
['« a matemática » est :',['une matière','un jour','une heure','un professeur'],0,'Les maths.'],
['« às dez » =',['à 10 h','à 2 h','10 fois','dix ans'],0,'às = à (heure).'],
['« as aulas » =',['les cours','les élèves','les salles','les livres'],0,'aula = cours.']]);

/* =============================== 3e =============================== */
const K3='3e|Portugais';
L(K3,'Les verbes irréguliers au présent',
ess(['Très fréquents : '+E('ir')+' (aller), '+E('fazer')+' (faire), '+E('poder')+' (pouvoir), '+E('querer')+' (vouloir), '+E('dizer')+' (dire), '+E('ver')+' (voir), '+E('dar')+' (donner).','Futur proche : '+E('ir')+' + infinitif : '+E('Vou estudar')+'.'])+
T(['','ir','fazer','poder','querer'],[[E('eu'),E('vou'),E('faço'),E('posso'),E('quero')],[E('tu'),E('vais'),E('fazes'),E('podes'),E('queres')],[E('ele'),E('vai'),E('faz'),E('pode'),E('quer')],[E('nós'),E('vamos'),E('fazemos'),E('podemos'),E('queremos')],[E('eles'),E('vão'),E('fazem'),E('podem'),E('querem')]])+
P(E('dizer')+' → '+E('digo, dizes, diz')+' ; '+E('ver')+' → '+E('vejo, vês, vê')+' ; '+E('dar')+' → '+E('dou, dás, dá')+'.')+
X('Conjugue : ir (eles), fazer (eu), poder (nós).',E('vão')+', '+E('faço')+', '+E('podemos')+'.'),
[['« eu » + fazer :',['faço','fazo','faz','fiz'],0,'Irrégulier.'],
['« nós » + ir :',['vamos','imos','vão','vou'],0,'ir : vou, vais, vai, vamos, vão.'],
['« eu » + poder :',['posso','podo','pode','pude'],0,'Irrégulier.'],
['« Vou estudar » =',['Je vais étudier','J’ai étudié','J’étudie','Il va étudier'],0,'ir + infinitif.'],
['« eles » + querer :',['querem','quiseram','queremos','quer'],0,'Présent : querem.'],
['« eu » + ver :',['vejo','vo','vi','vês'],0,'ver → vejo.']]);

L(K3,'Exprimer ses goûts : gostar de',
ess([E('gostar de')+' + nom ou infinitif : '+E('Gosto de futebol')+', '+E('Gosto de ler')+'.','Contractions : '+E('gosto do arroz')+' (de + o), '+E('gosto da música')+' (de + a).','Négation : '+E('Não gosto de…')+'. Adorer : '+E('adorar')+'.'])+
T(['Pronom','gostar'],[[E('eu'),E('gosto')],[E('tu'),E('gostas')],[E('ele / você'),E('gosta')],[E('nós'),E('gostamos')],[E('eles'),E('gostam')]])+
W('Contrairement à l’espagnol, le sujet est la personne qui aime : '+E('Eu gosto de mangas')+' (j’aime les mangues).')+
X('Traduis : « Ma sœur aime danser ».',E('A minha irmã gosta de dançar.')),
[['« J’aime le football » :',['Gosto de futebol','Gosto futebol','Me gusta futebol','Gosto o futebol'],0,'gostar de.'],
['« Nous aimons la musique » :',['Gostamos da música','Gostamos a música','Gosta da música','Gostam de música'],0,'de + a = da.'],
['« Não gosto » =',['je n’aime pas','j’adore','j’aime beaucoup','tu n’aimes pas'],0,'não = ne… pas.'],
['« adorar » =',['adorer','détester','aimer un peu','dormir'],0,'Adorar = adorer.'],
['« Ils aiment lire » :',['Gostam de ler','Gostam ler','Gosta de ler','Gostamos de ler'],0,'eles gostam de + infinitif.'],
['« gosto do arroz » : « do » =',['de + o','de + a','em + o','a + o'],0,'Contraction.']]);

L(K3,'Le passé (pretérito perfeito)',
ess(['Action terminée : '+E('ontem')+' (hier), '+E('no ano passado')+'.','-ar : '+E('falei, falaste, falou, falámos, falaram')+' ; -er : '+E('comi, comeste, comeu, comemos, comeram')+' ; -ir : '+E('parti, partiste, partiu, partimos, partiram')+'.','Irréguliers : '+E('ser/ir → fui, foi')+', '+E('fazer → fiz, fez')+', '+E('ter → tive, teve')+', '+E('estar → estive')+'.'])+
T(['','falar','comer','partir'],[[E('eu'),E('falei'),E('comi'),E('parti')],[E('tu'),E('falaste'),E('comeste'),E('partiste')],[E('ele'),E('falou'),E('comeu'),E('partiu')],[E('nós'),E('falámos'),E('comemos'),E('partimos')],[E('eles'),E('falaram'),E('comeram'),E('partiram')]])+
BOX(E('Ontem fui ao mercado com a minha mãe e comprámos peixe.')+' '+E('O Senegal tornou-se independente em 1960.'))+
X('Mets au passé : « Eu estudo muito » (ontem).',E('Ontem estudei muito.')),
[['« eu » + falar (passé) :',['falei','falo','falou','falava'],0,'-ar → -ei.'],
['« ele » + comer (passé) :',['comeu','comi','come','comia'],0,'-er → -eu.'],
['« Je suis allé » :',['fui','foi','vou','ia'],0,'ir → fui.'],
['« ele » + fazer (passé) :',['fez','fiz','faz','fazeu'],0,'Irrégulier.'],
['« eles » + partir (passé) :',['partiram','partem','partimos','partiu'],0,'-ir → -iram.'],
['« ontem » =',['hier','demain','aujourd’hui','toujours'],0,'ontem = hier.']]);

L(K3,'Le futur et les projets',
ess(['Futur proche : '+E('ir')+' + infinitif : '+E('Vou viajar')+' (je vais voyager).','Futur simple : infinitif + '+E('-ei, -ás, -á, -emos, -ão')+' : '+E('falarei')+'.','Irréguliers : '+E('fazer → farei')+', '+E('dizer → direi')+', '+E('trazer → trarei')+'.'])+
T(['','falar'],[[E('eu'),E('falarei')],[E('tu'),E('falarás')],[E('ele'),E('falará')],[E('nós'),E('falaremos')],[E('eles'),E('falarão')]])+
BOX(E('Amanhã vou jogar futebol.')+' '+E('No próximo ano estudarei no liceu.')+' '+E('Quando for grande, serei médico.'))+
X('Écris 2 projets avec « vou + infinitif ».','Exemple : '+E('Vou estudar muito. Vou passar no BFEM.')),
[['« Je vais étudier » :',['Vou estudar','Vou a estudar','Estudarei a','Fui estudar'],0,'ir + infinitif, sans préposition.'],
['« nós » + falar (futur) :',['falaremos','falamos','falámos','falarão'],0,'-emos.'],
['Futur de « fazer » (eu) :',['farei','fazerei','fiz','faço'],0,'Irrégulier.'],
['« amanhã » =',['demain','hier','aujourd’hui','matin'],0,'amanhã = demain.'],
['« eles » + falar (futur) :',['falarão','falaram','falam','falaremos'],0,'-ão.'],
['« No próximo ano » =',['l’année prochaine','l’année dernière','cette année','chaque année'],0,'próximo = prochain.']]);

L(K3,'L’obligation et les conseils',
ess(['Obligation : '+E('ter de')+' (ou '+E('ter que')+') + infinitif : '+E('Tenho de estudar')+'.','Obligation générale : '+E('é preciso')+' / '+E('é necessário')+' + infinitif.',E('dever')+' = devoir : '+E('Deves descansar')+'.'])+
T(['Expression','Exemple','Sens'],[[E('ter de'),E('Tens de fazer os trabalhos'),'Tu dois faire tes devoirs'],[E('é preciso'),E('É preciso proteger a natureza'),'Il faut protéger la nature'],[E('dever'),E('Devemos chegar a horas'),'Nous devons arriver à l’heure']])+
H('L’impératif (tu)')+P('On prend la forme « ele » : '+E('Fala!')+', '+E('Come!')+', '+E('Abre!')+'. Irréguliers : '+E('vai')+' (va), '+E('faz')+' (fais), '+E('vem')+' (viens).')+
X('Donne 2 règles pour l’environnement avec « é preciso ».',E('É preciso plantar árvores.')+' '+E('É preciso não deitar lixo na rua.')),
[['« Je dois partir » :',['Tenho de partir','É preciso partir eu','Tenho partir','Sou de partir'],0,'ter de + infinitif.'],
['« Il faut travailler » :',['É preciso trabalhar','Tenho de trabalhar','Há trabalhar','É trabalhar'],0,'Obligation générale.'],
['Impératif de « comer » (tu) :',['Come!','Comes!','Comer!','Coma!'],0,'Forme ele du présent.'],
['« Devemos » =',['nous devons','nous pouvons','nous voulons','nous allons'],0,'dever = devoir.'],
['« Vem! » =',['Viens !','Va !','Fais !','Mange !'],0,'Impératif de vir.'],
['« É necessário » =',['il est nécessaire','il est impossible','il est facile','il est interdit'],0,'Comme en français.']]);

L(K3,'Comparer et décrire',
ess(['Comparatifs : '+E('mais … do que')+' (plus que), '+E('menos … do que')+', '+E('tão … como')+' (aussi que).','Irréguliers : '+E('melhor')+' (meilleur), '+E('pior')+' (pire), '+E('maior')+' (plus grand), '+E('menor')+'.','Superlatif : '+E('o mais … de')+' ; absolu : '+E('-íssimo')+' ('+E('lindíssimo')+').'])+
BOX(E('Dakar é maior do que Thiès.')+' '+E('O comboio é mais rápido do que o autocarro.')+' '+E('O meu irmão é tão alto como o meu pai.'))+
H('Décrire')+P(E('alto / baixo')+' (grand / petit), '+E('magro')+' (mince), '+E('simpático')+', '+E('trabalhador')+'. '+E('Tem os olhos pretos.')+' Ville : '+E('o mercado')+', '+E('a mesquita')+', '+E('a praia')+'. Transports : '+E('o carro')+', '+E('o autocarro')+' (bus ; au Brésil '+E('o ônibus')+'), '+E('a pé')+'.')+
X('Compare la ville et le village.','Exemple : '+E('A cidade é mais barulhenta do que a aldeia.')),
[['« plus grand que » :',['maior do que','mais grande que','tão grande como','maior como'],0,'grande → maior.'],
['« aussi … que » :',['tão … como','mais … do que','menos … que','tão … que'],0,'Comparatif d’égalité.'],
['« melhor » =',['meilleur','pire','plus petit','plus grand'],0,'bom → melhor.'],
['« a pé » =',['à pied','en voiture','en bus','à vélo'],0,'Comme en espagnol.'],
['« a praia » =',['la plage','la place','la mosquée','la rue'],0,'praia = plage.'],
['« lindíssimo » =',['très très beau','plus beau','moins beau','beau'],0,'-íssimo = superlatif absolu.']]);

const ch={},ls={},bk={};
for(const k in LV){ch[k]=LV[k].ch;Object.assign(ls,LV[k].ls);bk[k]=LV[k].bk}
C.push({chapters:ch,lessons:ls,bank:bk});
})();
