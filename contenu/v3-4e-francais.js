/* Sunu Jàng — 4e Français : 15 leçons complètes (format cartes) + questions de quiz, rédigées pour Sunu Jàng. */
(function(){
const K='4e|Français';
const D={override:true,chapters:{},lessons:{}};
const ess=a=>`<div class="ess"><b>L’essentiel</b><ul>${a.map(x=>`<li>${x}</li>`).join('')}</ul></div>`;
const T=(h,rows)=>`<table class="table">${h?`<tr>${h.map(c=>`<th>${c}</th>`).join('')}</tr>`:''}${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const X=(q,a)=>`<div class="exo"><p><b>À toi :</b> ${q}</p><details><summary>Voir la correction</summary><p>${a}</p></details></div>`;
const H=t=>`<h4>${t}</h4>`,P=t=>`<p>${t}</p>`,UL=a=>`<ul>${a.map(x=>`<li>${x}</li>`).join('')}</ul>`;
const BOX=t=>`<div class="box">${t}</div>`,M=t=>`<div class="meth">${t}</div>`,W=t=>`<div class="warn">${t}</div>`;
const L=[
["La phrase complexe : juxtaposition, coordination, subordination",
ess(["Une proposition = un verbe conjugué et ses compléments.","Une phrase complexe contient au moins deux propositions.","Trois façons de les relier : juxtaposer (ponctuation), coordonner (mais, ou, et, donc, or, ni, car), subordonner (qui, que, quand, parce que…)."])+
H("Compter les propositions")+P("Repère d’abord les verbes conjugués : il y a autant de propositions que de verbes conjugués. « Le soleil se lève, les pêcheurs partent en mer. » → 2 verbes, 2 propositions.")+
T(["Liaison","Outil","Exemple"],[["Juxtaposition","virgule, point-virgule, deux-points","Il pleut ; nous restons à la maison."],["Coordination","mais, ou, et, donc, or, ni, car","Il pleut, <b>donc</b> nous restons."],["Subordination","conjonction ou pronom relatif","Nous restons <b>parce qu’il pleut</b>."]])+
M("Astuce : « Mais où est donc Ornicar ? » pour retenir les conjonctions de coordination : mais, ou, et, donc, or, ni, car.")+
W("Une subordonnée ne peut pas exister seule : « parce qu’il pleut » n’a pas de sens sans la principale.")+
X("Combien de propositions et quelle liaison ? « Awa range ses cahiers puis elle sort, car l’école commence. »","3 verbes conjugués (range, sort, commence) donc 3 propositions ; elles sont coordonnées par « puis » (adverbe de liaison) et « car ».")+
X("Transforme en phrase avec une subordonnée : « Il était malade. Il n’est pas venu. »","Il n’est pas venu parce qu’il était malade. (ou : Comme il était malade, il n’est pas venu.)")],

["La proposition subordonnée relative",
ess(["Elle complète un nom, appelé antécédent.","Elle commence par un pronom relatif : qui, que, quoi, dont, où, lequel (auquel, duquel…).","Le pronom relatif a une fonction dans la relative."])+
T(["Pronom","Fonction dans la relative","Exemple"],[["qui","sujet","L’élève <b>qui</b> parle est mon voisin."],["que","COD","Le livre <b>que</b> je lis est captivant."],["dont","complément introduit par « de »","Le pays <b>dont</b> je rêve (rêver <i>de</i>)."],["où","complément de lieu ou de temps","Le village <b>où</b> je suis né ; le jour <b>où</b> il est parti."]])+
H("Comment choisir le bon pronom")+UL(["Coupe la phrase en deux : « Je te parle d’un ami. Cet ami habite Thiès. » → « L’ami <b>dont</b> je te parle habite Thiès. »","Si le nom répété est sujet → qui ; COD → que ; après « de » → dont ; lieu ou temps → où."])+
W("Accord : avec « qui », le verbe s’accorde avec l’antécédent : « C’est moi qui <b>suis</b> venu », « C’est toi qui <b>as</b> gagné ».")+
X("Relie avec un pronom relatif : « J’ai lu le roman. Tu m’as prêté ce roman. »","J’ai lu le roman <b>que</b> tu m’as prêté (que = COD de « as prêté »).")+
X("Complète : La maison … nous habitons est grande. Le cahier … j’ai besoin est sur la table.","où ; dont (avoir besoin <i>de</i>).")],

["Les subordonnées complétives et le discours indirect",
ess(["La complétive introduite par « que » est souvent COD du verbe principal : Je pense <b>qu’il viendra</b>.","L’interrogative indirecte (si, qui, quand, pourquoi…) dépend d’un verbe comme demander, savoir, ignorer.","Au discours indirect, on supprime guillemets et tirets, on change les pronoms et souvent les temps."])+
H("Discours direct → indirect")+T(["Direct","Indirect"],[["Il dit : « Je suis fatigué. »","Il dit <b>qu’il est</b> fatigué."],["Elle demande : « Viens-tu ? »","Elle demande <b>si je viens</b>."],["Il demande : « Où vas-tu ? »","Il demande <b>où je vais</b>."],["Le maître ordonne : « Taisez-vous ! »","Le maître ordonne <b>de nous taire</b>."]])+
H("Concordance des temps (verbe principal au passé)")+UL(["présent → imparfait : Il a dit qu’il <b>était</b> fatigué.","passé composé → plus-que-parfait : Il a dit qu’il <b>avait fini</b>.","futur → conditionnel présent : Il a dit qu’il <b>viendrait</b>.","« aujourd’hui » → « ce jour-là » ; « demain » → « le lendemain »."])+
X("Mets au discours indirect : Moussa a déclaré : « Je partirai demain. »","Moussa a déclaré qu’il partirait le lendemain.")+
X("Mets au discours indirect : La mère demande : « As-tu mangé ? »","La mère demande si j’ai mangé (ou : s’il a mangé, selon la personne à qui elle parle).")],

["Les subordonnées circonstancielles (temps, cause, but, conséquence)",
ess(["Elles jouent le rôle d’un complément circonstanciel de la principale.","Temps, cause et conséquence → indicatif ; but → subjonctif.","« Avant que » et « bien que » sont aussi suivis du subjonctif."])+
T(["Rapport","Conjonctions","Mode","Exemple"],[["Temps","quand, lorsque, dès que, pendant que, avant que*","indicatif (*subjonctif)","<b>Quand la cloche sonne</b>, les élèves sortent."],["Cause","parce que, puisque, comme","indicatif","<b>Comme il pleuvait</b>, le match a été reporté."],["Conséquence","si bien que, de sorte que, si… que","indicatif","Il a couru <b>si vite qu’il</b> est arrivé premier."],["But","pour que, afin que, de peur que","subjonctif","Parle fort <b>pour qu’on t’entende</b>."],["Opposition","bien que, quoique","subjonctif","<b>Bien qu’il soit fatigué</b>, il travaille."]])+
M("Pour trouver le rapport, pose la question : quand ? (temps), pourquoi ? (cause), dans quel but ? (but), avec quel résultat ? (conséquence).")+
X("Donne le rapport exprimé : a) Je me dépêche afin que nous ne soyons pas en retard. b) Il a tant mangé qu’il est malade.","a) but (afin que + subjonctif « soyons ») ; b) conséquence (tant… que + indicatif).")+
X("Conjugue : Bien qu’il (faire) chaud, nous jouons dehors.","Bien qu’il <b>fasse</b> chaud (subjonctif).")],

["La voix active et la voix passive",
ess(["Voix active : le sujet fait l’action. Voix passive : le sujet subit l’action.","Passif = auxiliaire « être » au temps du verbe actif + participe passé accordé avec le sujet.","Le complément d’agent est introduit par « par » (parfois « de »)."])+
T(["Active","Passive"],[["Le chat mange la souris.","La souris <b>est mangée</b> par le chat."],["Le maître a puni les élèves.","Les élèves <b>ont été punis</b> par le maître."],["L’orage détruira la case.","La case <b>sera détruite</b> par l’orage."]])+
H("Méthode de transformation")+UL(["Le COD de la phrase active devient sujet.","Le sujet actif devient complément d’agent (par…).","On garde le temps : on conjugue « être » au temps du verbe actif.","On accorde le participe passé avec le nouveau sujet."])+
W("Seuls les verbes qui ont un COD peuvent passer à la voix passive. « Il dort » ne peut pas se mettre au passif.")+
X("Mets à la voix passive : Les élèves ont planté des arbres.","Des arbres ont été plantés par les élèves.")+
X("Mets à la voix active : La lettre sera envoyée par la directrice.","La directrice enverra la lettre.")],

["L’accord du participe passé",
ess(["Employé seul : il s’accorde comme un adjectif (des portes fermées).","Avec « être » : il s’accorde avec le sujet (Elles sont parties).","Avec « avoir » : pas d’accord avec le sujet ; accord avec le COD seulement s’il est placé avant le verbe."])+
T(["Cas","Exemple","Pourquoi"],[["Avec être","Les filles sont <b>arrivées</b>.","accord avec le sujet « les filles »"],["Avec avoir, COD après","Elle a <b>mangé</b> les mangues.","COD après le verbe : pas d’accord"],["Avec avoir, COD avant","Les mangues qu’elle a <b>mangées</b>…","COD « que » (= les mangues) placé avant"],["Avec avoir, pronom COD","Ces lettres, je les ai <b>lues</b>.","« les » = ces lettres, placé avant"]])+
M("Pour trouver le COD, pose la question « quoi ? » ou « qui ? » après le verbe : Elle a mangé quoi ? → les mangues.")+
X("Accorde : Les robes que ma sœur a (acheté) sont belles.","achetées : COD « que » (= les robes, féminin pluriel) placé avant le verbe.")+
X("Accorde : Mes cousines sont (venu) hier ; elles ont (apporté) des fruits.","venues (avec être, accord avec « mes cousines ») ; apporté (avec avoir, COD « des fruits » après).")],

["Les modes et les temps de l’indicatif",
ess(["Modes personnels : indicatif, subjonctif, conditionnel, impératif. Modes impersonnels : infinitif, participe, gérondif.","Dans un récit au passé : imparfait pour le décor et les actions qui durent ; passé simple pour les actions principales.","Plus-que-parfait = action antérieure à une autre action passée."])+
T(["Temps","Emploi","Exemple"],[["Imparfait","description, habitude, action en cours","Le soleil <b>brillait</b>, les enfants <b>jouaient</b>."],["Passé simple","action brève, ponctuelle","Soudain, un cri <b>retentit</b>."],["Plus-que-parfait","antériorité dans le passé","Il <b>avait</b> déjà <b>mangé</b> quand nous arrivâmes."],["Futur simple","action à venir","Nous <b>partirons</b> demain."]])+
H("Terminaisons du passé simple")+UL(["Verbes en -er : -ai, -as, -a, -âmes, -âtes, -èrent (il chanta).","Verbes en -ir/-re : -is, -is, -it, -îmes, -îtes, -irent (il finit, il prit).","Certains verbes en -us : il fut, il eut, il put, il voulut."])+
X("Conjugue au passé simple, 3e personne du singulier : marcher, finir, prendre, être, avoir.","il marcha, il finit, il prit, il fut, il eut.")+
X("Imparfait ou passé simple ? « Il (pleuvoir) depuis le matin quand le tonnerre (gronder). »","Il <b>pleuvait</b> (action qui dure, décor) quand le tonnerre <b>gronda</b> (action brève).")],

["Le conditionnel et le subjonctif",
ess(["Conditionnel présent = radical du futur + terminaisons de l’imparfait : je chanterais, nous finirions.","Il exprime l’hypothèse, la politesse, le souhait, le futur dans le passé.","Subjonctif présent : après « il faut que », « vouloir que », « pour que », « bien que » ; terminaisons -e, -es, -e, -ions, -iez, -ent."])+
H("Le conditionnel")+UL(["Hypothèse : Si j’avais de l’argent, j’<b>achèterais</b> un vélo. (si + imparfait → conditionnel)","Politesse : Je <b>voudrais</b> un renseignement.","Information non vérifiée : Le ministre <b>serait</b> à Dakar."])+
W("Ne confonds pas futur et conditionnel : je chanterai (futur, sûr) / je chanterais (conditionnel, avec un « s »). Astuce : remplace par « il » : il chantera / il chanterait.")+
H("Le subjonctif : verbes à retenir")+T(["Infinitif","Subjonctif (que je…)","(que nous…)"],[["être","sois","soyons"],["avoir","aie","ayons"],["aller","aille","allions"],["faire","fasse","fassions"],["pouvoir","puisse","puissions"],["savoir","sache","sachions"]])+
X("Complète : Si tu travaillais mieux, tu (réussir).","tu <b>réussirais</b> (si + imparfait → conditionnel présent).")+
X("Complète : Il faut que nous (faire) nos devoirs et que tu (être) à l’heure.","que nous <b>fassions</b> ; que tu <b>sois</b>.")],

["Le vocabulaire : formation des mots et champ lexical",
ess(["Un mot peut être formé d’un radical + préfixe (avant) et/ou suffixe (après).","Une famille de mots = mots construits sur le même radical (terre, terrain, enterrer, atterrir).","Un champ lexical = ensemble de mots qui se rapportent à un même thème."])+
T(["Élément","Sens","Exemples"],[["in-, im-, il-, ir-","contraire","inutile, impossible, illisible, irréel"],["re-, ré-","de nouveau","refaire, réécrire"],["-able","qui peut être","lavable, mangeable"],["-ment (adverbe)","manière","rapidement, doucement"],["-eur, -eure","qui fait l’action","chanteur, danseur"]])+
H("Synonymes et antonymes")+UL(["Synonymes : mots de sens proche (content / joyeux).","Antonymes : mots de sens contraire (riche / pauvre).","Homonymes : même prononciation, sens différent (mer / mère / maire)."])+
M("Dans un texte, repérer un champ lexical aide à trouver le thème : « vagues, pirogue, filet, marée, pêcheur » → la mer et la pêche.")+
X("Donne trois mots de la famille de « dent ».","dentiste, dentaire, édenté (ou dentition, dentifrice).")+
X("Relève le champ lexical dominant : « La classe était silencieuse ; le maître écrivait au tableau ; les élèves recopiaient la leçon dans leurs cahiers. »","Le champ lexical de l’école : classe, maître, tableau, élèves, leçon, cahiers.")],

["Les figures de style",
ess(["Comparaison : rapproche deux éléments avec un outil (comme, tel, pareil à, ressembler).","Métaphore : rapprochement sans outil de comparaison.","Personnification : on prête des traits humains à une chose ou un animal. Hyperbole : exagération. Antithèse : opposition de deux idées."])+
T(["Figure","Exemple","Effet"],[["Comparaison","Ses yeux brillent <b>comme</b> des étoiles.","rendre une image concrète"],["Métaphore","Ses yeux sont des étoiles.","image plus forte, plus directe"],["Personnification","Le vent <b>chante</b> dans les filaos.","rendre la nature vivante"],["Hyperbole","Je meurs de faim !","insister, amplifier"],["Antithèse","Il est petit par la taille, grand par le cœur.","mettre en valeur un contraste"],["Anaphore","Femme nue, femme noire… (répétition en début de vers)","créer un rythme, insister"]])+
M("À l’examen, ne te contente pas de nommer la figure : explique son effet. « La personnification du vent rend le paysage vivant et presque humain. »")+
X("Identifie la figure : « La ville dort sous la lune. »","Personnification : on prête à la ville une action humaine (dormir).")+
X("Comparaison ou métaphore ? a) Cet enfant est un lion. b) Il est courageux comme un lion.","a) métaphore (pas d’outil de comparaison) ; b) comparaison (outil « comme »).")],

["Le texte narratif : le récit",
ess(["Le narrateur raconte ; il peut être personnage (« je ») ou extérieur (« il »).","Schéma narratif : situation initiale, élément perturbateur, péripéties, dénouement, situation finale.","Point de vue : interne (on voit par les yeux d’un personnage), externe (on voit de l’extérieur), omniscient (le narrateur sait tout)."])+
H("Le schéma narratif")+T(["Étape","Rôle","Temps souvent utilisé"],[["Situation initiale","présente les personnages, le lieu, le moment","imparfait"],["Élément perturbateur","un événement change tout (« Un jour, soudain… »)","passé simple"],["Péripéties","actions et obstacles","passé simple"],["Dénouement","l’événement qui résout le problème","passé simple"],["Situation finale","nouvel équilibre","imparfait ou présent"]])+
M("Pour écrire un récit : prépare d’abord ton schéma en 5 lignes, choisis ton narrateur, utilise des connecteurs de temps (d’abord, puis, soudain, enfin) et décris les sentiments des personnages.")+
X("Dans « Je marchais seul quand j’entendis un bruit », qui est le narrateur et quel est le point de vue ?","Narrateur-personnage (« je ») ; point de vue interne.")+
X("Quel est le rôle de l’élément perturbateur ?","Il rompt l’équilibre de la situation initiale et lance l’histoire (les actions et péripéties).")],

["La description et le portrait",
ess(["Décrire, c’est faire voir un lieu, un objet ou une personne.","Une bonne description suit un ordre (de loin à près, de haut en bas, de gauche à droite).","Le portrait peut être physique (apparence) et moral (caractère, qualités, défauts)."])+
H("Les outils de la description")+UL(["Adjectifs qualificatifs précis : une case <b>ronde</b> au toit de paille <b>dorée</b>.","Indicateurs de lieu : au premier plan, au loin, à gauche, au-dessus.","Les cinq sens : ce qu’on voit, entend, sent, touche, goûte.","Figures de style : comparaisons, métaphores."])+
T(["Portrait physique","Portrait moral"],[["taille, visage, yeux, cheveux, vêtements, démarche","caractère, qualités, défauts, habitudes"],["« Grand et mince, il portait un boubou bleu. »","« Généreux et patient, il aidait chacun. »"]])+
M("Un portrait réussi mêle les deux : un détail physique peut révéler le caractère (« ses mains calleuses montraient un homme travailleur »).")+
X("Écris deux phrases de portrait (une physique, une morale) de ton meilleur ami.","Exemple : Mon ami Ibrahima est petit, avec un visage rond et un sourire qui ne le quitte jamais. Il est joyeux et toujours prêt à rendre service.")+
X("Quel temps utilise-t-on surtout pour décrire dans un récit au passé ?","L’imparfait (temps de la description et du décor).")],

["Le texte argumentatif",
ess(["Argumenter, c’est défendre une opinion (la thèse) pour convaincre.","Une thèse s’appuie sur des arguments ; chaque argument est illustré par un exemple.","Les connecteurs logiques organisent le raisonnement."])+
T(["Élément","Définition","Exemple"],[["Thème","le sujet dont on parle","le téléphone portable à l’école"],["Thèse","l’opinion défendue","Le portable doit être interdit en classe."],["Argument","la raison qui soutient la thèse","Il détourne l’attention des élèves."],["Exemple","un fait concret qui illustre","Un élève qui joue en classe ne suit pas le cours."]])+
H("Connecteurs logiques")+UL(["Ajout : d’abord, ensuite, de plus, enfin.","Cause : car, parce que, en effet.","Conséquence : donc, ainsi, c’est pourquoi.","Opposition : mais, cependant, pourtant, en revanche.","Conclusion : en somme, en définitive, pour conclure."])+
M("Plan simple pour un paragraphe argumentatif : 1) annonce ton argument ; 2) explique-le ; 3) donne un exemple ; 4) fais le lien avec la thèse.")+
X("Trouve un argument et un exemple pour la thèse : « La lecture est utile aux élèves. »","Argument : elle enrichit le vocabulaire et améliore l’expression écrite. Exemple : un élève qui lit régulièrement fait moins de fautes et trouve plus facilement ses mots en rédaction.")+
X("Quel connecteur exprime l’opposition : donc, cependant, de plus, car ?","« cependant ».")],

["Le théâtre",
ess(["Une pièce de théâtre est écrite pour être jouée : dialogues et didascalies.","Elle est divisée en actes, eux-mêmes divisés en scènes.","Comédie (faire rire, fin heureuse) / tragédie (destin, fin malheureuse) / drame (mélange)."])+
T(["Terme","Définition"],[["Réplique","ce que dit un personnage quand il prend la parole"],["Tirade","longue réplique"],["Monologue","personnage seul sur scène qui parle"],["Aparté","phrase dite pour le public, que les autres personnages ne sont pas censés entendre"],["Didascalie","indication de mise en scène (en italique) : gestes, ton, décor"],["Scène d’exposition","première scène : présente les personnages et la situation"]])+
H("Le théâtre africain")+P("Des auteurs comme Bernard Dadié (Côte d’Ivoire), Cheik Aliou Ndao (Sénégal, <i>L’Exil d’Albouri</i>) ou Guillaume Oyono Mbia (Cameroun, <i>Trois prétendants… un mari</i>) ont fait du théâtre un moyen de parler de l’histoire, des traditions et de la société.")+
X("Qu’est-ce qu’une didascalie ? Donne un exemple.","Une indication de mise en scène écrite par l’auteur, souvent en italique. Exemple : <i>(Il entre en courant, essoufflé.)</i>")+
X("Quelle différence entre monologue et aparté ?","Dans le monologue, le personnage est seul sur scène ; dans l’aparté, il y a d’autres personnages mais ils ne sont pas censés entendre.")],

["Le résumé de texte",
ess(["Résumer, c’est réduire un texte en gardant ses idées essentielles et leur ordre.","On écrit avec ses propres mots, sans citer, sans donner son avis.","On respecte le nombre de mots demandé (souvent le quart du texte)."])+
H("Méthode en 5 étapes")+UL(["1. Lire le texte deux fois et trouver le thème et la thèse.","2. Repérer les paragraphes et l’idée principale de chacun.","3. Supprimer exemples, répétitions, détails.","4. Reformuler avec tes mots en gardant les connecteurs logiques.","5. Compter les mots et indiquer le total à la fin."])+
W("Erreurs à éviter : recopier des phrases du texte, ajouter ton opinion, changer l’ordre des idées, écrire « l’auteur dit que… ». Le résumé parle comme l’auteur.")+
M("Compter les mots : un mot = ce qui est entre deux espaces ; « l’école » compte pour 2 mots, « c’est-à-dire » pour 1 (selon la consigne du professeur).")+
X("Résume en une phrase (15 mots maximum) : « Le sport est bon pour la santé. Il renforce les muscles et le cœur. Il permet aussi de se faire des amis et d’apprendre à respecter des règles. »","Exemple : Le sport fortifie le corps et apprend la vie en groupe et le respect. (14 mots)")+
X("Dans un résumé, garde-t-on les exemples ?","Non, on supprime les exemples et on garde les idées principales.")],

["La lettre et le compte rendu",
ess(["La lettre personnelle est écrite à un proche : ton familier, formules affectueuses.","La lettre officielle (administrative) suit une présentation stricte : expéditeur, destinataire, lieu et date, objet, appel, corps, formule de politesse, signature.","Le compte rendu rapporte fidèlement un événement : objectif, précis, au passé ou au présent."])+
H("Présentation d’une lettre officielle")+UL(["En haut à gauche : nom, adresse de l’expéditeur.","En haut à droite : lieu et date (Dakar, le 17 décembre 2026), puis le destinataire.","<b>Objet</b> : demande d’inscription.","Appel : Monsieur le Directeur,","Corps : présentation, demande, justification.","Formule : Veuillez agréer, Monsieur le Directeur, l’expression de mes salutations distinguées.","Signature."])+
T(["Lettre personnelle","Lettre officielle"],[["« Cher cousin, »","« Monsieur le Proviseur, »"],["tutoiement possible","vouvoiement obligatoire"],["« Je t’embrasse fort. »","« Veuillez agréer… »"]])+
M("Compte rendu : réponds aux questions Qui ? Quoi ? Où ? Quand ? Comment ? Pourquoi ? sans donner ton avis personnel.")+
X("Écris l’objet et l’appel d’une lettre au directeur pour demander une autorisation d’absence.","Objet : demande d’autorisation d’absence. — Monsieur le Directeur,")+
X("Le compte rendu doit-il être subjectif ou objectif ?","Objectif : il rapporte les faits sans jugement personnel.")]
];
D.chapters[K]=L.map(x=>x[0]);
L.forEach(([t,h],i)=>{D.lessons[K+'|'+i]={dur:Math.max(6,Math.round(h.replace(/<[^>]+>/g,'').length/170)),html:h}});
(window.SJ_CONTENT||[]).forEach(c=>{if(c.enrich)for(const k in c.enrich)if(k.startsWith(K+'|'))delete c.enrich[k]});
(window.SJ_CONTENT=window.SJ_CONTENT||[]).push(D);
const Q=[
["Combien de propositions : « Il entre, s’assoit et ouvre son livre. » ?",["3","1","2","4"],0,"3 verbes conjugués : entre, s’assoit, ouvre."],
["« Mais, ou, et, donc, or, ni, car » sont des :",["conjonctions de coordination","pronoms relatifs","conjonctions de subordination","prépositions"],0,"Mnémotechnique : « Mais où est donc Ornicar ? »"],
["Dans « Le livre que je lis », « que » est :",["un pronom relatif COD","une conjonction","un pronom sujet","un adverbe"],0,"« que » reprend « le livre » (antécédent) et est COD de « lis »."],
["Le pays ___ je rêve s’appelle le Sénégal.",["dont","que","où","qui"],0,"Rêver DE quelque chose → dont."],
["La maison ___ j’ai grandi est à Kaolack.",["où","dont","que","qui"],0,"Lieu → où."],
["C’est toi qui ___ gagné.",["as","a","ont","avez"],0,"Avec « qui », le verbe s’accorde avec l’antécédent « toi » : tu as."],
["Discours indirect : Il dit : « Je suis malade. » →",["Il dit qu’il est malade.","Il dit que je suis malade.","Il dit : il est malade.","Il dit s’il est malade."],0,"On supprime les guillemets et on change le pronom : je → il."],
["Discours indirect : Elle demande : « Viens-tu ? » →",["Elle demande si je viens.","Elle demande que je viens.","Elle demande viens-tu.","Elle demande qu’est-ce que je viens."],0,"Question totale (oui/non) → si."],
["Il a dit : « Je viendrai. » → Il a dit qu’il…",["viendrait","viendra","vient","venait"],0,"Futur au discours direct → conditionnel présent après un verbe au passé."],
["« Pour que » est suivi :",["du subjonctif","de l’indicatif","du conditionnel","de l’infinitif"],0,"But → subjonctif : pour qu’il vienne."],
["« Il a tant plu que la route est coupée » exprime :",["la conséquence","la cause","le but","le temps"],0,"tant… que = conséquence."],
["« Comme il pleuvait, le match a été reporté » : la subordonnée exprime",["la cause","le but","la conséquence","l’opposition"],0,"« comme » en tête de phrase = cause."],
["Bien qu’il ___ fatigué, il travaille.",["soit","est","sera","serait"],0,"« Bien que » + subjonctif."],
["Voix passive de « Le chien mord l’enfant » :",["L’enfant est mordu par le chien.","L’enfant mord le chien.","Le chien est mordu par l’enfant.","L’enfant a mordu le chien."],0,"Le COD devient sujet, « être » au présent + participe passé."],
["Voix passive de « Les élèves ont planté des arbres » :",["Des arbres ont été plantés par les élèves.","Des arbres sont plantés par les élèves.","Des arbres seront plantés par les élèves.","Les élèves ont été plantés."],0,"On garde le temps : passé composé → « ont été » + participe accordé."],
["Peut-on mettre « Il dort » à la voix passive ?",["Non, le verbe n’a pas de COD","Oui : il est dormi","Oui : le sommeil est dormi","Seulement au futur"],0,"Seuls les verbes avec un COD se mettent au passif."],
["Les filles sont (arriver) :",["arrivées","arrivé","arrivés","arrivée"],0,"Avec « être », accord avec le sujet (féminin pluriel)."],
["Elle a (manger) les mangues :",["mangé","mangées","mangée","mangés"],0,"Avec « avoir » et COD après le verbe : pas d’accord."],
["Les mangues qu’elle a (manger) :",["mangées","mangé","mangée","mangés"],0,"COD « que » (= les mangues) placé avant : accord."],
["Passé simple de « finir », il… :",["finit","finissa","finut","finissait"],0,"Verbes en -ir : il finit."],
["Passé simple de « être », il… :",["fut","était","été","fût"],0,"Il fut (sans accent circonflexe au passé simple de l’indicatif)."],
["Dans un récit, l’imparfait sert surtout à :",["décrire le décor et les actions qui durent","raconter une action brève","donner un ordre","exprimer le futur"],0,"Imparfait = arrière-plan ; passé simple = actions principales."],
["« Il avait mangé quand nous arrivâmes » : « avait mangé » est au",["plus-que-parfait","passé composé","imparfait","passé antérieur"],0,"Plus-que-parfait = imparfait de avoir + participe passé : antériorité."],
["Si j’avais le temps, je ___ (lire) plus.",["lirais","lirai","lisais","lise"],0,"Si + imparfait → conditionnel présent."],
["« Je voudrais un renseignement » : le conditionnel exprime",["la politesse","l’ordre","le passé","la certitude"],0,"Conditionnel de politesse."],
["Il faut que tu ___ (faire) attention.",["fasses","fais","feras","ferais"],0,"Il faut que + subjonctif : que tu fasses."],
["Que nous ___ (avoir) du courage.",["ayons","avons","aurons","ayions"],0,"Subjonctif de avoir : que nous ayons (sans i)."],
["Le préfixe de « impossible » signifie :",["le contraire","de nouveau","avant","très"],0,"im- = contraire de possible."],
["Lequel n’est PAS de la famille de « terre » ?",["terrible","terrain","enterrer","atterrir"],0,"« terrible » vient de « terreur », pas de « terre »."],
["« vagues, pirogue, filet, marée » forment le champ lexical de :",["la mer et la pêche","l’école","la ville","la forêt"],0,"Tous ces mots se rapportent à la mer et à la pêche."],
["« Mer, mère, maire » sont des :",["homonymes","synonymes","antonymes","paronymes"],0,"Même prononciation, sens différents."],
["« Ses yeux sont des étoiles » est :",["une métaphore","une comparaison","une hyperbole","une antithèse"],0,"Rapprochement sans outil de comparaison."],
["« Le vent chante dans les arbres » est :",["une personnification","une comparaison","une hyperbole","une anaphore"],0,"On prête au vent une action humaine."],
["« Je meurs de faim ! » est :",["une hyperbole","une métaphore","une litote","une personnification"],0,"Exagération pour insister."],
["Ordre du schéma narratif :",["situation initiale, élément perturbateur, péripéties, dénouement, situation finale","péripéties, situation initiale, dénouement, situation finale","dénouement, péripéties, situation initiale","élément perturbateur, situation finale, péripéties"],0,"5 étapes dans cet ordre."],
["Un narrateur qui dit « je » et participe à l’histoire est :",["un narrateur-personnage","un narrateur omniscient","un narrateur externe","un auteur"],0,"Il raconte sa propre histoire."],
["Le portrait moral décrit :",["le caractère d’une personne","sa taille","ses vêtements","son visage"],0,"Moral = qualités, défauts, caractère."],
["Dans un texte argumentatif, la thèse est :",["l’opinion défendue","un exemple","le titre","le thème"],0,"Le thème est le sujet ; la thèse est l’opinion sur ce sujet."],
["Connecteur de conséquence :",["donc","cependant","car","de plus"],0,"donc = conséquence ; car = cause ; cependant = opposition."],
["Indication de mise en scène au théâtre :",["didascalie","tirade","réplique","acte"],0,"Écrite souvent en italique, elle précise gestes, ton, décor."],
["Un personnage seul sur scène qui parle fait :",["un monologue","un aparté","un dialogue","une tirade"],0,"Monologue = seul sur scène."],
["Dans un résumé, on :",["garde les idées essentielles dans l’ordre","donne son avis","recopie les phrases importantes","ajoute des exemples"],0,"On reformule avec ses mots, sans avis ni citation."],
["Dans une lettre officielle, la formule finale est :",["Veuillez agréer, Monsieur, l’expression de mes salutations distinguées.","Je t’embrasse fort.","Bisous !","À plus."],0,"Formule de politesse de la lettre administrative."],
["Une lettre officielle comporte toujours :",["un objet","un poème","un dessin","un tutoiement"],0,"L’objet résume la demande : « Objet : demande d’inscription »."]
];
(window.SJ_CONTENT=window.SJ_CONTENT||[]).push({bankAdd:{[K]:Q}});
})();
