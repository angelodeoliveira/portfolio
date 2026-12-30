
function render(preserve=false){
  const keepY=window.scrollY;
  tracker?.disconnect();
  if(viewer.open)viewer.close();
  const route=location.hash.slice(1)||"home";
  if(route==="cv"){location.replace("documents/cv.pdf");return}
  const names={home:t("Accueil","Home"),projects:t("Projets","Projects"),expertise:t("Compétences","Skills"),about:t("Parcours","Background"),contact:"Contact"};
  root.lang=t("fr","en");
  projects=projectsFor(t);
  active=projects.find(p=>route==="project/"+p.id);
  if(!preserve){choices={};scrollMap[was]=keepY;}
  const views={home,projects:catalog,expertise:skillPage,about,contact:reach};
  const page=active?"projects":Object.hasOwn(views,route)?route:"home";
  header(page,names);
  if(page==="home" && $(".hero")){
    if(preserve){
      const next=document.createElement("template");
      next.innerHTML=home();
      for(const selector of [".eyebrow",".post",".actions",".simulation span",".report",".selection",".lower"]){
        main.querySelector(selector).replaceWith(next.content.querySelector(selector));
      }
      sillages.label();
    }
  }else{
    if($(".hero"))sillages.finish();
    main.innerHTML=active?detail(active):views[page]();
    if(page==="home")sillages.start();
  }
  document.title=(active?active.title:page==="home"?t("Ingénieur en calcul scientifique","Scientific computing engineer"):names[page]||"CV")+" — Angelo De Oliveira";

  if(active){
    tracker=new IntersectionObserver(entries=>{
      for(const entry of entries) if(entry.isIntersecting){
        $$('[data-jump]').forEach(n=>n.classList.toggle("current",n.dataset.jump===entry.target.id));
      }
    },{rootMargin:"-19% 0px -63% 0px"});
    $$(".reading section").forEach(s=>tracker.observe(s));
  }
  let y=preserve?keepY:was.startsWith("project/")&&page==="projects"&&!active?scrollMap[route]||0:0;
  if(!preserve) main.focus({preventScroll:true});
  window.scrollTo(0,y);
  was=route;
}
function menu(show){
  $('#menu').setAttribute("aria-expanded",show);$('#menu').innerHTML=icon(show?'close':'menu');
  $('#nav').classList.toggle("open",show);
}
let timeout;
async function copyURL(){
 try{
  if(location.protocol==="file:")throw Error();
  await navigator.clipboard.writeText(location.href);
  clearTimeout(timeout);$('#toast').textContent=t("Lien copié","Link copied");
  timeout=setTimeout(()=>$('#toast').textContent="",2400);
 }catch{window.prompt(t("Lien de cette fiche","Link to this study"),location.href)}
}
document.addEventListener('click',ev=>{
 const a=ev.target.closest('a'),b=ev.target.closest('button');
 if($('#nav').classList.contains('open')&&!ev.target.closest('#menu'))menu(false);
 if(a){
  if(a.id==="skip"){ev.preventDefault();main.focus();window.scrollTo(0,0)}
  else if(a.hash && a.hash===location.hash){window.scrollTo(0,0);main.focus({preventScroll:true})}
  return;
 }
 if(viewer.open&&ev.target===viewer){
  const r=viewer.getBoundingClientRect();if(ev.clientX<r.left||ev.clientX>r.right||ev.clientY<r.top||ev.clientY>r.bottom)viewer.close();
 }
 if(ev.target.closest('#stage')){fit(!$('#stage').classList.contains('zoomed'));return}
 if(!b)return;
 const d=b.dataset;
 if(b.id==='theme'){
   dark=!dark;root.dataset.theme=dark?"dark":"light";setPref('theme',root.dataset.theme);
   b.innerHTML=icon(dark?"sun":"moon",20);b.title=dark?t("Thème clair","Light theme"):t("Thème sombre","Dark theme");
   b.setAttribute('aria-label',b.title);
 }else if(d.lang){
   if(en!==(d.lang==='en')){en=!en;setPref("lang",d.lang);render(true);$('[data-lang="'+d.lang+'"]').focus({preventScroll:true})}
 }else if(b.id==='pause'){
   sillages.toggle();
 }else if(b.id==='menu')menu(b.getAttribute('aria-expanded')!=='true');
 else if(d.jump)document.getElementById(d.jump).scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"});
 else if(d.filter){
   filter=d.filter;
   $$('[data-filter]').forEach(n=>n.setAttribute("aria-pressed",n.dataset.filter===filter));
   $('#catalog').innerHTML=projects.filter(p=>filter==='all'||p.group===filter).map(card).join("");
 }else if('pick'in d){
   const fig=b.closest('figure');choices[fig.dataset.section]=+d.pick;
   fig.querySelectorAll('[data-pick]').forEach(n=>n.setAttribute("aria-pressed",b===n));
   fig.querySelectorAll('.plate').forEach((n,i)=>n.hidden=i!==+d.pick);
 }else if('zoom'in d)openSlide(+d.zoom);
 else if('dismiss'in d)viewer.close();
 else if('prev'in d)openSlide(modalIndex-1);
 else if('next'in d)openSlide(modalIndex+1);
 else if('fit'in d)fit(!$('#stage').classList.contains('zoomed'));
 else if('copy'in d)copyURL();
});
document.addEventListener('keydown',e=>{
 if(viewer.open){
   if(e.key==='ArrowRight')openSlide(modalIndex+1);
   if(e.key==='ArrowLeft')openSlide(modalIndex-1);
 }else if(e.key==='Escape'&&$('#nav').classList.contains('open')){menu(false);$('#menu').focus()}
});
let touchStart=null;
viewer.addEventListener("touchstart",ev=>{touchStart=ev.touches.length===1?ev.touches[0]:null},{passive:true});
viewer.addEventListener("touchend",ev=>{
 if(!touchStart||$('#stage').classList.contains('zoomed'))return;
 const dist=ev.changedTouches[0].clientX-touchStart.clientX;
 if(Math.abs(dist)>65&&Math.abs(dist)>1.5*Math.abs(ev.changedTouches[0].clientY-touchStart.clientY))openSlide(modalIndex+(dist<0?1:-1));
 touchStart=null;
},{passive:true});
if('scrollRestoration'in history)history.scrollRestoration="manual";
window.addEventListener("hashchange",()=>render());
render();

