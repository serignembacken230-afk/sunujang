/* Sunu Jàng — 2nde SVT : « Étude de la végétation : la phytosociologie » + quiz. Contenus rédigés pour Sunu Jàng. */
(function(){
const C=window.SJ_CONTENT=window.SJ_CONTENT||[];
const K='2nde|SVT';
const addLesson=(K,title,html)=>{let e=null;for(const c of C)if(c.chapters&&c.chapters[K])e=c;if(!e)return;const arr=e.chapters[K];if(arr.includes(title))return;const i=arr.length;arr.push(title);const x={lessons:{}};x.lessons[K+'|'+i]={dur:Math.max(5,Math.round(html.replace(/<[^>]+>/g,'').length/170)),html};C.push(x)};
const ess=a=>`<div class="ess"><b>L’essentiel</b><ul>${a.map(x=>`<li>${x}</li>`).join('')}</ul></div>`;
const T=(h,rows)=>`<table class="table"><tr>${h.map(c=>`<th>${c}</th>`).join('')}</tr>${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const X=(q,a)=>`<div class="exo"><p><b>À toi :</b> ${q}</p><details><summary>Voir la correction</summary><p>${a}</p></details></div>`;
addLesson(K,'Étude de la végétation : la phytosociologie',
ess(['La phytosociologie étudie les groupements de végétaux (qui pousse avec qui) et leurs liens avec le milieu.','On travaille sur une station homogène et on fait des relevés floristiques sur l’aire minimale.','On note chaque espèce avec deux coefficients : abondance-dominance et sociabilité ; puis on calcule sa fréquence.'])+
`<h4>1. Définitions</h4><ul><li><b>Phytosociologie</b> : étude des communautés végétales d’un milieu.</li><li><b>Station</b> : portion de terrain homogène (même sol, même exposition, même végétation).</li><li><b>Relevé floristique</b> : liste de toutes les espèces végétales présentes sur une surface donnée, avec des coefficients.</li><li><b>Strates</b> : étages de végétation (herbacée, arbustive, arborescente).</li></ul>
<h4>2. L’aire minimale</h4><p>C’est la plus petite surface qui contient presque toutes les espèces de la station. On la trouve par la <b>méthode des carrés emboîtés</b> : on compte les espèces sur 1 m², puis 2 m², 4 m², 8 m², 16 m²… en doublant la surface à chaque fois.</p><p>On trace la <b>courbe aire-espèces</b> (surface en abscisse, nombre d’espèces en ordonnée). La courbe monte puis forme un <b>palier</b> : l’aire minimale est la surface où commence ce palier.</p>
<h4>3. Les coefficients (Braun-Blanquet)</h4>`+
T(['Abondance-dominance','Signification'],[['+','espèce rare, recouvrement très faible'],['1','abondante, mais recouvre moins de 5 % de la surface'],['2','recouvre 5 à 25 %'],['3','recouvre 25 à 50 %'],['4','recouvre 50 à 75 %'],['5','recouvre plus de 75 %']])+
T(['Sociabilité','Répartition des individus'],[['1','isolés'],['2','en petits groupes'],['3','en petites taches'],['4','en colonies, en tapis'],['5','peuplement dense et continu']])+
`<p>On écrit les deux coefficients ensemble : <b>3.2</b> veut dire abondance-dominance 3, sociabilité 2.</p>
<h4>4. La fréquence</h4><p>Après plusieurs relevés dans des stations semblables :</p><div class="box">F = (nombre de relevés où l’espèce est présente ÷ nombre total de relevés) × 100</div>`+
T(['Fréquence','Espèce dite'],[['plus de 50 %','constante'],['de 25 à 50 %','accessoire'],['moins de 25 %','accidentelle']])+
`<p>Les espèces constantes caractérisent le groupement végétal du milieu.</p>
<h4>5. Pourquoi c’est utile</h4><p>La végétation renseigne sur le milieu : sol, eau, lumière. Par exemple, la présence de palétuviers indique une mangrove (sol salé et inondé). La phytosociologie sert à comparer des milieux, à suivre la dégradation d’une forêt ou d’une savane, et à protéger l’environnement.</p>`+
X('Lors d’une étude par carrés emboîtés on obtient : 1 m² → 4 espèces ; 2 m² → 7 ; 4 m² → 10 ; 8 m² → 12 ; 16 m² → 13 ; 32 m² → 13 ; 64 m² → 13. Quelle est l’aire minimale ?','Le nombre d’espèces n’augmente plus à partir de 16 m² (13 espèces) : le palier commence à 16 m². L’aire minimale est donc d’environ 16 m².')+
X('Une espèce est présente dans 6 relevés sur 10. Calcule sa fréquence et dis comment on la qualifie.','F = 6 ÷ 10 × 100 = 60 %. Elle dépasse 50 % : c’est une espèce constante.')+
X('Que signifie le relevé « 4.4 » pour une graminée ?','Abondance-dominance 4 : elle recouvre 50 à 75 % de la surface ; sociabilité 4 : elle pousse en colonies, en tapis.'));
const Q=[
['La phytosociologie étudie :',['les groupements de végétaux et leur milieu','les animaux d’un milieu','la structure de la cellule','les roches du sol'],0,'Phyto = plante, sociologie = étude des groupes : on étudie quelles plantes vivent ensemble.'],
['La méthode des carrés emboîtés sert à déterminer :',['l’aire minimale','la fréquence','la biomasse','l’âge des arbres'],0,'On double la surface jusqu’à ce que le nombre d’espèces n’augmente plus.'],
['Sur la courbe aire-espèces, l’aire minimale correspond :',['au début du palier','au point le plus bas','à l’origine du graphique','à la plus grande surface étudiée'],0,'Le palier montre qu’une surface plus grande n’apporte presque plus de nouvelles espèces.'],
['Un coefficient d’abondance-dominance de 5 signifie que l’espèce recouvre :',['plus de 75 % de la surface','moins de 5 %','25 à 50 %','une seule plante'],0,'5 = recouvrement supérieur à 75 %.'],
['Le coefficient « + » indique une espèce :',['rare, au recouvrement très faible','très abondante','en tapis','morte'],0,'« + » = espèce rare, recouvrement très faible.'],
['Une sociabilité de 1 signifie que les individus sont :',['isolés','en tapis','en colonies','en peuplement dense'],0,'1 = individus isolés ; 5 = peuplement dense.'],
['Une espèce présente dans 2 relevés sur 10 a une fréquence de :',['20 %','2 %','50 %','80 %'],0,'2 ÷ 10 × 100 = 20 %.'],
['Une espèce de fréquence 20 % est dite :',['accidentelle','constante','accessoire','dominante'],0,'Moins de 25 % : accidentelle.'],
['Une espèce de fréquence 70 % est dite :',['constante','accidentelle','accessoire','rare'],0,'Plus de 50 % : constante.'],
['Un relevé floristique doit être fait dans une station :',['homogène','la plus variée possible','sans végétation','au hasard sur plusieurs milieux'],0,'Même sol, même exposition, même type de végétation.']
];
C.push({bankAdd:{[K]:Q}});
})();
