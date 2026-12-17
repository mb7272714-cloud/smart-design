{
const $=i=>document.getElementById(i), all=s=>document.querySelectorAll(s);
// id, name, order link, what one page is called (one, two, 3-10, 11+, English), cards shown on desktop / phone
const CATS=[
  ["slides","بريزنتيشن","Presentations","اطلب بريزنتيشن","Order a presentation",["شريحة واحدة","شريحتين","شرايح","شريحة","slides"],6,4],
  ["posters","بوسترات ورول أب","Posters and roll-ups","اطلب بوستر","Order a poster",["تصميم واحد","تصميمين","تصميمات","تصميم","designs"],10,6],
  ["brochures","بروشورات","Brochures","اطلب بروشور","Order a brochure",["صفحة واحدة","وش وضهر","صفحات","صفحة","sides"],9,4],
  ["cards","كروت وليبل","Cards and labels","اطلب كروت","Order cards",["تصميم واحد","تصميمين","تصميمات","تصميم","designs"],8,6],
  ["boxes","علب الأدوية","Medicine boxes","اطلب علبة","Order a box",["صورة واحدة","العلبة والتصميم المفرود","صور","صورة","images"],8,6],
  ["research","أبحاث وتقارير","Papers and reports","اطلب بحث","Order a paper",["صفحة واحدة","صفحتين","صفحات","صفحة","pages"],8,6],
  ["brand","فيديو ولوجو","Video and logo","اطلب لوجو","Order a logo",["تصميم واحد","تصميمين","تصميمات","تصميم","designs"],6,4]
];
const phone=matchMedia("(max-width:700px)").matches, opened=new Set();
let lang="ar"; try{ if(localStorage.getItem("sd-lang")==="en") lang="en" }catch(e){}
const t=(ar,en)=>lang==="ar"?ar:en;
const num=CONTACT.whatsapp.replace(/\D/g,"");
const wa=m=>num&&"https://wa.me/"+num+"?text="+encodeURIComponent(m);
const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text)e.textContent=text;return e};
const dirOf=s=>/[\u0600-\u06ff]/.test(s)?"rtl":"ltr";
const page=(w,i)=>`img/work/${w.id}/${i}.webp`;
function note(w,u){
  if(w[lang+"Note"]) return w[lang+"Note"];
  if(w.video) return t("فيديو","Video");
  const n=w.pages;
  return lang==="en"?(n===1?"1 "+u[4].slice(0,-1):n+" "+u[4]):n===1?u[0]:n===2?u[1]:n+" "+(n<11?u[2]:u[3]);
}

function card(w,u,eager){
  const b=el("button","card"+(w.feature?" wide":"")), p=el("span","pic"), m=new Image(), h=el("h3","",w[lang]);
  b.type="button"; h.dir=dirOf(w[lang]); m.alt=""; m.decoding="async"; if(!eager) m.loading="lazy";
  m.onerror=()=>{m.onerror=null;m.src=page(w,1)};
  m.src=page(w,w.feature&&phone?"cover-phone":"cover"); p.append(m);
  if(w.video) p.insertAdjacentHTML("beforeend",'<svg class="play" viewBox="0 0 68 68" aria-hidden="true"><path d="M27 21v26l21-13z" fill="currentColor"/></svg>');
  b.append(p,h,el("small","",note(w,u))); b.onclick=()=>show(w); return b;
}

// the pages load one by one as the visitor scrolls, and are dropped on close
const see=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.src=e.target.dataset.src;see.unobserve(e.target)}}),{root:$("view"),rootMargin:"700px 0px"});
function show(w){
  $("cap").replaceChildren(Object.assign(el("bdi","",w[lang]),{dir:dirOf(w[lang])}));
  const u=wa(t("السلام عليكم، عايز تصميم زي: ","Hello, I would like a design like: ")+w[lang]); $("like").hidden=!u; if(u)$("like").href=u;
  const v=$("view"); $("box").showModal(); document.documentElement.style.overflow="hidden";
  if(w.video){const f=el("video");f.controls=f.playsInline=true;f.preload="metadata";f.poster=page(w,"cover");f.src="video/"+w.id+".mp4";v.replaceChildren(f);f.play().catch(()=>{})}
  else{
    const shape=["slides","brochures"].includes(w.cat)?1.5:w.cat==="research"?.7:1;
    v.replaceChildren(...Array.from({length:w.pages},(_,i)=>{
      const m=new Image(); m.alt=w[lang]+" "+(i+1); m.decoding="async"; m.style.aspectRatio=shape; if(shape<1)m.className="tall";
      m.onload=()=>{m.style.aspectRatio="";m.className=m.naturalHeight>m.naturalWidth?"tall":""};
      m.dataset.src=page(w,i+1); see.observe(m); return m;
    }));
  }
  v.scrollTop=0; v.focus({preventScroll:true});
}

let spy;
function paint(){
  document.documentElement.lang=lang; document.documentElement.dir=t("rtl","ltr");
  all("[data-ar]").forEach(e=>e.textContent=e.dataset[lang]);
  $("lang").textContent=t("English","العربية"); $("lang").lang=t("en","ar");
  const links={whatsapp:wa(t("السلام عليكم، عايز أطلب تصميم","Hello, I would like to order a design")),facebook:CONTACT.facebook,instagram:CONTACT.instagram};
  all("[data-link]").forEach(a=>{const u=links[a.dataset.link];a.hidden=!u;if(u){a.href=u;a.target="_blank";a.rel="noopener"}});
  $("tel").textContent="+"+num; $("insta").textContent=(CONTACT.instagram.match(/instagram\.com\/([^/?]+)/)||[])[1]||"";
  const cats=CATS.filter(c=>WORKS.some(w=>w.cat===c[0]));
  $("links").replaceChildren(...[...cats,["contact","تواصل معانا","Contact"]].map(c=>{const a=el("a","",t(c[1],c[2]));a.href="#"+c[0];return a}));
  $("work").replaceChildren(...cats.map(([k,ar,en,oar,oen,u,big,small],ci)=>{
    const s=el("section",k),box=el("div","wrap"),head=el("div","head"),g=el("div","grid"),mine=WORKS.filter(w=>w.cat===k),rest=mine.filter(w=>!w.feature),max=phone?small:big;
    s.id=k; head.append(el("h2","",t(ar,en)));
    const o=wa(t("السلام عليكم، عايز "+oar.replace("اطلب","أطلب"),"Hello, I would like to: "+oen)); if(o){const a=el("a","",t(oar,oen));a.href=o;a.target="_blank";a.rel="noopener";head.append(a)}
    const some=opened.has(k)?rest:rest.slice(0,max);
    g.append(...some.map((w,i)=>card(w,u,!ci&&i<(phone?1:3))));
    box.append(head,...mine.filter(w=>w.feature).map(w=>card(w,u)),g);
    if(some.length<rest.length){
      const m=el("button","btn more",t("عرض الباقي (","Show the rest (")+(rest.length-max)+")"); m.type="button";
      m.onclick=()=>{opened.add(k);g.append(...rest.slice(max).map(w=>card(w,u)));m.remove();g.children[max].focus({preventScroll:true})}; box.append(m);
    }
    s.append(box); return s;
  }));
  // light up the section the visitor is in
  if(spy) spy.disconnect();
  spy=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;
    all("#links a").forEach(a=>{const on=a.hash==="#"+e.target.id;if(on!==a.classList.contains("on")){a.classList.toggle("on",on);if(on){const L=$("links"),x=a.getBoundingClientRect(),y=L.getBoundingClientRect();L.scrollLeft+=x.left+x.width/2-y.left-y.width/2}}})}),{rootMargin:"-30% 0px -65% 0px"});
  all("section,#contact").forEach(s=>spy.observe(s));
}
$("lang").onclick=()=>{lang=t("en","ar");try{localStorage.setItem("sd-lang",lang)}catch(e){}paint()};
$("close").onclick=()=>$("box").close();
$("box").onclose=()=>{see.disconnect();document.documentElement.style.overflow="";$("view").replaceChildren()};
paint(); if(location.hash.length>1) document.getElementById(location.hash.slice(1))?.scrollIntoView();
}
