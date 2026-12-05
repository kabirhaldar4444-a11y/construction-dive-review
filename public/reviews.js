const readerReviews = (function(){
  const names = {customer:Object.fromEntries(projects.map(p=>[p.id,p.title])),employee:Object.fromEntries(companies.map(c=>[c.id,c.name]))};
  const titles={customer:'Customer reviews',employee:'Employee reviews'};
  const escape=v=>String(v??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const option=(value,label,active)=>`<option value="${escape(value)}" ${active?'selected':''}>${escape(label)}</option>`;
  let activeRequest=0;
  let currentPage=1;
  function strip(kind,subject=''){
    return `<section class="reader-panel" data-kind="${kind}" data-subject="${escape(subject)}"><div class="reader-head"><div><p class="eyebrow"><i></i>Reader perspectives</p><h2>${titles[kind]}</h2><p>${kind==='employee'?'Firsthand accounts of working at '+escape(names.employee[subject]||'these companies')+'.':'Firsthand accounts from project clients and customers.'}</p></div></div><div class="review-content" aria-live="polite">Loading reviews…</div></section>`;
  }
  function hub(kind='customer',subject=''){
    if(!Object.hasOwn(names,kind))kind='customer';
    if(!Object.hasOwn(names[kind],subject))subject='';
    return `<div class="page-lead"><p class="eyebrow"><i></i>Community desk</p><h1>Reader reviews</h1><p class="lead-deck">Explore project experiences from customers and workplace feedback from employees.</p></div><div class="community-filters"><div class="chips" role="group" aria-label="Review type">${Object.entries(titles).map(([key,title])=>`<a class="chip" ${kind===key?'aria-current="page"':''} href="#/reviews/${key}">${title}</a>`).join('')}</div><label class="select-label">${kind==='customer'?'Project':'Company'}<select id="review-subject-filter">${option('',kind==='customer'?'All projects':'All companies',!subject)}${Object.entries(names[kind]).map(([id,name])=>option(id,name,subject===id)).join('')}</select></label></div>${strip(kind,subject)}`;
  }
  async function fetchList(kind,subject,page=1){
    const query=new URLSearchParams({kind,subject,page:String(page)});
    const response=await fetch('/api/reviews?'+query,{cache:'no-store'});
    if(!response.ok)throw new Error('Reviews could not be loaded.');
    return response.json();
  }
  const starText=rating=>'★'.repeat(rating)+'☆'.repeat(5-rating);
  function reviewCard(item){
    const subject=names[item.kind][item.subject];
    return `<article class="reader-card"><div class="review-topline"><strong>${escape(item.displayName|| (item.kind==='customer'?'Project customer':'Employee reviewer'))}</strong><span>${new Intl.DateTimeFormat('en-GB',{month:'short',day:'numeric',year:'numeric'}).format(new Date(item.updatedAt))}</span></div><div class="reader-meta"><span class="stars" aria-label="${item.rating} out of 5 stars">${starText(item.rating)}</span><a href="#/${item.kind==='employee'?'company':'project'}/${escape(item.subject)}">${escape(subject)}</a></div><p class="review-text">${escape(item.body)}</p></article>`;
  }
  async function load(page=1){
    const token=++activeRequest;
    const panel=document.querySelector('.reader-panel');
    if(!panel)return;
    currentPage=page;
    const {kind,subject}=panel.dataset;
    const content=panel.querySelector('.review-content');
    content.setAttribute('aria-busy','true');
    try{
      const data=await fetchList(kind,subject,page);
      if(token!==activeRequest||!panel.isConnected)return;
      if(!data.total){content.innerHTML=`<div class="review-empty"><span class="empty-stars" aria-hidden="true">☆☆☆☆☆</span><div><strong>No ${kind} reviews yet</strong><p>There are no ${kind} reviews to display yet.</p></div></div>`;}
      else {
        const last=Math.ceil(data.total/data.size);
        content.innerHTML=`<div class="rating-summary"><b>${Number(data.average).toFixed(1)} <small>/ 5</small></b><span>${data.total} ${data.total===1?'review':'reviews'}</span></div><div class="reader-grid">${data.items.map(reviewCard).join('')}</div>${last>1?`<div class="pagination">${page>1?'<button class="chip" data-review-action="previous">Previous</button>':''}<span>Page ${page} of ${last}</span>${page<last?'<button class="chip" data-review-action="next">Next</button>':''}</div>`:''}`;
      }
    } catch{
      if(token!==activeRequest||!panel.isConnected)return;
      content.innerHTML='<div class="review-empty"><p>Reviews could not be loaded.</p><button class="inline-link" data-review-action="retry">Try again</button></div>';
    } finally {content.removeAttribute('aria-busy');}
  }
  document.addEventListener('click',event=>{
    const btn=event.target.closest('button');if(!btn)return;
    switch(btn.dataset.reviewAction){case 'next':load(currentPage+1);break;case 'previous':load(Math.max(1,currentPage-1));break;case 'retry':load(currentPage);}
  });
  document.addEventListener('change',e=>{if(e.target.id==='review-subject-filter'){const kind=document.querySelector('.reader-panel').dataset.kind;location.hash='/reviews/'+kind+(e.target.value?'/'+e.target.value:'');}});
  return {strip,hub,load};
})();
