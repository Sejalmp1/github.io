const $=s=>document.querySelector(s);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const put=(s,v)=>{const el=$(s);if(el)el.textContent=v||''};
const html=(s,v)=>{const el=$(s);if(el)el.innerHTML=v};
const safeUrl=u=>/^(https?:|mailto:|tel:)/.test(u||'')?u:'';
function projectCard(p) {
    return `
    <article class="project">
        <div class="cover">
            ${p.image
                ? `<img src="${esc(p.image)}" alt="${esc(p.title)}">`
                : `<div class="placeholder">${p.tools.slice(0,3).map(esc).join(' / ')}</div>`
            }
        </div>
        <div>
            <span class="pill">${esc(p.category)}</span>
            <h3>${esc(p.title)}</h3>
            <p>${esc(p.summary)}</p>
            <p>${p.tools.map(esc).join(' · ')}</p>
            <a class="button" href="project.html?id=${encodeURIComponent(p.id)}">Read case study →</a>
            <a class="button" href="${esc(p.github)}">GitHub ↗</a>
        </div>
    </article>`;
}
if($('#name')){
 put('#name',PROFILE.name);put('#role',PROFILE.role);put('#status',PROFILE.status);put('#intro',PROFILE.intro);put('#aboutText',PROFILE.about);
 const photo=$('#photo');if(photo&&PROFILE.photo){photo.src=PROFILE.photo;photo.onload=()=>{$('#initials').style.display='none'};photo.onerror=()=>photo.style.display='none'}else if(photo){photo.style.display='none'}
 html('#stats',STATS.map(([n,t])=>`<div><strong>${esc(n)}</strong><small>${esc(t)}</small></div>`).join(''));
 function render(f){html('#projectList',PROJECTS.filter(p=>f==='All'||p.tools.includes(f)).map(projectCard).join(''));document.querySelectorAll('#filters button').forEach(b=>b.classList.toggle('active',b.textContent===f))}
 html('#filters',['All',...new Set(PROJECTS.flatMap(p=>p.tools))].map(t=>`<button>${esc(t)}</button>`).join(''));
 document.querySelectorAll('#filters button').forEach(b=>b.onclick=()=>render(b.textContent));render('All');
 html('#skillList',SKILLS.map(s=>`<div class="card"><h3>${esc(s.title)}</h3><p>${s.items.map(esc).join(' · ')}</p></div>`).join(''));
 html('#certList',CERTIFICATIONS.map(c=>`<div class="card"><h3>${esc(c.name)}</h3><p>${esc(c.issuer)} ${esc(c.code)}</p><a href="${esc(c.link)}">Verify credential →</a></div>`).join(''));
 html('#experienceList',EXPERIENCE.map(e=>`<div class="card"><small>${esc(e.date)}</small><h3>${esc(e.title)}</h3><p>${esc(e.org)}</p><p>${esc(e.description)}</p></div>`).join(''));
 html('#contactLinks',[['Email','mailto:'+PROFILE.email],['LinkedIn',PROFILE.linkedin],['GitHub',PROFILE.github]].map(([t,u])=>`<a class="button" href="${esc(u)}">${t}</a>`).join(''));
 if($('#menu'))$('#menu').onclick=()=>$('#navlinks').classList.toggle('open');
}else if($('#case')){
 const p=PROJECTS.find(x=>x.id===new URLSearchParams(location.search).get('id'));
 if(!p)put('#case','Project not found.');else html('#case',`<h1>${esc(p.title)}</h1><p>${esc(p.summary)}</p>`+[['Business problem',p.problem],['Approach',p.process],['Skills',p.skills]].filter(x=>x[1]).map(([t,v])=>`<section><h2>${t}</h2>${Array.isArray(v)?'<ul>'+v.map(x=>`<li>${esc(x)}</li>`).join('')+'</ul>':`<p>${esc(v)}</p>`}</section>`).join('')+`<a class="button" href="${esc(p.github)}">View code on GitHub</a>`);
}
