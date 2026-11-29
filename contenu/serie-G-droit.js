/* Sunu Jàng — Série G (STEG) : Droit, 2nde, 1ère, Terminale (droit sénégalais et OHADA). Clés « niveau-G|Droit ». */
(function(){const R=String.raw;
const D={chapters:{},lessons:{},bank:{}};
function add(lv,chap,les,bank){const k=lv+'-G|Droit';D.chapters[k]=chap;les.forEach((h,i)=>{D.lessons[k+'|'+i]={dur:Math.max(8,Math.round(h.replace(/<[^>]+>/g,'').length/170)),html:h}});D.bank[k]=bank}
const O=t=>`<div class="obj"><b>Dans ce chapitre</b><ul>${t.map(x=>`<li>${x}</li>`).join('')}</ul></div>`;
const X=(q,a)=>`<div class="exo"><p>${q}</p><details><summary>Voir la correction</summary><p>${a}</p></details></div>`;

add('2nde',['La notion de droit','Les sources du droit','L\'organisation judiciaire du Sénégal','Les personnes juridiques','Les droits subjectifs','La preuve des droits'],[
O(['Définir la règle de droit et ses caractères','Distinguer droit objectif et droits subjectifs','Connaître les branches du droit'])+R`<h4>1. La règle de droit</h4>
<div class="def">Le <b>droit</b> est l'ensemble des règles qui organisent la vie en société et dont le respect est assuré par l'autorité publique.</div>
<p>La règle de droit est <b>générale et impersonnelle</b> (elle s'applique à tous), <b>obligatoire</b> et <b>coercitive</b> (sa violation est sanctionnée par l'État). C'est ce qui la distingue des règles morales, religieuses ou de politesse.</p>
<h4>2. Droit objectif et droits subjectifs</h4>
<p>Le <b>droit objectif</b> est l'ensemble des règles. Les <b>droits subjectifs</b> sont les prérogatives qu'une personne tire de ces règles (droit de propriété, droit à un salaire).</p>
<h4>3. Les branches</h4>
<table><tr><th>Droit public</th><th>Droit privé</th></tr><tr><td>Relations où intervient l'État : droit constitutionnel, administratif, fiscal</td><td>Relations entre particuliers : droit civil, commercial, du travail</td></tr></table>
<p>Le <b>droit pénal</b> (infractions et peines) est souvent classé à part, comme droit mixte.</p>`+X('Ne pas saluer son voisin est-il sanctionné par le droit ? Pourquoi ?','Non : c\'est une règle de politesse ou de morale, sans sanction de l\'État.'),
O(['Connaître les sources écrites et non écrites','Comprendre la hiérarchie des normes'])+R`<h4>1. Les sources écrites</h4>
<div class="box"><b>Hiérarchie des normes</b> (de la plus haute à la plus basse) : Constitution → traités internationaux (ex. Actes uniformes OHADA, textes UEMOA) → lois (votées par l'Assemblée nationale) → règlements (décrets du Président ou du Premier ministre, arrêtés des ministres).</div>
<p>Une norme inférieure doit respecter les normes supérieures.</p>
<h4>2. Les sources non écrites</h4>
<ul><li>La <b>coutume</b> : usage répété et considéré comme obligatoire.</li><li>La <b>jurisprudence</b> : solutions données par les tribunaux, surtout la Cour suprême.</li><li>La <b>doctrine</b> : opinions des professeurs et juristes.</li></ul>
<h4>3. Les codes sénégalais</h4><p>Code de la famille, Code des obligations civiles et commerciales (COCC), Code du travail, Code pénal, Code général des impôts ; et pour le commerce, les <b>Actes uniformes OHADA</b>.</p>`+X('Un décret peut-il être contraire à une loi ?','Non : le décret est inférieur à la loi dans la hiérarchie des normes.'),
O(['Connaître les juridictions sénégalaises','Distinguer premier degré, appel et cassation'])+R`<h4>1. Les principes</h4><p>Gratuité de la justice (en principe), indépendance des juges, droit à un double degré de juridiction.</p>
<h4>2. Les juridictions de l'ordre judiciaire</h4>
<table><tr><th>Juridiction</th><th>Rôle</th></tr>
<tr><td>Tribunal d'instance</td><td>Petits litiges, premier degré</td></tr>
<tr><td>Tribunal de grande instance</td><td>Litiges plus importants, premier degré</td></tr>
<tr><td>Tribunal du travail</td><td>Litiges entre employeurs et salariés</td></tr>
<tr><td>Tribunal de commerce</td><td>Litiges entre commerçants</td></tr>
<tr><td>Cour d'appel</td><td>Rejuge l'affaire (second degré)</td></tr>
<tr><td>Cour suprême</td><td>Vérifie la bonne application du droit (cassation)</td></tr></table>
<p>Il existe aussi le <b>Conseil constitutionnel</b> (conformité des lois à la Constitution), la <b>Cour des comptes</b>, et la <b>CCJA</b> d'Abidjan pour le droit OHADA.</p>
<div class="box">L'<b>appel</b> permet de faire rejuger l'affaire ; le <b>pourvoi en cassation</b> ne rejuge pas les faits, il contrôle seulement l'application du droit.</div>`+X('Un salarié licencié conteste son licenciement. Quel tribunal saisir ?','Le tribunal du travail.'),
O(['Distinguer personne physique et personne morale','Connaître les attributs de la personnalité','Comprendre la capacité juridique'])+R`<h4>1. Les personnes</h4>
<div class="def">Une <b>personne juridique</b> est titulaire de droits et d'obligations. La <b>personne physique</b> est l'être humain ; la <b>personne morale</b> est un groupement (société, association, État) reconnu par le droit.</div>
<h4>2. Les attributs de la personnalité</h4>
<p>Le <b>nom</b>, le <b>domicile</b>, la <b>nationalité</b>, l'<b>état civil</b> (naissance, mariage, décès) et le <b>patrimoine</b>. Une personne morale a aussi un nom (raison sociale), un siège social, un patrimoine.</p>
<h4>3. La capacité</h4>
<p>La <b>capacité de jouissance</b> est l'aptitude à avoir des droits ; la <b>capacité d'exercice</b> est l'aptitude à les exercer seul. Au Sénégal, la majorité est fixée à <b>18 ans</b> : le mineur est représenté par ses parents ou son tuteur ; certains majeurs sont protégés.</p>`+X('Une SARL est-elle une personne physique ou morale ?','Une personne morale.'),
O(['Distinguer droits patrimoniaux et extrapatrimoniaux'])+R`<h4>1. Les droits patrimoniaux</h4>
<p>Évaluables en argent et transmissibles :</p><ul><li><b>Droits réels</b> : sur une chose (droit de propriété sur une maison).</li><li><b>Droits personnels</b> (de créance) : contre une personne (le créancier peut exiger le paiement).</li><li><b>Droits intellectuels</b> : sur une création (droits d'auteur d'un musicien, brevet, marque).</li></ul>
<h4>2. Les droits extrapatrimoniaux</h4><p>Non évaluables en argent : droit à la vie, à l'image, au respect de la vie privée, au nom. Ils sont incessibles et intransmissibles.</p>
<div class="box">La propriété comprend trois prérogatives : l'<b>usus</b> (utiliser), le <b>fructus</b> (percevoir les fruits, comme un loyer), l'<b>abusus</b> (disposer : vendre, donner).</div>`+X('Un propriétaire loue son appartement. Quelle prérogative exerce-t-il ?','Le fructus : il perçoit les loyers.'),
O(['Connaître la charge de la preuve','Distinguer actes et faits juridiques','Connaître les modes de preuve'])+R`<h4>1. La charge de la preuve</h4><div class="box">C'est à celui qui réclame quelque chose de prouver ce qu'il avance.</div>
<h4>2. Actes et faits juridiques</h4><p>Un <b>acte juridique</b> est une manifestation de volonté destinée à produire des effets de droit (contrat, testament). Un <b>fait juridique</b> est un événement qui produit des effets sans que ce soit voulu (accident, naissance).</p>
<h4>3. Les modes de preuve</h4>
<ul><li><b>Écrit</b> : acte <b>authentique</b> (établi par un officier public, comme un notaire) ou acte <b>sous seing privé</b> (signé par les parties). L'écrit électronique est admis sous conditions.</li><li><b>Témoignage</b>, <b>présomptions</b>, <b>aveu</b>, <b>serment</b>.</li></ul>
<p>Les faits juridiques se prouvent par tous moyens ; pour les actes juridiques importants, un écrit est en principe exigé. En matière commerciale, la preuve est libre.</p>`+X('Un accident de la route est-il un acte ou un fait juridique ?','Un fait juridique : ses conséquences ne sont pas voulues.')
],[
['La règle de droit est…',['facultative','générale, obligatoire et coercitive','religieuse','individuelle'],1,'Caractères de la règle de droit.'],
['Au sommet de la hiérarchie des normes se trouve…',['la loi','la Constitution','le décret','la coutume'],1,'La Constitution.'],
['La Cour suprême…',['rejuge les faits','contrôle l\'application du droit','juge les petits litiges','vote les lois'],1,'Rôle de cassation.'],
['Une association est une personne…',['physique','morale','mineure','incapable'],1,'Groupement reconnu par le droit.'],
['La majorité au Sénégal est fixée à…',['16 ans','18 ans','21 ans','25 ans'],1,'18 ans.'],
['Le droit de propriété est un droit…',['réel','personnel','extrapatrimonial','pénal'],0,'Droit sur une chose.'],
['Un acte établi par un notaire est un acte…',['sous seing privé','authentique','verbal','fait juridique'],1,'Établi par un officier public.'],
['Le droit du travail fait partie du droit…',['public','privé','constitutionnel','international'],1,'Relations entre particuliers.']
]);

add('1ère',['Le contrat : formation et validité','Les effets du contrat et son inexécution','La responsabilité civile','Le commerçant (droit OHADA)','Le fonds de commerce','Les actes de commerce et les obligations du commerçant'],[
O(['Définir le contrat','Connaître les conditions de validité','Identifier les vices du consentement'])+R`<h4>1. Définition</h4><div class="def">Le <b>contrat</b> est un accord de volontés entre deux ou plusieurs personnes destiné à créer des obligations (vente, bail, prêt, contrat de travail).</div>
<h4>2. Les conditions de validité</h4>
<ul><li>Le <b>consentement</b> libre et éclairé des parties.</li><li>La <b>capacité</b> de contracter.</li><li>Un <b>objet</b> licite et possible.</li><li>Une <b>cause</b> licite.</li></ul>
<h4>3. Les vices du consentement</h4>
<table><tr><th>Vice</th><th>Définition</th></tr><tr><td>Erreur</td><td>Fausse représentation de la réalité</td></tr><tr><td>Dol</td><td>Manœuvres ou mensonges pour tromper l'autre partie</td></tr><tr><td>Violence</td><td>Pression physique ou morale pour obtenir le consentement</td></tr></table>
<div class="box">Un contrat qui ne respecte pas ces conditions peut être annulé : <b>nullité</b>.</div>`+X('Un vendeur ment sur le kilométrage d\'une voiture pour la vendre. Quel vice ?','Le dol.'),
O(['Comprendre la force obligatoire','Connaître les sanctions de l\'inexécution'])+R`<h4>1. La force obligatoire</h4><p>Le contrat légalement formé tient lieu de loi à ceux qui l'ont conclu : chaque partie doit exécuter ses obligations. Il ne produit en principe d'effets qu'entre les parties (<b>effet relatif</b>).</p>
<h4>2. L'inexécution</h4><p>Si une partie n'exécute pas, l'autre peut, après une <b>mise en demeure</b> :</p>
<ul><li>demander l'<b>exécution forcée</b> ;</li><li>invoquer l'<b>exception d'inexécution</b> (ne pas exécuter sa propre obligation) ;</li><li>demander la <b>résolution</b> (anéantissement) du contrat ;</li><li>réclamer des <b>dommages-intérêts</b>.</li></ul>
<div class="warn">La <b>force majeure</b> (événement imprévisible, irrésistible et extérieur) libère le débiteur de sa responsabilité.</div>`+X('Un fournisseur ne livre pas malgré une mise en demeure. Citez deux recours.','Exécution forcée, résolution du contrat, dommages-intérêts.'),
O(['Distinguer responsabilité contractuelle et délictuelle','Connaître les conditions de la responsabilité'])+R`<h4>1. Les deux responsabilités</h4><p><b>Contractuelle</b> : dommage causé par l'inexécution d'un contrat. <b>Délictuelle</b> (extracontractuelle) : dommage causé à quelqu'un en dehors de tout contrat.</p>
<h4>2. Les conditions</h4><div class="box">Un <b>fait générateur</b> (faute, fait d'une chose ou d'une autre personne) + un <b>dommage</b> + un <b>lien de causalité</b> entre les deux.</div>
<h4>3. Les cas</h4><ul><li>Responsabilité du fait <b>personnel</b> (sa propre faute).</li><li>Du fait des <b>choses</b> (un objet dont on a la garde, un véhicule).</li><li>Du fait d'<b>autrui</b> (parents pour leurs enfants mineurs, employeurs pour leurs salariés).</li></ul>`+X('Un apprenti abîme la voiture d\'un client pendant son travail. Qui est responsable vis-à-vis du client ?','L\'employeur (responsabilité du fait d\'autrui), qui pourra éventuellement se retourner contre l\'apprenti.'),
O(['Définir le commerçant selon l\'OHADA','Connaître les conditions et incompatibilités'])+R`<h4>1. Le droit OHADA</h4><p>L'<b>OHADA</b> (Organisation pour l'harmonisation en Afrique du droit des affaires), créée par le traité de Port-Louis (1993), adopte des <b>Actes uniformes</b> directement applicables dans ses 17 États membres. Le commerçant est régi par l'Acte uniforme relatif au droit commercial général (AUDCG).</p>
<h4>2. Définition</h4><div class="def">Est <b>commerçant</b> celui qui accomplit des actes de commerce et en fait sa profession habituelle.</div>
<h4>3. Les conditions</h4><ul><li>La <b>capacité</b> : un mineur non émancipé ne peut pas être commerçant.</li><li>Pas d'<b>incompatibilité</b> : fonctionnaires, magistrats, avocats, notaires ne peuvent pas être commerçants.</li><li>Pas d'<b>interdiction</b> (suite à une condamnation).</li></ul>
<p>Le commerçant doit s'immatriculer au <b>Registre du commerce et du crédit mobilier</b> (RCCM).</p>
<div class="box">L'OHADA a aussi créé le statut d'<b>entreprenant</b>, simplifié, pour les très petites activités.</div>`+X('Un fonctionnaire peut-il ouvrir un commerce en son nom ?','Non, en principe : il existe une incompatibilité.'),
O(['Connaître les éléments du fonds de commerce','Connaître les opérations sur le fonds'])+R`<h4>1. Définition</h4><div class="def">Le <b>fonds de commerce</b> est l'ensemble des moyens qui permettent au commerçant d'attirer et de conserver une clientèle.</div>
<h4>2. Les éléments</h4>
<table><tr><th>Éléments incorporels</th><th>Éléments corporels</th></tr><tr><td><b>Clientèle</b> et achalandage (essentiels), nom commercial, enseigne, droit au bail, licences, marques</td><td>Matériel, mobilier, marchandises</td></tr></table>
<h4>3. Les opérations</h4><ul><li><b>Vente</b> (cession) du fonds.</li><li><b>Location-gérance</b> : le propriétaire confie l'exploitation à un gérant contre une redevance.</li><li><b>Nantissement</b> : le fonds sert de garantie à un crédit.</li></ul>`+X('L\'enseigne est-elle un élément corporel ou incorporel ?','Incorporel.'),
O(['Classer les actes de commerce','Connaître les obligations du commerçant'])+R`<h4>1. Les actes de commerce</h4>
<ul><li><b>Par nature</b> : achat de biens pour les revendre, opérations de banque, transport, industrie.</li><li><b>Par la forme</b> : la lettre de change, les actes des sociétés commerciales (SARL, SA).</li><li><b>Par accessoire</b> : un acte civil fait par un commerçant pour son commerce (achat d'un camion pour livrer).</li><li><b>Actes mixtes</b> : commerciaux pour une partie, civils pour l'autre (commerçant qui vend à un consommateur).</li></ul>
<h4>2. Les obligations du commerçant</h4>
<ul><li>S'immatriculer au RCCM.</li><li>Tenir une <b>comptabilité</b> conforme au SYSCOHADA.</li><li>Payer les impôts et respecter la concurrence loyale.</li></ul>`+X('Un élève achète des chaussures pour les porter. Est-ce un acte de commerce ?','Non : il n\'achète pas pour revendre ; c\'est un acte civil (mais acte mixte du côté du vendeur commerçant).')
],[
['Le dol est…',['une erreur','une manœuvre pour tromper','une violence','un contrat'],1,'Vice du consentement.'],
['La résolution du contrat entraîne…',['son exécution forcée','son anéantissement','sa signature','sa prolongation'],1,'Le contrat est anéanti.'],
['Les conditions de la responsabilité civile sont…',['fait générateur, dommage, lien de causalité','contrat, prix, chose','faute, amende, prison','capacité, objet, cause'],0,'Trois conditions.'],
['L\'OHADA compte…',['8 États','15 États','17 États','54 États'],2,'17 États membres.'],
['Le commerçant s\'immatricule au…',['RCCM','BRVM','NINEA seulement','tribunal du travail'],0,'Registre du commerce et du crédit mobilier.'],
['L\'élément essentiel du fonds de commerce est…',['le matériel','la clientèle','les marchandises','le bâtiment'],1,'Sans clientèle, pas de fonds.'],
['La lettre de change est un acte de commerce…',['par nature','par la forme','par accessoire','civil'],1,'Toujours commercial, quelle que soit la personne.'],
['La force majeure est un événement…',['prévisible','imprévisible, irrésistible et extérieur','voulu','fautif'],1,'Elle libère le débiteur.']
]);

add('Tle',['Les sociétés commerciales','La constitution et le fonctionnement des sociétés','Le contrat de travail','Les droits des salariés et les syndicats','Les difficultés des entreprises','La protection du consommateur'],[
O(['Définir la société','Comparer SARL, SA, SNC, SAS'])+R`<h4>1. Définition</h4><div class="def">La <b>société</b> est créée par deux ou plusieurs personnes (ou une seule dans certaines formes) qui mettent en commun des biens (des <b>apports</b>) pour partager le bénéfice ou profiter de l'économie qui en résulte. Elle est régie par l'Acte uniforme OHADA sur les sociétés commerciales et le GIE (AUSCGIE).</div>
<h4>2. Les principales formes</h4>
<table><tr><th>Forme</th><th>Associés</th><th>Responsabilité</th></tr>
<tr><td>SNC (nom collectif)</td><td>Au moins 2, commerçants</td><td>Indéfinie et solidaire</td></tr>
<tr><td>SARL</td><td>1 ou plusieurs</td><td>Limitée aux apports</td></tr>
<tr><td>SA (anonyme)</td><td>1 ou plusieurs actionnaires</td><td>Limitée aux apports</td></tr>
<tr><td>SAS (par actions simplifiée)</td><td>1 ou plusieurs</td><td>Limitée aux apports ; fonctionnement libre fixé par les statuts</td></tr></table>
<div class="box">Les montants minimums de capital sont fixés par l'AUSCGIE et peuvent être adaptés par chaque État : on les vérifie dans le texte en vigueur.</div>
<p>Le <b>GIE</b> (groupement d'intérêt économique), très répandu au Sénégal, n'a pas pour but premier de réaliser des bénéfices pour lui-même mais de faciliter l'activité de ses membres.</p>`+X('Dans quelle société les associés répondent-ils des dettes sur tous leurs biens personnels ?','La SNC (responsabilité indéfinie et solidaire).'),
O(['Connaître les étapes de constitution','Connaître les organes de la SARL et de la SA'])+R`<h4>1. La constitution</h4><ol><li>Rédaction et signature des <b>statuts</b>.</li><li>Libération et dépôt des apports.</li><li>Formalités : immatriculation au RCCM ; la société acquiert alors la <b>personnalité morale</b>.</li></ol>
<p>Apports possibles : en <b>numéraire</b> (argent), en <b>nature</b> (biens), en <b>industrie</b> (travail, savoir-faire ; ils ne font pas partie du capital).</p>
<h4>2. Les organes</h4>
<table><tr><th>Société</th><th>Direction</th><th>Décisions collectives</th></tr><tr><td>SARL</td><td>Un ou plusieurs gérants</td><td>Assemblée des associés</td></tr><tr><td>SA</td><td>Conseil d'administration et directeur général (ou administrateur général)</td><td>Assemblée générale des actionnaires</td></tr></table>
<p>Un <b>commissaire aux comptes</b> contrôle les comptes dans la SA et dans les SARL qui dépassent certains seuils.</p>`+X('À partir de quand une société a-t-elle la personnalité morale ?','À partir de son immatriculation au RCCM.'),
O(['Définir le contrat de travail','Distinguer CDD et CDI','Connaître la rupture du contrat'])+R`<h4>1. Définition</h4><div class="def">Le <b>contrat de travail</b> est la convention par laquelle une personne (le travailleur) s'engage à mettre son activité professionnelle, moyennant rémunération, sous la direction et l'autorité d'une autre personne (l'employeur).</div>
<p>Trois éléments : une <b>prestation de travail</b>, une <b>rémunération</b>, un <b>lien de subordination</b>. Au Sénégal, il est régi par le <b>Code du travail</b> (loi de 1997) et les conventions collectives.</p>
<h4>2. Les types</h4><ul><li><b>CDI</b> (durée indéterminée) : forme normale.</li><li><b>CDD</b> (durée déterminée) : cas et durées limités par la loi.</li><li>Contrat d'apprentissage, contrat de stage.</li></ul>
<p>Une <b>période d'essai</b> permet aux deux parties de se tester.</p>
<h4>3. La rupture</h4><p>Démission (par le salarié), licenciement (par l'employeur) pour un motif légitime, avec <b>préavis</b> et indemnités (sauf faute lourde). Un licenciement abusif ouvre droit à des dommages-intérêts devant le tribunal du travail.</p>`+X('Quel élément distingue un salarié d\'un travailleur indépendant ?','Le lien de subordination envers un employeur.'),
O(['Connaître les droits individuels et collectifs','Comprendre le rôle des syndicats'])+R`<h4>1. Les droits individuels</h4><p>Salaire au moins égal au <b>SMIG</b>, durée du travail limitée (40 heures par semaine dans les entreprises non agricoles), heures supplémentaires majorées, congés payés, protection sociale (IPRES, CSS), sécurité et santé au travail.</p>
<h4>2. Les droits collectifs</h4><ul><li><b>Liberté syndicale</b> : adhérer ou non à un syndicat.</li><li><b>Délégués du personnel</b> : représentent les salariés auprès de l'employeur.</li><li><b>Droit de grève</b>, garanti par la Constitution, exercé dans le cadre des lois (préavis).</li><li><b>Négociation collective</b> : conventions collectives.</li></ul>
<p>L'<b>inspecteur du travail</b> veille au respect de la législation et tente de concilier les parties en cas de conflit.</p>`+X('Qui contrôle l\'application du Code du travail dans les entreprises ?','L\'inspection du travail.'),
O(['Connaître les procédures collectives OHADA'])+R`<h4>1. Le principe</h4><p>L'Acte uniforme OHADA portant organisation des <b>procédures collectives d'apurement du passif</b> aide les entreprises en difficulté et protège les créanciers.</p>
<h4>2. Les procédures</h4>
<table><tr><th>Procédure</th><th>Situation</th><th>But</th></tr>
<tr><td>Conciliation</td><td>Difficultés sans cessation des paiements</td><td>Accord amiable avec les créanciers</td></tr>
<tr><td>Règlement préventif</td><td>Difficultés sérieuses, pas encore de cessation des paiements</td><td>Éviter la cessation par un concordat</td></tr>
<tr><td>Redressement judiciaire</td><td>Cessation des paiements, entreprise sauvable</td><td>Continuer l'activité grâce à un plan</td></tr>
<tr><td>Liquidation des biens</td><td>Cessation des paiements, entreprise non sauvable</td><td>Vendre les biens pour payer les créanciers</td></tr></table>
<div class="def">La <b>cessation des paiements</b> est l'impossibilité de faire face au passif exigible avec l'actif disponible.</div>`+X('Une entreprise ne peut plus payer ses dettes et n\'a aucune chance de redressement. Quelle procédure ?','La liquidation des biens.'),
O(['Connaître les droits du consommateur','Identifier les pratiques interdites'])+R`<h4>1. Pourquoi protéger le consommateur ?</h4><p>Face à un professionnel mieux informé, le consommateur est en position de faiblesse.</p>
<h4>2. Ses droits</h4><ul><li>Droit à l'<b>information</b> : affichage des prix, étiquetage, date de péremption.</li><li>Droit à la <b>sécurité</b> des produits.</li><li>Droit à la <b>garantie</b> contre les vices cachés et à la conformité.</li><li>Protection contre les clauses abusives.</li></ul>
<h4>3. Les pratiques interdites</h4><p>Publicité mensongère, vente forcée, refus de vente injustifié, hausse illicite des prix homologués, vente de produits périmés.</p>
<p>Les associations de consommateurs et les services du commerce (contrôle des prix) assurent la défense des consommateurs.</p>`+X('Un commerçant vend du lait périmé. Quel droit du consommateur est violé ?','Le droit à la sécurité (et à l\'information).')
],[
['Dans une SARL, la responsabilité des associés est…',['indéfinie','limitée aux apports','solidaire','illimitée'],1,'Limitée aux apports.'],
['Les sociétés commerciales sont régies par…',['l\'AUSCGIE (OHADA)','le Code de la famille','la Constitution seulement','l\'UEMOA'],0,'Acte uniforme sur les sociétés commerciales et le GIE.'],
['Une société acquiert la personnalité morale par…',['la signature des statuts','l\'immatriculation au RCCM','le premier bénéfice','l\'embauche'],1,'Immatriculation.'],
['Le lien de subordination caractérise…',['le contrat de vente','le contrat de travail','le bail','le prêt'],1,'Le salarié travaille sous l\'autorité de l\'employeur.'],
['Le salaire minimum s\'appelle…',['SMIG','TVA','IPRES','CDD'],0,'Salaire minimum interprofessionnel garanti.'],
['La cessation des paiements, c\'est…',['un bénéfice','l\'impossibilité de payer le passif exigible avec l\'actif disponible','la fin d\'un contrat','une grève'],1,'Définition OHADA.'],
['Une entreprise sauvable en cessation des paiements fait l\'objet…',['d\'une liquidation','d\'un redressement judiciaire','d\'une conciliation','d\'une fusion'],1,'Redressement.'],
['La publicité mensongère est…',['autorisée','interdite','obligatoire','un contrat'],1,'Elle trompe le consommateur.']
]);

(window.SJ_CONTENT=window.SJ_CONTENT||[]).push(D);
})();
