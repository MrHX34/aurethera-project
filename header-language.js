"use strict";
const menu=document.querySelector("#language-menu");
const radar=document.querySelector("#radar");
const frame=radar?.querySelector("iframe.radar-embed");
const full=radar?.querySelector(".radar-full-page");
const title=radar?.querySelector("h2");
if(menu&&frame&&full&&title){
 menu.addEventListener("click",event=>{
  const link=event.target.closest("[data-radar-language]");
  if(!link||event.defaultPrevented||event.button!==0||event.ctrlKey||event.metaKey||event.altKey||event.shiftKey)return;
  const url=new URL(link.href);
  if(url.origin!==location.origin||url.pathname!==new URL("radar.html",location.href).pathname)return;
  event.preventDefault();
  full.href=url.href;
  document.querySelectorAll(".radar-first a.button, .nav-radar").forEach(a=>a.href=url.href);
  url.searchParams.set("embed","1");
  if(frame.src!==url.href)frame.src=url.href;
  menu.open=false;
  title.focus({preventScroll:true});
  radar.scrollIntoView();
 });
 menu.addEventListener("keydown",event=>{
  if(event.key==="Escape"&&menu.open){event.preventDefault();menu.open=false;menu.querySelector("summary").focus();}
 });
}
