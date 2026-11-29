/* Sunu Jàng — Série G (STEG : sciences et techniques économiques et de gestion)
   Comptabilité selon le SYSCOHADA révisé : 2nde G, 1ère G, Terminale G. Clés « niveau-G|Comptabilité ». */
(function(){const R=String.raw;
const f=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ');
// écriture de journal : [compte débité, compte crédité, libellé, montant débit, montant crédit]
const jr=(rows,date)=>`<div class="jr-wrap"><table class="jr">${date?`<caption>${date}</caption>`:''}<tr><th colspan="2">Comptes</th><th>Libellé</th><th>Débit</th><th>Crédit</th></tr>${rows.map(r=>`<tr><td>${r[0]||''}</td><td>${r[1]||''}</td><td class="lib">${r[2]}</td><td class="n">${r[3]?f(r[3]):''}</td><td class="n">${r[4]?f(r[4]):''}</td></tr>`).join('')}</table></div>`;
const D={chapters:{},lessons:{},bank:{}};
function add(lv,chap,les,bank){const k=lv+'-G|Comptabilité';D.chapters[k]=chap;les.forEach((h,i)=>{D.lessons[k+'|'+i]={dur:Math.max(8,Math.round(h.replace(/<[^>]+>/g,'').length/170)),html:h}});D.bank[k]=bank}

/* ===================== 2nde G ===================== */
add('2nde',['L\'entreprise et ses flux','Le patrimoine et le bilan','Le compte et la partie double','Le plan comptable SYSCOHADA','Journal, grand livre et balance','Charges, produits et résultat'],[
R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Définir l'entreprise et son rôle</li><li>Identifier les flux réels et monétaires</li><li>Comprendre à quoi sert la comptabilité</li></ul></div>
<h4>1. L'entreprise</h4>
<div class="def">Une <b>entreprise</b> est une organisation qui combine des moyens (travail, capital, matières) pour produire des biens ou des services destinés à être vendus, dans le but de réaliser un <b>bénéfice</b>.</div>
<p>Exemples : une boutique de quartier, un atelier de couture, la Sonatel, une société de transport.</p>
<h4>2. Les flux</h4>
<p>L'entreprise échange en permanence avec ses partenaires (fournisseurs, clients, banque, État, personnel).</p>
<table><tr><th>Flux</th><th>Définition</th><th>Exemple</th></tr>
<tr><td><b>Réel</b></td><td>Mouvement de biens ou de services</td><td>Livraison de marchandises</td></tr>
<tr><td><b>Monétaire</b> (financier)</td><td>Mouvement d'argent</td><td>Paiement par chèque</td></tr></table>
<div class="box">Chaque flux réel entraîne en général un flux monétaire <b>en sens inverse</b> : l'entreprise reçoit des marchandises (flux réel entrant) et paie le fournisseur (flux monétaire sortant).</div>
<p>Si le paiement est différé (à crédit), il naît une <b>dette</b> (envers un fournisseur) ou une <b>créance</b> (sur un client).</p>
<h4>3. La comptabilité</h4>
<div class="def">La <b>comptabilité générale</b> enregistre, classe et résume tous les flux de l'entreprise, en unités monétaires (francs CFA), pour connaître son patrimoine et son résultat.</div>
<p>Dans l'espace OHADA (17 pays dont le Sénégal), elle suit un référentiel commun : le <b>SYSCOHADA révisé</b>, appliqué depuis 2018.</p>
<div class="box">Utilité : informer le chef d'entreprise, les banques, l'État (impôts), les associés ; servir de preuve en cas de litige.</div>
<div class="warn">Les cours trouvés sur internet utilisent souvent le plan comptable <b>français</b> : ses numéros de comptes sont différents. Au Sénégal, on utilise toujours le <b>SYSCOHADA</b>.</div>
<div class="exo"><p>Mme Diop, commerçante, achète des tissus à crédit chez un grossiste. Identifiez le flux réel et la conséquence financière.</p>
<details><summary>Voir la correction</summary><p>Flux réel : entrée de tissus (marchandises) chez Mme Diop. Comme le paiement est différé, il n'y a pas encore de flux monétaire : il naît une <b>dette</b> envers le fournisseur, qui sera réglée plus tard (flux monétaire sortant).</p></details></div>`,
R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Distinguer emplois et ressources</li><li>Établir un bilan simplifié</li><li>Calculer les capitaux propres</li></ul></div>
<h4>1. Le patrimoine</h4>
<div class="def">Le <b>patrimoine</b> d'une entreprise est l'ensemble de ses <b>biens</b> et <b>créances</b> (ce qu'elle possède) et de ses <b>dettes</b> (ce qu'elle doit) à une date donnée.</div>
<h4>2. Le bilan</h4>
<p>Le bilan est un tableau en deux parties, qui présente le patrimoine à une date (souvent le 31 décembre).</p>
<table><tr><th>ACTIF (emplois)</th><th>PASSIF (ressources)</th></tr>
<tr><td><b>Actif immobilisé</b> : terrains, bâtiments, matériel, véhicules (biens durables)</td><td><b>Capitaux propres</b> : capital apporté, résultat</td></tr>
<tr><td><b>Actif circulant</b> : stocks, créances clients</td><td><b>Dettes financières</b> : emprunts à long terme</td></tr>
<tr><td><b>Trésorerie-actif</b> : banque, caisse</td><td><b>Passif circulant</b> : fournisseurs, dettes fiscales et sociales</td></tr></table>
<div class="box">Le bilan est toujours équilibré : \[\text{Total actif} = \text{Total passif}\]Capitaux propres \(=\) Actif \(-\) Dettes.</div>
<h4>3. Exemple</h4>
<div class="ex">L'entreprise « Ndar Services » possède au 31/12 : un local 6 000 000 F, du matériel 2 500 000 F, des marchandises 1 200 000 F, des créances clients 800 000 F, en banque 1 500 000 F. Elle doit 3 000 000 F à une banque (emprunt) et 1 000 000 F à ses fournisseurs.
<p>Total actif \(= 6\,000\,000 + 2\,500\,000 + 1\,200\,000 + 800\,000 + 1\,500\,000 = 12\,000\,000\) F.</p>
<p>Dettes \(= 3\,000\,000 + 1\,000\,000 = 4\,000\,000\) F, donc capitaux propres \(= 12\,000\,000 - 4\,000\,000 = 8\,000\,000\) F.</p></div>
<div class="meth"><ol><li>Classer chaque élément : bien durable, bien circulant, trésorerie, dette.</li><li>Placer les biens et créances à l'actif, les dettes au passif.</li><li>Calculer les capitaux propres par différence.</li><li>Vérifier l'égalité des totaux.</li></ol></div>
<div class="exo"><p>Actif total : 25 000 000 F ; emprunt : 7 000 000 F ; dettes fournisseurs : 3 000 000 F. Calculer les capitaux propres.</p>
<details><summary>Voir la correction</summary><p>\(25\,000\,000 - 7\,000\,000 - 3\,000\,000 = 15\,000\,000\) F.</p></details></div>`,
R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Comprendre ce qu'est un compte</li><li>Appliquer le principe de la partie double</li><li>Calculer le solde d'un compte</li></ul></div>
<h4>1. Le compte</h4>
<div class="def">Un <b>compte</b> est un tableau qui enregistre les augmentations et les diminutions d'un élément (banque, clients, achats…). Il a deux colonnes : le <b>débit</b> à gauche, le <b>crédit</b> à droite.</div>
<p>On le représente souvent en « T » : nom et numéro en haut, débit à gauche, crédit à droite.</p>
<h4>2. Le fonctionnement</h4>
<table><tr><th>Type de compte</th><th>Augmente au</th><th>Diminue au</th></tr>
<tr><td>Actif (banque, caisse, clients, matériel)</td><td>Débit</td><td>Crédit</td></tr>
<tr><td>Passif (capital, emprunts, fournisseurs)</td><td>Crédit</td><td>Débit</td></tr>
<tr><td>Charges (achats, salaires)</td><td>Débit</td><td>—</td></tr>
<tr><td>Produits (ventes)</td><td>Crédit</td><td>—</td></tr></table>
<h4>3. La partie double</h4>
<div class="box">Toute opération touche <b>au moins deux comptes</b> : un compte est débité et un autre est crédité <b>du même montant</b>. \[\text{Total des débits} = \text{Total des crédits}\]</div>
<div class="meth"><b>Pour trouver l'écriture</b> : se demander « qu'est-ce qui entre ? » (on débite) et « d'où cela vient-il ? » (on crédite). L'argent ou le bien reçu va au débit, la source au crédit.</div>
<div class="ex">On dépose 200 000 F de la caisse à la banque : la banque augmente (débit 521), la caisse diminue (crédit 571).</div>
<h4>4. Le solde</h4>
<p>Solde \(=\) total débit \(-\) total crédit. S'il est positif, le solde est <b>débiteur</b> ; s'il est négatif, il est <b>créditeur</b>.</p>
<div class="ex">Compte Banque : débits 900 000 F, crédits 650 000 F. Solde débiteur de 250 000 F (l'entreprise a 250 000 F en banque).</div>
<div class="exo"><p>On paie un fournisseur 150 000 F par chèque. Quel compte est débité, lequel est crédité ?</p>
<details><summary>Voir la correction</summary><p>La dette fournisseur diminue : on <b>débite</b> 401 Fournisseurs. La banque diminue : on <b>crédite</b> 521 Banques. Montant : 150 000 F des deux côtés.</p></details></div>`,
R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Connaître les classes du SYSCOHADA</li><li>Retenir les comptes les plus utilisés</li><li>Lire un numéro de compte</li></ul></div>
<h4>1. Les classes</h4>
<table><tr><th>Classe</th><th>Contenu</th></tr>
<tr><td>1</td><td>Comptes de ressources durables (capital, réserves, résultat, emprunts)</td></tr>
<tr><td>2</td><td>Comptes d'actif immobilisé (terrains, bâtiments, matériel)</td></tr>
<tr><td>3</td><td>Comptes de stocks</td></tr>
<tr><td>4</td><td>Comptes de tiers (fournisseurs, clients, personnel, État)</td></tr>
<tr><td>5</td><td>Comptes de trésorerie (banque, caisse)</td></tr>
<tr><td>6</td><td>Comptes de charges des activités ordinaires</td></tr>
<tr><td>7</td><td>Comptes de produits des activités ordinaires</td></tr>
<tr><td>8</td><td>Autres charges et autres produits (hors activités ordinaires, HAO)</td></tr>
<tr><td>9</td><td>Engagements hors bilan et comptabilité analytique</td></tr></table>
<p>Les classes 1 à 5 sont les comptes de <b>bilan</b> ; les classes 6 à 8 sont les comptes de <b>gestion</b> (résultat).</p>
<h4>2. Les comptes à connaître</h4>
<table><tr><th>N°</th><th>Intitulé</th></tr>
<tr><td>101</td><td>Capital social</td></tr><tr><td>162</td><td>Emprunts auprès des établissements de crédit</td></tr>
<tr><td>244</td><td>Matériel et mobilier de bureau</td></tr><tr><td>245</td><td>Matériel de transport</td></tr>
<tr><td>311</td><td>Marchandises</td></tr>
<tr><td>401</td><td>Fournisseurs, dettes en compte</td></tr><tr><td>411</td><td>Clients</td></tr>
<tr><td>4431</td><td>État, TVA facturée sur ventes</td></tr><tr><td>4452</td><td>État, TVA récupérable sur achats</td></tr>
<tr><td>521</td><td>Banques locales</td></tr><tr><td>571</td><td>Caisse</td></tr>
<tr><td>601</td><td>Achats de marchandises</td></tr><tr><td>622</td><td>Locations et charges locatives</td></tr><tr><td>661</td><td>Rémunérations directes versées au personnel national</td></tr>
<tr><td>701</td><td>Ventes de marchandises</td></tr><tr><td>706</td><td>Services vendus</td></tr></table>
<div class="box">Un numéro se lit de gauche à droite, du général au particulier : <b>6</b> (charges) → <b>60</b> (achats) → <b>601</b> (achats de marchandises).</div>
<div class="warn">En France, la banque est au 512 et les achats de marchandises au 607 : au Sénégal (SYSCOHADA), c'est <b>521</b> et <b>601</b>.</div>
<div class="exo"><p>Dans quelle classe se trouve le compte « Clients » ? Quel est son numéro ?</p>
<details><summary>Voir la correction</summary><p>Classe 4 (comptes de tiers), numéro 411.</p></details></div>`,
R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Passer une écriture au journal</li><li>Reporter au grand livre</li><li>Établir et contrôler la balance</li></ul></div>
<h4>1. Le circuit comptable</h4>
<div class="box">Pièce justificative (facture, chèque, reçu) → <b>journal</b> (ordre chronologique) → <b>grand livre</b> (classement par compte) → <b>balance</b> (contrôle) → états financiers.</div>
<h4>2. Le journal</h4>
<p>Chaque écriture comporte : la date, le numéro et l'intitulé des comptes débités puis crédités, le libellé (référence de la pièce), les montants.</p>
<div class="ex">Le 2 mars, M. Fall crée son entreprise en apportant 5 000 000 F déposés en banque. Le 5 mars, il achète du mobilier de bureau 800 000 F payé par chèque.
${jr([['521','','Banques',5000000,''],['','101','Capital social','',5000000],['','','Apport initial, 02/03','','']],'2 mars')}
${jr([['244','','Matériel et mobilier de bureau',800000,''],['','521','Banques','',800000],['','','Chèque n° 001, 05/03','','']],'5 mars')}</div>
<h4>3. Le grand livre</h4>
<p>On reporte chaque montant dans le compte concerné. Le compte 521 Banques a ici un débit de 5 000 000 F et un crédit de 800 000 F : solde débiteur de 4 200 000 F.</p>
<h4>4. La balance</h4>
<table><tr><th>Compte</th><th>Débit</th><th>Crédit</th><th>Solde D</th><th>Solde C</th></tr>
<tr><td>101</td><td></td><td>5 000 000</td><td></td><td>5 000 000</td></tr>
<tr><td>244</td><td>800 000</td><td></td><td>800 000</td><td></td></tr>
<tr><td>521</td><td>5 000 000</td><td>800 000</td><td>4 200 000</td><td></td></tr>
<tr><th>Total</th><th>5 800 000</th><th>5 800 000</th><th>5 000 000</th><th>5 000 000</th></tr></table>
<div class="box">Contrôle : total des débits \(=\) total des crédits, et total des soldes débiteurs \(=\) total des soldes créditeurs.</div>
<div class="warn">Une balance équilibrée ne prouve pas l'absence d'erreur : une écriture oubliée ou passée dans le mauvais compte ne déséquilibre pas la balance.</div>
<div class="exo"><p>Le 10 mars, M. Fall retire 300 000 F de la banque pour alimenter la caisse. Passez l'écriture.</p>
<details><summary>Voir la correction</summary>${jr([['571','','Caisse',300000,''],['','521','Banques','',300000],['','','Retrait bancaire, 10/03','','']])}</details></div>`,
R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Distinguer charges et produits</li><li>Calculer le résultat</li><li>Présenter un compte de résultat simplifié</li></ul></div>
<h4>1. Charges et produits</h4>
<div class="def">Une <b>charge</b> est une consommation de ressources qui diminue le patrimoine (achats, loyers, salaires, électricité). Un <b>produit</b> est un enrichissement (ventes, prestations de services).</div>
<p>Charges : classe 6 (et 8 pour les HAO) ; produits : classe 7 (et 8).</p>
<h4>2. Le résultat</h4>
<div class="box">\[\text{Résultat} = \text{Produits} - \text{Charges}\]Résultat positif : <b>bénéfice</b>. Résultat négatif : <b>perte</b>.</div>
<div class="ex">Au cours de l'année, une boutique a vendu pour 18 000 000 F de marchandises. Ses charges : achats 11 000 000 F, loyer 1 200 000 F, salaires 2 400 000 F, électricité et eau 600 000 F, transport 800 000 F.
<p>Charges \(= 16\,000\,000\) F. Résultat \(= 18\,000\,000 - 16\,000\,000 = 2\,000\,000\) F : bénéfice.</p></div>
<h4>3. Le compte de résultat</h4>
<p>Il présente toutes les charges et tous les produits de l'exercice. Le résultat apparaît aussi au <b>passif du bilan</b>, dans les capitaux propres (compte 13).</p>
<div class="box">Le bilan montre ce que l'entreprise <b>possède et doit</b> à une date ; le compte de résultat montre ce qu'elle a <b>gagné ou perdu</b> pendant l'année.</div>
<div class="warn">L'achat d'un véhicule n'est pas une charge : c'est une <b>immobilisation</b> (classe 2), car le bien sert plusieurs années.</div>
<div class="exo"><p>Produits : 9 500 000 F ; charges : 10 200 000 F. Quel est le résultat ?</p>
<details><summary>Voir la correction</summary><p>\(9\,500\,000 - 10\,200\,000 = -700\,000\) F : c'est une <b>perte</b> de 700 000 F.</p></details></div>`
],[
['Quel référentiel comptable utilise-t-on au Sénégal ?',['Le SYSCOHADA révisé','Le plan comptable français','Les normes américaines','Aucun référentiel'],0,'Le Sénégal applique le SYSCOHADA révisé, commun aux pays de l\'OHADA.'],
['Dans le bilan, les capitaux propres se trouvent…',['à l\'actif','au passif','dans le compte de résultat','dans la balance seulement'],1,'Les capitaux propres sont des ressources : ils figurent au passif.'],
['Capitaux propres = ?',['Actif + Dettes','Actif − Dettes','Produits − Charges','Dettes − Actif'],1,'Les capitaux propres sont ce qui reste quand on retire les dettes de l\'actif.'],
['Un compte d\'actif augmente…',['au débit','au crédit','jamais','au solde'],0,'Les comptes d\'actif augmentent au débit et diminuent au crédit.'],
['Quel est le numéro du compte Banques dans le SYSCOHADA ?',['512','521','571','411'],1,'521 Banques locales (512 est le numéro français).'],
['Le compte 601 enregistre…',['les ventes de marchandises','les achats de marchandises','le capital','la caisse'],1,'601 = Achats de marchandises ; 701 = Ventes de marchandises.'],
['Si les charges dépassent les produits, l\'entreprise fait…',['un bénéfice','une perte','un emprunt','un apport'],1,'Résultat = Produits − Charges ; s\'il est négatif, c\'est une perte.'],
['Dans quel document les opérations sont-elles enregistrées par ordre chronologique ?',['Le grand livre','La balance','Le journal','Le bilan'],2,'Le journal enregistre les écritures jour après jour.']
]);

/* ===================== 1ère G ===================== */
add('1ère',['Achats et ventes de marchandises','La TVA','Réductions commerciales et financières','Les modes de règlement et les effets de commerce','L\'escompte et l\'encaissement des effets','Les charges de personnel','L\'acquisition des immobilisations'],[
R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Enregistrer un achat et une vente de marchandises</li><li>Distinguer opérations au comptant et à crédit</li><li>Enregistrer un retour de marchandises</li></ul></div>
<h4>1. Les comptes utilisés</h4>
<table><tr><th>Opération</th><th>Compte</th></tr><tr><td>Achat de marchandises</td><td>601 Achats de marchandises (débit)</td></tr><tr><td>Vente de marchandises</td><td>701 Ventes de marchandises (crédit)</td></tr><tr><td>Fournisseur (achat à crédit)</td><td>401 Fournisseurs (crédit)</td></tr><tr><td>Client (vente à crédit)</td><td>411 Clients (débit)</td></tr></table>
<h4>2. Achat à crédit</h4>
<div class="ex">Le 4 avril, la société Teranga Commerce achète des marchandises : 500 000 F HT, TVA 18 % = 90 000 F, net à payer 590 000 F (facture n° F12).
${jr([['601','','Achats de marchandises',500000,''],['4452','','État, TVA récupérable sur achats',90000,''],['','401','Fournisseurs','',590000],['','','Facture n° F12','','']],'4 avril')}</div>
<h4>3. Vente à crédit</h4>
<div class="ex">Le 10 avril, elle vend des marchandises : 800 000 F HT, TVA 144 000 F, TTC 944 000 F (facture n° V07).
${jr([['411','','Clients',944000,''],['','701','Ventes de marchandises','',800000],['','4431','État, TVA facturée sur ventes','',144000],['','','Facture n° V07','','']],'10 avril')}</div>
<h4>4. Au comptant</h4>
<p>Si l'opération est payée immédiatement, on remplace 401 ou 411 par le compte de trésorerie : 521 Banques ou 571 Caisse.</p>
<h4>5. Retour de marchandises</h4>
<p>Le retour annule tout ou partie de la facture : on passe l'écriture <b>inverse</b> pour le montant retourné (facture d'avoir).</p>
<div class="ex">Teranga Commerce renvoie au fournisseur des articles défectueux pour 50 000 F HT : 401 au débit (59 000), 601 au crédit (50 000) et 4452 au crédit (9 000).</div>
<div class="exo"><p>Une vente au comptant par chèque : 300 000 F HT, TVA 18 %. Passez l'écriture.</p>
<details><summary>Voir la correction</summary><p>TVA \(= 54\,000\) F ; TTC \(= 354\,000\) F.</p>${jr([['521','','Banques',354000,''],['','701','Ventes de marchandises','',300000],['','4431','État, TVA facturée sur ventes','',54000]])}</details></div>`,
R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Calculer la TVA</li><li>Distinguer TVA collectée et TVA récupérable</li><li>Calculer et enregistrer la TVA due</li></ul></div>
<h4>1. Le principe</h4>
<div class="def">La <b>taxe sur la valeur ajoutée</b> (TVA) est un impôt payé par le consommateur final. L'entreprise la <b>collecte</b> sur ses ventes et la <b>récupère</b> sur ses achats ; elle reverse la différence à l'État.</div>
<div class="box">Taux normal au Sénégal : <b>18 %</b>.\[\text{TVA} = \text{HT} \times 0{,}18 \qquad \text{TTC} = \text{HT} \times 1{,}18 \qquad \text{HT} = \frac{\text{TTC}}{1{,}18}\]</div>
<div class="ex">Prix TTC 236 000 F : HT \(= \dfrac{236\,000}{1{,}18} = 200\,000\) F ; TVA \(= 36\,000\) F.</div>
<h4>2. Les comptes</h4>
<table><tr><th>Compte</th><th>Rôle</th></tr><tr><td>4431 État, TVA facturée sur ventes</td><td>TVA collectée (crédit)</td></tr><tr><td>4452 État, TVA récupérable sur achats</td><td>TVA déductible sur achats (débit)</td></tr><tr><td>4451 État, TVA récupérable sur immobilisations</td><td>TVA déductible sur investissements (débit)</td></tr><tr><td>4441 État, TVA due ou crédit de TVA</td><td>Ce qu'on doit verser à l'État</td></tr></table>
<h4>3. La TVA due</h4>
<div class="box">\[\text{TVA due} = \text{TVA collectée} - \text{TVA récupérable}\]Si le résultat est négatif, c'est un <b>crédit de TVA</b>, reporté sur le mois suivant.</div>
<div class="ex">En avril : TVA collectée 144 000 F, TVA récupérable 90 000 F. TVA due \(= 54\,000\) F.
${jr([['4431','','État, TVA facturée sur ventes',144000,''],['','4452','État, TVA récupérable sur achats','',90000],['','4441','État, TVA due','',54000],['','','Liquidation TVA avril','','']],'30 avril')}
${jr([['4441','','État, TVA due',54000,''],['','521','Banques','',54000],['','','Paiement TVA avril','','']],'15 mai')}</div>
<div class="warn">La TVA n'est ni une charge ni un produit pour l'entreprise : elle ne passe jamais dans les comptes 6 et 7.</div>
<div class="exo"><p>Un mois : ventes 2 000 000 F HT, achats 1 500 000 F HT. Calculez la TVA due.</p>
<details><summary>Voir la correction</summary><p>Collectée : 360 000 F ; récupérable : 270 000 F ; TVA due \(= 90\,000\) F.</p></details></div>`,
R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Calculer une facture avec réductions</li><li>Distinguer réductions commerciales et escompte</li><li>Enregistrer la facture</li></ul></div>
<h4>1. Les réductions</h4>
<table><tr><th>Réduction</th><th>Motif</th><th>Nature</th></tr>
<tr><td>Rabais</td><td>Défaut de qualité ou de conformité</td><td>Commerciale</td></tr>
<tr><td>Remise</td><td>Quantité importante ou client fidèle</td><td>Commerciale</td></tr>
<tr><td>Ristourne</td><td>Chiffre d'affaires atteint sur une période</td><td>Commerciale</td></tr>
<tr><td>Escompte</td><td>Paiement avant l'échéance ou comptant</td><td><b>Financière</b></td></tr></table>
<h4>2. Le calcul de la facture</h4>
<div class="meth"><ol><li>Montant brut.</li><li>− réductions commerciales, l'une après l'autre (« en cascade ») → <b>net commercial</b>.</li><li>− escompte (calculé sur le net commercial) → <b>net financier</b>.</li><li>+ TVA 18 % calculée sur le net financier → <b>net à payer</b> (TTC).</li></ol></div>
<div class="ex">Brut 1 000 000 F ; remise 10 % ; escompte 2 %.
<p>Net commercial \(= 1\,000\,000 - 100\,000 = 900\,000\) F. Escompte \(= 900\,000 \times 0{,}02 = 18\,000\) F. Net financier \(= 882\,000\) F. TVA \(= 882\,000 \times 0{,}18 = 158\,760\) F. Net à payer \(= 1\,040\,760\) F.</p></div>
<h4>3. L'enregistrement</h4>
<div class="box">Les réductions commerciales <b>sur facture</b> ne sont pas enregistrées : on comptabilise directement le net commercial. L'<b>escompte</b> est enregistré : chez l'acheteur, <b>773 Escomptes obtenus</b> (produit) ; chez le vendeur, <b>673 Escomptes accordés</b> (charge).</div>
<div class="ex">Chez l'acheteur :
${jr([['601','','Achats de marchandises',900000,''],['4452','','État, TVA récupérable sur achats',158760,''],['','401','Fournisseurs','',1040760],['','773','Escomptes obtenus','',18000]])}
<p>Contrôle : \(900\,000 + 158\,760 = 1\,040\,760 + 18\,000 = 1\,058\,760\).</p></div>
<div class="warn">Les réductions accordées <b>après</b> la facture (sur facture d'avoir) s'enregistrent en 6019 (chez l'acheteur) et 7019 (chez le vendeur).</div>
<div class="exo"><p>Brut 400 000 F, rabais 5 %, puis remise 10 %. Calculez le net commercial.</p>
<details><summary>Voir la correction</summary><p>Après rabais : \(400\,000 \times 0{,}95 = 380\,000\) F. Après remise : \(380\,000 \times 0{,}9 = 342\,000\) F.</p></details></div>`,
R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Connaître les modes de règlement</li><li>Définir la lettre de change et le billet à ordre</li><li>Enregistrer la création d'un effet chez le fournisseur et chez le client</li><li>Enregistrer l'endossement</li></ul></div>
<h4>1. Les modes de règlement</h4>
<div class="def">Un <b>mode de règlement</b> est un moyen qui permet d'encaisser une créance ou de payer une dette.</div>
<p>On distingue deux grands modes :</p>
<ul><li>le <b>règlement au comptant</b> : en espèces (571 Caisse), par chèque bancaire ou postal, par carte bancaire ou par monnaie électronique (521 Banques) ;</li><li>le <b>règlement à terme</b> par les <b>effets de commerce</b>.</li></ul>
<h4>2. Les effets de commerce</h4>
<div class="def">Un <b>effet de commerce</b> est un titre négociable qui permet à son propriétaire de l'utiliser (le transmettre ou le négocier) avant l'<b>échéance</b>. C'est soit une <b>lettre de change</b> (LC, appelée aussi <b>traite</b>), soit un <b>billet à ordre</b> (BO).</div>
<table><tr><th>Terme</th><th>Qui est-ce ?</th></tr>
<tr><td><b>Tireur</b></td><td>Le fournisseur (le créancier), qui crée la lettre de change</td></tr>
<tr><td><b>Tiré</b></td><td>Le client (le débiteur), qui doit payer</td></tr>
<tr><td><b>Bénéficiaire</b></td><td>Celui qui recevra l'argent : le tireur lui-même ou une autre personne</td></tr>
<tr><td><b>Valeur nominale</b> (VN)</td><td>Le montant inscrit sur l'effet</td></tr>
<tr><td><b>Échéance</b></td><td>La date de paiement</td></tr></table>
<div class="box"><b>Lettre de change (traite)</b> : document par lequel le <b>tireur</b> demande au <b>tiré</b> de payer une somme d'argent, à lui-même ou à un bénéficiaire, à une date donnée appelée échéance.<br><b>Billet à ordre</b> : document par lequel le <b>client</b> s'engage envers son fournisseur à payer une somme donnée à une date donnée. C'est le client qui l'établit.</div>
<h4>3. La création d'un effet</h4>
<p>La créance (ou la dette) ordinaire est transformée en effet : on « vide » le compte du client ou du fournisseur pour la <b>valeur nominale</b>.</p>
<table><tr><th>Compte</th><th>Intitulé</th><th>Abréviation</th></tr>
<tr><td>412</td><td>Clients, effets à recevoir</td><td>CEAR</td></tr>
<tr><td>402</td><td>Fournisseurs, effets à payer</td><td>FEAP</td></tr>
<tr><td>482</td><td>Fournisseurs d'investissements, effets à payer</td><td>—</td></tr></table>
<p><b>Si l'entreprise est fournisseur</b> (elle tire une traite sur son client ou reçoit un billet à ordre) :</p>
${jr([['412','','Clients, effets à recevoir','VN',''],['','411','Clients','','VN'],['','','Traite n° … acceptée','','']])}
<p><b>Si l'entreprise est cliente</b> (elle accepte une traite ou souscrit un billet à ordre) :</p>
${jr([['401','','Fournisseurs','VN',''],['','402','Fournisseurs, effets à payer','','VN'],['','','LC n° … acceptée','','']])}
<p>Pour l'achat d'une immobilisation, on utilise <b>481</b> puis <b>482</b> à la place de 401 et 402.</p>
<div class="warn"><b>Attention à la consignation.</b> Les emballages consignés (compte 4194 Clients, dettes pour emballages et matériels consignés) n'entrent pas dans l'effet de commerce : on retire le montant de la consignation du net à payer pour obtenir la valeur de l'effet.</div>
<h4>4. Application : Jolof Jus</h4>
<div class="ex"><p><b>01/12</b> : facture n° 5 du GIE Bokk Liggéey : 200 kg de citron à 750 F le kg, transport 25 000 F HT, TVA 18 %. Le même jour, le GIE tire sur Jolof Jus la LC n° 10, acceptée.</p>
<p>Brut \(= 200 \times 750 = 150\,000\) F ; + transport 25 000 F → HT \(= 175\,000\) F ; TVA \(= 31\,500\) F ; NAP \(= 206\,500\) F.</p>
${jr([['602','','Achats de matières premières',175000,''],['4452','','État, TVA récupérable',31500,''],['','401','Fournisseurs','',206500],['','','Facture n° 5 du GIE','','']],'01/12')}
${jr([['401','','Fournisseurs',206500,''],['','402','Fournisseurs, effets à payer','',206500],['','','LC n° 10 acceptée','','']],'01/12')}
<p><b>05/12</b> : facture n° 20 à Auchan : 50 bouteilles de jus à 2 000 F, remise 10 %, transport 5 000 F, TVA 18 %, consignation de 50 bouteilles à 118 F l'une.</p>
<table><tr><td>Brut \(50 \times 2\,000\)</td><td class="n">100 000</td></tr><tr><td>− Remise 10 %</td><td class="n">10 000</td></tr><tr><td>Net commercial</td><td class="n">90 000</td></tr><tr><td>+ Port</td><td class="n">5 000</td></tr><tr><td>Net hors taxes</td><td class="n">95 000</td></tr><tr><td>+ TVA 18 %</td><td class="n">17 100</td></tr><tr><td>TTC</td><td class="n">112 100</td></tr><tr><td>+ Consignation \(50 \times 118\)</td><td class="n">5 900</td></tr><tr><th>Net à payer</th><th class="n">118 000</th></tr></table>
${jr([['411','','Clients',118000,''],['','702','Ventes de produits finis','',90000],['','707','Produits accessoires (port)','',5000],['','4431','État, TVA facturée','',17100],['','4194','Clients, dettes pour emballages consignés','',5900],['','','Facture n° 20','','']],'05/12')}
<p><b>15/12</b> : facture n° 25 de CFAO Auto : véhicule de livraison 4 000 000 F HT, TVA 18 %, règlement par BO n° 17 au 15/02.</p>
${jr([['245','','Matériel de transport',4000000,''],['4451','','État, TVA récupérable sur immobilisations',720000,''],['','481','Fournisseurs d\'investissements','',4720000]],'15/12')}
${jr([['481','','Fournisseurs d\'investissements',4720000,''],['','482','Fournisseurs d\'invest., effets à payer','',4720000],['','','BO n° 17','','']],'15/12')}
<p><b>20/12</b> : on tire sur Auchan la traite n° 18, échéance 10/02. Valeur de l'effet : <b>112 100 F</b>, et non 118 000 F, car la consignation n'entre pas dans l'effet.</p>
${jr([['412','','Clients, effets à recevoir',112100,''],['','411','Clients','',112100],['','','Traite n° 18','','']],'20/12')}</div>
<div class="warn">Le client se débite au <b>411</b> (Clients), jamais au 401 : le 401 est réservé aux fournisseurs. C'est une erreur fréquente quand on recopie vite.</div>
<h4>5. La circulation des effets : l'endossement</h4>
<div class="def">Avant l'échéance, le porteur peut faire circuler l'effet de deux façons : l'<b>endossement</b> ou la <b>remise à l'escompte</b> (négociation). L'<b>endossement</b> consiste à transférer la propriété de l'effet à un autre bénéficiaire, par exemple pour payer son propre fournisseur. On le reconnaît aux expressions « endossement au profit de » ou « en faveur de ».</div>
<p><b>Endossement direct</b> (on remet au fournisseur un effet qu'on détenait) :</p>
${jr([['401','','Fournisseurs','VN',''],['','412','Clients, effets à recevoir','','VN'],['','','Endossement','','']])}
<p><b>Endossement indirect</b> (l'entreprise tire une LC sur son client X au profit de son fournisseur Y) : l'effet ne passe pas par le 412.</p>
${jr([['401','','Fournisseurs','VN',''],['','411','Clients','','VN'],['','','LC tirée sur X au profit de Y','','']])}
<div class="exo"><p>Le 22/12, Jolof Jus endosse la traite n° 18 (112 100 F) au profit de son fournisseur. Passez l'écriture.</p>
<details><summary>Voir la correction</summary>${jr([['401','','Fournisseurs',112100,''],['','412','Clients, effets à recevoir','',112100],['','','Endossement traite n° 18','','']])}</details></div>`,
R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Calculer les agios d'une remise à l'escompte</li><li>Calculer le net à percevoir</li><li>Passer les écritures de l'escompte et de l'encaissement</li></ul></div>
<h4>1. La remise à l'escompte (négociation)</h4>
<div class="def">La <b>remise à l'escompte</b> consiste à vendre l'effet à la banque avant l'échéance, lorsque l'entreprise a besoin de trésorerie. En échange, la banque prélève des montants appelés <b>agios</b>.</div>
<p>Les agios comprennent :</p>
<ul><li>l'<b>escompte</b> ;</li><li>la <b>commission d'endos</b>, proportionnelle au temps ;</li><li>la <b>commission indépendante</b>, proportionnelle à la valeur nominale ;</li><li>la <b>commission fixe</b>, un montant constant ;</li><li>la <b>taxe sur les activités financières</b> (TAF), au taux de <b>17 %</b>.</li></ul>
<h4>2. Les formules</h4>
<div class="box">\[\text{Escompte} = \frac{V \times t \times n}{36\,000}\]\[\text{Endos} = \frac{V \times t' \times n}{36\,000}\]\[\text{Commission indépendante} = \frac{V \times t''}{100}\]<p>\(V\) = valeur nominale ; \(t\), \(t'\), \(t''\) = taux en % ; \(n\) = nombre de jours.</p>\[\text{Agio HT} = \text{Escompte} + \text{commissions}\]\[\text{Agio TTC} = \text{Agio HT} \times 1{,}17\]\[\text{Net à percevoir} = V - \text{Agio TTC}\]</div>
<div class="warn">La durée \(n\) se compte à partir de la date de remise à l'escompte jusqu'à l'échéance : on ne compte pas le jour de la remise, on compte le jour de l'échéance.</div>
<h4>3. Application : Trans-Afrique</h4>
<div class="ex"><p><b>18/03</b> : remise à l'escompte de la LC n° 40 au 17/05 à la banque BICIS, valeur nominale 1 200 000 F. <b>20/03</b> : avis de crédit de la banque. Conditions : escompte 5 %, endos 1,5 %, commission indépendante 0,25 %, commission fixe 3 000 F, TAF 17 %.</p>
<p>Durée : du 18/03 au 17/05 \(= 13 + 30 + 17 = 60\) jours.</p>
<p>Escompte :\[\frac{1\,200\,000 \times 5 \times 60}{36\,000} = 10\,000\ \text{F}\]Endos :\[\frac{1\,200\,000 \times 1{,}5 \times 60}{36\,000} = 3\,000\ \text{F}\]Commission indépendante :\[\frac{1\,200\,000 \times 0{,}25}{100} = 3\,000\ \text{F}\]Commission fixe : 3 000 F.</p>
<table><tr><td>Agio HT \(= 10\,000 + 3\,000 + 3\,000 + 3\,000\)</td><td class="n">19 000</td></tr><tr><td>Agio TTC \(= 19\,000 \times 1{,}17\)</td><td class="n">22 230</td></tr><tr><th>Net à percevoir \(= 1\,200\,000 - 22\,230\)</th><th class="n">1 177 770</th></tr></table></div>
<h4>4. Le journal de l'escompte</h4>
<table><tr><th>Compte</th><th>Intitulé</th><th>Abréviation</th></tr>
<tr><td>415</td><td>Clients, effets escomptés non échus</td><td>CEENE</td></tr>
<tr><td>565</td><td>Escomptes de crédits ordinaires</td><td>ECO</td></tr>
<tr><td>675</td><td>Escomptes des effets de commerce</td><td>EEC</td></tr></table>
<p><b>Jour de la remise à l'escompte</b> :</p>
${jr([['415','','Clients, effets escomptés non échus',1200000,''],['','412','Clients, effets à recevoir','',1200000],['','','Remise à l\'escompte LC n° 40','','']],'18/03')}
<p><b>Jour de l'avis de crédit</b> :</p>
${jr([['521','','Banques (net)',1177770,''],['675','','Escomptes des effets de commerce (agio TTC)',22230,''],['','565','Escomptes de crédits ordinaires','',1200000],['','','Avis de crédit BICIS','','']],'20/03')}
<p><b>Quand la banque informe que le client a payé</b> (à l'échéance) : la dette envers la banque s'éteint.</p>
${jr([['565','','Escomptes de crédits ordinaires',1200000,''],['','415','Clients, effets escomptés non échus','',1200000],['','','Extinction de la dette','','']],'17/05')}
<h4>5. La remise à l'encaissement</h4>
<p>À l'échéance, le fournisseur peut <b>encaisser directement</b> l'effet, ou le <b>remettre à l'encaissement</b> auprès d'une banque. Dans ce second cas, la banque prélève une commission appelée <b>frais bancaires</b>.</p>
<p><b>Lors de la remise à l'encaissement</b> :</p>
${jr([['512','','Effets à l\'encaissement','V',''],['','412','Clients, effets à recevoir','','V'],['','','Remise à l\'encaissement effet n° …','','']])}
<p><b>Jour de l'avis de crédit</b> :</p>
${jr([['521','','Banques','Net',''],['631','','Frais bancaires','Frais',''],['','512','Effets à l\'encaissement','','V']])}
<div class="exo"><p>Le 05/04, une entreprise remet à l'escompte une LC de 600 000 F à échéance du 04/06. Escompte 6 %, endos 1,2 %, commission indépendante 0,5 %, commission fixe 2 000 F, TAF 17 %. Calculez le net à percevoir.</p>
<details><summary>Voir la correction</summary><p>Durée : \(25 + 31 + 4 = 60\) jours.</p><p>Escompte \(= \dfrac{600\,000 \times 6 \times 60}{36\,000} = 6\,000\) F ; endos \(= \dfrac{600\,000 \times 1{,}2 \times 60}{36\,000} = 1\,200\) F ; indépendante \(= \dfrac{600\,000 \times 0{,}5}{100} = 3\,000\) F ; fixe \(= 2\,000\) F.</p><p>Agio HT \(= 12\,200\) F ; agio TTC \(= 12\,200 \times 1{,}17 = 14\,274\) F ; net \(= 600\,000 - 14\,274 = 585\,726\) F.</p></details></div>`,
R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Passer du salaire brut au salaire net</li><li>Enregistrer la paie</li><li>Enregistrer les charges sociales patronales</li></ul></div>
<h4>1. Du brut au net</h4>
<div class="box">Salaire brut \(-\) retenues salariales (cotisations sociales, impôt retenu à la source) \(=\) salaire net à payer.</div>
<p>Au Sénégal, les cotisations retraite vont à l'<b>IPRES</b> (part salariale et part patronale) ; la <b>Caisse de sécurité sociale</b> (CSS) gère les prestations familiales et les accidents du travail. Les taux sont donnés dans l'énoncé de l'exercice.</p>
<h4>2. Les comptes</h4>
<table><tr><th>Compte</th><th>Intitulé</th></tr><tr><td>661</td><td>Rémunérations directes versées au personnel national</td></tr><tr><td>664</td><td>Charges sociales</td></tr><tr><td>422</td><td>Personnel, rémunérations dues</td></tr><tr><td>431</td><td>Sécurité sociale</td></tr><tr><td>432</td><td>Caisses de retraite</td></tr><tr><td>447</td><td>État, impôts retenus à la source</td></tr></table>
<h4>3. Exemple</h4>
<div class="ex">Salaire brut 300 000 F ; retenue retraite 5,6 % = 16 800 F ; impôt retenu 20 000 F. Net \(= 300\,000 - 16\,800 - 20\,000 = 263\,200\) F.
${jr([['661','','Rémunérations du personnel',300000,''],['','432','Caisses de retraite','',16800],['','447','État, impôts retenus à la source','',20000],['','422','Personnel, rémunérations dues','',263200],['','','Paie de mars','','']])}
<p>Paiement du salaire :</p>${jr([['422','','Personnel, rémunérations dues',263200,''],['','521','Banques','',263200]])}</div>
<h4>4. Les charges patronales</h4>
<p>L'employeur paie aussi ses propres cotisations : 664 au débit, 431 / 432 au crédit. Exemple : part patronale retraite 8,4 % \(= 25\,200\) F.</p>
<div class="warn">Les retenues ne sont pas des charges de l'entreprise : elles sont prises sur le brut, que l'entreprise reverse ensuite aux organismes.</div>
<div class="exo"><p>Brut 450 000 F ; retenues totales 61 200 F. Calculez le net.</p>
<details><summary>Voir la correction</summary><p>\(450\,000 - 61\,200 = 388\,800\) F.</p></details></div>`,
R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Reconnaître une immobilisation</li><li>Calculer le coût d'acquisition</li><li>Enregistrer l'achat d'une immobilisation</li></ul></div>
<h4>1. Qu'est-ce qu'une immobilisation ?</h4>
<div class="def">Une <b>immobilisation</b> est un bien destiné à servir durablement l'entreprise (plus d'un an) : terrain (22), bâtiment (23), matériel (24), logiciel (21).</div>
<h4>2. Le coût d'acquisition</h4>
<div class="box">Prix d'achat net de réductions \(+\) frais nécessaires à la mise en service (transport, installation, droits) ; la TVA récupérable n'en fait pas partie.</div>
<div class="ex">Une machine : prix 4 000 000 F HT, remise 5 %, transport et installation 150 000 F HT. Coût \(= 3\,800\,000 + 150\,000 = 3\,950\,000\) F.</div>
<h4>3. L'enregistrement</h4>
<p>Le fournisseur d'un bien immobilisé est enregistré au compte <b>481 Fournisseurs d'investissements</b> ; la TVA au <b>4451</b>.</p>
<div class="ex">Achat à crédit d'un camion : 15 000 000 F HT, TVA 2 700 000 F.
${jr([['245','','Matériel de transport',15000000,''],['4451','','État, TVA récupérable sur immobilisations',2700000,''],['','481','Fournisseurs d\'investissements','',17700000]])}</div>
<div class="warn">Les petites réparations et l'entretien sont des charges (classe 6), pas des immobilisations. Attention aussi : la TVA sur les véhicules de tourisme n'est en général pas récupérable (règle fiscale à vérifier dans l'énoncé).</div>
<div class="exo"><p>Achat au comptant par chèque d'ordinateurs : 1 200 000 F HT, TVA 18 %. Écriture ?</p>
<details><summary>Voir la correction</summary>${jr([['244','','Matériel et mobilier de bureau',1200000,''],['4451','','TVA récupérable sur immobilisations',216000,''],['','521','Banques','',1416000]])}</details></div>`
],[
['Taux normal de TVA au Sénégal :',['15 %','18 %','20 %','10 %'],1,'Le taux normal de TVA au Sénégal est de 18 %.'],
['Un prix TTC de 118 000 F correspond à un HT de…',['100 000 F','96 760 F','118 000 F','139 240 F'],0,'HT = TTC ÷ 1,18 = 100 000 F.'],
['Lors d\'une vente à crédit, le compte 411 est…',['crédité','débité','soldé','inchangé'],1,'La créance sur le client augmente : 411 au débit.'],
['La TVA due se calcule par :',['TVA récupérable − TVA collectée','TVA collectée − TVA récupérable','Ventes × 18 %','Achats × 18 %'],1,'On reverse à l\'État la TVA collectée diminuée de la TVA récupérable.'],
['L\'escompte obtenu par un acheteur est enregistré au compte…',['673','773','601','701'],1,'773 Escomptes obtenus est un produit financier.'],
['Agio TTC = ?',['Agio HT × 1,17','Agio HT × 1,18','Escompte + TVA','VN − escompte'],0,'La TAF est de 17 %.'],
['Le compte 412 s\'appelle…',['Clients, effets à recevoir','Fournisseurs, effets à payer','Escomptes de crédits ordinaires','Effets à l\'encaissement'],0,'CEAR.'],
['Le compte 481 est utilisé pour…',['les fournisseurs de marchandises','les fournisseurs d\'investissements','les clients','les salaires'],1,'481 Fournisseurs d\'investissements, pour l\'achat d\'immobilisations à crédit.'],
['Le salaire net à payer est enregistré au crédit du compte…',['661','422','431','521'],1,'422 Personnel, rémunérations dues.'],
['Une remise accordée sur la facture est…',['enregistrée en 673','une réduction commerciale non enregistrée','enregistrée en 773','une charge exceptionnelle'],1,'On comptabilise directement le net commercial.']
]);

/* ===================== Terminale G ===================== */
add('Tle',['Les amortissements','Les dépréciations des créances','Les stocks et l\'inventaire','La régularisation des charges et des produits','Les états financiers et les SIG','La comptabilité analytique : coûts complets'],[
R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Comprendre l'amortissement</li><li>Calculer un amortissement linéaire avec prorata</li><li>Établir un plan d'amortissement et passer l'écriture</li></ul></div>
<h4>1. Définition</h4>
<div class="def">L'<b>amortissement</b> constate la perte de valeur d'une immobilisation due à l'usure, au temps ou à l'obsolescence. Il répartit son coût sur sa durée d'utilisation.</div>
<p>Les terrains ne s'amortissent pas en général.</p>
<h4>2. L'amortissement linéaire</h4>
<div class="box">\[\text{Taux} = \frac{100}{\text{durée (années)}} \qquad \text{Annuité} = \text{Base} \times \text{taux}\]La première année, on applique un <b>prorata temporis</b> (en mois) à partir de la date de mise en service.</div>
<div class="ex">Camion acquis le 1er avril N pour 15 000 000 F HT, durée 5 ans (taux 20 %). Annuité pleine : 3 000 000 F. Année N : 9 mois, donc \(3\,000\,000 \times \frac{9}{12} = 2\,250\,000\) F.</div>
<h4>3. Le plan d'amortissement</h4>
<table class="tv"><tr><th>Année</th><th>Base</th><th>Annuité</th><th>Cumul</th><th>VNC</th></tr>
<tr><td>N</td><td>15 000 000</td><td>2 250 000</td><td>2 250 000</td><td>12 750 000</td></tr>
<tr><td>N+1</td><td>15 000 000</td><td>3 000 000</td><td>5 250 000</td><td>9 750 000</td></tr>
<tr><td>N+2</td><td>15 000 000</td><td>3 000 000</td><td>8 250 000</td><td>6 750 000</td></tr>
<tr><td>N+3</td><td>15 000 000</td><td>3 000 000</td><td>11 250 000</td><td>3 750 000</td></tr>
<tr><td>N+4</td><td>15 000 000</td><td>3 000 000</td><td>14 250 000</td><td>750 000</td></tr>
<tr><td>N+5</td><td>15 000 000</td><td>750 000</td><td>15 000 000</td><td>0</td></tr></table>
<p>VNC (valeur nette comptable) \(=\) valeur d'origine \(-\) cumul des amortissements.</p>
<h4>4. L'écriture (au 31/12)</h4>
${jr([['6813','','Dotations aux amortissements des immobilisations corporelles',2250000,''],['','2845','Amortissements du matériel de transport','',2250000],['','','Dotation de l\'exercice N','','']],'31/12/N')}
<div class="warn">L'amortissement est une charge « calculée » : il ne fait sortir aucun argent de la banque.</div>
<div class="exo"><p>Matériel de bureau : 2 400 000 F, acquis le 1er juillet, durée 4 ans. Calculez la dotation de la première année.</p>
<details><summary>Voir la correction</summary><p>Taux 25 %, annuité 600 000 F ; 6 mois : \(600\,000 \times \frac{6}{12} = 300\,000\) F.</p></details></div>`,
R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Reconnaître une créance douteuse</li><li>Calculer et enregistrer une dépréciation</li><li>Enregistrer une créance irrécouvrable</li></ul></div>
<h4>1. Le principe de prudence</h4>
<p>Quand un client risque de ne pas payer (difficultés, litige), on constate cette perte <b>probable</b> à la fin de l'exercice : c'est une <b>dépréciation</b>.</p>
<h4>2. Les étapes</h4>
<div class="meth"><ol><li>Transférer la créance dans <b>416 Créances clients litigieuses ou douteuses</b> (montant TTC).</li><li>Calculer la dépréciation sur le montant <b>HT</b> : dépréciation \(=\) créance HT \(\times\) pourcentage de perte probable.</li><li>Enregistrer la dotation : 659 au débit, <b>491 Dépréciations des comptes clients</b> au crédit.</li></ol></div>
<div class="ex">Le client Ba doit 1 180 000 F TTC (1 000 000 F HT). On estime la perte probable à 40 %.
${jr([['416','','Créances clients douteuses',1180000,''],['','411','Clients','',1180000]])}
<p>Dépréciation \(= 1\,000\,000 \times 40\,\% = 400\,000\) F.</p>
${jr([['659','','Charges pour dépréciations d\'exploitation',400000,''],['','491','Dépréciations des comptes clients','',400000]],'31/12')}</div>
<h4>3. L'année suivante</h4>
<p>On <b>ajuste</b> la dépréciation : si le risque augmente, dotation complémentaire ; s'il diminue, <b>reprise</b> (491 au débit, 759 au crédit).</p>
<h4>4. La créance irrécouvrable</h4>
<p>Si la perte devient certaine, on enregistre la perte en 651 (pertes sur créances clients) pour le HT, on annule la TVA correspondante (4431 au débit) et on solde 416 ; la dépréciation devenue inutile est reprise.</p>
<div class="warn">La dépréciation se calcule toujours sur le montant <b>hors taxes</b> : la TVA pourra être récupérée auprès de l'État si la perte est définitive.</div>
<div class="exo"><p>Créance de 590 000 F TTC, perte probable 60 %. Montant de la dépréciation ?</p>
<details><summary>Voir la correction</summary><p>HT \(= 500\,000\) F ; dépréciation \(= 500\,000 \times 0{,}6 = 300\,000\) F.</p></details></div>`,
R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Comprendre l'inventaire des stocks</li><li>Enregistrer la variation des stocks</li><li>Calculer le coût d'achat des marchandises vendues</li></ul></div>
<h4>1. L'inventaire</h4>
<p>À la fin de l'exercice, on compte physiquement les stocks (inventaire extracomptable) pour connaître le <b>stock final</b>.</p>
<h4>2. La méthode de l'inventaire intermittent</h4>
<div class="box">Au 31/12 : on <b>annule le stock initial</b> et on <b>constate le stock final</b>, avec le compte <b>6031 Variation des stocks de marchandises</b>.</div>
<div class="ex">Stock initial 2 000 000 F ; stock final 2 500 000 F.
${jr([['6031','','Variation des stocks de marchandises',2000000,''],['','311','Marchandises','',2000000],['','','Annulation du stock initial','','']],'31/12')}
${jr([['311','','Marchandises',2500000,''],['','6031','Variation des stocks de marchandises','',2500000],['','','Constatation du stock final','','']],'31/12')}</div>
<p>Variation \(=\) SI \(-\) SF \(= -500\,000\) F : le stock a augmenté, ce qui diminue les charges de l'exercice.</p>
<h4>3. Coût d'achat des marchandises vendues</h4>
<div class="box">\[\text{CAMV} = \text{Achats} + \text{SI} - \text{SF}\]Marge commerciale \(=\) Ventes de marchandises \(-\) CAMV.</div>
<div class="ex">Achats 11 000 000 F : CAMV \(= 11\,000\,000 + 2\,000\,000 - 2\,500\,000 = 10\,500\,000\) F. Ventes 15 000 000 F : marge \(= 4\,500\,000\) F.</div>
<h4>4. Dépréciation des stocks</h4>
<p>Si des articles sont abîmés ou démodés, on peut constater une dépréciation (compte 39 au crédit).</p>
<div class="exo"><p>SI = 800 000 F, SF = 650 000 F, achats = 5 000 000 F. Calculez le CAMV.</p>
<details><summary>Voir la correction</summary><p>\(5\,000\,000 + 800\,000 - 650\,000 = 5\,150\,000\) F.</p></details></div>`,
R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Appliquer le principe d'indépendance des exercices</li><li>Enregistrer les charges et produits constatés d'avance</li><li>Enregistrer les charges à payer et produits à recevoir</li></ul></div>
<h4>1. Le principe</h4>
<div class="box">Chaque exercice ne doit supporter que les charges et produits qui le concernent, quelle que soit la date de paiement : c'est l'<b>indépendance des exercices</b>.</div>
<h4>2. Les quatre cas</h4>
<table><tr><th>Situation au 31/12</th><th>Compte</th></tr>
<tr><td>Charge payée d'avance (concerne l'an prochain)</td><td>476 Charges constatées d'avance</td></tr>
<tr><td>Produit encaissé d'avance</td><td>477 Produits constatés d'avance</td></tr>
<tr><td>Charge de l'exercice pas encore facturée</td><td>408 Fournisseurs, factures non parvenues</td></tr>
<tr><td>Produit de l'exercice pas encore facturé</td><td>418 Clients, produits à recevoir</td></tr></table>
<h4>3. Charge constatée d'avance</h4>
<div class="ex">Le 1er octobre, l'entreprise paie 600 000 F de loyer pour 6 mois. Au 31/12, 3 mois (300 000 F) concernent l'année suivante :
${jr([['476','','Charges constatées d\'avance',300000,''],['','622','Locations et charges locatives','',300000]],'31/12')}</div>
<h4>4. Charge à payer</h4>
<div class="ex">La facture d'électricité de décembre (50 000 F HT) arrivera en janvier :
${jr([['6052','','Fournitures non stockables, électricité',50000,''],['4452','','TVA récupérable sur achats',9000,''],['','408','Fournisseurs, factures non parvenues','',59000]],'31/12')}</div>
<p>Au début de l'exercice suivant, ces écritures sont <b>contre-passées</b> (écriture inverse).</p>
<div class="exo"><p>Une assurance annuelle de 240 000 F est payée le 1er septembre. Quelle part est constatée d'avance au 31/12 ?</p>
<details><summary>Voir la correction</summary><p>8 mois concernent l'année suivante : \(240\,000 \times \frac{8}{12} = 160\,000\) F (476 au débit, 625 Primes d'assurance au crédit).</p></details></div>`,
R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Connaître les états financiers du SYSCOHADA</li><li>Calculer les soldes intermédiaires de gestion</li><li>Interpréter les résultats</li></ul></div>
<h4>1. Les états financiers</h4>
<p>Le SYSCOHADA prévoit : le <b>bilan</b>, le <b>compte de résultat</b>, le <b>tableau des flux de trésorerie</b> et les <b>notes annexes</b>. Les petites entités peuvent utiliser le système minimal de trésorerie.</p>
<h4>2. Les soldes intermédiaires de gestion</h4>
<table><tr><th>Solde</th><th>Calcul simplifié</th></tr>
<tr><td>Marge commerciale</td><td>Ventes de marchandises − coût d'achat des marchandises vendues</td></tr>
<tr><td>Valeur ajoutée (VA)</td><td>Production + marge − consommations venant des tiers</td></tr>
<tr><td>Excédent brut d'exploitation (EBE)</td><td>VA − charges de personnel (− impôts et taxes)</td></tr>
<tr><td>Résultat d'exploitation (RE)</td><td>EBE − dotations + reprises</td></tr>
<tr><td>Résultat financier (RF)</td><td>Revenus financiers − frais financiers</td></tr>
<tr><td>Résultat des activités ordinaires (RAO)</td><td>RE + RF</td></tr>
<tr><td>Résultat HAO</td><td>Produits HAO − charges HAO</td></tr>
<tr><td>Résultat net</td><td>RAO + résultat HAO − impôt sur le résultat</td></tr></table>
<div class="ex">Ventes 15 000 000 ; CAMV 10 500 000 → marge 4 500 000. Services extérieurs 1 300 000 → VA 3 200 000. Personnel 1 800 000 → EBE 1 400 000. Dotations 400 000 → RE 1 000 000. Frais financiers 150 000 → RAO 850 000. Impôt 255 000 → résultat net 595 000 F.</div>
<h4>3. Interpréter</h4>
<p>La VA mesure la richesse créée par l'entreprise ; l'EBE sa performance économique avant les politiques d'amortissement et de financement.</p>
<div class="exo"><p>VA = 5 000 000 F ; charges de personnel = 3 200 000 F ; impôts et taxes = 300 000 F. Calculez l'EBE.</p>
<details><summary>Voir la correction</summary><p>\(5\,000\,000 - 3\,200\,000 - 300\,000 = 1\,500\,000\) F.</p></details></div>`,
R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Distinguer comptabilité générale et analytique</li><li>Répartir les charges indirectes</li><li>Calculer coûts et résultat analytique</li></ul></div>
<h4>1. Pourquoi l'analytique ?</h4>
<p>La comptabilité générale donne un résultat global. La <b>comptabilité analytique</b> calcule le coût et le résultat de <b>chaque produit</b>, pour fixer les prix et choisir les produits rentables.</p>
<h4>2. Charges directes et indirectes</h4>
<div class="def">Une charge <b>directe</b> concerne un seul produit (la matière d'un modèle). Une charge <b>indirecte</b> concerne plusieurs produits (loyer de l'atelier) : on la répartit entre <b>centres d'analyse</b> à l'aide d'<b>unités d'œuvre</b>.</div>
<h4>3. La cascade des coûts</h4>
<div class="box">Coût d'achat (matières) → coût de production (matières consommées + main-d'œuvre + charges de l'atelier) → coût de revient (coût de production des produits vendus + coût de distribution).<br>\[\text{Résultat analytique} = \text{Chiffre d'affaires} - \text{Coût de revient}\]</div>
<div class="ex">Un atelier de couture fabrique 100 boubous. Tissu : 600 000 F ; main-d'œuvre directe : 300 000 F ; charges de l'atelier : 200 000 F. Coût de production \(= 1\,100\,000\) F, soit 11 000 F par boubou. Distribution : 1 000 F par boubou ; coût de revient unitaire 12 000 F. Prix de vente 15 000 F : résultat 3 000 F par boubou, soit 300 000 F pour 100 boubous.</div>
<h4>4. Le coût d'unité d'œuvre</h4>
<div class="box">Coût de l'UO \(=\) total des charges du centre \(\div\) nombre d'unités d'œuvre.</div>
<div class="exo"><p>Le centre « Atelier » a 900 000 F de charges et travaille 600 heures-machine. Quel est le coût de l'heure-machine ?</p>
<details><summary>Voir la correction</summary><p>\(900\,000 \div 600 = 1\,500\) F par heure-machine.</p></details></div>`
],[
['Le taux linéaire d\'un bien amortissable sur 5 ans est…',['5 %','10 %','20 %','25 %'],2,'Taux = 100 ÷ 5 = 20 %.'],
['La dotation aux amortissements est enregistrée au débit du compte…',['2845','6813','521','701'],1,'6813 Dotations aux amortissements des immobilisations corporelles.'],
['La dépréciation d\'une créance se calcule sur le montant…',['TTC','HT','de la TVA','du capital'],1,'On calcule sur le HT : la TVA pourra être récupérée si la perte devient définitive.'],
['CAMV = ?',['Achats + SI − SF','Achats − SI + SF','Ventes − Achats','SI − SF'],0,'Coût d\'achat des marchandises vendues = achats + stock initial − stock final.'],
['Un loyer payé d\'avance pour l\'an prochain est enregistré en…',['477','476','408','418'],1,'476 Charges constatées d\'avance.'],
['VNC = ?',['Valeur d\'origine + amortissements','Valeur d\'origine − cumul des amortissements','Annuité × durée','Prix de vente − coût'],1,'La valeur nette comptable est la valeur d\'origine diminuée du cumul des amortissements.'],
['EBE = ?',['VA − charges de personnel (− impôts et taxes)','Ventes − achats','RE + RF','Marge − amortissements'],0,'L\'excédent brut d\'exploitation se calcule à partir de la valeur ajoutée.'],
['Le résultat analytique d\'un produit = ?',['Coût de production − coût d\'achat','Chiffre d\'affaires − coût de revient','Ventes − TVA','Charges − produits'],1,'Résultat analytique = chiffre d\'affaires − coût de revient.']
]);

(window.SJ_CONTENT=window.SJ_CONTENT||[]).push(D);
})();
