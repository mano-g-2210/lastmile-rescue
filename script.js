"use strict";
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const USERS=[
 {id:"kathir",name:"KATHIR",role:"Donor",pin:"4747",points:1240},
 {id:"priya",name:"Priya Sharma",role:"Donor",pin:"1111",points:860},
 {id:"kavitha",name:"Kavitha (Helping Hands NGO)",role:"NGO",pin:"3333",points:1510},
 {id:"selvam",name:"Selvam Murugan",role:"Transporter",pin:"6666",points:1720},
 {id:"hq",name:"Command HQ",role:"Admin",pin:"0000",points:2000}
];
function seed(){return{
 emergency:false,
 points:Object.fromEntries(USERS.map(u=>[u.id,u.points])),
 donations:[
  {id:"DN-101",title:"40 cooked meals, sealed boxes",cat:"Food",qty:"40 meals",place:"Coimbatore",by:"KATHIR",status:"Matched",photo:""},
  {id:"DN-102",title:"Winter blankets, washed",cat:"Clothes",qty:"60 pieces",place:"Tirupur",by:"Priya Sharma",status:"Open",photo:""},
  {id:"DN-103",title:"Paracetamol + first-aid kits",cat:"Medicine",qty:"25 kits",place:"Sulur",by:"KATHIR",status:"Open",photo:""},
  {id:"DN-104",title:"School notebooks and pens",cat:"Books",qty:"300 sets",place:"Palladam",by:"Priya Sharma",status:"Delivered",photo:""},
  {id:"DN-105",title:"Drinking water cans 20L",cat:"Emergency",qty:"80 cans",place:"Mangalam",by:"KATHIR",status:"Open",photo:""},
  {id:"DN-106",title:"Steel vessels for community kitchen",cat:"Household",qty:"35 pieces",place:"Coimbatore",by:"Priya Sharma",status:"Open",photo:""}],
 requests:[
  {id:"RQ-201",title:"Hot meals for night shelter",cat:"Food",qty:"40 meals",place:"Palladam",urgency:"Critical",by:"Helping Hands NGO",status:"Matched"},
  {id:"RQ-202",title:"Blankets for 60 families",cat:"Clothes",qty:"60 pieces",place:"Sulur",urgency:"High",by:"Helping Hands NGO",status:"Open"},
  {id:"RQ-203",title:"First-aid kits for flood camp",cat:"Medicine",qty:"25 kits",place:"Mangalam",urgency:"Critical",by:"Seva Trust",status:"Open"},
  {id:"RQ-204",title:"Notebooks for village school",cat:"Books",qty:"300 sets",place:"Kanakkampalayam",urgency:"Normal",by:"Seva Trust",status:"Delivered"},
  {id:"RQ-205",title:"Water cans for relief camp",cat:"Emergency",qty:"80 cans",place:"Tirupur",urgency:"Critical",by:"Helping Hands NGO",status:"Open"}],
 trips:[
  {id:"TR-301",from:"Coimbatore",to:"Palladam",when:"Today 4:30 PM",space:"120 kg spare",by:"Selvam Murugan",status:"Matched"},
  {id:"TR-302",from:"Tirupur",to:"Sulur",when:"Today 6:00 PM",space:"80 kg spare",by:"Selvam Murugan",status:"Open"},
  {id:"TR-303",from:"Coimbatore",to:"Mangalam",when:"Tomorrow 7:00 AM",space:"200 kg spare",by:"Rajesh Kumar",status:"Open"},
  {id:"TR-304",from:"Palladam",to:"Kanakkampalayam",when:"Tomorrow 9:15 AM",space:"60 kg spare",by:"Anitha R",status:"Open"}],
 convoys:[
  {id:"CV-401",item:"40 cooked meals",from:"Coimbatore",to:"Palladam",donor:"KATHIR",ngo:"Helping Hands NGO",driver:"Selvam Murugan",stage:2,progress:62,pickupCode:"482913",deliveryCode:"735204",accepted:{ngo:true,driver:true}},
  {id:"CV-402",item:"Drinking water cans",from:"Mangalam",to:"Tirupur",donor:"KATHIR",ngo:"Helping Hands NGO",driver:"Selvam Murugan",stage:1,progress:25,pickupCode:"119384",deliveryCode:"902771",accepted:{ngo:true,driver:false}},
  {id:"CV-403",item:"School notebooks",from:"Palladam",to:"Kanakkampalayam",donor:"Priya Sharma",ngo:"Seva Trust",driver:"Anitha R",stage:4,progress:100,pickupCode:"556102",deliveryCode:"664820",accepted:{ngo:true,driver:true}}],
 rewards:[
  {id:"RW-1",name:"Rescue Hero Certificate",cost:300,stock:25,icon:"🏅"},
  {id:"RW-2",name:"LastMile T-Shirt",cost:600,stock:12,icon:"👕"},
  {id:"RW-3",name:"Fuel Voucher ₹500",cost:900,stock:8,icon:"⛽"},
  {id:"RW-4",name:"Tree Planted in Your Name",cost:450,stock:40,icon:"🌳"},
  {id:"RW-5",name:"Community Feast Sponsor Badge",cost:1200,stock:5,icon:"🍲"},
  {id:"RW-6",name:"Rescue Backpack",cost:1500,stock:4,icon:"🎒"}],
 redeemHistory:[{user:"KATHIR",reward:"Tree Planted in Your Name",code:"LM-TREE-4821",when:"Yesterday"}],
 alerts:[
  {icon:"🚨",text:"Emergency: water cans needed at Tirupur relief camp before 8 PM.",when:"10 min ago",read:false},
  {icon:"🤖",text:"AI match found: 40 cooked meals → Palladam night shelter (96% score, 2.1 km detour).",when:"32 min ago",read:false},
  {icon:"🚛",text:"Convoy CV-401 crossed Sulur. ETA Palladam 38 minutes.",when:"1 hr ago",read:false},
  {icon:"🏆",text:"Selvam Murugan reached 1,720 points and unlocked Gold Transporter badge.",when:"3 hrs ago",read:true}]
};}
let DB;
try{DB=JSON.parse(localStorage.getItem("lastmile_kathir_v1"))||seed();}catch(e){DB=seed();}
let me=null,lang="en",perf=false,presentTimer=null;
function save(){try{localStorage.setItem("lastmile_kathir_v1",JSON.stringify(DB));}catch(e){}}
function toast(m){const t=$("#toast");t.textContent=m;t.classList.remove("hidden");clearTimeout(t._h);t._h=setTimeout(()=>t.classList.add("hidden"),3400);}
function esc(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function notify(icon,text){DB.alerts.unshift({icon,text,when:"Just now",read:false});save();renderAlerts();}
/* ---------- Splash ---------- */
(function(){let p=0;const f=$("#splashFill");
 const iv=setInterval(()=>{p=Math.min(100,p+9);if(f)f.style.width=p+"%";if(p>=100)clearInterval(iv);},150);
 const hide=()=>{$("#splash").classList.add("gone");};
 $("#splash").addEventListener("click",hide);setTimeout(hide,3200);})();
/* ---------- Marquee + counters ---------- */
(function(){const items=["🍲 FOOD RESCUE","🧥 CLOTHES","💊 MEDICINE","📚 BOOKS","🚨 EMERGENCY RELIEF","🚛 SPARE TRIP SPACE","🏆 REWARD POINTS","🌍 ZERO WASTE"];
 const html=items.concat(items).map(i=>`<span>${i}</span>`).join("");$("#marqueeTrack").innerHTML=html;
 $$(".counter").forEach(el=>{const target=+el.dataset.target;let v=0;const step=Math.max(1,Math.round(target/55));
  const iv=setInterval(()=>{v+=step;if(v>=target){v=target;clearInterval(iv);}el.textContent=v.toLocaleString("en-IN");},28);});})();
/* ---------- Background canvas: particles + flowing routes + grid ---------- */
const bg=$("#bgCanvas"),bctx=bg.getContext&&bg.getContext("2d");
let particles=[],bgT=0;
function bgResize(){bg.width=innerWidth;bg.height=innerHeight;
 particles=Array.from({length:perf?0:110},()=>({x:Math.random()*bg.width,y:Math.random()*bg.height,r:Math.random()*2.4+.6,s:Math.random()*.55+.15,
 c:["#f5c542","#ff9f1c","#ff6b4a","#e0409a","#ff8fab","#06d6a0","#b8e62e"][Math.floor(Math.random()*7)]}));}
addEventListener("resize",bgResize);bgResize();
function drawBg(){if(!bctx)return;bgT+=.008;bctx.clearRect(0,0,bg.width,bg.height);
 bctx.strokeStyle="rgba(245,197,66,.07)";bctx.lineWidth=1;
 const gap=64,off=(bgT*46)%gap;
 for(let x=-gap+off;x<bg.width;x+=gap){bctx.beginPath();bctx.moveTo(x,0);bctx.lineTo(x-bg.height*.25,bg.height);bctx.stroke();}
 for(let y=0;y<bg.height;y+=gap){bctx.beginPath();bctx.moveTo(0,y);bctx.lineTo(bg.width,y);bctx.stroke();}
 const cols=["#f5c542","#ff6b4a","#e0409a","#06d6a0","#ff9f1c","#b8e62e"];
 cols.forEach((c,i)=>{bctx.strokeStyle=c+"55";bctx.lineWidth=2.4;bctx.setLineDash([14,18]);bctx.lineDashOffset=-bgT*130*(i+1);
  bctx.beginPath();const y0=bg.height*(.14+i*.15);
  bctx.moveTo(-40,y0);bctx.bezierCurveTo(bg.width*.3,y0-130,bg.width*.65,y0+130,bg.width+40,y0-60);bctx.stroke();
  const px=((bgT*.09*(i+2))%1.15-.07)*bg.width,py=y0+Math.sin(bgT*3+i)*46;
  bctx.setLineDash([]);bctx.fillStyle=c;bctx.beginPath();bctx.arc(px,py,5.5,0,7);bctx.fill();
  bctx.fillStyle=c+"33";bctx.beginPath();bctx.arc(px,py,15,0,7);bctx.fill();});
 particles.forEach(p=>{p.y-=p.s;p.x+=Math.sin(bgT*4+p.r*9)*.35;if(p.y<-6){p.y=bg.height+6;p.x=Math.random()*bg.width;}
  bctx.fillStyle=p.c;bctx.globalAlpha=.75;bctx.beginPath();bctx.arc(p.x,p.y,p.r,0,7);bctx.fill();bctx.globalAlpha=1;});
 if(!perf)requestAnimationFrame(drawBg);}
if(bctx)drawBg();
/* ---------- Confetti ---------- */
function confetti(){if(perf)return;const c=$("#confettiCanvas"),x=c.getContext&&c.getContext("2d");if(!x)return;
 c.width=innerWidth;c.height=innerHeight;const cols=["#f5c542","#ff9f1c","#ff6b4a","#e63946","#e0409a","#ff8fab","#06d6a0","#b8e62e"];
 const ps=Array.from({length:150},()=>({x:Math.random()*c.width,y:-20-Math.random()*c.height*.4,w:6+Math.random()*7,h:9+Math.random()*9,
 vy:2.6+Math.random()*3.6,vx:-1.6+Math.random()*3.2,r:Math.random()*Math.PI,vr:-.12+Math.random()*.24,col:cols[Math.floor(Math.random()*8)]}));
 let frames=0;(function tick(){x.clearRect(0,0,c.width,c.height);frames++;
  ps.forEach(p=>{p.y+=p.vy;p.x+=p.vx;p.r+=p.vr;x.save();x.translate(p.x,p.y);x.rotate(p.r);x.fillStyle=p.col;x.fillRect(-p.w/2,-p.h/2,p.w,p.h);x.restore();});
  if(frames<150)requestAnimationFrame(tick);else x.clearRect(0,0,c.width,c.height);})();}
/* ---------- Tilt + spotlight ---------- */
document.addEventListener("pointermove",e=>{const card=e.target.closest&&e.target.closest(".card,.tilt,.spotlight");
 $$(".card").forEach(c=>{const r=c.getBoundingClientRect();c.style.setProperty("--mx",((e.clientX-r.left)/r.width*100)+"%");c.style.setProperty("--my",((e.clientY-r.top)/r.height*100)+"%");});
 if(card&&!perf){const r=card.getBoundingClientRect(),dx=(e.clientX-r.left)/r.width-.5,dy=(e.clientY-r.top)/r.height-.5;
  card.style.transform=`perspective(850px) rotateY(${dx*9}deg) rotateX(${-dy*9}deg) translateY(-4px)`;}});
document.addEventListener("pointerout",e=>{const card=e.target.closest&&e.target.closest(".tilt");if(card)card.style.transform="";});
/* ---------- Voice (Tamil girl voice) ---------- */
function speak(text){try{const u=new SpeechSynthesisUtterance(text);u.lang="ta-IN";u.rate=.92;u.pitch=1.12;
 const vs=speechSynthesis.getVoices();const v=vs.find(v=>/ta[-_]/i.test(v.lang)&&/female|woman|pallavi|heera|zira/i.test(v.name))||vs.find(v=>/ta[-_]/i.test(v.lang))||vs.find(v=>/female|woman|zira|heera/i.test(v.name));
 if(v)u.voice=v;speechSynthesis.cancel();speechSynthesis.speak(u);}catch(e){}}
$("#voiceBtn").addEventListener("click",()=>{speak("வணக்கம்! லாஸ்ட் மைல் ரெஸ்க்யூவிற்கு வரவேற்கிறோம். உங்கள் உதவி ஒரு உயிரைக் காக்கும்.");toast("🔊 Tamil voice announcement");});
/* ---------- Login ---------- */
$("#userSelect").innerHTML=USERS.map(u=>`<option value="${u.id}">${u.role} — ${u.name}</option>`).join("");
function doLogin(){const u=USERS.find(x=>x.id===$("#userSelect").value);const pin=$("#pinInput").value.trim();
 if(!u||pin!==u.pin){$("#loginError").classList.remove("hidden");toast("❌ Wrong PIN. Access denied.");return;}
 $("#loginError").classList.add("hidden");me=u;$("#loginSection").classList.add("hidden");
 $("#appSection").classList.remove("hidden");$("#logoutBtn").classList.remove("hidden");
 $("#welcomeTitle").textContent=`Welcome, ${u.name}`;
 $("#welcomeSub").textContent=`${u.role} Portal • Project Created by KATHIR`;
 renderAll();confetti();toast(`✅ Welcome ${u.name} — ${u.role} Portal`);
 speak(`வணக்கம் ${u.name}. உங்கள் போர்டல் தயார்.`);}
$("#loginBtn").addEventListener("click",doLogin);
$("#pinInput").addEventListener("keydown",e=>{if(e.key==="Enter")doLogin();});
$("#logoutBtn").addEventListener("click",()=>{me=null;$("#appSection").classList.add("hidden");
 $("#loginSection").classList.remove("hidden");$("#logoutBtn").classList.add("hidden");$("#pinInput").value="";toast("Logged out. See you soon, hero!");});
/* ---------- Tabs ---------- */
function showTab(name){$$(".tab").forEach(t=>t.classList.toggle("active",t.dataset.tab===name));
 $$(".tab-panel").forEach(p=>p.classList.add("hidden"));
 const panel=$("#tab-"+name);panel.classList.remove("hidden");
 panel.style.animation="none";void panel.offsetWidth;panel.style.animation="";
 if(name==="convoys")drawMap();if(name==="impact")drawCharts();}
$("#tabs").addEventListener("click",e=>{const t=e.target.closest(".tab");if(t)showTab(t.dataset.tab);});
/* ---------- Search / filter ---------- */
function matchFilter(text,cat){const q=$("#searchInput").value.trim().toLowerCase(),f=$("#filterSelect").value;
 return(!q||text.toLowerCase().includes(q))&&(f==="all"||cat===f);}
$("#searchInput").addEventListener("input",renderLists);
$("#filterSelect").addEventListener("change",renderLists);
$("#emergencyBtn").addEventListener("click",()=>{DB.emergency=!DB.emergency;save();renderEmergency();
 toast(DB.emergency?"🚨 Emergency Mode ON — critical requests first!":"Emergency Mode OFF");
 if(DB.emergency){notify("🚨","Emergency Mode activated by "+(me?me.name:"Command HQ"));speak("அவசர நிலை இயக்கப்பட்டது.");}});
function renderEmergency(){const b=$("#emergencyBtn");b.textContent=`🚨 Emergency Mode: ${DB.emergency?"ON":"OFF"}`;b.classList.toggle("on",DB.emergency);}
/* ---------- Render ---------- */
function points(){return me?DB.points[me.id]||0:0;}
function badgeFor(p){return p>=1500?"👑 Rescue Legend":p>=1000?"🥇 Gold Hero":p>=600?"🥈 Silver Hero":p>=300?"🥉 Bronze Hero":"🌱 Rising Hero";}
function renderAll(){renderEmergency();renderDashboard();renderLists();renderConvoys();renderRewards();renderImpact();renderAlerts();
 $("#pointsNow").textContent=points().toLocaleString("en-IN");}
function renderDashboard(){const open=DB.donations.filter(d=>d.status==="Open").length,
 crit=DB.requests.filter(r=>r.urgency==="Critical"&&r.status!=="Delivered").length,
 live=DB.convoys.filter(c=>c.stage<4).length;
 const order=DB.emergency?[...DB.requests].sort((a,b)=>(b.urgency==="Critical")-(a.urgency==="Critical")):DB.requests;
 $("#tab-dashboard").innerHTML=`
 <div class="stat-row">
  <div class="stat gold"><strong>${DB.donations.length}</strong><span>Donations</span></div>
  <div class="stat emerald"><strong>${open}</strong><span>Open donations</span></div>
  <div class="stat coral"><strong>${crit}</strong><span>Critical needs</span></div>
  <div class="stat magenta"><strong>${live}</strong><span>Live convoys</span></div>
  <div class="stat gold"><strong>${points().toLocaleString("en-IN")}</strong><span>Your points • ${badgeFor(points())}</span></div>
 </div>
 <h3 class="sub-head">${DB.emergency?"🚨 Priority Needs (Emergency Mode)":"🔥 Urgent Needs Right Now"}</h3>
 <div class="card-grid">${order.filter(r=>r.status!=="Delivered").slice(0,6).map(r=>`
  <article class="card"><span class="tag ${r.cat}">${r.cat}</span> <span class="tag status">${r.urgency}</span>
  <h4>${esc(r.title)}</h4><p>📦 ${esc(r.qty)} • 📍 ${esc(r.place)}<br>🏢 ${esc(r.by)} • ${r.id}</p>
  <div class="card-actions"><button class="mini-btn emerald" data-goto="requests">Help Now</button></div></article>`).join("")}</div>
 <h3 class="sub-head">🚛 Live Convoys</h3>
 <div class="card-grid">${DB.convoys.map(convoyCard).join("")}</div>`;
 bindConvoyButtons($("#tab-dashboard"));}
function renderLists(){
 $("#donationList").innerHTML=DB.donations.filter(d=>matchFilter(d.title+d.place+d.by,d.cat)).map(d=>`
  <article class="card"><span class="tag ${d.cat}">${d.cat}</span> <span class="tag status">${d.status}</span>
  <h4>${esc(d.title)}</h4>${d.photo?`<img class="photo-preview" src="${d.photo}" alt="">`:""}
  <p>📦 ${esc(d.qty)} • 📍 ${esc(d.place)}<br>💝 By ${esc(d.by)} • ${d.id}</p>
  <div class="card-actions"><button class="mini-btn gold" data-slip="${d.id}">QR Slip</button>
  <button class="mini-btn emerald" data-match="${d.id}">AI Match</button>
  ${me&&me.role==="Admin"?`<button class="mini-btn ghost" data-del-don="${d.id}">Delete</button>`:""}</div></article>`).join("")
  ||`<div class="list-item">No donations match your search.</div>`;
 $("#requestList").innerHTML=DB.requests.filter(r=>matchFilter(r.title+r.place+r.by,r.cat)).map(r=>`
  <article class="card"><span class="tag ${r.cat}">${r.cat}</span> <span class="tag status">${r.urgency} • ${r.status}</span>
  <h4>${esc(r.title)}</h4><p>📦 ${esc(r.qty)} • 📍 ${esc(r.place)}<br>🏢 ${esc(r.by)} • ${r.id}</p>
  <div class="card-actions"><button class="mini-btn emerald" data-accept-req="${r.id}" ${r.status!=="Open"?"disabled":""}>Accept &amp; Create Convoy</button></div></article>`).join("")
  ||`<div class="list-item">No requests match your search.</div>`;
 $("#tripList").innerHTML=DB.trips.filter(t=>matchFilter(t.from+t.to+t.by,"all")||matchFilter(t.from+t.to+t.by,$("#filterSelect").value)).map(t=>`
  <article class="card"><span class="tag status">${t.status}</span><h4>🚛 ${esc(t.from)} → ${esc(t.to)}</h4>
  <p>🕐 ${esc(t.when)} • 📦 ${esc(t.space)}<br>🧑‍✈️ ${esc(t.by)} • ${t.id}</p>
  <div class="card-actions"><button class="mini-btn gold" data-book-trip="${t.id}" ${t.status!=="Open"?"disabled":""}>Book Spare Space</button></div></article>`).join("")
  ||`<div class="list-item">No trips match your search.</div>`;
 $$("[data-slip]").forEach(b=>b.onclick=()=>showSlip(b.dataset.slip));
 $$("[data-match]").forEach(b=>b.onclick=()=>{const d=DB.donations.find(x=>x.id===b.dataset.match);toast(aiMatchText(d));});
 $$("[data-del-don]").forEach(b=>b.onclick=()=>{DB.donations=DB.donations.filter(x=>x.id!==b.dataset.delDon);save();renderAll();toast("Donation deleted by Command HQ.");});
 $$("[data-accept-req]").forEach(b=>b.onclick=()=>acceptRequest(b.dataset.acceptReq));
 $$("[data-book-trip]").forEach(b=>b.onclick=()=>{const t=DB.trips.find(x=>x.id===b.dataset.bookTrip);t.status="Booked";save();renderAll();
  notify("🚛",`Spare space booked on ${t.from} → ${t.to} (${t.when}).`);confetti();toast("✅ Spare space booked!");});
 $$("[data-goto]").forEach(b=>b.onclick=()=>showTab(b.dataset.goto));}
function aiMatch(d){return DB.requests.filter(r=>r.status!=="Delivered").map(r=>{
  let score=r.cat===d.cat?72:34;if(r.place===d.place)score+=14;if(r.urgency==="Critical")score+=10;if(r.urgency==="High")score+=6;
  score=Math.min(99,score);const detour=(1.2+((d.title.length+r.title.length)%40)/10).toFixed(1);
  return{r,score,detour};}).sort((a,b)=>b.score-a.score).slice(0,3);}
function aiMatchText(d){const m=aiMatch(d)[0];return m?`🤖 Best match: ${m.r.title} — ${m.score}% score, ${m.detour} km detour`:"No open requests right now.";}
function acceptRequest(id){const r=DB.requests.find(x=>x.id===id);if(!r)return;
 const don=DB.donations.find(d=>d.cat===r.cat&&d.status==="Open")||DB.donations.find(d=>d.status==="Open");
 r.status="Matched";if(don)don.status="Matched";
 const cv={id:"CV-"+(404+DB.convoys.length),item:r.title,from:don?don.place:"Coimbatore",to:r.place,
  donor:don?don.by:(me?me.name:"Donor"),ngo:r.by,driver:"Selvam Murugan",stage:1,progress:18,
  pickupCode:String(100000+Math.floor(Math.random()*900000)),deliveryCode:String(100000+Math.floor(Math.random()*900000)),
  accepted:{ngo:true,driver:false}};
 DB.convoys.unshift(cv);save();renderAll();notify("🤖",`New convoy ${cv.id}: ${r.title} → ${r.place}. Waiting for transporter accept.`);
 confetti();toast(`✅ Convoy ${cv.id} created! Transporter accept pending.`);showTab("convoys");}
const STAGES=["Matched","Pickup","On the Way","Near Delivery","Delivered"];
function convoyCard(c){return `<article class="card"><span class="tag status">${c.id} • ${STAGES[c.stage]}</span>
 <h4>🚛 ${esc(c.item)}</h4><p>📍 ${esc(c.from)} → ${esc(c.to)}<br>💝 ${esc(c.donor)} • 🏢 ${esc(c.ngo)} • 🧑‍✈️ ${esc(c.driver)}<br>
 ${c.accepted.ngo?"✅":"⏳"} NGO accept &nbsp; ${c.accepted.driver?"✅":"⏳"} Transporter accept</p>
 <div class="timeline">${STAGES.map((s,i)=>`<div class="tl-step ${i<c.stage?"done":i===c.stage?"now":""}">${s}</div>`).join("")}</div>
 <div class="progress"><span style="width:${c.progress}%"></span></div><p>${c.progress}% complete</p>
 <div class="card-actions">
  ${!c.accepted.driver?`<button class="mini-btn gold" data-accept-driver="${c.id}">Transporter Accept</button>`:""}
  <button class="mini-btn magenta" data-convoy-slip="${c.id}">QR Handover Slip</button>
  <button class="mini-btn ghost" data-wa="${c.id}">WhatsApp Copy</button></div>
 ${c.stage<4?`<div class="code-row"><input id="code-${c.id}" placeholder="${c.stage<=1?"Enter pickup code":"Enter delivery code"}" inputmode="numeric">
 <button class="mini-btn emerald" data-verify="${c.id}">Verify Code</button></div>`:`<p>🎉 Delivered &amp; verified. Points awarded!</p>`}
 </article>`;}
function bindConvoyButtons(root){root.querySelectorAll("[data-accept-driver]").forEach(b=>b.onclick=()=>{
  const c=DB.convoys.find(x=>x.id===b.dataset.acceptDriver);c.accepted.driver=true;c.stage=Math.max(c.stage,2);c.progress=Math.max(c.progress,35);
  save();renderAll();notify("✅",`Transporter accepted convoy ${c.id}. Pickup is next.`);confetti();toast("✅ Both sides accepted — convoy rolling!");});
 root.querySelectorAll("[data-convoy-slip]").forEach(b=>b.onclick=()=>showConvoySlip(b.dataset.convoySlip));
 root.querySelectorAll("[data-wa]").forEach(b=>b.onclick=()=>{const c=DB.convoys.find(x=>x.id===b.dataset.wa);
  const text=`LastMile Rescue ${c.id}: ${c.item} from ${c.from} to ${c.to}. Status: ${STAGES[c.stage]} (${c.progress}%). Project Created by KATHIR`;
  if(navigator.clipboard)navigator.clipboard.writeText(text).catch(()=>{});toast("📋 WhatsApp message copied!");});
 root.querySelectorAll("[data-verify]").forEach(b=>b.onclick=()=>verifyCode(b.dataset.verify));}
function renderConvoys(){$("#convoyList").innerHTML=DB.convoys.map(convoyCard).join("");bindConvoyButtons($("#convoyList"));drawMap();}
function verifyCode(id){const c=DB.convoys.find(x=>x.id===id);const input=$("#code-"+id);const val=input?input.value.trim():"";
 const expected=c.stage<=1?c.pickupCode:c.deliveryCode;
 if(val!==expected){toast("❌ Wrong handover code. Check the QR slip.");return;}
 if(c.stage<=1){c.stage=2;c.progress=45;notify("📦",`Pickup verified for ${c.id}. Convoy is on the way to ${c.to}.`);
  toast("✅ Pickup verified! Convoy on the way.");speak("பிக்கப் உறுதி செய்யப்பட்டது.");}
 else{c.stage=4;c.progress=100;const award=140;
  USERS.forEach(u=>{if([c.donor,c.driver].some(n=>u.name.includes(n.split(" ")[0]))||u.id==="kathir")DB.points[u.id]=(DB.points[u.id]||0)+award;});
  notify("🎉",`Delivered! ${c.item} reached ${c.to}. +${award} points to heroes.`);confetti();
  toast(`🎉 Delivered & verified! +${award} points`);speak("டெலிவரி முடிந்தது. நன்றி ஹீரோ!");}
 save();renderAll();}
/* ---------- QR slip ---------- */
function qrHTML(seedText){let h=0;for(const ch of seedText)h=(h*31+ch.charCodeAt(0))>>>0;let cells="";
 for(let i=0;i<225;i++){h=(h*1103515245+12345)>>>0;const corner=(i<45&&i%15<5)||(i<45&&i%15>9)||(i>179&&i%15<5);
  cells+=`<i class="${corner||((h>>9)%2)?"b":""}"></i>`;}return `<div class="qr">${cells}</div>`;}
function openSlip(html){$("#slipBody").innerHTML=html;$("#slipModal").classList.remove("hidden");}
function showSlip(id){const d=DB.donations.find(x=>x.id===id);if(!d)return;
 openSlip(`<h3>🚛 LastMile Handover Slip</h3>${qrHTML(d.id+d.title)}<p><strong>${esc(d.title)}</strong></p>
 <p>${d.id} • ${esc(d.qty)} • 📍 ${esc(d.place)}<br>Donor: ${esc(d.by)}</p>
 <p class="slip-code">${d.id.replace(/\D/g,"")}47</p><p>Project Created by <strong>KATHIR</strong></p>`);}
function showConvoySlip(id){const c=DB.convoys.find(x=>x.id===id);if(!c)return;
 const code=c.stage<=1?c.pickupCode:c.deliveryCode,label=c.stage<=1?"PICKUP CODE":"DELIVERY CODE";
 openSlip(`<h3>🚛 Convoy ${c.id} Slip</h3>${qrHTML(c.id+code)}<p><strong>${esc(c.item)}</strong></p>
 <p>${esc(c.from)} → ${esc(c.to)}<br>${esc(c.donor)} → ${esc(c.ngo)}<br>Driver: ${esc(c.driver)}</p>
 <p>${label}</p><p class="slip-code">${code}</p><p>Project Created by <strong>KATHIR</strong></p>`);}
$("#slipClose").addEventListener("click",()=>$("#slipModal").classList.add("hidden"));
$("#slipModal").addEventListener("click",e=>{if(e.target.id==="slipModal")$("#slipModal").classList.add("hidden");});
$("#slipPrint").addEventListener("click",()=>window.print());
/* ---------- Forms ---------- */
let photoData="";
$("#donPhoto").addEventListener("change",e=>{const f=e.target.files[0];if(!f)return;
 const r=new FileReader();r.onload=()=>{photoData=r.result;const img=$("#donPhotoPreview");img.src=photoData;img.classList.remove("hidden");};r.readAsDataURL(f);});
$("#donationForm").addEventListener("submit",e=>{e.preventDefault();
 const d={id:"DN-"+(107+DB.donations.length),title:$("#donTitle").value.trim(),cat:$("#donCategory").value,
  qty:$("#donQty").value.trim(),place:$("#donPlace").value.trim(),by:me?me.name:"Donor",status:"Open",photo:photoData};
 DB.donations.unshift(d);photoData="";$("#donPhotoPreview").classList.add("hidden");e.target.reset();save();renderAll();
 const ms=aiMatch(d);$("#matchResult").innerHTML=`<div class="match-box">🤖 <strong>AI Matches for ${esc(d.title)}:</strong><br>`+
  (ms.length?ms.map(m=>`• ${esc(m.r.title)} (${esc(m.r.place)}) — <span class="score">${m.score}% score</span>, ${m.detour} km detour`).join("<br>"):"No open requests yet.")+"</div>";
 notify("💝",`New donation: ${d.title} at ${d.place}.`);confetti();toast("✅ Donation published! AI matches ready.");});
$("#requestForm").addEventListener("submit",e=>{e.preventDefault();
 const r={id:"RQ-"+(206+DB.requests.length),title:$("#reqTitle").value.trim(),cat:$("#reqCategory").value,
  qty:$("#reqQty").value.trim(),place:$("#reqPlace").value.trim(),urgency:$("#reqUrgency").value,
  by:me&&me.role==="NGO"?me.name.replace(/ \(.*\)/,""):"Helping Hands NGO",status:"Open"};
 DB.requests.unshift(r);e.target.reset();save();renderAll();notify("🏢",`New NGO request: ${r.title} at ${r.place} (${r.urgency}).`);
 confetti();toast("✅ Request posted! Donors notified.");});
$("#tripForm").addEventListener("submit",e=>{e.preventDefault();
 const t={id:"TR-"+(305+DB.trips.length),from:$("#tripFrom").value.trim(),to:$("#tripTo").value.trim(),
  when:$("#tripWhen").value.trim(),space:$("#tripSpace").value.trim(),by:me?me.name:"Transporter",status:"Open"};
 DB.trips.unshift(t);e.target.reset();save();renderAll();notify("🚛",`New trip with spare space: ${t.from} → ${t.to}.`);
 confetti();toast("✅ Trip published!");});
/* ---------- Rewards ---------- */
function renderRewards(){$("#badgeLine").textContent=me?`You: ${points().toLocaleString("en-IN")} points • ${badgeFor(points())}`:"";
 $("#rewardList").innerHTML=DB.rewards.map(r=>`<article class="card"><h4>${r.icon} ${esc(r.name)}</h4>
 <p>⭐ ${r.cost} points • Stock: ${r.stock}</p><div class="card-actions">
 <button class="mini-btn gold" data-redeem="${r.id}" ${r.stock<=0||points()<r.cost?"disabled":""}>${r.stock<=0?"Out of Stock":points()<r.cost?"Need More Points":"Redeem Now"}</button></div></article>`).join("");
 $$("[data-redeem]").forEach(b=>b.onclick=()=>redeem(b.dataset.redeem));
 $("#redeemHistory").innerHTML=DB.redeemHistory.length?DB.redeemHistory.map(h=>
  `<div class="list-item">🎁 <strong>${esc(h.reward)}</strong> — ${esc(h.user)} • Code <strong>${esc(h.code)}</strong> • ${esc(h.when)}</div>`).join("")
  :`<div class="list-item">No redemptions yet. Earn points by completing rescues!</div>`;}
function redeem(id){const r=DB.rewards.find(x=>x.id===id);if(!me||!r||r.stock<=0||points()<r.cost)return;
 DB.points[me.id]-=r.cost;r.stock--;const code="LM-"+r.name.split(" ").map(w=>w[0]).join("").toUpperCase()+"-"+Math.floor(1000+Math.random()*9000);
 DB.redeemHistory.unshift({user:me.name,reward:r.name,code,when:"Just now"});save();renderAll();confetti();
 notify("🏆",`${me.name} redeemed ${r.name}. Code ${code}.`);toast(`🎉 Redeemed! Your code: ${code}`);
 speak("வாழ்த்துகள்! உங்கள் பரிசு தயார்.");}
/* ---------- Impact ---------- */
function renderImpact(){const rows=USERS.map(u=>({name:u.name,role:u.role,p:DB.points[u.id]||0})).sort((a,b)=>b.p-a.p);
 $("#leaderboard").innerHTML=rows.map((r,i)=>`<div class="list-item">${["🥇","🥈","🥉","⭐","⭐"][i]} <strong>${esc(r.name)}</strong> (${r.role}) — ${r.p.toLocaleString("en-IN")} points • ${badgeFor(r.p)}</div>`).join("");}
function drawCharts(){barChart($("#catChart"),["Food","Clothes","Medicine","Books","Emergency"],
 [42,28,19,16,23],["#ff9f1c","#ff8fab","#8ff5d2","#b8e62e","#e63946"]);
 barChart($("#weekChart"),["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],[12,18,15,24,21,32,27],
 ["#f5c542","#ff9f1c","#ff6b4a","#e0409a","#ff8fab","#06d6a0","#b8e62e"]);}
function barChart(cv,labels,vals,cols){if(!cv)return;const x=cv.getContext&&cv.getContext("2d");if(!x)return;
 const W=cv.width,H=cv.height;x.clearRect(0,0,W,H);const max=Math.max(...vals),bw=W/labels.length;
 vals.forEach((v,i)=>{const h=(H-56)*v/max;x.fillStyle=cols[i%cols.length];
  x.beginPath();x.roundRect?x.roundRect(i*bw+12,H-34-h,bw-24,h,9):x.rect(i*bw+12,H-34-h,bw-24,h);x.fill();
  x.fillStyle="#fff8ec";x.font="bold 14px Arial";x.textAlign="center";
  x.fillText(v,i*bw+bw/2,H-42-h);x.fillText(labels[i],i*bw+bw/2,H-12);});}
$("#csvBtn").addEventListener("click",()=>{const rows=[["Type","ID","Title/Route","Place","Status"],
 ...DB.donations.map(d=>["Donation",d.id,d.title,d.place,d.status]),
 ...DB.requests.map(r=>["Request",r.id,r.title,r.place,r.status]),
 ...DB.convoys.map(c=>["Convoy",c.id,c.item,c.from+" to "+c.to,STAGES[c.stage]])];
 const csv=rows.map(r=>r.map(v=>`"${String(v).replace(/"/g,'""')}"`).join(",")).join("\n");
 const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([csv],{type:"text/csv"}));
 a.download="lastmile-impact.csv";a.click();setTimeout(()=>URL.revokeObjectURL(a.href),800);toast("⬇ Impact CSV downloaded!");});
$("#resetBtn").addEventListener("click",()=>{DB=seed();save();renderAll();toast("Demo data reset to full sample set.");});
/* ---------- Alerts ---------- */
function renderAlerts(){const unread=DB.alerts.filter(a=>!a.read).length;
 $("#alertCount").textContent=unread||"";$("#alertCount").classList.toggle("hidden",!unread);
 $("#alertList").innerHTML=DB.alerts.map((a,i)=>`<div class="list-item">${a.icon} ${esc(a.text)}<br><small>${esc(a.when)} ${a.read?"":"• 🔴 New"}</small>
 <div class="card-actions"><button class="mini-btn ghost" data-read="${i}">Mark Read</button>
 <button class="mini-btn emerald" data-wa-alert="${i}">WhatsApp Copy</button></div></div>`).join("");
 $$("[data-read]").forEach(b=>b.onclick=()=>{DB.alerts[+b.dataset.read].read=true;save();renderAlerts();});
 $$("[data-wa-alert]").forEach(b=>b.onclick=()=>{const a=DB.alerts[+b.dataset.waAlert];
  if(navigator.clipboard)navigator.clipboard.writeText("LastMile Rescue: "+a.text).catch(()=>{});toast("📋 Alert copied for WhatsApp!");});}
/* ---------- Working interactive map ---------- */
const PLACES={Coimbatore:[150,330],Tirupur:[430,150],Palladam:[560,330],Sulur:[330,270],Mangalam:[520,215],Kanakkampalayam:[760,420]};
const PIN_COLS={pickup:"#f5c542",convoy:"#ff6b4a",delivery:"#06d6a0",ngo:"#e0409a"};
let mapZoom=1,mapPan={x:0,y:0},mapT=0,pins=[];
function mapPoint(name){const p=PLACES[name]||[480,260];const cv=$("#mapCanvas");
 return[(p[0]-480)*mapZoom+480+mapPan.x,(p[1]-260)*mapZoom+260+mapPan.y];}
function drawMap(){const cv=$("#mapCanvas");if(!cv)return;const x=cv.getContext&&cv.getContext("2d");if(!x)return;
 const W=cv.width,H=cv.height;mapT+=.012;
 const g=x.createLinearGradient(0,0,W,H);g.addColorStop(0,"#3d0a1a");g.addColorStop(.55,"#57102a");g.addColorStop(1,"#2a0a12");
 x.fillStyle=g;x.fillRect(0,0,W,H);
 x.strokeStyle="rgba(245,197,66,.14)";x.lineWidth=1;
 for(let i=0;i<W;i+=48*mapZoom){x.beginPath();x.moveTo(i+mapPan.x%48,0);x.lineTo(i+mapPan.x%48,H);x.stroke();}
 for(let i=0;i<H;i+=48*mapZoom){x.beginPath();x.moveTo(0,i+mapPan.y%48);x.lineTo(W,i+mapPan.y%48);x.stroke();}
 x.strokeStyle="rgba(143,245,210,.35)";x.lineWidth=13;x.lineCap="round";x.beginPath();
 x.moveTo(-30,H*.82);x.bezierCurveTo(W*.3,H*.55,W*.62,H*.95,W+30,H*.6);x.stroke();
 x.fillStyle="rgba(255,248,236,.55)";x.font="bold 13px Arial";x.fillText("Noyyal River",W*.66,H*.88);
 pins=[];
 DB.convoys.forEach((c,ci)=>{const a=mapPoint(c.from),b=mapPoint(c.to);
  const mx=(a[0]+b[0])/2,my=Math.min(a[1],b[1])-90*mapZoom;
  x.strokeStyle=["#f5c542","#ff6b4a","#06d6a0"][ci%3];x.lineWidth=4;x.setLineDash([13,11]);x.lineDashOffset=-mapT*90;
  x.beginPath();x.moveTo(a[0],a[1]);x.quadraticCurveTo(mx,my,b[0],b[1]);x.stroke();x.setLineDash([]);
  const t=c.stage>=4?1:Math.min(.96,(c.progress/100)+Math.sin(mapT*2+ci)*.012);
  const px=(1-t)*(1-t)*a[0]+2*(1-t)*t*mx+t*t*b[0],py=(1-t)*(1-t)*a[1]+2*(1-t)*t*my+t*t*b[1];
  x.fillStyle="rgba(255,107,74,.3)";x.beginPath();x.arc(px,py,24+Math.sin(mapT*6)*4,0,7);x.fill();
  x.font="30px Arial";x.textAlign="center";x.fillText("🚛",px,py+10);
  pins.push({x:px,y:py,type:"convoy",title:`${c.id} — ${c.item}`,body:`${c.from} → ${c.to}<br>Status: ${STAGES[c.stage]} (${c.progress}%)<br>Driver: ${c.driver}`});});
 Object.entries(PLACES).forEach(([name])=>{const p=mapPoint(name);
  const isNgo=name==="Palladam"||name==="Tirupur",isDel=DB.convoys.some(c=>c.to===name);
  const type=isNgo?"ngo":isDel?"delivery":"pickup";
  x.fillStyle=PIN_COLS[type];x.strokeStyle="#fff8ec";x.lineWidth=3;
  x.beginPath();x.arc(p[0],p[1],13,0,7);x.fill();x.stroke();
  x.fillStyle="#2a0a12";x.font="bold 13px Arial";x.textAlign="center";x.fillText(isNgo?"🏢":"📍",p[0],p[1]+5);
  x.fillStyle="#fff8ec";x.font="bold 15px Arial";x.fillText(name,p[0],p[1]-22);
  pins.push({x:p[0],y:p[1],type,title:name,body:`${DB.donations.filter(d=>d.place===name).length} donations • ${DB.requests.filter(r=>r.place===name).length} requests<br>${DB.convoys.filter(c=>c.from===name||c.to===name).length} convoys connected`});});
 x.fillStyle="rgba(42,10,18,.85)";x.beginPath();x.roundRect?x.roundRect(14,14,238,40,12):x.rect(14,14,238,40);x.fill();
 x.fillStyle="#8ff5d2";x.font="bold 15px Arial";x.textAlign="left";
 x.fillText(`● LIVE • ${DB.convoys.filter(c=>c.stage<4).length} convoys moving`,28,40);
 if(!perf&&!$("#tab-convoys").classList.contains("hidden"))requestAnimationFrame(drawMap);}
$("#zoomIn").addEventListener("click",()=>{mapZoom=Math.min(2.4,mapZoom+.25);drawMap();toast("🔍 Map zoom "+mapZoom.toFixed(2)+"x");});
$("#zoomOut").addEventListener("click",()=>{mapZoom=Math.max(.55,mapZoom-.25);drawMap();toast("🔍 Map zoom "+mapZoom.toFixed(2)+"x");});
$("#zoomReset").addEventListener("click",()=>{mapZoom=1;mapPan={x:0,y:0};$("#mapPopup").classList.add("hidden");drawMap();toast("🗺️ Map reset");});
(function(){const cv=$("#mapCanvas");let drag=null,moved=false;
 cv.addEventListener("pointerdown",e=>{drag={x:e.clientX,y:e.clientY};moved=false;});
 cv.addEventListener("pointermove",e=>{if(!drag)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
  if(Math.abs(dx)+Math.abs(dy)>4)moved=true;mapPan.x+=dx;mapPan.y+=dy;drag={x:e.clientX,y:e.clientY};drawMap();});
 cv.addEventListener("pointerup",e=>{drag=null;if(moved)return;
  const r=cv.getBoundingClientRect(),sx=cv.width/r.width,sy=cv.height/r.height;
  const cx=(e.clientX-r.left)*sx,cy=(e.clientY-r.top)*sy;
  const pin=pins.slice().reverse().find(p=>Math.hypot(p.x-cx,p.y-cy)<30);
  const pop=$("#mapPopup");
  if(pin){pop.innerHTML=`<strong>${esc(pin.title)}</strong><br>${pin.body}`;
   pop.style.left=Math.min(72,pin.x/cv.width*100)+"%";pop.style.top=Math.max(2,pin.y/cv.height*100-16)+"%";
   pop.classList.remove("hidden");toast("📍 "+pin.title);}
  else pop.classList.add("hidden");});})();
/* ---------- Tanglish AI assistant ---------- */
function addMsg(text,who){const box=$("#chatBox");const d=document.createElement("div");
 d.className="msg "+who;d.innerHTML=text;box.appendChild(d);box.scrollTop=box.scrollHeight;}
function botReply(q){q=q.toLowerCase();const live=DB.convoys.find(c=>c.stage<4);
 if(/point|score/.test(q))return `Ungaluku ippo <strong>${points()} points</strong> irukku, ${me?me.name:"hero"}! Badge: ${badgeFor(points())}. Rewards tab-la redeem pannalam.`;
 if(/match/.test(q)){const d=DB.donations.find(x=>x.status==="Open");return d?`Best open donation: <strong>${esc(d.title)}</strong> (${esc(d.place)}). ${aiMatchText(d)}`:"Ippo open donation illa, pudhusa publish pannunga!";}
 if(/convoy|enga|where|map/.test(q))return live?`Convoy <strong>${live.id}</strong> ippo ${esc(live.from)} → ${esc(live.to)} route-la, ${live.progress}% mudinjudhu. Convoys &amp; Map tab-la live-a paarunga!`:"Ippo live convoy illa.";
 if(/donation|podanum|publish/.test(q))return "Donations tab-ku ponga, title + quantity + place fill panni Publish click pannunga. AI udane best NGO match score kaatum!";
 if(/pin|login/.test(q))return "Portal select panni unga 4-digit PIN podunga. KATHIR donor PIN unga kitta dhaan irukkanum!";
 if(/reward|redeem/.test(q))return "Rewards tab-la points vechu certificate, T-shirt, fuel voucher ellame redeem pannalam. Delivery mudinja points varum!";
 if(/emergency|urgent/.test(q))return "Emergency Mode button press pannunga — critical requests first varum, ellaarukum alert pogum.";
 if(/vanakkam|hi|hello/.test(q))return `Vanakkam ${me?me.name:"hero"}! Naan Rescue AI. Match, points, convoy — enna venum kelunga!`;
 return "Puriyudhu! Donation publish, AI match, convoy tracking, points, rewards — indha kelvi ellam kekalam. Try: 'Enna match irukku?'";}
function askBot(q){if(!q.trim())return;addMsg(esc(q),"user");
 setTimeout(()=>{const r=botReply(q);addMsg(r,"bot");},260);}
$("#chatForm").addEventListener("submit",e=>{e.preventDefault();const v=$("#chatInput").value;$("#chatInput").value="";askBot(v);});
$$(".quick").forEach(b=>b.onclick=()=>askBot(b.textContent));
addMsg("Vanakkam hero! 👋 Naan <strong>Rescue AI</strong>. Tanglish-la kelunga — match, points, convoy status ellame solren.","bot");
/* ---------- Language / performance / presentation ---------- */
$("#langBtn").addEventListener("click",()=>{lang=lang==="en"?"ta":"en";
 $$("[data-en]").forEach(el=>el.textContent=lang==="en"?el.dataset.en:el.dataset.ta);
 $("#langBtn").textContent=lang==="en"?"தமிழ்":"English";
 toast(lang==="ta"?"தமிழ் தலைப்புகள் இயக்கப்பட்டன":"English headings on");
 if(lang==="ta")speak("தமிழ் மொழி இயக்கப்பட்டது.");});
$("#perfBtn").addEventListener("click",()=>{perf=!perf;document.body.classList.toggle("perf",perf);
 $("#perfBtn").textContent=perf?"⚡ Performance: ON":"⚡ Performance";
 if(perf){particles=[];if(bctx)bctx.clearRect(0,0,bg.width,bg.height);}
 else{bgResize();drawBg();drawMap();}
 toast(perf?"⚡ Performance mode ON — animations paused":"🎬 Full animation mode ON");});
$("#presentBtn").addEventListener("click",()=>{const order=["dashboard","donations","requests","trips","convoys","rewards","impact","alerts","assistant"];
 if(presentTimer){clearInterval(presentTimer);presentTimer=null;$("#presentBtn").textContent="▶ Presentation";toast("Presentation stopped.");return;}
 if(!me){toast("First login pannunga, apram presentation start aagum.");return;}
 let i=0;showTab(order[0]);$("#presentBtn").textContent="⏹ Stop Presentation";
 try{document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen();}catch(e){}
 toast("▶ Presentation mode — sections auto-change aagum");
 presentTimer=setInterval(()=>{i=(i+1)%order.length;showTab(order[i]);},4200);});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&presentTimer)$("#presentBtn").click();});
save();
