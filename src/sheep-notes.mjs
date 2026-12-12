// Public summaries use confirmed portfolio facts only. Internal project material
// and local asset catalogs are deliberately outside this module and repository.
export const sheepNotes = [
  {
    slug: 'gameplay', number: '01', label: 'DIRECTION / SYSTEMS', title: '玩法与系统',
    short: '负责玩法体验、系统需求与交互反馈，推进设计落地。',
    lead: '玩家点下一张牌时，能否判断它会露出什么，又会占掉几个槽位？',
    heading: '玩法与系统职责',
    text: '我负责玩法与系统设计。以叠层牌面为例，玩家先要认出哪些牌可选，点选后还要看清新露出的牌和剩余槽位。我结合体验测试梳理反馈，再和团队一起联调、验收。',
    readingTitle: '设计检查点',
    questions: ['被压住的牌和可以立即选择的牌是否容易区分？', '连续消除时，玩家能否跟上牌面和槽位的变化？', '槽位紧张时，下一步的风险是否清楚？'],
    boundary: '检查点以配对与入槽操作为例。',
    alt: '职责图示：整体方向与玩法系统连接在同一项游戏制作职责中',
  },
  {
    slug: 'team', number: '02', label: 'TEAM / SCHEDULE', title: '团队与排期',
    short: '在 6 人团队中拆分任务、安排联调，跟进微信和抖音两端的版本验收。',
    lead: '组织研发协作，协调排期与任务，推进微信、抖音平台的版本交付。',
    heading: '团队协作职责',
    text: '项目团队共 6 人。我负责项目排期、任务拆分、版本优先级、跨岗位联调和组内验收；程序与美术执行由对应岗位承担。',
    readingTitle: '设计检查点',
    questions: ['哪些玩法调整会影响其他岗位的工作顺序？', '哪些问题会阻断一局体验，需要优先修正？', '两端是否按同样的步骤完成了复验？'],
    boundary: '项目团队共 6 人，不等同于 6 名直接下属。',
    alt: '职责图示：六个等大的圆点表示项目团队共六人，标注团队与排期职责',
  },
  {
    slug: 'data', number: '03', label: 'DATA / ITERATION', title: '数据迭代',
    short: '结合体验测试与反馈梳理问题，推进调整并跟进复验。',
    lead: '围绕玩家对难度与失败的理解，结合关卡、操作反馈和测试表现推进玩法迭代。',
    heading: '数据迭代职责',
    text: '对于同一句“这一关太难”，我会分开看玩家在哪一步停顿、当时还剩几个空槽、是否看清可操作的牌。先明确要验证的问题，再安排修改和复验。',
    readingTitle: '设计检查点',
    questions: ['卡住时，玩家剩余的选择有多少？', '重复尝试后，玩家能否判断上一局失败的原因？', '在相同操作节点复验时，原来的问题是否仍然出现？'],
    boundary: '具体测试结果及运营数据未公开。',
    alt: '职责图示：根据试玩表现记录问题、调整设计，再复验关键步骤',
  },
];

export function renderSheepReading(e) {
  return `<section class="project-reading" id="project-reading" aria-labelledby="project-reading-title">
    <div class="section-head"><div><p class="eyebrow">PROJECT NOTES / 公开职责摘要</p><h2 id="project-reading-title">我的工作范围<span class="title-dot">.</span></h2></div><p>从牌面操作到版本验收，<br>分别看玩法、协作和调优。</p></div>
    <div class="note-cards">${sheepNotes.map(note => `<article class="note-card">
      <figure><img src="../../assets/diagrams/sheep-match-${note.slug}.svg" width="960" height="600" loading="lazy" alt="${e(note.alt)}"><figcaption>原创职责图示 · 非游戏实机画面</figcaption></figure>
      <div class="note-card-copy"><span class="panel-label">${note.number} / ${note.label}</span><h3>${e(note.title)}</h3><p>${e(note.short)}</p><a class="note-link" href="${note.slug}/">阅读公开摘要 <span aria-hidden="true">↗</span></a></div>
    </article>`).join('')}</div>
  </section>`;
}

export function renderSheepNoteBody(note, job, e) {
  return `<main id="main" class="note-main wrap"><nav class="breadcrumbs" aria-label="面包屑"><a href="../../../index.html#company-jianyou" data-return-home>职业时间轴</a><span aria-hidden="true">/</span><a href="../">羊了个羊：对对碰</a><span aria-hidden="true">/</span><span>${e(note.title)}</span></nav>
    <article class="public-note"><header class="note-heading"><p class="eyebrow">${note.number} / ${note.label}</p><span class="note-type">公开职责摘要</span><h1>${e(note.title)}<span class="title-dot">.</span></h1><p class="note-lead">${e(note.lead)}</p></header>
      <figure class="note-figure"><img src="../../../assets/diagrams/sheep-match-${note.slug}.svg" width="960" height="600" alt="${e(note.alt)}"><figcaption>原创职责图示 · 用于说明工作范围 · 非游戏实机画面</figcaption></figure>
      <div class="note-body"><section aria-labelledby="note-focus"><h2 id="note-focus">${e(note.heading)}</h2><p>${e(note.text)}</p>${note.reference?`<a class="note-link" href="${e(note.reference.url)}">${e(note.reference.label)} ↗</a><p>${e(note.reference.note)}</p>`:''}</section>
        <section class="note-questions" aria-labelledby="note-questions-title"><span class="panel-label">REVIEW / 设计复盘</span><h2 id="note-questions-title">${e(note.readingTitle)}</h2><ol>${note.questions.map(question => `<li>${e(question)}</li>`).join('')}</ol></section>
        <aside class="note-record" aria-labelledby="note-record-title"><h2 id="note-record-title">项目记录</h2><dl><div><dt>任职公司</dt><dd>${e(job.employer)}</dd></div><div><dt>角色</dt><dd>${e(job.role)}</dd></div><div><dt>时间</dt><dd>${e(job.period)}</dd></div><div><dt>工作范围</dt><dd>${e(job.scope.join('、'))}</dd></div></dl><p class="note-provenance">本公开摘要依据本人已确认的任职与职责整理。${e(note.boundary)}</p></aside>
      </div><nav class="note-navigation" aria-label="摘要阅读导航"><a class="note-return" href="../#project-reading">← 返回项目阅读入口</a>${sheepNotes.filter(item => item !== note).map(item => `<a href="../${item.slug}/">${e(item.title)} ↗</a>`).join('')}</nav>
    </article></main>`;
}

export function renderSheepNoteDiagram(note) {
  const start = `<svg xmlns="http://www.w3.org/2000/svg" width="960" height="600" viewBox="0 0 960 600" role="img" aria-labelledby="title desc"><title id="title">${note.title}职责图示</title><desc id="desc">${note.alt}</desc><style>text{font-family:'Microsoft YaHei','PingFang SC',sans-serif;fill:#382f48}.label{font:18px 'Segoe UI',sans-serif;letter-spacing:3px}.title{font-size:48px;font-weight:700}.body{font-size:28px}.small{font-size:22px;fill:#625e6c}.inverse{fill:#fff}</style>`;
  const label = `<text x="64" y="72" class="label">${note.number} / ${note.label}</text>`;
  let drawing;
  if (note.slug === 'gameplay') {
    drawing = `<rect width="960" height="600" fill="#eeeaf3"/>${label}<text x="64" y="143" class="title">从牌面到操作反馈</text><path d="M260 345 H700" stroke="#7e718d" stroke-width="3"/><rect x="64" y="257" width="370" height="185" rx="28" fill="#382f48"/><text x="110" y="332" class="label inverse">DIRECTION</text><text x="110" y="389" class="title inverse">整体方向</text><rect x="526" y="257" width="370" height="185" rx="28" fill="#d7ed92"/><text x="572" y="332" class="label">SYSTEMS</text><text x="572" y="389" class="title">玩法与系统</text><circle cx="480" cy="345" r="14" fill="#382f48"/><text x="64" y="531" class="small">配对 · 入槽 · 消除 · 结算</text>`;
  } else if (note.slug === 'team') {
    const circles = [[564,270],[674,270],[784,270],[564,390],[674,390],[784,390]].map(([x,y]) => `<circle cx="${x}" cy="${y}" r="42" fill="#d7ed92" stroke="#382f48" stroke-width="2"/>`).join('');
    drawing = `<rect width="960" height="600" fill="#eceee9"/>${label}<text x="64" y="143" class="title">团队与排期</text><text x="64" y="366" style="font-size:176px;font-weight:700">6</text><text x="204" y="292" class="body">项目团队</text><text x="204" y="337" class="body">共 6 人</text>${circles}<path d="M64 465 H896" stroke="#babdb5"/><text x="64" y="531" class="small">任务拆分 · 排期 · 联调 · 双端验收</text>`;
  } else {
    drawing = `<rect width="960" height="600" fill="#382f48"/>${label.replace('class="label"','class="label inverse"')}<text x="64" y="143" class="title inverse">数据迭代</text><rect x="64" y="233" width="832" height="118" rx="20" fill="#eeeaf3"/><text x="102" y="282" class="label">SCOPE</text><text x="102" y="325" class="body">记录停顿位置、剩余空槽与可选牌</text><rect x="64" y="378" width="832" height="118" rx="20" fill="#d7ed92"/><text x="102" y="427" class="label">REVIEW</text><text x="102" y="470" class="body">调整设计，回到相同节点复验</text><text x="64" y="554" style="font-size:22px;fill:#d4ccdf">问题定位 · 设计调整 · 复验</text>`;
  }
  return `${start}${drawing}</svg>\n`;
}
