/* site.js: Build 2026-11-20b. Site navigation only: marks the active
   page in the top nav and the bottom nav, and opens and closes the
   full menu sheet. No calculations, no content, no chart logic. */
(function(){
 var page=document.body.getAttribute("data-page")||"chart";
 function mark(){
  document.querySelectorAll(".sitenav a").forEach(function(a){
   a.classList.toggle("on",a.getAttribute("data-page")===page);
  });
  document.querySelectorAll("#bottomNav a").forEach(function(a){
   a.classList.toggle("on",a.getAttribute("data-page")===page);
  });
 }
 function openSheet(){
  var s=document.getElementById("menuSheet");
  if(s)s.classList.add("open");
 }
 function closeSheet(){
  var s=document.getElementById("menuSheet");
  if(s)s.classList.remove("open");
 }
 document.addEventListener("DOMContentLoaded",function(){
  mark();
  var more=document.getElementById("menuBtn");
  if(more)more.addEventListener("click",openSheet);
  var close=document.getElementById("sheetClose");
  if(close)close.addEventListener("click",closeSheet);
  var bg=document.getElementById("sheetBg");
  if(bg)bg.addEventListener("click",closeSheet);
  document.addEventListener("keydown",function(e){
   if(e.key==="Escape")closeSheet();
  });
  /* No-chart state: the content pages cast the chart on load from
     the saved birth details. Poll for the chart: as soon as it
     exists, hide the no-chart block; if it never appears after ten
     seconds, show the block so the page is never silently empty.
     Note: `current` is a let global, so it is NOT on window; read it
     bare, guarded by typeof. */
  var ncTries=0;
  var ncTimer=setInterval(function(){
   ncTries++;
   var hasChart=false;
   try{hasChart=(typeof current!=="undefined"&&!!current);}catch(e){hasChart=false;}
   if(hasChart){
    document.querySelectorAll(".no-chart").forEach(function(el){
     el.style.display="none";
    });
    clearInterval(ncTimer);
   }else if(ncTries>=10){
    document.querySelectorAll(".no-chart").forEach(function(el){
     el.style.display="block";
    });
    clearInterval(ncTimer);
   }
  },1000);
 });
})();
