{
const UI={
  he:{brand:'מה חדש ב-AI',archive:'ארכיון',top:'הסיפורים הגדולים',quick:'בקצרה',sources:'מקורות:',note:'מתעדכן כל בוקר ב-8:00. המספרים של החברות הם כפי שדווחו על ידן.',watch:'צפו בסרטון',read:'לכתבה',switch:'English',title:'מה חדש ב-AI',locale:'he-IL'},
  en:{brand:"What's new in AI",archive:'Archive',top:'Top stories',quick:'Quick hits',sources:'Sources:',note:"Updated every morning at 8:00. Company figures are as reported by the companies.",watch:'Watch video',read:'Read more',switch:'עברית',title:"What's new in AI",locale:'en-US'}
};
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let lang=location.hash==='#en'?'en':(localStorage.getItem('lang')||'he');
let day=null,data=null,days=[];

const t=o=>o&&typeof o==='object'?(o[lang]??o.he??o.en):o;
const links=s=>`<div class="links">${(s.links||[]).map(l=>`<a class="${l.video?'v':''}" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(t(l.label))}</a>`).join('')}</div>`;
const media=(s,i)=>{
  if(!s.image&&!s.big)return '';
  const num=s.big?`<div class="num"><b>${esc(s.big.value)}</b><span>${esc(t(s.big.label))}</span></div>`:'';
  const img=s.image?`<img src="${esc(s.image)}" alt="" loading="${i?'lazy':'eager'}" onerror="this.remove()">`:'';
  return `<div class="media">${num}${img}${s.video?`<button class="play" data-i="${i}" type="button">${esc(UI[lang].watch)}</button>`:''}</div>`;
};
const stat=s=>s.image&&s.big?`<div class="stat"><b>${esc(s.big.value)}</b><span>${esc(t(s.big.label))}</span></div>`:'';

function render(){
  const u=UI[lang];
  document.documentElement.lang=lang;document.documentElement.dir=lang==='he'?'rtl':'ltr';
  document.title=u.title;
  document.querySelectorAll('[data-t]').forEach(e=>e.textContent=u[e.dataset.t]);
  $('lang').textContent=u.switch;
  $('day').innerHTML=days.map(d=>`<option value="${esc(d)}"${d===day?' selected':''}>${esc(fmt(d,true))}</option>`).join('');
  if(!data)return;
  $('date').textContent=fmt(data.date);
  $('headline').textContent=t(data.headline);
  const [lead,...rest]=data.stories;
  $('lead').className=`lead ${lead.color}`;
  $('lead').innerHTML=`${media(lead,0)}<div><span class="tag">${esc(t(lead.tag))}</span><h2>${esc(t(lead.title))}</h2><p>${esc(t(lead.summary))}</p>${stat(lead)}${links(lead)}</div>`;
  $('stories').innerHTML=rest.map((s,k)=>`<article class="card ${s.color}">${media(s,k+1)}<div class="body"><span><span class="tag">${esc(t(s.tag))}</span></span><h3>${esc(t(s.title))}</h3><p>${esc(t(s.summary))}</p>${stat(s)}${links(s)}</div></article>`).join('');
  $('quick').innerHTML=(data.quick||[]).map(q=>`<a class="hit ${q.color}" href="${esc(q.url)}" target="_blank" rel="noopener"><b>${esc(t(q.title))}</b><span>${esc(t(q.text))}</span></a>`).join('');
  $('quote').hidden=!data.quote;
  if(data.quote)$('quote').innerHTML=`“${esc(t(data.quote.text))}”<br><a href="${esc(data.quote.url)}" target="_blank" rel="noopener">${esc(u.read)} ${lang==='he'?'←':'→'}</a>`;
  $('sources').innerHTML=(data.sources||[]).map(s=>`<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)}</a>`).join(' · ');
}
function fmt(d,short){const [y,m,dd]=d.split('-').map(Number);return new Date(y,m-1,dd).toLocaleDateString(UI[lang].locale,short?{day:'numeric',month:'short',year:'numeric'}:{weekday:'long',day:'numeric',month:'long',year:'numeric'})}

async function load(d){
  day=d;
  const r=await fetch(`data/${d}.json`,{cache:'no-cache'});data=await r.json();render();
}
function play(i){
  const v=data.stories[i].video;if(!v)return;
  $('frame').innerHTML=v.type==='youtube'
    ?`<iframe src="https://www.youtube-nocookie.com/embed/${esc(v.id)}?autoplay=1" allow="autoplay; encrypted-media; fullscreen" allowfullscreen title="video"></iframe>`
    :`<video src="${esc(v.src)}" controls autoplay playsinline></video>`;
  $('player').showModal();
}
$('close').addEventListener('click',()=>$('player').close());
$('player').addEventListener('close',()=>$('frame').innerHTML='');
$('player').addEventListener('click',e=>{if(e.target===$('player'))$('player').close()});
document.addEventListener('click',e=>{const b=e.target.closest('.play');if(b)play(+b.dataset.i)});
$('lang').addEventListener('click',()=>{lang=lang==='he'?'en':'he';try{localStorage.setItem('lang',lang)}catch(e){}history.replaceState(null,'',lang==='en'?'#en':location.pathname);render()});
$('day').addEventListener('change',e=>load(e.target.value));

(async()=>{
  try{const r=await fetch('data/index.json',{cache:'no-cache'});days=(await r.json()).days.slice().sort().reverse();}catch(e){days=[]}
  if(days.length)load(days[0]);else render();
})();
}
