// Add achievements to this list. Photos: {src, alt}. An empty list shows nothing.
window.ACHIEVEMENTS=[{
 title:'Petroleum Conservation: Wall Painting Competition',
 event:'Saksham 2025', competition:'Wall Painting Competition', date:'27 February 2025',
 location:'Lucknow, Uttar Pradesh, India', organiser:'Ministry of Petroleum and Natural Gas, Government of India',
 recognition:'Certificate of Participation', badge:'Team collaboration',
 text:['This wall painting was created for Saksham 2025, an initiative on petroleum conservation and environmental awareness. Through illustrations of people and visual storytelling, it highlights the part individuals and society can play in conserving petroleum resources and using energy responsibly.','I took part in creating it as a member of a team.'],
 artwork:[], // photos of the finished wall painting; the first is shown large
 photos:[],  // other angles, creative process, event photos
 videos:[{src:'media/saksham-2025-stage.mp4',poster:'media/saksham-2025-stage.jpg',caption:'On stage at the event'}],
 certificate:{src:'media/saksham-2025-certificate.jpg',alt:'Certificate of Participation presented to Sakshi Singh of Goel College for the Wall Painting Competition during Saksham 2025, Lucknow, 27 February 2025'}
},
{
 "mood": "kakori",
 "title": "Kakori Train Action: Canvas Painting Competition",
 "badge": "Canvas painting",
 "text": [
  "The canvas was inspired by the Kakori Train Action, an important episode in India’s freedom struggle. Through historical imagery and visual storytelling, it represents the courage, sacrifice and determination of the revolutionaries who fought British colonial rule, and honours their contribution."
 ],
 "facts": [
  [
   "Event",
   "Kakori Train Action Day"
  ],
  [
   "Competition",
   "Canvas Painting Competition"
  ],
  [
   "Date",
   "8 August 2026"
  ],
  [
   "Location",
   "State Museum, Lucknow, Uttar Pradesh, India"
  ],
  [
   "Organised by",
   "State Museum, Department of Culture, Government of Uttar Pradesh"
  ],
  [
   "Medium",
   "Canvas painting"
  ],
  [
   "Recognition",
   "Certificate of Participation"
  ]
 ],
 "artwork": [],
 "photos": [
  {
   "src": "media/a02-kakori-ceremony.jpg",
   "alt": "A certificate being handed over on stage at the Kakori Train Action Day event, State Museum, Lucknow",
   "caption": "On stage at the State Museum"
  }
 ],
 "videos": [],
 "certificate": {
  "src": "media/a02-kakori-certificate.jpg",
  "alt": "Certificate in Hindi naming Sakshi Singh as a participant in the Kakori Train Action canvas painting competition, 8 August 2026"
 }
},
{
 "mood": "swachh",
 "title": "Swachhata Hi Seva 2025: Poster Making Competition",
 "badge": "Poster art",
 "text": [
  "The poster was created around the life, values and contributions of Mahatma Gandhi, highlighting his philosophy of cleanliness and sanitation. It connects his ideals with the Swachhata Hi Seva campaign, speaking of public responsibility and collective participation in building a cleaner India."
 ],
 "facts": [
  [
   "Event",
   "Swachhata Hi Seva (SHS 2025)"
  ],
  [
   "Competition",
   "Poster Making Competition"
  ],
  [
   "Date",
   "25 September 2025"
  ],
  [
   "Campaign",
   "17 September to 2 October 2025"
  ],
  [
   "Theme",
   "Mahatma Gandhi, cleanliness and social responsibility"
  ],
  [
   "Location",
   "Lucknow, Uttar Pradesh, India"
  ],
  [
   "Organised by",
   "Lalit Kala Akademi, Regional Centre, Lucknow"
  ],
  [
   "Ministry",
   "Ministry of Culture, Government of India"
  ],
  [
   "Recognition",
   "Certificate of Participation"
  ]
 ],
 "artwork": [],
 "photos": [],
 "videos": [],
 "certificate": {
  "src": "media/a03-swachhata-certificate.jpg",
  "alt": "Certificate in Hindi naming Sakshi Singh as a participant in the Swachhata Hi Seva 2025 poster competition, 25 September 2025"
 }
},
{
 "mood": "mural",
 "title": "Mural Art: Foundation Day 2023",
 "badge": "Mural art",
 "text": [
  "I took part in a mural art activity held by the College of Arts & Crafts for its Foundation Day 2023, marking 112 years of the institution. It was an opportunity to engage in large-scale artistic work in an academic fine arts setting."
 ],
 "facts": [
  [
   "Event",
   "Foundation Day 2023, celebrating 112 years"
  ],
  [
   "Activity",
   "Mural art"
  ],
  [
   "Year",
   "2023"
  ],
  [
   "Institution",
   "College of Arts & Crafts, Faculty of Fine Art, University of Lucknow"
  ],
  [
   "Participant",
   "Sakshi Singh"
  ],
  [
   "Representing",
   "Goel Institute of Higher Studies Mahavidyalaya"
  ],
  [
   "Programme",
   "BVA"
  ],
  [
   "Recognition",
   "Certificate of Participation"
  ]
 ],
 "artwork": [],
 "photos": [],
 "videos": [],
 "certificate": {
  "src": "media/a04-foundation-day-certificate.jpg",
  "alt": "Certificate of Participation naming Sakshi Singh for Mural, College of Arts and Crafts Foundation Day 2023"
 }
}];
// Short view. To show a painting on a cover, add its photo to that entry's artwork list.
Object.assign(ACHIEVEMENTS[0],{mood:'saksham',year:'2025',label:'Saksham 2025',intro:'A team wall painting for Saksham 2025, using illustrations of people and visual storytelling to ask how each of us can conserve petroleum and use energy responsibly.'});
Object.assign(ACHIEVEMENTS[1],{mood:'kakori',year:'2026',label:'Canvas Painting Competition',intro:'A canvas inspired by the Kakori Train Action, using historical imagery to honour the courage, sacrifice and determination of the revolutionaries who fought British colonial rule.'});
Object.assign(ACHIEVEMENTS[2],{mood:'swachh',year:'2025',label:'Swachhata Hi Seva 2025',intro:'A poster on Mahatma Gandhi’s ideals of cleanliness, connecting them with the Swachhata Hi Seva campaign and our shared responsibility for building a cleaner India.'});
Object.assign(ACHIEVEMENTS[3],{mood:'mural',year:'2023',label:'Foundation Day 2023',intro:'A mural art activity for the College of Arts & Crafts Foundation Day 2023, offering the experience of large-scale artistic work in an academic fine arts setting.'});
(()=>{const root=document.getElementById('achievement-list'),A=ACHIEVEMENTS,no=i=>'0'+(i+1),city=a=>'Lucknow';
// Cover: the artwork if supplied, otherwise an event photograph, otherwise a typographic plate (never a substitute painting)
const cover=(a,i)=>{const art=a.artwork[0],p=art||a.photos[0]||(a.videos[0]&&{src:a.videos[0].poster,alt:'Frame from the video of the event'});
if(!p)return`<span class="cover paper"><img src="${a.certificate.src}" alt="${a.certificate.alt}" loading="lazy"><em>Certificate of Participation</em></span>`;
return p?`<span class="cover"><img src="${p.src}" alt="${p.alt}" loading="lazy">${art?'':'<em>From the event</em>'}</span>`:`<span class="cover plate" aria-hidden="true"><i>${a.badge}</i><strong>${a.year}</strong><i>Artwork photograph to come</i></span>`};
root.innerHTML=A.map((a,i)=>`<article class="show ${a.mood}"><button class="open" data-open="${i}" aria-haspopup="dialog">${cover(a,i)}<span class="say"><span class="num">Exhibition ${no(i)}</span><span class="name">${a.title}</span><span class="meta">${a.label}<br>${city(a)}, ${a.year}</span><span class="lede">${a.intro}</span><span class="link">View exhibition</span></span></button></article>`).join('');
const room=document.createElement('dialog'),view=document.createElement('dialog');room.className='room-view';view.className='shots';view.setAttribute('aria-label','Image viewer');document.body.append(room,view);
let shots=[],k=0,pushed=false;
const shot=p=>`<button class="shot" data-shot="${shots.push(p)-1}" aria-label="Enlarge: ${p.alt}"><img src="${p.src}" alt="${p.alt}"></button>`;
const fill=i=>{const a=A[i];shots=[];const pics=[...a.artwork,...a.photos],facts=a.facts||[['Event',a.event],['Competition',a.competition],['Date',a.date],['Location',a.location],['Organised by',a.organiser],['Recognition',a.recognition]];
const part=(t,c)=>c?`<section><h4>${t}</h4>${c}</section>`:'';
room.className='room-view '+a.mood;room.setAttribute('aria-label',a.title);
room.innerHTML=`<div class="bar"><button data-close>Back to archive</button><span>${no(i)} of ${no(A.length-1)}</span></div>${Array.from({length:9},(_,n)=>`<i class="glint" aria-hidden="true" style="left:${6+n*11}%;top:${18+(n*37)%64}%;animation-delay:${n*.18}s">✦</i>`).join('')}<div class="inside"><p class="eyebrow">${a.badge}, ${a.year}</p><h3>${a.title}</h3><p class="opening">${a.intro}</p>${pics[0]?`<figure class="lead-shot">${shot(pics[0])}<figcaption>${pics[0].caption||''}</figcaption></figure>`:''}<div class="story">${a.text.map(t=>`<p>${t}</p>`).join('')}</div>
${part('More photographs',pics.length>1?`<div class="pics">${pics.slice(1).map(p=>`<figure>${shot(p)}<figcaption>${p.caption||''}</figcaption></figure>`).join('')}</div>`:'')}
${part('Film',a.videos.map(v=>`<figure><video controls playsinline preload="none" poster="${v.poster}" src="${v.src}"></video><figcaption>${v.caption}</figcaption></figure>`).join(''))}
${part('Details',`<dl>${facts.map(([t,v])=>`<div><dt>${t}</dt><dd>${v}</dd></div>`).join('')}</dl>`)}
${part('Certificate',`<div class="cert">${shot(a.certificate)}<p>Select to enlarge</p></div>`)}
<div class="step">${i?`<button data-go="${i-1}">Previous exhibition</button>`:'<span></span>'}${i<A.length-1?`<button data-go="${i+1}">Next exhibition</button>`:''}</div></div>`};
const sync=()=>{const m=location.hash.match(/^#exhibition-(\d+)$/),i=m?m[1]-1:-1;if(A[i]){fill(i);if(!room.open)room.showModal();room.scrollTop=0}else{view.close();room.close()}};
const leave=()=>{if(pushed){pushed=false;history.back()}else location.replace('#achievements')};
root.onclick=e=>{const b=e.target.closest('[data-open]');if(b){pushed=true;location.hash='exhibition-'+(+b.dataset.open+1)}};
room.onclick=e=>{const b=e.target.closest('button');if(!b)return;if('close' in b.dataset)leave();else if(b.dataset.go)location.replace('#exhibition-'+(+b.dataset.go+1));else if(b.dataset.shot){room.querySelectorAll('video').forEach(v=>v.pause());show(+b.dataset.shot)}};
room.addEventListener('cancel',e=>{e.preventDefault();leave()});room.addEventListener('close',()=>room.querySelectorAll('video').forEach(v=>v.pause()));
const show=n=>{k=(n+shots.length)%shots.length;view.innerHTML=`<div class="bar"><button data-go="0">Close</button>${shots.length>1?'<span><button data-go="-1">Previous</button> <button data-go="1">Next</button></span>':''}</div><img src="${shots[k].src}" alt="${shots[k].alt}">`;if(!view.open)view.showModal()};
view.onclick=e=>{const g=e.target.dataset.go;if(g=='0'||e.target==view)view.close();else if(g)show(k+ +g)};
view.onkeydown=e=>{if(e.key=='ArrowLeft')show(k-1);if(e.key=='ArrowRight')show(k+1)};
addEventListener('hashchange',sync);sync();
})();
