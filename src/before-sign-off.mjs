import {dramaCardLinks,dramaCrumb,dramaFooter,dramaPreview} from './ai-dramas.mjs';
import {aiGameCovers,renderAiGameCard} from './ai-game-card.mjs';

const slug = 'before-sign-off';
const title = '停播之前';
const version = '0.7.3';
const status = `Unity · Windows ${version} 本地试玩`;
export const beforeSignOffSummary = '十二年前的站务录音，今晚该不该播？你是深夜电台主持人林渡。接听来电、核对返航记录，在开播前决定是接入母带，还是再等一位证人。';

const scenes = [
  {
    id: 'opening', nav: '故事开场', title: '从凌晨的电台走到雨中的码头',
    description: '开场把雨窗、话筒和台本留在同一个镜头里，先交代主持人值夜的处境。跟着来电线索，故事从室内转向码头，人物在门边停下等待玩家决定调查方向。如果想在播出前等到证人，得先查过线路、整理好来话打印条。前面的调查决定了话筒打开时还有哪些选择。',
    shots: [
      {id:'opening', label:'电台开场', alt:'主持人坐在雨窗、台灯与话筒旁，底部显示对白字幕', caption:'台灯和雨窗先交代夜间电台的空间，台词接着把注意力引向来电。'},
      {id:'harbor', label:'码头镜头与调查选项', alt:'人物在雨中的码头门边回头，画面下方有两个调查选项', caption:'切到雨港后，人物留在同一场景里等待玩家选择先查哪里。'},
    ],
  },
  {
    id: 'choice', nav: '影片内选择', title: '在画面里完成一次长按抉择',
    description: '播报前，监控台仍在播放带环境动效的等待循环，四个选项在底部依次淡入。焦点停在哪一项，下方就显示它的说明。长按时显示进度环，确认后当前选项亮起，其余淡下，分支首帧准备好再接回正片。',
    shots: [
      {id:'choice-hold', label:'长按确认中', alt:'序章监控台仍在播放，底部选项旁显示长按进度环', caption:'按住选项时可以从进度环判断还要等多久。'},
      {id:'choice', label:'选项已确认', alt:'序章监控台画面中，已确认的选项亮起，其余三个淡下', caption:'用暖色和亮度变化交代选择结果，再播放相应分支。'},
    ],
  },
  {
    id: 'manifest', nav: '返航名单', title: '三号艇，为什么只记了末站？',
    description: '返航名单上只写了北码头。先查救生衣，会发现领了两件，柜里却只剩一件。追问「转交」给谁，船工才提起旧石阶。换条路去查靠岸灯，高灯和低灯的记录里竟都有三号艇。是两趟航程，还是同一趟多停了一站？带着这个问题去核对原始名单，才知道哪一行漏记了。',
    shots: [
      {id:'vest', width:2560, height:1440, label:'查救生衣单', alt:'柜内挂着一件救生衣，旁边有两枚吊签', caption:'先让玩家看出数量对不上，再顺着转交记录追问下船地点。'},
      {id:'light', width:2560, height:1440, label:'去看靠岸灯', alt:'靠岸灯前，画面给出核对原始名单和照亮旧石阶两个选项', caption:'两处靠岸都有记录。可以回头核原始名单，也可以先照亮旧石阶。'},
    ],
  },
  {
    id: 'evidence', nav: '线索与查证', title: '看懂镜头里的线索，才能推进调查',
    description: '第二章用候班簿和照明记录交代遗漏的靠岸信息，在取证场景下方直接给出查证选项。第三章把写有「清场完毕」的抄条和未签字的现场确认栏放在一起，让玩家从镜头里判断口头回复与纸面记录是否一致。',
    shots: [
      {id:'evidence', label:'第二章 · 候班簿查证', alt:'手翻开候班记录，影片下方叠加查证题选项', caption:'查证问题直接叠在道具镜头上，作答时仍可以看着线索。'},
      {id:'evidence-documents', label:'第三章 · 抄条与确认栏', alt:'手指着空白的现场确认栏，旁边抄条写有清场完毕', caption:'用同框特写把两份记录的矛盾交给玩家发现。'},
    ],
  },
  {
    id: 'story-map', nav: '分支回看', title: '沿线路图回到关键抉择',
    description: '线路图用缩略图标出抉择节点，用连线交代走过的正片和已解锁的结果。图里区分章节通关、分支结局和断讯结局。选中走过的节点，可以直接回到当时的等待画面再做一次选择。',
    shots: [
      {id:'story-map', label:'线路图', alt:'第一章线路图显示可回溯的选择、正片之间的连线与分支结局', caption:'查看当前节点和已经走过的分支。'},
      {id:'replay', label:'回到原抉择', alt:'从档案重进后，雨夜的空椅、台灯和选择按钮重新出现', caption:'从线路图重进后，影片从对应的选择循环继续。'},
    ],
  },
  {
    id: 'chapters', nav: '章节进度', title: '从章节目录接着看',
    description: '章节目录把当前进度和后续入口放在同一屏。Windows 本地试玩包含序章、第一至第四章和终章，共六章。玩家通过上一章的结局打开下一章。',
    shots: [
      {id:'chapters', label:'六章目录', alt:'章节目录展示序章至终章的章节入口，灰阶表示当前存档尚未解锁', caption:'用画面与灰阶状态对应剧情进度和解锁条件。'},
    ],
  },
  {
    id: 'endings', nav: '结局档案', title: '将当前的结果留在片尾，再收进结局册',
    description: '结局卡在正片播完后淡入，场景和人物仍留在画面里。结局册记录已经解锁的结果，和线路图一起帮助玩家找回漏掉的选择。',
    shots: [
      {id:'ending-clear', label:'片尾结局卡', alt:'人物还留在雨夜值班室的镜头中，底部淡入章节结局卡', caption:'片尾卡接在场景演出后，给玩家看清这次选择的结果。'},
      {id:'endings', label:'结局册', alt:'结局册显示已收录的分支名称，未收录条目使用占位状态', caption:'查已走过的结局，再决定是否回线路图探索其他路线。'},
    ],
  },
];

function renderShot({id,label,alt,caption,width=1920,height=1080}) {
  const src = `../../assets/${slug}/${id}.webp`;
  return `<figure data-shot-format="landscape">
    <a class="taptap-image-link" href="${src}" aria-label="放大${label}原图"><img src="${src}" width="${width}" height="${height}" loading="lazy" decoding="async" alt="${alt}"></a>
    <figcaption><strong>${label}</strong>${caption}</figcaption>
  </figure>`;
}

export function renderBeforeSignOffEntry() {
  return renderAiGameCard({id:slug,title,description:beforeSignOffSummary,
    tags:['互动电影','悬疑分支','线路回看'],status,href:'projects/before-sign-off/',...dramaCardLinks(slug)});
}

export function renderBeforeSignOffBody() {
  const cover = aiGameCovers[slug];
  const coverSrc = '../../' + cover.src;
  return `<main id="main" class="detail-main wrap">
    <nav class="breadcrumbs" aria-label="面包屑"><a href="../../index.html#${slug}" data-return-home>返回个人作品</a><span aria-hidden="true">/</span>${dramaCrumb(slug)}<span>${title}</span></nav>
    <div class="recent-game-visual">
      <header class="detail-hero">
        <p class="eyebrow">互动电影 · 悬疑叙事</p>
        <h1>${title}<span class="title-dot">.</span></h1>
        <p class="detail-lede">${beforeSignOffSummary}</p>
        <p class="record-source">${status}</p>
        ${dramaPreview(slug)}
      </header>
      <figure class="taptap-hero-shot" data-shot-format="landscape">
        <a class="taptap-image-link" href="${coverSrc}" aria-label="放大实机主菜单原图"><img src="${coverSrc}" width="${cover.width}" height="${cover.height}" loading="eager" decoding="async" fetchpriority="high" alt="${cover.alt}"></a>
        <figcaption>Windows ${version} 主菜单。下方截图均来自同一版本的实际演出与交互。</figcaption>
      </figure>
    </div>
    <nav class="taptap-section-nav" aria-label="本页内容">${scenes.map(scene=>`<a href="#${scene.id}">${scene.nav}</a>`).join('')}</nav>
    ${scenes.map(scene=>`<article id="${scene.id}" class="ring-haven-section" aria-labelledby="${scene.id}-title">
      <div class="game-design-copy"><h2 id="${scene.id}-title">${scene.title}</h2><p>${scene.description}</p></div>
      <div class="taptap-shot-grid" data-shot-count="${scene.shots.length}">${scene.shots.map(renderShot).join('')}</div>
    </article>`).join('')}
    <section class="ring-haven-section" aria-labelledby="film-edit-title">
      <h2 id="film-edit-title">把生成镜头接进同一场戏</h2>
      <p>生成素材用于补人物反应、手部动作和转场景别。剪辑时对照前后姿态、光线与台词时码，把 80 段正片、20 段选项等待循环和主界面统一到 1440p。播报前的等待镜头沿用原场景重渲，保留原配音与字幕时码。Windows 实包已校验 20 个选择循环和 12 个结局。</p>
    </section>
    ${dramaFooter(slug)}
  </main>`;
}
