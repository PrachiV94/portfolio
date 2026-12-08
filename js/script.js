/* ================= CONFIG — edit your details here ================= */
const CONFIG = {
  email: "prachiverma0194@gmail.com",
  phone: "+917566619796",
  phoneDisplay: "+91 75666 19796",
  linkedin: "https://www.linkedin.com/in/prachi-verma-6636631b8/",
  github: "",   // <-- paste your GitHub profile link here, e.g. "https://github.com/your-username"
  roles: ["Senior Web Developer","WordPress Engineer","React.js & Next.js Developer","WooCommerce Specialist","Headless CMS Builder"]
};
/* ================================================================== */

const SKILLS = {
  core:["JavaScript (ES6+)","TypeScript","PHP 8+","HTML5","CSS3 / SASS","MySQL"],
  wp:["Custom Themes","Custom Plugins","Hooks & Filters API","WP REST API","Headless WordPress","WooCommerce","ACF Pro","Elementor Pro","WPBakery"],
  fe:["React.js","Next.js","Redux Toolkit","Tailwind CSS","Material UI","Ant Design","Bootstrap","Storybook","Figma to Code"],
  api:["GraphQL","WPGraphQL","RESTful APIs","Firebase Auth","Firestore","Cloud Functions","OAuth"],
  ops:["Git & GitHub","Vite","Webpack","Postman","Vercel","Netlify","AWS","DigitalOcean","cPanel","Linux Hardening","Redis Caching","Core Web Vitals","Technical SEO"]
};

// Links
const ghUser = CONFIG.github ? CONFIG.github.replace(/\/$/,"").split("/").pop() : "";
const vals = {email:CONFIG.email, phoneDisplay:CONFIG.phoneDisplay, githubDisplay: ghUser ? "github.com/"+ghUser : ""};
document.querySelectorAll("[data-text]").forEach(el=>el.textContent = vals[el.dataset.text]||"");
const hrefs = {
  email:"mailto:"+CONFIG.email,
  phone:"tel:"+CONFIG.phone,
  linkedin:CONFIG.linkedin,
  github:CONFIG.github,
  whatsapp:"https://wa.me/"+CONFIG.phone.replace(/\D/g,"")
};
document.querySelectorAll("[data-link]").forEach(el=>{
  const h = hrefs[el.dataset.link];
  if(!h){ el.style.display="none"; } else { el.href = h; }
});

// Copy buttons
const toast = document.getElementById("toast");
function showToast(t){toast.textContent=t;toast.classList.add("show");clearTimeout(showToast.t);showToast.t=setTimeout(()=>toast.classList.remove("show"),1800);}
document.querySelectorAll("[data-copy]").forEach(b=>b.addEventListener("click",e=>{
  e.preventDefault();e.stopPropagation();
  const v = vals[b.dataset.copy];
  const done=()=>showToast("Copied: "+v);
  if(navigator.clipboard){navigator.clipboard.writeText(v).then(done).catch(()=>fallback(v,done));}else fallback(v,done);
}));
function fallback(v,cb){const t=document.createElement("textarea");t.value=v;document.body.appendChild(t);t.select();try{document.execCommand("copy");}catch(e){}t.remove();cb();}

// Skills
const cloud = document.getElementById("skillCloud");
Object.entries(SKILLS).forEach(([cat,list])=>list.forEach(s=>{
  const c=document.createElement("span");c.className="chip";c.dataset.cat=cat;c.textContent=s;cloud.appendChild(c);
}));
document.getElementById("tabs").addEventListener("click",e=>{
  const t=e.target.closest(".tab"); if(!t) return;
  document.querySelectorAll(".tab").forEach(x=>x.classList.toggle("active",x===t));
  const f=t.dataset.f;
  cloud.querySelectorAll(".chip").forEach(c=>c.classList.toggle("hide", f!=="all" && c.dataset.cat!==f));
});

// Typed roles
(function(){
  const el=document.getElementById("typed"); let i=0,j=0,del=false;
  function tick(){
    const w=CONFIG.roles[i];
    el.textContent = w.slice(0,j);
    if(!del && j<w.length){j++;setTimeout(tick,65);}
    else if(!del){del=true;setTimeout(tick,1600);}
    else if(j>0){j--;setTimeout(tick,32);}
    else {del=false;i=(i+1)%CONFIG.roles.length;setTimeout(tick,300);}
  }
  tick();
})();

// Nav: scrolled state, active link, mobile menu
const nav=document.getElementById("nav"), links=document.getElementById("navLinks"), burger=document.getElementById("burger"), toTop=document.getElementById("toTop");
burger.addEventListener("click",()=>links.classList.toggle("open"));
links.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>links.classList.remove("open")));
const secs=[...document.querySelectorAll("header[id],section[id]")];
function onScroll(){
  const y=window.scrollY;
  nav.classList.toggle("scrolled",y>20);
  toTop.classList.toggle("show",y>700);
  let cur=secs[0].id;
  secs.forEach(s=>{ if(s.offsetTop-140<=y) cur=s.id; });
  if(window.innerHeight+y>=document.body.scrollHeight-4) cur=secs[secs.length-1].id;
  links.querySelectorAll("a").forEach(a=>a.classList.toggle("active",a.getAttribute("href")==="#"+cur));
}
window.addEventListener("scroll",onScroll,{passive:true}); onScroll();
toTop.addEventListener("click",()=>window.scrollTo({top:0,behavior:"smooth"}));

// Reveal + counters
const io=new IntersectionObserver(es=>es.forEach(e=>{
  if(!e.isIntersecting) return;
  e.target.classList.add("in");
  e.target.querySelectorAll("[data-count]").forEach(n=>{
    const end=+n.dataset.count, t0=performance.now(), d=1400;
    (function step(t){const p=Math.min((t-t0)/d,1);n.textContent=Math.round(end*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(step);})(t0);
  });
  io.unobserve(e.target);
}),{threshold:.12});
document.querySelectorAll(".reveal").forEach(el=>io.observe(el));

// Contact form
const form=document.getElementById("contactForm");
function validate(){
  let ok=true;
  const chk=(id,cond)=>{const f=document.getElementById(id).closest(".field");f.classList.toggle("invalid",!cond);if(!cond)ok=false;};
  const n=document.getElementById("fname").value.trim(), em=document.getElementById("femail").value.trim(), m=document.getElementById("fmsg").value.trim();
  chk("fname",n.length>1); chk("femail",/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)); chk("fmsg",m.length>4);
  return ok?{n,em,m,t:document.getElementById("ftype").value}:null;
}
form.addEventListener("submit",e=>{
  e.preventDefault(); const d=validate(); if(!d) return;
  const subject=`${d.t} — enquiry from ${d.n}`;
  const body=`Hi Prachi,\n\n${d.m}\n\n— ${d.n}\n${d.em}`;
  window.location.href=`mailto:${CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  showToast("Opening your email app…");
});
document.getElementById("waSend").addEventListener("click",()=>{
  const d=validate(); if(!d) return;
  const txt=`Hi Prachi, I'm ${d.n} (${d.em}).\nRegarding: ${d.t}\n\n${d.m}`;
  window.open(`https://wa.me/${CONFIG.phone.replace(/\D/g,"")}?text=${encodeURIComponent(txt)}`,"_blank");
});
form.querySelectorAll("input,textarea").forEach(i=>i.addEventListener("input",()=>i.closest(".field").classList.remove("invalid")));

document.getElementById("year").textContent=new Date().getFullYear();
