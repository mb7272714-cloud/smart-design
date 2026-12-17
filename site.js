{
const $=i=>document.getElementById(i), all=s=>document.querySelectorAll(s);
// الأقسام بالترتيب: id, name, order link, what one page is called (one, two, 3-10, 11+, English), columns on desktop / phone
const D=["تصميم واحد","تصميمين","تصميمات","تصميم","designs"], P=["صفحة واحدة","صفحتين","صفحات","صفحة","pages"];
const CATS=[
  ["posters","بوسترات ورول أب","Posters and roll-ups","اطلب بوستر","Order a poster",D,4,2],
  ["flyers","فلايرات","Flyers","اطلب فلاير","Order a flyer",D,5,2],
  ["brochures","بروشورات","Brochures","اطلب بروشور","Order a brochure",["صفحة واحدة","وش وضهر","صفحات","صفحة","sides"],4,1],
  ["cards","كروت وليبل","Cards and labels","اطلب كروت","Order cards",D,4,2],
  ["boxes","علب الأدوية","Medicine boxes","اطلب علبة","Order a box",["صورة واحدة","العلبة والتصميم المفرود","صور","صورة","images"],4,2],
  ["slides","بريزنتيشن","Presentations","اطلب بريزنتيشن","Order a presentation",["شريحة واحدة","شريحتين","شرايح","شريحة","slides"],3,1],
  ["research","أبحاث وتقارير","Papers and reports","اطلب بحث","Order a paper",P,5,2],
  ["video","فيديوهات","Videos","اطلب فيديو","Order a video",["فيديو","فيديوهين","فيديوهات","فيديو","videos"],2,1],
  ["logos","لوجوهات","Logos","اطلب لوجو","Order a logo",D,3,1]
].filter(c=>WORKS.some(w=>w.cat===c[0]));
const phone=matchMedia("(max-width:700px)");
let lang="ar"; try{ if(localStorage.getItem("sd-lang")==="en") lang="en" }catch(e){}
const t=(ar,en)=>lang==="ar"?ar:en;
const num=CONTACT.whatsapp.replace(/\D/g,"");
const wa=m=>num&&"https://wa.me/"+num+"?text="+encodeURIComponent(m);
const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text)e.textContent=text;return e};
const link=(cls,text,href)=>{const a=el("a",cls,text);a.href=href;if(href[0]!=="#"){a.target="_blank";a.rel="noopener"}return a};
const dirOf=s=>/[\u0600-\u06ff]/.test(s)?"rtl":"ltr";
const page=(w,i)=>`img/work/${w.id}/${i}.webp`;
const order=c=>wa(t("السلام عليكم، عايز "+c[3].replace("اطلب","أطلب"),"Hello, I would like to: "+c[4]));
function note(w,u){
  if(w[lang+"Note"]) return w[lang+"Note"];
  if(w.video) return t("فيديو","Video");
  const n=w.pages;
  return lang==="en"?(n===1?"1 "+u[4].slice(0,-1):n+" "+u[4]):n===1?u[0]:n===2?u[1]:n+" "+(n<11?u[2]:u[3]);
}
const works=n=>lang==="en"?n+(n===1?" project":" projects"):n===1?"عمل واحد":n===2?"عملين":n<11?n+" أعمال":n+" عمل";
function pic(src,eager){
  const p=el("span","pic"),m=new Image(); m.alt=""; m.decoding="async"; if(!eager)m.loading="lazy"; m.src=src; p.append(m); return p;
}

/* home: one tile per section */
function home(){
  const g=el("div","tiles");
  g.append(...CATS.map((c,i)=>{
    const a=link("tile","","#"+c[0]), x=el("span","text");
    x.append(el("b","",t(c[1],c[2])),el("small","",works(WORKS.filter(w=>w.cat===c[0]).length)));
    a.append(pic(`img/home/${c[0]}.webp`,i<(phone.matches?4:6)),x); return a;
  }));
  // on narrow screens the tiles sit two by two, so an order tile closes an odd row
  const o=wa(t("السلام عليكم، عايز أطلب تصميم","Hello, I would like to order a design"));
  if(CATS.length%2&&o){const a=link("ask pair","",o);a.append(el("b","",t("تصميمك الجاي هنا","Your design goes here")),el("span","",t("اطلب دلوقتي","Order now")));g.append(a)}
  const box=el("div","wrap home"); box.append(el("h2","",t("أعمالنا","Our work")),g); return [box];
}

/* one section at a time */
function card(w,u,eager){
  const b=el("button","card"+(w.feature?" wide":"")), p=pic(page(w,"cover"),eager), h=el("h3","",w[lang]), m=p.firstChild;
  b.type="button"; h.dir=dirOf(w[lang]);
  m.onerror=()=>{m.onerror=null;m.src=page(w,1)};
  if(w.video) p.insertAdjacentHTML("beforeend",'<svg class="play" viewBox="0 0 68 68" aria-hidden="true"><path d="M27 21v26l21-13z" fill="currentColor"/></svg>');
  b.append(p,h,el("small","",note(w,u))); b.onclick=()=>show(w); return b;
}
function section(c){
  const [k,ar,en,oar,oen,u,big,small]=c, cols=phone.matches?small:big, mine=WORKS.filter(w=>w.cat===k), o=order(c);
  const top=el("div","top"), tw=el("div","wrap"), name=el("div");
  name.append(link("back",t("كل الأقسام","All sections"),"#"),el("h1","",t(ar,en)),el("p","",works(mine.length)));
  tw.append(name); if(o) tw.append(link("btn gold",t(oar,oen),o)); top.append(tw);
  const box=el("div","wrap"), g=el("div","grid "+k); g.style.setProperty("--n",cols);
  g.append(...mine.map((w,i)=>card(w,u,i<cols*(cols>2?1:2))));
  // the last row is always full: an order tile takes whatever is left
  const wide=k==="research"&&phone.matches?0:mine.filter(w=>w.feature).length, left=(mine.length+(cols>1?wide:0))%cols;
  if(left&&o){const a=link("ask","",o);a.style.gridColumn="span "+(cols-left);a.append(el("b","",t("تصميمك الجاي هنا","Your design goes here")),el("span","",t(oar,oen)));g.append(a)}
  const i=CATS.indexOf(c), n=CATS[(i+1)%CATS.length], nx=link("next","","#"+n[0]);
  nx.append(el("span","",t("القسم اللي بعده","Next section")),el("b","",t(n[1],n[2])));
  box.append(g,nx); return [top,box];
}

/* a project: its pages load while scrolling and leave memory once far away */
const view=$("view"), box=$("box");
const see=new IntersectionObserver(es=>es.forEach(({target:m,isIntersecting:on})=>{
  if(on){ if(!m.src) m.src=m.dataset.src }
  else if(m.src&&m.naturalWidth){ m.style.aspectRatio=m.naturalWidth+"/"+m.naturalHeight; m.removeAttribute("src") }
}),{root:view,rootMargin:"900px 0px"});
function show(w){
  $("cap").replaceChildren(Object.assign(el("bdi","",w[lang]),{dir:dirOf(w[lang])}));
  const u=wa(t("السلام عليكم، عايز تصميم زي: ","Hello, I would like a design like: ")+w[lang]); $("like").hidden=!u; if(u)$("like").href=u;
  box.showModal(); history.pushState({view:1},""); document.documentElement.style.overflow="hidden";
  if(w.video){const f=el("video");f.controls=f.playsInline=true;f.preload="metadata";f.poster=page(w,"cover");f.src="video/"+w.id+".mp4";view.replaceChildren(f);f.play().catch(()=>{})}
  else{
    const r={slides:1.78,brochures:1.41,research:.65,flyers:.72,posters:.7}[w.cat]||1.4;
    view.replaceChildren(...Array.from({length:w.pages},(_,i)=>{
      const m=new Image(); m.alt=w[lang]+" "+(i+1); m.decoding="async"; m.style.aspectRatio=r; if(r<1)m.className="tall";
      m.onload=()=>{m.style.aspectRatio=m.naturalWidth+"/"+m.naturalHeight;m.className=m.naturalHeight>m.naturalWidth?"tall":""};
      m.dataset.src=page(w,i+1); see.observe(m); return m;
    }));
  }
  view.scrollTop=0; view.focus({preventScroll:true});
}
function shut(){ see.disconnect(); document.documentElement.style.overflow=""; view.replaceChildren(); if(box.open) box.close() }
$("close").onclick=()=>history.back();
box.oncancel=e=>{e.preventDefault();history.back()};

/* routing: the phone's back button works everywhere */
const spots={}; let now="";
function go(keep){
  const id=location.hash.slice(1), c=CATS.find(c=>c[0]===id);
  if(id==="contact"){ if(!$("work").children.length) $("work").replaceChildren(...home()); $("contact").scrollIntoView(); return }
  now=c?id:"";
  $("top").hidden=!!c; $("work").replaceChildren(...(c?section(c):home()));
  document.title=c?t(c[1],c[2])+" | Smart Design":"Smart Design";
  all("#links a").forEach(a=>{const on=!!c&&a.hash==="#"+id;a.classList.toggle("on",on);if(on){const L=$("links"),x=a.getBoundingClientRect(),y=L.getBoundingClientRect();L.scrollLeft+=x.left+x.width/2-y.left-y.width/2}});
  if(!keep) scrollTo(0,spots[now]&&back?spots[now]:0); back=false;
}
let back=false;
history.scrollRestoration="manual";
addEventListener("click",e=>{const a=e.target.closest('a[href^="#"]');if(a){spots[now]=scrollY;back=a.classList.contains("back")}},true);
addEventListener("popstate",()=>{ if(box.open){shut();return} });
addEventListener("hashchange",()=>go());
phone.onchange=()=>go(true);

function paint(){
  document.documentElement.lang=lang; document.documentElement.dir=t("rtl","ltr");
  all("[data-ar]").forEach(e=>e.textContent=e.dataset[lang]);
  $("lang").textContent=t("English","العربية"); $("lang").lang=t("en","ar");
  const links={whatsapp:wa(t("السلام عليكم، عايز أطلب تصميم","Hello, I would like to order a design")),facebook:CONTACT.facebook,instagram:CONTACT.instagram};
  all("[data-link]").forEach(a=>{const u=links[a.dataset.link];a.hidden=!u;if(u){a.href=u;a.target="_blank";a.rel="noopener"}});
  $("tel").textContent="+"+num; $("insta").textContent=(CONTACT.instagram.match(/instagram\.com\/([^/?]+)/)||[])[1]||"";
  $("links").replaceChildren(...CATS.map(c=>link("",t(c[1],c[2]),"#"+c[0])));
  go(true);
}
$("lang").onclick=()=>{lang=t("en","ar");try{localStorage.setItem("sd-lang",lang)}catch(e){}paint()};
paint();
}
