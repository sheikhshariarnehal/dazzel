function blogCard(p){
  return `<div class="blog-card">
    <div class="bimg"><img src="${p.img||''}" alt="${p.title}" loading="lazy"></div>
    <div class="blog-body">
      <div class="blog-meta"><span class="techpill">Technology</span><span class="blog-date">${I.cal}${p.date}</span></div>
      <h3>${p.title}</h3>
      <p class="exc">${p.excerpt}</p>
      <button class="readmore" onclick="toast('Opening article…')">Read More<span class="arr">${I.arrowR}</span></button>
    </div>
  </div>`;
}
function clipCard(c){
  return `<div class="clip-card">
    <div class="clip-cover"><img src="${c.cover}" alt="${c.name}" loading="lazy">
      <button class="playbtn" aria-label="Play video">${I.play}</button></div>
    <div class="clip-thumb"><img src="${c.thumb}" alt="${c.name}"></div>
    <div class="clip-info"><div class="nm">${c.name}</div>
      <div><span class="pr1">৳${c.price}</span><br><span class="pr2">৳${c.old}</span></div>
      <button class="clip-cart" aria-label="Add to cart">${I.basket}</button>
    </div>
  </div>`;
}
function bindClip(root){
  $$('.clip-card', root).forEach(card=>{
    $('.playbtn',card)?.addEventListener('click', ()=>toast('Video preview is not available in this clone'));
    $('.clip-cart',card)?.addEventListener('click', ()=>{
      cartCount++; const c=$('#cartcount'); if(c){c.textContent=cartCount;c.style.display='flex';} toast('Added to cart');
    });
  });
}
function storeCard(s){
  const emailGrey = /No data/i.test(s.email);
  return `<div class="store-card">
    <div class="store-img"><img src="${s.img||''}" alt="${s.name.split(' ').slice(0,3).join(' ')}" loading="lazy">
      <button class="viewmap">${I.map}View Map</button></div>
    <div class="store-body">
      <h3>${s.name}</h3>
      <p class="addr">${s.addr}</p>
      <div class="store-meta">
        <div><div class="lb">Day Off</div><div class="vl ${/No data/i.test(s.dayoff)?'grey':'brown'}">${s.dayoff}</div></div>
        <div><div class="lb">Open Day</div><div class="vl brown">${s.open} : N/A</div></div>
        <div><div class="lb">Branch Location</div><div class="vl brown">${s.phone}</div></div>
        <div><div class="lb">Email</div><div class="vl ${emailGrey?'grey':''}">${s.email}</div></div>
      </div>
      <button class="see-details">See Details<span class="arr">${I.arrowR}</span></button>
    </div>
  </div>`;
}
function bindStores(root){
  $$('.store-card', root).forEach(card=>{
    $('.viewmap',card)?.addEventListener('click', ()=>toast('Map is not available in this clone'));
    $('.see-details',card)?.addEventListener('click', ()=>toast('Store details coming soon'));
  });
}

function renderHome(){
  // ticker
  const msgs = (D.ticker && D.ticker.length) ? D.ticker : [
    '💥 রাজশাহী, কুমিল্লা ও খুলনায় আমাদের নতুন আউটলেটের গ্র্যান্ড ওপেনিং উপলক্ষে চলছে ৫০% পর্যন্ত বিশাল ডিসকাউন্ট! 🛍️',
    '🔥 আপনার পুরোনো ফোনটি এক্সচেঞ্জ করুন, ১০,০০০ টাকা পর্যন্ত এক্সট্রা ডিসকাউন্ট এবং ২৫% পর্যন্ত অতিরিক্ত ভ্যালু!! 📱',
    'সুখবর! রাজশাহী, কুমিল্লা ও খুলনায় চালু হলো আমাদের নতুন ব্রাঞ্চ! সব মিলিয়ে সারাদেশে আমাদের ব্রাঞ্চ সংখ্যা এখন ১৭টি !!'
  ];
  const half = msgs.map(m=>`<span>${m}<b>|</b></span>`).join('');
  $('#ticker-track').innerHTML = half + half;
  // hero
  const heroTrack = $('#hero-track');
  heroTrack.innerHTML = (D.hero||[]).map((src,i)=>`<div class="hero-slide"><img src="${src}" alt="Slide ${i+1}"></div>`).join('');
  // hero dots + autoplay (dots container is sibling following track wrapper)
  const heroDots = $('#hero-dots');
  (D.hero||[]).forEach((_,i)=>{
    const b=document.createElement('button'); if(i===0)b.classList.add('on'); b.setAttribute('aria-label','Slide '+(i+1));
    b.addEventListener('click', ()=>{ const c=heroTrack.children[i]; if(c) heroTrack.scrollTo({left:c.offsetLeft,behavior:'smooth'}); });
    heroDots.appendChild(b);
  });
  heroTrack.addEventListener('scroll', ()=>{
    const items=[...heroTrack.children]; let idx=0,best=1e9;
    items.forEach((it,i)=>{ const d=Math.abs(it.offsetLeft-heroTrack.scrollLeft); if(d<best){best=d;idx=i;} });
    $$('button',heroDots).forEach((b,i)=>b.classList.toggle('on',i===idx));
  }, {passive:true});
  let heroIdx=0;
  const heroAdvance=()=>{
    if(document.hidden) return;
    heroIdx=(heroIdx+1)%(D.hero.length||1);
    const c=heroTrack.children[heroIdx]; if(c) heroTrack.scrollTo({left:c.offsetLeft,behavior:'smooth'});
  };
  setTimeout(()=>{ heroAdvance(); setInterval(heroAdvance, 4500); }, 10000);
  // categories
  $('#cat-track').innerHTML = (D.categories||[]).map(c=>`
    <div class="cat-item"><a href="#" onclick="return false"><div class="cat-tile"><img src="${c.img}" alt="${c.name}" loading="lazy"></div><h3>${c.name}</h3></a></div>`).join('');
  // product sections
  renderCardsInto($('#flash-track'), D.flash||[]);
  renderCardsInto($('#trend-track'), D.trending||[]);
  renderCardsInto($('#apple-track'), D.apple||[]);
  renderCardsInto($('#new-track'), D.new||[]);
  renderCardsInto($('#hot-track'), D.hot||[]);
  renderCardsInto($('#popular-grid'), D.popular||[]);
  renderCardsInto($('#feature-grid'), D.feature||[]);
  // clip
  const clipTrack = $('#clip-track');
  clipTrack.innerHTML = (D.clip||[]).map(clipCard).join('');
  bindClip(document);
  // brands home
  $('#brand-track').innerHTML = (D.brandsHome||[]).map((b,i)=>`
    <div class="brand-tile ${i===0?'sel':''}"><a href="/brands"><div class="bt"><img src="${b.img}" alt="${b.name}" loading="lazy"></div><div class="bn">${b.name}</div></a></div>`).join('');
  $$('#brand-track .brand-tile a').forEach((a,i)=>{
    if(i!==0) a.addEventListener('click', e=>{ e.preventDefault(); $$('#brand-track .brand-tile').forEach((t,j)=>t.classList.toggle('sel', j===i)); toast(a.textContent.trim()); });
  });
  // banners
  $$('img[data-banner]').forEach(img=>{ img.src = (D.banners||[])[+img.dataset.banner] || ''; });
  // blog home 3
  $('#blog-track').innerHTML = (D.blogHome||[]).map(blogCard).join('');
  // trust
  const trust = [
    [I.shield,'100% Genuine<br>Products'],[I.rocket,'Super fast<br>Delivery'],[I.cardic,'36 Months<br>Installments'],
    [I.swap,'2 Years<br>Replacement'],[I.tagic,'Best Price in<br>Bangladesh']
  ];
  $('#trust-grid').innerHTML = trust.map(([ic,t])=>`<div class="trust-card"><div class="ic">${ic}</div><p>${t}</p></div>`).join('');
  // countdown + tabs + carousels
  startCountdown($('#flash-count'));
  ['sec-flash','sec-trending','sec-new'].forEach(id=>{ const s=document.getElementById(id); if(s) bindTabs(s); });
  initCarousels();
}

function renderBlogs(){
  const grid = $('#blog-grid');
  grid.innerHTML = (D.posts||[]).map(blogCard).join('');
  const pag = $('#pagination');
  const items = ['<button disabled>Prev</button>','<button class="on">1</button>','<button>2</button>','<button>3</button>','<span style="border:none">…</span>','<button>42</button>','<button>Next</button>'];
  pag.innerHTML = items.join('');
  $$('button',pag).forEach(b=>b.addEventListener('click', ()=>{ if(b.disabled) return; $$('button',pag).forEach(x=>x.classList.remove('on')); if(/^\d+$/.test(b.textContent)) b.classList.add('on'); }));
  $$('[data-blogtab]').forEach(t=>t.addEventListener('click', ()=>{
    $$('[data-blogtab]').forEach(x=>x.classList.remove('active')); t.classList.add('active');
    grid.innerHTML = (D.posts||[]).map(blogCard).join('');
  }));
}

function renderBrands(){
  const grid = $('#brand-grid');
  const all = D.brandsPage||[];
  const draw = (list)=>{ grid.innerHTML = list.map(b=>`
    <a class="brand-card" href="#" onclick="return false"><span class="blogo">${b.img?`<img src="${b.img}" alt="${b.name}" loading="lazy">`:`<span class="noimg">No image available</span>`}</span><span class="bn">${b.name}</span></a>`).join('');
    $('#brand-empty').style.display = list.length? 'none':'block';
  };
  draw(all);
  const alpha = $('#alpha');
  const letters = ['All', ...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'];
  alpha.innerHTML = letters.map((l,i)=>`<button class="${i===0?'active':''}" data-letter="${l}">${l}</button>`).join('');
  let letter='All';
  const apply=()=>{
    const q = ($('#brand-search').value||'').trim().toLowerCase();
    draw(all.filter(b => (letter==='All' || b.name.toUpperCase().startsWith(letter)) && (!q || b.name.toLowerCase().includes(q))));
  };
  $$('button',alpha).forEach(b=>b.addEventListener('click', ()=>{ $$('button',alpha).forEach(x=>x.classList.remove('active')); b.classList.add('active'); letter=b.dataset.letter; apply(); }));
  $('#brand-search').addEventListener('input', apply);
}

function renderEmi(){
  const e = D.emi; if(!e) return;
  const months = ['3 Months','6 Months','9 Months','12 Months','18 Months','24 Months','36 Months'];
  const table = (cap, heads, rows, firstCells) => `
    <div class="emi-tablewrap"><table class="emi"><caption class="emi-cap">${cap}</caption><thead>${heads}</thead><tbody>
    ${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}
    </tbody></table></div>`;
  const head1 = `<tr><th rowspan="2">Name of Banks</th><th rowspan="2">Minimum Transaction</th><th colspan="7">Percentage</th></tr><tr>${months.map(m=>`<th style="font-weight:400">${m}</th>`).join('')}</tr>`;
  const head2 = `<tr><th rowspan="2">Name of Banks</th><th colspan="7">Percentage (Approx..)</th></tr><tr>${months.map(m=>`<th style="font-weight:400">${m}</th>`).join('')}</tr>`;
  const lis = (txt)=> txt.split('. ').map(s=>`<li>${s.trim()}${s.trim().endsWith('.')?'':'.'}</li>`).join('');
  const E = '<p class="emi-empty"></p>';
  $('#emi-box').innerHTML = `
    <p class="intro">${e.intro1}</p>
    <p class="intro" style="margin-top:24px;margin-bottom:24px">${e.intro2}</p>
    <div class="emi-spacer"></div>
    ${table(e.cap1, head1, e.table1)}
    <p class="emi-sub">${e.intro3}</p>
    ${E}${E}
    ${table(e.cap2, head2, e.table2)}
    ${E}${E}
    <p class="pay-t">Payment charges for QR / Link payment</p>
    ${E}
    <ul class="emi-pay">${lis(e.pay1)}</ul>
    ${E}
    <p class="pay-t">Payment charges for website direct payment</p>
    ${E}
    <ul class="emi-pay">${lis(e.pay2)}</ul>
    ${E}${E}`;
}

function renderShop(){
  $('#store-search-icon').innerHTML = I.search;
  const cities = ['All','Bogura','Chattogram','Cumilla','Deira','Dhaka','Khulna','Rajshahi'];
  const pills = $('#city-pills');
  pills.innerHTML = cities.map((c,i)=>`<button class="city-pill ${i===0?'active':''}" data-city="${c}">${c}</button>`).join('');
  const nearby = $('#nearby-grid'), grid = $('#store-grid');
  nearby.innerHTML = (D.stores||[]).slice(0,3).map(storeCard).join('');
  bindStores(nearby);
  let city='All';
  const apply=()=>{
    const q = ($('#store-search').value||'').trim().toLowerCase();
    const list = (D.stores||[]).filter(s => (city==='All' || s.city===city) && (!q || (s.name+' '+s.addr).toLowerCase().includes(q)));
    grid.innerHTML = list.map(storeCard).join('');
    bindStores(grid);
    $('#store-empty').style.display = list.length? 'none':'block';
  };
  apply();
  $$('.city-pill',pills).forEach(b=>b.addEventListener('click', ()=>{ $$('.city-pill',pills).forEach(x=>x.classList.remove('active')); b.classList.add('active'); city=b.dataset.city; apply(); }));
  $('#store-search').addEventListener('input', apply);
}

function initPage(){
  if(window.__dazzleInit) return; window.__dazzleInit = true;
  renderHeader();
  renderFooter();
  renderBottomNav();
  const page = document.body.dataset.page;
  if(page==='home') renderHome();
  else if(page==='blogs') renderBlogs();
  else if(page==='brands') renderBrands();
  else if(page==='emi') renderEmi();
  else if(page==='shop') renderShop();
}
initPage();
document.addEventListener('DOMContentLoaded', initPage);