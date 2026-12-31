live={members:S.members};
const card=(u,t,d,c)=>`<a class="card" href="${u}"><h3>${t}</h3><p>${d}</p><b>${c} →</b></a>`;
const prevHome=pages.home;
pages.home=()=>{const t=document.createElement('div');t.innerHTML=prevHome();
 t.lastElementChild.insertAdjacentHTML('beforebegin',`<section><div class="pic big" ${bg(S.banner.image)}></div><h2>${S.banner.title}</h2><p>${S.banner.text}</p><a class="btn w" href="#store">View perks</a></section>
<section><h2>Three ways in</h2><div class="grid">${map(S.ways,([n,d,u])=>card(u,n,d,'Open'))}</div></section>
<section><h2>One community, a few places to find us</h2><div class="grid">${map(Object.entries(S.socials),([n,u])=>card(u,n,S.name,'Visit'))}</div></section>`);return t.innerHTML};
const fold=(label,body)=>`<div class="fold"><button aria-expanded="false">${label}<i>⌄</i></button><div><div>${body}</div></div></div>`;
const ul=a=>`<ul>${map(a,p=>`<li>${p}</li>`)}</ul>`;
pages.store=()=>{const P=S.perks;return `<section class="center"><h1>${P.title}</h1><p>${P.sub}</p></section><section><h2>${P.heading}</h2><p>${P.intro}</p><br><div class="grid">${map(P.cards,c=>`<div class="card perk" style="--c:${c.color}"><div class="top">${c.icon?`<img src="${c.icon}" alt="">`:''}<h3>${c.name}</h3><span>${c.badge}</span></div><p>${c.text}</p>${ul(c.list)}<div class="all">${fold(`Show all ${c.list.length+c.more.length} perks`,ul(c.more))}</div>${map(c.extra||[],([t,b])=>fold(t,`<p>${b}</p>`))}</div>`)}</div></section>`};
tab=()=>{};
$('main').addEventListener('click',e=>{const b=e.target.closest('.fold button');if(b)b.setAttribute('aria-expanded',b.parentElement.classList.toggle('open'))});
const team=()=>S.team&&S.team.length?`<div class="grid">${map(S.team,m=>`<div class="card"><img class="face" src="${m.photo}" alt="" onerror="this.remove()"><h3>${m.name}</h3><small>${m.role}</small><p>${m.bio}</p></div>`)}</div>`:"";
const prevAbout=pages.about;
pages.about=()=>{const t=document.createElement('div');t.innerHTML=prevAbout();
 const h=[...t.querySelectorAll('h2')].find(e=>e.textContent==='Management');if(S.team&&S.team.length)h.parentElement.innerHTML='<h2>Management</h2>'+team();else h.parentElement.remove();return t.innerHTML};
const doc=(title,key)=>()=>{const d=S[key];return hero(title,S.name,'','mid')+`<section class="narrow"><div class="card">${d.summary}</div><br><div class="card">${map(d.sections,(s,i)=>`<p>${i+1}. ${s[0]}</p>`)}</div>${map(d.sections,([h,p],i)=>`<br><h3>${i+1}. ${h}</h3><p>${p}</p>`)}</section>`};
pages.terms=doc('Terms of Service','terms');pages.privacy=doc('Privacy Policy','privacy');
const icons=map(Object.entries(S.socials),([n,u])=>`<a href="${u}" aria-label="${n}"><img src="https://cdn.simpleicons.org/${n.toLowerCase()}/d4d4d4" alt="${n[0]}"></a>`);
const col=(t,a)=>`<div><b>${t}</b>${map(a,([n,u])=>`<a href="${u}">${n}</a>`)}</div>`;
$('footer').innerHTML=`<div class="id"><img src="${S.logo}" alt="" onerror="this.remove()"><span>${S.name}</span></div><p>${S.footerText}</p><div class="icons">${icons}</div>
<div class="cols">${col('Explore',[['Home','#home'],['About Us','#about'],['Departments','#departments'],['Perks','#store']])}${col('Get involved',Object.entries(S.links))}</div>
<div class="legal"><span>© ${new Date().getFullYear()} ${S.name}</span><a href="#terms">Terms of Service</a><a href="#privacy">Privacy Policy</a><p>Not affiliated with Roblox Corporation or Police Roleplay Community. ${S.credit}</p></div><div class="mark">${S.short}</div>`;
function fit(){const m=$('.mark');m.style.fontSize='100px';m.style.fontSize=100*m.parentElement.clientWidth*.82/m.scrollWidth+'px'}
addEventListener('resize',fit);document.fonts.ready.then(fit);
go();fit();
