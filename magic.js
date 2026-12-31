(()=>{const d=document,root=d.documentElement,q=s=>d.querySelector(s),calm=matchMedia('(prefers-reduced-motion: reduce)'),fine=matchMedia('(hover: hover) and (pointer: fine)');
const get=(s,k)=>{try{return window[s].getItem(k)}catch{return null}},set=(s,k,v)=>{try{window[s].setItem(k,v)}catch{}};
let off=get('localStorage','magic')=='off';const live=()=>!off&&!calm.matches;
const el=(tag,cls,parent,html='')=>{const e=d.createElement(tag);e.className=cls;e.innerHTML=html;parent.append(e);return e};
// Discoveries: every note uses Sakshi's own words from her About text.
const note=el('div','',d.body);note.id='note';note.hidden=true;note.setAttribute('role','status');let t;
const say=m=>{note.textContent=m;note.hidden=false;clearTimeout(t);t=setTimeout(()=>note.hidden=true,6000)};
const fly='<svg viewBox="0 0 30 30" aria-hidden="true"><g class="wing" fill="#d9c3e0" stroke="#96798f"><path d="M15 15C5 0-2 10 8 16C1 22 9 29 15 18C21 29 29 22 22 16C32 10 25 0 15 15Z"/></g><path d="M15 10v13" stroke="#6b5560"/></svg>';
[['.hero','✦','left:6%;top:6%','I love playing with colours, exploring new ideas, and bringing my imagination to life.',''],
['.top>h2',fly,'right:12%;top:-10px','Indian traditional art and culture inspire me the most.',''],
['.about','✿','right:3%;top:40px','I’m a book lover who enjoys reading stories from different countries.',''],
['.contact','✧','left:10%;top:25%','My dream is to pursue an MFA and continue growing as an artist.',''],
['.hero',fly,'right:8%;top:12%','Art is my favourite way of expressing myself.','extra-fx']].forEach(([s,icon,pos,m,c],i)=>{
const b=el('button','fx '+c,q(s),icon);b.style.cssText=pos+`;animation-delay:-${i*2}s`;b.setAttribute('aria-label','A little discovery');b.onclick=()=>say(m);if(icon=='✿')b.onmouseenter=b.onclick});
['.about','.contact'].forEach(s=>[[2,70],[94,30],[88,88]].forEach(([x,y],i)=>{el('span','petal',q(s)).style.cssText=`left:${x}%;top:${y}%;animation-delay:-${i*3}s`}));
addEventListener('keydown',e=>{if(e.key=='Escape')note.hidden=true});
// Signature (a handwriting typeface, not her real signature)
el('p','sign',q('.story'),'Sakshi Singh');
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}}));
const ink=()=>d.querySelectorAll('h2:not(dialog h2),.room h3,.sign').forEach(h=>{if(!h.classList.contains('sign'))h.classList.add('ink');io.observe(h)});
// .top>h2 holds a butterfly, so it is not masked
ink();q('.top>h2').classList.remove('ink');new MutationObserver(ink).observe(q('#rooms'),{childList:true});
// Navigation indicator
const here=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)d.querySelectorAll('nav div a').forEach(a=>a.hash=='#'+e.target.id?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'))}),{rootMargin:'-45% 0px -50%'});
['top','works','about','skills','education','achievements','diary','contact'].forEach(i=>here.observe(d.getElementById(i)));
// Palette sampled from the centre of the artwork photograph
const dl=q('dialog');function palette(){const img=dl.querySelector('figure img'),list=dl.querySelector('dl');if(!img||!list||list.querySelector('.pal'))return;
const run=()=>{if(!img.isConnected||list.querySelector('.pal'))return;try{const c=d.createElement('canvas');c.width=c.height=48;const x=c.getContext('2d',{willReadFrequently:true});
x.drawImage(img,img.naturalWidth*.2,img.naturalHeight*.2,img.naturalWidth*.6,img.naturalHeight*.6,0,0,48,48);const p=x.getImageData(0,0,48,48).data,m={};
for(let i=0;i<p.length;i+=4){const k=(p[i]>>5)+','+(p[i+1]>>5)+','+(p[i+2]>>5),v=m[k]||=[0,0,0,0];v[0]+=p[i];v[1]+=p[i+1];v[2]+=p[i+2];v[3]++}
const pick=[];for(const v of Object.values(m).sort((a,b)=>b[3]-a[3])){const col=[0,1,2].map(j=>v[j]/v[3]|0);if(pick.every(o=>Math.hypot(...col.map((n,j)=>n-o[j]))>60))pick.push(col);if(pick.length==5)break}
el('dt','',list,'Colours in this photograph');el('dd','pal',list,pick.map(c=>`<i style="background:rgb(${c})" title="rgb(${c})"></i>`).join(''))}catch{}};
img.complete?run():img.addEventListener('load',run,{once:true})}
new MutationObserver(palette).observe(dl,{childList:true});palette();
// Fairy dust and gentle magnetism (mouse only)
const cv=el('canvas','',d.body);cv.id='dust';cv.setAttribute('aria-hidden','true');const g=cv.getContext('2d');let P=[],raf=0,last=0,mag;
const size=()=>{cv.width=innerWidth;cv.height=innerHeight};size();addEventListener('resize',size);
const tints=['#d8a7a0','#b9a7d6','#9fbfd4','#d9b56d'];
function tick(){g.clearRect(0,0,cv.width,cv.height);P=P.filter(p=>(p.a-=.022)>0);for(const p of P){p.y+=.35;g.globalAlpha=p.a;g.fillStyle=p.c;g.beginPath();
if(p.star){const r=p.r*3;g.moveTo(p.x,p.y-r);for(const[a,b]of[[r,0],[0,r],[-r,0],[0,-r]])g.quadraticCurveTo(p.x,p.y,p.x+a,p.y+b)}else g.arc(p.x,p.y,p.r,0,7);g.fill()}raf=P.length?requestAnimationFrame(tick):0}
const release=()=>{if(mag)mag.style.translate='';mag=null};
addEventListener('pointermove',e=>{if(e.pointerType!='mouse'||!fine.matches||!live())return release();
const m=e.target.closest?.('.art,.btn,.link');if(m!=mag)release();if(m){mag=m;const r=m.getBoundingClientRect(),f=m.classList.contains('art')?.015:.12;m.style.translate=`${(e.clientX-r.x-r.width/2)*f}px ${(e.clientY-r.y-r.height/2)*f}px`}
const now=performance.now();if(now-last<35||d.hidden)return;last=now;if(P.length<40)P.push({x:e.clientX+Math.random()*10-5,y:e.clientY+Math.random()*10-5,r:1+Math.random()*1.6,a:.85,c:tints[Math.random()*4|0],star:Math.random()<.12});raf||=requestAnimationFrame(tick)});
d.addEventListener('visibilitychange',()=>{if(d.hidden){cancelAnimationFrame(raf);raf=0;P=[];g.clearRect(0,0,cv.width,cv.height)}});
// Entrance, once per visit
if(live()&&!get('sessionStorage','seen')){set('sessionStorage','seen',1);root.classList.add('intro-on');const s=el('button','skip',d.body,'Skip intro'),end=()=>{root.classList.remove('intro-on');s.remove()};s.onclick=end;setTimeout(end,1600);addEventListener('wheel',end,{once:true,passive:true})}
// Visitor switch
const sw=el('button','toggle',q('footer'));const apply=()=>{root.classList.toggle('nomagic',off);sw.textContent=off?'Turn the magic on':'Pause the magic';if(off){P=[];release()}};
sw.onclick=()=>{off=!off;set('localStorage','magic',off?'off':'on');apply()};apply();
})();
