{
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const G=window.gsap,ST=window.ScrollTrigger,ok=!!(G&&ST)&&!still;
if(ok)G.registerPlugin(ST);
const k=$('#kopf'),mb=$('#mb'),nv=$('#nav');
if(mb&&nv){
 mb.addEventListener('click',()=>{const o=nv.classList.toggle('o');mb.setAttribute('aria-expanded',o);mb.textContent=o?'Schließen':'Menü'});
 nv.addEventListener('click',e=>{if(e.target.closest('a')&&nv.classList.contains('o')){nv.classList.remove('o');mb.setAttribute('aria-expanded','false');mb.textContent='Menü'}});
}
const io=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}},{rootMargin:'0px 0px -6% 0px'});
$$('.rv').forEach(e=>io.observe(e));
requestAnimationFrame(()=>$$('.hero .rv').forEach((e,i)=>setTimeout(()=>e.classList.add('in'),80+i*90)));
// Kurz gesagt Wort für Wort (nur Startseite)
const a=$('#aussage');let wd=[];
if(a){const tl=[];a.childNodes.forEach(n=>tl.push(n));a.textContent='';
 tl.forEach(n=>{const z=n.nodeType===3?a:a.appendChild(document.createElement(n.nodeName.toLowerCase()==='a'?'a':'b'));if(n.nodeType!==3&&n.getAttribute&&n.getAttribute('href'))z.setAttribute('href',n.getAttribute('href'));n.textContent.split(/(\s+)/).forEach(w=>{if(!w)return;if(/^\s+$/.test(w))z.append(w);else{const s=document.createElement('span');s.className='wd';s.textContent=w;z.append(s)}})});
 wd=$$('#aussage .wd');}
// Prüfplakette
const seg=$('#seg');
if(seg){let g='';for(let i=0;i<12;i++){const w=i*30-90,a1=(w+1.5)*Math.PI/180,a2=(w+28.5)*Math.PI/180;const p=(r,an)=>(100+r*Math.cos(an)).toFixed(1)+' '+(100+r*Math.sin(an)).toFixed(1);g+='<path d="M'+p(62,a1)+' L'+p(92,a1)+' A92 92 0 0 1 '+p(92,a2)+' L'+p(62,a2)+' A62 62 0 0 0 '+p(62,a1)+'Z" fill="'+(i===0?'#E6FF00':(i%2?'#EDECE7':'#F6F5F1'))+'" stroke="#1B1B1A" stroke-width="'+(i===0?1:.6)+'"/>';const m=(w+15)*Math.PI/180;g+='<text x="'+(100+77*Math.cos(m)).toFixed(1)+'" y="'+(100+77*Math.sin(m)+4).toFixed(1)+'" text-anchor="middle" font-family="Archivo,Arial,sans-serif" font-weight="600" font-size="11" fill="#1B1B1A">'+(i+1)+'</text>'}seg.innerHTML=g;}
const kopf=()=>{if(k)k.classList.toggle('s',scrollY>20);if(a&&wd.length){const vh=innerHeight,ar=a.getBoundingClientRect();const pa=still?1:Math.min(1,Math.max(0,(vh*.9-ar.top)/(ar.height+vh*.3)));const n=Math.round(pa*wd.length);wd.forEach((s,i)=>s.classList.toggle('on',i<n))}};
addEventListener('scroll',kopf,{passive:true});addEventListener('resize',kopf);kopf();
if(!ok){$$('.schritt').forEach(s=>s.classList.add('an'))}else{
 $$('[data-sp]').forEach(b=>{const sp=parseFloat(b.dataset.sp);G.fromTo(b,{yPercent:-sp*50},{yPercent:sp*50,ease:'none',scrollTrigger:{trigger:b.parentElement,start:'top bottom',end:'bottom top',scrub:true}})});
 const spur=$('#spur');
 if(spur){const mm=G.matchMedia();
  mm.add('(min-width:901px)',()=>{
   const weite=()=>spur.scrollWidth-innerWidth;
   const tw=G.to(spur,{x:()=>-weite(),ease:'none',scrollTrigger:{trigger:'#ablaufpin',start:'top top',end:()=>'+='+weite(),scrub:.6,pin:true,invalidateOnRefresh:true,onUpdate:s=>G.set('#balken',{scaleX:s.progress})}});
   $$('.schritt').forEach(s=>ST.create({trigger:s,containerAnimation:tw,start:'left 62%',onEnter:()=>s.classList.add('an'),onLeaveBack:()=>s.classList.remove('an')}));
  });
  mm.add('(max-width:900px)',()=>{$$('.schritt').forEach(s=>ST.create({trigger:s,start:'top 78%',onEnter:()=>s.classList.add('an')}))});
 }
 if($('#plakette'))G.fromTo('#plakette',{rotate:-40},{rotate:20,ease:'none',scrollTrigger:{trigger:$('#plakette').closest('section'),start:'top bottom',end:'bottom top',scrub:true}});
 addEventListener('load',()=>ST.refresh());
}
const f=$('#anfrage');
if(f)f.addEventListener('submit',e=>{e.preventDefault();$('#f-ok').hidden=false});
}
