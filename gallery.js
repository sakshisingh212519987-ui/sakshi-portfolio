// One room, many exhibitions. Categories come from works.js; new ones appear automatically.
(()=>{const host=document.getElementById('gallery'),cats=[...new Set(WORKS.map(w=>w.cat))],inCat=c=>WORKS.filter(w=>w.cat==c);
// wall colour, hang style
const look={'Miniature':['#f3e6e2','mini'],'Pichwai':['#e7ede4','arch'],'Folk styles':['#f4ecdd','folk'],'Wash':['#e6edf2','paper'],'Acrylic and poster':['#ece8f1','frame'],'Murals and glass':['#e9e9e6','glass']},style=c=>look[c]||['#efece6','frame'];
host.innerHTML=`<div class="g-nav" role="group" aria-label="Choose a collection">${cats.map(c=>{const[k]=inCat(c)[0].images[0];return`<button data-cat="${c}" aria-pressed="false"><span><img src="img/${k}-s.jpg" alt="" loading="lazy"></span>${c}</button>`}).join('')}</div>
<div class="g-room"><div class="g-magic" aria-hidden="true"></div><div class="g-label" aria-live="polite"></div><div class="g-wall" id="rooms"></div><p class="g-hint">Swipe along the wall</p></div>`;
const room=host.querySelector('.g-room'),wall=host.querySelector('.g-wall'),label=host.querySelector('.g-label'),magic=host.querySelector('.g-magic');let cur,timer,clear;
const still=()=>matchMedia('(prefers-reduced-motion:reduce)').matches||document.documentElement.classList.contains('nomagic');
const piece=(w,n)=>{const[k,W,H]=w.images[0];return`<button class="art g-piece" data-id="${w.id}" style="--n:${n}"><span class="g-mount"><img src="img/${k}-s.jpg" srcset="img/${k}-s.jpg ${W}w,img/${k}.jpg ${W*2}w" sizes="(max-width:760px) 80vw,33vw" width="${W}" height="${H}" alt="${w.title}" style="--r:${(W/H).toFixed(3)}"></span><span class="g-cap"><strong>${w.title}</strong><small>${[w.note||w.medium,w.size].filter(Boolean).join(', ')||w.cat}</small></span></button>`};
const hang=c=>{const works=inCat(c),[tint,kind]=style(c);room.style.setProperty('--wall',tint);wall.className='g-wall '+kind;wall.innerHTML=works.map(piece).join('');wall.scrollLeft=0;
label.innerHTML=`<h3>${c}</h3><span>${works.length} ${works.length==1?'work':'works'}</span>`};
const show=c=>{if(c==cur)return;const first=!cur;cur=c;list=inCat(c);
host.querySelectorAll('.g-nav button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.cat==c));
clearTimeout(timer);clearTimeout(clear);magic.innerHTML='';
if(first||still()){room.classList.remove('leaving');hang(c);return}
room.classList.add('leaving');
magic.innerHTML=Array.from({length:18},(_,n)=>`<i style="left:${3+n*5.4}%;--d:${(n*7%18)*.04}s;--c:${['#c3b1e1','#a9cbe8','#f1bfa3','#a9d8c3','#ecb3c3','#e6cc7a'][n%6]}"></i>`).join('');
timer=setTimeout(()=>{hang(c);room.classList.remove('leaving')},320);clear=setTimeout(()=>magic.innerHTML='',2000)};
host.querySelector('.g-nav').onclick=e=>{const b=e.target.closest('button');if(b)show(b.dataset.cat)};
const linked=WORKS.find(w=>'#w-'+w.id==location.hash);show(linked?linked.cat:cats[0]);
})();
