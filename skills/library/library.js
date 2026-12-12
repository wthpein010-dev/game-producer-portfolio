(() => {
  const portfolio = '../../';
  for (const existing of Object.values(existingRecords)) {
    const entry = directoryRecords[existing.source];
    directoryRecords[existing.source] = {
      ...entry, ...existing, category: entry.category, id: entry.id, author: entry.author
    };
  }
  const records = directoryRecords;
  for (const [key, item] of Object.entries(records)) {
    item.featured = Boolean(item.steps);
    Object.assign(item, guideDetails[key]);
  }
  const escapeHtml = value => String(value).replace(/[&<>"']/g, character =>
    ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[character]));
  const grid = document.querySelector('.skill-grid');
  grid.innerHTML = Object.entries(records).map(([key, item]) =>
    '<button class="skill-card" type="button" data-key="' + key + '" aria-controls="skill-note" aria-expanded="false">'
    + '<span class="card-meta"><code><span class="star" aria-label="已收藏" hidden>★</span>' + escapeHtml(item.id) + '</code><span>@' + escapeHtml(item.author) + '</span></span>'
    + '<strong>' + escapeHtml(item.title) + '</strong><span class="card-summary">' + escapeHtml(item.summary) + '</span>'
    + '<span class="card-foot"><small>' + (item.original ? '笔记与原始 Markdown' : '中文笔记')
    + (item.project ? ' · <span class="has-project">项目案例</span>' : '')
    + '</small><span class="open-label">查看详情 ↓</span></span></button>'
  ).join('');
  const cards = [...grid.querySelectorAll('.skill-card')];
  const cardByKey = new Map(cards.map(card => [card.dataset.key, card]));
  const filters = [...document.querySelectorAll('.filter')];
  const scopes = [...document.querySelectorAll('[data-scope]')];
  const note = document.querySelector('#skill-note');
  grid.append(note);
  const status = document.querySelector('#skill-count');
  const empty = document.querySelector('#skill-empty');
  const search = document.querySelector('#skill-search');
  const clear = document.querySelector('#skill-clear');
  const norm = value => value.normalize('NFKC').toLowerCase();
  const searchIndex = Object.fromEntries(Object.entries(records).map(([key, item]) =>
    [key, norm([key, item.id, item.author, item.title, item.summary, item.context,
      ...(item.steps ?? []), ...item.topics, item.check, item.project, item.example].join(' '))]
  ));

  const historyPrefix = 'portfolio.skills.';
  const recentLimit = 20;
  let sessionOnly = false;
  function loadList(name) {
    try {
      const values = JSON.parse(localStorage.getItem(historyPrefix + name) || '[]');
      if (Array.isArray(values)) return [...new Set(values.filter(key => cardByKey.has(key)))];
    } catch { sessionOnly = true; }
    return [];
  }
  function saveList(name, keys) {
    try { localStorage.setItem(historyPrefix + name, JSON.stringify([...keys])); }
    catch { sessionOnly = true; }
  }
  const saved = new Set(loadList('saved'));
  let recent = loadList('recent').slice(0, recentLimit);
  const personalHint = document.querySelector('.personal-hint');
  const homeTitle = document.title;
  const topLink = document.querySelector('.jump-filters');
  const scopeTests = {
    all: () => true,
    curated: key => records[key].featured,
    projects: key => Boolean(records[key].project),
    saved: key => saved.has(key),
    recent: key => recent.includes(key),
  };
  function updateCounts() {
    for (const button of scopes) {
      const count = Object.keys(records).filter(scopeTests[button.dataset.scope]).length;
      button.querySelector('span').textContent = count;
    }
    personalHint.textContent = sessionOnly
      ? '浏览器限制了本地存储，收藏和阅读记录仅在本页有效。'
      : '收藏和最近阅读仅保存在当前浏览器中，最近阅读保留最新 ' + recentLimit + ' 条。';
    personalHint.hidden = !sessionOnly && scope !== 'recent' && scope !== 'saved';
  }
  function markSaved(key) {
    const card = cardByKey.get(key);
    const star = card.querySelector('.star');
    star.hidden = !saved.has(key);
    if (key !== active) return;
    const toggle = note.querySelector('.toggle-save');
    toggle.setAttribute('aria-pressed', String(saved.has(key)));
    toggle.textContent = saved.has(key) ? '★ 已收藏' : '☆ 收藏';
  }

  // Keep close subjects together, with priority for other notes on the same tool.
  function recommendations(key) {
    const current = records[key];
    const tokens = entry => new Set((entry.id + ' ' + entry.title).toLowerCase().match(/[a-z0-9]+|[\u4e00-\u9fff]{2}/gu) || []);
    const names = tokens(current);
    return Object.keys(records).filter(other => other !== key).map(other => {
      const candidate = records[other];
      const common = [...tokens(candidate)].filter(t => names.has(t) && !['gh','game','游戏','开发','设计'].includes(t)).length;
      const score = common * 5 + (candidate.category === current.category ? 4 : 0)
        + (candidate.author === current.author ? 2 : 0) + (candidate.project ? 1 : 0);
      return {other, score};
    }).sort((a,b) => b.score - a.score).slice(0,3).map(({other}) =>
      '<button type="button" data-related="' + other + '">' + escapeHtml(records[other].title) + '</button>'
    ).join('');
  }

  let scope = 'all';
  let group = 'all';
  let active = null;
  let visibleCards = [];
  let recentOrder = null;

  function placeNote() {
    if (!active) return;
    const activeIndex = visibleCards.indexOf(cardByKey.get(active));
    if (activeIndex < 0) return;
    const columns = getComputedStyle(grid).gridTemplateColumns.split(' ').length;
    const rowEnd = Math.min((Math.floor(activeIndex / columns) + 1) * columns, visibleCards.length) - 1;
    if (note.previousElementSibling !== visibleCards[rowEnd]) visibleCards[rowEnd].after(note);
  }

  function show(key, navigate = false) {
    if (active) {
      const previous = cardByKey.get(active);
      previous.setAttribute('aria-expanded', 'false');
      previous.querySelector('.open-label').textContent = '查看详情 ↓';
    }
    active = key;
    note.hidden = !key;
    if (!key) {
      document.title = homeTitle;
      note.replaceChildren();
      return;
    }

    const item = records[key];
    document.title = item.title + ' · ' + homeTitle;
    recent = [key, ...recent.filter(id => id !== key)].slice(0, recentLimit);
    saveList('recent', recent);
    updateCounts();
    const selected = cardByKey.get(key);
    selected.setAttribute('aria-expanded', 'true');
    selected.querySelector('.open-label').textContent = '收起 ↑';
    const link = item.path ? portfolio + item.path : '';
    const project = item.project
      ? '<div class="project-example"><dt>项目对照</dt><dd><strong>' + escapeHtml(item.project)
        + '</strong>' + escapeHtml(item.example) + '</dd></div>'
      : '';
    const picture = item.imageSrc
      ? '<div><figure class="note-figure"><a href="' + escapeHtml(link) + '"><img src="' + escapeHtml(item.imageSrc)
        + '" alt="' + escapeHtml(item.alt) + '" width="' + item.width + '" height="' + item.height
        + '"></a><figcaption>' + escapeHtml(item.caption) + '</figcaption></figure>'
        + '<div class="note-actions"><a class="primary" href="' + escapeHtml(link) + '">查看关联项目 ↗</a></div>'
        + '<p class="project-disclosure">项目复盘 · 以作品中的设计说明方法，不代表开发时使用了这条 Skill。</p></div>'
      : '';

    const checklist = item.steps.map(step => '<li>' + escapeHtml(step) + '</li>').join('');
    const body = '<div><dt>何时使用</dt><dd>' + escapeHtml(item.context)
      + '</dd></div><div><dt>操作要点</dt><dd><ol>' + checklist
      + '</ol></dd></div><div><dt>验收检查</dt><dd>' + escapeHtml(item.check) + '</dd></div>' + project;
    const original = item.original;
    const originalSection = original
      ? '<details class="original-guide" data-document="original/' + escapeHtml(original.path) + '">'
        + '<summary>阅读上游 Markdown</summary><p class="original-credit">'
        + escapeHtml(original.repository + ' · ' + original.sourcePath + ' · ' + original.license)
        + '</p><pre aria-label="上游 Markdown 正文" tabindex="0">正在读取 Markdown…</pre>'
        + '<div class="actions"><a download href="original/' + escapeHtml(original.path) + '">下载上游 Markdown</a>'
        + '<a download href="original/' + escapeHtml(original.licensePath) + '">下载许可</a></div></details>'
      : '';


    note.innerHTML = '<div class="note-tools"><button type="button" class="toggle-save"></button>'
      + '<button type="button" data-copy="link">复制链接</button>'
      + '<button type="button" class="back-to-card">返回卡片 ↑</button></div>'
      + '<div class="note-body' + (picture ? '' : ' no-media') + '"><div><p class="subtitle">'
      + escapeHtml(item.id) + ' · @' + escapeHtml(item.author) + '</p><h2 id="note-title" tabindex="-1">'
      + escapeHtml(item.title) + '</h2><p class="note-summary">' + escapeHtml(item.summary)
      + '</p><dl class="note-definition">' + body + '</dl><p class="source-credit">'
      + escapeHtml(item.basis || '依据 SkillForge 收录指南整理 · ' + key)
      + '</p><div class="note-actions"><button type="button" data-copy="md">复制 Markdown</button>'
      + '<a download href="notes/' + key + '.md">下载中文 Markdown</a></div>'
      + originalSection + '</div>' + picture + '</div>'
      + '<nav class="related" aria-label="相关笔记"><strong>相关笔记</strong>' + recommendations(key) + '</nav>';
    note.querySelector('.note-tools').id = key;
    markSaved(key);
    placeNote();
    if (navigate) {
      note.querySelector('h2').focus({preventScroll:true});
      note.scrollIntoView({block:'start',behavior:'instant'});
    }
  }

  function refresh() {
    const terms = norm(search.value.trim()).split(/\s+/u).filter(Boolean);
    for (const button of scopes) button.setAttribute('aria-pressed', String(button.dataset.scope === scope));
    for (const button of filters) button.setAttribute('aria-pressed', String(button.dataset.group === group));
    updateCounts();
    // Freeze the recent list order while reading to avoid moving the clicked card.
    if (scope === 'recent' && !recentOrder) {
      recentOrder = recent.map(key => cardByKey.get(key));
      grid.prepend(...recentOrder);
    } else if (scope !== 'recent' && recentOrder) {
      recentOrder = null;
      grid.prepend(...cards);
    }
    visibleCards = (recentOrder || cards).filter(card => {
      const key = card.dataset.key;
      return scopeTests[scope](key)
        && (group === 'all' || records[key].category === group)
        && terms.every(term => searchIndex[key].includes(term));
    });
    const visible = new Set(visibleCards);
    for (const card of cards) card.hidden = !visible.has(card);
    status.textContent = visibleCards.length + ' 条记录';
    empty.hidden = visibleCards.length > 0;
    if (!visibleCards.length) {
      empty.querySelector('p').textContent = scope === 'saved' && !saved.size
        ? '还没有收藏。点开一条笔记，选择「收藏」即可保存在这里。'
        : scope === 'recent' && !recent.length ? '最近读过的笔记会出现在这里。'
        : '当前范围没有匹配的记录。试试更短的关键词，或重置筛选。';
    }
    clear.hidden = !search.value;
    if (active && !visible.has(cardByKey.get(active))) show(null);
    else placeNote();
  }

  function setView(nextScope = 'all', nextGroup = 'all', value = '') {
    scope = scopes.some(btn => btn.dataset.scope === nextScope) ? nextScope : 'all';
    group = filters.some(btn => btn.dataset.group === nextGroup) ? nextGroup : 'all';
    search.value = value;
    refresh();
  }
  function recordView(push = false) {
    const target = new URL(location.href);
    target.hash = active || '';
    // The copied URL contains only the note slug. Personal filters stay in browser history.
    const snapshot = {scope, group, query:search.value, key:active};
    history[push ? 'pushState' : 'replaceState']({library:snapshot}, '', target);
  }
  function restoreView() {
    const savedView = history.state?.library;
    const slug = location.hash.slice(1);
    const key = cardByKey.has(slug) ? slug : null;
    if (key && key === active) return;
    if (savedView && savedView.key === key) setView(savedView.scope, savedView.group, savedView.query);
    else setView();
    if (key && cardByKey.get(key).hidden) setView();
    show(key, Boolean(key));
    // History restoration can scroll after popstate. Anchor again once layout settles.
    if (key) requestAnimationFrame(() => {
      if (active === key) note.scrollIntoView({block:'start',behavior:'instant'});
    });
  }
  function selectNote(key) {
    if (key && cardByKey.get(key).hidden) setView();
    show(key, Boolean(key));
    recordView(Boolean(key));
  }
  function filterNotes() {
    refresh();
    recordView();
  }
  for (const filter of filters) filter.addEventListener('click', () => {
    group = filter.dataset.group;
    filterNotes();
  });
  for (const button of scopes) button.addEventListener('click', () => {
    scope = button.dataset.scope;
    filterNotes();
  });
  empty.querySelector('button').addEventListener('click', () => {
    setView();
    recordView();
    search.focus();
  });
  for (const card of cards) card.addEventListener('click', () => {
    const key = card.dataset.key;
    selectNote(active === key ? null : key);
  });
  async function copyNote(button) {
    const key = active;
    const md = button.dataset.copy === 'md';
    const url = new URL(location.href);
    url.search = '';
    url.hash = key;
    let value = url.href;
    note.querySelectorAll('.copy-status,.copy-fallback').forEach(node => node.remove());
    const message = document.createElement('p');
    message.className = 'copy-status';
    message.setAttribute('role','status');
    button.parentElement.after(message);
    if (md) {
      try {
        const response = await fetch('notes/' + key + '.md');
        if (!response.ok) throw new Error();
        value = await response.text();
      } catch {
        message.textContent = '暂时无法读取笔记，可选择下载中文 Markdown。';
        return;
      }
    }
    if (!message.isConnected) return;
    try {
      await navigator.clipboard.writeText(value);
      message.textContent = md ? '已复制中文 Markdown' : '已复制这条笔记的链接';
      setTimeout(() => message.remove(), 2300);
    } catch {
      message.textContent = '浏览器限制了自动复制，请手动复制下方内容。';
      const box = document.createElement('textarea');
      box.readOnly = true;
      box.className = 'copy-fallback';
      box.setAttribute('aria-label', md ? '中文 Markdown' : '笔记链接');
      box.value = value;
      box.rows = md ? 6 : 2;
      message.after(box);
      box.select();
    }
  }
  note.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    if (button.matches('[data-related]')) selectNote(button.dataset.related);
    if (button.matches('[data-copy]')) copyNote(button);
    if (button.matches('.back-to-card')) {
      const origin = cardByKey.get(active);
      selectNote(null);
      origin.focus({preventScroll:true});
      origin.scrollIntoView({block:'center'});
    }
    if (button.matches('.toggle-save')) {
      const key = active;
      if (saved.has(key)) saved.delete(key);
      else saved.add(key);
      saveList('saved',saved);
      markSaved(key);
      filterNotes();
      if (!active) (visibleCards[0] || empty.querySelector('button')).focus();
    }
  });

  note.addEventListener('toggle', async event => {
    const detail = event.target;
    if (!detail.matches('.original-guide') || !detail.open || detail.dataset.loaded) return;
    const reader = detail.querySelector('pre');
    try {
      detail.dataset.loaded = 'true';
      const response = await fetch(detail.dataset.document);
      if (!response.ok) throw new Error('Markdown request failed');
      reader.textContent = await response.text();
    } catch {
      delete detail.dataset.loaded;
      reader.textContent = '暂时无法读取，仍可通过下方链接下载 Markdown。';
    }
  }, true);

  search.addEventListener('input', event => { if (!event.isComposing) filterNotes(); });
  search.addEventListener('compositionend', filterNotes);
  clear.addEventListener('click', () => { search.value = ''; filterNotes(); search.focus(); });
  window.addEventListener('resize', placeNote);
  window.addEventListener('popstate', restoreView);
  window.addEventListener('hashchange', restoreView);
  topLink.addEventListener('click', event => {
    event.preventDefault();
    document.getElementById('skill-library').scrollIntoView({block:'start'});
    scopes.find(btn => btn.dataset.scope === scope)?.focus({preventScroll:true});
  });
  function updateJump() { topLink.hidden = scrollY < innerHeight; }
  window.addEventListener('scroll', updateJump, {passive:true});
  for (const key of saved) markSaved(key);
  restoreView();
  recordView();
  updateJump();
})();
