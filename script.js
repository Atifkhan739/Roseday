function next(n){
  document.querySelectorAll(".screen").forEach(s=>s.classList.remove("active"));
  document.getElementById("s"+n).classList.add("active");
}

setInterval(()=>{
  let r=document.createElement("div");
  r.className="rose-fall";
  r.innerText="🌹";
  r.style.left=Math.random()*100+"vw";
  r.style.animationDuration=(3+Math.random()*3)+"s";
  document.body.appendChild(r);
  setTimeout(()=>{r.remove();},6000);
},500);

document.addEventListener("click",(e)=>{
  let h=document.createElement("div");
  h.className="heart";
  h.innerText="❤️";
  h.style.left=e.clientX+"px";
  h.style.top=e.clientY+"px";
  document.body.appendChild(h);
  setTimeout(()=>{h.remove();},3000);
});
