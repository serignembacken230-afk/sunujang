/* Sunu Jàng — Terminale : Anglais et Informatique : leçons complètes (préparation au BAC). */
(function(){
const D={lessons:{}};
const put=(k,arr)=>arr.forEach((h,i)=>{D.lessons[k+'|'+i]={dur:Math.max(8,Math.round(h.replace(/<[^>]+>/g,'').length/170)),html:h}});
const O=t=>`<div class="obj"><b>In this lesson / Dans ce chapitre</b><ul>${t.map(x=>`<li>${x}</li>`).join('')}</ul></div>`;
const X=(q,a)=>`<div class="exo"><p>${q}</p><details><summary>Voir la correction</summary><p>${a}</p></details></div>`;

put('Tle|Anglais',[
O(['Review all the main tenses','Use time markers correctly'])+`<h4>1. The main tenses</h4>
<table><tr><th>Tense</th><th>Form</th><th>Time markers</th></tr>
<tr><td>Present simple</td><td>I work / she works</td><td>always, usually, every day</td></tr>
<tr><td>Present continuous</td><td>I am working</td><td>now, at the moment, look!</td></tr>
<tr><td>Present perfect</td><td>I have worked</td><td>since, for, already, yet, ever, just</td></tr>
<tr><td>Present perfect continuous</td><td>I have been working</td><td>for two hours, since morning</td></tr>
<tr><td>Simple past</td><td>I worked / went</td><td>yesterday, ago, last year, in 2010</td></tr>
<tr><td>Past continuous</td><td>I was working</td><td>while, when, at 8 pm yesterday</td></tr>
<tr><td>Past perfect</td><td>I had worked</td><td>before, after, by the time, already</td></tr>
<tr><td>Future</td><td>I will work / I am going to work</td><td>tomorrow, next week, soon</td></tr></table>
<div class="ex">When I <b>arrived</b>, the film <b>had already started</b>. (past perfect = the earlier action)<br>I <b>was reading</b> when the power <b>went</b> off. (long action interrupted)</div>
`+X('Put the verbs in the right tense: By the time we (get) to the station, the train (leave).','By the time we <b>got</b> to the station, the train <b>had left</b>.')+X('She (study) English for six years and she still (love) it.','She <b>has studied / has been studying</b> English for six years and she still <b>loves</b> it.'),
O(['Use conditionals at an advanced level','Express wishes and regrets'])+`<h4>1. Reminder</h4>
<p>Type 1: If + present, will. · Type 2: If + past, would. · Type 3: If + past perfect, would have + p.p.</p>
<h4>2. Wishes and regrets</h4>
<table><tr><th>Form</th><th>Meaning</th><th>Example</th></tr>
<tr><td>wish / if only + past</td><td>wish about the present</td><td>I wish I <b>had</b> a computer. (I don't have one)</td></tr>
<tr><td>wish + past perfect</td><td>regret about the past</td><td>I wish I <b>had studied</b> harder.</td></tr>
<tr><td>wish + would</td><td>annoyance, wish for change</td><td>I wish you <b>would stop</b> talking.</td></tr></table>
<div class="box">Other structures: <b>unless</b> = if not (Unless you hurry, you'll be late). <b>Provided that / as long as</b> = only if. <b>I'd rather you + past</b>: I'd rather you came tomorrow.</div>
`+X('Express a regret: I didn\'t revise for the test.','I wish I <b>had revised</b> for the test. / If only I had revised…')+X('Rewrite with "unless": If you don\'t work, you won\'t succeed.','<b>Unless</b> you work, you won\'t succeed.'),
O(['Choose correctly between gerund and infinitive','Know verbs that change meaning'])+`<h4>1. Gerund (-ing)</h4>
<p>After: admit, avoid, deny, enjoy, finish, imagine, mind, miss, risk, suggest, can't help, it's no use, it's worth, be used to, look forward to, object to, and all prepositions.</p>
<h4>2. Infinitive (to)</h4>
<p>After: afford, agree, decide, expect, fail, hope, manage, offer, plan, pretend, promise, refuse, seem, want, would like.</p>
<h4>3. Verbs that change meaning</h4>
<table><tr><td><b>remember / forget</b> + -ing</td><td>memory of a past action</td><td>I remember <b>meeting</b> him in Dakar.</td></tr><tr><td>remember / forget + to</td><td>an action to do</td><td>Remember <b>to lock</b> the door.</td></tr><tr><td><b>try</b> + -ing</td><td>experiment</td><td>Try <b>restarting</b> your phone.</td></tr><tr><td>try + to</td><td>make an effort</td><td>I tried <b>to call</b> you.</td></tr><tr><td><b>regret</b> + -ing / to</td><td>regret the past / announce bad news</td><td>We regret <b>to inform</b> you…</td></tr></table>
<div class="warn"><b>Be used to + -ing</b> (habit): I'm used to <b>waking</b> up early. ≠ <b>used to + base verb</b> (past habit): I used to <b>wake</b> up early.</div>
`+X('Correct: I look forward to hear from you.','I look forward to <b>hearing</b> from you.')+X('Choose: He managed (to finish / finishing) on time.','He managed <b>to finish</b> on time.'),
O(['Write a structured essay for the BAC','Use a rich range of linking words'])+`<h4>1. Types of essay topics</h4>
<p>Argumentative ("Do you agree…?"), discussion ("advantages and disadvantages"), opinion, letter, article.</p>
<h4>2. Plan</h4>
<div class="meth"><ol><li><b>Introduction</b> (3–4 lines): hook, context, your position or plan.</li><li><b>Body paragraph 1</b>: first argument + example.</li><li><b>Body paragraph 2</b>: second argument (or counter-argument) + example.</li><li><b>Conclusion</b>: sum up, final opinion, opening.</li></ol></div>
<h4>3. Useful phrases</h4>
<table><tr><td>Introducing</td><td>Nowadays… / It is often said that… / This raises the question of…</td></tr><tr><td>Arguing</td><td>First and foremost… / Another point is… / What is more…</td></tr><tr><td>Contrasting</td><td>On the other hand… / Nevertheless… / Whereas…</td></tr><tr><td>Examples</td><td>For instance… / Such as… / A case in point is…</td></tr><tr><td>Concluding</td><td>All things considered… / To sum up… / In a nutshell…</td></tr></table>
<div class="ex"><b>Topic</b>: "Social media do more harm than good." — <i>Nowadays, almost every teenager in Senegal has a social media account. While these platforms help young people learn and stay connected, they can also spread fake news and cause addiction. This essay will examine both sides.</i></div>
`+X('Write a concluding sentence for the topic above.','Example: <b>All things considered, social media are useful tools, provided that young people use them responsibly.</b>'),
O(['Answer the reading comprehension part of the BAC','Avoid common mistakes'])+`<h4>1. Method</h4>
<div class="meth"><ol><li>Read the questions first, then the whole text once.</li><li>Underline key words in the questions and find them in the text.</li><li>For True/False: always justify with a short quotation.</li><li>For open questions: answer in complete sentences with your own words.</li></ol></div>
<h4>2. Typical exercises</h4>
<table><tr><td>Give a title to the text</td><td>Short, covers the main idea.</td></tr><tr><td>Find words meaning…</td><td>Same grammatical category; look in the indicated paragraph.</td></tr><tr><td>What do the underlined words refer to?</td><td>Look at the previous sentence (pronouns: it, they, this, which).</td></tr><tr><td>Complete the table / match</td><td>Scanning for names, dates, figures.</td></tr></table>
<div class="warn">Don't copy whole paragraphs: examiners want precise answers. Watch spelling and the third person "-s".</div>
`+X('Text: "Lack of jobs pushes many young people to leave their villages." Find a word meaning "absence".','<b>Lack</b>.'),
O(['Learn vocabulary about globalization and technology','Discuss pros and cons'])+`<h4>1. Vocabulary</h4>
<table><tr><td>Globalization</td><td>trade, multinational companies, outsourcing, exchange, interdependence, cultural uniformity</td></tr><tr><td>Technology</td><td>artificial intelligence, digital, devices, cybercrime, online learning, mobile money, data privacy</td></tr></table>
<h4>2. Arguments</h4>
<table><tr><th>For</th><th>Against</th></tr><tr><td>Faster communication, access to knowledge, new jobs (digital economy), mobile money for the unbanked</td><td>Unemployment caused by automation, digital divide between cities and villages, loss of local cultures, cyber-bullying</td></tr></table>
<div class="ex"><i>Mobile money services have transformed daily life in Senegal: people can send money to a village in seconds. However, a digital divide still exists, as many rural areas lack a good internet connection.</i></div>
`+X('Translate: la fracture numérique, l\'intelligence artificielle, une entreprise multinationale.','<b>the digital divide</b>, <b>artificial intelligence</b>, <b>a multinational company</b>.'),
O(['Learn vocabulary about the environment and health','Write about solutions'])+`<h4>1. Vocabulary</h4>
<table><tr><td>Environment</td><td>climate change, global warming, pollution, plastic waste, deforestation, desertification, coastal erosion, renewable energy, to recycle</td></tr><tr><td>Health</td><td>disease, malaria, vaccine, healthcare, malnutrition, hygiene, epidemic, drug abuse</td></tr></table>
<h4>2. Expressing solutions</h4>
<div class="box">We should… · The government ought to… · It is high time we + past (It is high time we <b>protected</b> our coasts) · One solution would be to…</div>
<div class="ex"><i>Coastal erosion threatens cities like Saint-Louis. It is high time the authorities built sea walls and planted mangroves. Citizens should also stop throwing plastic bags into the sea.</i></div>
`+X('Complete: It is high time we … (stop) cutting down trees.','It is high time we <b>stopped</b> cutting down trees.'),
O(['Learn vocabulary about education, gender and migration','Argue on social issues'])+`<h4>1. Vocabulary</h4>
<table><tr><td>Education</td><td>school dropout, literacy, scholarship, higher education, vocational training, to graduate</td></tr><tr><td>Gender</td><td>gender equality, women's empowerment, early marriage, discrimination, girls' education</td></tr><tr><td>Migration</td><td>emigrant, immigrant, brain drain, illegal migration, remittances, to settle abroad</td></tr></table>
<h4>2. Useful structures</h4>
<div class="box">Not only… but also… · The more…, the more… (The more girls study, the more the country develops.) · Whereas… · Although…</div>
<div class="ex"><i>Many young Senegalese dream of settling abroad. Although remittances help families, the brain drain deprives the country of skilled workers. Better vocational training at home could be part of the solution.</i></div>
`+X('Translate: la fuite des cerveaux, l\'abandon scolaire, une bourse d\'études.','<b>the brain drain</b>, <b>school dropout</b>, <b>a scholarship</b>.')
]);

put('Tle|Informatique',[
O(['Écrire un algorithme rigoureux','Utiliser variables, tests et boucles','Tracer l\'exécution'])+`<h4>1. Structure d'un algorithme</h4>
<div class="ex"><pre>Algorithme Moyenne
Variables : n, i : entier ; note, s : réel
Début
  Lire n
  s ← 0
  Pour i de 1 à n faire
     Lire note
     s ← s + note
  FinPour
  Afficher s / n
Fin</pre></div>
<h4>2. Les structures</h4>
<table><tr><td>Séquence</td><td>instructions l'une après l'autre</td></tr><tr><td>Alternative</td><td>Si … Alors … Sinon … FinSi</td></tr><tr><td>Boucle Pour</td><td>nombre de tours connu</td></tr><tr><td>Boucle Tant que</td><td>on répète tant qu'une condition est vraie</td></tr></table>
<div class="meth"><b>Trace</b> : un tableau avec une colonne par variable, une ligne par étape. Indispensable pour vérifier un algorithme à l'examen.</div>
<div class="warn">Une boucle « Tant que » doit modifier sa condition, sinon elle ne s'arrête jamais (boucle infinie).</div>
`+X('Écrire un algorithme qui affiche le plus grand de deux nombres a et b.','<code>Lire a, b<br>Si a > b alors Afficher a Sinon Afficher b FinSi</code>'),
O(['Manipuler les tableaux','Écrire des fonctions','Connaître les tris simples'])+`<h4>1. Les tableaux</h4>
<p>Un tableau stocke plusieurs valeurs du même type, repérées par un <b>indice</b> : <code>T[0], T[1], …</code></p>
<h4>2. Les fonctions</h4>
<div class="ex"><pre>Fonction Max(T : tableau, n : entier) : entier
  m ← T[0]
  Pour i de 1 à n-1 faire
     Si T[i] > m alors m ← T[i] FinSi
  FinPour
  Retourner m
FinFonction</pre></div>
<h4>3. Les tris</h4>
<table><tr><td>Tri par sélection</td><td>on cherche le minimum et on le place au début, puis on recommence sur le reste</td></tr><tr><td>Tri à bulles</td><td>on compare les voisins et on les échange s'ils sont mal placés, jusqu'à ce qu'il n'y ait plus d'échange</td></tr></table>
<div class="ex">Tri par sélection de [5, 2, 8, 1] : [1, 2, 8, 5] → [1, 2, 8, 5] → [1, 2, 5, 8].</div>
`+X('Combien de comparaisons fait le tri par sélection sur un tableau de 5 éléments ?','4 + 3 + 2 + 1 = <b>10</b> comparaisons.'),
O(['Programmer en Python : listes, fonctions, boucles'])+`<h4>1. Les listes</h4>
<div class="ex"><pre>notes = [12, 15, 9, 17]
notes.append(11)
print(len(notes), max(notes), sum(notes) / len(notes))</pre></div>
<h4>2. Fonctions et boucles</h4>
<div class="ex"><pre>def mention(m):
    if m >= 16: return "Très bien"
    elif m >= 14: return "Bien"
    elif m >= 12: return "Assez bien"
    elif m >= 10: return "Passable"
    return "Ajourné"

for n in notes:
    print(n, mention(n))</pre></div>
<h4>3. Tri en Python</h4>
<div class="ex"><pre>def tri_selection(t):
    for i in range(len(t) - 1):
        m = i
        for j in range(i + 1, len(t)):
            if t[j] < t[m]:
                m = j
        t[i], t[m] = t[m], t[i]
    return t</pre></div>
<div class="warn">Les indices commencent à <b>0</b> : le dernier élément d'une liste de n éléments est <code>t[n-1]</code>.</div>
`+X('Que vaut <code>[x * 2 for x in range(4)]</code> ?','<b>[0, 2, 4, 6]</b>.'),
O(['Comprendre une base de données relationnelle','Écrire des requêtes SQL'])+`<h4>1. Vocabulaire</h4>
<p>Une <b>base de données</b> contient des <b>tables</b>. Chaque ligne est un <b>enregistrement</b>, chaque colonne un <b>champ</b>. La <b>clé primaire</b> identifie chaque ligne de façon unique ; une <b>clé étrangère</b> relie deux tables.</p>
<div class="ex">Table <b>Eleve</b>(<u>id</u>, nom, classe, moyenne)</div>
<h4>2. Requêtes SQL</h4>
<table><tr><td><code>SELECT nom, moyenne FROM Eleve;</code></td><td>afficher deux colonnes</td></tr>
<tr><td><code>SELECT * FROM Eleve WHERE moyenne >= 10;</code></td><td>filtrer</td></tr>
<tr><td><code>SELECT * FROM Eleve ORDER BY moyenne DESC;</code></td><td>trier</td></tr>
<tr><td><code>SELECT COUNT(*), AVG(moyenne) FROM Eleve;</code></td><td>compter, moyenne</td></tr>
<tr><td><code>INSERT INTO Eleve VALUES (5, 'Fall', 'TL2', 13.5);</code></td><td>ajouter</td></tr>
<tr><td><code>UPDATE Eleve SET classe = 'TS1' WHERE id = 5;</code></td><td>modifier</td></tr>
<tr><td><code>DELETE FROM Eleve WHERE id = 5;</code></td><td>supprimer</td></tr></table>
<div class="warn">Sans <code>WHERE</code>, un <code>UPDATE</code> ou un <code>DELETE</code> touche <b>toutes</b> les lignes de la table.</div>
`+X('Écrire la requête qui affiche les noms des élèves de la classe « TL1 ».','<code>SELECT nom FROM Eleve WHERE classe = \'TL1\';</code>'),
O(['Connaître les types de réseaux','Comprendre adresses IP, DNS et protocoles'])+`<h4>1. Les réseaux</h4>
<table><tr><td>LAN</td><td>réseau local (salle informatique, maison)</td></tr><tr><td>WAN</td><td>réseau étendu (Internet)</td></tr><tr><td>Wi-Fi / 4G / fibre</td><td>moyens de connexion</td></tr></table>
<p>Matériel : <b>routeur</b> (relie des réseaux, la « box »), <b>commutateur (switch)</b> (relie les machines d'un LAN), carte réseau, câbles.</p>
<h4>2. Adresses et protocoles</h4>
<div class="box"><b>IP</b> : adresse d'une machine (IPv4 : 4 nombres de 0 à 255, ex. 192.168.1.20). <b>DNS</b> : traduit un nom (sunujang.org) en adresse IP. <b>HTTP/HTTPS</b> : pages web (HTTPS = chiffré). <b>SMTP / IMAP</b> : courrier. <b>TCP/IP</b> : découpe les données en paquets et les achemine.</div>
<div class="ex">Quand tu tapes sunujang.org : le DNS donne l'IP du serveur → ton navigateur envoie une requête HTTPS → le serveur renvoie la page.</div>
`+X('À quoi sert le DNS ?','À traduire un <b>nom de domaine</b> en <b>adresse IP</b>.'),
O(['Structurer une page en HTML','La mettre en forme avec CSS'])+`<h4>1. HTML : la structure</h4>
<div class="ex"><pre>&lt;!DOCTYPE html&gt;
&lt;html lang="fr"&gt;
&lt;head&gt;
  &lt;meta charset="utf-8"&gt;
  &lt;title&gt;Mon lycée&lt;/title&gt;
  &lt;link rel="stylesheet" href="style.css"&gt;
&lt;/head&gt;
&lt;body&gt;
  &lt;h1&gt;Lycée de Mbacké&lt;/h1&gt;
  &lt;p&gt;Bienvenue sur notre site.&lt;/p&gt;
  &lt;a href="https://sunujang.org"&gt;Réviser&lt;/a&gt;
  &lt;img src="ecole.jpg" alt="Notre école"&gt;
&lt;/body&gt;
&lt;/html&gt;</pre></div>
<p>Balises courantes : <code>h1…h6</code> titres, <code>p</code> paragraphe, <code>a</code> lien, <code>img</code> image, <code>ul/li</code> liste, <code>table/tr/td</code> tableau, <code>div</code> bloc.</p>
<h4>2. CSS : la présentation</h4>
<div class="ex"><pre>h1 { color: #0E5A47; text-align: center; }
p  { font-size: 18px; }
a  { background: orange; padding: 8px; }</pre></div>
<div class="box">HTML = le <b>contenu</b> et la structure ; CSS = l'<b>apparence</b> (couleurs, tailles, positions). Sélecteurs : balise (<code>p</code>), classe (<code>.note</code>), identifiant (<code>#menu</code>).</div>
`+X('Quelle balise crée un lien hypertexte ?','La balise <b>&lt;a&gt;</b> avec l\'attribut <code>href</code>.')
]);

(window.SJ_CONTENT=window.SJ_CONTENT||[]).push(D);
})();
