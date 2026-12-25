const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const text=(s,v)=>{const el=$(s);if(el)el.textContent=v};
const tags=items=>(items||[]).map(t=>`<span class="tag">${esc(t)}</span>`).join('');
const url=u=>/^(https?:|mailto:)/.test(u||'')?u:'#';
function card(p,i){return `<article class="project reveal"><div class="cover"><div class="placeholder"><small>PROJECT / 0${i+1}</small><strong>${esc(p.category)}</strong><span>${tags(p.tools.slice(0,3))}</span></div></div><div><span class="pill">${esc(p.category)}</span><h3>${esc(p.title)}</h3><p>${esc(p.summary)}</p><div class="tags">${tags(p.tools)}</div><div class="actions"><a class="button" href="project.html?id=${encodeURIComponent(p.id)}">View case study →</a><a href="${url(p.github)}" target="_blank" rel="noopener">GitHub ↗</a></div></div></article>`}
if($('#name')){
 text('#name',PROFILE.name);text('#role',PROFILE.role);text('#status',PROFILE.status);text('#intro',PROFILE.intro);text('#aboutText',PROFILE.about);
 const photo=$('#photo');photo.hidden=true;photo.onload=()=>{photo.hidden=false;$('#initials').hidden=true};photo.onerror=()=>{photo.hidden=true;$('#initials').hidden=false};photo.src=PROFILE.photo;
 $('#stats').innerHTML=STATS.map(([n,t])=>`<div><strong>${esc(n)}</strong><small>${esc(t)}</small></div>`).join('');
 const filters=['All','Azure Lakehouse','Streaming ETL'];
 function render(f){const visible=PROJECTS.filter(p=>f==='All'||p.category===f);$('#projectList').innerHTML=visible.map(card).join('');document.querySelectorAll('#filters button').forEach(b=>{b.classList.toggle('active',b.dataset.filter===f);b.setAttribute('aria-pressed',b.dataset.filter===f)});observe()}
 $('#filters').innerHTML=filters.map(f=>`<button data-filter="${esc(f)}">${esc(f)}</button>`).join('');document.querySelectorAll('#filters button').forEach(b=>b.onclick=()=>render(b.dataset.filter));render('All');
 $('#skillList').innerHTML=SKILLS.map(s=>`<div class="card reveal"><h3>${esc(s.title)}</h3><div class="tags">${tags(s.items)}</div></div>`).join('');
 $('#certList').innerHTML=CERTIFICATIONS.map(c=>`<div class="card reveal"><h3>${esc(c.name)}</h3><p>${esc(c.issuer)} ${esc(c.code)}</p><a href="${url(c.link)}" target="_blank" rel="noopener">Verify credential ↗</a></div>`).join('');
 $('#experienceList').innerHTML=EXPERIENCE.map(e=>`<div class="card reveal"><small>${esc(e.date)}</small><h3>${esc(e.title)}</h3><p>${esc(e.org)}</p><p>${esc(e.description)}</p></div>`).join('');
 $('#contactLinks').innerHTML=[['Email','mailto:'+PROFILE.email],['LinkedIn',PROFILE.linkedin],['GitHub',PROFILE.github]].map(([t,u])=>`<a class="button" href="${url(u)}">${t} ↗</a>`).join('');
 $('#menu').onclick=()=>$('#navlinks').classList.toggle('open');
}else if($('#case')){const p=PROJECTS.find(p=>p.id===new URLSearchParams(location.search).get('id'));if(!p){text('#case','Project not found.');}else{document.title=p.title+' | Sejal Patil';$('#case').innerHTML=`<span class="pill">${esc(p.category)}</span><h1>${esc(p.title)}</h1><p>${esc(p.summary)}</p><div class="tags">${tags(p.tools)}</div>`+[['At a glance',p.glance],['Problem',p.problem],['Data',p.data],['Approach',p.process],['Skills',p.skills]].filter(([,v])=>v).map(([t,v])=>`<section><h2>${t}</h2>${Array.isArray(v)?`<ul>${v.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:`<p>${esc(v)}</p>`}</section>`).join('')+`<a class="button" href="${url(p.github)}">View GitHub repository ↗</a>`;}}
function observe(){if(!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches)return;const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.1});document.querySelectorAll('.reveal:not(.visible)').forEach(el=>{el.classList.add('animate');observer.observe(el)})}observe();
