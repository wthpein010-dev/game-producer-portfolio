(() => {
  const updateNavs = [...document.querySelectorAll('.chapter-rail, .personal-work-nav')].map(nav => {
    const links = [...nav.querySelectorAll('a[href^="#"], a[data-section]')].map(link => ({
      link,
      target: document.getElementById(link.dataset.section || link.hash.slice(1)),
    })).filter(({target}) => target);
    const scope = nav.closest('section');
    let active;
    return readingLine => {
      const withinScope = scope.getBoundingClientRect().bottom > readingLine;
      const next = withinScope
        ? links.findLast(({target}) => target.getClientRects().length > 0 && target.getBoundingClientRect().top <= readingLine)?.link
        : undefined;
      if (next === active) return;
      active?.removeAttribute('aria-current');
      next?.setAttribute('aria-current', 'location');
      active = next;
    };
  });

  let frame;
  const refreshNavs = () => {
    if (frame !== undefined) return;
    frame = requestAnimationFrame(() => {
      const readingLine = innerHeight * .42;
      updateNavs.forEach(update => update(readingLine));
      frame = undefined;
    });
  };
  addEventListener('scroll', refreshNavs, {passive: true});
  addEventListener('resize', refreshNavs);
  addEventListener('hashchange', refreshNavs);
  addEventListener('pageshow', refreshNavs);
  document.addEventListener('toggle', refreshNavs, true);
  document.addEventListener('work-filter-change', refreshNavs);
  refreshNavs();

  const preview = document.getElementById('fading-shadows-preview');
  const previewLink = document.querySelector('#fading-shadows a[href="projects/fading-shadows/#fading-play"]');
  if (preview && previewLink && typeof window.HTMLDialogElement?.prototype.showModal === 'function') {
    let dialog;
    let video;
    previewLink.setAttribute('aria-haspopup', 'dialog');
    previewLink.addEventListener('click', event => {
      if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      if (!dialog) {
        dialog = preview.content.firstElementChild.cloneNode(true);
        video = dialog.querySelector('video');
        dialog.addEventListener('close', () => video.pause());
        document.body.append(dialog);
      }
      dialog.showModal();
      void video.play().catch(() => {});
    });
  }

  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const observer = new IntersectionObserver(entries => {
    for (const {target, isIntersecting} of entries) {
      if (!isIntersecting) continue;
      target.classList.add('home-motion-in-view');
      observer.unobserve(target);
    }
  }, {threshold: .12});
  document.querySelectorAll('.producer-skills, .project-gallery-grid li, #selected :is(.ai-game-card, .hub-tool-feature, .hub-catalog-item, #ai-pocket)')
    .forEach(target => observer.observe(target));
})();

(() => {
  const motion = matchMedia('(prefers-reduced-motion: no-preference)');
  const timeline = document.querySelector('.career-timeline');
  const companies = [...document.querySelectorAll('.company-entry')];
  const labels = {
    top:'个人介绍', 'career-cases':'代表项目', 'producer-skills':'策划技能点',
    'project-gallery':'更多项目', experience:'工作经历',skills:'项目技能',
    'ai-collaboration':'研发协作', selected:'个人作品', 'mobile-games':'手游',
    'wechat-works':'微信小游戏', 'steam-games':'Steam 游戏', 'hub-games':'电脑与网页',
    'ai-dramas':'AI互动剧', 'ai-tools':'AI 应用','skill-library':'Skill 积累'
  };
  const dock = document.createElement('div');
  dock.className='page-dock';
  dock.innerHTML='<button class="dock-toggle" type="button" aria-controls="page-sections" aria-expanded="false" aria-label="打开目录">'
    + '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 5h1m0 7H4m0 7h1M10 5h10M10 12h10M10 19h10"/></svg></button>'
    + '<nav aria-label="页面目录" id="page-sections"></nav>'
    + '<a class="dock-top" href="#top" aria-label="回到顶部" title="回到顶部">↑</a>';
  const nav = dock.querySelector('nav');
  const toggle = dock.querySelector('button');
  const entries = Object.entries(labels).map(([id,label])=>{
    const target=document.getElementById(id);
    const link=document.createElement('a');
    link.href='#'+id;
    link.setAttribute('aria-label',label);
    const text=document.createElement('span');
    text.textContent=label;
    link.append(text);
    nav.append(link);
    return {target,link};
  });
  document.body.append(dock);
  const close=()=>{
    dock.classList.remove('is-open');
    toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-label','打开目录');
  };
  toggle.addEventListener('click',()=>{
    if (dock.classList.contains('is-open')) return close();
    dock.classList.add('is-open');toggle.setAttribute('aria-expanded','true');toggle.setAttribute('aria-label','关闭目录');
  });
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&dock.classList.contains('is-open')){close();toggle.focus()}
  });
  document.addEventListener('pointerdown',e=>{if(!dock.contains(e.target))close()});
  dock.addEventListener('focusout',e=>{if(!dock.contains(e.relatedTarget))close()});
  dock.addEventListener('click',e=>{
    const a=e.target.closest('a');
    if (!a || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    const target=document.getElementById(a.hash.slice(1));
    if (target.getClientRects().length) {
      e.preventDefault();e.stopPropagation();
      if (location.hash!==a.hash) history.pushState(null,'',a.hash);
      target.tabIndex=-1;target.focus({preventScroll:true});
      target.scrollIntoView({behavior:motion.matches?'smooth':'instant',block:'start'});
    }
    close();
  });
  let frame;
  function orderByPosition() {
    entries.sort((a,b)=>a.target.getBoundingClientRect().top-b.target.getBoundingClientRect().top);
    for(const entry of entries) nav.append(entry.link);
  }
  orderByPosition();
  function update() {
    frame=undefined;
    const line = innerHeight*.35;
    const bottom = scrollY+innerHeight >= document.documentElement.scrollHeight-4;
    let active,nearest=-Infinity;
    for (const entry of entries) {
      const box=entry.target.getBoundingClientRect();
      entry.link.hidden=!box.height;
      if(box.height && (box.top<=line || bottom) && box.top>=nearest) {active=entry;nearest=box.top}
    }
    for(const {link} of entries) {
      if (link===(scrollY<25?entries[0].link:active?.link)) link.setAttribute('aria-current','location');
      else link.removeAttribute('aria-current');
    }
    dock.classList.toggle('scrolled',scrollY>innerHeight*.32);
    const rect=timeline.getBoundingClientRect();
    const progress=Math.min(100, Math.max(0, 100*(line-rect.top)/Math.max(1,rect.height)));
    timeline.style.setProperty('--read',progress.toFixed(2)+'%');
    for (const entry of companies) {
      const pos=entry.getBoundingClientRect();
      entry.classList.toggle('active-company',pos.top<=line && pos.bottom>line);
    }
  }
  function schedule() {frame ??= requestAnimationFrame(update)}
  addEventListener('resize',schedule);
  matchMedia('(max-width:1010px)').addEventListener('change',orderByPosition);
  addEventListener('scroll',schedule,{passive:true});
  document.addEventListener('work-filter-change',schedule);
  if ('ResizeObserver' in window) new ResizeObserver(schedule).observe(document.body);
  update();

  // Retain the platform's wording and release stage in every label.
  for (const el of document.querySelectorAll('.ai-game-status')) {
    const status=el.textContent;
    const match=[['shipped',/已发布/],['open',/公开测试|公开试玩/],['steam',/Steam 发行筹备/],['prototype',/原型|本地模拟|预演/],['test',/试玩|测试版本/]].find(([,pattern])=>pattern.test(status));
    el.dataset.phase=match?.[0]||'development';
  }
  if (!motion.matches || location.hash) return;
  const fields = [...document.querySelectorAll('.intro-facts strong')].map(el=>{
    const label=el.textContent;
    el.setAttribute('aria-label',label);
    return {el,label,end:parseInt(label,10)};
  }).filter(f=>Number.isFinite(f.end));
  const start=performance.now();
  function count(time){
    const t=Math.min(1,Math.max(0,(time-start)/740));
    for (const {el,label,end} of fields) el.textContent=label.replace(/^\d+/,String(Math.round(end*(1-(1-t)**3))));
    if(t<1) requestAnimationFrame(count);
  }
  requestAnimationFrame(count);
})();
