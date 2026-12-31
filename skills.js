// Edit skills here: [title, colour, skills]
(()=>{const S=[
['Painting & Colour Media','#e4dbf5',['Watercolour','Acrylic Painting','Oil Painting','Poster Colour','Oil Pastels']],
['Drawing & Sketching','#d8eaf8',['Pencil Sketching','Charcoal Drawing','Portraiture','Figure Drawing']],
['Traditional Indian Art','#fbdcc8',['Madhubani Painting','Rajasthani Miniature Painting','Indian Folk Art']],
['Sculpture & 3D Art','#d5efe2',['Clay Modelling','Sculpture','Ceramic Art']],
['Decorative & Applied Art','#f8d6e0',['Mural Art','Wall Painting','Printmaking','Creative Craft']],
['Artistic Techniques & Composition','#fcefbd',['Colour Theory','Colour Mixing','Perspective','Proportion','Visual Composition']],
['Creative & Conceptual Skills','#fbd3c9',['Concept Development','Visualisation','Observation','Creative Thinking','Independent Artwork Creation']]];
window.SKILLS=Object.fromEntries(S.map(([t,,l])=>[t,l]));
const sky=document.getElementById('sky'),calm=matchMedia('(prefers-reduced-motion:reduce)');
const shape=['M42 116C16 118 4 100 10 82C2 62 20 46 42 50C42 24 70 8 94 20C112 0 152 6 158 40C182 36 198 56 190 76C202 96 186 118 160 114C142 130 112 128 98 118C82 130 54 128 42 116Z',
'M36 112C10 110 2 84 18 70C12 46 38 32 56 42C66 12 112 6 130 32C154 18 186 38 178 64C200 74 198 110 168 112C154 128 126 126 112 116C92 132 60 128 52 114Z'];
const cloud=(c,i)=>`<svg viewBox="0 0 200 132" aria-hidden="true"><defs><linearGradient id="g${i}" x1="0" y1="0" x2=".3" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".9" stop-color="${c}"/></linearGradient></defs><path d="${shape[i%2]}" fill="url(#g${i%7})" stroke="#fff" stroke-width="2"/></svg>`;
const tone=['#a995d6','#86b4da','#e6a57c','#80bfa3','#dd95ab','#d5b352','#e3998a'];
sky.innerHTML=`<div class="clouds">${S.map(([t,c],i)=>`<button class="cloud c${i+1}" data-i="${i}" aria-expanded="false" aria-controls="rain">${cloud(c,i)}<span>${t}</span></button>`).join('')}</div><div class="rain" id="rain" role="region" aria-live="polite" hidden></div>`
+'<i class="sun" aria-hidden="true"></i><i class="moon" aria-hidden="true"></i>'+[[31,3],[72,1],[2,46],[52,52],[97,44],[40,96]].map(([x,y],i)=>`<i class="star" aria-hidden="true" style="left:${x}%;top:${y}%;animation-delay:-${i*.8}s">✦</i>`).join('');
const list=sky.querySelector('.clouds'),rain=sky.querySelector('.rain'),btns=[...list.children];let cur=-1,play=false;const still=()=>calm.matches||document.documentElement.classList.contains('nomagic');
const open=i=>{const[t,c,l]=S[i],from=btns[i].getBoundingClientRect(),to=sky.getBoundingClientRect();cur=i;
rain.style.cssText=`--c:${c};--k:${tone[i]};--dx:${from.x+from.width/2-to.x-to.width/2}px;--dy:${from.y-to.y}px`;
rain.setAttribute('aria-label',t);
rain.innerHTML=`<button class="shut" aria-label="Close and return to all clouds">×</button><div class="big">${cloud(c,i+7)}<h3 tabindex="-1">${t}</h3>${Array.from({length:12},(_,n)=>`<i class="drip" aria-hidden="true" style="left:${14+n*6.5}%;background:${tone[n%7]};--d:${(n*5%12)*.13}s"></i>`).join('')}</div>
<ul>${l.map((s,n)=>`<li style="--k:${tone[(i+n)%7]};--d:${.35+n*.22}s"><i aria-hidden="true"></i>${s}</li>`).join('')}</ul>
${still()&&!play?'<button class="play">Play the rain</button>':''}<div class="pick">${S.map(([name,col],n)=>`<button data-i="${n}" aria-label="${name}" aria-pressed="${n==i}" style="--c:${col}"></button>`).join('')}</div>`;
rain.classList.toggle('play',play);rain.hidden=false;list.inert=true;sky.classList.add('raining');btns.forEach((b,n)=>b.setAttribute('aria-expanded',n==i));rain.querySelector('h3').focus({preventScroll:true})};
const shut=()=>{if(cur<0)return;rain.hidden=true;list.inert=false;sky.classList.remove('raining');btns[cur].setAttribute('aria-expanded',false);btns[cur].focus({preventScroll:true});cur=-1};
sky.onclick=e=>{const b=e.target.closest('button');if(!b||b.classList.contains('drop'))return;b.classList.contains('play')?(play=true,open(cur)):b.classList.contains('shut')?shut():open(+b.dataset.i)};
sky.onkeydown=e=>{if(e.key=='Escape')shut()};
})();
