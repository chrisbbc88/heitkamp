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
// Prüfplakette
const seg=$('#seg');
if(seg){let g='';for(let i=0;i<12;i++){const w=i*30-90,a1=(w+1.5)*Math.PI/180,a2=(w+28.5)*Math.PI/180;const p=(r,an)=>(100+r*Math.cos(an)).toFixed(1)+' '+(100+r*Math.sin(an)).toFixed(1);g+='<path d="M'+p(62,a1)+' L'+p(92,a1)+' A92 92 0 0 1 '+p(92,a2)+' L'+p(62,a2)+' A62 62 0 0 0 '+p(62,a1)+'Z" fill="'+(i===0?'#E6FF00':(i%2?'#EDECE7':'#F6F5F1'))+'" stroke="#1B1B1A" stroke-width="'+(i===0?1:.6)+'"/>';const m=(w+15)*Math.PI/180;g+='<text x="'+(100+77*Math.cos(m)).toFixed(1)+'" y="'+(100+77*Math.sin(m)+4).toFixed(1)+'" text-anchor="middle" font-family="Archivo,Arial,sans-serif" font-weight="600" font-size="11" fill="#1B1B1A">'+(i+1)+'</text>'}seg.innerHTML=g;}
const kopf=()=>{if(k)k.classList.toggle('s',scrollY>20)};
addEventListener('scroll',kopf,{passive:true});kopf();
const lauf=$('#lauf');
if(!ok){$$('.st').forEach(s=>s.classList.add('an'));$$('.stufen li').forEach(s=>s.classList.add('an'));if(lauf)lauf.style.transform='none'}else{
 $$('[data-sp]').forEach(b=>{const sp=parseFloat(b.dataset.sp);G.fromTo(b,{yPercent:-sp*50},{yPercent:sp*50,ease:'none',scrollTrigger:{trigger:b.parentElement,start:'top bottom',end:'bottom top',scrub:true}})});
 if(lauf)G.fromTo(lauf,{scaleY:0},{scaleY:1,ease:'none',scrollTrigger:{trigger:'#zeit',start:'top 70%',end:'bottom 60%',scrub:.5}});
 $$('.st').forEach(s=>ST.create({trigger:s,start:'top 66%',onEnter:()=>s.classList.add('an'),onLeaveBack:()=>s.classList.remove('an')}));
 $$('.stufen li').forEach(s=>ST.create({trigger:s,start:'top 80%',onEnter:()=>s.classList.add('an')}));
 if($('#plakette'))G.fromTo('#plakette',{rotate:-30},{rotate:15,ease:'none',scrollTrigger:{trigger:$('#plakette').closest('section'),start:'top bottom',end:'bottom top',scrub:true}});
 addEventListener('load',()=>ST.refresh());
}
const f=$('#anfrage');
if(f)f.addEventListener('submit',e=>{e.preventDefault();$('#f-ok').hidden=false});
}
