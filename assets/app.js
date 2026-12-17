{
const UI={
  he:{brand:'מה חדש ב-AI',archive:'ארכיון',top:'הסיפורים הגדולים',quick:'בקצרה',sources:'מקורות:',note:'מתעדכן כל בוקר ב-8:00. המספרים של החברות הם כפי שדווחו על ידן.',watch:'צפו בסרטון',flash:'מבזקים',stocks:'מניות AI ושבבים',snote:'מחירי סגירה מהמסחר האחרון בוול סטריט, מתעדכנים כל בוקר. לא בזמן אמת ולא המלצת השקעה.',asof:'נכון לסגירה ב-',today:'היום',fstop:'עצור',fgo:'המשך',ivt:'ראיונות',ivs:'האנשים הגדולים בתעשייה, במילים שלהם',ivw:'לצפייה בראיון',ivr:'לקריאת הראיון',lot:'פיטורים בהייטק',los:'5 הקיצוצים האחרונים והבולטים',lon:'הקיצוץ קשור ל-AI = 🤖',aiTag:'בגלל AI',dgt:'הפיצוץ של הדאטה',dgs:'יותר מידע נוצר בעולם בשנה מאשר ב-2010',dgn:'זטה-בייט בשנה (ZB). קו מקווקו: תחזית.',dgk:(a,b)=>`מאז ש-ChatGPT יצא, כמות המידע שנוצר בשנה כמעט הוכפלה: מ-${a} ל-${b} זטה-בייט. זטה-בייט אחד הוא מיליארד טרה-בייט.`,dga:'גרף: כמות המידע שנוצר בעולם בכל שנה, 2010 עד 2028',yesterday:'אתמול',read:'לכתבה',src:'מקור: ',switch:'English',sw:'EN',title:'מה חדש ב-AI',byl:'מערכת מה חדש ב-AI',locale:'he-IL'},
  en:{brand:"What's new in AI",archive:'Archive',top:'Top stories',quick:'Quick hits',sources:'Sources:',note:"Updated every morning at 8:00. Company figures are as reported by the companies.",watch:'Watch video',flash:'Flashes',stocks:'AI & chip stocks',snote:'Closing prices from the last Wall Street session, updated every morning. Not real-time and not investment advice.',asof:'As of close on ',today:'Today',fstop:'Pause',fgo:'Play',ivt:'Interviews',ivs:'The biggest names in the industry, in their own words',ivw:'Watch the interview',ivr:'Read the interview',lot:'Tech layoffs',los:'The 5 latest notable cuts',lon:'🤖 = the cut is tied to AI.',aiTag:'AI-driven',dgt:'The data explosion',dgs:'more data created per year than in 2010',dgn:'Zettabytes per year (ZB). Dashed: forecast.',dgk:(a,b)=>`Since ChatGPT launched, the data the world creates each year has nearly doubled, from ${a} to ${b} ZB. One zettabyte is a billion terabytes.`,dga:'Chart: data created worldwide per year, 2010 to 2028',yesterday:'Yesterday',read:'Read more',src:'Source: ',switch:'עברית',sw:'עב',title:"What's new in AI",byl:"What's new in AI desk",locale:'en-US'}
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

let hi=0;
function showHot(){const l=[...document.querySelectorAll('#hot li')];l.forEach((e,k)=>e.classList.toggle('on',k===hi%l.length))}
document.addEventListener('click',e=>{if(e.target.closest('#hnext')){hi++;showHot()}});
setInterval(()=>{if(matchMedia('(max-width:700px)').matches&&!document.hidden){hi++;showHot()}},6000);
function render(){
  const u=UI[lang];
  document.documentElement.lang=lang;document.documentElement.dir=lang==='he'?'rtl':'ltr';
  document.title=u.title;
  document.querySelectorAll('[data-t]').forEach(e=>e.textContent=u[e.dataset.t]);
  $('lang').innerHTML=`<span class="lf">${u.switch}</span><span class="ls">${u.sw}</span>`;
  setFP();
  $('day').innerHTML=days.map(d=>`<option value="${esc(d)}"${d===day?' selected':''}>${esc(fmt(d,true))}</option>`).join('');
  if(!data)return;
  {const [y,m,dd]=data.date.split('-').map(Number),dt=new Date(y,m-1,dd),num=`${String(dd).padStart(2,'0')}.${String(m).padStart(2,'0')}.${String(y).slice(2)}`;
   let heb='';try{const pr=new Intl.DateTimeFormat('he-u-ca-hebrew',{day:'numeric',month:'long',year:'numeric'}).formatToParts(dt),g=k=>pr.find(x=>x.type===k)?.value;heb=`${gem(+g('day'))} ב${g('month')} ה${gem(+g('year')%1000)}`}catch(e){}
   $('date').textContent=lang==='he'&&heb?`${num}  |  ${heb}`:fmt(data.date);}
  $('hot').innerHTML=(data.hot||[]).slice(0,3).map(h=>`<li><a href="${esc(h.url)}" target="_blank" rel="noopener">${esc(t(h))}</a></li>`).join('');
  hi=0;showHot();
  const [lead,...rest]=data.stories;
  $('leadwrap').className=`lead ${lead.color}`;
  $('leadmedia').innerHTML=media(lead,0);
  $('headline').textContent=t(lead.title);
  $('sub').textContent=t(lead.summary);
  $('byl').textContent=lead.links&&lead.links[0]?u.src+t(lead.links[0].label):u.byl;
  $('leadlinks').innerHTML=stat(lead)+links(lead);
  $('stories').innerHTML=rest.map((s,k)=>`<article class="card ${s.color}">${media(s,k+1)}<div class="body"><span><span class="tag">${esc(t(s.tag))}</span></span><h3>${s.links&&s.links[0]?`<a href="${esc(s.links[0].url)}" target="_blank" rel="noopener">${esc(t(s.title))}</a>`:esc(t(s.title))}</h3><p>${esc(t(s.summary))}</p>${by(s)}${stat(s)}${links(s)}</div></article>`).join('');
  $('quick').innerHTML=(data.quick||[]).map(q=>`<a class="hit ${q.color}" href="${esc(q.url)}" target="_blank" rel="noopener"><b>${esc(t(q.title))}</b><span>${esc(t(q.text))}</span></a>`).join('');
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
  const lo=data.layoffs;document.querySelector('.lo').hidden=!lo;
  if(lo){
    $('layoffs').innerHTML=lo.items.slice(0,5).map(x=>`<li><a href="${esc(x.url)}" target="_blank" rel="noopener"><span class="lon"><b>${esc(x.num)}</b><small>${esc(t(x.what))}</small></span><span class="loc"><span class="lcn">${esc(x.company)}${x.ai?` <em>🤖 ${esc(u.aiTag)}</em>`:''}</span><span class="lnote">${esc(t(x.note))}</span><span class="ldate">${esc(fmt(x.date,true))}</span></span></a></li>`).join('');
    $('losrc').innerHTML=(lo.sources||[]).map(x=>`<a href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.label)}</a>`).join(' · ');
  }
  const iv=data.interviews||[];document.querySelector('.iv').hidden=!iv.length;
  $('interviews').innerHTML=iv.map(x=>{const ini=x.who.split(' ').map(w=>w[0]).join('');
    const pic=x.youtube?`<img src="https://i.ytimg.com/vi/${esc(x.youtube)}/hqdefault.jpg" alt="" loading="lazy" onerror="this.remove()"><span class="ivplay" aria-hidden="true"></span>`:'';
    const href=x.youtube?`https://www.youtube.com/watch?v=${esc(x.youtube)}`:esc(x.url);
    return `<a class="ivc" href="${href}" target="_blank" rel="noopener"><span class="ivpic ${esc(x.color||'red')}"><b>${esc(ini)}</b>${pic}<span class="ivout">${esc(x.outlet)}</span></span><span class="ivwho">${esc(x.who)} <small>· ${esc(t(x.role))}</small></span><span class="ivti">${esc(t(x.title))}</span><span class="ivgo">${esc(x.youtube?u.ivw:u.ivr)} · ${esc(fmt(x.date,true))}</span></a>`}).join('');
  drawDG();
  $('sources').innerHTML=(data.sources||[]).map(s=>`<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)}</a>`).join(' · ');
}
let DG=null;
function drawDG(){
  const svg=$('dgc');if(!DG||!svg)return;
  const u=UI[lang],P=DG.points,last=P.filter(p=>!p[2]).pop(),cg=P.find(p=>p[0]===2022),now=P.find(p=>p[0]===2025);
  $('dgx').textContent='×'+Math.round(now[1]/P[0][1]);
  $('dgk').textContent=u.dgk(cg[1],now[1]);
  $('dgsrc').innerHTML=DG.sources.map(x=>`<a href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.label)}</a>`).join(' · ');
  svg.setAttribute('aria-label',u.dga);
  const W=svg.clientWidth||260,H=230,pl=10,pr=10,pt=24,pb=22,x0=2010,x1=2028,ymax=420;
  const rtl=false,X=y=>{const f=(y-x0)/(x1-x0);return pl+(rtl?1-f:f)*(W-pl-pr)},Y=v=>pt+(1-v/ymax)*(H-pt-pb);
  const pts=P.map(p=>[X(p[0]),Y(p[1])]);
  const curve=a=>a.map((p,i)=>{if(!i)return `M${p[0]},${p[1]}`;const q=a[i-1],mx=(q[0]+p[0])/2;return `C${mx},${q[1]} ${mx},${p[1]} ${p[0]},${p[1]}`}).join('');
  const ai=P.findIndex(p=>p[2]),act=pts.slice(0,ai),fc=pts.slice(ai-1);
  const area=curve(pts)+`L${pts.at(-1)[0]},${Y(0)}L${pts[0][0]},${Y(0)}Z`;
  const at=y=>{for(let i=1;i<P.length;i++)if(y<=P[i][0]){const a=P[i-1],b=P[i],f=(y-a[0])/(b[0]-a[0]);return a[1]+(b[1]-a[1])*f}return P.at(-1)[1]};
  let prev=1e9;
  const mk=DG.marks.map((m,i)=>{const x=X(m.year),cy=Y(at(m.year)),ty=Math.min(cy-14,prev-17);prev=ty;const tx=x-12;return `<path d="M${tx+3},${ty-4}L${x},${ty-4}L${x},${cy}" class="dgm"/><circle cx="${x}" cy="${cy}" r="3.5" class="dgmd c${i%3}"/><text x="${tx}" y="${ty}" text-anchor="end" class="dgt c${i%3}">${esc(m[lang])}</text>`}).join('');
  const lab=[P[0],cg,now,P.at(-1)].map(p=>{const x=X(p[0]),y=Y(p[1]);return `<circle cx="${x}" cy="${y}" r="4" class="dgp${p[2]?' f':''}"/><text x="${x}" y="${y-9}" text-anchor="${p===P[0]?(rtl?'end':'start'):p===P.at(-1)?(rtl?'start':'end'):'middle'}" class="dgv">${p[1]}</text>`}).join('');
  const yr=[2010,2016,2022,2028].map(y=>`<text x="${X(y)}" y="${H-4}" text-anchor="middle" class="dgy">${y}</text>`).join('');
  svg.setAttribute('viewBox',`0 0 ${W} ${H}`);svg.setAttribute('height',H);
  svg.innerHTML=`<defs><linearGradient id="dgf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffb400" stop-opacity=".55"/><stop offset="1" stop-color="#ffb400" stop-opacity="0"/></linearGradient></defs><path d="${area}" fill="url(#dgf)" class="dga"/><path d="${curve(act)}" class="dgl"/><path d="${curve(fc)}" class="dgl dash"/>${mk}${lab}${yr}`;
}
fetch('data/data-growth.json',{cache:'no-cache'}).then(r=>r.json()).then(j=>{DG=j;drawDG()}).catch(()=>{const e=document.querySelector('.dg');if(e)e.hidden=true});
new ResizeObserver(()=>drawDG()).observe($('dgc'));
new ResizeObserver(()=>{const f=$('flash');if(f)f.style.animationDuration=Math.max(20,f.scrollWidth/2/35)+'s'}).observe($('flash'));
function gem(n){const L=[[400,'ת'],[300,'ש'],[200,'ר'],[100,'ק'],[90,'צ'],[80,'פ'],[70,'ע'],[60,'ס'],[50,'נ'],[40,'מ'],[30,'ל'],[20,'כ'],[10,'י'],[9,'ט'],[8,'ח'],[7,'ז'],[6,'ו'],[5,'ה'],[4,'ד'],[3,'ג'],[2,'ב'],[1,'א']];let r='';
  for(const [v,c] of L)while(n>=v){if(n===15||n===16){r+=n===15?'טו':'טז';n=0;break}r+=c;n-=v}
  return r.length>1?r.slice(0,-1)+'"'+r.slice(-1):r+"'"}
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
let fpaused=false;try{fpaused=localStorage.getItem('fpaused')==='1'}catch(e){}
function setFP(){const b=$('fpause'),u=UI[lang];document.querySelector('.ftrack').classList.toggle('paused',fpaused);b.setAttribute('aria-pressed',fpaused);b.setAttribute('aria-label',fpaused?u.fgo:u.fstop);b.innerHTML=fpaused?`<span class="fpi play"></span><span class="fpt">${u.fgo}</span>`:`<span class="fpi"></span><span class="fpt">${u.fstop}</span>`}
$('fpause').addEventListener('click',()=>{fpaused=!fpaused;try{localStorage.setItem('fpaused',fpaused?'1':'0')}catch(e){}setFP()});
$('day').addEventListener('change',e=>load(e.target.value));

(async()=>{
  try{const r=await fetch('data/index.json',{cache:'no-cache'});days=(await r.json()).days.slice().sort().reverse();}catch(e){days=[]}
  if(days.length)load(days[0]);else render();
})();
}
