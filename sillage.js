"use strict";
// Une lecture par visite de l’accueil. Le fondu est déjà dans les deux fichiers.
const sillages=(()=>{
 const reduce=matchMedia("(prefers-reduced-motion: reduce)");
 let video=null,timer;
 function label(){
   const b=$("#pause");
   if(!video||!b)return;
   b.title=video.paused?t("Reprendre l’animation","Resume animation"):t("Mettre en pause","Pause animation");
   b.setAttribute("aria-label",b.title);
   b.innerHTML=icon(video.paused?"play":"pause",17);
 }
 function finish(){
   clearTimeout(timer);
   reduce.removeEventListener("change",finish);
   const v=video;
   if(!v)return;
   video=null;
   const b=$("#pause");
   if(b){
     if(b===document.activeElement)$(".report")?.focus({preventScroll:true});
     b.hidden=true;
   }
   v.onplaying=v.onpause=v.onended=v.onerror=null;
   v.pause();v.remove();v.removeAttribute("src");v.replaceChildren();v.load();
 }
 function play(){
   const current=video;
   current.play().catch(()=>{if(video===current)finish()});
 }
 async function start(){
   const origin=$(".origin");
   if(reduce.matches||!origin||!document.fonts)return;
   try{
     const faces=await document.fonts.load('700 64px Manrope','Angelo De Oliveira');
     if(!faces.length||!origin.isConnected||reduce.matches)return;
   }catch{return}
   const v=video=document.createElement("video");
   v.setAttribute("aria-hidden","true");
   v.muted=v.defaultMuted=v.playsInline=true;
   v.disablePictureInPicture=true;
   v.disableRemotePlayback=true;
   for(const [ext,type] of [["webm","video/webm; codecs=vp9"],["mp4","video/mp4"]]){
     const source=document.createElement("source");
     source.type=type;
     source.src="video/sillages-azur."+ext+"?v=3.3";
     source.onerror=()=>{if(video===v && source===v.lastElementChild)finish()};
     v.append(source);
   }
   v.onplaying=()=>{
     clearTimeout(timer);
     v.classList.add("playing");
     label();
     $("#pause").hidden=false;
   };
   v.onpause=label;
   v.onerror=v.onended=finish;
   reduce.addEventListener("change",finish);
   timer=setTimeout(finish,15000);
   origin.append(v);
   play();
 }
 function toggle(){
   if(!video)return;
   if(video.paused)play();else video.pause();
   label();
 }
 return {start,label,toggle,finish};
})();
