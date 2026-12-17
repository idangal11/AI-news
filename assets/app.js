{
const UI={
  he:{brand:'מה חדש ב-AI',archive:'ארכיון',top:'הסיפורים הגדולים',quick:'בקצרה',sources:'מקורות:',note:'מתעדכן כל בוקר ב-8:00. המספרים של החברות הם כפי שדווחו על ידן.',watch:'צפו בסרטון',flash:'מבזקים',stocks:'מניות AI ושבבים',snote:'מחירי סגירה מהמסחר האחרון בוול סטריט, מתעדכנים כל בוקר. לא בזמן אמת ולא המלצת השקעה.',asof:'נכון לסגירה ב-',today:'היום',yesterday:'אתמול',read:'לכתבה',src:'מקור: ',switch:'English',title:'מה חדש ב-AI',locale:'he-IL'},
  en:{brand:"What's new in AI",archive:'Archive',top:'Top stories',quick:'Quick hits',sources:'Sources:',note:"Updated every morning at 8:00. Company figures are as reported by the companies.",watch:'Watch video',flash:'Flashes',stocks:'AI & chip stocks',snote:'Closing prices from the last Wall Street session, updated every morning. Not real-time and not investment advice.',asof:'As of close on ',today:'Today',yesterday:'Yesterday',read:'Read more',src:'Source: ',switch:'עברית',title:"What's new in AI",locale:'en-US'}
};
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let lang=location.hash==='#en'?'en':(localStorage.getItem('lang')||'he');
let day=null,data=null,days=[];

const t=o=>o&&typeof o==='object'?(o[lang]??o.he??o.en):o;
const by=s=>s.links&&s.links[0]?`<p class="by">${esc(UI[lang].src+t(s.links[0].label))}</p>`:'';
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
  $('sub').textContent=t(data.sub)||'';
  const [lead,...rest]=data.stories;
  $('lead').className=`lead ${lead.color}`;
  $('lead').innerHTML=`${media(lead,0)}<div><span class="tag">${esc(t(lead.tag))}</span><h2>${esc(t(lead.title))}</h2><p>${esc(t(lead.summary))}</p>${by(lead)}${stat(lead)}${links(lead)}</div>`;
  $('stories').innerHTML=rest.map((s,k)=>`<article class="card ${s.color}">${media(s,k+1)}<div class="body"><span><span class="tag">${esc(t(s.tag))}</span></span><h3>${esc(t(s.title))}</h3><p>${esc(t(s.summary))}</p>${by(s)}${stat(s)}${links(s)}</div></article>`).join('');
  $('quick').innerHTML=(data.quick||[]).map(q=>`<a class="hit ${q.color}" href="${esc(q.url)}" target="_blank" rel="noopener"><b>${esc(t(q.title))}</b><span>${esc(t(q.text))}</span></a>`).join('');
  $('quote').hidden=!data.quote;
  if(data.quote)$('quote').innerHTML=`“${esc(t(data.quote.text))}”<br><a href="${esc(data.quote.url)}" target="_blank" rel="noopener">${esc(u.read)} ${lang==='he'?'←':'→'}</a>`;
  const fl=(data.flash||[]).map(f=>`<a class="fi" href="${esc(f.url)}" target="_blank" rel="noopener"><span class="fwho">${esc(t(f.who))} <span>· ${esc(t(f.role))}</span></span><span class="ft">${esc(t(f.text))}</span><span class="ftime">${esc(rel(f.time))}</span></a>`).join('');
  $('flash').innerHTML=fl+fl.replace(/<a /g,'<a aria-hidden="true" tabindex="-1" ');
  requestAnimationFrame(()=>{const w=$('flash').scrollWidth/2;$('flash').style.animationDuration=Math.max(20,w/35)+'s'});
  document.querySelector('.flash').hidden=!(data.flash||[]).length;
  const st=data.stocks;document.querySelector('.stocks').hidden=!st;
  if(st){
    $('asof').textContent=u.asof+fmt(st.asOf,true);
    const mx=Math.max(1,...st.items.map(x=>Math.abs(x.pct)));
    $('stocks').innerHTML=st.items.map(x=>{const c=x.pct>0.005?'up':x.pct<-0.005?'down':'flat',a=c==='up'?'▲':c==='down'?'▼':'■',sg=x.chg>0?'+':'';
      return `<li><span class="sname">${esc(t(x.name))} <span class="ssym">${esc(x.sym)}</span></span><span class="sprice">$${Number(x.price).toFixed(2)}</span><span class="schg ${c}">${a} ${sg}${Number(x.pct).toFixed(2)}% (${sg}${Number(x.chg).toFixed(2)})<i style="width:${Math.max(4,Math.abs(x.pct)/mx*90)}px"></i></span></li>`}).join('');
  }
  $('sources').innerHTML=(data.sources||[]).map(s=>`<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)}</a>`).join(' · ');
}
function rel(d){if(!data)return d;const diff=Math.round((new Date(data.date)-new Date(d))/864e5);return diff===0?UI[lang].today:diff===1?UI[lang].yesterday:fmt(d,true)}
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
