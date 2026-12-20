const TREATMENTS=[
 {id:'bbl',desc:'liquid bbl uses hyaluronic acid filler to add curve and volume to the buttocks without surgery, implants or long downtime. most clients return to normal activities the same day.',name:'liquid bbl',cat:'✦ body',price:'$2,800+',img:'assets/bbl500.jpg',color:'#f5693c',title:'curves, no surgery'},
 {id:'botox',desc:'botox relaxes the muscles that cause forehead lines, frown lines and crow’s feet, so skin looks smoother and fresher — never frozen. results appear in a few days and last about 3 to 4 months.',name:'botox',cat:'✦ injectables',price:'$150+',img:'assets/inj2.jpg',color:'#a0325a',title:'full face, natural'},
 {id:'fillers',desc:'dermal fillers restore lost volume in cheeks, lips, chin and jawline, and soften deep folds. the goal is balance: you, looking rested — not a different face.',name:'face fillers',cat:'✦ injectables',price:'$600+',img:'assets/inj3.jpg',color:'#82a0ff',title:'balance, not volume'},
 {id:'morpheus',desc:'morpheus8 combines microneedling with radiofrequency to tighten skin, smooth texture and reduce acne scars on the face and body, with minimal downtime.',name:'morpheus8',cat:'✦ skin',price:'$350+',img:'assets/lift.jpg',color:'#2d7864',title:'tighten + glow'},
 {id:'xerf',desc:'xerf is a non-surgical skin tightening treatment that uses radiofrequency energy to firm the face and neck and improve skin quality over a series of sessions.',name:'xerf',cat:'✦ skin',price:'$2,000',img:'assets/inj4.jpg',color:'#4b69f0',title:'lift without surgery'},
 {id:'hip',desc:'hip dip filler smooths the inward curve at the side of the hips, creating a rounder, more balanced silhouette without surgery.',name:'hip dips',cat:'✦ body',price:'$2,800',img:'assets/hip.jpg',color:'#f5693c',title:'smooth the curve'},
 {id:'facial',desc:'our medical facials deep-clean, exfoliate and hydrate your skin in about 60 minutes. choose anti-age lifting, deep clean, fire & ice or oxygeneo for an instant glow.',name:'facials',cat:'✦ skin',price:'$130+',img:'assets/inj5.jpg',color:'#2d7864',title:'glow in 60 minutes'},
 {id:'headspa',desc:'head spa is a relaxing scalp treatment that deep-cleans, massages and nourishes the scalp and hair — perfect for stress, dryness and dull hair.',name:'head spa',cat:'✦ wellness',price:'$120',img:'assets/res8.jpg',color:'#82a0ff',title:'detox + relax'},
 {id:'iv',desc:'iv therapy delivers fluids, vitamins and antioxidants directly into your bloodstream for hydration, energy and glow. choose from beauty, immunity and nad+ drips.',name:'iv therapy',cat:'✦ wellness',price:'$150+',img:'assets/res9.jpg',color:'#a0325a',title:'glow from within'},
 {id:'laser',desc:'laser hair removal reduces unwanted hair on the face and body over a series of quick sessions, so you can skip shaving and waxing.',name:'laser hair',cat:'✦ laser',price:'$35+',img:'assets/res10.jpg',color:'#4b69f0',title:'silky, head to toe'},
 {id:'prp',desc:'prp uses your own platelet-rich plasma to support skin rejuvenation and hair growth. because it comes from your own blood, it is a natural option many clients prefer.',name:'prp',cat:'✦ regenerative',price:'$400+',img:'assets/res11.jpg',color:'#2d7864',title:'your plasma, working'},
 {id:'body',desc:'body filler adds shape and definition to shoulders, biceps, calves and other areas using hyaluronic acid — no implants, no surgery.',name:'body filler',cat:'✦ body',price:'$1,800+',img:'assets/bbl400.jpg',color:'#f5693c',title:'shoulders, biceps, calves'},
 {id:'peel',desc:'chemical peels gently resurface the skin to improve tone, texture, dark spots and fine lines, revealing fresher skin underneath.',name:'peels',cat:'✦ skin',price:'$120+',img:'assets/res14.jpg',color:'#82a0ff',title:'fresh skin, fast'},
 {id:'contour',desc:'icoone and endosphera body contouring treatments help smooth cellulite, support lymphatic drainage and improve skin firmness without downtime.',name:'contouring',cat:'✦ body',price:'$140+',img:'assets/res15.jpg',color:'#a0325a',title:'icoone + endosphera'},
 {id:'teeth',desc:'professional teeth whitening brightens your smile in a single visit, safely and evenly — a simple finishing touch before events and photos.',name:'teeth whitening',cat:'✦ wellness',price:'$250',img:'assets/res16.jpg',color:'#4b69f0',title:'bright in one visit'}
];
const FACES=['assets/team18.jpg','assets/team19.jpg','assets/team26.jpg','assets/team27.jpg','assets/team28.jpg','assets/team29.jpg','assets/team30.jpg','assets/inj12.jpg','assets/inj13.jpg','assets/res17.jpg','assets/inj2.jpg','assets/inj3.jpg','assets/inj4.jpg','assets/inj5.jpg','assets/res8.jpg','assets/res9.jpg','assets/res10.jpg','assets/res11.jpg','assets/res14.jpg','assets/res15.jpg','assets/res16.jpg','assets/lift.jpg','assets/inna2.jpg'];
const BRANDS=['sculptra','radiesse','morpheus8','xerf','ultra lasemd','lumecca ipl','icoone','endosphera','emsella','oxygeneo'];

window.addEventListener('load',()=>setTimeout(()=>document.getElementById('loader')?.classList.add('done'),500));
setTimeout(()=>document.getElementById('loader')?.classList.add('done'),2600);

/* cursor pill */
const cur=document.getElementById('cursor');
if(cur&&matchMedia('(pointer:fine)').matches){
  addEventListener('mousemove',e=>{cur.style.left=e.clientX+'px';cur.style.top=e.clientY+'px';cur.style.opacity=1});
  document.addEventListener('mouseover',e=>{
    const hero=e.target.closest('.hero-panel');
    const el=e.target.closest('a,button,.card,.gcard');
    if(hero&&!el){cur.textContent='book now';cur.classList.add('star')}
    else{cur.classList.remove('star');cur.textContent=el?(el.dataset.cursor||(el.classList.contains('card')?'drag':'click')):'click'}
  });
}

/* deck */
const deck=document.getElementById('deck');
if(deck){
  let order=TREATMENTS.map((_,i)=>i);
  TREATMENTS.forEach((t,i)=>{
    const d=document.createElement('div');d.className='card';d.dataset.cursor='drag';d.dataset.i=i;
    d.innerHTML=`<img src="${t.img}" alt="${t.name} at IC Med Spa"><svg class="sticker-card" viewBox="0 0 100 100"><path d="M50 2 L60 40 L98 50 L60 60 L50 98 L40 60 L2 50 L40 40Z" fill="${t.color}" stroke="#000" stroke-width="4"/></svg><span class="badge">${t.cat}</span><span class="price">${t.price}</span><span class="client" style="background:${t.color}">${t.name}</span>`;
    deck.appendChild(d);
  });
  const cards=[...deck.children];
  function layout(){
    cards.forEach(c=>{
      const pos=order.indexOf(+c.dataset.i);
      const rot=[0,-8,7,-14,12,-5,16][pos%7]||0;
      c.style.zIndex=100-pos;
      c.style.transform=`translateX(${pos===0?0:(pos%2?34:-34)*Math.min(pos,3)}px) rotate(${pos===0?0:rot}deg) scale(${1-Math.min(pos,5)*.012})`;c.style.transition='transform .55s cubic-bezier(.22,1,.36,1)';
      c.style.pointerEvents=pos===0?'auto':'none';
    });
    const t=TREATMENTS[order[0]];
    document.getElementById('deckTitle').textContent=t.title;
  }
  layout();
  let sx=0,dx=0,drag=false;
  deck.addEventListener('pointerdown',e=>{drag=true;sx=e.clientX;dx=0;deck.setPointerCapture(e.pointerId)});
  deck.addEventListener('pointermove',e=>{
    if(!drag)return;dx=e.clientX-sx;
    const front=cards[order[0]];
    front.style.transform=`translateX(${dx}px) rotate(${dx/28}deg)`;
  });
  const end=()=>{
    if(!drag)return;drag=false;
    if(Math.abs(dx)>90){order.push(order.shift())}
    dx=0;layout();
  };
  deck.addEventListener('pointerup',end);deck.addEventListener('pointercancel',end);
  deck.addEventListener('click',e=>{if(Math.abs(dx)<6&&e.target.closest('.card'))location.href='treatment.html?t='+TREATMENTS[order[0]].id});
}

/* faces auto-swap */
const faces=document.getElementById('faces');
if(faces){
  let set=0;
  for(let i=0;i<14;i++){
    const f=document.createElement('div');f.className='face';
    f.innerHTML=`<img src="${FACES[i]}" alt="IC Med Spa client result">`;
    faces.appendChild(f);
  }
  setInterval(()=>{
    set=(set+14)%FACES.length;
    faces.querySelectorAll('.face img').forEach((img,i)=>{
      img.style.opacity=0;
      setTimeout(()=>{img.src=FACES[(set+i)%FACES.length];img.style.opacity=1},350);
    });
  },4600);
}

/* logo marquee */
[['mq1',0],['mq2',5]].forEach(([id,off])=>{
  const el=document.getElementById(id);if(!el)return;
  const items=[...BRANDS.slice(off),...BRANDS.slice(0,off)];
  el.innerHTML=[...items,...items].map(b=>`<div class="tile">${b}</div>`).join('');
});

/* treatments grid */
const grid=document.getElementById('grid');
if(grid){
  grid.innerHTML=TREATMENTS.map(t=>`
   <a class="gcard" id="${t.id}" href="treatment.html?t=${t.id}" data-cursor="click">
     <img src="${t.img}" alt="${t.name} at IC Med Spa"><span class="badge">${t.cat}</span>
     <span class="cap"><span class="pill" style="background:${t.color}">${t.name}</span><h3>${t.title}</h3><div class="pr">${t.price}</div></span>
   </a>`).join('');
}

/* credits */
document.getElementById('creditsBtn')?.addEventListener('click',()=>document.getElementById('creditsPanel').classList.toggle('open'));

/* motion: lenis + gsap */
if(window.gsap&&window.ScrollTrigger){
  gsap.registerPlugin(ScrollTrigger);
  if(window.Lenis){
    const lenis=new Lenis({lerp:.09});
    lenis.on('scroll',ScrollTrigger.update);
    gsap.ticker.add(t=>lenis.raf(t*1000));
    gsap.ticker.lagSmoothing(0);
  }
  const line=document.getElementById('maniLine'); if(line){line.innerHTML=[...line.textContent].map(c=>`<span class="ch">${c===' '?'&nbsp;':c}</span>`).join('')}
  document.querySelectorAll('.reveal').forEach(el=>{
    gsap.to(el,{opacity:1,y:0,rotate:0,duration:.9,ease:'power3.out',
      scrollTrigger:{trigger:el,start:'top 88%'}});
  });
  gsap.utils.toArray('.collage figure').forEach((f,i)=>{
    gsap.from(f,{y:90,rotate:i%2?9:-9,opacity:0,duration:1,ease:'power3.out',
      scrollTrigger:{trigger:'.collage',start:'top 80%'}});
  });
  gsap.utils.toArray('.svc').forEach((s,i)=>{
    gsap.from(s,{y:120,opacity:0,duration:.9,delay:i*.09,ease:'power3.out',
      scrollTrigger:{trigger:'.svc-row',start:'top 85%'}});
  });
}else{
  document.querySelectorAll('.reveal').forEach(el=>{el.style.opacity=1;el.style.transform='none'});
}

/* logo contrast over cream sections */
const logo=document.querySelector('.logo');
const creamSecs=[...document.querySelectorAll('.deck-sec,.team,.tapes,.grid,.more')];
function logoTheme(){const dark=creamSecs.some(s=>{const r=s.getBoundingClientRect();return r.top<50&&r.bottom>50});logo.style.color=dark?'#fff':'#000';document.body.classList.toggle('on-dark',dark)}
addEventListener('scroll',logoTheme,{passive:true});setInterval(logoTheme,250);logoTheme();

/* v2: dim, wipe, hero slideshow, parallax */
const navLeft=document.querySelector('.nav-left');
if(navLeft){navLeft.addEventListener('mouseenter',()=>document.body.classList.add('dimmed'));
navLeft.addEventListener('mouseleave',()=>document.body.classList.remove('dimmed'))}
document.querySelectorAll('a[href$=".html"],a[href*=".html?"],a[href*=".html#"]').forEach(a=>{
  a.addEventListener('click',e=>{
    if(e.metaKey||e.ctrlKey)return;e.preventDefault();
    const w=document.getElementById('wipe');
    if(window.gsap&&w){gsap.to(w,{x:'115%',rotate:4,duration:.65,ease:'power3.inOut',onComplete:()=>location.href=a.href})}
    else location.href=a.href;
  });
});
const slides=[...document.querySelectorAll('.hero-slides img')];
if(slides.length){
  let si=0,playing=true;
  const timer=setInterval(()=>{if(!playing)return;slides[si].classList.remove('on');si=(si+1)%slides.length;slides[si].classList.add('on')},3600);
  document.getElementById('heroPause')?.addEventListener('click',e=>{playing=!playing;e.target.textContent=playing?'❚❚':'▶'});
  document.getElementById('heroFull')?.addEventListener('click',()=>document.querySelector('.hero-panel')?.requestFullscreen?.());
  if(window.gsap)gsap.from('.hero h1',{y:90,opacity:0,duration:1.1,delay:.9,ease:'power3.out'});
}
if(window.gsap&&window.ScrollTrigger){
  gsap.utils.toArray('.blob,.blob2,.deck-blob,.sticker,.pill-label').forEach((el,i)=>{
    gsap.to(el,{y:i%2?-70:70,ease:'none',scrollTrigger:{trigger:el.closest('section')||el,start:'top bottom',end:'bottom top',scrub:true}});
  });
  gsap.utils.toArray('.collage figure').forEach((f,i)=>{
    gsap.to(f,{y:(i-1.5)*-46,ease:'none',scrollTrigger:{trigger:'.collage',start:'top bottom',end:'bottom top',scrub:true}});
  });
  gsap.utils.toArray('.agency h2,.team h2,.services h2,.logos h2').forEach(h=>{
    gsap.from(h,{y:80,rotate:1.5,opacity:0,duration:1,ease:'power3.out',scrollTrigger:{trigger:h,start:'top 88%'}});
  });
}

/* v3: services spread on scroll (recording) */
if(window.gsap&&window.ScrollTrigger){
  const svcs=gsap.utils.toArray('.svc');
  if(svcs.length&&innerWidth>900){
    svcs.forEach((s,i)=>{
      gsap.fromTo(s,{x:(2-i)*150,rotate:(i-2)*3},{x:0,rotate:[-4,3,-2,4,-3][i],ease:'none',
        scrollTrigger:{trigger:'.services',start:'top 75%',end:'top 15%',scrub:true}});
    });
  }
  gsap.utils.toArray('.txt-sticker').forEach((el,i)=>{
    gsap.to(el,{rotate:i%2?8:-8,y:-26,ease:'none',scrollTrigger:{trigger:el,start:'top bottom',end:'bottom top',scrub:true}});
  });
}

/* ===== v6 systems learned from reference codebase, own code ===== */
document.querySelectorAll('[data-count-display]').forEach(el=>el.textContent=FACES.length+26);
/* loader scribble draw */
(()=>{const p=document.getElementById('scribblePath');if(!p)return;
 const L=p.getTotalLength();p.style.strokeDasharray=L;p.style.strokeDashoffset=L;
 p.animate([{strokeDashoffset:L},{strokeDashoffset:0}],{duration:1400,easing:'cubic-bezier(.65,0,.35,1)',fill:'forwards'});})();
/* page leave title */
(()=>{const t=document.title;document.addEventListener('visibilitychange',()=>document.title=document.hidden?'come back gorgeous ✦':t)})();
/* cursor lerp */
if(cur&&matchMedia('(pointer:fine)').matches){
  let mx=innerWidth/2,my=innerHeight/2,cx=mx,cy=my;
  addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY});
  (function tick(){cx+=(mx-cx)*.15;cy+=(my-cy)*.15;cur.style.left=cx+'px';cur.style.top=cy+'px';requestAnimationFrame(tick)})();
}
if(window.gsap&&window.ScrollTrigger){
  /* manifesto MWG11-style: 300svh sticky, xPercent 50 -> -100, letters elastic settle */
  const line=document.getElementById('maniLine');
  if(line){
    const tween=gsap.fromTo(line,{xPercent:38},{xPercent:-72,ease:'none',
      scrollTrigger:{trigger:'.manifesto',start:'top top',end:'bottom bottom',scrub:.5}});
    line.querySelectorAll('.ch').forEach(ch=>{
      gsap.from(ch,{yPercent:gsap.utils.random(-250,250),rotation:gsap.utils.random(-30,30),ease:'elastic.out(1.2,1)',
        scrollTrigger:{trigger:ch,containerAnimation:tween,start:'left 95%',end:'left 35%',scrub:.5}});
    });
    gsap.utils.toArray('.manifesto .txt-sticker').forEach(st=>{
      gsap.from(st,{scale:0,yPercent:gsap.utils.random(-200,200),rotation:gsap.utils.random(-30,30),ease:'elastic.out(1.2,1)',
        scrollTrigger:{trigger:'.manifesto',start:'top 60%',end:'top -40%',scrub:.5}});
    });
  }
  /* sticker + draw scroll animations */
  gsap.utils.toArray('.txt-sticker,.pill-label,.svc-sticker,.foot-sticker').forEach(el=>{
    gsap.from(el,{scale:0,rotation:gsap.utils.random(-24,24),ease:'elastic.out(1,0.6)',duration:.9,
      scrollTrigger:{trigger:el,start:'top 92%',toggleActions:'play none none reset'}});
  });
  gsap.utils.toArray('.ellipse path,.team h2 svg path').forEach(p=>{
    const L=p.getTotalLength?p.getTotalLength():300;
    gsap.fromTo(p,{strokeDasharray:L,strokeDashoffset:L},{strokeDashoffset:0,duration:.9,ease:'power2.out',
      scrollTrigger:{trigger:p,start:'top 90%',toggleActions:'play none none reset'}});
  });
  /* momentum hover: pointer velocity torque on collage + service cards */
  if(matchMedia('(hover:hover) and (pointer:fine)').matches){
    document.querySelectorAll('.collage figure,.svc,.face').forEach(el=>{
      let lastX=0,lastY=0;
      el.addEventListener('mousemove',e=>{
        const vx=e.clientX-lastX,vy=e.clientY-lastY;lastX=e.clientX;lastY=e.clientY;
        const r=el.getBoundingClientRect();
        const torque=((e.clientX-(r.left+r.width/2))*vy-(e.clientY-(r.top+r.height/2))*vx)/900;
        gsap.to(el,{x:'+='+gsap.utils.clamp(-26,26,vx*.6),y:'+='+gsap.utils.clamp(-20,20,vy*.5),
          rotation:'+='+gsap.utils.clamp(-7,7,torque),duration:.7,ease:'power3.out',overwrite:'auto',
          onComplete:()=>gsap.to(el,{x:0,y:0,duration:.9,ease:'elastic.out(1,0.5)'})});
      });
    });
  }
  /* marquee velocity + direction invert */
  let lastScroll=scrollY;
  addEventListener('scroll',()=>{
    const d=scrollY-lastScroll;lastScroll=scrollY;
    document.querySelectorAll('.marq-col,.tape').forEach(el=>{
      el.style.animationDirection=d<0?'reverse':'normal';
      el.style.animationDuration=(Math.abs(d)>28?'9s':'');
    });
  },{passive:true});
}

/* v8 mobile animations */
if(window.gsap&&window.ScrollTrigger&&innerWidth<=900){
  gsap.utils.toArray('.svc').forEach((s,i)=>{
    gsap.from(s,{y:90,rotation:i%2?5:-5,opacity:0,duration:.85,ease:'elastic.out(1,0.7)',
      scrollTrigger:{trigger:s,start:'top 92%',toggleActions:'play none none reset'}});
  });
  gsap.utils.toArray('.face').forEach((f,i)=>{
    gsap.from(f,{y:60,rotation:i%2?4:-4,opacity:0,duration:.8,ease:'power3.out',
      scrollTrigger:{trigger:f,start:'top 94%',toggleActions:'play none none reset'}});
  });
  gsap.utils.toArray('.gcard').forEach((c,i)=>{
    gsap.from(c,{y:70,rotation:i%2?3:-3,opacity:0,duration:.8,ease:'power3.out',
      scrollTrigger:{trigger:c,start:'top 94%',toggleActions:'play none none reset'}});
  });
}
