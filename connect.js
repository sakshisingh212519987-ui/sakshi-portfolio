(()=>{const $=(s,r=document)=>r.querySelector(s),L=window.LINKS,work=id=>WORKS.find(w=>w.id==id),mem=id=>DIARY.find(m=>m.id==id);
const el=(tag,cls,parent,html='')=>{const e=document.createElement(tag);e.className=cls;e.innerHTML=html;parent&&parent.append(e);return e};
const clouds=()=>[...document.querySelectorAll('.cloud')],go=id=>{location.hash=id;$('#'+id).scrollIntoView()};
// A skill tag opens its cloud; a category name works too
const openSkill=name=>{let i=clouds().findIndex(c=>c.textContent.trim()==name);if(i<0){const src=Object.entries(SKILLS).find(([,l])=>l.includes(name));i=clouds().findIndex(c=>c.textContent.trim()==src?.[0])}
document.querySelectorAll('dialog[open]').forEach(d=>d.close());location.replace('#skills');$('#skills').scrollIntoView();clouds()[i]?.click()};
const tags=(names,parent,title)=>{if(!names.length)return;const box=el('div','tags',parent,`<span>${title}</span>`);names.forEach(n=>el('button','tag',box,n).onclick=()=>openSkill(n))};
// Contextual collection for one skill
const ctx=el('dialog','context',document.body);ctx.setAttribute('aria-labelledby','ctx-title');
const tile=id=>{const w=work(id),m=!w&&mem(id);if(!w&&!m)return'';const src=w?`img/${w.images[0][0]}-s.jpg`:m.thumbnail,name=w?w.title:m.type=='video'?'Watch: '+m.alt:m.alt;
return`<button ${w?`data-id="${id}"`:`data-mem="${id}"`}><img src="${src}" alt="" loading="lazy"><em>${name}</em></button>`};
const openContext=name=>{ctx.innerHTML=`<button class="shut" aria-label="Close">×</button><p class="eyebrow">Made with this skill</p><h3 id="ctx-title">${name}</h3><div class="tiles">${L.skills[name].map(tile).join('')}</div>`;ctx.showModal()};
ctx.onclick=e=>{const b=e.target.closest('button');if(e.target==ctx)return ctx.close();if(!b)return;ctx.close();
if(b.dataset.mem){$('#diary-filters button').click();go('diary');setTimeout(()=>[...$('#diary-grid').children].find(c=>c.m.id==b.dataset.mem)?.firstChild.click(),300)}};
// Rain drops with real work behind them become buttons
const rain=$('.rain'),wet=()=>rain.querySelectorAll('li:not([data-seen])').forEach(li=>{li.dataset.seen=1;const name=li.textContent.trim();if(!L.skills[name])return;
const b=el('button','drop',null,li.innerHTML+'<small>view work</small>');li.replaceChildren(b);b.onclick=()=>openContext(name)});
new MutationObserver(wet).observe(rain,{childList:true,subtree:true});
// Viewers: artwork, exhibition, diary
const watch=(node,fn)=>node&&new MutationObserver(fn).observe(node,{childList:true,subtree:true});
const art=$('dialog');watch(art,()=>{const dl=$('dl',art),w=work(location.hash.slice(3));if(!dl||!w||$('.tags',art))return;
tags(Object.keys(L.skills).filter(s=>L.skills[s].includes(w.id)),dl.parentNode,'Related skills')});
const room=$('.room-view');watch(room,()=>{const inside=$('.inside',room);if(!inside||$('.tags',room))return;const i=+location.hash.split('-')[1]-1;tags(L.achievements[i]||[],inside,'Skills behind this')});
const dv=$('.diary-view');watch(dv,()=>{const m=$('.stage [src]',dv)?.getAttribute('src'),cap=$('figcaption',dv),d=DIARY.find(x=>x.src==m),id=d&&L.memories[d.id];
if(!id||$('.see',cap))return;const b=el('button','see link',cap,'See the artwork');b.dataset.id=id;b.onclick=()=>dv.close()});
// Pathways between sections
const paths=(parent,list)=>{const p=el('p','paths',parent);list.forEach(([t,h])=>el('a','link',p,t).href=h)};
paths($('#about .story'),[['Explore my artwork','#works'],['Discover my skills','#skills'],['View achievements','#achievements'],['My education','#education']]);
const bfa=$('.line .main div');bfa&&paths(bfa,[['Artwork','#works'],['Skills','#skills'],['Achievements, 2023–2026','#achievements']]);
paths($('#works'),[['The skills behind these works','#skills']]);
// Home shortcut
const home=el('a','home',document.body,'↑');home.href='#top';home.setAttribute('aria-label','Back to the homepage');
const seen=()=>home.classList.toggle('on',scrollY>innerHeight*.8);addEventListener('scroll',seen,{passive:true});seen();
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('arrive');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.show,.line li').forEach(e=>io.observe(e));
})();
