/* Sunu Jàng — Éveil CI à CM1 (Histoire, Géographie, Sciences, Éducation civique) au format v2. */
(function(){const F=window.SJF;if(!F)return;const {ess,p,h,st,q,x,box,ex,meth,warn,info,fig,T}=F;
const push=o=>(window.SJ_CONTENT=window.SJ_CONTENT||[]).push(o);
const both=(lv,subj,list,bank)=>lv.forEach(l=>push(F.aug(F.build(l+'|'+subj,list,bank))));

/* ============ CI / CP ============ */
both(['CI','CP'],'Histoire',[
["Ma famille",ess(["Papa, maman, frères, sœurs : la famille proche.","Grands-parents, oncles, tantes, cousins : la grande famille."])+
ex("Le père de mon père est mon <b>grand-père</b>. La sœur de ma mère est ma <b>tante</b>.")+
q("La mère de ma mère est ma…",["tante","grand-mère","cousine"],1,"grand-mère.")+q("Le fils de mon oncle est mon…",["frère","cousin","neveu"],1,"cousin.")],
["Hier, aujourd'hui, demain",ess(["Hier : c'est passé. Aujourd'hui : maintenant. Demain : c'est à venir."])+
ex("Hier, je suis allé au marché. Aujourd'hui, je vais à l'école. Demain, j'irai chez grand-mère.")+
q("Si aujourd'hui est lundi, demain sera…",["dimanche","mardi","mercredi"],1,"lundi → mardi.")],
["Les jours de la semaine",ess(["7 jours : lundi, mardi, mercredi, jeudi, vendredi, samedi, dimanche."])+
p("lundi · mardi · mercredi · jeudi · vendredi · samedi · dimanche")+
q("Combien de jours dans une semaine ?",["5","7","10"],1,"7 jours.")+q("Après jeudi vient…",["mercredi","vendredi","samedi"],1,"vendredi.")],
["Les fêtes de chez nous",ess(["Fêtes religieuses : Tabaski, Korité, Noël, Magal…","Fête nationale : le <b>4 avril</b> (indépendance)."])+
q("La fête de l'indépendance du Sénégal est le…",["1er janvier","4 avril","25 décembre"],1,"Le 4 avril 1960.")+
box("Aux fêtes, on se pardonne, on partage et on rend visite à la famille.")]
],[["Le frère de mon père est mon…",["cousin","oncle","grand-père","neveu"],1,"oncle."],["Après dimanche vient…",["samedi","lundi","mardi","jeudi"],1,"lundi."],["Fête nationale du Sénégal :",["4 avril","20 août","1er mai","15 juin"],0,"4 avril."]]);

both(['CI','CP'],'Géographie',[
["Ma classe et mon école",ess(["Dans la classe : tableau, bureau du maître, tables-bancs.","À l'école : la cour, les classes, les toilettes, le bureau du directeur."])+
q("Qui dirige l'école ?",["le gardien","le directeur","l'élève"],1,"Le directeur.")+q("Où écrit le maître pour toute la classe ?",["au tableau","sur le sol","sur la porte"],0,"Au tableau.")],
["Ma maison et mon quartier",ess(["Maison : chambres, cuisine, cour.","Quartier : boutique, mosquée ou église, marché, école."])+
q("Où achète-t-on le pain et le sucre ?",["à la boutique","à l'école","au stade"],0,"À la boutique du quartier.")],
["Se repérer : devant, derrière, à droite, à gauche",ess(["Ma main droite : celle qui écrit souvent.","Devant = en face ; derrière = dans le dos."])+
fig(`<svg viewBox="0 0 220 120"><circle cx="110" cy="55" r="16" fill="#F4A21E"/><text x="110" y="100" text-anchor="middle" font-size="13">moi</text><text x="20" y="60" font-size="14">⬅ gauche</text><text x="150" y="60" font-size="14">droite ➡</text><text x="110" y="20" text-anchor="middle" font-size="14">⬆ devant</text></svg>`)+
q("Le tableau est … les élèves.",["devant","derrière"],0,"Les élèves regardent le tableau : il est devant.")],
["Le jour et la nuit, les saisons",ess(["Le jour : il y a le soleil. La nuit : la lune et les étoiles.","Au Sénégal : saison <b>sèche</b> et saison des <b>pluies</b> (hivernage)."])+
q("L'hivernage, c'est la saison…",["sèche","des pluies","froide"],1,"Des pluies, de juillet à octobre environ.")]
],[["Le soleil se voit…",["le jour","la nuit"],0,"Le jour."],["La saison des pluies s'appelle…",["l'hivernage","l'harmattan","l'été"],0,"L'hivernage."],["Je dors souvent…",["le jour","la nuit"],1,"La nuit."]]);

both(['CI','CP'],'Sciences (IST)',[
["Mon corps",ess(["La tête, le tronc, les bras et les jambes.","Je prends soin de mon corps : je me lave, je mange bien, je dors."])+
q("Avec quoi marche-t-on ?",["les bras","les jambes","la tête"],1,"Les jambes.")],
["Mes cinq sens",ess(["Voir (yeux), entendre (oreilles), sentir (nez), goûter (langue), toucher (peau)."])+
T([['👀','voir'],['👂','entendre'],['👃','sentir'],['👅','goûter'],['✋','toucher']])+
q("Avec quoi sent-on l'odeur du thiéboudienne ?",["les yeux","le nez","les oreilles"],1,"Le nez.")],
["Les animaux autour de moi",ess(["Animaux domestiques : vivent avec l'homme (mouton, poule, chat).","Animaux sauvages : vivent libres (lion, singe)."])+
q("Le mouton est un animal…",["domestique","sauvage"],0,"Il vit avec l'homme.")],
["Les plantes",ess(["Une plante a des racines, une tige, des feuilles.","Elle a besoin d'eau, de lumière et de terre."])+
q("Qu'est-ce qui est sous la terre ?",["les feuilles","les racines","les fleurs"],1,"Les racines.")],
["L'eau et la propreté",ess(["Je me lave les mains avec du savon avant de manger et après les toilettes.","Je bois de l'eau propre."])+
q("Quand se lave-t-on les mains ?",["avant de manger","jamais","seulement le soir"],0,"Avant de manger et après les toilettes.")+
box("Les mains sales donnent des maladies (diarrhée…).")]
],[["Combien de sens avons-nous ?",["3","5","7","4"],1,"5 sens."],["Animal sauvage :",["chèvre","lion","poule","âne"],1,"lion."],["Une plante a besoin…",["d'eau et de lumière","de sucre","de sel","de rien"],0,"Eau, lumière, terre."]]);

both(['CI','CP'],'Éducation civique',[
["Bonjour, merci, pardon",ess(["Je salue les gens : « Bonjour ».","Je remercie : « Merci ». Je m'excuse : « Pardon »."])+
q("On te donne un cadeau, tu dis…",["Pardon","Merci","Au revoir"],1,"Merci.")],
["Respecter les autres",ess(["Je ne me moque pas, je ne frappe pas.","Je partage et j'aide."])+
q("Un camarade tombe dans la cour. Je…",["me moque","l'aide à se relever","pars"],1,"Je l'aide.")],
["Ma classe propre",ess(["Je jette les papiers à la poubelle.","Je range mes affaires."])+
q("Où mettre un papier de bonbon ?",["par terre","dans la poubelle","sous la table"],1,"Dans la poubelle.")],
["Le drapeau du Sénégal",ess(["Vert, jaune, rouge, avec une <b>étoile verte</b> au milieu."])+
fig(`<svg viewBox="0 0 150 100"><rect width="50" height="100" fill="#00853F"/><rect x="50" width="50" height="100" fill="#FDEF42"/><rect x="100" width="50" height="100" fill="#E31B23"/><polygon points="75,32 81,49 99,49 85,60 90,77 75,67 60,77 65,60 51,49 69,49" fill="#00853F"/></svg>`)+
q("Quelle est la couleur de l'étoile ?",["jaune","verte","rouge"],1,"L'étoile est verte, sur la bande jaune.")]
],[["Pour s'excuser, on dit…",["Merci","Pardon","Bonjour","Bravo"],1,"Pardon."],["Couleurs du drapeau :",["vert, jaune, rouge","bleu, blanc, rouge","vert, blanc, noir","rouge, noir"],0,"Vert, jaune, rouge."]]);

/* ============ CE1 / CE2 ============ */
both(['CE1','CE2'],'Histoire',[
["La frise du temps",ess(["Une frise range les événements du plus ancien au plus récent.","1 siècle = 100 ans."])+
fig(`<svg viewBox="0 0 320 70"><line x1="10" y1="35" x2="310" y2="35" stroke="#0B5D44" stroke-width="4"/><g font-size="11" text-anchor="middle"><circle cx="60" cy="35" r="6" fill="#F4A21E"/><text x="60" y="60">1960</text><text x="60" y="20">Indépendance</text><circle cx="220" cy="35" r="6" fill="#F4A21E"/><text x="220" y="60">2026</text><text x="220" y="20">Aujourd'hui</text></g></svg>`)+
q("1960 est … 2026.",["avant","après"],0,"1960 est plus ancien.")],
["Mon village ou ma ville autrefois",ess(["Autrefois : cases en paille, puits, charrettes.","Aujourd'hui : maisons en ciment, robinets, voitures."])+
q("Autrefois, on puisait l'eau…",["au robinet","au puits","au supermarché"],1,"Au puits.")],
["Les métiers d'hier et d'aujourd'hui",ess(["Métiers anciens : forgeron, griot, tisserand.","Métiers récents : informaticien, mécanicien, chauffeur."])+
q("Qui travaille le fer ?",["le griot","le forgeron","le pêcheur"],1,"Le forgeron.")],
["Les grands personnages du Sénégal",ess(["<b>Lat Dior</b> : résistant contre la colonisation.","<b>Léopold Sédar Senghor</b> : premier président (1960)."])+
q("Le premier président du Sénégal est…",["Lat Dior","Senghor","Abdou Diouf"],1,"Léopold Sédar Senghor, en 1960.")+
info("Cheikh Ahmadou Bamba, El Hadji Malick Sy et d'autres guides religieux ont aussi marqué l'histoire du pays.")]
],[["1 siècle = … ans",["10","100","1 000","50"],1,"100 ans."],["Premier président :",["Senghor","Wade","Diouf","Sall"],0,"Senghor."],["Le griot garde…",["le fer","la mémoire des familles","les moutons","les champs"],1,"La mémoire."]]);

both(['CE1','CE2'],'Géographie',[
["Le plan de la classe",ess(["Un plan = un dessin vu <b>d'en haut</b>, en petit.","Une légende explique les symboles."])+
q("Un plan montre les choses vues…",["de côté","d'en haut","de dessous"],1,"D'en haut.")],
["Les points cardinaux",ess(["Nord, Sud, Est, Ouest.","Le soleil se lève à l'<b>Est</b> et se couche à l'<b>Ouest</b>."])+
q("Le soleil se lève à…",["l'Ouest","l'Est","au Nord"],1,"À l'Est.")+q("Dakar est à l'… du Sénégal.",["Est","Ouest"],1,"Au bord de l'océan, à l'Ouest.")],
["Ma région",ess(["Le Sénégal compte <b>14 régions</b>.","Chaque région a une capitale (Thiès, Kaolack, Ziguinchor…)."])+
q("Combien de régions au Sénégal ?",["10","14","20"],1,"14 régions.")],
["Les paysages du Sénégal",ess(["Côte et plages, fleuves, savane, forêt en Casamance, désert au Nord."])+
q("Où trouve-t-on la forêt dense ?",["en Casamance","à Dakar","à Louga"],0,"Au Sud, en Casamance.")],
["Les métiers de la campagne et de la ville",ess(["Campagne : cultivateur, éleveur, pêcheur.","Ville : commerçant, fonctionnaire, ouvrier."])+
q("L'éleveur s'occupe…",["des champs","des animaux","des voitures"],1,"Des animaux.")]
],[["Le soleil se couche à…",["l'Est","l'Ouest","au Nord","au Sud"],1,"Ouest."],["Le Sénégal a … régions",["10","14","12","8"],1,"14."],["Métier de la campagne :",["cultivateur","banquier","pilote","caissier"],0,"cultivateur."]]);

both(['CE1','CE2'],'Sciences (IST)',[
["Le squelette et les muscles",ess(["Le squelette : les os qui soutiennent le corps.","Les muscles font bouger les os."])+
q("Le crâne protège…",["le cœur","le cerveau","l'estomac"],1,"Le cerveau.")],
["Les dents",ess(["Je me brosse les dents 2 fois par jour.","Trop de sucre donne des caries."])+
q("Combien de fois se brosser les dents par jour ?",["0","au moins 2","10"],1,"Au moins matin et soir.")],
["La nourriture",ess(["Aliments de force (riz, mil), de construction (poisson, viande, œufs), de protection (fruits, légumes)."])+
q("Le poisson est un aliment de…",["force","construction","protection"],1,"Il construit le corps.")],
["Les animaux : nourriture et déplacement",ess(["Herbivore : mange des plantes. Carnivore : de la viande. Omnivore : les deux.","On se déplace en marchant, volant, nageant, rampant."])+
q("Le lion est…",["herbivore","carnivore","omnivore"],1,"Il mange de la viande.")+q("Le serpent se déplace en…",["volant","rampant","sautant"],1,"En rampant.")],
["La plante qui pousse",ess(["Graine → germination → jeune plante.","Il faut eau, chaleur, air."])+
q("Une graine sans eau…",["germe","ne germe pas"],1,"L'eau est nécessaire.")],
["Le paludisme",ess(["Maladie transmise par le <b>moustique</b>.","Je dors sous une moustiquaire, je vide les eaux stagnantes."])+
q("Le paludisme est transmis par…",["la mouche","le moustique","le chat"],1,"Le moustique anophèle.")+
warn("Fièvre forte ? Va vite au poste de santé.")]
],[["Les muscles servent à…",["bouger","voir","respirer seulement","digérer"],0,"Bouger."],["Le mouton est…",["herbivore","carnivore","omnivore","insectivore"],0,"herbivore."],["Contre le paludisme :",["moustiquaire","bonbons","soleil","sable"],0,"La moustiquaire."]]);

both(['CE1','CE2'],'Éducation civique',[
["Les règles de la classe",ess(["Lever le doigt pour parler, arriver à l'heure, respecter le matériel."])+
q("Pour parler en classe, je…",["crie","lève le doigt","me lève"],1,"Je lève le doigt.")],
["Les droits de l'enfant",ess(["Droit d'aller à l'école, d'être soigné, d'être protégé, de jouer."])+
q("Un enfant a le droit…",["d'aller à l'école","de ne jamais manger","de travailler dans la mine"],0,"Le droit à l'éducation.")],
["Sur la route",ess(["Je traverse au passage piéton, je regarde à gauche puis à droite.","Feu rouge : stop. Vert : je peux passer."])+
q("Au feu rouge, le piéton…",["peut passer","attend"],1,"Pour les voitures, il passe au vert piéton.")],
["Protéger la nature",ess(["Je ne coupe pas les arbres, je ne jette pas de sachets plastiques.","Je plante un arbre."])+
q("Le sachet plastique jeté par terre…",["pollue","est bon pour le sol"],0,"Il pollue et tue les animaux.")]
],[["Avant de traverser, je regarde…",["en l'air","à gauche et à droite","mes pieds","derrière"],1,"Gauche puis droite."],["Un droit de l'enfant :",["être soigné","conduire","voter","fumer"],0,"Être soigné."]]);

/* ============ CM1 ============ */
push(F.aug(F.build('CM1|Histoire',[
["Les sources de l'histoire",ess(["Sources écrites (livres, lettres), orales (griots), matérielles (objets, monuments)."])+
q("Le griot est une source…",["écrite","orale","matérielle"],1,"Il raconte : source orale.")],
["Les premiers hommes",ess(["Ils vivaient de chasse, pêche et cueillette.","Ils ont découvert le feu et taillé la pierre."])+
q("Une grande découverte des premiers hommes :",["le feu","la télévision","l'avion"],0,"Le feu.")],
["Les grands empires",ess(["Ghana (IVe–XIe s.), Mali (XIIIe–XVe s., Soundiata Keïta), Songhaï."])+
q("Le fondateur de l'empire du Mali est…",["Soundiata Keïta","Lat Dior","El Hadj Omar"],0,"Soundiata Keïta, vers 1235.")],
["La traite négrière",ess(["Du XVIe au XIXe siècle, des millions d'Africains déportés vers l'Amérique.","Gorée en est un symbole."])+
q("Quelle île sénégalaise symbolise la traite ?",["Gorée","Carabane","Saint-Louis"],0,"L'île de Gorée.")],
["Les royaumes du Sénégal",ess(["Djolof, Cayor, Baol, Sine, Saloum, Walo…","Le Cayor : Lat Dior, damel résistant."])+
q("Lat Dior était le damel du…",["Cayor","Sine","Walo"],0,"Le Cayor.")]
],[["Source écrite :",["un livre","un griot","une poterie","une chanson"],0,"Un livre."],["Empire de Soundiata :",["Mali","Ghana","Songhaï","Djolof"],0,"Mali."],["Royaume de Lat Dior :",["Cayor","Saloum","Baol","Fouta"],0,"Cayor."]])));

push(F.aug(F.build('CM1|Géographie',[
["Lire une carte",ess(["Titre, légende, échelle, orientation (Nord).","La légende explique les couleurs et symboles."])+
q("Où trouve-t-on la signification des symboles ?",["dans le titre","dans la légende","dans l'échelle"],1,"La légende.")],
["Le Sénégal et ses voisins",ess(["Voisins : Mauritanie, Mali, Guinée, Guinée-Bissau. La Gambie est à l'intérieur.","À l'Ouest : l'océan Atlantique."])+
q("Quel pays est enclavé dans le Sénégal ?",["le Mali","la Gambie","la Guinée"],1,"La Gambie.")],
["Le relief et les fleuves",ess(["Pays plutôt plat ; point haut au Sud-Est (environ 580 m).","Fleuves : Sénégal, Gambie, Casamance, Saloum."])+
q("Le fleuve au Nord du pays :",["Casamance","Sénégal","Gambie"],1,"Le fleuve Sénégal.")],
["Le climat",ess(["Climat tropical : saison sèche et saison des pluies.","Il pleut plus au Sud qu'au Nord."])+
q("Où pleut-il le plus ?",["au Nord","au Sud"],1,"En Casamance, au Sud.")],
["Les activités économiques",ess(["Agriculture (arachide, mil, riz), pêche, élevage, tourisme, mines, pétrole et gaz."])+
q("Le Sénégal est connu pour la culture de…",["l'arachide","le café","le blé"],0,"L'arachide.")]
],[["Voisin du Sénégal :",["Mali","Maroc","Niger","Ghana"],0,"Mali."],["Océan à l'Ouest :",["Indien","Atlantique","Pacifique","Arctique"],1,"Atlantique."],["Fleuve du Sud :",["Casamance","Sénégal","Niger","Nil"],0,"Casamance."]])));

push(F.aug(F.build('CM1|Sciences (IST)',[
["La digestion",ess(["Bouche → œsophage → estomac → intestins.","Les aliments sont transformés pour nourrir le corps."])+
st([["Bouche","on mâche"],["Estomac","on brasse"],["Intestin grêle","les nutriments passent dans le sang"]])+
q("Où commence la digestion ?",["dans l'estomac","dans la bouche"],1,"Dans la bouche, avec les dents et la salive.")],
["La respiration",ess(["On inspire de l'air riche en oxygène, on expire du gaz carbonique.","Les poumons font cet échange."])+
q("Quel organe sert à respirer ?",["le cœur","les poumons","le foie"],1,"Les poumons.")],
["Les aliments",ess(["Manger varié : énergie, construction, protection.","Trop de sucre, de sel ou de gras : mauvais pour la santé."])+
q("Les fruits sont des aliments de…",["protection","force","construction"],0,"Ils apportent des vitamines.")],
["Les maladies hydriques",ess(["Choléra, diarrhée, bilharziose : par l'eau sale.","Boire de l'eau potable, se laver les mains."])+
q("Pour éviter le choléra :",["boire de l'eau propre","nager dans la mare","manger sans se laver les mains"],0,"Eau potable et hygiène.")],
["Les états de l'eau",ess(["Solide (glace), liquide (eau), gazeux (vapeur).","Chauffer : glace → eau → vapeur."])+
q("La glace qui fond devient…",["vapeur","eau liquide"],1,"Fusion : solide → liquide.")],
["Le circuit électrique",ess(["Pile + fils + ampoule, circuit fermé : l'ampoule s'allume.","Ne jamais toucher les prises du courant de la maison."])+
q("Si le circuit est ouvert, l'ampoule…",["s'allume","ne s'allume pas"],1,"Le courant ne passe pas.")+warn("Le courant de la maison est dangereux : il peut tuer.")]
],[["On expire…",["de l'oxygène","du gaz carbonique","de l'eau seulement","du sang"],1,"Gaz carbonique."],["La vapeur est l'état…",["solide","liquide","gazeux","fondu"],2,"gazeux."],["Maladie de l'eau sale :",["choléra","rhume","fracture","carie"],0,"choléra."]])));

push(F.aug(F.build('CM1|Éducation civique',[
["La famille et la communauté",ess(["La famille protège et éduque.","Dans la communauté : entraide (teranga), respect des anciens."])+
q("La « teranga », c'est…",["l'hospitalité","la colère","la paresse"],0,"L'hospitalité sénégalaise.")],
["L'école, lieu de vie",ess(["On y apprend et on y vit ensemble.","Respect du règlement, du maître et des camarades."])+
q("Le règlement intérieur sert à…",["bien vivre ensemble","punir sans raison"],0,"Organiser la vie commune.")],
["La commune",ess(["Dirigée par le <b>maire</b> et le conseil municipal, élus.","Elle s'occupe de l'état civil, des marchés, de la propreté."])+
q("Qui dirige la commune ?",["le maire","le gouverneur","le directeur d'école"],0,"Le maire.")],
["Les symboles de la République",ess(["Drapeau vert-jaune-rouge, hymne « Le Lion rouge », devise « Un Peuple – Un But – Une Foi »."])+
q("La devise du Sénégal :",["Un Peuple – Un But – Une Foi","Liberté – Égalité – Fraternité","Travail – Famille"],0,"Un Peuple – Un But – Une Foi.")],
["La santé de tous",ess(["Vaccination, hygiène, eau potable.","Le poste de santé soigne les malades du quartier."])+
q("Les vaccins servent à…",["protéger des maladies","grandir plus vite"],0,"Ils protègent.")]
],[["Hymne du Sénégal :",["Le Lion rouge","La Marseillaise","Le Baobab","Teranga"],0,"Le Lion rouge."],["Le maire est…",["élu","nommé par l'école","choisi par tirage","héritier"],0,"Élu."]])));
})();
