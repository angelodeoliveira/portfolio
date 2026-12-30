// Toutes les chaînes sont en français puis en anglais.
// f(fichier, titre français, titre anglais, légendes, page du document).
function projectsFor(t) {
 const stage=t("Stage de recherche","Research internship"),solo=t("Projet individuel","Individual project");
 const f=(id,fr,en,txt,eng,page)=>({id,label:t(fr,en),caption:t(txt,eng),page});
 const section=(title,body,...figures)=>({title,body,figures});
 return [
 {
  id:"cea",group:"fluid",org:"CEA Cadarache",date:"2026",type:stage+" · "+t("6 mois","6 months"),where:"IRESNE / LEMS",tools:["C++","TRUST","MAC / VDF","RANS"],
  title:t("Frontières immergées dans TRUST","Immersed boundaries in TRUST"),
  intro:t("J’ai adapté une méthode de pénalisation à une grille décalée et comparé deux façons de reconstruire la vitesse près d’une paroi.","I adapted an immersed boundary method to a staggered grid and compared two ways to reconstruct near-wall velocity."),
  question:t("Comment imposer la vitesse près d’une paroi qui traverse le maillage, tout en conservant les opérateurs et les solveurs de TRUST ?","How can a wall cut through a grid and still impose the right velocity without changing TRUST’s discrete operators or solvers?"),
  role:t("J’ai porté en C++ la méthode Penalized Direct Forcing sur la discrétisation VDF de TRUST. J’ai conçu un masque de marquage des cellules, adapté deux algorithmes de reconstruction aux vitesses de face, puis mesuré leurs erreurs sur des écoulements de référence.","I implemented Penalized Direct Forcing in C++ for TRUST’s VDF discretisation. I designed a cell-marking scheme, adapted two reconstruction algorithms to face velocities and measured their errors on benchmark flows."),
  insight:t("Le choix de la reconstruction dépend de l’orientation du canal.","The better reconstruction depends on channel orientation."),
  chart:{title:t("Erreur relative L² globale sur le profil de vitesse","Global relative L² error in the velocity profile"),heads:[t("Canal","Channel"),t("Sonde fluide","Fluid probe"),t("Gradient moyen","Mean gradient")],rows:[[t("Aligné","Aligned"),"2.70 %","5.82 %"],[t("Incliné à 11°","Tilted by 11°"),"34.95 %","17.53 %"]],src:35},
  source:t("Rapport de stage CEA","CEA internship report"),
  sections:[
   section(t("Pourquoi marquer les cellules ?","Why mark the cells?"),
    t("Sur une grille MAC, les composantes de la vitesse sont calculées sur des faces différentes. Quand une paroi coupe une cellule, elle peut laisser une composante de vitesse isolée d’un côté. Le calcul du gradient de pression ou du laplacien de vitesse risque aussi de combiner des valeurs issues de deux écoulements distincts. J’ai utilisé le masque pour repousser la zone de résolution libre des vitesses jusqu’à ce que chaque calcul ne fasse intervenir que des points du même côté de la paroi.","On a MAC grid, velocity components are computed on different faces. When a wall cuts through a cell, only one component may remain on one side. The pressure gradient and the velocity Laplacian can then draw on values from two separate flows across the wall. I used the mask to shift the standard velocity solve to cells where the calculation uses points on the same side of the wall."),
    f("cea-interface","Cellule coupée","Cut cell","Les triangles rouges repèrent deux composantes de vitesse d’une même cellule. La paroi les sépare. Les combiner dans un même bilan de masse fausserait le résultat.","The red triangles mark two velocity components in the same cell. The wall separates them. Combining them in a single mass balance would give an incorrect result.",t("11 · Schéma de la soutenance, diapo 17","11 · Diagram from the defence, slide 17")),
    f("mask","Masque de marquage","Cell mask","J’ai marqué les cellules coupées en bleu (−1), leurs voisines dans la direction de la normale en vert (+1) et les autres en blanc (0). Les marques des deux cellules adjacentes déterminent comment traiter la vitesse sur leur face commune.","I marked cut cells in blue (−1), their neighbours along the wall normal in green (+1) and the remaining cells in white (0). The two adjacent cell labels determine how to treat velocity at their shared face.",21)),
   section(t("Reconstruire la vitesse","Reconstructing near-wall velocity"),
    t("Imposer une vitesse nulle dans toute la couche élargirait artificiellement l’obstacle. Pour ses faces externes, j’ai testé une sonde dans le fluide et une estimation du gradient à partir de plusieurs faces libres. J’ai écarté les valeurs déjà reconstruites des points d’appui.","Zero velocity across the entire layer would artificially enlarge the obstacle. At its outer faces I tested a fluid probe and a gradient estimated from several free faces. I excluded already reconstructed values from the interpolation stencil."),
    f("probe","Sonde fluide","Fluid probe","La sonde verte et la projection sur la paroi donnent les deux points d’appui de l’interpolation.","The green probe and wall projection provide both interpolation points.",25),
    f("grad","Gradient moyen","Mean gradient","Plusieurs faces de même orientation servent à estimer la pente locale de la vitesse.","Faces with the same orientation provide the local velocity gradient.",26)),
   section(t("Comparer les écoulements de référence","Comparing benchmark flows"),
    t("J’ai superposé les profils de Poiseuille à la parabole analytique. Dans le canal aligné, la sonde donne la plus faible erreur globale. À 11°, le gradient moyen prend l’avantage, mais les écarts restent sensibles. J’ai aussi étudié le sillage d’un cylindre, en régime stationnaire puis instationnaire.","I compared Poiseuille profiles against the analytical parabola. The probe gives the lower global error in an aligned channel. At 11°, the mean gradient performs better, although deviations remain substantial. I also examined steady and unsteady cylinder wakes."),
    f("aligned","Canal aligné","Aligned","À x = 3,9 m, gradient moyen à gauche et sonde à droite. En noir, la référence analytique.","Profiles at x = 3.9 m. Mean gradient on the left, probe on the right, analytical profile in black.",34),
    f("tilted","Canal à 11°","11° channel","À 11°, les points de la sonde s’écartent davantage de la référence au cœur du canal.","At 11°, the probe deviates further from the reference in the channel core.",36),
    f("cyl-steady","Re = 20","Re = 20","Champ stationnaire avec le gradient moyen. La zone lente se prolonge derrière le cylindre.","Steady velocity field with mean-gradient reconstruction. A low-speed region extends behind the cylinder.",37),
    f("cyl-mean","Re = 100 · gradient","Re = 100 · gradient","Sillage instationnaire avec le gradient moyen. L’asymétrie apparaît en aval du cylindre.","Unsteady wake with the mean gradient. The asymmetric wake develops downstream of the cylinder.",38),
    f("cyl-probe","Re = 100 · sonde","Re = 100 · probe","Sillage avec la sonde fluide. Un instantané seul ne permet pas de comparer les fréquences de détachement.","Wake with the fluid probe. A single snapshot cannot establish a shedding frequency.",38)),
   section(t("Étendre le traitement à la turbulence","Extending the method to turbulence"),
    t("J’ai introduit la loi de paroi de Werner–Wengle et la pénalisation des variables k et ω. En suivant leurs extrema, j’ai repéré des oscillations de ω près de la paroi et borné sa valeur cible pour stabiliser le calcul. J’ai aussi testé séparément en Python un calcul de fraction volumique en 2D et 3D. Ce prototype reste à intégrer dans TRUST.","I added the Werner–Wengle wall law and penalisation of k and ω. Tracking their extrema revealed near-wall oscillations in ω. I bounded its target value to stabilise the calculation. I also tested a separate 2D and 3D volume-fraction algorithm in Python. Its integration into TRUST remains future work."))
   ],next:"venturi"
 },
 {
  id:"ciimar",group:"fluid",org:"CIIMAR · Porto",date:"2025",type:stage+" · "+t("4 mois","4 months"),where:"LOAI · Portugal",tools:["Python","OpenDrift","TELEMAC","NetCDF","GDAL"],
  title:t("Microplastiques dans le Douro","Microplastics in the Douro"),
  intro:t("J’ai simulé la dérive de 3 000 particules pour mesurer l’effet du traitement des berges sur les zones d’accumulation.","I tracked 3,000 particles to assess how the shoreline rule changes the predicted accumulation zones."),
  question:t("Avec les mêmes courants, les zones d’accumulation changent-elles si l’on modifie la règle de contact avec la berge ?","Do identical currents produce the same accumulation zones when the shoreline interaction rule changes?"),
  role:t("J’ai développé la chaîne Python qui transforme les sorties hydrodynamiques de TELEMAC en données lisibles par OpenDrift. J’ai contrôlé les champs obtenus, configuré PlastDrift et comparé deux scénarios de transport sur 24 heures dans l’estuaire du Douro.","I built a Python pipeline to convert TELEMAC hydrodynamic outputs into data that OpenDrift could read. I checked the fields, configured PlastDrift and compared two 24-hour transport scenarios in the Douro estuary."),
  insight:t("Après 24 h, la zone A concentre 78,9 % des particules avec échouage et 0,5 % avec remise en circulation.","After 24 hours, zone A holds 78.9% of particles with stranding and 0.5% with recirculation."),
  chart:{title:t("Particules simulées dans la zone A sur 3 000","Simulated particles in zone A out of 3,000"),heads:[t("Règle côtière","Shoreline rule"),t("Effectif","Count"),t("Part","Share")],rows:[["stranding",t("2 366","2,366"),"78.9 %"],["previous","16","0.5 %"]],src:29},
  source:t("Rapport de stage CIIMAR","CIIMAR internship report"),
  sections:[
   section(t("Rendre les données compatibles","Making the data compatible"),
    t("Les champs de vitesse de TELEMAC étaient fournis au format SELAFIN, sur une grille non structurée. Je les ai convertis en rasters avec GDAL puis en NetCDF conforme aux conventions CF avec xarray. J’ai vérifié la projection, l’alignement des grilles et des séries temporelles en plusieurs points.","TELEMAC supplied velocity fields in SELAFIN format on an unstructured grid. I converted them to rasters using GDAL and then to CF-compliant NetCDF using xarray. I checked the coordinate system, grid alignment and time series at selected points."),
    f("depth","Bathymétrie","Bathymetry","Le tracé vert de la côte et la bathymétrie ne coïncident pas partout. Ce décalage compte lors des contacts avec la rive.","The green coastline and bathymetry do not coincide everywhere. This matters when particles reach the shore.",21)),
   section(t("Vérifier le transport d’une particule","Checking a single trajectory"),
    t("J’ai imposé un courant uniforme de 0,1 m/s vers l’est pendant une heure. J’ai comparé la longitude calculée à la trajectoire théorique pour cinq pas de temps, de 300 à 18,75 secondes. Ce test contrôle le déplacement dans un cas simple.","I imposed a uniform eastward current of 0.1 m/s for an hour. I compared the computed longitude with the analytical trajectory at five time steps from 300 to 18.75 seconds. This checks displacement in a simple flow."),
    f("trajectory","Trajectoire","Trajectory","Les courbes numérique et analytique se superposent à l’échelle de la figure.","The numerical and analytical paths overlap at the scale of the plot.",16)),
   section(t("Changer une hypothèse côtière","Changing one shoreline assumption"),
    t("Avec stranding, une particule qui touche la berge s’immobilise. Avec previous, elle revient à sa position précédente et poursuit sa dérive. J’ai compté les particules par zone à la fin de chaque calcul. La forte concentration près du point de lâcher disparaît presque entièrement dans le second scénario.","With stranding, a particle that reaches land stops. With previous, it returns to its last position and continues drifting. I counted particles by zone at the end of each run. The concentration near the release point almost disappears in the second scenario."),
    f("stranding","Échouage","Stranding","Les points rouges marquent les positions d’échouage. La zone A contient 2 366 particules. Les deux cartes ont des cadrages différents.","Red dots mark stranded particles. Zone A contains 2,366 particles. The two maps use different extents.",26),
    f("previous","Remise en circulation","Recirculation","Les particules restent mobiles. Il n’en reste que 16 en zone A, sur la droite de la carte.","All particles remain mobile. Only 16 are in zone A, on the right of the map.",29),
    f("cumulative","Évolution temporelle","Time series","La courbe noire montre que la majorité des échouages simulés survient dans les premières heures.","The black curve shows that most simulated beaching occurs in the first few hours.",27)),
   section(t("Interpréter les cartes","Reading the maps"),
    t("Le calcul repose sur des courants 2D, sans vent ni dérive de Stokes. Il permet de hiérarchiser les hypothèses à tester. Pour localiser une accumulation réelle, il faudrait confronter ces scénarios à des mesures sur site.","These runs use 2D currents without wind or Stokes drift. They help prioritise further sensitivity tests. Locating actual accumulation zones would require comparison with field observations."))
   ],next:"lmnc"
 },
 {
  id:"lmnc",group:"fluid",org:"SeaTech",date:"2024–2025",type:solo,where:"MOCA · Toulon",tools:["Python","LMNC",t("Différences finies","Finite differences")],
  title:t("Thermohydraulique à bas Mach","Low-Mach thermal hydraulics"),
  intro:t("J’ai modélisé le passage de l’eau liquide à la vapeur dans un canal chauffé avec le modèle 1D Low Mach Nuclear Core.","I modelled the transition from liquid water to steam in a heated channel using the 1D Low Mach Nuclear Core model."),
  question:t("Comment suivre un changement de phase dans un canal chauffé sans résoudre les ondes acoustiques rapides ?","How can a model track phase change in a heated channel without resolving fast acoustic waves?"),
  role:t("J’ai établi des solutions de référence du modèle LMNC, étudié deux formulations des équations puis programmé un schéma explicite en Python. J’ai suivi l’évolution de l’enthalpie et du volume spécifique pour repérer les transitions de phase.","I derived reference solutions for LMNC, studied two formulations of the equations and implemented an explicit Python scheme. I tracked enthalpy and specific volume to locate phase transitions."),
  insight:t("Dans le calcul transitoire, l’enthalpie franchit les deux seuils de saturation. Le modèle distingue ainsi le liquide, le mélange et la vapeur.","In the transient run, enthalpy crosses the two saturation thresholds. The model distinguishes liquid, two-phase mixture and vapour."),
  source:t("Rapport SeaTech · LMNC","SeaTech report · LMNC"),
  sections:[
   section(t("Localiser les changements de phase","Locating phase changes"),
    t("À pression thermodynamique fixée, le modèle filtre les ondes acoustiques et conserve les variations de densité dues au chauffage. En régime stationnaire, à source uniforme, l’enthalpie croît linéairement le long du canal. Ses intersections avec les seuils de saturation donnent les positions des deux transitions.","At fixed thermodynamic pressure, the model filters out sound waves while retaining density changes due to heating. Under steady uniform heating, enthalpy increases linearly along the channel. Its intersections with the saturation thresholds locate both transitions."),
    f("phase","Régime stationnaire","Steady flow","La droite verte coupe les seuils d’apparition du mélange puis de la vapeur.","The green line crosses the thresholds for the mixture and then vapour.",8),
    f("spacetime","Espace-temps","Space–time","Avec une loi affine par phase, la méthode des caractéristiques délimite les régions de la solution transitoire.","With a piecewise affine law, the method of characteristics separates regions of the transient solution.",11)),
   section(t("Passer des équations au code","From equations to code"),
    t("J’ai retenu le couple volume spécifique–vitesse. À chaque pas de temps, le schéma décentré amont met à jour le volume spécifique. La loi d’état de type Stiffened Gas relie ce volume à l’enthalpie par trois branches affines. J’ai vérifié les raccords aux deux seuils.","I chose specific volume and velocity as unknowns. Each time step updates specific volume with an upwind scheme. A stiffened-gas equation of state links specific volume and enthalpy through three affine branches. I checked both junctions."),
    f("eos","Loi d’état","Equation of state","Contrôle de la loi par morceaux sur des valeurs de test. Chaque changement de pente marque un seuil de saturation.","Piecewise law evaluated on test values. Each slope change marks a saturation threshold.",16)),
   section(t("Lire la progression du front","Tracking the advancing front"),
    t("En passant d’un instant à l’autre, on voit le profil se construire depuis l’entrée du canal puis la branche vapeur apparaître. La comparaison est qualitative. Le calcul d’une norme d’erreur et l’intégration de Peng–Robinson restent à mener.","The profile builds up from the inlet and the vapour branch appears. This is a qualitative comparison. Computing an error norm and implementing Peng–Robinson remain future work."),
    f("early","t < 1 s","t < 1 s","L’enthalpie reste sous le seuil de vapeur. À droite, la loi d’état relie volume spécifique et enthalpie.","Enthalpy remains below the vapour threshold. The right plot links specific volume and enthalpy.",17),
    f("one","t = 1 s","t = 1 s","Le profil franchit le second seuil. Les pointillés indiquent les états de saturation.","The profile crosses the second threshold. Dashed lines mark saturation states.",17),
    f("late","2 < t < 3 s","2 < t < 3 s","L’enthalpie dépasse le seuil supérieur en sortie du canal. La dernière branche de la loi d’état est visible.","Enthalpy exceeds the upper threshold at the outlet. The final branch of the equation of state is visible.",17))
  ],next:"cea"
 },
 {
  id:"venturi",group:"fluid",org:"SeaTech",date:"2025–2026",type:solo,where:"MOCA · Toulon",tools:["TRUST","MEDCoupling","IBM"],
  title:t("Écoulement dans un Venturi","Flow through a Venturi"),
  intro:t("J’ai évalué l’effet de la représentation des parois sur la vitesse calculée au col d’un Venturi.","I studied how wall representation affects velocity at a Venturi throat."),
  question:t("Une paroi en escalier peut-elle rétrécir artificiellement le passage du fluide et fausser la vitesse maximale ?","Can a stair-step wall artificially narrow the passage and bias the peak velocity?"),
  role:t("J’ai préparé les maillages et testé le prétraitement des intersections dans MEDCoupling. J’ai comparé la pénalisation binaire et l’interpolation pariétale de TRUST sur un canal de Poiseuille, puis sur un Venturi à faible nombre de Reynolds.","I prepared meshes and tested intersection preprocessing in MEDCoupling. I compared binary penalisation with TRUST’s wall interpolation in a Poiseuille channel and then in a low-Reynolds-number Venturi."),
  insight:t("Au col, l’interpolation réduit le pic de vitesse pour un débit entrant comparable.","At the throat, interpolation reduces the peak velocity at a similar inlet flow rate."),
  chart:{title:t("Rapport de sections de 2,5 · Re = 1","Area ratio of 2.5 · Re = 1"),heads:[t("Traitement","Treatment"),"Vmax (m/s)",t("Vmax / Vmoy","Vmax / Vmean")],rows:[[t("Binaire","Binary"),"2.572","1.499"],[t("Interpolé","Interpolated"),"2.238","1.297"]],src:22},
  source:t("Rapport SeaTech · Venturi","SeaTech report · Venturi"),
  sections:[
   section(t("Fiabiliser les intersections","Making mesh intersections robust"),
    t("Lorsque les faces de l’obstacle et de la grille de calcul coïncidaient, le calcul d’intersection devenait ambigu. J’ai introduit de très faibles décalages et adapté la discrétisation de surface. Sur le canal aligné, les deux traitements donnent une erreur L² voisine de 2,49.","Coincident obstacle and grid faces made intersections ambiguous. I applied very small offsets and adjusted the surface discretisation. Both treatments gave an L² error close to 2.49 in the aligned channel."),
    f("venturi","Champs","Fields","Dans le convergent, le fluide accélère. À gauche, la vitesse longitudinale. À droite, la pression statique.","Flow accelerates through the contraction. Axial velocity on the left and static pressure on the right.",19)),
   section(t("Expliquer l’écart au col","Explaining the difference at the throat"),
    t("J’ai extrait la vitesse le long de la paroi puis en travers du col. La méthode binaire annule la vitesse dans les cellules coupées. L’interpolation restitue une partie de la section de passage et donne un profil plus plat. Cette comparaison porte sur un cas laminaire à parois fixes.","I sampled velocity along the wall and across the throat. Binary forcing sets velocity to zero in cut cells. Interpolation recovers part of the flow area and gives a flatter profile. This comparison concerns one laminar case with fixed walls."),
    f("throat","Au col","At the throat","Le plateau bleu correspond à l’interpolation. Le maximum de la courbe orange est plus élevé.","The blue plateau represents interpolation. The orange profile has a higher peak.",21),
    f("wall","Le long de la paroi","Along the wall","La reconstruction produit un gradient dans les cellules coupées, là où le traitement binaire impose zéro.","Reconstruction produces a gradient in cut cells where binary forcing imposes zero.",20))
  ],next:"cea"
 },
 {
  id:"fem",group:"num",org:"SeaTech",date:"MOCA",type:t("Travail en binôme","Two-person project"),where:"Toulon",tools:["Fortran","VisIt",t("Éléments finis","Finite elements")],
  title:t("Solveur éléments finis en Fortran","A Fortran finite element solver"),
  intro:t("En binôme, nous avons construit un solveur 2D et mesuré le coût du raffinement du maillage.","A teammate and I built a 2D solver and measured the cost of mesh refinement."),
  question:t("Quel temps de calcul faut-il investir pour réduire l’erreur d’une solution approchée sur un domaine carré ?","How much additional computation does it take to reduce approximation error on a square domain?"),
  role:t("Avec mon binôme, j’ai traduit la formulation faible de l’équation de Poisson en un programme Fortran. Nous avons construit la connectivité, assemblé la matrice de rigidité et imposé les conditions de Dirichlet par pénalisation.","I worked with a teammate to turn the weak form of the Poisson equation into a Fortran program. We built the connectivity, assembled the stiffness matrix and imposed Dirichlet conditions through penalisation."),
  insight:t("Entre n = 10 et n = 100, l’erreur est divisée par environ 34. La résolution du système linéaire concentre l’essentiel du coût.","From n = 10 to n = 100, error falls by a factor of about 34. The linear solve accounts for most of the runtime."),
  chart:{title:t("Extraits des six essais sur le même programme","Selected results from six runs of the same program"),heads:["n",t("Erreur L²","L² error"),t("Temps (s)","Time (s)")],rows:[["10","8.3169","0.00269"],["50","0.7003","0.53"],["100","0.2462","52.97"]],src:13},
  source:t("Compte rendu · Éléments finis 2D","Lab report · 2D finite elements"),
  sections:[
   section(t("Assembler le système","Assembling the system"),
    t("Sur le carré, la valeur imposée vaut 100 sur le bord supérieur et zéro sur les trois autres côtés. La table de connectivité relie les quatre nœuds de chaque élément à la numérotation globale. Nous l’avons utilisée pour additionner les contributions locales.","The prescribed value is 100 on the upper edge and zero on the other three. A connectivity table maps the four nodes of each element to their global indices. We used it to add the local contributions."),
    f("mesh","Connectivité","Connectivity","Exemple de numérotation des éléments et des nœuds du domaine carré.","Example element and node numbering on the square domain.",8)),
   section(t("Mesurer précision et coût","Measuring accuracy and cost"),
    t("Nous avons comparé les champs dans VisIt, puis calculé l’écart à la solution analytique. En déplaçant les chronomètres dans le code, nous avons isolé le coût de la résolution. Un stockage creux et un solveur adapté constituent la prochaine piste d’optimisation.","We compared fields in VisIt and calculated the error against the analytical solution. Moving timers within the code isolated the cost of the solve. Sparse storage and a suitable solver are the next optimisations to test."),
    f("solution","n = 100","n = 100","Solution approchée à gauche et solution analytique à droite sur le maillage fin.","Approximate solution on the left and analytical solution on the right for the fine mesh.",12),
    f("coarse","n = 10","n = 10","Le maillage grossier restitue moins bien les variations au voisinage des coins supérieurs.","The coarse mesh resolves the changes near the upper corners less accurately.",11),
    f("error","Erreur","Error","La baisse de l’erreur est particulièrement marquée sur les premiers raffinements.","The largest reductions in error occur during the first refinements.",13))
  ],next:"mc"
 },
 {
  id:"mc",group:"num",org:"SeaTech",date:t("3ᵉ année","Year 3"),type:t("TP individuel","Individual lab"),where:"MOCA · Toulon",tools:["Python","NumPy","Monte Carlo","Sobol"],
  title:t("Échantillonnage et Monte Carlo","Sampling and Monte Carlo"),
  intro:t("J’ai comparé des générateurs pseudo-aléatoires, puis testé l’estimation de volumes en grande dimension.","I compared pseudorandom generators and tested volume estimation in higher dimensions."),
  question:t("Un échantillon qui semble uniforme en une dimension reste-t-il adapté à une intégration multidimensionnelle ?","Is a sample that looks uniform in one dimension suitable for multidimensional integration?"),
  role:t("J’ai programmé RANDU, visualisé des triplets successifs et comparé leur répartition à celle de Mersenne Twister. J’ai ensuite vectorisé les tirages avec NumPy et testé les méthodes d’inversion, de rejet et de Box–Muller.","I implemented RANDU, plotted successive triples and compared their distribution with Mersenne Twister. I then vectorised sampling in NumPy and tested inverse transform, rejection and Box–Muller methods."),
  insight:t("En dimension 6, l’estimation de π à partir du volume d’une boule fluctue moins avec la suite de Sobol qu’avec les tirages pseudo-aléatoires du test.","In six dimensions, estimating π from a ball’s volume gave smaller fluctuations with Sobol points than with the pseudorandom draws in this test."),
  source:t("Compte rendu · Estimateurs statistiques","Lab report · Statistical estimators"),
  sections:[
   section(t("Voir une corrélation cachée","Spotting hidden correlation"),
    t("J’ai regroupé les valeurs consécutives par trois. Dans le nuage de points RANDU, des plans apparaissent. Un histogramme des valeurs prises une à une aurait masqué cette structure.","I grouped consecutive values into triples. The RANDU scatter plot reveals distinct planes that a one-dimensional histogram would have hidden."),
    f("randu","RANDU","RANDU","Les triplets successifs se concentrent sur des plans distincts.","Consecutive triples cluster on distinct planes.",8),
    f("twister","Mersenne Twister","Mersenne Twister","La même projection ne fait pas apparaître de plans comparables pour Mersenne Twister.","The same projection reveals no comparable planes for Mersenne Twister.",9)),
   section(t("Tester la montée en dimension","Testing higher dimensions"),
    t("J’ai estimé la fraction d’un hypercube occupée par la boule unité. Quand la dimension augmente, les tirages qui tombent dans la boule deviennent rares. Le bénéfice observé avec Sobol dépend de la fonction intégrée et de la dimension.","I estimated the fraction of a hypercube occupied by its inscribed unit ball. As dimension grows, samples inside the ball become rare. The observed benefit of Sobol depends on the integrand and dimension."),
    f("sobol","Dimension 6","Six dimensions","Estimation de π par Monte Carlo à gauche et par Sobol à droite. Les échelles verticales diffèrent.","Estimates of π with Monte Carlo on the left and Sobol on the right. The vertical scales differ.",19),
    f("sphere","Taux d’acceptation","Acceptance rate","Évolution du rapport de volumes estimé avec la dimension, en échelle logarithmique.","Estimated volume ratio as dimension increases, on a logarithmic scale.",22))
  ],next:"ciimar"
 },
 {
  id:"cs",group:"exp",org:"CS Group · SeaTech",date:t("1ʳᵉ année","Year 1"),type:t("Projet industriel · équipe de 10","Industry project · team of 10"),where:"Toulon",tools:["SysML","STM32","GPS","I²C","UART","Kalman"],
  title:t("Position et orientation d’une caméra","Camera position and orientation"),
  intro:t("J’ai réalisé l’analyse SysML du système et participé aux essais de la maquette au sein de la section « Embarqué ».","I carried out the SysML analysis and helped test the prototype as a member of the embedded systems team."),
  question:t("Comment transmettre en temps réel la position d’une caméra et la direction de son axe de visée ?","How can a system transmit a camera’s location and line of sight in real time?"),
  role:t("Membre de la section « Embarqué », j’ai réalisé l’analyse SysML du système. J’ai représenté son architecture dans un diagramme de blocs et formalisé les exigences de précision pour la position et l’orientation de la caméra. Avec les autres membres de la section, j’ai contribué à programmer la carte de développement pour fusionner les mesures des capteurs. J’ai également participé aux essais du filtre de Kalman. Enfin, j’ai rédigé la notice, type commerciale, d’utilisation du prototype.","As a member of the embedded systems team, I carried out the SysML analysis. I modelled the system architecture in a block definition diagram and documented the accuracy requirements for camera position and orientation. I worked with the team to program the development board for sensor fusion. I also helped test the Kalman filter. Finally, I wrote the prototype’s user guide, following the conventions of commercial product manuals."),
  insight:t("Nous avons réalisé une maquette fonctionnelle. Les essais ont mis en évidence le compromis entre réduction du bruit et suivi des mouvements rapides.","We built a working demonstrator. Tests exposed the trade-off between noise suppression and tracking rapid motion."),
  source:t("Projet CS Group · schéma de principe","CS Group project · conceptual diagram"),
  sections:[
   section(t("Séparer position et direction","Separating position and direction"),
    t("La latitude, la longitude et l’altitude situent la caméra. L’azimut et l’élévation décrivent la direction de visée. Nous avons organisé l’acquisition des mesures sur STM32 et vérifié la transmission des données par liaison série.","Latitude, longitude and altitude locate the camera. Azimuth and elevation describe the viewing direction. We organised acquisition on an STM32 and checked data transmission over a serial link."),
    f("angles","Axe de visée","Line of sight","L’azimut se mesure dans le plan horizontal et l’élévation par rapport à ce plan.","Azimuth is measured in the horizontal plane and elevation relative to that plane.","")),
   section(t("Tester la chaîne de mesure","Testing the measurement chain"),
    t("Nous avons observé les signaux pendant des changements brusques d’inclinaison et comparé le filtre passe-bas au filtre de Kalman. Les essais portent sur la maquette. La qualification en conditions d’emploi et l’interface finale restaient à réaliser.","We inspected signals during abrupt changes in tilt and compared low-pass filtering with Kalman filtering. The tests covered the prototype. Operational qualification and the final interface remained open."),
    f("chain","Acquisition","Acquisition","Vue fonctionnelle simplifiée de l’acquisition au traitement puis à la transmission. Les valeurs de précision restent confidentielles.","Simplified acquisition, processing and transmission chain. Accuracy figures remain confidential.",""))
  ],next:"abaqus"
 },
 {
  id:"abaqus",group:"num",org:"SeaTech",date:"MOCA",type:t("Équipe de trois","Team of three"),where:"Toulon",tools:["Abaqus",t("Éléments finis","Finite elements"),"2D / 3D"],
  title:t("Dimensionnement d’un pont bowstring","Bowstring bridge sizing"),
  intro:t("Nous avons comparé les déformations d’un pont ferroviaire sous deux répartitions de charge.","We compared the deflections of a railway bridge under two load distributions."),
  question:t("Que devient la flèche d’un pont de 30 m lorsque la charge se concentre d’un seul côté du tablier ?","How does a 30 m bridge deflect when the load shifts to one side of its deck?"),
  role:t("Dans une équipe de trois, j’ai participé à l’étude par éléments finis sous Abaqus. Nous avons prédimensionné les sections en 2D puis modélisé l’ensemble du pont en 3D pour étudier les déplacements et les contraintes de von Mises.","In a team of three, I contributed to the Abaqus finite element study. We sized initial cross-sections in 2D and modelled the full bridge in 3D to study displacements and von Mises stresses."),
  insight:t("La flèche maximale vaut environ 88 mm en charge uniforme et 89 mm en charge dissymétrique après adaptation de la section. La limite de flèche fixée pour l’exercice est de 150 mm.","Peak deflection is about 88 mm under uniform loading and 89 mm under asymmetric loading after resizing. The deflection limit for the exercise is 150 mm."),
  source:t("Compte rendu · Pont ferroviaire","Lab report · Railway bridge"),
  sections:[
   section(t("Du modèle plan au tablier complet","From a plane model to the full deck"),
    t("Le modèle plan représente un arc, ses suspentes et le tirant. La représentation spatiale nous a ensuite permis d’appliquer la charge sur toute la largeur du tablier de 5 m ou sur un seul côté, avec un effort transversal lié au vent.","The plane model represents one arch, its hangers and tie. The spatial model then allowed us to load the full 5 m deck width or one side only, with a transverse wind load."),
    f("bridge","Géométrie 2D","2D geometry","Modèle plan du pont, avec les suspentes qui relient l’arc au tirant.","Plane model showing the hangers connecting the arch to the tie.",7)),
   section(t("Distinguer flèche et résistance","Separating deflection and strength"),
    t("Pour la charge dissymétrique, nous avons augmenté la section de l’arc. J’ai retenu la flèche comme indicateur de comparaison. Le respect de ce critère ne suffit pas à conclure sur la résistance de toutes les sections ni sur leur stabilité au flambement.","For asymmetric loading, we increased the arch section. I use deflection to compare the cases. Meeting this criterion alone cannot establish the strength of every section or its buckling stability."),
    f("deflect","Charge uniforme","Uniform load","Le minimum de déplacement vertical U3 atteint −87,77 mm au centre du tablier.","Vertical displacement U3 reaches a minimum of −87.77 mm at midspan.",20),
    f("vertical","Charge dissymétrique","Asymmetric load","Après redimensionnement, le minimum de U3 atteint −89,05 mm du côté chargé.","After resizing, U3 reaches −89.05 mm on the loaded side.",21),
    f("stress","Von Mises","Von Mises","Sous charge uniforme, la carte des contraintes montre les zones sollicitées aux extrémités de l’arc.","Under uniform loading, the stress field shows concentrated loading near the ends of the arch.",20))
  ],next:"fem"
 },
  {
    id:"tipe23",group:"exp",org:"Lycée Masséna",date:"2023",type:t("TIPE · expérimentation","Experimental project"),where:"Nice",tools:[t("Acoustique","Acoustics"),t("Analyse fréquentielle","Frequency analysis")],
    title:t("Acoustique des murs en gabions","Acoustics of gabion barriers"),
    intro:t("J’ai construit un banc d’essai à échelle réduite pour comparer des écrans acoustiques en gabions, en bois et en béton.","I built a small-scale test rig to compare gabion, timber and concrete noise barriers."),
    question:t("Comment comparer le son transmis par un assemblage de pierres à celui qui traverse un écran plein ?","How does sound transmitted through a bed of stones compare with transmission through solid barriers?"),
    role:t("J’ai réalisé un modèle réduit de gabion, étudié sa porosité et installé une source sonore face aux écrans. J’ai défini une plage de fréquences d’étude avant de comparer les trois montages.","I built a scale gabion, examined its porosity and positioned a sound source in front of the barriers. I selected a frequency range before comparing the three setups."),
    insight:t("Le banc permet de comparer la transmission selon la fréquence. La géométrie des interstices et les dimensions de l’écran limitent l’extrapolation à un mur routier.","The rig allows frequency-dependent comparisons. Gap geometry and barrier size limit extrapolation to a roadside wall."),
    source:t("Soutenance TIPE · 2023","Project presentation · 2023"),
    sections:[
      section(t("Caractériser le gabion","Characterising the gabion"),
        t("L’empilement des pierres laisse des vides entre les grains. J’ai étudié le remplissage de la cage pour relier la géométrie du modèle à la mesure acoustique.","Stacked stones leave voids between individual grains. I examined how the cage was packed to relate model geometry to the acoustic measurement."),
        f("stones","Vue de côté","Side view","La source fait face à la cage remplie de pierres sur le support réglable.","The speaker faces the stone-filled cage on an adjustable platform.",9),
        f("gabion","Vue de dessus","Top view","La vue de dessus permet de repérer les interstices entre les pierres.","The top view shows the gaps between stones.",9)),
      section(t("Comparer les écrans","Comparing the barriers"),
        t("J’ai repris le même principe de mesure pour le bois et le béton. L’analyse fréquentielle permet d’étudier les bandes dans lesquelles la transmission varie, sans réduire chaque matériau à une note unique.","I repeated the measurement approach with timber and concrete. Frequency analysis identifies bands in which transmission changes instead of assigning one score to each material."),
        f("bench","Banc d’essai","Test rig","Disposition des instruments, de la source et du support pour l’essai sur gabion.","Instruments, source and support for the gabion test.",11),
        f("wood","Bois","Timber","Position de l’écran en bois face au haut-parleur.","Position of the timber screen relative to the speaker.",14),
        f("concrete","Béton","Concrete","Montage du troisième essai sur le support réglable.","Third test configuration on the adjustable platform.",16))
    ],next:"tipe22"
  },
  {
    id:"tipe22",group:"exp",org:"Lycée Masséna",date:"2022",type:t("TIPE · expérimentation","Experimental project"),where:"Nice",tools:["Arduino",t("Thermoélectricité","Thermoelectricity"),t("Métrologie","Metrology")],
    title:t("Récupération de chaleur par effet Seebeck","Waste heat recovery using the Seebeck effect"),
    intro:t("J’ai fabriqué un générateur thermoélectrique et testé trois configurations de refroidissement.","I built a thermoelectric generator and tested three cooling configurations."),
    question:t("Quelle puissance électrique un petit module peut-il fournir à partir d’un écart de température ?","How much electrical power can a small module produce from a temperature difference?"),
    role:t("J’ai assemblé le générateur puis instrumenté le montage pour relever température, tension et intensité. J’ai caractérisé le module et étudié l’effet du refroidissement de la face froide sur la puissance délivrée.","I assembled the generator and instrumented the setup to record temperature, voltage and current. I characterised the module and studied how cold-side cooling affected the power delivered."),
    insight:t("Dans les conditions de l’essai, la puissance électrique du module de 3 × 3 cm reste inférieure à 1 W.","Under the conditions tested, the 3 × 3 cm module delivered less than 1 W of electrical power."),
    source:t("Soutenance TIPE · 2022","Project presentation · 2022"),
    sections:[
      section(t("Construire le générateur","Building the generator"),
        t("J’ai commencé par relever la tension en fonction de l’écart de température entre les deux faces. Les relevés de tension et d’intensité permettent ensuite de calculer la puissance électrique en charge.","I first measured voltage against the temperature difference between the two faces. Voltage and current readings then gave electrical power under load."),
        f("assembly","Assemblage","Assembly","Maintien des pièces du générateur pendant la fabrication.","Clamping the generator components during assembly.",7),
        f("generator","Instrumentation","Instrumentation","Montage de mesure électrique sans refroidissement forcé.","Electrical measurement setup without forced cooling.",13)),
      section(t("Agir sur la face froide","Cooling the cold side"),
        t("J’ai comparé le fonctionnement sans refroidissement forcé, avec ventilation puis avec ventilation ciblée. Le point déterminant pour le montage est de maintenir l’écart de température pendant la mesure.","I compared passive operation, forced ventilation and targeted cooling. The key experimental challenge was maintaining a temperature difference throughout the measurement."),
        f("cooling","Ventilation ciblée","Targeted cooling","Un ventilateur dirige le flux d’air vers le dissipateur de la face froide.","A fan directs air towards the cold-side heat sink.",20),
        f("passive","Sans ventilation","No fan","Puissance électrique mesurée en fonction de l’écart de température, sans ventilation.","Measured electrical power versus temperature difference without a fan.",16),
        f("cooled","Avec ventilation","With fan","Mesures sous ventilation ciblée. Les plages de température diffèrent entre les deux courbes.","Targeted cooling measurements. The two plots span different temperature ranges.",22))
    ],next:"cs"
  }];
}
