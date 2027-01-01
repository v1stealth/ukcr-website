const svg=d=>`<span class="ico"><svg viewBox="0 0 24 24">${d}</svg></span>`;
const I={shield:'<path d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z"/>',flame:'<path d="M12 3c1 5 6 6 6 11a6 6 0 01-12 0c0-3 2-4 3-6 1 2 2 2 3 2 1-2 0-5 0-7z"/>',truck:'<path d="M3 6h11v10H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',case:'<path d="M4 8h16v11H4zM9 8V5h6v3"/>',list:'<path d="M6 3h12v18H6zM9 8h6M9 12h6M9 16h4"/>',help:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/>'};
const dIcon=k=>{const fallback=svg(I[{MET:'shield',LFB:'flame',NH:'truck',CIV:'case',MODP:'shield',LAS:'flame',DVSA:'truck',MRT:'help',TFL:'list'}[k]]||I.shield),path=(S.departmentIcons||{})[k];return path?'<span class="ico dept-icon"><img src="'+path+'" alt="'+k+' icon" loading="lazy" onerror="this.parentElement.classList.add(\'failed\')"><span class="dept-icon-fallback">'+fallback+'</span></span>':fallback};
const head=(h,p,x='')=>`<section class="center"><h2>${h}</h2><p>${p}</p>${x}</section>`;
const find=()=>head('Find your department','Applications run all the time in our Discord. Pick the one that fits.',`${join}<a class="btn" href="#departments">Browse departments</a>`);

pages.home=()=>`<section class="hero" ${bg(S.hero)}><h1>${S.name}</h1><p>${S.tagline}</p>${join}<a class="btn" href="#about">About us</a><div class="stats"><div><small>Discord members</small><b id="members">0</b></div><div><small>Uptime</small><b>${S.uptime}</b></div></div></section>
<section class="center"><div class="reveal">${map(S.intro.split(' '),w=>`<span>${w}</span> `)}</div><a class="btn w" href="#about">About ${S.short} →</a><a class="btn" href="#departments">Browse departments</a></section>
<section><h2>Life in ${S.short}</h2><p>A few frames from the community.</p><br><div class="grid">${map(S.gallery,([i,t,d])=>`<div class="shot" ${bg(i)}><h3>${t}</h3><small>${d}</small></div>`)}</div></section>
<section><h2>Find your department</h2><p>${S.deptIntro}</p><a class="more" href="#departments">All departments →</a><div class="grid">${map(S.departments,([k,n,d,s,i])=>`<a class="card dc" href="#departments"><div class="pic" ${bg(i)}></div><div class="top">${dIcon(k)}<small>${s}</small></div><h3>${n}</h3><p>${d}</p><small>${k} ↗</small></a>`)}</div></section>
<section class="partnership-section"><div class="shot banner" ${bg(S.banner.image)} aria-label="Latest partnership image"></div><div class="partnership-copy"><h2>${S.banner.title}</h2><p>${S.banner.text}</p><div>${map(S.bannerButtons,([t,u],i)=>`<a class="btn ${i?'':'w'}" href="${u}">${t}</a>`)}</div></div></section>
<section><h2>Three ways in</h2><p>${S.waysIntro}</p><br><div class="grid">${map(S.ways,([n,d,u],i)=>`<a class="card" href="${u}">${svg([I.case,I.list,I.help][i%3])}<h3>${n}</h3><p>${d}</p><br><b>Open →</b></a>`)}</div></section>
<section><h2>One community, a few places to find us</h2><div class="grid">${map(Object.entries(S.socials),([n,u])=>`<a class="card soc" href="${u}"><span class="ico"><img src="https://cdn.simpleicons.org/${n.toLowerCase()}/ffffff" alt=""></span><div><b>${n}</b>${n==='Roblox' ? '<small>Visit group ↗</small>' : '<small>'+(S.handles[n]||'')+'</small>'}</div><i>↗</i></a>`)}</div></section>
${head('Your story starts in '+S.short,S.story,`${join}`)}`;

pages.about=()=>`<section class="hero mid" ${bg(S.aboutImage)}><h1>About Us</h1><p>${S.tagline}</p></section>
<section><h2>Our server</h2><p>${S.about}</p><br><div class="card facts">${map([['Established',S.since],['Game','ER:LC'],['Join code',S.joinCode],['Server online',S.uptime]],([a,b])=>`<div><small>${a}</small><h3>${b}</h3></div>`)}</div></section>
<section><h2>Departments</h2>${rows(S.departments)}<a class="more" href="#departments">Explore departments →</a></section>
<section><h2>Accounts, shifts and server systems</h2>${map(S.features,([t,d])=>`<div class="row one feature-group"><div><b>${t}</b><ul>${map(d,item=>`<li>${item}</li>`)}</ul></div></div>`)}</section>
<section><h2>Questions, answered</h2><p>${S.questionsIntro}</p><a class="btn" href="${S.discord}">Open Discord</a><br><br>${map(S.faq,([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`)}</section>
<section><h2>Management</h2><p>${S.teamIntro}</p><br>${team()}</section>
<section><div class="card"><h2>${S.help.title}</h2><p>${S.help.text}</p><a class="btn w" href="${S.help.url}">${S.help.button}</a></div></section>`;

pages.departments=()=>`<section class="center"><h1>The ${S.short} department directory</h1><p>Pick the one that matches who you want to be in the city.</p></section>${map(S.departments,([k,n,d,s,i])=>`<section class="dept"><div class="pic big" ${bg(i)}><span>● ${k}</span><span>${s}</span></div><h2>${n}</h2><p>${d}</p><a class="btn w apply-dept" href="${(S.departmentApplyLinks||{})[k]||S.discord}">Apply to ${n}</a>${(S.departmentServerLinks||{})[k]?'<a class="btn" href="'+S.departmentServerLinks[k]+'">Department server ↗</a>':''}</section>`)}${find()}`;
go();

const legalPage=(title,key,other,label)=>()=>{const url=(S.legalUrls||{})[key]||"#";return `<section class="hero mid" ${bg(S.legalImage)}><h1>${title}</h1><p>Official ${title.toLowerCase()} for ${S.name}.</p></section>
<section class="narrow law"><div class="card"><p>Our ${title.toLowerCase()} is published on the official UKCR policy service. The link below opens the current version.</p><a class="btn w" href="${url}" target="_blank" rel="noopener noreferrer">Read official ${title} ↗</a></div>
<p class="end">You can also read our <a href="#${other}">${label}</a> or contact our staff team through our <a href="${S.discord}">Discord server</a>.</p></section>`};
pages.terms=legalPage("Terms of Service","terms","privacy","Privacy Policy");
pages.privacy=legalPage("Privacy Policy","privacy","terms","Terms of Service");

// Configurable seasonal effects: winter, spring, summer, autumn, or none.
const seasonal=S.seasonalEffect||{},seasonalTheme=seasonal.theme||"winter";
const seasonalEnabled=seasonal.enabled!==false&&seasonal.enabled!=="false"&&seasonalTheme!=="none";
function seasonalSize(){c.width=innerWidth;c.height=innerHeight;const count=Math.max(0,Math.min(120,Number(seasonal.density)||35));f=Array.from({length:count},()=>({x:Math.random()*c.width,y:Math.random()*c.height,s:7+Math.random()*13,v:.35+Math.random()*.8,a:Math.random()*6.28,w:Math.random()*6.28}));}
function drawSeasonal(){if(!seasonalEnabled||matchMedia("(prefers-reduced-motion: reduce)").matches){c.style.display="none";return;}if(!["","#home","#store"].includes(location.hash)){c.style.display="none";x.clearRect(0,0,c.width,c.height);requestAnimationFrame(drawSeasonal);return;}c.style.display="block";x.clearRect(0,0,c.width,c.height);for(const p of f){p.y=p.y>c.height+24?-24:p.y+p.v;p.x+=Math.sin(p.y/45+p.w)*.35;p.a+=.012;x.save();x.translate(p.x,p.y);x.rotate(p.a);if(seasonalTheme==="winter"){x.strokeStyle="#fff9";x.lineWidth=1;x.beginPath();for(let j=0;j<6;j++){x.rotate(Math.PI/3);x.moveTo(0,0);x.lineTo(0,p.s);x.moveTo(0,p.s*.55);x.lineTo(p.s*.25,p.s*.8);x.moveTo(0,p.s*.55);x.lineTo(-p.s*.25,p.s*.8);}x.stroke();}else if(seasonalTheme==="spring"){x.fillStyle="#ff9fc8bb";x.beginPath();x.ellipse(0,0,p.s*.35,p.s*.8,0,0,Math.PI*2);x.fill();}else if(seasonalTheme==="summer"){x.fillStyle="#ffe58acc";x.beginPath();x.arc(0,0,1.5+p.s*.12,0,Math.PI*2);x.fill();x.strokeStyle="#ffe58a77";x.beginPath();x.moveTo(0,-p.s);x.lineTo(0,-p.s*.55);x.moveTo(0,p.s);x.lineTo(0,p.s*.55);x.moveTo(-p.s,0);x.lineTo(-p.s*.55,0);x.moveTo(p.s,0);x.lineTo(p.s*.55,0);x.stroke();}else if(seasonalTheme==="autumn"){x.fillStyle="#e99a45cc";x.beginPath();x.moveTo(0,-p.s);x.quadraticCurveTo(p.s,p.s*.2,0,p.s);x.quadraticCurveTo(-p.s*.7,p.s*.2,0,-p.s);x.fill();x.strokeStyle="#8b4d25";x.beginPath();x.moveTo(0,-p.s*.7);x.lineTo(0,p.s*.7);x.stroke();}x.restore();}requestAnimationFrame(drawSeasonal);}
seasonalSize();addEventListener("resize",seasonalSize);drawSeasonal();

// outlined six-arm snowflakes that drift and turn
f.forEach(p=>p.a=Math.random()*6);
snow=()=>{x.clearRect(0,0,c.width,c.height);x.strokeStyle='#fff7';x.lineWidth=1;
for(const p of f){p.y=p.y>c.height+20?-20:p.y+p.v;p.x+=Math.sin(p.y/45)*.35;p.a=(p.a||0)+.004;const r=p.s/2;x.save();x.translate(p.x,p.y);x.rotate(p.a);x.beginPath();
for(let i=0;i<6;i++){x.rotate(Math.PI/3);x.moveTo(0,0);x.lineTo(0,r);x.moveTo(0,r*.55);x.lineTo(r*.28,r*.82);x.moveTo(0,r*.55);x.lineTo(-r*.28,r*.82)}x.stroke();x.restore()}requestAnimationFrame(snow)};
go();

$('main').addEventListener('click',e=>{const k=e.target.dataset.go;if(k)document.getElementById('s-'+k).scrollIntoView({behavior:'smooth'})});
// snow only on Home and Perks, as in the recording
const snowOn=()=>c.style.display=['','#home','#store'].includes(location.hash)?'':'none';
addEventListener('hashchange',snowOn);snowOn();

// header: Discord button on the right, highlight the current page, solid once scrolled
$('header').insertAdjacentHTML('beforeend',`<a class="btn w top-join" href="${S.discord}">Join Discord</a>`);
const mark=()=>document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('here',a.getAttribute('href')===(location.hash||'#home')));
const solid=()=>$('header').classList.toggle('solid',scrollY>20);
addEventListener('hashchange',mark);addEventListener('scroll',solid,{passive:true});mark();solid();

// perks page: paid adverts, giveaways and how to claim
const horn='<path d="M4 10v4h3l9 4V6l-9 4zM8 14l1 5h3l-1-4M19 9v6"/>';
const shop=g=>g&&g.items.length?`<section class="shop"><h2>${g.title}</h2><p>${g.intro}</p><br><div class="grid">${map(g.items,i=>`<div class="card buy" style="--c:${i.color}"><div class="top">${svg(horn)}<h3>${i.name}</h3></div><p>${i.text}</p><a class="btn" href="${i.link||S.discord}">Buy with Robux</a></div>`)}</div></section>`:'';
const claim=c=>c?`<section class="claim"><h2>${c.title}</h2><p>${c.intro}</p><br><div class="card"><ol>${map(c.steps,([t,d])=>`<li><b>${t}</b><p>${d}</p></li>`)}</ol><a class="btn w" href="${S.discord}">Open Discord</a></div></section>`:'';
const perkCards=pages.store;
pages.store=()=>perkCards()+shop(S.ads)+shop(S.giveaways)+claim(S.claim);
go();

// partnership page
pages.partnership=()=>{const p=S.partner,logo=u=>`<img src="${u}" alt="" onerror="this.remove()">`;
return `<section class="hero mid ally" ${bg(p.image)}><h1>${logo(S.logo)} ${S.name} &amp; ${p.name} ${logo(p.logo)}</h1><p>${p.subtitle}</p></section>
<section class="post"><p>${p.intro}</p><div class="card"><p>${p.about}</p></div>
<h3>What Melonly brings to a community</h3><div class="partner-features">${map(p.highlights||[],([t,d])=>`<div class="card"><h3>${t}</h3><p>${d}</p></div>`)}</div>
<p class="partner-note">${p.featureNote||''}</p><div class="partner-actions">${map(p.buttons,([t,u],i)=>`<a class="btn ${i?'':'w'}" href="${u}">${t}</a>`)}</div>
<h3>${p.extraTitle}</h3><p>${p.extraText}</p><div class="end"><p>Thank you, everyone.</p><p><b>${p.signName}</b>, ${p.signRole}</p><small>Questions? <a href="${S.discord}">Reach out on Discord</a>.</small></div></section>`};
go();


// Keep the complete About Us page as the final page definition so earlier
// page enhancements cannot replace it with a shortened version.
pages.about=()=>`<section class="hero mid" ${bg(S.aboutImage)}><h1>About Us</h1><p>${S.tagline}</p></section>
<section><h2>Our server</h2><p>${S.about}</p><br><div class="card facts">${map([['Established',S.since],['Game','ER:LC'],['Join code',S.joinCode],['Server online',S.uptime]],([a,b])=>`<div><small>${a}</small><h3>${b}</h3></div>`)}</div></section>
<section><h2>Departments</h2>${rows(S.departments)}<a class="more" href="#departments">Explore departments →</a></section>
<section><h2>Accounts, shifts and server systems</h2>${map(S.features||[],([t,d])=>`<div class="row one feature-group"><div><b>${t}</b><ul>${map(d,item=>`<li>${item}</li>`)}</ul></div></div>`)}</section>
<section><h2>Questions, answered</h2><p>${S.questionsIntro||'Have a question? Our team can help.'}</p><a class="btn" href="${S.discord}">Open Discord</a><br><br>${map(S.faq||[],([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`)}</section>
<section><h2>Management</h2><p>${S.teamIntro||''}</p><br>${typeof team==='function'?team():''}</section>
<section><div class="card"><h2>${S.help.title}</h2><p>${S.help.text}</p><a class="btn w" href="${S.help.url}">${S.help.button}</a></div></section>`;
go();
