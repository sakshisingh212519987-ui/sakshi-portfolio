(()=>{const grid=document.getElementById('diary-grid'),bar=document.getElementById('diary-filters'),all=window.DIARY||[];
const names={all:'All Memories','studio-moments':'Studio Moments','behind-the-canvas':'Behind the Canvas','campus-chronicles':'Campus Chronicles','creative-experiments':'Creative Experiments','little-memories':'Little Memories'};
let cat='all',list=all,i=0,x=null;
const make=(tag,props,parent)=>{const e=Object.assign(document.createElement(tag),props);parent&&parent.append(e);return e};
const label=m=>m.title||m.alt||names[m.category]||'Memory';
// masonry: each card spans as many 4px rows as its own proportions need
const fit=()=>{for(const c of grid.children){c.style.gridRowEnd='span '+Math.ceil((c.firstChild.offsetHeight+(innerWidth<600?12:24))/4)}};
const cards=all.map(m=>{const card=make('div',{className:'memory'}),b=make('button',{type:'button'},card);card.m=m;
if((m.width||0)>(m.height||1))card.classList.add('wide');
const src=m.thumbnail||(m.type=='image'?m.src:'');
const gone=()=>{m.broken=true;card.remove();list=list.filter(v=>v!=m);fit()};
if(src){const img=make('img',{loading:'lazy',alt:m.alt||m.title||'',onload:fit,onerror:()=>m.type=='image'?gone():img.remove()},b);if(m.width){img.width=m.width;img.height=m.height}img.src=src}
else make('span',{className:'blank'},b);
if(m.type=='video')make('i',{className:'playmark',textContent:'▶'},b);
b.setAttribute('aria-label',(m.type=='video'?'Play video: ':'Open photograph: ')+label(m));
if(m.title||m.caption)make('em',{textContent:m.title||m.caption},b);
b.onclick=()=>{i=list.indexOf(m);show();dlg.showModal()};return card});
const draw=()=>{list=all.filter(m=>!m.broken&&(cat=='all'||m.category==cat));grid.replaceChildren(...cards.filter(c=>list.includes(c.m)));list=[...grid.children].map(c=>c.m);fit()};
['all',...Object.keys(names).slice(1).filter(k=>all.some(m=>m.category==k))].forEach(k=>{const b=make('button',{type:'button',textContent:names[k]},bar);b.setAttribute('aria-pressed',k==cat);
b.onclick=()=>{cat=k;[...bar.children].forEach(o=>o.setAttribute('aria-pressed',o==b));grid.classList.add('out');setTimeout(()=>{draw();grid.classList.remove('out')},220)}});
const dlg=make('dialog',{className:'diary-view'},document.body);dlg.setAttribute('aria-label','Diary memory');
dlg.innerHTML='<div class="bar"><button data-go="0">Close</button><span><button data-go="-1">Previous</button><button data-go="1">Next</button></span></div><figure><div class="stage"></div><figcaption></figcaption></figure>';
const stage=dlg.querySelector('.stage'),cap=dlg.querySelector('figcaption');
const stop=()=>{const v=stage.querySelector('video');if(v){v.pause();v.removeAttribute('src');v.load()}stage.replaceChildren()};
const show=()=>{stop();i=(i+list.length)%list.length;const m=list[i],fail=()=>stage.replaceChildren(make('p',{textContent:'This memory could not be loaded.'}));
if(m.type=='video'){const v=make('video',{controls:true,playsInline:true,preload:'metadata',poster:m.thumbnail||'',onerror:fail},stage);v.src=m.src}
else make('img',{src:m.src,alt:m.alt||m.title||'',onerror:fail},stage);
const when=m.date&&new Date(m.date+'T00:00').toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'});
cap.replaceChildren();[['strong',m.title],['span',m.caption],['small',when]].forEach(([t,v])=>v&&make(t,{textContent:v},cap))};
const step=d=>{i+=d;show()};
dlg.onclick=e=>{const g=e.target.dataset.go;if(g=='0'||e.target==dlg)dlg.close();else if(g)step(+g)};
dlg.onclose=stop;
dlg.onkeydown=e=>{if(e.target.tagName=='VIDEO')return;if(e.key=='ArrowLeft')step(-1);if(e.key=='ArrowRight')step(1)};
dlg.ontouchstart=e=>x=e.target.tagName=='VIDEO'||e.touches.length>1?null:e.touches[0].clientX;
dlg.ontouchend=e=>{if(x==null)return;const d=e.changedTouches[0].clientX-x;if(Math.abs(d)>60)step(d<0?1:-1)};
let t;addEventListener('resize',()=>{clearTimeout(t);t=setTimeout(fit,150)});draw();
})();
