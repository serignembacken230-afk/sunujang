/* Sunu Jàng — Terminale S · Sciences physiques : leçons complètes (cours, méthodes, exemples, exercices corrigés).
   Chargé après les autres fichiers : remplace les résumés de tle-pc-formules.js. */
(function(){const R=String.raw;
(window.SJ_CONTENT=window.SJ_CONTENT||[]).push({lessons:{

'Tle|Sciences physiques|0':{dur:20,html:R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Définir position, vitesse et accélération dans un repère</li><li>Utiliser la base de Frenet pour un mouvement courbe</li><li>Reconnaître et exploiter les mouvements usuels</li></ul></div>
<h4>1. Repérer un mouvement</h4>
<p>On étudie le mouvement d'un point \(M\) dans un <b>référentiel</b> (le solide de référence, muni d'un repère et d'une horloge). Le mouvement dépend du référentiel choisi.</p>
<div class="def">Le <b>vecteur position</b> est \(\overrightarrow{OM} = x\,\vec i + y\,\vec j + z\,\vec k\). Les fonctions \(x(t)\), \(y(t)\), \(z(t)\) sont les <b>équations horaires</b>. La <b>trajectoire</b> est l'ensemble des positions occupées.</div>
<h4>2. Vitesse et accélération</h4>
<div class="box">\[\vec v = \frac{d\overrightarrow{OM}}{dt} \qquad \vec a = \frac{d\vec v}{dt} = \frac{d^2\overrightarrow{OM}}{dt^2}\]En coordonnées : \(v_x = \dot x\), \(a_x = \dot v_x = \ddot x\) (et de même pour \(y\) et \(z\)).</div>
<p>Le vecteur vitesse est toujours <b>tangent à la trajectoire</b>, dans le sens du mouvement. Unités : m/s et m/s².</p>
<div class="ex">\(x(t) = 2t^2 - 3t + 1\) (en m). Alors \(v_x = 4t - 3\) et \(a_x = 4\ \text{m/s}^2\). À \(t = 2\) s : \(v_x = 5\) m/s.</div>
<h4>3. La base de Frenet</h4>
<p>Pour un mouvement courbe, on utilise un repère lié au point mobile : \(\vec\tau\) tangent à la trajectoire et \(\vec n\) normal, dirigé vers le centre de courbure.</p>
<div class="box">\[\vec a = \frac{dv}{dt}\,\vec\tau + \frac{v^2}{\rho}\,\vec n\]\(a_t = \dfrac{dv}{dt}\) est l'accélération tangentielle, \(a_n = \dfrac{v^2}{\rho}\) l'accélération normale (\(\rho\) : rayon de courbure).</div>
<h4>4. Les mouvements usuels</h4>
<table><tr><th>Mouvement</th><th>Caractéristique</th><th>Équations</th></tr>
<tr><td>Rectiligne uniforme</td><td>\(\vec a = \vec 0\)</td><td>\(x = v\,t + x_0\)</td></tr>
<tr><td>Rectiligne uniformément varié</td><td>\(\vec a\) constant, colinéaire à \(\vec v\)</td><td>\(x = \frac{1}{2}a\,t^2 + v_0 t + x_0\)</td></tr>
<tr><td>Circulaire uniforme</td><td>\(v\) constante, \(\vec a\) centripète</td><td>\(a = \dfrac{v^2}{R} = R\,\omega^2\)</td></tr></table>
<div class="box">Relation indépendante du temps (mouvement uniformément varié) :\[v^2 - v_0^2 = 2a\,(x - x_0)\]</div>
<div class="meth"><b>Accéléré ou retardé ?</b> On regarde le signe de \(\vec a \cdot \vec v\) : positif, le mouvement est accéléré ; négatif, il est retardé (décéléré).</div>
<div class="ex">Une voiture roule à 20 m/s et freine avec une décélération de 4 m/s². Distance d'arrêt : \(0 - 20^2 = 2 \times (-4) \times d\), donc \(d = 50\) m. Durée : \(t = \dfrac{20}{4} = 5\) s.</div>
<h4>5. Mouvement circulaire</h4>
<div class="box">\[v = R\,\omega \qquad \omega = \frac{2\pi}{T} = 2\pi N\]\(\omega\) en rad/s, \(T\) période en s, \(N\) fréquence en tours par seconde (Hz).</div>
<div class="warn">Un mouvement circulaire <b>uniforme</b> est accéléré : la vitesse garde la même valeur, mais sa direction change. L'accélération est dirigée vers le centre.</div>
<div class="exo"><p>Un mobile part du repos avec \(a = 2\ \text{m/s}^2\). Quelle distance a-t-il parcourue quand sa vitesse atteint 10 m/s ?</p>
<details><summary>Voir la correction</summary><p>\(v^2 - v_0^2 = 2a\,d\) donne \(100 - 0 = 2 \times 2 \times d\), donc \(d = 25\) m.</p><p>Durée : \(t = \dfrac{v}{a} = 5\) s.</p></details></div>`},

'Tle|Sciences physiques|1':{dur:20,html:R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Énoncer les trois lois de Newton</li><li>Appliquer le théorème du centre d'inertie avec méthode</li><li>Utiliser le théorème de l'énergie cinétique</li></ul></div>
<h4>1. Référentiel galiléen</h4>
<div class="def">Un référentiel est <b>galiléen</b> si le principe d'inertie y est vérifié. Le référentiel terrestre est considéré comme galiléen pour des mouvements de courte durée.</div>
<h4>2. Les trois lois de Newton</h4>
<div class="box"><ul><li><b>1re loi (principe d'inertie)</b> : si \(\sum\vec F = \vec 0\), le centre d'inertie est au repos ou en mouvement rectiligne uniforme.</li>
<li><b>2e loi (théorème du centre d'inertie, TCI)</b> :\[\sum\vec F_{\text{ext}} = m\,\vec a_G\]</li>
<li><b>3e loi (actions réciproques)</b> : \(\vec F_{A/B} = -\vec F_{B/A}\).</li></ul></div>
<h4>3. Méthode de résolution</h4>
<div class="meth"><ol><li>Préciser le <b>système</b> étudié et le <b>référentiel</b> (galiléen).</li><li>Faire le <b>bilan des forces</b> et les représenter sur un schéma.</li><li>Écrire le TCI : \(\sum\vec F = m\vec a\).</li><li>Choisir un repère et <b>projeter</b> sur les axes.</li><li>En déduire l'accélération, puis la vitesse et la position par intégration.</li></ol></div>
<h4>4. Exemple : plan incliné</h4>
<div class="ex">Un solide de masse \(m\) glisse sans frottement sur un plan incliné d'un angle \(\alpha\). Forces : le poids \(\vec P\) et la réaction normale \(\vec R\).
<p>TCI : \(\vec P + \vec R = m\vec a\). Projection sur l'axe parallèle au plan, orienté vers le bas :</p>\[m g \sin\alpha = m a \quad\Rightarrow\quad a = g\sin\alpha\]<p>Avec \(\alpha = 30°\) et \(g = 9{,}8\ \text{m/s}^2\) : \(a = 4{,}9\ \text{m/s}^2\). Le mouvement est rectiligne uniformément accéléré.</p></div>
<div class="ex">Avec une force de frottement \(f\) constante : \(m g\sin\alpha - f = m a\), donc \(a = g\sin\alpha - \dfrac{f}{m}\).</div>
<h4>5. Théorème de l'énergie cinétique</h4>
<div class="box">\[E_c = \frac{1}{2}m v^2 \qquad \Delta E_c = E_{c,\text{final}} - E_{c,\text{initial}} = \sum W(\vec F)\]Travail d'une force constante : \(W = F \times AB \times \cos\theta\). Travail du poids : \(W(\vec P) = m g\,(z_A - z_B)\).</div>
<div class="ex">Une bille lâchée sans vitesse tombe de \(h = 5\) m. \(\frac{1}{2}m v^2 = m g h\), donc \(v = \sqrt{2gh} = \sqrt{98} \approx 9{,}9\) m/s.</div>
<div class="warn">Les forces de contact sans frottement perpendiculaires au déplacement (comme \(\vec R\) ici) ne travaillent pas : \(W = 0\).</div>
<div class="exo"><p>Un ascenseur de 500 kg monte avec une accélération de 1 m/s². Quelle est la tension \(T\) du câble ? (\(g = 10\ \text{m/s}^2\))</p>
<details><summary>Voir la correction</summary><p>Forces : poids \(P = mg\) vers le bas, tension \(T\) vers le haut. TCI projeté sur un axe vertical vers le haut :</p>\[\begin{aligned}T - mg &= ma\\ T &= m(g + a) = 500 \times 11 = 5\,500\ \text{N}\end{aligned}\]</details></div>`},

'Tle|Sciences physiques|2':{dur:22,html:R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Étudier le mouvement d'un projectile dans le champ de pesanteur</li><li>Étudier une particule chargée dans un champ électrique uniforme</li><li>Étudier une particule chargée dans un champ magnétique uniforme</li></ul></div>
<h4>1. Projectile dans le champ de pesanteur</h4>
<p>On néglige les frottements de l'air. Seule force : le poids. Le TCI donne \(m\vec g = m\vec a\), donc :</p>
<div class="box">\[\vec a = \vec g\]</div>
<p>Lancé de l'origine avec une vitesse \(v_0\) faisant un angle \(\alpha\) avec l'horizontale (axe \(Oz\) vers le haut) :</p>
<div class="box">\[\begin{aligned}x(t) &= v_0\cos\alpha\;t\\ z(t) &= -\tfrac{1}{2}g\,t^2 + v_0\sin\alpha\;t\end{aligned}\]Trajectoire (parabole) :\[z = -\frac{g}{2v_0^2\cos^2\alpha}\,x^2 + x\tan\alpha\]</div>
<div class="box">Flèche (hauteur max) : \(h = \dfrac{v_0^2\sin^2\alpha}{2g}\). Portée (retour à \(z = 0\)) : \(d = \dfrac{v_0^2\sin 2\alpha}{g}\), maximale pour \(\alpha = 45°\).</div>
<div class="meth"><ol><li>Écrire \(\vec a = \vec g\) et projeter : \(a_x = 0\), \(a_z = -g\).</li><li>Intégrer avec les conditions initiales pour obtenir \(v_x\), \(v_z\), puis \(x\), \(z\).</li><li>Éliminer \(t\) entre \(x(t)\) et \(z(t)\) pour obtenir la trajectoire.</li><li>Au sommet : \(v_z = 0\). Au sol : \(z = 0\).</li></ol></div>
<h4>2. Particule chargée dans un champ électrique uniforme</h4>
<div class="box">\[\vec F = q\,\vec E \qquad \vec a = \frac{q}{m}\,\vec E \qquad E = \frac{U}{d}\]</div>
<p>Le poids est négligeable devant la force électrique. Si la particule entre <b>perpendiculairement</b> au champ, la trajectoire est une <b>parabole</b> (même calcul que le projectile).</p>
<div class="ex">Accélération entre deux plaques : la variation d'énergie cinétique vaut le travail de la force électrique, \(\frac{1}{2}m v^2 - \frac{1}{2}m v_0^2 = |q|\,U\). Un électron accéléré sous 1 000 V depuis le repos atteint \(v = \sqrt{\dfrac{2eU}{m}} \approx 1{,}9 \times 10^7\) m/s.</div>
<h4>3. Particule chargée dans un champ magnétique uniforme</h4>
<div class="box">Force de Lorentz : \(\vec F = q\,\vec v \wedge \vec B\), de valeur \(F = |q|\,v\,B\) quand \(\vec v \perp \vec B\).</div>
<p>Cette force est perpendiculaire à la vitesse : elle ne travaille pas, donc \(v\) reste constante. Le mouvement est <b>circulaire uniforme</b> de rayon :</p>
<div class="box">\[R = \frac{m\,v}{|q|\,B}\]</div>
<p>Applications : spectrographe de masse (séparer des isotopes), cyclotron.</p>
<div class="warn">Bien distinguer : le champ <b>électrique</b> peut modifier la valeur de la vitesse ; le champ <b>magnétique</b> ne change que sa direction.</div>
<div class="exo"><p>Une balle est lancée horizontalement depuis une hauteur de 1,8 m avec \(v_0 = 5\) m/s. À quelle distance touche-t-elle le sol ? (\(g = 10\ \text{m/s}^2\))</p>
<details><summary>Voir la correction</summary><p>Durée de chute : \(1{,}8 = \frac{1}{2} \times 10 \times t^2\), donc \(t = 0{,}6\) s.</p><p>Distance horizontale : \(x = v_0\,t = 5 \times 0{,}6 = 3\) m.</p></details></div>`},

'Tle|Sciences physiques|3':{dur:18,html:R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Appliquer la loi de la gravitation universelle</li><li>Étudier le mouvement circulaire d'un satellite</li><li>Connaître la 3e loi de Kepler et le satellite géostationnaire</li></ul></div>
<h4>1. Loi de la gravitation universelle</h4>
<div class="box">Deux corps de masses \(m\) et \(m'\) distants de \(d\) s'attirent avec des forces de valeur :\[F = G\,\frac{m\,m'}{d^2} \qquad G = 6{,}67 \times 10^{-11}\ \text{N·m}^2\text{·kg}^{-2}\]</div>
<h4>2. Champ de gravitation terrestre</h4>
<div class="box">À l'altitude \(h\) (rayon terrestre \(R\), masse \(M\)) :\[g(h) = \frac{G\,M}{(R + h)^2} = g_0\,\frac{R^2}{(R + h)^2}\]avec \(g_0 \approx 9{,}8\ \text{m/s}^2\) au sol.</div>
<h4>3. Satellite en orbite circulaire</h4>
<p>On travaille dans le <b>référentiel géocentrique</b>, supposé galiléen. Seule force : l'attraction terrestre, dirigée vers le centre de la Terre. Le TCI donne une accélération centripète :</p>
<div class="box">\[\frac{G\,M}{r^2} = \frac{v^2}{r} \quad\Rightarrow\quad v = \sqrt{\frac{G\,M}{r}} \qquad T = \frac{2\pi r}{v} = 2\pi\sqrt{\frac{r^3}{G\,M}}\]avec \(r = R + h\).</div>
<p>Le mouvement est <b>uniforme</b> et la vitesse ne dépend pas de la masse du satellite.</p>
<h4>4. Troisième loi de Kepler</h4>
<div class="box">\[\frac{T^2}{r^3} = \frac{4\pi^2}{G\,M} = \text{constante}\]Cette constante est la même pour tous les satellites d'un même astre.</div>
<h4>5. Satellite géostationnaire</h4>
<p>Il reste à la verticale d'un même point de l'équateur : orbite dans le <b>plan de l'équateur</b>, même sens de rotation que la Terre, période \(T \approx 86\,164\) s (un jour sidéral). On trouve une altitude d'environ <b>36 000 km</b>. Utilisation : télécommunications, télévision, météo.</p>
<div class="ex">Avec \(g_0 R^2 = GM\) : \(v = \sqrt{\dfrac{g_0 R^2}{R + h}}\). Pour \(R = 6\,400\) km et \(h = 600\) km : \(v = \sqrt{\dfrac{9{,}8 \times (6{,}4\times 10^6)^2}{7{,}0\times 10^6}} \approx 7{,}6 \times 10^3\) m/s.</div>
<div class="warn">Dans les formules, \(r\) est la distance au <b>centre</b> de la Terre : \(r = R + h\), et non l'altitude \(h\) seule. Toujours convertir en mètres.</div>
<div class="exo"><p>Montrer que l'expression de la période s'écrit \(T = 2\pi\sqrt{\dfrac{(R+h)^3}{g_0 R^2}}\).</p>
<details><summary>Voir la correction</summary><p>On a \(T = 2\pi\sqrt{\dfrac{r^3}{GM}}\) avec \(r = R + h\). Au sol, \(g_0 = \dfrac{GM}{R^2}\), donc \(GM = g_0 R^2\).</p><p>En remplaçant : \(T = 2\pi\sqrt{\dfrac{(R+h)^3}{g_0 R^2}}\).</p></details></div>`},

'Tle|Sciences physiques|4':{dur:20,html:R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Établir l'équation différentielle d'un oscillateur</li><li>Connaître la solution et la période propre</li><li>Étudier l'énergie mécanique et l'amortissement</li></ul></div>
<h4>1. Le pendule élastique horizontal</h4>
<p>Un solide de masse \(m\) est attaché à un ressort de raideur \(k\) ; il glisse sans frottement. \(x\) est l'allongement du ressort (écart à la position d'équilibre).</p>
<div class="meth"><ol><li>Système : le solide ; référentiel terrestre galiléen.</li><li>Forces : poids \(\vec P\), réaction \(\vec R\), tension du ressort \(\vec T = -k\,x\,\vec i\).</li><li>TCI projeté sur l'axe horizontal : \(-k\,x = m\,\ddot x\).</li></ol></div>
<div class="box">Équation différentielle :\[\ddot x + \frac{k}{m}\,x = 0\]Solution :\[x(t) = X_m\cos(\omega_0 t + \varphi) \qquad \omega_0 = \sqrt{\frac{k}{m}} \qquad T_0 = 2\pi\sqrt{\frac{m}{k}}\]</div>
<p>\(X_m\) (amplitude) et \(\varphi\) (phase à l'origine) se déterminent avec les <b>conditions initiales</b> \(x(0)\) et \(\dot x(0)\).</p>
<div class="ex">On écarte le solide de 3 cm et on le lâche sans vitesse : \(x(0) = X_m\cos\varphi = 0{,}03\) et \(\dot x(0) = -X_m\omega_0\sin\varphi = 0\). Donc \(\varphi = 0\) et \(X_m = 0{,}03\) m : \(x(t) = 0{,}03\cos(\omega_0 t)\).</div>
<h4>2. Énergie mécanique</h4>
<div class="box">\[E_m = \frac{1}{2}m v^2 + \frac{1}{2}k\,x^2 = \frac{1}{2}k\,X_m^2\]Sans frottement, l'énergie mécanique se <b>conserve</b> : il y a échange permanent entre énergie cinétique et énergie potentielle élastique.</div>
<p>Vitesse maximale (au passage par l'équilibre) : \(v_{\max} = X_m\,\omega_0\).</p>
<h4>3. Le pendule simple</h4>
<div class="box">Pour de petites oscillations (\(\theta\) faible) : \[\ddot\theta + \frac{g}{\ell}\,\theta = 0 \qquad T_0 = 2\pi\sqrt{\frac{\ell}{g}}\]La période ne dépend ni de la masse ni de l'amplitude (si elle est faible).</div>
<h4>4. Oscillations amorties et forcées</h4>
<ul><li><b>Amorties</b> : avec frottements, l'amplitude diminue. Régime <b>pseudo-périodique</b> (faibles frottements) ou <b>apériodique</b> (frottements importants : pas d'oscillation).</li>
<li><b>Forcées</b> : un excitateur impose sa fréquence. Il y a <b>résonance</b> quand la fréquence de l'excitateur est proche de la fréquence propre : l'amplitude devient maximale.</li></ul>
<div class="warn">Ne pas confondre \(\omega_0\) (pulsation, en rad/s), \(f_0 = \dfrac{\omega_0}{2\pi}\) (fréquence, en Hz) et \(T_0 = \dfrac{1}{f_0}\) (période, en s).</div>
<div class="exo"><p>Un ressort de raideur \(k = 40\) N/m porte une masse de 100 g. Calculer la période propre.</p>
<details><summary>Voir la correction</summary><p>\(T_0 = 2\pi\sqrt{\dfrac{m}{k}} = 2\pi\sqrt{\dfrac{0{,}1}{40}} = 2\pi \times 0{,}05 \approx 0{,}31\) s.</p></details></div>`},

'Tle|Sciences physiques|5':{dur:22,html:R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Étudier la charge et la décharge d'un condensateur (dipôle RC)</li><li>Connaître la bobine et le dipôle RL</li><li>Étudier les oscillations électriques libres (circuit LC)</li></ul></div>
<h4>1. Le condensateur</h4>
<div class="box">\[q = C\,u_C \qquad i = \frac{dq}{dt} = C\,\frac{du_C}{dt} \qquad E = \frac{1}{2}C\,u_C^2\]\(C\) est la capacité, en farads (F).</div>
<h4>2. Charge du condensateur (dipôle RC)</h4>
<p>Loi des mailles avec un générateur de tension \(E\) : \(E = R\,i + u_C\), soit :</p>
<div class="box">\[RC\,\frac{du_C}{dt} + u_C = E \qquad u_C(t) = E\left(1 - e^{-t/\tau}\right) \qquad \tau = RC\]</div>
<ul><li>À \(t = \tau\), \(u_C = 0{,}63\,E\) (63 % de la charge).</li><li>Après \(5\tau\), la charge est pratiquement terminée.</li><li>\(\tau\) se lit aussi à l'intersection de la tangente à l'origine avec l'asymptote \(u = E\).</li></ul>
<h4>3. Décharge</h4>
<div class="box">\[RC\,\frac{du_C}{dt} + u_C = 0 \qquad u_C(t) = E\,e^{-t/\tau}\]À \(t = \tau\), \(u_C = 0{,}37\,E\).</div>
<div class="ex">\(R = 10\ \text{k}\Omega\) et \(C = 100\ \mu\text{F}\) : \(\tau = 10^4 \times 10^{-4} = 1\) s. Le condensateur est chargé au bout de 5 s environ.</div>
<h4>4. La bobine et le dipôle RL</h4>
<div class="box">\[u_L = r\,i + L\,\frac{di}{dt} \qquad \tau = \frac{L}{R} \qquad E = \frac{1}{2}L\,i^2\]</div>
<p>La bobine <b>s'oppose aux variations</b> du courant : à la fermeture du circuit, l'intensité s'établit progressivement : \(i(t) = I_0\left(1 - e^{-t/\tau}\right)\).</p>
<h4>5. Oscillations électriques libres (circuit LC)</h4>
<p>Un condensateur chargé se décharge dans une bobine (résistance négligée) :</p>
<div class="box">\[\frac{d^2q}{dt^2} + \frac{1}{LC}\,q = 0 \qquad q(t) = Q_m\cos(\omega_0 t + \varphi)\]\[\omega_0 = \frac{1}{\sqrt{LC}} \qquad T_0 = 2\pi\sqrt{LC}\]</div>
<p>L'énergie totale \(\frac{1}{2}\frac{q^2}{C} + \frac{1}{2}L\,i^2\) se conserve : elle passe du condensateur à la bobine et inversement. Avec une résistance, les oscillations sont <b>amorties</b>.</p>
<div class="meth"><b>Analogie mécanique / électrique</b> : \(x \leftrightarrow q\), \(m \leftrightarrow L\), \(k \leftrightarrow \frac{1}{C}\), frottements \(\leftrightarrow R\). Les deux équations ont la même forme.</div>
<div class="warn">Convertir les unités : \(1\ \mu\text{F} = 10^{-6}\) F, \(1\ \text{mH} = 10^{-3}\) H, \(1\ \text{k}\Omega = 10^3\ \Omega\).</div>
<div class="exo"><p>Un circuit LC a \(L = 0{,}1\) H et \(C = 10\ \mu\text{F}\). Calculer la période propre.</p>
<details><summary>Voir la correction</summary><p>\(T_0 = 2\pi\sqrt{LC} = 2\pi\sqrt{0{,}1 \times 10^{-5}} = 2\pi\sqrt{10^{-6}} = 2\pi \times 10^{-3} \approx 6{,}3 \times 10^{-3}\) s, soit 6,3 ms.</p></details></div>`},

'Tle|Sciences physiques|6':{dur:18,html:R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Interpréter les interférences lumineuses</li><li>Calculer l'interfrange et la différence de marche</li><li>Comprendre la double nature de la lumière (onde et photon)</li></ul></div>
<h4>1. Les fentes de Young</h4>
<p>Une source monochromatique éclaire deux fentes fines très proches \(F_1\) et \(F_2\). Sur un écran, on observe une alternance de <b>franges brillantes et sombres</b> : ce sont des <b>interférences</b>. Elles prouvent la nature <b>ondulatoire</b> de la lumière.</p>
<div class="def">Deux sources sont <b>cohérentes</b> si elles ont la même fréquence et un déphasage constant. On les obtient à partir d'une même source.</div>
<h4>2. Différence de marche</h4>
<div class="box">Pour un point \(M\) de l'écran d'abscisse \(x\) : \[\delta = d_2 - d_1 = \frac{a\,x}{D}\]\(a\) : distance entre les fentes ; \(D\) : distance fentes–écran.</div>
<div class="box"><ul><li>Frange <b>brillante</b> : \(\delta = k\,\lambda\) (\(k\) entier).</li><li>Frange <b>sombre</b> : \(\delta = \left(k + \frac{1}{2}\right)\lambda\).</li></ul></div>
<h4>3. Interfrange</h4>
<div class="box">\[i = \frac{\lambda\,D}{a}\]L'interfrange est la distance entre deux franges brillantes (ou sombres) consécutives.</div>
<div class="ex">\(\lambda = 600\) nm, \(D = 2\) m, \(a = 1\) mm : \(i = \dfrac{600\times 10^{-9} \times 2}{10^{-3}} = 1{,}2 \times 10^{-3}\) m \(= 1{,}2\) mm.</div>
<div class="meth"><b>Mesurer \(\lambda\)</b> : mesurer la longueur de \(n\) interfranges (plus précis qu'une seule), en déduire \(i\), puis \(\lambda = \dfrac{a\,i}{D}\).</div>
<h4>4. L'effet photoélectrique</h4>
<p>Une plaque de zinc éclairée en ultraviolet perd des électrons ; en lumière visible, rien ne se passe, même avec une lumière intense. L'aspect ondulatoire ne l'explique pas : la lumière est aussi formée de <b>photons</b>.</p>
<div class="box">\[E = h\,\nu = \frac{h\,c}{\lambda} \qquad h = 6{,}63 \times 10^{-34}\ \text{J·s}\]Il y a émission si \(\nu \geq \nu_0\) (fréquence seuil). Énergie cinétique max de l'électron : \(E_c = h\nu - W_0\).</div>
<p>Conclusion : la lumière a une <b>double nature</b>, ondulatoire (interférences, diffraction) et corpusculaire (effet photoélectrique).</p>
<div class="warn">\(1\ \text{eV} = 1{,}6 \times 10^{-19}\) J. Les longueurs d'onde sont souvent données en nm : \(1\ \text{nm} = 10^{-9}\) m.</div>
<div class="exo"><p>On mesure 10 interfranges sur 12 mm avec \(a = 0{,}5\) mm et \(D = 1\) m. Calculer \(\lambda\).</p>
<details><summary>Voir la correction</summary><p>\(i = \dfrac{12}{10} = 1{,}2\) mm. \(\lambda = \dfrac{a\,i}{D} = \dfrac{0{,}5\times 10^{-3} \times 1{,}2\times 10^{-3}}{1} = 6 \times 10^{-7}\) m \(= 600\) nm.</p></details></div>`},

'Tle|Sciences physiques|7':{dur:18,html:R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Écrire des équations de désintégration</li><li>Utiliser la loi de décroissance radioactive</li><li>Calculer l'énergie libérée par une réaction nucléaire</li></ul></div>
<h4>1. Le noyau</h4>
<div class="def">Un noyau \({}^{A}_{Z}\mathrm{X}\) contient \(Z\) protons et \(N = A - Z\) neutrons. \(A\) est le nombre de masse. Des <b>isotopes</b> ont le même \(Z\) mais des \(A\) différents.</div>
<h4>2. Les désintégrations</h4>
<p>Un noyau instable se désintègre spontanément. On utilise les <b>lois de conservation</b> : conservation du nombre de masse \(A\) et du nombre de charge \(Z\).</p>
<table><tr><th>Type</th><th>Particule émise</th><th>Exemple</th></tr>
<tr><td>\(\alpha\)</td><td>\({}^{4}_{2}\mathrm{He}\)</td><td>\({}^{226}_{88}\mathrm{Ra} \to {}^{222}_{86}\mathrm{Rn} + {}^{4}_{2}\mathrm{He}\)</td></tr>
<tr><td>\(\beta^-\)</td><td>\({}^{\;0}_{-1}e\)</td><td>\({}^{14}_{6}\mathrm{C} \to {}^{14}_{7}\mathrm{N} + {}^{\;0}_{-1}e\)</td></tr>
<tr><td>\(\beta^+\)</td><td>\({}^{0}_{1}e\)</td><td>\({}^{30}_{15}\mathrm{P} \to {}^{30}_{14}\mathrm{Si} + {}^{0}_{1}e\)</td></tr></table>
<p>Le noyau fils est souvent excité : il émet alors un rayonnement \(\gamma\).</p>
<h4>3. Loi de décroissance</h4>
<div class="box">\[N(t) = N_0\,e^{-\lambda t} \qquad A = \lambda\,N \qquad t_{1/2} = \frac{\ln 2}{\lambda}\]\(\lambda\) : constante radioactive (s⁻¹) ; \(A\) : activité en becquerels (Bq) ; \(t_{1/2}\) : demi-vie.</div>
<div class="ex">Après \(n\) demi-vies, il reste \(\dfrac{N_0}{2^n}\) noyaux. Après 3 demi-vies : \(\dfrac{1}{8}\) des noyaux, soit 12,5 %.</div>
<div class="meth"><b>Datation</b> : on mesure l'activité \(A\) d'un échantillon et on la compare à \(A_0\). Alors \(t = \dfrac{1}{\lambda}\ln\dfrac{A_0}{A} = \dfrac{t_{1/2}}{\ln 2}\ln\dfrac{A_0}{A}\).</div>
<h4>4. Énergie nucléaire</h4>
<div class="box">\[E = \Delta m\,c^2\]Défaut de masse : \[\Delta m = Z\,m_p + N\,m_n - m_{\text{noyau}}\]Énergie libérée par une réaction : \(E = (m_{\text{avant}} - m_{\text{après}})\,c^2\).</div>
<ul><li><b>Fission</b> : un noyau lourd (uranium 235) se casse en deux noyaux plus légers sous l'impact d'un neutron. Centrales nucléaires.</li><li><b>Fusion</b> : deux noyaux légers s'unissent (hydrogène en hélium). Énergie des étoiles.</li></ul>
<div class="warn">\(1\ \text{MeV} = 1{,}6 \times 10^{-13}\) J. Unité de masse atomique : \(1\ \text{u} = 1{,}66 \times 10^{-27}\) kg, qui correspond à 931,5 MeV.</div>
<div class="exo"><p>Le carbone 14 a une demi-vie de 5 730 ans. Un bois ancien a une activité égale au quart de celle d'un bois récent. Quel est son âge ?</p>
<details><summary>Voir la correction</summary><p>\(\dfrac{1}{4} = \left(\dfrac{1}{2}\right)^2\) : il s'est écoulé 2 demi-vies.</p><p>Âge : \(2 \times 5\,730 = 11\,460\) ans.</p></details></div>`},

'Tle|Sciences physiques|8':{dur:20,html:R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Reconnaître et nommer alcools, aldéhydes, cétones, acides et dérivés</li><li>Connaître l'oxydation ménagée des alcools</li><li>Écrire les réactions d'estérification et de saponification</li></ul></div>
<h4>1. Les alcools</h4>
<div class="def">Un alcool contient le groupe <b>hydroxyle</b> \(-\mathrm{OH}\) porté par un carbone tétragonal. Formule générale : \(\mathrm{C_nH_{2n+1}OH}\).</div>
<table><tr><th>Classe</th><th>Carbone fonctionnel lié à</th><th>Exemple</th></tr>
<tr><td>Primaire</td><td>1 carbone (au plus)</td><td>éthanol \(\mathrm{CH_3{-}CH_2{-}OH}\)</td></tr>
<tr><td>Secondaire</td><td>2 carbones</td><td>propan-2-ol</td></tr>
<tr><td>Tertiaire</td><td>3 carbones</td><td>2-méthylpropan-2-ol</td></tr></table>
<h4>2. Oxydation ménagée</h4>
<div class="box"><ul><li>Alcool <b>primaire</b> \(\to\) aldéhyde \(\to\) acide carboxylique.</li><li>Alcool <b>secondaire</b> \(\to\) cétone.</li><li>Alcool <b>tertiaire</b> : pas d'oxydation ménagée.</li></ul>Oxydants usuels : permanganate de potassium acidifié, dichromate de potassium acidifié.</div>
<div class="meth"><b>Identifier le produit</b> :<ul><li>DNPH : précipité jaune avec aldéhydes <b>et</b> cétones (groupe carbonyle).</li><li>Liqueur de Fehling (précipité rouge brique) ou réactif de Tollens (miroir d'argent) : <b>aldéhydes seulement</b>.</li></ul></div>
<h4>3. Les groupes fonctionnels</h4>
<table><tr><th>Famille</th><th>Groupe</th><th>Terminaison</th></tr>
<tr><td>Aldéhyde</td><td>\(-\mathrm{CHO}\)</td><td>-al</td></tr>
<tr><td>Cétone</td><td>\(-\mathrm{CO}-\)</td><td>-one</td></tr>
<tr><td>Acide carboxylique</td><td>\(-\mathrm{COOH}\)</td><td>acide …-oïque</td></tr>
<tr><td>Ester</td><td>\(-\mathrm{COO}-\)</td><td>…-oate de …-yle</td></tr>
<tr><td>Amide</td><td>\(-\mathrm{CONH_2}\)</td><td>-amide</td></tr>
<tr><td>Chlorure d'acyle</td><td>\(-\mathrm{COCl}\)</td><td>chlorure de …-oyle</td></tr>
<tr><td>Anhydride d'acide</td><td>\(-\mathrm{CO{-}O{-}CO}-\)</td><td>anhydride …-oïque</td></tr></table>
<h4>4. Estérification et hydrolyse</h4>
<div class="box">\[\text{acide} + \text{alcool} \rightleftharpoons \text{ester} + \text{eau}\]Réaction <b>lente</b>, <b>limitée</b> (environ 67 % avec un alcool primaire et des quantités équimolaires) et <b>athermique</b>. L'hydrolyse est la réaction inverse.</div>
<div class="ex">\(\mathrm{CH_3COOH} + \mathrm{CH_3CH_2OH} \rightleftharpoons \mathrm{CH_3COOCH_2CH_3} + \mathrm{H_2O}\) : on obtient l'éthanoate d'éthyle.</div>
<p>Pour améliorer le rendement : mettre un réactif en excès, éliminer l'eau ou l'ester, ou utiliser un <b>chlorure d'acyle</b> ou un <b>anhydride</b> (réaction alors rapide et totale).</p>
<h4>5. Saponification</h4>
<div class="box">\[\begin{aligned}&\text{ester} + \text{ion hydroxyde}\\ &\to \text{ion carboxylate} + \text{alcool}\end{aligned}\]Réaction <b>lente</b> et <b>totale</b>. Avec un corps gras (triglycéride), on obtient du <b>savon</b> et du glycérol.</div>
<div class="exo"><p>On oxyde le butan-1-ol avec un excès de permanganate acidifié. Quel produit obtient-on ?</p>
<details><summary>Voir la correction</summary><p>Le butan-1-ol est un alcool primaire. Avec un oxydant en excès, il s'oxyde en aldéhyde (butanal) puis en acide carboxylique : on obtient l'<b>acide butanoïque</b> \(\mathrm{CH_3CH_2CH_2COOH}\).</p></details></div>`},

'Tle|Sciences physiques|9':{dur:16,html:R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Définir et calculer la vitesse d'une réaction</li><li>Connaître les facteurs cinétiques et la catalyse</li><li>Exploiter une courbe et le temps de demi-réaction</li></ul></div>
<h4>1. Réactions lentes et rapides</h4>
<p>La <b>cinétique chimique</b> étudie l'évolution d'une réaction au cours du temps. Une réaction est rapide si elle semble terminée dès que les réactifs sont mélangés (précipitation, acide-base) ; elle est lente si son évolution dure de quelques secondes à plusieurs heures.</p>
<h4>2. Vitesse de réaction</h4>
<div class="box">Vitesse de formation d'un produit P et de disparition d'un réactif R :\[v_f(\mathrm{P}) = \frac{d[\mathrm{P}]}{dt} \qquad v_d(\mathrm{R}) = -\frac{d[\mathrm{R}]}{dt}\]En mol·L⁻¹·s⁻¹ (ou ·min⁻¹).</div>
<div class="meth"><b>Lire une vitesse sur une courbe</b> \([\mathrm{P}] = f(t)\) :<ol><li>Tracer la <b>tangente</b> à la courbe à la date \(t\).</li><li>Prendre deux points de cette tangente.</li><li>Calculer sa pente \(\dfrac{\Delta[\mathrm{P}]}{\Delta t}\) : c'est la vitesse à la date \(t\).</li></ol></div>
<p>La vitesse est en général <b>maximale au début</b> puis diminue, car la concentration des réactifs diminue.</p>
<h4>3. Facteurs cinétiques</h4>
<ul><li><b>Concentration des réactifs</b> : plus elle est élevée, plus la réaction est rapide.</li><li><b>Température</b> : une élévation accélère la réaction (c'est pourquoi on conserve les aliments au froid).</li><li><b>Catalyseur</b> : il accélère la réaction sans être consommé et sans modifier l'état final.</li></ul>
<div class="def">La catalyse est <b>homogène</b> si le catalyseur et les réactifs sont dans la même phase, <b>hétérogène</b> sinon (par exemple un solide dans une solution), <b>enzymatique</b> si le catalyseur est une enzyme.</div>
<h4>4. Temps de demi-réaction</h4>
<div class="box">\(t_{1/2}\) est la durée au bout de laquelle l'avancement atteint la <b>moitié</b> de sa valeur finale : \(x(t_{1/2}) = \dfrac{x_f}{2}\).</div>
<div class="ex">Si la concentration finale du produit est \(0{,}10\) mol/L, on cherche sur la courbe la date où \([\mathrm{P}] = 0{,}05\) mol/L : c'est \(t_{1/2}\).</div>
<h4>5. Suivi d'une réaction</h4>
<p>On peut suivre une réaction par des prélèvements dosés à intervalles réguliers (après une <b>trempe</b> : refroidissement brutal qui bloque la réaction), ou par une mesure physique continue (conductimétrie, pression, absorbance).</p>
<div class="warn">La vitesse de disparition d'un réactif a un signe moins dans sa définition : elle reste positive.</div>
<div class="exo"><p>Pourquoi verse-t-on l'eau glacée dans les prélèvements avant de les doser ?</p>
<details><summary>Voir la correction</summary><p>C'est une <b>trempe</b> : la baisse de température et la dilution ralentissent fortement la réaction. On « fige » ainsi la composition du prélèvement à la date du prélèvement, ce qui permet un dosage fiable.</p></details></div>`},

'Tle|Sciences physiques|10':{dur:22,html:R`<div class="obj"><b>Dans ce chapitre</b><ul><li>Calculer un pH et utiliser le produit ionique de l'eau</li><li>Distinguer acides et bases forts ou faibles, utiliser le pKa</li><li>Exploiter un dosage et choisir un indicateur</li></ul></div>
<h4>1. pH et produit ionique</h4>
<div class="box">\[\mathrm{pH} = -\log[\mathrm{H_3O^+}] \qquad [\mathrm{H_3O^+}] = 10^{-\mathrm{pH}}\]\[K_e = [\mathrm{H_3O^+}][\mathrm{OH^-}] = 10^{-14} \text{ à } 25\,°\text{C}\]</div>
<p>Solution acide : \(\mathrm{pH} < 7\) ; neutre : \(\mathrm{pH} = 7\) ; basique : \(\mathrm{pH} > 7\) (à 25 °C).</p>
<h4>2. Acides et bases forts</h4>
<div class="box">Leur réaction avec l'eau est <b>totale</b>.<ul><li>Acide fort (HCl) de concentration \(C\) : \(\mathrm{pH} = -\log C\).</li><li>Base forte (NaOH) : \(\mathrm{pH} = 14 + \log C\).</li></ul></div>
<div class="ex">HCl à \(10^{-2}\) mol/L : pH = 2. NaOH à \(10^{-3}\) mol/L : pH = 14 − 3 = 11.</div>
<h4>3. Acides et bases faibles</h4>
<p>Leur réaction avec l'eau est <b>limitée</b> : pour un acide faible, \(\mathrm{pH} > -\log C\).</p>
<div class="box">Couple \(\mathrm{AH}/\mathrm{A^-}\) :\[K_a = \frac{[\mathrm{H_3O^+}][\mathrm{A^-}]}{[\mathrm{AH}]} \qquad \mathrm{p}K_a = -\log K_a\]\[\mathrm{pH} = \mathrm{p}K_a + \log\frac{[\mathrm{A^-}]}{[\mathrm{AH}]}\]</div>
<div class="meth"><b>Diagramme de prédominance</b> : si \(\mathrm{pH} < \mathrm{p}K_a\), la forme acide AH prédomine ; si \(\mathrm{pH} > \mathrm{p}K_a\), la forme basique A⁻ prédomine ; si \(\mathrm{pH} = \mathrm{p}K_a\), \([\mathrm{AH}] = [\mathrm{A^-}]\).</div>
<p>Plus le \(\mathrm{p}K_a\) est petit, plus l'acide est fort. Exemple : acide éthanoïque, \(\mathrm{p}K_a = 4{,}8\) ; ion ammonium, \(\mathrm{p}K_a = 9{,}2\).</p>
<h4>4. Les dosages</h4>
<div class="box">À l'<b>équivalence</b>, les réactifs ont été mélangés dans les proportions stœchiométriques : \[C_a\,V_a = C_b\,V_{bE}\]</div>
<table><tr><th>Dosage</th><th>pH à l'équivalence</th><th>Particularité</th></tr>
<tr><td>Acide fort / base forte</td><td>\(7\)</td><td>Saut de pH important</td></tr>
<tr><td>Acide faible / base forte</td><td>\(> 7\)</td><td>À la demi-équivalence, \(\mathrm{pH} = \mathrm{p}K_a\)</td></tr>
<tr><td>Base faible / acide fort</td><td>\(< 7\)</td><td>À la demi-équivalence, \(\mathrm{pH} = \mathrm{p}K_a\)</td></tr></table>
<div class="meth"><b>Trouver l'équivalence sur la courbe</b> : méthode des tangentes parallèles (le point d'équivalence est au milieu du saut de pH). Choisir un <b>indicateur coloré</b> dont la zone de virage contient le pH à l'équivalence (phénolphtaléine 8,2–10 ; BBT 6–7,6 ; hélianthine 3,1–4,4).</div>
<h4>5. Solution tampon</h4>
<p>Une solution tampon a un pH qui varie peu par ajout modéré d'acide, de base ou par dilution. On l'obtient avec un mélange équimolaire d'un acide faible et de sa base conjuguée : \(\mathrm{pH} = \mathrm{p}K_a\).</p>
<div class="exo"><p>On dose 20 mL d'acide éthanoïque par une soude à 0,1 mol/L. L'équivalence est obtenue pour 16 mL. Calculer la concentration de l'acide et donner le pH pour 8 mL de soude versée.</p>
<details><summary>Voir la correction</summary><p>\(C_a = \dfrac{C_b\,V_{bE}}{V_a} = \dfrac{0{,}1 \times 16}{20} = 0{,}08\) mol/L.</p><p>8 mL correspond à la demi-équivalence : \(\mathrm{pH} = \mathrm{p}K_a = 4{,}8\).</p></details></div>`}
}});
})();
