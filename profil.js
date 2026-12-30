
function skillset(){
  return [
   ["flow",t("Mécanique des fluides","Fluid mechanics"),t("Je modélise des écoulements laminaires et turbulents, des transferts thermiques et des changements de phase.","I model laminar and turbulent flows, heat transfer and phase changes."),"CFD · RANS · TRUST / TrioCFD · OpenFOAM",["cea"]],
   ["atom",t("Énergie nucléaire","Nuclear energy"),t("À SeaTech, l’option nucléaire m’a donné des bases en physique de la fission et de la fusion ainsi qu’en sûreté nucléaire. En thermohydraulique, j’ai utilisé le modèle LMNC pour étudier la vaporisation de l’eau dans un canal chauffé.","SeaTech’s nuclear engineering option introduced me to fission, fusion and nuclear safety. In a thermal hydraulics project, I used the LMNC model to study water vaporisation in a heated channel."),t("Thermohydraulique · Écoulements à bas Mach · Changement de phase","Thermal hydraulics · Low-Mach flows · Phase change"),["lmnc"]],
   ["layer",t("Méthodes numériques","Numerical methods"),t("Je développe des schémas numériques et compare les résultats à des solutions de référence.","I develop numerical schemes and compare the results with reference solutions."),t("Volumes finis · Éléments finis · Différences finies","Finite volumes · Finite elements · Finite differences"),["venturi","fem"]],
   ["code",t("Développement scientifique","Scientific software"),t("J’implémente des méthodes de calcul et je prépare les données qui alimentent les simulations.","I implement numerical methods and prepare the data used in simulations."),"C++ · Python · Fortran · MATLAB · Bash / Linux",["ciimar","cea"]],
   ["chart",t("Mesures et analyse de données","Measurements and data analysis"),t("Je conçois des bancs d’essai, réalise des mesures et traite les données expérimentales pour caractériser le comportement de systèmes physiques.","I design test rigs, take measurements and process experimental data to characterise the behaviour of physical systems."),"ParaView · VisIt · NumPy · xarray · GDAL",["mc","ciimar"]]
  ];
}
function skillPage(){
 return `<div class="wrap page"><h1>${t("Compétences","Skills")}</h1>${skillset().map(([ic,title,body,list,ids])=>`<div class="record"><h2>${icon(ic,26)}${title}</h2><div><p>${body}</p><p class="tech">${list}</p><div class="exampleLinks">${ids.map(id=>`<a href="#project/${id}">${getProject(id).title}</a>`).join("")}</div></div></div>`).join("")}</div>`;
}
function historyItems(){
 return [
  ["2026","CEA Cadarache · IRESNE / LEMS",t("Stage de recherche de 6 mois en mécanique des fluides numérique. Adaptation d’une méthode de frontières immergées à la discrétisation MAC sous TRUST.","Six-month research internship in computational fluid dynamics. Adaptation of an immersed boundary method to the MAC discretisation in TRUST."),"cea"],
  ["2025","CIIMAR · Porto, Portugal",t("Stage de recherche de 4 mois. Traitement de données hydrodynamiques et modélisation lagrangienne du transport de microplastiques dans l’estuaire du Douro sous OpenDrift.","Four-month research internship. Hydrodynamic data processing and Lagrangian modelling of microplastic transport in the Douro estuary using OpenDrift."),"ciimar"],
  ["2023–2026","SeaTech · Toulon",t("Diplôme d’ingénieur en modélisation et calculs fluides-structures (MOCA), option nucléaire.","Engineering degree in fluid and structural modelling (MOCA), nuclear engineering option."),"lmnc"],
  ["2020–2023","Lycée Masséna · Nice",t("Classes préparatoires scientifiques en mathématiques, physique et chimie. Projets expérimentaux en acoustique et en thermoélectricité.","Preparatory classes in mathematics, physics and chemistry. Experimental projects in acoustics and thermoelectricity."),"tipe23"]
 ];
}
function about(){
 return `<div class="wrap page"><div class="row"><h1>${t("Parcours","Background")}</h1>${cvBtn()}</div><div class="timeline">${historyItems().map(([year,label,txt,id])=>`<section class="event"><div class="year">${year}</div><div><h2>${label}</h2><p>${txt}</p><a class="textLink" href="#project/${id}">${getProject(id).title}</a></div></section>`).join('')}</div>
 <div class="record"><h2>${t("Engagements","Beyond research")}</h2><p>${t("À SeaTech, j’ai été vice-président du FabLab et cofondateur de la Junior-Entreprise. J’ai également enseigné les mathématiques et la physique-chimie en cours particuliers pendant deux ans et demi via l’agence Complétude.","At SeaTech I served as FabLab vice-president and co-founded the Junior Enterprise. I also tutored mathematics, physics and chemistry for two and a half years through the tutoring agency Complétude.")}</p></div>
 <div class="record"><h2>${t("Langues et loisirs","Languages and interests")}</h2><p>${t("Anglais professionnel, TOEIC 935/990. Je pratique la callisthénie et, plus modestement, je joue de la guitare et de la batterie. Dédicace aux groupes Gyp'Sea et Accident Mineur :)","Professional working proficiency in English (TOEIC 935/990). I practise calisthenics and, more modestly, play the guitar and drums. A special shout-out to the bands Gyp'Sea and Accident Mineur :)")}</p></div></div>`;
}
function contactItems(){
 const mail=contact.email.trim(),li=contact.linkedin.trim(),tel=contact.telephone.trim();
 return [
 ["mail",t("E-mail professionnel","Professional email"),mail,mail&&"mailto:"+mail],
 ["in","LinkedIn",li.replace("https://","").replace("http://",""),li?(li.startsWith("http://")||li.startsWith("https://")?li:"https://"+li):""],
 ...(tel?[["phone",t("Téléphone","Phone"),tel,"tel:"+tel.replace(/[^+0-9]/g,'')]]:[])
 ];
}
function reach(){
 return `<div class="wrap page reach"><div><h1>Contact</h1><p>${t("Je souhaite travailler sur des problématiques de mécanique des fluides et de transferts thermiques, par des approches numériques ou expérimentales, notamment dans le secteur nucléaire.","I am looking to work on fluid mechanics and heat transfer problems using numerical or experimental approaches, with a particular interest in the nuclear sector.")}</p>${cvBtn()}</div>
 <div class="contacts"><h2>Angelo De Oliveira</h2>${contact.ville?`<p>${esc(contact.ville)}</p>`:""}${contactItems().map(([ic,l,val,url])=>`<div class="contactLine">${icon(ic,22)}<div><small>${l}</small>${val?`<a href="${esc(url)}">${esc(val)}</a>`:`<span>${ic==="mail"?t("Adresse à compléter","Email to be added"):t("Lien à compléter","Profile link to be added")}</span>`}</div></div>`).join('')}</div></div>`;
}
