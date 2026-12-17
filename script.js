"use strict";
const PLANETS=[
 {name:"Mercury",color:"#c9c2b8",au:0.39,distKm:"57.9 million km",diameter:4879,day:"59 Earth days",year:"88 Earth days",moons:0,fact:"Mercury is shrinking as its huge iron core slowly cools."},
 {name:"Venus",color:"#e6c98f",au:0.72,distKm:"108.2 million km",diameter:12104,day:"243 Earth days (backwards)",year:"225 Earth days",moons:0,fact:"Venus is the hottest planet, wrapped in thick acid clouds."},
 {name:"Earth",color:"#7fb2e5",au:1.00,distKm:"149.6 million km",diameter:12742,day:"24 hours",year:"365.25 days",moons:1,fact:"Earth is the only known planet with life and liquid-water oceans."},
 {name:"Mars",color:"#d98a63",au:1.52,distKm:"227.9 million km",diameter:6779,day:"24.6 hours",year:"687 Earth days",moons:2,fact:"Olympus Mons on Mars is the tallest volcano in the solar system."},
 {name:"Jupiter",color:"#d9b48c",au:5.20,distKm:"778.5 million km",diameter:139820,day:"9.9 hours",year:"11.9 Earth years",moons:95,fact:"Jupiter's Great Red Spot is a storm wider than Earth."},
 {name:"Saturn",color:"#e3d3a8",au:9.58,distKm:"1.43 billion km",diameter:116460,day:"10.7 hours",year:"29.4 Earth years",moons:274,fact:"Saturn's rings are mostly water ice, some pieces as small as dust."},
 {name:"Uranus",color:"#a8d8dc",au:19.2,distKm:"2.87 billion km",diameter:50724,day:"17.2 hours",year:"84 Earth years",moons:28,fact:"Uranus rolls around the Sun tilted almost completely on its side."},
 {name:"Neptune",color:"#7f9fe0",au:30.1,distKm:"4.50 billion km",diameter:49244,day:"16.1 hours",year:"164.8 Earth years",moons:16,fact:"Neptune has the fastest winds in the solar system, over 2,000 km/h."}];
if(typeof document!=="undefined"){
let selected=2,paused=false,angle=PLANETS.map((p,i)=>i*0.9),positions=[];
const cv=document.getElementById("orbits"),ctx=cv.getContext("2d"),S=720,C=S/2;
const stars=Array.from({length:130},()=>({x:Math.random()*S,y:Math.random()*S,r:Math.random()*1.4+.3}));
function orbitRadius(p){return 44+Math.log10(1+p.au*2.2)*160;}
function planetRadius(p){return Math.max(4,Math.min(17,p.diameter/9000));}
function draw(){ctx.fillStyle="#07090c";ctx.fillRect(0,0,S,S);
 ctx.fillStyle="rgba(255,255,255,.75)";
 stars.forEach(s=>{ctx.beginPath();ctx.arc(s.x,s.y,s.r,0,7);ctx.fill();});
 const glow=ctx.createRadialGradient(C,C,4,C,C,58);
 glow.addColorStop(0,"#ffffff");glow.addColorStop(.35,"#e8d9a8");glow.addColorStop(1,"rgba(232,217,168,0)");
 ctx.fillStyle=glow;ctx.beginPath();ctx.arc(C,C,58,0,7);ctx.fill();
 ctx.fillStyle="#f5e3ac";ctx.beginPath();ctx.arc(C,C,24,0,7);ctx.fill();
 ctx.fillStyle="#101318";ctx.font="800 13px Arial";ctx.textAlign="center";ctx.fillText("SUN",C,C+5);
 positions=PLANETS.map((p,i)=>{const r=orbitRadius(p);
  ctx.strokeStyle=i===selected?"rgba(255,255,255,.65)":"rgba(190,203,220,.22)";
  ctx.lineWidth=i===selected?2:1;ctx.beginPath();ctx.arc(C,C,r,0,7);ctx.stroke();
  const x=C+Math.cos(angle[i])*r,y=C+Math.sin(angle[i])*r,pr=planetRadius(p);
  ctx.fillStyle=p.color;ctx.beginPath();ctx.arc(x,y,pr,0,7);ctx.fill();
  if(p.name==="Saturn"){ctx.strokeStyle="rgba(227,211,168,.85)";ctx.lineWidth=3;
   ctx.beginPath();ctx.ellipse(x,y,pr*1.9,pr*.55,-.35,0,7);ctx.stroke();}
  if(i===selected){ctx.strokeStyle="#fff";ctx.lineWidth=2;
   ctx.beginPath();ctx.arc(x,y,pr+7,0,7);ctx.stroke();}
  ctx.fillStyle="rgba(233,237,243,.9)";ctx.font="700 13px Arial";
  ctx.fillText(p.name,x,y-pr-10);
  return{x:x,y:y,r:Math.max(pr,16)};});}
function tick(){if(!paused){const speed=+document.getElementById("speed").value/100;
  PLANETS.forEach((p,i)=>{angle[i]+=speed*0.02/Math.sqrt(p.au);});}
 draw();requestAnimationFrame(tick);}
function selectPlanet(i){selected=i;renderCards();renderDetails();}
function renderCards(){const el=document.getElementById("planetCards");el.innerHTML="";
 PLANETS.forEach((p,i)=>{const b=document.createElement("button");
  b.className="planet-card"+(i===selected?" sel":"");
  const d=Math.max(10,Math.min(26,p.diameter/6000));
  b.innerHTML='<span class="dot" style="width:'+d+'px;height:'+d+'px;background:'+p.color+'"></span><b>'+p.name+'</b><div class="small">'+p.au+' AU from the Sun · '+p.moons+' moons</div>';
  b.onclick=()=>selectPlanet(i);el.appendChild(b);});}
function renderDetails(){const p=PLANETS[selected];
 document.getElementById("details").innerHTML=
  '<h2 style="margin:0;color:#fff">'+p.name+'</h2><p class="small" style="font-size:15px">'+p.fact+'</p>'+
  '<div class="fact-grid">'+
  [["Distance from Sun",p.distKm+" ("+p.au+" AU)"],["Diameter",p.diameter.toLocaleString("en-US")+" km"],
   ["One day",p.day],["One year",p.year],["Known moons",String(p.moons)],
   ["Size vs Earth",(p.diameter/12742).toFixed(2)+"× Earth"]]
  .map(f=>'<div class="stat"><b style="font-size:17px">'+f[1]+'</b><span>'+f[0]+'</span></div>').join("")+"</div>";}
function renderCompare(){const max=PLANETS[4].diameter;
 document.getElementById("compare").innerHTML=PLANETS.map(p=>
  '<div class="cmp-row"><span>'+p.name+'</span><div class="bar-track"><div class="bar-fill" style="width:'+
  Math.max(1.5,p.diameter/max*100)+'%;background:'+p.color+'"></div></div></div>').join("");}
cv.addEventListener("click",e=>{const rect=cv.getBoundingClientRect();
 const x=(e.clientX-rect.left)/rect.width*S,y=(e.clientY-rect.top)/rect.height*S;
 let best=-1,bestDist=1e9;
 positions.forEach((pos,i)=>{const d=Math.hypot(pos.x-x,pos.y-y);
  if(d<pos.r+14&&d<bestDist){bestDist=d;best=i;}});
 if(best>=0)selectPlanet(best);});
document.getElementById("pauseBtn").onclick=e=>{paused=!paused;
 e.currentTarget.textContent=paused?"Resume Orbits":"Pause Orbits";};
renderCards();renderDetails();renderCompare();tick();}
if(typeof module!=="undefined")module.exports={PLANETS};
