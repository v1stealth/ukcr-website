// Animations and the fuller page layouts
S.hero ??= "images/home/home-hero.webp";
S.features ??= [["Automated voice dispatch","Describe your dispatch system here."],["Automated support","Describe your support tools here."]];
const hero=(t,p,extra='',cls='')=>`<section class="hero ${cls}" ${bg(S.hero)}><h1>${t}</h1><p>${p}</p>${extra}</section>`;
const rows=a=>map(a,([k,t,d])=>`<a class="row" href="#departments"><small>${k}</small><div><b>${t}</b><p>${d}</p></div></a>`);

const oldHome=pages.home;
pages.home=()=>{const t=document.createElement('div');t.innerHTML=oldHome();
 const first=t.querySelector('section');first.className='hero';first.style.backgroundImage=`url('${S.hero}')`;
 t.querySelector('.reveal').insertAdjacentHTML('afterend',`<a class="btn w" href="#about">About ${S.short} →</a><a class="btn" href="#departments">Browse departments</a>`);
 return t.innerHTML};
pages.about=()=>hero('About Us',S.tagline,'','mid')+`<section><h2>Our server</h2><p>${S.about}</p><br><div class="card facts">${map([['Established',S.since],['Game','ER:LC'],['Join code',`<span id="code">${S.joinCode}</span>`],['Server online',S.uptime]],([a,b])=>`<div><small>${a}</small><h3>${b}</h3></div>`)}</div></section>
<section><h2>Departments</h2>${rows(S.departments)}</section>
${S.features&&S.features.length?`<section><h2>Accounts, shifts and server systems</h2>${map(S.features,([t,d])=>`<div class="row one feature-group"><div><b>${t}</b><ul>${map(d,item=>`<li>${item}</li>`)}</ul></div></div>`)}</section>`:""}
<section><h2>Management</h2></section>
<section><h2>Questions</h2>${map(S.faq,([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`)}</section>`;
pages.departments=()=>`<section class="center"><h1>The ${S.short} department directory</h1><p>Pick the one that matches who you want to be in the city.</p></section>`+map(S.departments,([k,n,d,s,i])=>`<section class="dept"><div class="pic big" ${bg(i)}><span>● ${k}</span><span>${s}</span></div><h2>${n}</h2><p>${d}</p>${map(['Department Guidebook','Department Discord'],l=>`<a class="row one" href="${S.discord}">${l} ↗</a>`)}<a class="btn w" href="${S.discord}">Apply to ${k}</a></section>`);

// numbers count up from zero
paint=()=>{for(const [id,v] of [['members',live.members],['players',live.players],['code',live.joinCode]]){const e=$('#'+id);if(!e||v==null||e.dataset.v==String(v))continue;e.dataset.v=v;
 const m=String(v).match(/^(\d+)(.*)$/);if(id==='code'||!m){e.textContent=v;continue}
 const t0=performance.now(),step=t=>{const k=Math.max(0,Math.min(1,(t-t0)/1400));e.textContent=Math.round(m[1]*(1-(1-k)**3)).toLocaleString()+m[2];if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step)}};

// text lights up word by word as you scroll
reveal=()=>{const r=$('.reveal');if(!r)return;const b=r.getBoundingClientRect(),w=r.children,p=(innerHeight*.85-b.top)/(b.height+innerHeight*.25);[...w].forEach((s,i)=>s.classList.toggle('on',i<p*w.length))};
addEventListener('scroll',reveal,{passive:true});

const io=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('in',e.isIntersecting)),{threshold:.12,rootMargin:'0px 0px -4% 0px'});
function animate(){document.querySelectorAll('main section > h1,main section > h2,main section > p,main section > .grid,main section > .card,main section > .reveal,main section > .btn,main section > .shot,main section > .dept,main section > .facts,footer > *').forEach((e,i)=>{e.classList.add('rise');e.style.transitionDelay=(i%3)*45+'ms';io.observe(e)});paint();reveal()}
const baseRoute=route;removeEventListener('hashchange',route);
function go(){const run=()=>{baseRoute();animate()};document.startViewTransition?document.startViewTransition(run).ready.catch(()=>{}):run()}
addEventListener('hashchange',go);
// Route internal About and Departments links consistently from the nav and home cards.
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href="#about"],a[href="#departments"]');
 if(!a)return;
 e.preventDefault();
 const target=a.getAttribute('href');
 if(location.hash!==target)location.hash=target;
 else go();
});
$('footer').insertAdjacentHTML('beforeend',`<div class="mark">${S.short}</div>`);
go();

const legal=(t,a)=>()=>`<section class="narrow"><h1>${t}</h1>${map(a,([h,p])=>`<br><h3>${h}</h3><p>${p}</p>`)}</section>`;
pages.terms=legal('Terms of Service',[['Using the site',`${S.name} is a game roleplay community. Follow our rules, Discord’s and Roblox’s.`],['Purchases','Add your refund rules here.'],['Contact','Open a ticket in our Discord.']]);
pages.privacy=legal('Privacy Policy',[['What we collect','This site has no accounts or forms. Our host may keep standard server logs, and fonts load from Google.'],['Other services','Links to Discord, Roblox and payment pages follow their own privacy policies.'],['Contact','Open a ticket in our Discord.']]);
$('footer .mark').insertAdjacentHTML('beforebegin','<a href="#terms">Terms</a><a href="#privacy">Privacy</a>');
go();
