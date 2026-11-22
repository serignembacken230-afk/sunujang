/* Sunu Jàng — Terminale · Sciences physiques (série S) : leçons avec formules mises en forme (KaTeX).
   Remplace la version texte des leçons de tle-sciences.js. */
(function(){const R=String.raw;
(window.SJ_CONTENT=window.SJ_CONTENT||[]).push({lessons:{
'Tle|Sciences physiques|0':{dur:8,html:R`<p>Dans un repère, la position d'un point \(M\) est donnée par le vecteur position \(\overrightarrow{OM}\).</p>
<div class="box">\[\vec{v} = \frac{d\overrightarrow{OM}}{dt} \qquad \vec{a} = \frac{d\vec{v}}{dt}\]</div>
<h4>Mouvements particuliers</h4>
<ul><li><b>Rectiligne uniforme</b> : \(a = 0\) et \(x = vt + x_0\).</li>
<li><b>Rectiligne uniformément varié</b> : \(a\) constante, \[v = at + v_0 \qquad x = \tfrac{1}{2}at^2 + v_0t + x_0 \qquad v^2 - v_0^2 = 2a(x - x_0)\]</li>
<li><b>Circulaire uniforme</b> : vitesse de norme constante, accélération centripète \(a = \dfrac{v^2}{R}\), et \(v = R\omega\).</li></ul>
<h4>Repère de Frenet</h4>
\[\vec{a} = \frac{dv}{dt}\,\vec{t} + \frac{v^2}{R}\,\vec{n}\]
<div class="ex">Une moto part du repos avec \(a = 2\ \text{m/s}^2\). Après 5 s : \(v = 2 \times 5 = 10\ \text{m/s}\) et \(d = \tfrac{1}{2} \times 2 \times 5^2 = 25\ \text{m}\).</div>`},
'Tle|Sciences physiques|1':{dur:8,html:R`<ul><li><b>1re loi (principe d'inertie)</b> : dans un référentiel galiléen, si \(\sum\vec{F} = \vec{0}\), le centre d'inertie est au repos ou en mouvement rectiligne uniforme.</li>
<li><b>2e loi (théorème du centre d'inertie)</b> : \[\sum \vec{F} = m\,\vec{a}\]</li>
<li><b>3e loi (actions réciproques)</b> : \(\vec{F}_{A/B} = -\vec{F}_{B/A}\).</li></ul>
<h4>Méthode</h4>
<ol><li>Choisir le système et le référentiel (terrestre, supposé galiléen).</li><li>Faire le bilan des forces (poids, réaction, tension, frottements).</li><li>Appliquer \(\sum\vec{F} = m\vec{a}\).</li><li>Projeter sur des axes bien choisis.</li></ol>
<div class="ex">Solide sur un plan incliné d'angle \(\alpha\), sans frottement : \(a = g\sin\alpha\).</div>
<h4>Théorème de l'énergie cinétique</h4>
<div class="box">\[\Delta E_c = \sum W(\vec{F}) \qquad E_c = \tfrac{1}{2}mv^2\]</div>`},
'Tle|Sciences physiques|2':{dur:8,html:R`<h4>Dans le champ de pesanteur (projectile)</h4>
<p>\(\sum\vec{F} = m\vec{g}\), donc \(\vec{a} = \vec{g}\). Lancé avec une vitesse \(v_0\) faisant un angle \(\alpha\) avec l'horizontale :</p>
<div class="box">\[x = v_0\cos\alpha\;t \qquad z = -\tfrac{1}{2}gt^2 + v_0\sin\alpha\;t\]Trajectoire parabolique :\[z = -\frac{g}{2v_0^2\cos^2\alpha}\,x^2 + x\tan\alpha\]</div>
<p>Portée sur un sol horizontal : \(\dfrac{v_0^2\sin 2\alpha}{g}\), maximale pour \(\alpha = 45^\circ\). Flèche : \(\dfrac{v_0^2\sin^2\alpha}{2g}\).</p>
<h4>Dans un champ électrique uniforme</h4>
<p>\(\vec{F} = q\vec{E}\) et \(\vec{a} = \dfrac{q\vec{E}}{m}\). Une particule entrant perpendiculairement aux lignes de champ décrit une parabole.</p>
<h4>Dans un champ magnétique uniforme</h4>
<p>Force de Lorentz \(\vec{F} = q\,\vec{v} \wedge \vec{B}\). Si \(\vec{v} \perp \vec{B}\), le mouvement est <b>circulaire uniforme</b> de rayon :</p>
\[R = \frac{mv}{|q|B}\]
<p>Applications : spectrographe de masse, cyclotron.</p>`},
'Tle|Sciences physiques|3':{dur:7,html:R`<div class="box">Loi de la gravitation universelle :\[F = G\,\frac{m\,m'}{d^2} \qquad G = 6{,}67 \times 10^{-11}\ \text{N·m}^2\text{·kg}^{-2}\]</div>
<p>Champ de gravitation de la Terre à l'altitude \(h\) :</p>
\[g = \frac{GM}{(R+h)^2} = g_0\,\frac{R^2}{(R+h)^2}\]
<h4>Satellite en orbite circulaire</h4>
<p>Dans le référentiel géocentrique, avec \(r = R + h\) :</p>
\[v = \sqrt{\frac{GM}{r}} \qquad T = \frac{2\pi r}{v} \qquad \frac{T^2}{r^3} = \frac{4\pi^2}{GM}\ \text{(3e loi de Kepler)}\]
<p>Un satellite <b>géostationnaire</b> tourne dans le plan de l'équateur, dans le même sens que la Terre, en un jour sidéral (environ 23 h 56 min), à environ 36 000 km d'altitude.</p>`},
'Tle|Sciences physiques|4':{dur:8,html:R`<h4>Le pendule élastique horizontal</h4>
<p>Masse \(m\), ressort de raideur \(k\), sans frottement : \(m\ddot{x} + kx = 0\), soit \(\ddot{x} + \dfrac{k}{m}x = 0\).</p>
<div class="box">\[x(t) = X_m\cos(\omega_0 t + \varphi) \qquad \omega_0 = \sqrt{\frac{k}{m}} \qquad T_0 = 2\pi\sqrt{\frac{m}{k}}\]</div>
<p>L'énergie mécanique se conserve : \(E = \tfrac{1}{2}mv^2 + \tfrac{1}{2}kx^2 = \tfrac{1}{2}kX_m^2\).</p>
<h4>Le pendule simple (petites oscillations)</h4>
\[T_0 = 2\pi\sqrt{\frac{L}{g}}\]
<p>La période ne dépend pas de la masse.</p>
<h4>Amortissement</h4>
<p>Avec des frottements, l'amplitude diminue : régime pseudo-périodique ou apériodique. L'énergie se dissipe en chaleur.</p>`},
'Tle|Sciences physiques|5':{dur:8,html:R`<h4>Charge d'un condensateur (dipôle RC)</h4>
<p>\(q = Cu\) et \(i = \dfrac{dq}{dt}\). Lors de la charge sous une tension \(E\) :</p>
<div class="box">\[u(t) = E\left(1 - e^{-t/\tau}\right) \qquad \tau = RC\]</div>
<p>À \(t = \tau\), \(u = 63\,\%\) de \(E\) ; après \(5\tau\), la charge est pratiquement complète. Énergie stockée : \(\mathcal{E} = \tfrac{1}{2}Cu^2\).</p>
<h4>La bobine</h4>
<p>\(u = ri + L\dfrac{di}{dt}\) : elle s'oppose aux variations du courant ; constante de temps \(\tau = \dfrac{L}{R}\).</p>
<h4>Oscillations électriques libres (circuit LC)</h4>
<div class="box">\[\ddot{q} + \frac{q}{LC} = 0 \qquad \omega_0 = \frac{1}{\sqrt{LC}} \qquad T_0 = 2\pi\sqrt{LC}\]</div>
<p>L'énergie passe du condensateur \(\left(\tfrac{q^2}{2C}\right)\) à la bobine \(\left(\tfrac{1}{2}Li^2\right)\). Avec une résistance, les oscillations sont amorties. En régime forcé (RLC), il y a <b>résonance</b> d'intensité quand la fréquence imposée égale la fréquence propre.</p>`},
'Tle|Sciences physiques|6':{dur:7,html:R`<h4>Interférences (fentes de Young)</h4>
<p>Deux sources cohérentes produisent des franges brillantes et sombres : c'est la preuve de la nature <b>ondulatoire</b> de la lumière.</p>
<div class="box">Interfrange : \[i = \frac{\lambda D}{a}\]\(\lambda\) : longueur d'onde ; \(D\) : distance fentes–écran ; \(a\) : distance entre les fentes.</div>
<p>Différence de marche \(\delta = \dfrac{ax}{D}\) : frange brillante si \(\delta = k\lambda\), sombre si \(\delta = \left(k + \tfrac{1}{2}\right)\lambda\).</p>
<h4>L'effet photoélectrique</h4>
<p>Un métal éclairé n'émet des électrons que si la fréquence \(\nu\) dépasse une fréquence seuil \(\nu_0\). Einstein l'explique par les <b>photons</b> :</p>
\[E = h\nu \qquad h = 6{,}62 \times 10^{-34}\ \text{J·s} \qquad E_{c\,\max} = h\nu - W_0\]
<p>C'est la nature <b>corpusculaire</b> de la lumière.</p>
<h4>Niveaux d'énergie de l'atome</h4>
<p>Lors d'une transition, l'atome émet ou absorbe un photon : \(h\nu = E_{\text{haut}} - E_{\text{bas}}\). On obtient des spectres de raies.</p>`},
'Tle|Sciences physiques|7':{dur:7,html:R`<p>Un noyau \({}^{A}_{Z}\mathrm{X}\) contient \(Z\) protons et \(N = A - Z\) neutrons. Certains noyaux instables se désintègrent spontanément.</p>
<ul><li>\(\alpha\) : émission d'un noyau d'hélium \({}^{4}_{2}\mathrm{He}\).</li><li>\(\beta^-\) : émission d'un électron (un neutron devient proton).</li><li>\(\beta^+\) : émission d'un positon.</li><li>\(\gamma\) : rayonnement qui accompagne la désexcitation du noyau.</li></ul>
<div class="box">Lois de Soddy : conservation du nombre de masse \(A\) et du nombre de charge \(Z\).</div>
<h4>Décroissance radioactive</h4>
\[N(t) = N_0\,e^{-\lambda t} \qquad t_{1/2} = \frac{\ln 2}{\lambda} \qquad A = \lambda N\ \text{(en becquerels)}\]
<p>Applications : datation au carbone 14, imagerie et radiothérapie, centrales nucléaires.</p>
<h4>Fission et fusion</h4>
<p>Elles libèrent de l'énergie grâce au <b>défaut de masse</b> : \(E = \Delta m\,c^2\).</p>`},
'Tle|Sciences physiques|8':{dur:8,html:R`<h4>Les alcools</h4>
<p>Groupe hydroxyle \(-\mathrm{OH}\). Classes : primaire (\(\mathrm{R{-}CH_2{-}OH}\)), secondaire, tertiaire.</p>
<table class="table"><tr><th>Alcool</th><th>Oxydation ménagée</th></tr><tr><td>Primaire</td><td>aldéhyde, puis acide carboxylique</td></tr><tr><td>Secondaire</td><td>cétone</td></tr><tr><td>Tertiaire</td><td>pas d'oxydation ménagée</td></tr></table>
<p>Tests : la DNPH donne un précipité jaune avec les aldéhydes et les cétones ; la liqueur de Fehling et le réactif de Tollens ne réagissent qu'avec les aldéhydes.</p>
<h4>Les acides carboxyliques et leurs dérivés</h4>
<ul><li>Groupe carboxyle \(-\mathrm{COOH}\).</li>
<li><b>Estérification</b> : \[\text{acide} + \text{alcool} \rightleftharpoons \text{ester} + \text{eau}\] réaction lente, limitée et athermique (rendement d'environ 67 % avec un alcool primaire en proportions égales).</li>
<li><b>Hydrolyse</b> d'un ester : réaction inverse.</li>
<li><b>Saponification</b> : \(\text{ester} + \text{soude} \to \text{savon} + \text{alcool}\), réaction totale.</li>
<li>Dérivés : chlorures d'acyle, anhydrides (estérification totale), amides.</li></ul>
<h4>Les amines</h4>
<p>Groupe \(-\mathrm{NH_2}\) ; elles ont un caractère basique.</p>`},
'Tle|Sciences physiques|9':{dur:7,html:R`<p>La <b>cinétique</b> étudie la vitesse des réactions.</p>
<div class="box">Vitesse de formation d'un produit P :\[v = \frac{d[\mathrm{P}]}{dt}\]Elle se lit comme la pente de la tangente à la courbe \([\mathrm{P}] = f(t)\).</div>
<h4>Les facteurs cinétiques</h4>
<ul><li><b>Concentration</b> des réactifs : plus elle est grande, plus la réaction est rapide.</li><li><b>Température</b> : l'augmenter accélère la réaction ; la trempe dans l'eau glacée la bloque.</li><li><b>Catalyseur</b> : il accélère sans être consommé et sans changer l'état final.</li></ul>
<p>La vitesse diminue au cours du temps car les réactifs s'épuisent. Le <b>temps de demi-réaction</b> \(t_{1/2}\) est la durée pour que l'avancement atteigne la moitié de sa valeur finale.</p>`},
'Tle|Sciences physiques|10':{dur:8,html:R`<div class="box">\[\mathrm{pH} = -\log\,[\mathrm{H_3O^+}] \qquad K_e = [\mathrm{H_3O^+}][\mathrm{OH^-}] = 10^{-14}\ \text{à } 25^\circ\text{C}\]</div>
<ul><li>Acide <b>fort</b> (HCl) : réaction totale avec l'eau, \(\mathrm{pH} = -\log C\).</li><li>Base forte (NaOH) : \(\mathrm{pH} = 14 + \log C\).</li><li>Acide <b>faible</b> (acide éthanoïque) : réaction partielle.</li></ul>
<h4>Couple acide / base et \(\mathrm{p}K_a\)</h4>
\[K_a = \frac{[\mathrm{A^-}][\mathrm{H_3O^+}]}{[\mathrm{AH}]} \qquad \mathrm{p}K_a = -\log K_a \qquad \mathrm{pH} = \mathrm{p}K_a + \log\frac{[\mathrm{A^-}]}{[\mathrm{AH}]}\]
<p>Si \(\mathrm{pH} < \mathrm{p}K_a\), la forme acide prédomine ; si \(\mathrm{pH} > \mathrm{p}K_a\), la forme basique. Une <b>solution tampon</b> (\(\mathrm{pH} = \mathrm{p}K_a\)) varie peu par ajout modéré d'acide, de base ou par dilution.</p>
<h4>Le dosage</h4>
<div class="box">À l'équivalence : \(C_a V_a = C_b V_{b,\text{éq}}\)</div>
<p>On repère l'équivalence par le saut de pH (méthode des tangentes) ou avec un indicateur coloré dont la zone de virage contient le pH d'équivalence.</p>
<ul><li>Acide fort / base forte : \(\mathrm{pH}_{\text{éq}} = 7\).</li><li>Acide faible / base forte : \(\mathrm{pH}_{\text{éq}} > 7\) ; à la demi-équivalence, \(\mathrm{pH} = \mathrm{p}K_a\).</li></ul>`}
}});})();
