
"use strict";
const $=q=>document.querySelector(q),$$=q=>Array.from(document.querySelectorAll(q));
const main=$('main'),viewer=$('#viewer'),root=document.documentElement;
const getPref=key=>{try{return localStorage.getItem('ado-'+key)}catch{return null}};
function setPref(key,v){try{localStorage.setItem('ado-'+key,v)}catch{}}
let en=getPref("lang")==="en",dark=root.dataset.theme==="dark";
let projects,active,figures,tracker,modalIndex=0,filter="all",was="home",scrollMap={},choices={};
const t=(fr,eng)=>en?eng:fr;
const paths={
  atom:'M13 12a1 1 0 1 1-2 0 1 1 0 1 1 2 0M22.5 12a10.5 4 0 1 1-21 0 10.5 4 0 1 1 21 0M17.25 21.09a10.5 4 60 1 1-10.5-18.18 10.5 4 60 1 1 10.5 18.18M17.25 2.91a10.5 4 -60 1 1-10.5 18.18 10.5 4 -60 1 1 10.5-18.18',
  external:'M6 18 18 6M6 6h12v12',
  grid:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
  file:'M14 2H5v20h14V7l-5-5v5h5M8 12h8m-8 4h6',
  moon:'M20.9 13A9 9 0 0 1 11 3.1a9 9 0 1 0 9.9 9.9Z',
  sun:'M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.5 1.5m11.2 11.2 1.5 1.5m-14.2 0 1.5-1.5M17.6 6.4l1.5-1.5M17 12a5 5 0 1 0-10 0 5 5 0 1 0 10 0',
  pause:'M9 6v12m6-12v12',play:'M7 5l11 7-11 7Z',
  mail:'M2 5h20v14H2zM3 6l9 7 9-7',menu:'M3 6h18M3 12h18M3 18h18',
  close:'M5 5l14 14M5 19 19 5',left:'M15 5l-7 7 7 7',right:'M9 5l7 7-7 7',
  zoom:'M16 16l5 5M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0M7 10.5h7m-3.5-3.5v7',
  fit:'M8 3v5H3m13-5v5h5M8 21v-5H3m13 5v-5h5',
  print:'M6 9V3h12v6M6 17H2V9h20v8h-4M6 14h12v7H6zm11-2.5h1',
  layer:'M2 7l10-5 10 5-10 5L2 7Zm0 5 10 5 10-5M2 17l10 5 10-5',
  code:'M7 7l-5 5 5 5M17 7l5 5-5 5M14 3l-4 18',
  flow:'M2 7c7 0 5-4 10-4s3 4 10 4M2 17c7 0 5 4 10 4s3-4 10-4M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0',
  chart:'M3 3v18h18M6 16l5-6 4 3 6-8',
  link:'M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-2 2M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l2-2',
  in:'M3 9h4v12H3zM7 4.5a2 2 0 1 1-4 0 2 2 0 0 1 4 0ZM11 21V9h3.5v1.7C17 7.4 21 9 21 13v8h-3.5v-7c0-2-3-2-3 0v7Z',
  gallery:'M3 4h18v16H3zM3 17l6-6 6 6 3-3 3 3M17 9a1.5 1.5 0 1 1-3 0 1.5 1.5 0 1 1 3 0',
  phone:'M6 2l4 5-3 3a16 16 0 0 0 7 7l3-3 5 4-2 4A20 20 0 0 1 2 4Z'
};
const icon=(key,s=19)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="${key==='pause'?2.8:1.75}" aria-hidden="true"><path d="${paths[key]}"/></svg>`;
const esc=v=>String(v).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const getProject=id=>projects.find(p=>p.id===id);
const cover=id=>`covers/${id}.webp`;
const imageOf=id=>`media/${id}.${['angles','chain'].includes(id)?'svg':'webp'}`;
const cta=(route,inner,ic,cls="")=>`<a class="btn ${cls}" href="#${route}">${icon(ic,18)}${inner}</a>`;
const cvLink=()=>`href="documents/cv.pdf" type="application/pdf" target="_blank" rel="noopener" aria-label="${t('Voir mon CV (PDF, nouvel onglet)','View my CV (French PDF, new tab)')}"`;
const cvBtn=()=>`<a class="btn ghost" ${cvLink()}>${icon("file",18)}${t("Voir mon CV","View my CV (FR)")}</a>`;
const tools=p=>`<div class="tools">${p.tools.map(tool=>`<span>${tool}</span>`).join('')}</div>`;
const brand=()=>`<a class="brand" href="#home" aria-label="Angelo De Oliveira · ${t('Accueil','Home')}"><img src="flux.svg" width="43" height="34" alt=""><span>Angelo De Oliveira</span></a>`;
function header(route,names){
  const themeName=dark?t("Thème clair","Light theme"):t("Thème sombre","Dark theme");
  $('#sitehead').innerHTML=`<div class="wrap bar">${brand()}
    <nav id="nav" aria-label="${t("Navigation principale","Main navigation")}">${Object.entries(names).map(([k,v])=>`<a href="#${k}" ${k===route?'aria-current="page"':''}>${v}</a>`).join("")}</nav>
    <div class="controls"><div class="langs" role="group" aria-label="${t("Langue","Language")}"><button lang="fr" aria-label="Français" aria-pressed="${!en}" data-lang="fr">FR</button><span>/</span><button lang="en" aria-label="English" aria-pressed="${en}" data-lang="en">EN</button></div>
    <button class="round" id="theme" title="${themeName}" aria-label="${themeName}">${icon(dark?"sun":"moon",20)}</button>
    <button class="round" id="menu" aria-label="Menu" aria-controls="nav" aria-expanded="false">${icon("menu")}</button></div></div>`;
  $('#footer').innerHTML=`<div class="wrap footer"><span>© 2026 Angelo De Oliveira</span><div><a href="#projects">${names.projects}</a><a ${cvLink()}>CV</a><a href="#contact">Contact</a></div></div>`;
  $('#skip').textContent=t("Aller au contenu","Skip to content");
}
function card(p,i){
  return `<a class="card" href="#project/${p.id}"><div class="cover"><img src="${cover(p.id)}" ${i>2?'loading="lazy"':''} alt="" width="980" height="492"></div><div class="cardbody">
    <div class="meta"><span>${p.org}</span><span>${p.date}</span></div>
    <h3>${p.title}</h3><p>${p.intro}</p>${tools({...p,tools:p.tools.slice(0,3)})}</div></a>`;
}
function home(){
 const teaser=t('Comment j’ai créé cette animation ?', 'How did I make this animation?');
 const status=window.sillagesComplet
   ? t('Cylindre et lettres · PDF','Cylinder and letters · PDF in French')
   : t('Provisoire · Partie I · Cylindre · PDF','Interim · Part I · Cylinder · PDF in French');
 return `<section class="hero">
   <div class="wrap heroInner"><div class="introduction">
    <div class="eyebrow">Portfolio</div>
    <h1><span class="origin" aria-hidden="true"></span>Angelo De Oliveira</h1>
    <p class="post"><strong>${t("Ingénieur en calcul scientifique","Scientific computing engineer")}</strong>
      <span class="fields"><span>${t("Mécanique des fluides","Fluid mechanics")}</span> <span><span aria-hidden="true">·</span>${t("Thermohydraulique","Thermal hydraulics")}</span> <span><span aria-hidden="true">·</span>${t("Expérimentation","Experimental testing")}</span></span>
    </p>
    <div class="actions">${cta("projects",t("Explorer les projets","Explore projects"),"grid","primary")}${cvBtn()}</div>
   </div>
   <div class="artLabel">
    <div class="simulation"><button class="round" type="button" id="pause" hidden></button><span>${t("Écoulement simulé sous OpenFOAM","Flow simulated in OpenFOAM")}</span></div>
    <a class="report" href="documents/sillages.pdf" type="application/pdf" target="_blank" rel="noopener" aria-label="${teaser} Sillages · ${t('Rapport scientifique','Scientific report')} · ${status} · ${t('Nouvel onglet','New tab')}">
     <span>${teaser}</span>
     <strong>${icon('file',16)} Sillages · ${t('Rapport scientifique','Scientific report')} ${icon('external',15)}</strong>
    </a>
   </div>
   </div></section>
   <section class="wrap selection"><div class="row"><h2>${t("Projets à la une","Featured projects")}</h2><a class="textLink" href="#projects">${t("Tous les projets","All projects")} <span class="count">${projects.length}</span></a></div>
   <div class="grid">${projects.slice(0,3).map(card).join("")}</div></section>
   <div class="wrap lower"><div><h2>${t("Modélisation, simulation et expérimentation","Modelling, simulation and experimentation")}</h2><p>${t("Je développe des méthodes numériques pour simuler les écoulements, les transferts thermiques et le comportement des structures. Je complète cette approche par l’expérimentation, de la conception de bancs d’essai à l’analyse des mesures.","I develop numerical methods to simulate fluid flows, heat transfer and structural behaviour. I complement this approach with experimental work, from designing test rigs to analysing measurement data.")}</p></div><div class="quick">${cta("about",t("Mon parcours","Background"),"layer")}${cta("contact","Contact","mail")}</div></div>`;
}
function catalog(){
 const labels={all:t("Tous","All"),fluid:t("Fluides et thermique","Fluids and heat transfer"),num:t("Méthodes numériques","Numerical methods"),exp:t("Essais et instrumentation","Testing and instrumentation")};
 return `<div class="wrap page"><h1>${t("Projets scientifiques","Scientific projects")}</h1>
 <div role="group" aria-label="${t('Filtrer les projets','Filter projects')}" class="filters">${Object.entries(labels).map(([key,l])=>`<button data-filter="${key}" aria-pressed="${filter===key}">${l} <span>${projects.filter(p=>key==="all"||p.group===key).length}</span></button>`).join('')}</div>
 <div id="catalog" class="grid" aria-live="polite">${projects.filter(p=>filter==='all'||p.group===filter).map(card).join('')}</div>
 <p class="credit">${t("Les couvertures proviennent des rapports et des soutenances de ces projets.","Cover images come from the project reports and presentations.")}</p></div>`;
}
function source(p,f){
 return `${p.source}${f.page?' · '+(p.id.startsWith("tipe")?t('diapo ','slide '):'p. ')+f.page:''}`;
}
function picture(f){
 const scale=f.id.startsWith('cyl-')?`<img class="scale" src="media/${f.id==='cyl-steady'?'steady':'cyl'}-scale.webp" alt="${t("Échelle de vitesse","Velocity scale")}">`:"";
 return `<img class="image" src="${imageOf(f.id)}" loading="lazy" alt="${f.caption}">${scale}`;
}
function figureMarkup(p,group,index){
 if(!group.length)return "";
 const i=choices[index]||0;
 return `<figure data-section="${index}">${group.length>1?`<div class="tabs" role="group" aria-label="${t("Comparer les figures","Compare figures")}">${group.map((f,n)=>`<button data-pick="${n}" aria-pressed="${i===n}">${f.label}</button>`).join("")}</div>`:""}
 ${group.map((f,n)=>`<div class="plate" ${n!==i?"hidden":""}><button class="picture" data-zoom="${figures.indexOf(f)}" aria-label="${t("Agrandir","Enlarge")} · ${f.label}">${picture(f)}<span>${icon("zoom",20)}</span></button>
 <div class="caption">${f.caption}<small>${source(p,f)}</small></div></div>`).join('')}</figure>`;
}
function table(p){
 const c=p.chart;
 if(!c)return "";
 return `<table><caption>${c.title}</caption><thead><tr>${c.heads.map(h=>`<th scope="col">${h}</th>`).join("")}</tr></thead><tbody>${c.rows.map(r=>`<tr><th scope="row">${r[0]}</th>${r.slice(1).map(v=>`<td>${en?v.replace(" %","%"):v.replace(".",",")}</td>`).join('')}</tr>`).join('')}</tbody></table><small>${p.source} · p. ${c.src}</small>`;
}
function projectDocument(id){
 const lang=id==="ciimar"?"en":"fr";
 const label=id.startsWith("tipe")?t("Voir la soutenance","View slides"):t("Lire le rapport","Read report");
 const info=t("Ouvrir dans un nouvel onglet","Open in a new tab");
 return `<a class="btn projectPdf" href="documents/projets/${id}.pdf" hreflang="${lang}" type="application/pdf" target="_blank" rel="noopener" title="${info}" aria-label="${label} (PDF · ${lang.toUpperCase()}) — ${info}">${icon("file",18)}${label}<span>PDF · ${lang.toUpperCase()}</span>${icon("external",15)}</a>`;
}
function detail(p){
 figures=p.sections.flatMap(s=>s.figures);
 const next=getProject(p.next);
 const role=p.id==='abaqus'||p.id==='fem'?t("Mon travail en équipe","My work in the team"):t("Ma contribution","My contribution");
 const titles=[role,t("Résultat clé","Key finding"),...p.sections.map(s=>s.title)];
 return `<article class="study"><div class="studyTop"><div class="wrap">
 <nav class="crumbs" aria-label="${t("Fil d’Ariane","Breadcrumb")}"><a href="#home">${t("Accueil","Home")}</a> / <a href="#projects">${t("Projets","Projects")}</a> / <span aria-current="page">${p.org}</span></nav>
 <div class="introGrid"><div><div class="eyebrow">${p.type} · ${p.date}</div><h1>${p.title}</h1><p>${p.question}</p>${tools(p)}${projectDocument(p.id)}</div><img class="studyArt" src="${cover(p.id)}" alt=""></div>
 </div></div>
 <div class="wrap articleGrid"><aside><div class="toc"><div class="meta">${t("Dans cette fiche","In this study")}</div>
 ${titles.map((title,i)=>`<button data-jump="s${i}">${title}</button>`).join("")}</div>
 <button class="textLink" data-zoom="0">${icon("gallery")}${t("Toutes les figures","All figures")} (${figures.length})</button>
 <button class="textLink" data-copy>${icon("link")}${t("Copier le lien","Copy link")}</button>
 <a class="textLink" href="#projects">${icon('grid')}${t("Tous les projets","All projects")}</a></aside>
 <div class="reading"><section id="s0"><h2>${role}</h2><p>${p.role}</p></section>
 <section class="takeaway" id="s1"><h2>${titles[1]}</h2><p>${p.insight}</p>${table(p)}</section>
 ${p.sections.map((s,i)=>`<section id="s${i+2}"><h2>${s.title}</h2><p>${s.body}</p>${figureMarkup(p,s.figures,i)}</section>`).join('')}
 <a class="more" href="#project/${next.id}"><img width="112" height="72" src="${cover(next.id)}" alt=""><div><small>${t("Projet associé","Related project")}</small><strong>${next.title}</strong></div></a>
 </div></div></article>`;
}
function openSlide(i){
  modalIndex=(i+figures.length)%figures.length;
  const f=figures[modalIndex];
  if(!viewer.open){
    viewer.innerHTML=`<div class="viewerHead"><strong id="galleryTitle"></strong><button class="round" data-fit></button><button class="round" data-dismiss aria-label="${t('Fermer','Close')}" autofocus>${icon("close",23)}</button></div>
    <div id="stage"></div>
    <div class="viewerBottom"><div aria-live="polite" id="note"></div><div class="viewerNav">
    <button class="round" data-prev aria-label="${t('Figure précédente','Previous figure')}">${icon("left")}</button>
    <span id="counter"></span><button class="round" data-next aria-label="${t('Figure suivante','Next figure')}">${icon("right")}</button></div></div>`;
    viewer.showModal();
  }
  $("#galleryTitle").textContent=f.label;
  $("#stage").innerHTML=picture(f).replace('loading="lazy"','');
  $("#note").innerHTML=`${f.caption}<small>${source(active,f)}</small>`;
  $("#counter").textContent=(modalIndex+1)+" / "+figures.length;
  fit(false);
}
function fit(zoom){
 const area=$("#stage");area.classList.toggle("zoomed",zoom);
 const btn=$("[data-fit]");btn.innerHTML=icon(zoom?"fit":"zoom",22);
 btn.setAttribute("aria-label",zoom?t("Ajuster","Fit"):t("Agrandir","Zoom in"));
 area.scrollTo((area.scrollWidth-area.clientWidth)/2,(area.scrollHeight-area.clientHeight)/2);
}

