const $=s=>document.querySelector(s), $$=s=>document.querySelectorAll(s);

document.body.classList.add("loading");
let load=0;
const loader=$("#loader"), fill=$("#loader .loader-bar i"), pct=$("#loader .loader-pct");
const loadTimer=setInterval(()=>{
  load=Math.min(100,load+2);
  fill.style.width=load+"%"; pct.textContent=load+"%";
  if(load>=100){clearInterval(loadTimer);setTimeout(()=>{loader.classList.add("hide");document.body.classList.remove("loading")},350)}
},18);

const canvas=$("#space"),ctx=canvas.getContext("2d",{alpha:false});
let W=innerWidth,H=innerHeight,stars=[],raf=0;
function resize(){
 W=canvas.width=innerWidth;H=canvas.height=innerHeight;stars=[];
 const count=Math.min(240,Math.floor(W*H/8000));
 for(let i=0;i<count;i++) stars.push({x:Math.random()*W,y:Math.random()*H,r:Math.random()*1.25+.15,s:Math.random()*.18+.025,a:Math.random()*.65+.08});
}
function space(){
 ctx.fillStyle="#020203";ctx.fillRect(0,0,W,H);
 for(const s of stars){s.y+=s.s;if(s.y>H)s.y=-2;ctx.globalAlpha=s.a;ctx.fillStyle="#fff";ctx.beginPath();ctx.arc(s.x,s.y,s.r,0,Math.PI*2);ctx.fill()}
 ctx.globalAlpha=1;raf=requestAnimationFrame(space);
}
resize();addEventListener("resize",resize,{passive:true});space();

const dot=$(".cursor-dot"),ring=$(".cursor-ring"),glow=$(".cursor-glow");
let mx=innerWidth/2,my=innerHeight/2,rx=mx,ry=my,gx=mx,gy=my;
addEventListener("mousemove",e=>{mx=e.clientX;my=e.clientY;dot.style.left=mx+"px";dot.style.top=my+"px";glow.style.left=mx+"px";glow.style.top=my+"px"});
function cursorLoop(){
 rx+=(mx-rx)*.18;ry+=(my-ry)*.18;ring.style.left=rx+"px";ring.style.top=ry+"px";
 gx+=(mx-gx)*.1;gy+=(my-gy)*.1;
 requestAnimationFrame(cursorLoop);
}
cursorLoop();

const trailBox=$("#trail");let trailOn=true,trailTimer=0;
addEventListener("mousemove",e=>{
 if(!trailOn||document.body.classList.contains("performance"))return;
 const now=performance.now();if(now-trailTimer<28)return;trailTimer=now;
 const p=document.createElement("i");p.className="trail-dot";p.style.left=e.clientX+"px";p.style.top=e.clientY+"px";trailBox.appendChild(p);
 setTimeout(()=>p.remove(),650);
},{passive:true});

$$("a,button,.product,.resource").forEach(el=>{
 el.addEventListener("mouseenter",()=>ring.classList.add("big"));
 el.addEventListener("mouseleave",()=>ring.classList.remove("big"));
});

let ripplesOn=true;
addEventListener("pointerdown",e=>{
 if(!ripplesOn||document.body.classList.contains("reduced"))return;
 const r=document.createElement("span");r.className="ripple";r.style.left=e.clientX+"px";r.style.top=e.clientY+"px";
 $("#click-layer").appendChild(r);setTimeout(()=>r.remove(),850);
},{passive:true});

const nav=$("#nav");
addEventListener("scroll",()=>nav.classList.toggle("scrolled",scrollY>70),{passive:true});

const reveals=$$(".reveal");
let scrollStopTimer; addEventListener("scroll",()=>{document.body.classList.add("is-scrolling");clearTimeout(scrollStopTimer);scrollStopTimer=setTimeout(()=>document.body.classList.remove("is-scrolling"),120)},{passive:true});

const observer=new IntersectionObserver(entries=>{
 entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible");observer.unobserve(entry.target)}})
},{threshold:.04,rootMargin:"0px 0px -12% 0px"});
reveals.forEach(x=>observer.observe(x));

$("#copyDiscord").addEventListener("click",async()=>{
 try{await navigator.clipboard.writeText("ravisogoated")}catch(e){}
 $("#copied").classList.add("show");setTimeout(()=>$("#copied").classList.remove("show"),1800);
});

const settings=$("#settings"),shade=$("#settingsShade");
function openSettings(){settings.classList.add("open");shade.classList.add("open")}
function closeSettings(){settings.classList.remove("open");shade.classList.remove("open")}
$("#settingsOpen").addEventListener("click",openSettings);$("#settingsClose").addEventListener("click",closeSettings);shade.addEventListener("click",closeSettings);

const perf=$("#performance"),trail=$("#cursorTrail"),rips=$("#ripples"),reduced=$("#reduced");
function save(){localStorage.ravixSettings=JSON.stringify({p:perf.checked,t:trail.checked,r:rips.checked,m:reduced.checked})}
try{
 const s=JSON.parse(localStorage.ravixSettings||"{}");
 perf.checked=!!s.p;trail.checked=s.t!==false;rips.checked=s.r!==false;reduced.checked=!!s.m;
}catch(e){}
function apply(){
 document.body.classList.toggle("performance",perf.checked);
 document.body.classList.toggle("reduced",reduced.checked);
 trailOn=trail.checked;ripplesOn=rips.checked;save();
}
[perf,trail,rips,reduced].forEach(x=>x.addEventListener("change",apply));apply();

document.addEventListener("keydown",e=>{if(e.key==="Escape")closeSettings()});
