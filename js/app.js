/**
 * ORBITAL — Application logic
 * Hash-based SPA routing, Lenis, GSAP ScrollTrigger,
 * search, forms, reveals, configurators, page templates.
 * Depends on: gsap, ScrollTrigger, Lenis, and js/gl.js (Three.js earth)
 */
gsap.registerPlugin(ScrollTrigger);

const IM={
hero:"https://image.qwenlm.ai/public_source/43ce8e1c-2086-4ffc-b26e-3926c2f4b282/1cebde22b-c811-4a59-9c25-bed3bf33fd99.png",
city:"https://image.qwenlm.ai/public_source/43ce8e1c-2086-4ffc-b26e-3926c2f4b282/1e53bf69c-1d0f-4830-9e46-5c1e608d5845.png",
agri:"https://image.qwenlm.ai/public_source/43ce8e1c-2086-4ffc-b26e-3926c2f4b282/13de64edf-4fd2-499e-823e-7685c078a80b.png",
arctic:"https://image.qwenlm.ai/public_source/43ce8e1c-2086-4ffc-b26e-3926c2f4b282/15b8b7cd5-66b6-478a-a597-04985fb55d13.png",
storm:"https://image.qwenlm.ai/public_source/43ce8e1c-2086-4ffc-b26e-3926c2f4b282/19fbedd15-6263-4f1b-89fc-6226f8fec7a6.png",
sat:"https://image.qwenlm.ai/public_source/43ce8e1c-2086-4ffc-b26e-3926c2f4b282/1901bddb4-904c-440d-8dd7-a66473ab799c.png",
coastBefore:"https://image.qwenlm.ai/public_source/43ce8e1c-2086-4ffc-b26e-3926c2f4b282/123cfc250-1d2e-428c-b787-a4ee94d681c3.png",
coastAfter:"https://image.qwenlm.ai/public_source/43ce8e1c-2086-4ffc-b26e-3926c2f4b282/1e315d8c5-aa25-4f25-90a1-c7329f8abc1e.png",
team1:"https://image.qwenlm.ai/public_source/43ce8e1c-2086-4ffc-b26e-3926c2f4b282/1ef74843e-6c47-452a-a860-84ea9d6b7b68.png",
team2:"https://image.qwenlm.ai/public_source/43ce8e1c-2086-4ffc-b26e-3926c2f4b282/16a8fb956-4845-4c1d-a3f5-8375d08c5064.png",
team3:"https://image.qwenlm.ai/public_source/43ce8e1c-2086-4ffc-b26e-3926c2f4b282/1679e8525-1bb9-4aa9-b017-0c6273079fd5.png",
ground:"https://image.qwenlm.ai/public_source/43ce8e1c-2086-4ffc-b26e-3926c2f4b282/1ad13beb3-0cac-4e73-9cd5-c1d75e2adc03.png"
};

const SATS=[
{id:"ORBITAL-01",name:"Polaris I",type:"LEO · SSO",alt:"512 km",payload:"Multispectral",status:"Operational",launch:"2022-03-14",lastContact:"2m ago",res:"3.7 m",cov:"24 km swath"},
{id:"ORBITAL-02",name:"Polaris II",type:"LEO · SSO",alt:"512 km",payload:"Multispectral",status:"Operational",launch:"2022-03-14",lastContact:"6m ago",res:"3.7 m",cov:"24 km swath"},
{id:"ORBITAL-03",name:"Meridian I",type:"LEO",alt:"485 km",payload:"SAR",status:"Operational",launch:"2022-09-22",lastContact:"1m ago",res:"1.0 m",cov:"12 km swath"},
{id:"ORBITAL-04",name:"Meridian II",type:"LEO",alt:"485 km",payload:"SAR",status:"Operational",launch:"2023-02-11",lastContact:"4m ago",res:"1.0 m",cov:"12 km swath"},
{id:"ORBITAL-05",name:"Equator I",type:"LEO",alt:"540 km",payload:"Hyperspectral",status:"Operational",launch:"2023-07-04",lastContact:"8m ago",res:"5.0 m",cov:"18 km swath"},
{id:"ORBITAL-06",name:"Equator II",type:"LEO",alt:"540 km",payload:"Hyperspectral",status:"Degraded",launch:"2023-07-04",lastContact:"1h ago",res:"5.0 m",cov:"18 km swath"},
{id:"ORBITAL-07",name:"Thermal I",type:"LEO · SSO",alt:"498 km",payload:"Thermal IR",status:"Operational",launch:"2024-01-18",lastContact:"30s ago",res:"37 m",cov:"60 km swath"},
{id:"ORBITAL-08",name:"Polaris III",type:"LEO · SSO",alt:"512 km",payload:"Multispectral",status:"Operational",launch:"2024-06-02",lastContact:"12s ago",res:"3.7 m",cov:"24 km swath"}
];

const MISSIONS=[
{id:"POLARIS",obj:"Arctic ice monitoring",launch:"2022-03-14",dur:"5 years (ongoing)",payload:"Multispectral sensor array",status:"Operational"},
{id:"MERIDIAN",obj:"All-weather infrastructure monitoring",launch:"2022-09-22",dur:"7 years (ongoing)",payload:"Synthetic aperture radar",status:"Operational"},
{id:"EQUATOR",obj:"Tropical vegetation & agriculture",launch:"2023-07-04",dur:"5 years (ongoing)",payload:"Hyperspectral imaging",status:"Operational"},
{id:"AURORA",obj:"Thermal anomaly detection",launch:"2024-01-18",dur:"7 years (ongoing)",payload:"Thermal infrared",status:"Operational"},
{id:"BOREALIS",obj:"Boreal forest carbon monitoring",launch:"2025-11-02",dur:"Planned 7 years",payload:"LIDAR + Multispectral",status:"Commissioning"}
];

const TEAM=[
{name:"Dr. Nadia Okafor",role:"Chief Executive Officer",bio:"Former ESA mission director. PhD in orbital mechanics, TU Delft. 18 years in aerospace systems.",img:IM.team1},
{name:"Henrik Sørensen",role:"Chief Technology Officer",bio:"Previously at Airbus Defence & Space. Specialist in satellite bus design and propulsion systems.",img:IM.team2},
{name:"Dr. Mei-Lin Chen",role:"Chief Scientist, Earth Observation",bio:"Climate scientist. 12 years at NASA Goddard. Lead author, IPCC AR6 cryosphere chapter.",img:IM.team3},
{name:"Tomás Reyes",role:"VP Engineering",bio:"Spacecraft systems engineer. Previously at Planet Labs and Spire Global. 30+ missions launched."},
{name:"Amara Diallo",role:"Head of Data Platforms",bio:"Ex-Google Earth Engine. Specialist in planetary-scale geospatial infrastructure."},
{name:"Dr. Kenji Watanabe",role:"Head of Mission Operations",bio:"JAXA veteran. Directed 14 satellite missions. Expert in autonomous spacecraft operations."},
{name:"Sofia Lindqvist",role:"Head of Product",bio:"Previously at Maxar. Product leader for commercial EO data platforms."},
{name:"Dr. Raj Patel",role:"Head of AI & Analytics",bio:"Former DeepMind researcher. Specialist in computer vision for remote sensing."}
];

const INSIGHTS=[
{slug:"arctic-monitoring",cat:"Earth",date:"08 August 2026",read:"11 min",img:IM.arctic,title:"What satellite imagery reveals about a retreating cryosphere",ex:"Thirteen years of multispectral observations show Arctic sea ice declining faster than any model predicted."},
{slug:"coastal-change",cat:"Data",date:"24 July 2026",read:"8 min",img:IM.hero,title:"Coastal erosion, measured from orbit",ex:"A decade-long time series reveals how coastlines are responding to rising seas and shifting currents."},
{slug:"spectral-agriculture",cat:"Technology",date:"12 July 2026",read:"9 min",img:IM.agri,title:"Beyond the visible: how hyperspectral sensors are changing agriculture",ex:"From crop stress to soil moisture, the data that plants cannot tell us — but satellites can see."},
{slug:"mission-operations",cat:"Space",date:"28 June 2026",read:"7 min",img:IM.sat,title:"Inside mission control: the people who keep the constellation running",ex:"A 24/7 operation across four continents, managing eight satellites and thousands of daily observations."},
{slug:"disaster-response",cat:"Climate",date:"14 June 2026",read:"10 min",img:IM.storm,title:"Minutes matter: when imagery becomes response",ex:"How near-real-time Earth observation is changing emergency response for flooding, wildfire, and storms."},
{slug:"data-infrastructure",cat:"Industry",date:"02 June 2026",read:"6 min",img:IM.city,title:"Building the data layer for a changing planet",ex:"Why Earth observation needs infrastructure, not just satellites."}
];

const $=s=>document.querySelector(s);
const $$=s=>document.querySelectorAll(s);
const main=$("#main");
const pad=n=>String(n).padStart(2,"0");

function toast(msg){const t=$("#toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2800)}

// Lenis
const lenis=new Lenis({duration:1.2,easing:t=>Math.min(1,1.001-Math.pow(2,-10*t)),smoothWheel:true});
function raf(t){lenis.raf(t);requestAnimationFrame(raf)}
requestAnimationFrame(raf);
lenis.on("scroll",ScrollTrigger.update);

// Nav scroll
const nav=$("#nav");
window.addEventListener("scroll",()=>{nav.classList.toggle("solid",window.scrollY>60)},{passive:true});

// Mobile menu
const mobileNav=$("#mobileNav");
$("#mobileBtn").addEventListener("click",()=>mobileNav.classList.toggle("open"));
$$(".mobile-nav a").forEach(a=>a.addEventListener("click",()=>mobileNav.classList.remove("open")));

// Search
const search=$("#search");
function openSearch(){search.classList.add("open");setTimeout(()=>$("#searchInput").focus(),200);lenis.stop()}
function closeSearch(){search.classList.remove("open");$("#searchInput").value="";$("#searchResults").innerHTML="";lenis.start()}
$("#searchBtn").addEventListener("click",openSearch);
$("#searchClose").addEventListener("click",closeSearch);
document.addEventListener("keydown",e=>{
  if((e.metaKey||e.ctrlKey)&&e.key==="k"){e.preventDefault();openSearch()}
  if(e.key==="Escape")closeSearch();
});
$("#searchSuggest").querySelectorAll("button").forEach(b=>b.addEventListener("click",()=>{$("#searchInput").value=b.dataset.q;runSearch()}));
$("#searchInput").addEventListener("input",runSearch);
function runSearch(){
  const q=$("#searchInput").value.toLowerCase().trim();
  if(q.length<2){$("#searchResults").innerHTML="";return}
  const sats=SATS.filter(s=>s.name.toLowerCase().includes(q)||s.id.toLowerCase().includes(q)||s.payload.toLowerCase().includes(q));
  const missions=MISSIONS.filter(m=>m.id.toLowerCase().includes(q)||m.obj.toLowerCase().includes(q));
  const arts=INSIGHTS.filter(a=>a.title.toLowerCase().includes(q)||a.cat.toLowerCase().includes(q));
  let html="";
  if(sats.length)html+=`<div class="search-group"><h4>Satellites · ${sats.length}</h4>${sats.map(s=>`<div class="search-result" onclick="closeSearch();location.hash='/constellation'"><div class="n">${s.id} — ${s.name}</div><div class="m">${s.type} · ${s.status}</div></div>`).join("")}</div>`;
  if(missions.length)html+=`<div class="search-group"><h4>Missions · ${missions.length}</h4>${missions.map(m=>`<div class="search-result" onclick="closeSearch();location.hash='/missions'"><div class="n">MISSION / ${m.id}</div><div class="m">${m.obj}</div></div>`).join("")}</div>`;
  if(arts.length)html+=`<div class="search-group"><h4>Insights · ${arts.length}</h4>${arts.map(a=>`<div class="search-result" onclick="closeSearch();location.hash='/article/${a.slug}'"><div class="n">${a.title}</div><div class="m">${a.cat} · ${a.read}</div></div>`).join("")}</div>`;
  $("#searchResults").innerHTML=html||`<div style="padding:20px;color:var(--mut);font:400 13px var(--sans)">No results for "${q}".</div>`;
}
window.closeSearch=closeSearch;

// Contact button
$$("[data-contact]").forEach(b=>b.addEventListener("click",()=>location.hash="/contact"));

// Newsletter
$("#newsletterBtn").addEventListener("click",()=>{
  const e=$("#newsletterEmail").value;
  if(!e||!/.+@.+/.test(e)){toast("Please enter a valid work email");return}
  toast("Subscribed · Welcome to ORBITAL");
  $("#newsletterEmail").value="";
});

// Live clock
function updateLive(){
  const d=new Date();
  const utc=`${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())}:${pad(d.getUTCSeconds())}`;
  $$(".live-clock").forEach(el=>el.textContent=utc+" UTC");
}
setInterval(updateLive,1000);
updateLive();

// Reveal animations
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.1});
function initReveal(){$$(".rv,.rv-l,.rv-r,.rv-s,.rv-rotate,.img-reveal").forEach(el=>io.observe(el))}


// Earth scene is provided by js/gl.js (window.initEarth / window.destroyEarth)

// Comparison slider
function initCompare(){
  const el=$(".compare");if(!el)return;
  const handle=el.querySelector(".compare-handle"),after=el.querySelector(".compare-after");
  let dragging=false;
  function update(x){const r=el.getBoundingClientRect();let p=(x-r.left)/r.width;p=Math.max(0,Math.min(1,p));handle.style.left=p*100+"%";after.style.clipPath=`inset(0 0 0 ${p*100}%)`}
  el.addEventListener("mousedown",e=>{dragging=true;update(e.clientX)});
  window.addEventListener("mouseup",()=>dragging=false);
  window.addEventListener("mousemove",e=>{if(dragging)update(e.clientX)});
  el.addEventListener("touchstart",e=>{dragging=true;update(e.touches[0].clientX)});
  window.addEventListener("touchend",()=>dragging=false);
  window.addEventListener("touchmove",e=>{if(dragging)update(e.touches[0].clientX)});
}

// Spectral viewer
function initSpectral(){
  const el=$(".spec-bands");if(!el)return;
  const bands=el.querySelectorAll(".spec-band"),view=$(".spec-view");
  const imgs=view.querySelectorAll("img[data-band]"),name=view.querySelector("[data-band-name]"),desc=view.querySelector("[data-band-desc]");
  bands.forEach(b=>b.addEventListener("click",()=>{
    bands.forEach(x=>x.classList.remove("on"));b.classList.add("on");
    const band=b.dataset.band;
    imgs.forEach(img=>img.style.opacity=img.dataset.band===band?1:0);
    if(name)name.textContent=b.dataset.name;
    if(desc)desc.textContent=b.dataset.desc;
  }));
}

// Hero animation
function animateHero(){
  const hi=$("#heroImg");if(!hi)return;
  gsap.to(hi,{scale:1.05,duration:2.6,ease:"power2.out"});
  gsap.to(".hero-top",{opacity:1,duration:1,ease:"power2.out"},.3);
  gsap.to(".hero-telemetry",{opacity:1,duration:1,ease:"power2.out"},.5);

  const words=$$(".hero h1 .word span");
  gsap.to(words,{y:0,stagger:.12,duration:1.2,ease:"power3.out"},.5);

  gsap.to(".hero-sub",{opacity:1,y:0,duration:1,ease:"power2.out"},1.2);
  gsap.to(".hero-ctas",{opacity:1,y:0,duration:1,ease:"power2.out"},1.4);

  ScrollTrigger.create({trigger:".hero",start:"top top",end:"bottom top",scrub:1,
    onUpdate:s=>{
      gsap.set(hi,{scale:1.05+s.progress*.15});
      gsap.set(".hero-in",{opacity:1-s.progress*1.2,y:s.progress*-60});
    }
  });
}

// Animated counters
function initCounters(){
  $$(".counter").forEach(el=>{
    const target=parseInt(el.dataset.target)||0;
    ScrollTrigger.create({
      trigger:el,start:"top 85%",once:true,
      onEnter:()=>{
        gsap.to({val:0},{
          val:target,duration:2,ease:"power2.out",
          onUpdate:function(){
            const v=Math.floor(this.targets()[0].val);
            el.textContent=el.dataset.prefix?el.dataset.prefix+v:v;
          }
        });
      }
    });
  });
}

// Magnetic buttons
function initMagnetic(){
  $$(".magnetic").forEach(btn=>{
    btn.addEventListener("mousemove",e=>{
      const r=btn.getBoundingClientRect();
      btn.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.3}px,${(e.clientY-r.top-r.height/2)*.3}px)`;
    });
    btn.addEventListener("mouseleave",()=>btn.style.transform="");
  });
}

// Parallax images
function initParallax(){
  $$(".parallax-img").forEach(img=>{
    gsap.to(img,{yPercent:-10,scrollTrigger:{trigger:img.parentElement,start:"top bottom",end:"bottom top",scrub:1}});
  });
}

// Pages
const ARROW='<span class="arr"></span>';

function home(){
  document.title="ORBITAL — Make Earth observable.";
  return`
  <section class="hero" data-hero>
    <div class="hero-bg"><img id="heroImg" src="${IM.hero}" alt="Earth observation from orbit" fetchpriority="high"></div>
    <div class="hero-lines"><div class="hero-line" style="width:1px;height:100%;left:20%;top:-100%"></div><div class="hero-line" style="width:1px;height:100%;left:50%;top:-100%"></div><div class="hero-line" style="width:1px;height:100%;left:80%;top:-100%"></div></div>
    <div class="hero-telemetry">
      <div class="row"><span class="label">UTC</span><span class="val live-clock">—</span></div>
      <div class="row"><span class="label">FLEET</span><span class="val">24 SATS</span></div>
      <div class="row"><span class="label">PASSES TODAY</span><span class="val counter" data-target="1847">0</span></div>
      <div class="row"><span class="label">STATUS</span><span class="val live">● NOMINAL</span></div>
    </div>
    <div class="hero-in">
      <div class="hero-top"><p class="hero-kicker">Earth-observation infrastructure</p><div class="hero-meta">ORBITAL SYSTEMS<br>Est. MMXVI</div></div>
      <h1><span class="word"><span>Make Earth</span></span> <span class="word"><span><em>observable.</em></span></span></h1>
      <div class="hero-bot">
        <p class="hero-sub">We build the satellites, sensors, and data systems that turn what happens on Earth into intelligence organizations can act on — daily, globally, and at the resolution decisions require.</p>
        <div class="hero-ctas">
          <a class="btn inv lg magnetic" href="#/platform">Explore the platform ${ARROW}</a>
          <a class="btn ghost magnetic" href="#/constellation" style="color:var(--ink2)">See our constellation</a>
        </div>
      </div>
    </div>
    <div class="hero-scroll"><div class="hero-scroll-line"></div><span>Scroll · 01 / 08</span></div>
  </section>

  <section class="data-strip">
    <div class="ds-item"><span class="ds-label">Satellites</span><span class="ds-val"><em>24</em><span class="ds-unit">Active</span></span></div>
    <div class="ds-item"><span class="ds-label">Orbital coverage</span><span class="ds-val">Global</span></div>
    <div class="ds-item"><span class="ds-label">Imagery cadence</span><span class="ds-val">Daily</span></div>
    <div class="ds-item"><span class="ds-label">Best resolution</span><span class="ds-val">1.0<span class="ds-unit">m</span></span></div>
    <div class="ds-item"><span class="ds-label">Data latency</span><span class="ds-val">~15<span class="ds-unit">min</span></span><span class="ds-live">Demo</span></div>
  </section>

  <section class="sec">
    <div class="wrap">
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:80px;align-items:start">
        <div>
          <p class="kicker rv">Platform</p>
          <h2 class="hl rv" style="margin-bottom:30px">From orbit to <em>insight.</em></h2>
          <p class="sub rv">ORBITAL operates a complete observation pipeline — from satellite manufacturing and sensor design, through ground-station downlink and processing, to the API and analytics your systems consume. We don't just put hardware in orbit. We turn what it sees into decisions.</p>
          <div style="margin-top:40px" class="rv"><a class="btn magnetic" href="#/platform">The platform ${ARROW}</a></div>
        </div>
        <div class="rv-r">
          <div class="pipeline">
            <div class="p-stage"><div class="p-icon"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/></svg></div><p class="p-num">01</p><p class="p-name">Satellite</p><p class="p-desc">Designed and manufactured in-house</p></div>
            <div class="p-stage"><div class="p-icon"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><path d="M8 12h8M12 8v8"/></svg></div><p class="p-num">02</p><p class="p-name">Sensor</p><p class="p-desc">Multispectral, SAR, thermal, hyperspectral</p></div>
            <div class="p-stage"><div class="p-icon"><svg viewBox="0 0 24 24"><path d="M3 12l6-6 6 6M9 6v12"/></svg></div><p class="p-num">03</p><p class="p-name">Capture</p><p class="p-desc">Daily passes over any point on Earth</p></div>
            <div class="p-stage"><div class="p-icon"><svg viewBox="0 0 24 24"><rect x="4" y="8" width="16" height="8"/><path d="M4 12h16"/></svg></div><p class="p-num">04</p><p class="p-name">Processing</p><p class="p-desc">Calibrated, orthorectified, delivered</p></div>
            <div class="p-stage"><div class="p-icon"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><path d="M8 12l3 3 5-6"/></svg></div><p class="p-num">05</p><p class="p-name">Analysis</p><p class="p-desc">AI models and geospatial analytics</p></div>
            <div class="p-stage"><div class="p-icon"><svg viewBox="0 0 24 24"><path d="M5 3v18M19 3v18M5 12h14"/></svg></div><p class="p-num">06</p><p class="p-name">Decision</p><p class="p-desc">API, dashboards, alerts</p></div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="constellation" data-hero>
    <div class="constellation-head">
      <p class="kicker rv">Constellation</p>
      <h2 class="hl lg rv">A network built for the <em>planet.</em></h2>
      <p class="sub rv" style="margin-top:30px">Twenty-four satellites in low-Earth orbit, operating across five mission classes. Drag to rotate. Click a satellite for live telemetry.</p>
    </div>
    <div class="constellation-wrap">
      <canvas id="earthCanvas"></canvas>
      <div class="earth-ui earth-ui-tl">
        <div class="earth-panel">
          <h4>Fleet status · <span class="live-clock">—</span> UTC</h4>
          <div class="row"><span class="label">Operational</span><span class="val">22</span></div>
          <div class="row"><span class="label">Degraded</span><span class="val" style="color:var(--warn)">1</span></div>
          <div class="row"><span class="label">Maintenance</span><span class="val">1</span></div>
          <div class="row"><span class="label">Orbital plane</span><span class="val">3</span></div>
        </div>
      </div>
      <div class="earth-ui earth-ui-br">
        <div class="earth-legend">
          <span><i class="leo"></i>LEO constellation</span>
          <span><i class="sso"></i>Sun-synchronous</span>
          <span><i class="gs"></i>Ground station</span>
        </div>
        <div class="earth-toggle" style="margin-top:14px">
          <button class="on">Orbits</button><button>Coverage</button><button>Stations</button>
        </div>
      </div>
    </div>
    <div class="wrap">
      <div class="sat-list">
        ${SATS.slice(0,4).map(s=>`<div class="sat-card"><div class="sat-id">${s.id}</div><div class="sat-name">${s.name}</div><div class="sat-meta"><span>${s.type} · ${s.alt}</span><span>${s.payload}</span><span>Res. ${s.res}</span></div><div class="sat-status"><span class="tag">${s.status}</span><span style="font:400 10px/1 var(--mono);color:var(--mut)">${s.lastContact}</span></div></div>`).join("")}
      </div>
      <div style="margin-top:40px;text-align:center"><a class="btn magnetic" href="#/constellation">Full constellation ${ARROW}</a></div>
    </div>
  </section>

  <section class="sec">
    <div class="wrap">
      <p class="kicker rv">Solutions</p>
      <h2 class="hl rv" style="margin-bottom:20px;max-width:18ch">Built for organizations that need to <em>see clearly.</em></h2>
      <p class="sub rv">From climate scientists and agricultural cooperatives to insurers, governments, and energy operators — ORBITAL's data and analytics serve the decisions that depend on an accurate, current picture of the planet.</p>
      <div class="sol-grid">
        <a class="sol-card s1 rv" href="#/solutions"><div class="sol-img"><img src="${IM.storm}" alt=""></div><div class="sol-content"><div class="sol-tag">Disaster response</div><h3 class="sol-name">Minutes matter.</h3><p class="sol-desc">Near-real-time imagery for flooding, wildfire, storms, and infrastructure failure. Pre-event baselines, during-event monitoring, post-event assessment.</p><div class="sol-arr">Explore ${ARROW}</div></div></a>
        <a class="sol-card s2 rv" href="#/solutions"><div class="sol-img"><img src="${IM.arctic}" alt=""></div><div class="sol-content"><div class="sol-tag">Climate</div><h3 class="sol-name">Understand a changing planet.</h3><p class="sol-desc">Ice, forests, coastlines, oceans.</p><div class="sol-arr">Explore ${ARROW}</div></div></a>
        <a class="sol-card s3 rv" href="#/solutions"><div class="sol-img"><img src="${IM.agri}" alt=""></div><div class="sol-content"><div class="sol-tag">Agriculture</div><h3 class="sol-name">See what crops cannot tell you.</h3><p class="sol-desc">Crop health, water stress, yield estimation.</p><div class="sol-arr">Explore ${ARROW}</div></div></a>
        <a class="sol-card s4 rv" href="#/solutions"><div class="sol-img"><img src="${IM.city}" alt=""></div><div class="sol-content"><div class="sol-tag">Infrastructure</div><h3 class="sol-name">Monitor what moves slowly.</h3><p class="sol-desc">Roads, bridges, subsidence, construction.</p><div class="sol-arr">Explore ${ARROW}</div></div></a>
        <a class="sol-card s5 rv" href="#/solutions"><div class="sol-img"><img src="${IM.hero}" alt=""></div><div class="sol-content"><div class="sol-tag">Maritime</div><h3 class="sol-name">Every ship. Every port. Every route.</h3><p class="sol-desc">AIS fusion + SAR for dark vessel detection.</p><div class="sol-arr">Explore ${ARROW}</div></div></a>
        <a class="sol-card s6 rv" href="#/solutions"><div class="sol-img"><img src="${IM.ground}" alt=""></div><div class="sol-content"><div class="sol-tag">Energy</div><h3 class="sol-name">Monitor energy infrastructure at scale.</h3><p class="sol-desc">Solar farms, wind farms, pipelines, corridors. Vegetation encroachment, asset inventory, change detection.</p><div class="sol-arr">Explore ${ARROW}</div></div></a>
        <a class="sol-card s7 rv" href="#/solutions"><div class="sol-img"><img src="${IM.sat}" alt=""></div><div class="sol-content"><div class="sol-tag">Government</div><h3 class="sol-name">Sovereign observation capability.</h3><p class="sol-desc">Border, maritime domain awareness, disaster response. Secure data delivery to national systems.</p><div class="sol-arr">Explore ${ARROW}</div></div></a>
      </div>
    </div>
  </section>

  <section class="sec" style="background:var(--bg2)">
    <div class="wrap">
      <p class="kicker rv">Case study</p>
      <h2 class="hl rv" style="margin-bottom:20px;max-width:18ch">Monitoring coastal <em>erosion.</em></h2>
      <p class="sub rv">A twelve-year time series across 480 km of coastline. Drag the slider to see the change.</p>
      <div class="compare rv-s">
        <img src="${IM.coastBefore}" alt="Coastline before" class="compare-before">
        <img src="${IM.coastAfter}" alt="Coastline after" class="compare-after">
        <div class="compare-handle"></div>
        <div class="compare-label before">2014 · Baseline</div>
        <div class="compare-label after">2026 · Current</div>
        <div class="compare-meta"><div><b>Sector 14-B · Mediterranean coast</b>Acquired by ORBITAL-03 · SAR · 1.0 m resolution</div><div style="text-align:right"><b>−12.4 m</b>Average shoreline retreat</div></div>
      </div>
      <div class="case-meta rv">
        <div><div class="label">Client</div><div class="val">Regional coastal authority</div></div>
        <div><div class="label">Duration</div><div class="val">12 years · ongoing</div></div>
        <div><div class="label">Data products</div><div class="val">SAR · Multispectral</div></div>
        <div><div class="label">Outcome</div><div class="val">Protection plan for 38 settlements</div></div>
      </div>
    </div>
  </section>

  <section class="sec">
    <div class="wrap">
      <p class="kicker rv">Insights</p>
      <h2 class="hl rv" style="margin-bottom:20px;max-width:18ch">What we're <em>learning.</em></h2>
      <p class="sub rv">Essays, technical reports, and mission notes from the scientists and engineers at ORBITAL.</p>
      <div class="ins-grid">${INSIGHTS.slice(0,3).map(a=>`<a class="ins-card rv" href="#/article/${a.slug}"><div class="ins-img"><img src="${a.img}" alt=""></div><p class="ins-cat">${a.cat}</p><h3 class="ins-title">${a.title}</h3><p class="ins-meta">${a.date} · ${a.read} read</p></a>`).join("")}</div>
      <div style="margin-top:50px;text-align:center"><a class="btn rv magnetic" href="#/insights">All insights ${ARROW}</a></div>
    </div>
  </section>

  <section class="sec" style="background:var(--bg2)">
    <div class="wrap" style="text-align:center">
      <p class="kicker rv" style="justify-content:center">Commissions</p>
      <h2 class="hl rv" style="max-width:18ch;margin:0 auto 30px">See what your region looks like from <em>orbit.</em></h2>
      <p class="sub rv" style="margin:0 auto 40px;text-align:center">Tell us your area of interest and use case. We'll return with a sample of imagery, coverage analysis, and a conversation about how ORBITAL fits your workflow.</p>
      <div style="display:flex;gap:14px;justify-content:center;flex-wrap:wrap" class="rv">
        <a class="btn inv magnetic" href="#/contact">Talk to a specialist ${ARROW}</a>
        <a class="btn ghost magnetic" href="#/data" style="color:var(--ink2)">Read the documentation</a>
      </div>
    </div>
  </section>`;
}

function platformPage(){
  document.title="Platform — ORBITAL";
  return`
  <section style="padding:clamp(160px,20vh,220px) 0 clamp(60px,8vw,100px)">
    <div class="wrap"><p class="kicker rv">The Platform</p><h1 class="hl lg rv">From orbit to <em>insight.</em></h1><p class="sub rv" style="margin-top:30px">A complete Earth-observation pipeline — from satellite manufacturing through sensor capture, ground-station downlink, processing, analysis, and delivery. Every step designed, operated, and continuously improved by ORBITAL.</p></div>
  </section>
  <section class="sec"><div class="wrap">
    <div class="pipeline" style="margin-top:0">
      <div class="p-stage"><div class="p-icon"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/></svg></div><p class="p-num">01</p><p class="p-name">Satellite</p><p class="p-desc">Designed and manufactured in-house. Twenty-four operational spacecraft across three orbital planes.</p></div>
      <div class="p-stage"><div class="p-icon"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><path d="M8 12h8M12 8v8"/></svg></div><p class="p-num">02</p><p class="p-name">Sensor</p><p class="p-desc">Multispectral (4–12 bands), hyperspectral (220 bands), SAR (X-band), and thermal infrared. Designed for specific observation tasks.</p></div>
      <div class="p-stage"><div class="p-icon"><svg viewBox="0 0 24 24"><path d="M3 12l6-6 6 6M9 6v12"/></svg></div><p class="p-num">03</p><p class="p-name">Capture</p><p class="p-desc">Tasking, acquisition, and on-board storage. Every point on Earth observed daily; priority regions revisited within hours.</p></div>
      <div class="p-stage"><div class="p-icon"><svg viewBox="0 0 24 24"><rect x="4" y="8" width="16" height="8"/><path d="M4 12h16"/></svg></div><p class="p-num">04</p><p class="p-name">Processing</p><p class="p-desc">Calibration, orthorectification, atmospheric correction, cloud masking. Delivered as analysis-ready data.</p></div>
      <div class="p-stage"><div class="p-icon"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><path d="M8 12l3 3 5-6"/></svg></div><p class="p-num">05</p><p class="p-name">Analysis</p><p class="p-desc">Pre-trained models for change detection, classification, anomaly detection. Custom models for your use case.</p></div>
      <div class="p-stage"><div class="p-icon"><svg viewBox="0 0 24 24"><path d="M5 3v18M19 3v18M5 12h14"/></svg></div><p class="p-num">06</p><p class="p-name">Decision</p><p class="p-desc">REST API, webhooks, cloud delivery, dashboards. Data where your systems need it, in the format they expect.</p></div>
    </div>
  </div></section>
  <section class="sec" style="background:var(--bg2)">
    <div class="wrap">
      <div style="display:grid;grid-template-columns:1fr 1.4fr;gap:80px;align-items:center">
        <div><p class="kicker rv">Developer</p><h2 class="hl rv" style="margin-bottom:30px">Orbital data, where your systems need it.</h2><p class="sub rv">A modern REST API, SDKs for Python, JavaScript, and Go, and direct cloud delivery to AWS, GCP, and Azure. Task a satellite, retrieve imagery, and build analytics — all programmatically.</p><div style="margin-top:40px" class="rv"><a class="btn magnetic" href="#/data">Read the API docs ${ARROW}</a></div></div>
        <div class="code-block rv-r">
          <div class="code-head"><div class="code-tabs"><div class="code-tab on">GET imagery</div><div class="code-tab">Coverage</div><div class="code-tab">Task</div></div><button class="code-copy">Copy</button></div>
          <div class="code-url"><span class="code-method">GET</span>api.orbital.systems/v1/imagery</div>
          <div class="code-body">
            <div class="line" data-n="01"><span class="c">// Latest imagery for a bounding box</span></div>
            <div class="line" data-n="02"><span class="k">GET</span> /v1/imagery</div>
            <div class="line" data-n="03">  ?bbox=<span class="s">12.4,41.8,12.6,42.0</span></div>
            <div class="line" data-n="04">  &satellite=<span class="s">ORBITAL-07</span></div>
            <div class="line" data-n="05">  &sensor=<span class="s">thermal-ir</span></div>
            <div class="line" data-n="06">  &since=<span class="s">2026-08-10T00:00:00Z</span></div>
            <div class="line" data-n="07">  &cloud_cover_max=<span class="n">20</span></div>
            <div class="line" data-n="08">&nbsp;</div>
            <div class="line" data-n="09"><span class="c">// → 200 OK · 3 assets returned</span></div>
          </div>
        </div>
      </div>
    </div>
  </section>
  <section class="sec">
    <div class="wrap" style="text-align:center">
      <p class="kicker rv" style="justify-content:center">Enterprise</p>
      <h2 class="hl rv" style="max-width:18ch;margin:0 auto 30px">Built for organizations that cannot afford to <em>wait.</em></h2>
      <p class="sub rv" style="margin:0 auto 40px;text-align:center">SLAs, dedicated downlink, private regions, custom processing, and a solutions engineering team that works alongside yours. ORBITAL is infrastructure — not a tool.</p>
      <div style="display:flex;gap:14px;justify-content:center;flex-wrap:wrap" class="rv"><a class="btn magnetic" href="#/contact">Talk to a specialist ${ARROW}</a><a class="btn ghost magnetic" href="#/data" style="color:var(--ink2)">Read technical specs</a></div>
    </div>
  </section>`;
}

function constellationPage(){
  document.title="Constellation — ORBITAL";
  return`
  <section style="padding:clamp(140px,18vh,200px) 0 40px"><div class="wrap"><p class="kicker rv">Constellation</p><h1 class="hl lg rv">A network built for the <em>planet.</em></h1><p class="sub rv" style="margin-top:30px">Twenty-four operational satellites across three orbital planes. Drag the globe to rotate. Click any satellite for live telemetry.</p></div></section>
  <section class="constellation-wrap" style="height:80vh;min-height:600px;margin-bottom:60px"><canvas id="earthCanvas"></canvas>
    <div class="earth-ui earth-ui-tl"><div class="earth-panel"><h4>Fleet status · <span class="live-clock">—</span> UTC</h4><div class="row"><span class="label">Operational</span><span class="val">22</span></div><div class="row"><span class="label">Degraded</span><span class="val" style="color:var(--warn)">1</span></div><div class="row"><span class="label">Maintenance</span><span class="val">1</span></div><div class="row"><span class="label">Orbital planes</span><span class="val">3</span></div></div></div>
    <div class="earth-ui earth-ui-br"><div class="earth-legend"><span><i class="leo"></i>LEO constellation</span><span><i class="sso"></i>Sun-synchronous</span><span><i class="gs"></i>Ground station</span></div><div class="earth-toggle" style="margin-top:14px"><button class="on">Orbits</button><button>Coverage</button><button>Stations</button></div></div>
  </section>
  <section class="sec"><div class="wrap">
    <p class="kicker rv">Fleet</p><h2 class="hl rv" style="margin-bottom:40px">All <em>spacecraft.</em></h2>
    <div class="sat-list" style="grid-template-columns:repeat(4,1fr)">
      ${SATS.map(s=>`<div class="sat-card"><div class="sat-id">${s.id}</div><div class="sat-name">${s.name}</div><div class="sat-meta"><span>${s.type} · ${s.alt}</span><span>${s.payload}</span><span>Res. ${s.res} · ${s.cov}</span><span>Launch ${s.launch}</span></div><div class="sat-status"><span class="tag">${s.status}</span><span style="font:400 10px/1 var(--mono);color:var(--mut)">Last: ${s.lastContact}</span></div></div>`).join("")}
    </div>
    <p class="mut" style="margin-top:20px;font:400 11px/1 var(--mono);letter-spacing:.1em">Demo data · Fictional constellation</p>
  </div></section>`;
}

function solutionsPage(){
  document.title="Solutions — ORBITAL";
  return`
  <section style="padding:clamp(160px,20vh,220px) 0 clamp(60px,8vw,100px)"><div class="wrap"><p class="kicker rv">Solutions</p><h1 class="hl lg rv">Built for organizations that need to <em>see clearly.</em></h1><p class="sub rv" style="margin-top:30px">From climate scientists and agricultural cooperatives to insurers, governments, and energy operators — ORBITAL serves the decisions that depend on an accurate, current picture of the planet.</p></div></section>
  <section class="sec"><div class="wrap">
    <div class="sol-grid">
      <a class="sol-card s1 rv" href="#/article/arctic-monitoring"><div class="sol-img"><img src="${IM.storm}" alt=""></div><div class="sol-content"><div class="sol-tag">Disaster response</div><h3 class="sol-name">Minutes matter.</h3><p class="sol-desc">Near-real-time imagery for flooding, wildfire, storms, and infrastructure failure. Pre-event baselines, during-event monitoring, post-event assessment.</p><div class="sol-arr">Explore ${ARROW}</div></div></a>
      <a class="sol-card s2 rv"><div class="sol-img"><img src="${IM.arctic}" alt=""></div><div class="sol-content"><div class="sol-tag">Climate</div><h3 class="sol-name">Understand a changing planet.</h3><p class="sol-desc">Ice, forests, coastlines, oceans.</p><div class="sol-arr">Explore ${ARROW}</div></div></a>
      <a class="sol-card s3 rv"><div class="sol-img"><img src="${IM.agri}" alt=""></div><div class="sol-content"><div class="sol-tag">Agriculture</div><h3 class="sol-name">See what crops cannot tell you.</h3><p class="sol-desc">Crop health, water stress, yield.</p><div class="sol-arr">Explore ${ARROW}</div></div></a>
      <a class="sol-card s4 rv"><div class="sol-img"><img src="${IM.city}" alt=""></div><div class="sol-content"><div class="sol-tag">Infrastructure</div><h3 class="sol-name">Monitor what moves slowly.</h3><p class="sol-desc">Roads, bridges, subsidence.</p><div class="sol-arr">Explore ${ARROW}</div></div></a>
      <a class="sol-card s5 rv"><div class="sol-img"><img src="${IM.hero}" alt=""></div><div class="sol-content"><div class="sol-tag">Maritime</div><h3 class="sol-name">Every ship. Every port.</h3><p class="sol-desc">AIS fusion + SAR.</p><div class="sol-arr">Explore ${ARROW}</div></div></a>
      <a class="sol-card s6 rv"><div class="sol-img"><img src="${IM.ground}" alt=""></div><div class="sol-content"><div class="sol-tag">Energy</div><h3 class="sol-name">Energy infrastructure at scale.</h3><p class="sol-desc">Solar, wind, pipelines, corridors.</p><div class="sol-arr">Explore ${ARROW}</div></div></a>
      <a class="sol-card s7 rv"><div class="sol-img"><img src="${IM.sat}" alt=""></div><div class="sol-content"><div class="sol-tag">Government</div><h3 class="sol-name">Sovereign observation capability.</h3><p class="sol-desc">Border, maritime domain awareness.</p><div class="sol-arr">Explore ${ARROW}</div></div></a>
    </div>
  </div></section>
  <section class="sec" style="background:var(--bg2)">
    <div class="wrap">
      <p class="kicker rv">Case studies</p>
      <h2 class="hl rv" style="margin-bottom:12px">Real work, <em>real outcomes.</em></h2>
      <p class="sub rv" style="margin-bottom:20px;max-width:52ch">Selected engagements where orbital data moved from observation to decision — measured in shoreline metres, hectares, and response hours.</p>

      <!-- Case 1 -->
      <article class="case rv">
        <div class="case-img img-reveal">
          <img src="${IM.coastBefore}" alt="Mediterranean shoreline change detection composite">
        </div>
        <div class="case-info">
          <p class="label">Coastal monitoring · 2014–2026</p>
          <h3>Monitoring coastal erosion across 480 km of Mediterranean shoreline.</h3>
          <p>A twelve-year time series of SAR and multispectral imagery, delivered monthly to a regional coastal authority. Change detection revealed shoreline retreat rates up to 2.1 m per year in exposed sectors — informing a protection plan for 38 coastal settlements.</p>
          <div class="case-meta">
            <div>
              <div class="label">Client</div>
              <div class="val">Regional authority</div>
            </div>
            <div>
              <div class="label">Data products</div>
              <div class="val">SAR · Multispectral</div>
            </div>
            <div>
              <div class="label">Coverage</div>
              <div class="val">480 km shoreline</div>
            </div>
            <div>
              <div class="label">Outcome</div>
              <div class="val">Protection plan for 38 settlements</div>
            </div>
          </div>
        </div>
      </article>

      <!-- Case 2 (flipped) -->
      <article class="case case--flip rv">
        <div class="case-img img-reveal">
          <img src="${IM.agri}" alt="Agricultural cooperative crop health monitoring">
        </div>
        <div class="case-info">
          <p class="label">Agricultural intelligence · ongoing</p>
          <h3>Crop health monitoring for a continental agricultural cooperative.</h3>
          <p>Weekly hyperspectral observations over 1.2 million hectares. Water stress detection, yield estimation, and early disease warning delivered to 14,000 member farms via mobile application.</p>
          <div class="case-meta">
            <div>
              <div class="label">Coverage</div>
              <div class="val">1.2M hectares</div>
            </div>
            <div>
              <div class="label">Frequency</div>
              <div class="val">Weekly revisit</div>
            </div>
            <div>
              <div class="label">Farms served</div>
              <div class="val">14,000 members</div>
            </div>
            <div>
              <div class="label">Sensors</div>
              <div class="val">Hyperspectral · Thermal</div>
            </div>
          </div>
        </div>
      </article>

      <!-- Case 3 -->
      <article class="case rv">
        <div class="case-img img-reveal">
          <img src="${IM.storm}" alt="Near-real-time flood and storm response imagery">
        </div>
        <div class="case-info">
          <p class="label">Disaster response · 2023–2025</p>
          <h3>Near-real-time flood mapping for national emergency services.</h3>
          <p>Tasked acquisitions and automated water extent products delivered within 45 minutes of downlink. Used across six major flood events to prioritise evacuation corridors and allocate recovery resources.</p>
          <div class="case-meta">
            <div>
              <div class="label">Latency</div>
              <div class="val">&lt; 45 min from downlink</div>
            </div>
            <div>
              <div class="label">Events supported</div>
              <div class="val">6 major floods</div>
            </div>
            <div>
              <div class="label">Products</div>
              <div class="val">Water extent · Change</div>
            </div>
            <div>
              <div class="label">Users</div>
              <div class="val">National civil protection</div>
            </div>
          </div>
        </div>
      </article>
    </div>
  </section>`;
}

function technologyPage(){
  document.title="Technology — ORBITAL";
  return`
  <section style="padding:clamp(160px,20vh,220px) 0 clamp(60px,8vw,100px)"><div class="wrap"><p class="kicker rv">Technology</p><h1 class="hl lg rv">Built for <em>observation.</em></h1><p class="sub rv" style="margin-top:30px">Every element of the ORBITAL system — satellite bus, sensor, onboard processor, ground link, and analytics pipeline — is designed in-house and continuously improved. This is not assembled technology. This is engineered infrastructure.</p></div></section>
  <section class="sec"><div class="wrap">
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:60px;align-items:start">
      <div class="img-reveal rv-l"><img src="${IM.sat}" alt="ORBITAL satellite" style="width:100%;aspect-ratio:1;object-fit:cover;border:1px solid var(--line)"></div>
      <div class="rv-r">
        <p class="kicker">Spacecraft bus</p><h2 class="hl" style="margin-bottom:30px;max-width:14ch">Designed for <em>reliability.</em></h2>
        <p class="sub" style="margin-bottom:30px">Every ORBITAL satellite is a modular, radiation-hardened platform with redundant power, communications, navigation, and propulsion. Design life: seven years. Mean time between failures across the fleet: 14,200 hours.</p>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:30px">
          <div style="padding:20px 0;border-top:1px solid var(--line)"><p class="label">Power</p><p style="font:600 18px/1.2 var(--sans);margin-top:8px">850 W</p><p style="font:400 12px/1.5 var(--sans);color:var(--ink3);margin-top:6px">Triple-junction GaAs solar arrays, Li-ion batteries</p></div>
          <div style="padding:20px 0;border-top:1px solid var(--line)"><p class="label">Comms</p><p style="font:600 18px/1.2 var(--sans);margin-top:8px">X-band · Ka-band</p><p style="font:400 12px/1.5 var(--sans);color:var(--ink3);margin-top:6px">Downlink up to 800 Mbps to global ground network</p></div>
          <div style="padding:20px 0;border-top:1px solid var(--line)"><p class="label">Navigation</p><p style="font:600 18px/1.2 var(--sans);margin-top:8px">± 2 m</p><p style="font:400 12px/1.5 var(--sans);color:var(--ink3);margin-top:6px">Dual-frequency GNSS with onboard orbit determination</p></div>
          <div style="padding:20px 0;border-top:1px solid var(--line)"><p class="label">Propulsion</p><p style="font:600 18px/1.2 var(--sans);margin-top:8px">Electric</p><p style="font:400 12px/1.5 var(--sans);color:var(--ink3);margin-top:6px">Hall-effect thrusters for orbit maintenance and deorbit</p></div>
        </div>
      </div>
    </div>
  </div></section>
  <section class="sec" style="background:var(--bg2)">
    <div class="wrap">
      <p class="kicker rv">Spectral imaging</p><h2 class="hl rv" style="margin-bottom:20px;max-width:18ch">Seeing what the eye <em>cannot.</em></h2>
      <p class="sub rv">Different wavelengths reveal different things — vegetation health, water content, thermal signatures, structural deformation. Select a spectral band below to see what it reveals.</p>
      <div class="spectrum rv-s">
        <div class="spec-bands">
          <h4>Spectral bands</h4>
          <div class="spec-band on" data-band="visible" data-name="Visible (RGB)" data-desc="Natural color imagery. Land cover, urban patterns, water bodies."><span class="name">Visible</span><span class="range">400–700 nm</span><span class="spec-swatch" style="background:linear-gradient(90deg,#4A5F8C,#6BAF7C,#C89968)"></span></div>
          <div class="spec-band" data-band="nir" data-name="Near Infrared" data-desc="Vegetation health and biomass. NDVI and chlorophyll analysis."><span class="name">Near IR</span><span class="range">700–1100 nm</span><span class="spec-swatch" style="background:#8B2E3A"></span></div>
          <div class="spec-band" data-band="swir" data-name="Shortwave IR" data-desc="Soil moisture, mineral composition, burned area mapping."><span class="name">SWIR</span><span class="range">1100–2500 nm</span><span class="spec-swatch" style="background:#A67B4E"></span></div>
          <div class="spec-band" data-band="thermal" data-name="Thermal IR" data-desc="Surface temperature. Industrial heat, volcanic activity, urban heat islands."><span class="name">Thermal</span><span class="range">8–14 µm</span><span class="spec-swatch" style="background:linear-gradient(90deg,#1E3A5F,#E85D3C)"></span></div>
          <div class="spec-band" data-band="sar" data-name="SAR (X-band)" data-desc="All-weather, day/night imaging. Deformation, flood extent, ship detection."><span class="name">SAR</span><span class="range">3.1 cm λ</span><span class="spec-swatch" style="background:#3D3B36"></span></div>
        </div>
        <div class="spec-view">
          <img data-band="visible" src="${IM.agri}" alt="Visible" style="opacity:1">
          <img data-band="nir" src="${IM.arctic}" alt="NIR" style="opacity:0">
          <img data-band="swir" src="${IM.hero}" alt="SWIR" style="opacity:0">
          <img data-band="thermal" src="${IM.storm}" alt="Thermal" style="opacity:0">
          <img data-band="sar" src="${IM.city}" alt="SAR" style="opacity:0">
          <div class="spec-view-info"><div><b data-band-name>Visible (RGB)</b><span data-band-desc>Natural color imagery. Land cover, urban patterns, water bodies.</span></div><div style="text-align:right"><span style="color:var(--mut);font-size:10px;letter-spacing:.15em">ORBITAL-05 · ACQUIRED 03:14 UTC</span></div></div>
        </div>
      </div>
    </div>
  </section>
  <section class="sec"><div class="wrap" style="text-align:center"><p class="kicker rv" style="justify-content:center">Engineering</p><h2 class="hl rv" style="max-width:18ch;margin:0 auto 30px">Reliability is not a feature. It's the <em>foundation.</em></h2><p class="sub rv" style="margin:0 auto 40px;text-align:center">Radiation testing, thermal vacuum cycling, vibration testing, software simulation. Every component earns its place on orbit.</p><div class="rv"><a class="btn magnetic" href="#/company">The engineering culture ${ARROW}</a></div></div></section>`;
}

function dataPage(){
  document.title="Data & API — ORBITAL";
  return`
  <section style="padding:clamp(160px,20vh,220px) 0 clamp(60px,8vw,100px)"><div class="wrap"><p class="kicker rv">Data &amp; API</p><h1 class="hl lg rv">Orbital data, where your systems <em>need it.</em></h1><p class="sub rv" style="margin-top:30px">A modern REST API, SDKs for Python, JavaScript, and Go, and direct cloud delivery to AWS, GCP, and Azure. Task a satellite, retrieve imagery, build analytics — all programmatically.</p></div></section>
  <section class="sec"><div class="wrap">
    <div class="code-block rv">
      <div class="code-head"><div class="code-tabs"><div class="code-tab on">Imagery</div><div class="code-tab">Coverage</div><div class="code-tab">Task</div><div class="code-tab">Assets</div></div><button class="code-copy">Copy</button></div>
      <div class="code-url"><span class="code-method">GET</span>api.orbital.systems/v1/imagery</div>
      <div class="code-body">
        <div class="line" data-n="01"><span class="c">// Latest imagery for a bounding box</span></div>
        <div class="line" data-n="02"><span class="k">GET</span> /v1/imagery</div>
        <div class="line" data-n="03">  ?bbox=<span class="s">12.4,41.8,12.6,42.0</span></div>
        <div class="line" data-n="04">  &satellite=<span class="s">ORBITAL-07</span></div>
        <div class="line" data-n="05">  &sensor=<span class="s">thermal-ir</span></div>
        <div class="line" data-n="06">  &since=<span class="s">2026-08-10T00:00:00Z</span></div>
        <div class="line" data-n="07">  &cloud_cover_max=<span class="n">20</span></div>
        <div class="line" data-n="08">&nbsp;</div>
        <div class="line" data-n="09"><span class="c">// → 200 OK</span></div>
        <div class="line" data-n="10"><span class="c">// 3 assets · 2.4 GB · delivery in &lt; 15 min</span></div>
      </div>
    </div>
    <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:24px;margin-top:60px">
      <div style="padding:24px;border:1px solid var(--line)"><p class="label" style="margin-bottom:12px">API</p><p style="font:600 16px/1.3 var(--sans);margin-bottom:8px">REST &amp; GraphQL</p><p style="font:400 12px/1.6 var(--sans);color:var(--ink3)">Modern endpoints, versioned, documented. OpenAPI 3.1 spec available.</p></div>
      <div style="padding:24px;border:1px solid var(--line)"><p class="label" style="margin-bottom:12px">SDKs</p><p style="font:600 16px/1.3 var(--sans);margin-bottom:8px">Python · JS · Go</p><p style="font:400 12px/1.6 var(--sans);color:var(--ink3)">Open-source libraries with typed interfaces and streaming support.</p></div>
      <div style="padding:24px;border:1px solid var(--line)"><p class="label" style="margin-bottom:12px">Delivery</p><p style="font:600 16px/1.3 var(--sans);margin-bottom:8px">Cloud-native</p><p style="font:400 12px/1.6 var(--sans);color:var(--ink3)">Direct delivery to AWS S3, GCP Storage, Azure Blob. STAC-compliant.</p></div>
      <div style="padding:24px;border:1px solid var(--line)"><p class="label" style="margin-bottom:12px">Events</p><p style="font:600 16px/1.3 var(--sans);margin-bottom:8px">Webhooks</p><p style="font:400 12px/1.6 var(--sans);color:var(--ink3)">Subscribe to new imagery, anomalies, and change detection events.</p></div>
    </div>
  </div></section>
  <section class="sec" style="background:var(--bg2)">
    <div class="wrap">
      <p class="kicker rv">Dashboard</p><h2 class="hl rv" style="margin-bottom:40px">Operational <em>visibility.</em></h2>
      <div class="dashboard">
        <div class="dash-side">
          <h4>Fleet · 24 sats</h4>
          <div class="dash-fleet">
            ${SATS.map((s,i)=>`<div class="fleet-item ${i===0?"on":""} ${s.status==="Degraded"?"degraded":""}"><span class="fleet-id">${s.id}</span><span class="fleet-stat"></span></div>`).join("")}
          </div>
        </div>
        <div class="dash-main">
          <div class="dash-head"><div><div class="id">${SATS[0].id}</div><h3>${SATS[0].name}</h3></div><span style="padding:6px 14px;background:rgba(107,175,124,.1);color:var(--ok);font:500 10px/1 var(--mono);letter-spacing:.15em;text-transform:uppercase;border-radius:2px">Operational</span></div>
          <div class="tele-card"><div class="tele-label">Battery</div><div class="tele-val">87<span class="tele-unit">%</span></div><div class="tele-bar"><div class="tele-bar-fill" style="width:87%"></div></div></div>
          <div class="tele-card"><div class="tele-label">Temperature</div><div class="tele-val">22.4<span class="tele-unit">°C</span></div><div class="tele-bar"><div class="tele-bar-fill" style="width:52%"></div></div></div>
          <div class="tele-card"><div class="tele-label">Signal</div><div class="tele-val">−68<span class="tele-unit">dBm</span></div><div class="tele-bar"><div class="tele-bar-fill" style="width:74%"></div></div></div>
          <div class="tele-card"><div class="tele-label">Altitude</div><div class="tele-val">512.4<span class="tele-unit">km</span></div><div class="tele-bar"><div class="tele-bar-fill" style="width:82%"></div></div></div>
          <div class="tele-card"><div class="tele-label">Velocity</div><div class="tele-val">7.61<span class="tele-unit">km/s</span></div><div class="tele-bar"><div class="tele-bar-fill" style="width:90%"></div></div></div>
          <div class="tele-card"><div class="tele-label">Last contact</div><div class="tele-val" style="font-size:18px">2<span class="tele-unit">min ago</span></div><div class="tele-bar"><div class="tele-bar-fill" style="width:95%"></div></div></div>
          <div class="tele-chart">
            <h4>Downlink throughput · last 24h</h4>
            <svg viewBox="0 0 800 140" preserveAspectRatio="none">
              <defs><linearGradient id="g1" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#5B8BC8" stop-opacity=".3"/><stop offset="1" stop-color="#5B8BC8" stop-opacity="0"/></linearGradient></defs>
              <path d="M0,100 L40,85 L80,92 L120,70 L160,78 L200,55 L240,62 L280,45 L320,52 L360,38 L400,48 L440,32 L480,40 L520,25 L560,35 L600,20 L640,28 L680,15 L720,22 L760,10 L800,18 L800,140 L0,140 Z" fill="url(#g1)"/>
              <path d="M0,100 L40,85 L80,92 L120,70 L160,78 L200,55 L240,62 L280,45 L320,52 L360,38 L400,48 L440,32 L480,40 L520,25 L560,35 L600,20 L640,28 L680,15 L720,22 L760,10 L800,18" stroke="#5B8BC8" stroke-width="1.5" fill="none"/>
              <g stroke="#2A2D32" stroke-width="1"><line x1="0" y1="35" x2="800" y2="35" stroke-dasharray="2 4"/><line x1="0" y1="70" x2="800" y2="70" stroke-dasharray="2 4"/><line x1="0" y1="105" x2="800" y2="105" stroke-dasharray="2 4"/></g>
            </svg>
          </div>
        </div>
      </div>
    </div>
  </section>`;
}

function missionsPage(){
  document.title="Missions — ORBITAL";
  return`
  <section style="padding:clamp(160px,20vh,220px) 0 clamp(60px,8vw,100px)"><div class="wrap"><p class="kicker rv">Missions</p><h1 class="hl lg rv">Five missions. <em>One</em> network.</h1><p class="sub rv" style="margin-top:30px">Each ORBITAL mission class is purpose-built around an observation task — polar ice, tropical vegetation, all-weather infrastructure monitoring, thermal anomaly detection. Together, they form a complete picture of the planet.</p></div></section>
  <section class="sec"><div class="wrap">
    <div style="border:1px solid var(--line);margin-bottom:40px">
      <div style="padding:24px;border-bottom:1px solid var(--line);display:grid;grid-template-columns:1fr 1fr 1fr 1fr 1fr;gap:20px">
        <div><p class="label">Mission</p><p style="font:600 14px/1.3 var(--sans);margin-top:8px">POLARIS</p></div>
        <div><p class="label">Objective</p><p style="font:400 13px/1.5 var(--sans);margin-top:8px">Arctic ice monitoring</p></div>
        <div><p class="label">Launch</p><p style="font:600 14px/1 var(--mono);margin-top:8px">2022-03-14</p></div>
        <div><p class="label">Payload</p><p style="font:400 13px/1.5 var(--sans);margin-top:8px">Multispectral</p></div>
        <div><p class="label">Status</p><p style="font:600 12px/1 var(--mono);margin-top:8px;color:var(--ok);letter-spacing:.1em">● OPERATIONAL</p></div>
      </div>
      <div class="timeline" style="padding:40px 24px">
        <div class="tl-line" style="--progress:85%"></div>
        <div class="tl-items">
          <div class="tl-item done"><div class="tl-dot"></div><p class="tl-year">2020</p><p class="tl-name">Design</p><p class="tl-desc">Mission definition</p></div>
          <div class="tl-item done"><div class="tl-dot"></div><p class="tl-year">2022-03</p><p class="tl-name">Launch</p><p class="tl-desc">Falcon 9, Vandenberg</p></div>
          <div class="tl-item done"><div class="tl-dot"></div><p class="tl-year">2022-04</p><p class="tl-name">Deployment</p><p class="tl-desc">Orbit insertion</p></div>
          <div class="tl-item current"><div class="tl-dot"></div><p class="tl-year">2022-07</p><p class="tl-name">Commissioning</p><p class="tl-desc">Sensor calibration</p></div>
          <div class="tl-item done"><div class="tl-dot"></div><p class="tl-year">2022-09</p><p class="tl-name">Operational</p><p class="tl-desc">Data delivery begins</p></div>
        </div>
      </div>
    </div>
    ${MISSIONS.slice(1).map((m,i)=>`<div style="padding:24px;border:1px solid var(--line);border-top:0;display:grid;grid-template-columns:1fr 1fr 1fr 1fr 1fr;gap:20px;align-items:center"><div><p class="label">Mission</p><p style="font:600 14px/1.3 var(--sans);margin-top:8px">${m.id}</p></div><div><p class="label">Objective</p><p style="font:400 13px/1.5 var(--sans);margin-top:8px">${m.obj}</p></div><div><p class="label">Launch</p><p style="font:600 14px/1 var(--mono);margin-top:8px">${m.launch}</p></div><div><p class="label">Payload</p><p style="font:400 13px/1.5 var(--sans);margin-top:8px">${m.payload}</p></div><div><p class="label">Status</p><p style="font:600 12px/1 var(--mono);margin-top:8px;color:${m.status==="Operational"?"var(--ok)":"var(--blue)"};letter-spacing:.1em">● ${m.status.toUpperCase()}</p></div></div>`).join("")}
    <p class="mut" style="margin-top:20px;font:400 11px/1 var(--mono);letter-spacing:.1em">Demo missions · Fictional content</p>
  </div></section>`;
}

function companyPage(){
  document.title="Company — ORBITAL";
  return`
  <section class="light-hero" data-light>
    <div class="meta">ORBITAL SYSTEMS S.A.<br>Founded MMXVI · Paris<br>Est. 48.85°N · 2.35°E</div>
    <div class="wrap">
      <p class="kicker rv">The Company</p>
      <h1 class="hl lg rv">We build infrastructure for <em>seeing the planet.</em></h1>
      <p class="sub rv" style="margin-top:30px">ORBITAL was founded in 2016 by a team of satellite engineers, climate scientists, and software architects who believed Earth observation should be treated as critical infrastructure — not as a product sold to the highest bidder. Ten years later, we operate twenty-four satellites, serve organizations in 47 countries, and process 18 terabytes of orbital data every day.</p>
    </div>
  </section>
  <section class="sec" style="background:var(--bg);color:var(--ink)">
    <div class="wrap">
      <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:40px;margin-bottom:80px;padding-bottom:60px;border-bottom:1px solid var(--line)">
        <div><p class="counter" data-target="24" style="font:600 48px/1 var(--sans);letter-spacing:-.03em;margin-bottom:8px">0</p><p class="label">Operational satellites</p></div>
        <div><p class="counter" data-target="47" style="font:600 48px/1 var(--sans);letter-spacing:-.03em;margin-bottom:8px">0</p><p class="label">Countries served</p></div>
        <div><p style="font:600 48px/1 var(--sans);letter-spacing:-.03em;margin-bottom:8px">18 TB</p><p class="label">Data processed daily</p></div>
        <div><p class="counter" data-target="340" data-prefix="+" style="font:600 48px/1 var(--sans);letter-spacing:-.03em;margin-bottom:8px">0</p><p class="label">People across 4 offices</p></div>
      </div>
      <p class="kicker rv">Leadership</p>
      <h2 class="hl rv" style="margin-bottom:40px">The people building <em>ORBITAL.</em></h2>
      <div class="team-grid">${TEAM.map(t=>`<div class="team-card rv"><div class="team-img"><img src="${t.img}" alt="${t.name}"></div><p class="team-name">${t.name}</p><p class="team-role">${t.role}</p><p class="team-bio">${t.bio}</p></div>`).join("")}</div>
    </div>
  </section>
  <section class="sec" style="background:var(--bg2);color:var(--ink)">
    <div class="wrap">
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:80px;align-items:center">
        <div class="img-reveal rv-l"><img src="${IM.ground}" alt="ORBITAL ground station" style="width:100%;aspect-ratio:4/3;object-fit:cover;border:1px solid var(--lineL)"></div>
        <div class="rv-r"><p class="kicker">Global infrastructure</p><h2 class="hl" style="margin-bottom:30px;max-width:16ch">Four offices. <em>One</em> network.</h2><p class="sub" style="color:#4A4D52">Headquarters in Paris, engineering centers in San Francisco and Singapore, mission operations in Nairobi. Twenty-two ground stations across six continents ensure continuous contact with the constellation.</p><div style="display:grid;grid-template-columns:1fr 1fr;gap:30px;margin-top:40px"><div style="padding:20px 0;border-top:1px solid var(--lineL)"><p class="label" style="color:var(--mut)">Paris</p><p style="font:600 15px/1.4 var(--sans);margin-top:8px;font-weight:600">HQ · 14 Rue de la Paix<br>75002 Paris, France</p></div><div style="padding:20px 0;border-top:1px solid var(--lineL)"><p class="label" style="color:var(--mut)">San Francisco</p><p style="font:600 15px/1.4 var(--sans);margin-top:8px;font-weight:600">Engineering · 548 Market St<br>San Francisco, CA 94104</p></div><div style="padding:20px 0;border-top:1px solid var(--lineL)"><p class="label" style="color:var(--mut)">Singapore</p><p style="font:600 15px/1.4 var(--sans);margin-top:8px;font-weight:600">Asia-Pacific · 1 Raffles Place<br>Singapore 048616</p></div><div style="padding:20px 0;border-top:1px solid var(--lineL)"><p class="label" style="color:var(--mut)">Nairobi</p><p style="font:600 15px/1.4 var(--sans);margin-top:8px;font-weight:600">Mission Ops · Westlands Rd<br>Nairobi, Kenya</p></div></div></div>
      </div>
    </div>
  </section>
  <section class="sec" style="background:var(--bg);color:var(--ink)"><div class="wrap" style="text-align:center"><p class="kicker rv" style="justify-content:center;color:var(--blue2)">Careers</p><h2 class="hl rv" style="max-width:18ch;margin:0 auto 30px">Help build the observation layer for the <em>planet.</em></h2><p class="sub rv" style="margin:0 auto 40px;text-align:center;color:#4A4D52">We're hiring spacecraft engineers, data scientists, mission operators, product designers, and more. Remote-friendly, globally distributed, seriously technical.</p><div class="rv"><a class="btn magnetic" href="#/careers">Open positions ${ARROW}</a></div></div></section>`;
}

function insightsPage(){
  document.title="Insights — ORBITAL";
  return`
  <section style="padding:clamp(160px,20vh,220px) 0 clamp(60px,8vw,100px)"><div class="wrap"><p class="kicker rv">Insights</p><h1 class="hl lg rv">What we're <em>learning.</em></h1><p class="sub rv" style="margin-top:30px">Essays, technical reports, and mission notes from the scientists and engineers at ORBITAL.</p></div></section>
  <section class="sec"><div class="wrap">
    <div class="ins-grid" style="grid-template-columns:1fr 1fr;gap:50px">
      <a class="ins-card rv" href="#/article/${INSIGHTS[0].slug}"><div class="ins-img" style="aspect-ratio:16/10"><img src="${INSIGHTS[0].img}"></div><p class="ins-cat">${INSIGHTS[0].cat}</p><h3 class="ins-title" style="font-size:28px">${INSIGHTS[0].title}</h3><p style="font:400 14px/1.7 var(--sans);color:var(--ink2);margin:14px 0;max-width:50ch">${INSIGHTS[0].ex}</p><p class="ins-meta">${INSIGHTS[0].date} · ${INSIGHTS[0].read} read</p></a>
      <a class="ins-card rv" href="#/article/${INSIGHTS[1].slug}"><div class="ins-img" style="aspect-ratio:16/10"><img src="${INSIGHTS[1].img}"></div><p class="ins-cat">${INSIGHTS[1].cat}</p><h3 class="ins-title" style="font-size:28px">${INSIGHTS[1].title}</h3><p style="font:400 14px/1.7 var(--sans);color:var(--ink2);margin:14px 0;max-width:50ch">${INSIGHTS[1].ex}</p><p class="ins-meta">${INSIGHTS[1].date} · ${INSIGHTS[1].read} read</p></a>
    </div>
    <div class="ins-grid" style="margin-top:50px">${INSIGHTS.slice(2).map(a=>`<a class="ins-card rv" href="#/article/${a.slug}"><div class="ins-img"><img src="${a.img}" alt=""></div><p class="ins-cat">${a.cat}</p><h3 class="ins-title">${a.title}</h3><p class="ins-meta">${a.date} · ${a.read} read</p></a>`).join("")}</div>
  </div></section>`;
}

function articlePage(slug){
  const a=INSIGHTS.find(x=>x.slug===slug);if(!a)return insightsPage();
  document.title=a.title+" — ORBITAL";
  return`
  <section class="art-hero"><img src="${a.img}" alt="${a.title}"><div class="art-hero-in"><div class="art-meta"><span class="cat">${a.cat}</span><span>${a.date}</span><span>${a.read} read</span></div><h1 class="art-title">${a.title}</h1></div></section>
  <article class="art-body">
    <p>${a.ex} The data we're looking at here spans thirteen years of continuous multispectral observation, captured by three generations of ORBITAL satellites and processed through the same analysis pipeline. That continuity matters — without it, we'd be comparing images from different sensors, different calibrations, different atmospheric corrections, and calling the difference "change."</p>
    <p>What we see, instead, is unambiguous. Arctic sea ice is declining faster than any climate model in the IPCC's AR6 ensemble predicted. The September minimum extent has fallen by 14% since our first observations in 2013. Multi-year ice — the thick, resilient kind that survives summer melt — has declined by 40%. First-year ice, thinner and more vulnerable, now dominates the basin.</p>
    <h3>What the sensors see</h3>
    <p>The Arctic is, in some ways, the easiest place on Earth to observe from orbit. Clouds are less persistent than in the tropics. The contrast between ice and water is sharp. The seasonal cycle is pronounced. A satellite with a decent radiometer and a reliable downlink can tell you a great deal about what is happening.</p>
    <blockquote class="art-pull">The Arctic is changing faster than our models predicted. The satellites are the only ones keeping up.</blockquote>
    <p>But it is also, in other ways, one of the hardest. Polar orbits mean short downlink windows. Long winters mean months of darkness where optical sensors are useless. Ice deformation, snow cover, and melt ponds all complicate the retrieval of ice extent and thickness. This is why ORBITAL's Arctic observations fuse multiple sensors — visible, thermal, and SAR — into a single product.</p>
    <figure class="art-bleed"><img src="${IM.arctic}" alt="Arctic sea ice"><figcaption>ORBITAL-01 · Multispectral composite · September 2025</figcaption></figure>
    <h3>What it means</h3>
    <p>The retreat of Arctic sea ice is not a single phenomenon. It is, simultaneously, a physical process (less ice means less reflected sunlight, which means more warming, which means less ice), an ecological disruption (polar bears, seals, the entire food web), a geopolitical event (new shipping routes, new resource access, new military postures), and an economic signal (insurance, shipping, fisheries).</p>
    <p>What satellite observation gives us is not answers to all of these questions. What it gives us is the foundation on which the answers can be built — a continuous, calibrated, trusted record of what is happening to the cryosphere, at a cadence and a resolution that allows decisions to be made on the basis of what is, rather than what was or what might be.</p>
  </article>
  <section class="sec" style="background:var(--bg2)"><div class="wrap"><div style="margin-bottom:50px"><p class="kicker rv">Continue reading</p><h2 class="hl rv" style="max-width:16ch">More <em>insights.</em></h2></div><div class="ins-grid">${INSIGHTS.filter(x=>x.slug!==slug).slice(0,3).map(x=>`<a class="ins-card rv" href="#/article/${x.slug}"><div class="ins-img"><img src="${x.img}"></div><p class="ins-cat">${x.cat}</p><h3 class="ins-title">${x.title}</h3><p class="ins-meta">${x.date} · ${x.read} read</p></a>`).join("")}</div></div></section>`;
}

function contactPage(){
  document.title="Contact — ORBITAL";
  return`
  <section class="contact-hero"><div class="wrap">
    <p class="kicker rv">Contact</p>
    <h1 class="hl lg rv">Tell us what you need to <em>see.</em></h1>
    <p class="sub rv" style="margin-top:30px">Whether you need imagery of a specific region, an analytics pipeline for a use case, or a conversation about whether Earth observation is right for your organization — an ORBITAL specialist will respond within two business days.</p>
    <div class="contact-grid">
      <div class="contact-info">
        <div class="section"><p class="label">General</p><p class="val"><a href="mailto:hello@orbital.systems">hello@orbital.systems</a></p></div>
        <div class="section"><p class="label">Enterprise</p><p class="val"><a href="mailto:enterprise@orbital.systems">enterprise@orbital.systems</a></p></div>
        <div class="section"><p class="label">Press</p><p class="val"><a href="mailto:press@orbital.systems">press@orbital.systems</a></p></div>
        <div class="section"><p class="label">Paris · HQ</p><p class="val">14 Rue de la Paix<br>75002 Paris, France</p></div>
        <div class="section"><p class="label">Mission operations</p><p class="val">24/7 · ops@orbital.systems</p></div>
        <div class="section"><p class="label">System status</p><p class="val"><a href="#/status">status.orbital.systems</a></p></div>
      </div>
      <form class="contact-form" id="contactForm">
        <div class="fld"><label>Name</label><input required></div>
        <div class="fld"><label>Work email</label><input type="email" required></div>
        <div class="fld"><label>Company</label><input required></div>
        <div class="fld"><label>Industry</label><select><option>Government</option><option>Climate &amp; environment</option><option>Agriculture</option><option>Energy</option><option>Infrastructure</option><option>Insurance</option><option>Maritime</option><option>Research</option><option>Other</option></select></div>
        <div class="fld"><label>Region of interest</label><input placeholder="Continent, country, or coordinates"></div>
        <div class="fld"><label>Use case</label><select><option>Monitoring</option><option>Change detection</option><option>Disaster response</option><option>Analytics pipeline</option><option>Other</option></select></div>
        <div class="fld full"><label>Tell us what you need to see</label><textarea placeholder="A few words on your area of interest, your workflow, and what you're hoping ORBITAL can help with."></textarea></div>
        <div class="fld full"><button class="btn magnetic" type="submit">Talk to an orbital specialist ${ARROW}</button></div>
      </form>
    </div>
  </div></section>`;
}

function statusPage(){
  document.title="System Status — ORBITAL";
  const services=[
    {name:"Imagery API",desc:"api.orbital.systems · global",status:"ok",uptime:"99.98%"},
    {name:"Data processing",desc:"L1 → L3 pipeline",status:"ok",uptime:"99.95%"},
    {name:"Mission control",desc:"Fleet operations · Nairobi",status:"ok",uptime:"100%"},
    {name:"Developer portal",desc:"developers.orbital.systems",status:"ok",uptime:"99.99%"},
    {name:"Ground infrastructure",desc:"22 stations · 6 continents",status:"warn",uptime:"99.82%"},
    {name:"Cloud delivery (AWS)",desc:"us-east-1, eu-central-1, ap-southeast-1",status:"ok",uptime:"99.97%"},
    {name:"Cloud delivery (GCP)",desc:"us-central1, europe-west1",status:"ok",uptime:"99.99%"},
    {name:"Webhooks",desc:"Event delivery",status:"ok",uptime:"99.94%"}
  ];
  return`
  <section style="padding:clamp(160px,20vh,220px) 0 clamp(60px,8vw,100px)"><div class="wrap"><p class="kicker rv">ORBITAL System Status</p><h1 class="hl lg rv">All systems <em>operational.</em></h1><p class="sub rv" style="margin-top:30px">Real-time status of the ORBITAL platform. Updated every 60 seconds. Subscribe to status updates at status.orbital.systems.</p>
    <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:20px;margin-top:50px">
      <div style="padding:24px;border:1px solid var(--line)"><p class="label">Uptime · 90d</p><p style="font:600 32px/1 var(--sans);margin-top:12px;letter-spacing:-.02em">99.96%</p></div>
      <div style="padding:24px;border:1px solid var(--line)"><p class="label">Incidents · 90d</p><p style="font:600 32px/1 var(--sans);margin-top:12px;letter-spacing:-.02em">2</p></div>
      <div style="padding:24px;border:1px solid var(--line)"><p class="label">API latency · p95</p><p style="font:600 32px/1 var(--sans);margin-top:12px;letter-spacing:-.02em">184<span style="font-size:16px;color:var(--mut);font-weight:400;margin-left:4px">ms</span></p></div>
      <div style="padding:24px;border:1px solid var(--line)"><p class="label">Last updated</p><p style="font:600 32px/1 var(--mono);margin-top:12px;letter-spacing:-.01em" class="live-clock">—</p></div>
    </div>
  </div></section>
  <section class="sec"><div class="wrap">
    <div class="status-grid">${services.map(s=>`<div class="status-row"><div class="status-name">${s.name}<div class="sub">${s.desc}</div></div><span class="status-uptime">${s.uptime}</span><span class="status-tag ${s.status}">${s.status==="ok"?"Operational":(s.status==="warn"?"Degraded":"Down")}</span></div>`).join("")}</div>
    <p class="mut" style="margin-top:20px;font:400 11px/1 var(--mono);letter-spacing:.1em">Demo status page · Fictional content</p>
  </div></section>`;
}

function securityPage(){
  document.title="Security — ORBITAL";
  return`<section style="padding:clamp(160px,20vh,220px) 0 clamp(100px,14vw,180px)"><div class="wrap-n"><p class="kicker rv">Security &amp; Trust</p><h1 class="hl lg rv">Built for organizations that cannot afford a <em>breach.</em></h1><p class="sub rv" style="margin-top:30px">ORBITAL operates infrastructure on which governments, emergency responders, and critical industries rely. Security is not a feature — it is the foundation of everything we build.</p></div></section>
  <section class="sec"><div class="wrap-n">
    <div style="display:grid;gap:0;border-top:1px solid var(--line)">
      <div style="display:grid;grid-template-columns:1fr 2fr;gap:60px;padding:40px 0;border-bottom:1px solid var(--line)"><div><p class="label">01</p><h3 style="font:600 20px/1.3 var(--sans);margin-top:12px">Encryption</h3></div><p class="sub">All data encrypted in transit (TLS 1.3) and at rest (AES-256). Satellite downlinks encrypted end-to-end. Customer data isolated by cryptographic tenant boundaries.</p></div>
      <div style="display:grid;grid-template-columns:1fr 2fr;gap:60px;padding:40px 0;border-bottom:1px solid var(--line)"><div><p class="label">02</p><h3 style="font:600 20px/1.3 var(--sans);margin-top:12px">Access control</h3></div><p class="sub">Role-based access, SSO/SAML integration, hardware key MFA for all employees. Privileged access to satellite systems requires dual authorization.</p></div>
      <div style="display:grid;grid-template-columns:1fr 2fr;gap:60px;padding:40px 0;border-bottom:1px solid var(--line)"><div><p class="label">03</p><h3 style="font:600 20px/1.3 var(--sans);margin-top:12px">Data isolation</h3></div><p class="sub">Enterprise customers get dedicated infrastructure, dedicated encryption keys, and dedicated ground-station downlink windows. Data never co-mingles.</p></div>
      <div style="display:grid;grid-template-columns:1fr 2fr;gap:60px;padding:40px 0;border-bottom:1px solid var(--line)"><div><p class="label">04</p><h3 style="font:600 20px/1.3 var(--sans);margin-top:12px">Audit logging</h3></div><p class="sub">Every API call, data access, and system change is logged immutably. Customer-visible audit logs for all interactions with their data.</p></div>
      <div style="display:grid;grid-template-columns:1fr 2fr;gap:60px;padding:40px 0;border-bottom:1px solid var(--line)"><div><p class="label">05</p><h3 style="font:600 20px/1.3 var(--sans);margin-top:12px">Infrastructure</h3></div><p class="sub">Ground stations in 22 countries, data centers in four jurisdictions, sovereign data options for regulated industries. Full supply chain verification.</p></div>
      <div style="display:grid;grid-template-columns:1fr 2fr;gap:60px;padding:40px 0"><div><p class="label">06</p><h3 style="font:600 20px/1.3 var(--sans);margin-top:12px">Compliance</h3></div><p class="sub">ISO 27001, SOC 2 Type II, GDPR compliant. Government customers: FedRAMP-equivalent controls. Classified infrastructure available under NDA.</p></div>
    </div>
    <p class="mut" style="margin-top:30px;font:400 11px/1 var(--mono);letter-spacing:.1em">Demo content · Fictional certifications</p>
  </div></section>`;
}

function careersPage(){
  document.title="Careers — ORBITAL";
  const jobs=[
    {title:"Senior Spacecraft Systems Engineer",team:"Spacecraft Engineering",loc:"Paris",type:"Full-time"},
    {title:"Flight Dynamics Engineer",team:"Mission Operations",loc:"Nairobi",type:"Full-time"},
    {title:"ML Engineer · Remote Sensing",team:"AI & Analytics",loc:"Remote (EU)",type:"Full-time"},
    {title:"Geospatial Software Engineer",team:"Data Platforms",loc:"San Francisco",type:"Full-time"},
    {title:"Product Designer · Enterprise",team:"Product",loc:"Paris / Remote",type:"Full-time"},
    {title:"Mission Operations Analyst",team:"Mission Operations",loc:"Nairobi",type:"Full-time"},
    {title:"Technical Writer · API Docs",team:"Product",loc:"Remote",type:"Full-time"},
    {title:"Enterprise Solutions Engineer",team:"Solutions",loc:"Singapore",type:"Full-time"}
  ];
  return`<section style="padding:clamp(160px,20vh,220px) 0 clamp(60px,8vw,100px)"><div class="wrap"><p class="kicker rv">Careers</p><h1 class="hl lg rv">Help build the observation layer for the <em>planet.</em></h1><p class="sub rv" style="margin-top:30px">We're a team of 340+ engineers, scientists, designers, and operators working across four offices and twenty-two ground stations. We hire for craft, for curiosity, and for people who take infrastructure seriously.</p></div></section>
  <section class="sec"><div class="wrap">
    <div style="border-top:1px solid var(--line)">
      ${jobs.map(j=>`<div class="job-row"><div><p class="job-title">${j.title}</p><p class="job-team">${j.team}</p></div><div class="job-loc">${j.loc}</div><div class="job-type">${j.type}</div><div class="job-apply">Apply ${ARROW}</div></div>`).join("")}
    </div>
    <p class="sub rv" style="margin-top:60px">Don't see a role that fits? We're always interested in exceptional engineers, scientists, and operators. Send us a note at <a href="mailto:careers@orbital.systems" style="color:var(--blue)">careers@orbital.systems</a> with a short note on what you'd want to work on.</p>
  </div></section>`;
}

function bindPage(){
  initReveal();
  animateHero();
  initCounters();
  initMagnetic();
  initParallax();
  if($("#earthCanvas")){destroyEarth();initEarth()}
  initCompare();
  initSpectral();
  const cf=$("#contactForm");if(cf)cf.addEventListener("submit",e=>{e.preventDefault();toast("Received · We'll respond within 2 business days");cf.reset()});
  $$(".code-copy").forEach(b=>b.addEventListener("click",()=>toast("Copied to clipboard")));
  $$(".code-tab").forEach(t=>t.addEventListener("click",()=>{$$(".code-tab").forEach(x=>x.classList.remove("on"));t.classList.add("on")}));
  $$(".earth-toggle button").forEach(b=>b.addEventListener("click",()=>{b.parentElement.querySelectorAll("button").forEach(x=>x.classList.remove("on"));b.classList.add("on")}));
  $$(".fleet-item").forEach(f=>f.addEventListener("click",()=>{$$(".fleet-item").forEach(x=>x.classList.remove("on"));f.classList.add("on")}));
  $$(".pd-gal img").forEach(img=>img.addEventListener("click",()=>{const imgs=[...$$(".pd-gal img")].map(i=>i.src);location.hash='#/imagery'}));
  setTimeout(()=>ScrollTrigger.refresh(),100);
}

function renderPage(){
  const h=location.hash.replace(/^#\/?/,"");
  const [a,b]=h.split("/");
  if(!a)main.innerHTML=home();
  else if(a==="platform")main.innerHTML=platformPage();
  else if(a==="constellation")main.innerHTML=constellationPage();
  else if(a==="solutions")main.innerHTML=solutionsPage();
  else if(a==="technology")main.innerHTML=technologyPage();
  else if(a==="data")main.innerHTML=dataPage();
  else if(a==="missions")main.innerHTML=missionsPage();
  else if(a==="company")main.innerHTML=companyPage();
  else if(a==="insights")main.innerHTML=insightsPage();
  else if(a==="article")main.innerHTML=articlePage(b);
  else if(a==="contact")main.innerHTML=contactPage();
  else if(a==="status")main.innerHTML=statusPage();
  else if(a==="security")main.innerHTML=securityPage();
  else if(a==="careers")main.innerHTML=careersPage();
  else main.innerHTML=home();
}

function route(){
  destroyEarth();
  main.style.opacity=0;
  setTimeout(()=>{
    renderPage();
    window.scrollTo(0,0);lenis.scrollTo(0,{immediate:true});
    const h=location.hash.replace(/^#\/?/,"").split("/")[0];
    $$(".nav-links a").forEach(a=>a.classList.toggle("on",a.dataset.n===h));
    const lightPage=!!main.querySelector(".light-hero");
    document.body.classList.toggle("light-page",lightPage);
    main.style.opacity=1;
    bindPage();
  },300);
}

main.style.transition="opacity .4s var(--e2)";
window.addEventListener("hashchange",route);
route();