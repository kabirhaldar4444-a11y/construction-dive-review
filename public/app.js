(function () {
  'use strict';
  const $ = selector => document.querySelector(selector);
  const main = $('#main');
  const dialog = $('#search-dialog');
  const projectById = Object.fromEntries(projects.map(p => [p.id, p]));
  const companyById = Object.fromEntries(companies.map(c => [c.id, c]));
  const storyById = Object.fromEntries(stories.map(s => [s.id, s]));
  const icons = {
    bookmark:'<path d="M6 4.5a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v16l-6-4-6 4z"/>',
    search:'<circle cx="10.5" cy="10.5" r="6.8"/><path d="m16 16 5 5"/>',
    pin:'<path d="M19.5 10c0 5.1-7.5 11-7.5 11s-7.5-5.9-7.5-11a7.5 7.5 0 0 1 15 0z"/><circle cx="12" cy="10" r="2.3"/>',
    globe:'<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>',
    calendar:'<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M7.5 3v4M16.5 3v4M4 10h16"/>',
    radio:'<circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none"/><path d="M8.1 7.9a5.8 5.8 0 0 0 0 8.2m7.8-8.2a5.8 5.8 0 0 1 0 8.2M5.1 5a10 10 0 0 0 0 14M18.9 5a10 10 0 0 1 0 14"/>',
    article:'<path d="M4 5h16v14H4zM8 9h3v4H8zM14 9h3M14 12h3M8 16h9"/>',
    menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',
    close:'<path d="m6 6 12 12M18 6 6 18"/>',
    building:'<path d="M4 21h16M6 21V4l12-1v18M9 8h1m3 0h1M9 12h1m3 0h1M9 16h1m3 0h1"/>',
    layers:'<path d="m12 3 10 5-10 5L2 8zM2 12l10 5 10-5M2 16l10 5 10-5"/>',
    check:'<path d="m4.5 12 5 5 10-11"/>',
    book:'<path d="M4 4h13a2 2 0 0 1 2 2v14H6a2 2 0 0 1-2-2zM4 17h15M8 8h7M8 11h5"/>'
  };
  function icon(name) { return `<svg aria-hidden="true" class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">${icons[name]}</svg>`; }
  function esc(value) { return String(value).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch])); }
  function date(value) { return new Intl.DateTimeFormat('en-GB',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'}).format(new Date(value+'T12:00:00Z')); }
  function dateTag(value){ return `<time datetime="${value}">${date(value)}</time>`; }
  const storageKey = 'span-review-reading-list-v1';
  function loadSaved() { try { const items=JSON.parse(localStorage.getItem(storageKey)); return Array.isArray(items)?items.filter(key => typeof key === 'string' && (key.startsWith('project/') ? projectById[key.slice(8)] : key.startsWith('story/') && storyById[key.slice(6)])):[]; } catch{return [];} }
  let saved = loadSaved();
  let homeSector = 'Editor’s picks';
  let projectRegion = 'All regions';
  let projectSector = 'All sectors';
  let companyRegion = 'All regions';
  let newsType = 'All updates';
  let toastTimer;
  function announce(message){const toast=$('#toast');toast.textContent=message;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),2000);}
  function setSaved(key) {
    const adding = !saved.includes(key);
    saved = adding ? [...saved, key] : saved.filter(k=>k!==key);
    let persisted=true;
    try {localStorage.setItem(storageKey,JSON.stringify(saved));} catch {persisted=false;}
    if(location.hash==='#/saved'){render(false); if(!document.activeElement || document.activeElement===document.body)main.focus({preventScroll:true});}
    else document.querySelectorAll('[data-save]').forEach(btn=>{ if(btn.dataset.save===key){btn.setAttribute('aria-pressed',String(adding));btn.title=adding?'Remove from saved':'Save for later'; const label=btn.querySelector('span'); if(label)label.textContent=adding?'Saved':'Save';} });
    updateSavedNav();
    announce(adding?(persisted?'Added to your saved articles':'Saved for this visit'):'Removed from saved articles');
  }
  function saveButton(type,id,title,withText=false){
    const key=type+'/'+id,active=saved.includes(key);
    return `<button type="button" class="save-button ${withText?'text-save':''}" aria-label="Save ${esc(title)}" aria-pressed="${active}" data-save="${key}" title="${active?'Remove from saved':'Save for later'}">${icon('bookmark')}${withText?`<span>${active?'Saved':'Save'}</span>`:''}</button>`;
  }
  function updateSavedNav(){$('.saved-nav').innerHTML=icon('bookmark')+'<span>Saved</span>'+(saved.length?`<b class="saved-count">${saved.length}</b>`:'');}
  function regionIcon(place){ return `<span class="location">${icon('pin')}${esc(place)}</span>`; }
  function tag(text){return `<span class="tag">${esc(text)}</span>`;}
  function card(p){
    return `<article class="project-card"><div class="card-visual"><a href="#/project/${p.id}" tabindex="-1" aria-hidden="true"><img src="assets/${p.image}" alt="" loading="lazy" class="photo-${p.id}"></a><span class="image-tag">${esc(p.sector)}</span>${saveButton('project',p.id,p.title)}</div><div class="card-copy"><div class="card-meta">${esc(companyById[p.company].short)}${p.subcontractor?` · Sub: ${esc(companyById[p.subcontractor].short)}`:''}<span class="meta-line"></span>${esc(p.status)}</div><h3><a href="#/project/${p.id}">${esc(p.title)}</a></h3>${regionIcon(p.place)}<p>${esc(p.deck)}</p></div></article>`;
  }
  function storyRow(s){
    return `<article class="wire-row"><div class="wire-meta">${tag(s.tag)}${dateTag(s.date)}</div><h3><a href="#/story/${s.id}">${esc(s.title)}</a></h3></article>`;
  }
  function sectionHead(title,href,label){return `<div class="section-head"><h2>${esc(title)}</h2>${href?`<a class="section-link" href="${href}">${esc(label)}</a>`:''}</div>`;}
  function companyTile(c){
    return `<a href="#/company/${c.id}" class="company-tile"><span class="company-monogram m-${c.id}">${esc(c.mark)}</span><span><b>${esc(c.name)}</b><small>${esc(c.country)}</small></span></a>`;
  }
  function chips(values,selected,group){return `<div class="chips" role="group" aria-label="${esc(group)}">${values.map(value=>`<button type="button" class="chip" data-filter="${esc(group)}" data-value="${esc(value)}" aria-pressed="${selected===value}">${esc(value)}</button>`).join('')}</div>`;}
  function select(label,values,selected,id){return `<label class="select-label"><span>${esc(label)}</span><select id="${id}">${values.map(v=>`<option ${v===selected?'selected':''}>${esc(v)}</option>`).join('')}</select></label>`;}
  function lead(kicker,title,deck){return `<div class="page-lead"><p class="eyebrow"><i></i>${esc(kicker)}</p><h1>${esc(title)}</h1>${deck?`<p class="lead-deck">${esc(deck)}</p>`:''}</div>`;}
  function homeCards(){const picked=['fehmarnbelt','salesforce-tower','laguardia'];const match=homeSector==='Editor’s picks'?picked.map(id=>projectById[id]):projects.filter(p=>p.sector===homeSector);return match.map(card).join('');}
  function homepage(){
    const p=projectById['atal-setu'];
    return `<div class="edition-heading"><div><p class="eyebrow"><i></i>Global edition</p><h1>The Construction Brief</h1></div><div class="edition-date">${icon('calendar')}<time datetime="2026-12-04">Friday, 4 December 2026</time></div></div>
      <div class="front-page"><article class="cover"><img class="cover-photo" src="assets/${p.image}" alt="${esc(p.alt)}" fetchpriority="high"><div class="cover-shade"></div><div class="cover-flag"><span></span>Featured review</div><div class="cover-copy"><div class="cover-meta">${icon('pin')}Mumbai, India<span> / </span>Larsen &amp; Toubro</div><h2><a href="#/project/atal-setu">Atal Setu, India’s<br>longest sea bridge</a></h2><p>Inside the engineering of Mumbai’s 21.8 km harbour crossing.</p><a class="cover-btn" href="#/project/atal-setu">${icon('book')}Read project review</a></div></article>
      <aside class="wire"><div class="wire-heading"><span class="wire-emblem">${icon('radio')}</span><h2>The Newswire</h2></div><div class="wire-items">${stories.slice(0,3).map(storyRow).join('')}</div><a class="wire-all" href="#/news">${icon('article')}All news &amp; plans</a></aside></div>
      <section class="home-reviews">${sectionHead('Project reviews','#/projects','All project reviews')}<div id="home-filters">${chips(['Editor’s picks','Bridges','Tunnels','Buildings','Airports','Rail','Highways','Energy'],homeSector,'Review sectors')}</div><div class="project-grid" id="home-cards">${homeCards()}</div></section>
      <section class="directory-strip">${sectionHead('Companies in focus','#/companies','Company directory')}<div class="company-tiles">${companies.map(companyTile).join('')}</div></section>`;
  }
  function catalogContent(){
    return projects.filter(p=>(projectRegion==='All regions'||p.region===projectRegion)&&(projectSector==='All sectors'||p.sector===projectSector));
  }
  function catalogResults(){const matches=catalogContent();return `<p class="result-count">${matches.length} project ${matches.length===1?'review':'reviews'}</p>${matches.length?`<div class="project-grid">${matches.map(card).join('')}</div>`:empty('No matching projects','Choose a different region or sector to see more reviews.','Clear filters','reset-projects')}`;}
  function projectIndex(){return lead('Project desk','Project reviews','Engineering decisions, construction challenges, and the companies behind them.')+`<div class="filterbar">${select('Sector',['All sectors','Bridges','Tunnels','Buildings','Airports','Rail','Highways','Energy'],projectSector,'project-sector')}${select('Region',['All regions','Asia','Europe','Americas'],projectRegion,'project-region')}</div><div id="project-results">${catalogResults()}</div>`;}
  function companyIndex(){const selected=companies.filter(c=>companyRegion==='All regions'||c.region===companyRegion);return lead('Company directory','Companies','Explore each contractor’s projects, delivery roles, and reported plans.')+chips(['All regions','Asia','Europe','Americas'],companyRegion,'Company regions')+`<div class="company-grid">${selected.map(c=>`<article class="company-card">${companyTile(c)}<div class="company-card-copy"><span class="category">${esc(c.focus)}</span><p>${esc(c.bio)}</p><a class="inline-link" href="#/company/${c.id}">View company</a></div></article>`).join('')}</div>`;}
  function newsCard(s){
    return `<article class="news-card"><div class="news-card-copy"><div class="wire-meta">${tag(s.tag)}${dateTag(s.date)}</div><h3><a href="#/story/${s.id}">${esc(s.title)}</a></h3><p>${esc(s.deck)}</p><span class="news-company">${icon('building')}${esc(companyById[s.company].name)}</span></div>${saveButton('story',s.id,s.title)}</article>`;
  }
  function newsIndex(){const selected=stories.filter(s=>newsType==='All updates'||s.type===newsType);return lead('News desk','News & plans','Contract awards, construction milestones, and forward plans from the companies we cover.')+chips(['All updates','News','Plans'],newsType,'News types')+`<div class="news-list">${selected.map(newsCard).join('')}</div>`;}
  function breadcrumb(label,url,current){return `<nav class="crumb" aria-label="Breadcrumb"><a href="#/">Overview</a><i>/</i><a href="${url}">${esc(label)}</a><i>/</i><span>${esc(current)}</span></nav>`;}
  function relatedNews(company){const items=stories.filter(s=>s.company===company);return items.length?`<section class="related-block">${sectionHead('News & plans','#/news','All updates')}<div class="news-list compact">${items.map(newsCard).join('')}</div></section>`:'';}
  function projectPage(p){const c=companyById[p.company],sub=p.subcontractor?companyById[p.subcontractor]:null;return breadcrumb('Project reviews','#/projects',p.title)+`<div class="article-top"><div>${lead('Project review',p.title,p.deck)}</div>${saveButton('project',p.id,p.title,true)}</div><div class="byline">${regionIcon(p.place)}<span>·</span><a href="#/company/${c.id}">${esc(c.name)}</a>${sub?`<span>·</span>Subcontractor: <a href="#/company/${sub.id}">${esc(sub.name)}</a>`:''}<span>·</span>${esc(p.status)}</div><figure class="feature-image"><img src="assets/${p.image}" alt="${esc(p.alt)}" class="photo-${p.id}"><figcaption>${esc(p.alt)} <a href="assets/photography.html#${p.id}">Photo credit</a></figcaption></figure><div class="reading-layout"><article class="prose"><p class="intro">${esc(p.intro)}</p>${p.sections.map(([h,t])=>`<section ${h==='Our assessment'?'class="assessment"':''}><h2>${esc(h)}</h2><p>${esc(t)}</p></section>`).join('')}</article><aside class="facts"><h2>Project facts</h2><dl>${p.facts.map(([k,v])=>`<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}<div><dt>Contractor in focus</dt><dd><a href="#/company/${c.id}">${esc(c.name)}</a></dd></div>${sub?`<div><dt>Subcontractor</dt><dd><a href="#/company/${sub.id}">${esc(sub.name)}</a></dd></div>`:''}</dl></aside></div>${readerReviews.strip('customer',p.id)}${relatedNews(c.id)}`;}
  function companyPage(c){return breadcrumb('Companies','#/companies',c.short)+`<div class="profile-head"><span class="company-monogram m-${c.id}">${esc(c.mark)}</span><div>${lead('Company profile',c.name,'')}<span class="location">${icon('globe')}${esc(c.country)}</span></div></div><div class="profile-intro"><div><h2>Company overview</h2><p>${esc(c.bio)}</p></div><div><h2>Delivery role</h2><p>${esc(c.role)}</p></div></div><section class="related-block">${sectionHead('Reviewed projects','#/projects','All project reviews')}<div class="project-grid">${projects.filter(p=>p.company===c.id||p.subcontractor===c.id).map(card).join('')}</div></section>${readerReviews.strip('employee',c.id)}${relatedNews(c.id)}`;}
  function storyPage(s){const c=companyById[s.company],p=projectById[s.project];return breadcrumb('News & plans','#/news',s.tag)+`<div class="article-top">${lead(s.tag,s.title,'')}${saveButton('story',s.id,s.title,true)}</div><div class="byline">${dateTag(s.date)}<span>·</span><a href="#/company/${c.id}">${esc(c.name)}</a></div><div class="reading-layout story-layout"><article class="prose"><p class="intro">${esc(s.deck)}</p><p>${esc(s.body)}</p><section><h2>${s.type==='Plans'?'The plan':'What follows'}</h2><p>${esc(s.outlook)}</p></section></article><aside class="story-related"><div class="small-head">From the project desk</div>${card(p)}</aside></div>`;}
  function empty(title,msg,label,action){return `<div class="empty-state">${icon('layers')}<h2>${esc(title)}</h2><p>${esc(msg)}</p>${action?`<button class="dark-btn" data-action="${action}">${esc(label)}</button>`:`<a class="dark-btn" href="#/projects">${esc(label)}</a>`}</div>`;}
  function readingList(){
    const items=saved.slice().reverse();
    const ps=items.filter(k=>k.startsWith('project/')).map(k=>projectById[k.slice(8)]),ss=items.filter(k=>k.startsWith('story/')).map(k=>storyById[k.slice(6)]);
    return lead('Reading list','Saved articles','Your bookmarked project reviews and news, kept in this browser.')+(items.length?((ps.length?`<section>${sectionHead('Project reviews')}<div class="project-grid">${ps.map(card).join('')}</div></section>`:'')+(ss.length?`<section class="related-block">${sectionHead('News & plans')}<div class="news-list">${ss.map(newsCard).join('')}</div></section>`:'')):empty('Your reading list is empty','Use the bookmark on a project review or news story to save it here.','Browse project reviews'));
  }
  function about(){return lead('About Span Review','Editorial approach','How we review construction projects and report company plans.')+`<article class="prose about-prose"><section><h2>Start with the engineering decision</h2><p>Each review looks at a specific constraint, the design or construction choice it led to, and the consequences for delivery or operation. Our assessments explain the reasoning behind the judgement.</p></section><section><h2>Identify each company’s role</h2><p>Major projects involve clients, designers, joint ventures and many contractors. Company profiles identify the package or responsibility held by the firm in focus.</p></section><section><h2>Keep the record dated</h2><p>News and plans carry the date of the announcement. Forecasts are attributed to the company or project owner. This curated edition was prepared on 4 December 2026.</p></section></article>`;}
  function render(move=true){
    const hash=location.hash.replace(/^#\/?/,'');
    const [route,id,subject]=hash.split('/');
    let html,tab='overview',title='The Construction Brief';
    if(!route||route==='main') html=homepage();
    else if(route==='projects'){html=projectIndex();tab='projects';title='Project reviews';}
    else if(route==='companies'){html=companyIndex();tab='companies';title='Companies';}
    else if(route==='news'){html=newsIndex();tab='news';title='News & plans';}
    else if(route==='reviews'){html=readerReviews.hub(id,subject);tab='reviews';title='Reader reviews';}
    else if(route==='saved'){html=readingList();tab='saved';title='Saved articles';}
    else if(route==='about'){html=about();tab='';title='Editorial approach';}
    else if(route==='project'&&projectById[id]){html=projectPage(projectById[id]);tab='projects';title=projectById[id].title;}
    else if(route==='company'&&companyById[id]){html=companyPage(companyById[id]);tab='companies';title=companyById[id].name;}
    else if(route==='story'&&storyById[id]){html=storyPage(storyById[id]);tab='news';title=storyById[id].title;}
    else {title='Page not found';tab='';html=lead('Span Review','Page not found','This address does not match an article in the journal.')+'<a class="dark-btn" href="#/">Back to overview</a>';}
    main.innerHTML=html;
    readerReviews.load();
    document.title=title+' | Span Review';
    document.querySelectorAll('[data-nav]').forEach(a=>{if(a.dataset.nav===tab)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
    if(tab==='saved')$('.saved-nav').setAttribute('aria-current','page');else $('.saved-nav').removeAttribute('aria-current');
    document.body.classList.remove('menu-open');$('.menu-toggle').setAttribute('aria-expanded','false');$('.menu-toggle').setAttribute('aria-label','Open navigation');$('.menu-toggle').innerHTML=icon('menu');
    updateSavedNav();
    if(move){window.scrollTo(0,0);main.focus({preventScroll:true});}
  }
  const searchEntries = [
    ...projects.map(p=>({kind:'Project review',title:p.title,sub:p.place,href:'#/project/'+p.id,terms:[p.sector,p.region,companyById[p.company].name,companyById[p.company].short,...(p.subcontractor?[companyById[p.subcontractor].name,companyById[p.subcontractor].short]:[]),p.deck]})),
    ...companies.map(c=>({kind:'Company',title:c.name,sub:c.country,href:'#/company/'+c.id,terms:[c.short,c.focus,c.region]})),
    ...stories.map(s=>({kind:'News & plans',title:s.title,sub:date(s.date),href:'#/story/'+s.id,terms:[s.tag,s.deck,companyById[s.company].name,companyById[s.company].short]}))
  ];
  function searchResults(){
    const q=$('#search-input').value.trim().toLowerCase();
    const hits=q?searchEntries.filter(item=>q.split(/\s+/).every(word=>[item.title,item.sub,...item.terms].join(' ').toLowerCase().includes(word))):searchEntries.slice(0,4);
    $('#search-results').innerHTML=`<p class="search-summary">${q?`${hits.length} ${hits.length===1?'result':'results'}`:'Browse projects'}</p>`+(hits.length?hits.map(item=>`<a class="search-hit" href="${item.href}"><span><small>${esc(item.kind)}</small><b>${esc(item.title)}</b></span><em>${esc(item.sub)}</em></a>`).join(''):'<p class="no-hits">Try a project name, contractor, or location.</p>');
  }
  function openSearch(){dialog.showModal();$('#search-input').value='';searchResults();$('#search-input').focus();}
  $('.search-toggle').innerHTML=icon('search');$('.close-search').innerHTML=icon('close');$('.search-field-icon').innerHTML=icon('search');
  $('#search-input').addEventListener('input',searchResults);
  dialog.addEventListener('click',e=>{if(e.target===dialog){const box=dialog.getBoundingClientRect();if(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom)dialog.close();}});
  document.addEventListener('click',e=>{
    const target=e.target.closest('a,button');if(!target)return;
    if(target.classList.contains('skip')){e.preventDefault();main.focus();return;}
    if(dialog.open&&target.matches('.search-hit'))dialog.close();
    if(target.dataset.save){setSaved(target.dataset.save);return;}
    const action=target.dataset.action;
    if(action==='search')openSearch();
    else if(action==='close-search')dialog.close();
    else if(action==='menu'){const open=document.body.classList.toggle('menu-open');target.setAttribute('aria-expanded',String(open));target.setAttribute('aria-label',open?'Close navigation':'Open navigation');target.innerHTML=icon(open?'close':'menu');}
    else if(action==='reset-projects'){projectRegion='All regions';projectSector='All sectors';render(false);$('#project-sector').focus();}
    const name=target.dataset.filter,value=target.dataset.value;
    if(name==='Review sectors'){homeSector=value;$('#home-cards').innerHTML=homeCards();$('#home-filters').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b===target)));}
    if(name==='Company regions'||name==='News types'){if(name==='Company regions')companyRegion=value;else newsType=value;render(false);[...main.querySelectorAll('.chip')].find(b=>b.dataset.value===value)?.focus({preventScroll:true});}
    if(target.matches('#primary-nav a')&&document.body.classList.contains('menu-open')&&target.hash===location.hash){render(false);}
  });
  document.addEventListener('change',e=>{if(e.target.id==='project-sector'||e.target.id==='project-region'){projectSector=$('#project-sector').value;projectRegion=$('#project-region').value;$('#project-results').innerHTML=catalogResults();}});
  document.addEventListener('keydown',e=>{if(e.key==='/'&&!document.querySelector('dialog[open]')&&!/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)){e.preventDefault();openSearch();}if(e.key==='Escape'&&document.body.classList.contains('menu-open')){$('.menu-toggle').click();$('.menu-toggle').focus();}});
  window.addEventListener('hashchange',()=>{if(dialog.open)dialog.close();render();});
  window.addEventListener('storage',e=>{if(e.key===storageKey||e.key===null){saved=loadSaved();render(false);}});
  render(false);
})();
