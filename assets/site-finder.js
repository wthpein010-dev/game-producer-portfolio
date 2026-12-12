(() => {
  const launch = document.querySelector('.site-find-open');
  if (!launch || typeof HTMLDialogElement === 'undefined') return;
  const root = new URL('../',document.currentScript.src);
  const groups = ['全部','职业项目','个人作品','Skill','工作经历'];
  const dialog = document.createElement('dialog');
  dialog.className = 'site-finder';
  dialog.setAttribute('aria-label','全站搜索');
  dialog.innerHTML = '<div class="find-inside"><div class="find-row">'
    + '<input type="search" aria-label="输入项目、玩法、公司或 Skill" placeholder="搜索项目、玩法、公司或 Skill" autocomplete="off" autofocus>'
    + '<button type="button" class="find-close" aria-label="关闭搜索">×</button></div>'
    + '<div class="find-groups" role="group" aria-label="搜索范围"></div>'
    + '<p role="status" class="find-status"></p><div class="find-results"></div></div>';
  document.body.append(dialog);
  const field = dialog.querySelector('input');
  const list = dialog.querySelector('.find-results');
  const status = dialog.querySelector('.find-status');
  const filters = dialog.querySelector('.find-groups');
  const norm = s => s.normalize('NFKC').toLowerCase().replace(/[\s·：:《》、！!，,/-]+/gu,'');
  let group=groups[0], records, loading;
  const choices = ['中国式相亲','锦标赛','模拟经营','数值设计','互动剧','UI','Unity'];
  function update() {
    for (const button of filters.children) button.setAttribute('aria-pressed', String(button.textContent===group));
    if (!records) return;
    const words = field.value.trim().split(/\s+/u).map(norm).filter(Boolean);
    const matched = [];
    for (const record of records) {
      if (group!==groups[0] && group!==record.group) continue;
      if (!words.every(w=>record.all.includes(w))) continue;
      const rank = words.reduce((n,w)=>n+(record.title===w ? 100 : record.title.includes(w) ? 30 : record.label.includes(w) ? 8 : 1),0);
      matched.push({record,rank});
    }
    const content = document.createDocumentFragment();
    const initial = !words.length && group===groups[0];
    if (initial) {
      const tips=document.createElement('div');
      tips.className='find-tips';
      for (const term of choices) {
        const tip=document.createElement('button');
        tip.type='button';tip.textContent=term;
        tip.addEventListener('click',()=>{field.value=term;update();field.focus()});
        tips.append(tip);
      }
      content.append(tips);
    }
    status.textContent = initial ? '共 '+records.length+' 项 · 试试这些关键词' :
      matched.length ? '找到 '+matched.length+' 项' : '没有匹配的内容，试试更短的关键词或切换范围。';
    for (const {record:r} of matched.sort((a,b)=>b.rank-a.rank)) {
      const row=document.createElement('a');
      row.href=new URL(r.link,root).href;
      const badge=document.createElement('span'), title=document.createElement('strong'), copy=document.createElement('small');
      badge.textContent=r.group; title.textContent=r.name; copy.textContent=r.detail;
      row.append(badge,title,copy);content.append(row);
    }
    list.replaceChildren(content);
    list.scrollTop=0;
  }
  for (const name of groups) {
    const b=document.createElement('button');
    b.type='button'; b.textContent=name;
    b.addEventListener('click',()=>{ group=name;update() });
    filters.append(b);
  }
  function open() {
    if (document.querySelector('dialog[open]')) return;
    group=groups[0];field.value='';
    dialog.showModal();field.focus();update();
    if (records || loading) return;
    status.textContent='正在读取站内索引…';
    loading=fetch(new URL('assets/search-index.json',root),{cache:'no-cache'})
      .then(r=>{if(!r.ok)throw Error('search index');return r.json()})
      .then(rows=>{
        records=rows.map(r=>({...r,title:norm(r.name),label:norm(r.detail),all:norm([r.name,r.detail,r.group,r.terms].join(' '))}));
        update();
      }).catch(()=>{status.textContent='索引读取失败，请关闭后重试。'}).finally(()=>loading=null);
  }
  launch.hidden=false;
  if (navigator.platform.includes('Mac') && launch.querySelector('kbd')) launch.querySelector('kbd').textContent='⌘ K';
  launch.addEventListener('click',open);
  document.addEventListener('portfolio-search', event => {
    if (typeof event.detail !== 'string') return;
    open();
    field.value = event.detail;
    update();
  });
  dialog.querySelector('.find-close').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',e=>{ if(e.target===dialog || e.target.closest('a')) dialog.close() });
  field.addEventListener('input',event=>{if(!event.isComposing)update()});
  field.addEventListener('compositionend',update);
  document.addEventListener('keydown',e=>{
    if (e.isComposing) return;
    if ((e.ctrlKey||e.metaKey) && e.key.toLowerCase()==='k') {
      e.preventDefault(); if(dialog.open)dialog.close();else open();return;
    }
    if (!dialog.open) return;
    if (e.key==='Escape') {e.preventDefault();dialog.close();return}
    if (e.target===field && e.key==='Enter') {e.preventDefault();list.querySelector('a')?.click();return}
    if (!['ArrowDown','ArrowUp'].includes(e.key))return;
    e.preventDefault();
    const links=Array.from(list.querySelectorAll('a'));
    const next=links.indexOf(document.activeElement)+(e.key==='ArrowDown'?1:-1);
    (links[next]||field).focus();
  });
})();

(() => {
  const progress=document.createElement('div');
  progress.className='reading-progress';
  progress.setAttribute('aria-hidden','true');
  document.body.append(progress);
  let frame;
  function paint(){
    frame=undefined;
    const length=document.documentElement.scrollHeight-innerHeight;
    const value=length>0 ? Math.min(1,Math.max(0,scrollY/length)) : 0;
    progress.style.transform='scaleX('+value+')';
  }
  const schedule=()=>{frame ??= requestAnimationFrame(paint)};
  addEventListener('scroll',schedule,{passive:true});
  addEventListener('resize',schedule);
  if ('ResizeObserver' in window) new ResizeObserver(schedule).observe(document.body);
  paint();
})();

(() => {
  const progress=document.createElement('div');
  progress.className='reading-progress';
  progress.setAttribute('aria-hidden','true');
  document.body.append(progress);
  let frame;
  function paint(){
    frame=undefined;
    const length=document.documentElement.scrollHeight-innerHeight;
    const value=length>0 ? Math.min(1,Math.max(0,scrollY/length)) : 0;
    progress.style.transform='scaleX('+value+')';
  }
  const schedule=()=>{frame ??= requestAnimationFrame(paint)};
  addEventListener('scroll',schedule,{passive:true});
  addEventListener('resize',schedule);
  if ('ResizeObserver' in window) new ResizeObserver(schedule).observe(document.body);
  paint();
})();
