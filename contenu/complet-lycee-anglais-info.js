/* Sunu Jàng — Lycée : Anglais (2nde, 1ère) et Informatique (2nde, 1ère) : leçons complètes. */
(function(){
const D={lessons:{}};
const put=(k,arr)=>arr.forEach((h,i)=>{D.lessons[k+'|'+i]={dur:Math.max(8,Math.round(h.replace(/<[^>]+>/g,'').length/170)),html:h}});
const O=t=>`<div class="obj"><b>In this lesson / Dans ce chapitre</b><ul>${t.map(x=>`<li>${x}</li>`).join('')}</ul></div>`;
const X=(q,a)=>`<div class="exo"><p>${q}</p><details><summary>Voir la correction</summary><p>${a}</p></details></div>`;

put('2nde|Anglais',[
O(['Form the present perfect','Choose between present perfect and simple past'])+`<h4>1. Form</h4>
<div class="box">Present perfect = <b>have / has + past participle</b><br>I <b>have finished</b>. She <b>has eaten</b>. Have you <b>seen</b> it? They <b>haven't arrived</b>.</div>
<h4>2. Use</h4>
<table><tr><th>Present perfect</th><th>Simple past</th></tr>
<tr><td>Link with now, time not given or not finished</td><td>Finished time in the past</td></tr>
<tr><td>I <b>have lived</b> in Thiès <b>for</b> 5 years (I still live there).</td><td>I <b>lived</b> in Thiès <b>in</b> 2020.</td></tr>
<tr><td>ever, never, already, yet, just, since, for</td><td>yesterday, last week, ago, in 2019, when…</td></tr></table>
<div class="ex"><b>Since</b> + starting point: since 2022, since Monday.<br><b>For</b> + duration: for two hours, for ten years.</div>
<div class="warn">Never use the present perfect with a finished time: ✘ <i>I have seen him yesterday</i> → ✔ <i>I saw him yesterday</i>.</div>
`+X('Complete: I … (never / visit) Saint-Louis.','I <b>have never visited</b> Saint-Louis.')+X('Complete: She … (go) to Dakar last month.','She <b>went</b> to Dakar last month.')+X('Since or for? We have studied English … six years.','<b>for</b> six years.'),
O(['Use can, could, must, should, may, might','Express ability, obligation, advice, possibility'])+`<h4>1. Rules</h4>
<div class="box">Modal + <b>base verb</b> (no "to", no "-s"): She <b>can swim</b>. ✘ <i>She cans swims</i>.<br>Negative: cannot (can't), must not (mustn't), should not (shouldn't).</div>
<h4>2. Meanings</h4>
<table><tr><th>Modal</th><th>Meaning</th><th>Example</th></tr>
<tr><td>can / could</td><td>ability, permission</td><td>I <b>can</b> speak Wolof. <b>Could</b> I go out?</td></tr>
<tr><td>must</td><td>strong obligation</td><td>You <b>must</b> wear your uniform.</td></tr>
<tr><td>mustn't</td><td>prohibition</td><td>You <b>mustn't</b> cheat.</td></tr>
<tr><td>don't have to</td><td>no obligation</td><td>You <b>don't have to</b> come on Sunday.</td></tr>
<tr><td>should</td><td>advice</td><td>You <b>should</b> revise every day.</td></tr>
<tr><td>may / might</td><td>possibility</td><td>It <b>might</b> rain tonight.</td></tr></table>
`+X('Give advice: Moussa is tired. (go to bed early)','He <b>should go</b> to bed early.')+X('Mustn\'t or don\'t have to? Students … smoke in the school.','Students <b>mustn\'t</b> smoke in the school.'),
O(['Form the passive voice in different tenses','Use "by" for the agent'])+`<h4>1. Form</h4>
<div class="box">Passive = <b>be</b> (in the right tense) + <b>past participle</b>.<br>Active: The pupils <b>clean</b> the classroom. → Passive: The classroom <b>is cleaned</b> by the pupils.</div>
<table><tr><th>Tense</th><th>Passive</th></tr><tr><td>Present simple</td><td>English <b>is spoken</b> here.</td></tr><tr><td>Past simple</td><td>The bridge <b>was built</b> in 1897.</td></tr><tr><td>Present perfect</td><td>The results <b>have been published</b>.</td></tr><tr><td>Future</td><td>The new school <b>will be opened</b> next year.</td></tr><tr><td>Modal</td><td>The work <b>must be done</b>.</td></tr></table>
<h4>2. Use</h4>
<p>We use the passive when the action is more important than the person who does it, or when we don't know who does it. The agent is introduced by <b>by</b>.</p>
<div class="ex">The Faidherbe Bridge in Saint-Louis <b>was built</b> at the end of the 19th century.</div>
`+X('Turn into the passive: Senghor wrote this poem.','This poem <b>was written</b> by Senghor.')+X('Turn into the passive: They will build a new hospital.','A new hospital <b>will be built</b>.'),
O(['Use who, which, that, whose, where','Combine two sentences'])+`<h4>1. Relative pronouns</h4>
<table><tr><th>Pronoun</th><th>Use</th><th>Example</th></tr>
<tr><td>who</td><td>people</td><td>The teacher <b>who</b> teaches us is kind.</td></tr>
<tr><td>which</td><td>things, animals</td><td>The book <b>which</b> I bought is interesting.</td></tr>
<tr><td>that</td><td>people or things</td><td>The bus <b>that</b> goes to Touba is full.</td></tr>
<tr><td>whose</td><td>possession</td><td>The girl <b>whose</b> father is a doctor…</td></tr>
<tr><td>where</td><td>place</td><td>The town <b>where</b> I was born…</td></tr></table>
<div class="box">Combine: I have a friend. <u>He</u> lives in Ziguinchor. → I have a friend <b>who</b> lives in Ziguinchor.</div>
<div class="warn">Don't repeat the pronoun: ✘ <i>The man who he came…</i> → ✔ <i>The man who came…</i></div>
`+X('Combine: This is the market. My mother sells fish there.','This is the market <b>where</b> my mother sells fish.')+X('Combine: I met a boy. His sister is in my class.','I met a boy <b>whose</b> sister is in my class.'),
O(['Form question tags','Use the right intonation'])+`<h4>1. Rule</h4>
<div class="box">Positive sentence → <b>negative</b> tag. Negative sentence → <b>positive</b> tag. Use the same auxiliary + subject pronoun.</div>
<table><tr><td>You <b>are</b> a student, <b>aren't you</b>?</td></tr><tr><td>She <b>can</b> swim, <b>can't she</b>?</td></tr><tr><td>They <b>didn't</b> come, <b>did they</b>?</td></tr><tr><td>He <b>plays</b> football, <b>doesn't he</b>?</td></tr><tr><td>You <b>have finished</b>, <b>haven't you</b>?</td></tr></table>
<div class="ex">Special cases: I am late, <b>aren't I</b>? · Let's go, <b>shall we</b>? · Open the door, <b>will you</b>?</div>
`+X('Add the tag: It\'s hot today, …?','<b>isn\'t it</b>?')+X('Add the tag: You won\'t forget, …?','<b>will you</b>?'),
O(['Write a clear paragraph','Use a topic sentence and linking words'])+`<h4>1. Structure of a paragraph</h4>
<div class="meth"><ol><li><b>Topic sentence</b>: the main idea.</li><li><b>Supporting sentences</b>: explanations, examples.</li><li><b>Concluding sentence</b>: sum up.</li></ol></div>
<h4>2. Linking words</h4>
<table><tr><td>Adding</td><td>and, also, moreover, in addition</td></tr><tr><td>Contrast</td><td>but, however, although</td></tr><tr><td>Cause / result</td><td>because, so, therefore</td></tr><tr><td>Example</td><td>for example, for instance, such as</td></tr><tr><td>Conclusion</td><td>finally, in conclusion, to sum up</td></tr></table>
<div class="ex"><b>Mobile phones are very useful for students.</b> First, they can help us to search for information for our lessons. Moreover, we can use educational apps such as Sunu Jàng to revise. However, we must not use them in class. <b>In conclusion, phones are good tools if we use them wisely.</b></div>
`+X('Write a topic sentence for a paragraph about your town.','Example: <b>My town, Kaolack, is a busy and friendly place.</b>')
]);

put('1ère|Anglais',[
O(['Form the four conditional types','Choose the right one'])+`<h4>The four conditionals</h4>
<table><tr><th>Type</th><th>Form</th><th>Example</th><th>Meaning</th></tr>
<tr><td>0</td><td>If + present, present</td><td>If you heat water to 100 °C, it <b>boils</b>.</td><td>general truth</td></tr>
<tr><td>1</td><td>If + present, will + verb</td><td>If it rains, we <b>will stay</b> home.</td><td>real future</td></tr>
<tr><td>2</td><td>If + past, would + verb</td><td>If I <b>had</b> money, I <b>would buy</b> a laptop.</td><td>unreal present</td></tr>
<tr><td>3</td><td>If + past perfect, would have + p.p.</td><td>If she <b>had studied</b>, she <b>would have passed</b>.</td><td>unreal past (regret)</td></tr></table>
<div class="warn">Never put <b>will</b> or <b>would</b> in the if-clause: ✘ <i>If I will see him…</i> → ✔ <i>If I see him…</i>. With type 2, use <b>were</b> for all persons: If I <b>were</b> you…</div>
`+X('Complete (type 1): If you … (work) hard, you … (succeed).','If you <b>work</b> hard, you <b>will succeed</b>.')+X('Complete (type 2): If I … (be) the president, I … (build) more schools.','If I <b>were</b> the president, I <b>would build</b> more schools.')+X('Complete (type 3): If we … (leave) earlier, we … (not miss) the bus.','If we <b>had left</b> earlier, we <b>wouldn\'t have missed</b> the bus.'),
O(['Report statements, questions and orders','Change tenses and time expressions'])+`<h4>1. Statements</h4>
<div class="box">Direct: "I <b>am</b> tired," she said. → Reported: She said (that) she <b>was</b> tired.</div>
<table><tr><th>Direct</th><th>Reported</th></tr><tr><td>present</td><td>past</td></tr><tr><td>past / present perfect</td><td>past perfect</td></tr><tr><td>will</td><td>would</td></tr><tr><td>can</td><td>could</td></tr><tr><td>today / tomorrow</td><td>that day / the next day</td></tr><tr><td>here / this</td><td>there / that</td></tr></table>
<h4>2. Questions and orders</h4>
<div class="ex">"Where <b>do you live</b>?" → He asked me where <b>I lived</b>. (no inversion, no question mark)<br>"Do you like rice?" → She asked if I <b>liked</b> rice.<br>"Close the door!" → The teacher told us <b>to close</b> the door.</div>
`+X('Report: "I will call you tomorrow," Awa said.','Awa said (that) she <b>would call</b> me <b>the next day</b>.')+X('Report: "Are you ready?" he asked me.','He asked me <b>if I was</b> ready.'),
O(['Choose between verb + -ing and verb + to'])+`<h4>1. Verb + -ing (gerund)</h4>
<p>After: enjoy, avoid, finish, mind, keep, stop, suggest, can't stand, be used to, look forward to, and after prepositions.</p>
<div class="ex">I <b>enjoy reading</b>. She is good <b>at drawing</b>. I look forward <b>to meeting</b> you.</div>
<h4>2. Verb + to + infinitive</h4>
<p>After: want, decide, hope, plan, promise, refuse, learn, need, would like, agree.</p>
<div class="ex">I <b>want to become</b> an engineer. They <b>decided to leave</b>.</div>
<h4>3. Change of meaning</h4>
<div class="box"><b>stop + -ing</b>: stop an activity (He stopped smoking).<br><b>stop + to</b>: stop in order to do something (He stopped to smoke).<br><b>remember + -ing</b>: memory of the past · <b>remember + to</b>: not forget a task.</div>
`+X('Choose: I avoid (eat / eating) too much sugar.','I avoid <b>eating</b> too much sugar.')+X('Choose: She hopes (to pass / passing) her exam.','She hopes <b>to pass</b> her exam.'),
O(['Organise an essay','Use linking words correctly'])+`<h4>1. Essay structure</h4>
<div class="meth"><ol><li><b>Introduction</b>: present the topic and your opinion or plan.</li><li><b>Body</b> (2–3 paragraphs): one idea per paragraph + example.</li><li><b>Conclusion</b>: sum up and give a final opinion.</li></ol></div>
<h4>2. Linking words</h4>
<table><tr><td>Order</td><td>firstly, secondly, then, finally</td></tr><tr><td>Addition</td><td>moreover, furthermore, besides</td></tr><tr><td>Contrast</td><td>however, nevertheless, on the other hand, whereas</td></tr><tr><td>Concession</td><td>although, even though, despite + noun</td></tr><tr><td>Cause</td><td>because, since, as, due to + noun</td></tr><tr><td>Consequence</td><td>therefore, consequently, as a result</td></tr><tr><td>Conclusion</td><td>to conclude, all in all</td></tr></table>
<div class="warn"><b>Despite</b> + noun / -ing (despite the rain); <b>although</b> + clause (although it was raining).</div>
`+X('Join with "although": It was late. They continued to work.','<b>Although</b> it was late, they continued to work.'),
O(['Read a text efficiently','Answer comprehension questions'])+`<h4>1. Before reading</h4>
<p>Read the title and the questions first: you will know what to look for.</p>
<h4>2. Strategies</h4>
<div class="meth"><ul><li><b>Skimming</b>: read quickly to get the general idea.</li><li><b>Scanning</b>: look for specific information (names, dates, numbers).</li><li>Guess unknown words from the context.</li></ul></div>
<h4>3. Types of questions</h4>
<table><tr><td>True / False + justify</td><td>Quote the exact sentence from the text.</td></tr><tr><td>Wh- questions</td><td>Answer with a full sentence in your own words.</td></tr><tr><td>Find synonyms / opposites</td><td>The word must be the same type (noun, verb…).</td></tr><tr><td>Reference (what does "it" refer to?)</td><td>Look at the sentence before.</td></tr></table>
<div class="ex">Text: "Many young Senegalese use their phones to learn. However, poor connections remain a problem in rural areas."<br>Q: Is internet access good everywhere? → <b>False</b>: "poor connections remain a problem in rural areas."</div>
`+X('Find in the text above a word meaning "countryside".','<b>rural areas</b>.'),
O(['Learn vocabulary about youth, work and society','Express your opinion'])+`<h4>1. Key vocabulary</h4>
<table><tr><td>Youth</td><td>teenager, peer pressure, generation gap, social media, hobbies</td></tr><tr><td>Work</td><td>job, unemployment, skills, apprenticeship, entrepreneur, salary, to apply for</td></tr><tr><td>Society</td><td>poverty, inequality, solidarity, rural exodus, migration, citizenship</td></tr></table>
<h4>2. Giving your opinion</h4>
<div class="box">In my opinion… · I think that… · As far as I am concerned… · I strongly believe… · I agree / disagree with…</div>
<div class="ex"><b>Topic</b>: "Young people should create their own businesses." — <i>In my opinion, entrepreneurship is a good solution to unemployment. For example, many young Senegalese sell clothes or food online. However, they need training and funding.</i></div>
`+X('Translate: le chômage, un apprentissage, l\'exode rural.','<b>unemployment</b>, <b>an apprenticeship</b>, <b>the rural exodus</b>.')
]);

const INFO=[
O(['Identifier les composants d\'un ordinateur','Comprendre le rôle du processeur et de la mémoire'])+`<h4>1. Le modèle de von Neumann</h4>
<p>Un ordinateur traite l'information selon le schéma : <b>entrée → traitement → sortie</b>, avec une <b>mémoire</b> pour stocker.</p>
<table><tr><th>Composant</th><th>Rôle</th></tr>
<tr><td>Processeur (CPU)</td><td>exécute les instructions ; vitesse en GHz</td></tr>
<tr><td>Mémoire vive (RAM)</td><td>stocke les programmes en cours ; s'efface à l'extinction</td></tr>
<tr><td>Mémoire de stockage (disque dur, SSD)</td><td>conserve les fichiers ; capacité en Go ou To</td></tr>
<tr><td>Carte mère</td><td>relie tous les composants</td></tr>
<tr><td>Périphériques d'entrée</td><td>clavier, souris, micro, scanner</td></tr>
<tr><td>Périphériques de sortie</td><td>écran, imprimante, haut-parleurs</td></tr></table>
<div class="box">Matériel (hardware) = ce qu'on touche. Logiciel (software) = les programmes : système d'exploitation (Windows, Linux, Android) et applications.</div>
<div class="ex">Un smartphone est aussi un ordinateur : processeur, RAM (4 Go), stockage (128 Go), écran tactile (entrée et sortie).</div>
<div class="exo"><p>La clé USB est-elle un périphérique d'entrée, de sortie ou de stockage ?</p><details><summary>Voir la correction</summary><p>De <b>stockage</b> (entrée/sortie de données).</p></details></div>`,
O(['Comprendre le binaire','Convertir entre décimal et binaire','Connaître les unités de mesure'])+`<h4>1. Le bit et l'octet</h4>
<div class="def">L'ordinateur ne connaît que deux états : <b>0</b> et <b>1</b>. Un chiffre binaire est un <b>bit</b>. 8 bits = 1 <b>octet</b>.</div>
<table><tr><td>1 Ko = 1 000 octets</td><td>1 Mo = 1 000 Ko</td><td>1 Go = 1 000 Mo</td><td>1 To = 1 000 Go</td></tr></table>
<h4>2. Du binaire au décimal</h4>
<div class="ex">\\(1011_2 = 1\\times2^3+0\\times2^2+1\\times2^1+1\\times2^0 = 8+0+2+1 = 11\\)</div>
<h4>3. Du décimal au binaire</h4>
<div class="meth">Divisions successives par 2, on lit les restes de bas en haut. 13 → 13÷2=6 r1 ; 6÷2=3 r0 ; 3÷2=1 r1 ; 1÷2=0 r1 → <b>1101</b>.</div>
<p>Les lettres sont aussi codées en nombres : code <b>ASCII</b> (A = 65) puis <b>Unicode</b> pour toutes les langues (é, ñ, arabe…).</p>
<div class="exo"><p>Convertir 25 en binaire.</p><details><summary>Voir la correction</summary><p>25 = 16 + 8 + 1 = <b>11001</b>.</p></details></div>`,
O(['Utiliser les formules et références','Utiliser les fonctions SI, MOYENNE, SOMME','Créer un graphique'])+`<h4>1. Les formules</h4>
<p>Une formule commence par <b>=</b>. Exemple : <code>=B2*C2</code> calcule le prix total.</p>
<table><tr><td><code>=SOMME(B2:B10)</code></td><td>total</td></tr><tr><td><code>=MOYENNE(C2:C30)</code></td><td>moyenne</td></tr><tr><td><code>=MAX()</code> / <code>=MIN()</code></td><td>plus grande / plus petite valeur</td></tr><tr><td><code>=SI(D2>=10;"Admis";"Ajourné")</code></td><td>condition</td></tr><tr><td><code>=NB.SI(E2:E30;"Admis")</code></td><td>compter selon un critère</td></tr></table>
<h4>2. Références relatives et absolues</h4>
<div class="box"><code>B2</code> change quand on recopie la formule ; <code>$B$2</code> reste fixe. Utile pour un taux de TVA placé dans une seule cellule : <code>=C2*$F$1</code>.</div>
<h4>3. Graphiques</h4>
<p>On sélectionne les données puis Insertion → Graphique : histogramme pour comparer, courbe pour une évolution, secteurs pour des proportions.</p>
<div class="exo"><p>Écrire la formule qui affiche « Mention » si la moyenne en E2 est supérieure ou égale à 14, sinon rien.</p><details><summary>Voir la correction</summary><p><code>=SI(E2>=14;"Mention";"")</code></p></details></div>`,
O(['Écrire un algorithme','Utiliser variables, conditions et boucles'])+`<h4>1. Définition</h4>
<div class="def">Un <b>algorithme</b> est une suite finie d'instructions qui résout un problème. Exemple de la vie courante : une recette de cuisine.</div>
<h4>2. Les briques</h4>
<table><tr><td>Variable</td><td><code>note ← 12</code></td></tr><tr><td>Entrée / sortie</td><td><code>Lire note</code> · <code>Afficher note</code></td></tr><tr><td>Condition</td><td><code>Si note ≥ 10 alors Afficher "Admis" Sinon Afficher "Ajourné" FinSi</code></td></tr><tr><td>Boucle « pour »</td><td><code>Pour i de 1 à 10 faire … FinPour</code></td></tr><tr><td>Boucle « tant que »</td><td><code>Tant que solde > 0 faire … FinTantQue</code></td></tr></table>
<div class="ex">Calculer la somme des nombres de 1 à 100 :<br><code>s ← 0<br>Pour i de 1 à 100 faire s ← s + i FinPour<br>Afficher s</code> → 5050</div>
<div class="exo"><p>Écrire un algorithme qui lit un âge et affiche « Majeur » si l'âge est au moins 18.</p><details><summary>Voir la correction</summary><p><code>Lire age<br>Si age ≥ 18 alors Afficher "Majeur" Sinon Afficher "Mineur" FinSi</code></p></details></div>`,
O(['Écrire ses premiers programmes Python','Utiliser if, for, while et les fonctions'])+`<h4>1. Les bases</h4>
<div class="ex"><pre>nom = input("Ton prénom ? ")
age = int(input("Ton âge ? "))
print("Bonjour", nom, "tu auras", age + 1, "ans l'an prochain")</pre></div>
<h4>2. Conditions et boucles</h4>
<div class="ex"><pre>note = float(input("Note : "))
if note >= 10:
    print("Admis")
else:
    print("Ajourné")

for i in range(1, 11):
    print(i, "x 7 =", i * 7)</pre></div>
<h4>3. Fonctions</h4>
<div class="ex"><pre>def ttc(ht):
    return ht * 1.18

print(ttc(5000))   # 5900.0</pre></div>
<div class="warn">En Python, l'<b>indentation</b> (les espaces au début de ligne) est obligatoire : elle indique ce qui est dans le if ou la boucle.</div>
<div class="exo"><p>Écrire une boucle qui affiche les nombres pairs de 2 à 20.</p><details><summary>Voir la correction</summary><p><code>for i in range(2, 21, 2):<br>&nbsp;&nbsp;&nbsp;&nbsp;print(i)</code></p></details></div>`,
O(['Distinguer Internet et le Web','Comprendre une adresse','Se protéger en ligne'])+`<h4>1. Internet et le Web</h4>
<p><b>Internet</b> est le réseau mondial qui relie les ordinateurs. Le <b>Web</b> est un service d'Internet : les pages consultées avec un navigateur (Chrome, Safari). Autres services : messagerie, appels, transfert de fichiers.</p>
<h4>2. Les adresses</h4>
<div class="box">Adresse IP : identifie une machine (ex. 192.168.1.10). Nom de domaine : sunujang.org, traduit en IP par le <b>DNS</b>. URL : https://sunujang.org/. Le <b>https</b> et le cadenas indiquent une connexion <b>chiffrée</b>.</div>
<h4>3. Sécurité</h4>
<ul><li>Mot de passe long, différent pour chaque compte ; double authentification.</li><li>Méfie-toi du <b>hameçonnage</b> (phishing) : faux messages demandant ton code.</li><li>Ne partage jamais un code reçu par SMS.</li><li>Vérifie une information avant de la partager (fausses nouvelles).</li><li>Ce qui est publié en ligne peut rester pour toujours.</li></ul>
<div class="exo"><p>Tu reçois un SMS : « Ton compte Wave est bloqué, envoie le code reçu ». Que fais-tu ?</p><details><summary>Voir la correction</summary><p>C'est une <b>arnaque</b> (hameçonnage). Je n'envoie jamais le code et je contacte le service officiel.</p></details></div>`
];
put('2nde|Informatique',INFO); put('1ère|Informatique',INFO);

(window.SJ_CONTENT=window.SJ_CONTENT||[]).push(D);
})();
