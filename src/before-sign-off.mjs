import {renderAiGameCard} from './ai-game-card.mjs';

const slug = 'before-sign-off';
const title = '停播之前';
const version = '0.5.26';
const status = `Unity · Windows ${version} 本地试玩`;
export const beforeSignOffSummary = '雨夜的电台里，接听来电、核对线索，在播出的影片中做出选择。沿线路图回到关键节点，看看另一种决定会改变什么。';

const scenes = [
  {
    id: 'opening', title: '让雨夜开场先建立悬疑',
    description: '雨窗、台灯、话筒和播音员的动作交代故事发生在一间值夜的电台。对白用底部单行字幕，长句在原配音时段内分页，留出画面给人物反应和关键道具。',
    alt: '电台主持人在雨窗和话筒旁核对台本，画面底部显示正文字幕',
  },
  {
    id: 'choice', title: '让抉择继续留在影片里',
    description: '第二章把「先比对名单」和「先去点灯」放进同一段雨夜演出。玩家读选项时，影片播放该抉择专属的循环。确认后保留这段画面，等分支首帧就绪再接回正片。',
    alt: '第二章的雨夜水边和旧灯特写，画面下方叠加两个剧情选项',
  },
  {
    id: 'evidence', title: '让证据改变下一步行动',
    description: '第二章用候班簿和照明记录交代遗漏的靠岸信息。玩家先核对记录，再沿影片里的选择采取行动，取证和分支都由同一段叙事承接。',
    alt: '第二章对照两份摊开的记录，画面底部给出核对证据的选项',
  },
  {
    id: 'story-map', title: '通过线路图回看关键节点',
    description: '新版线路图用缩略图展示选择，用连线串起中间正片。章节通关、分支结局和断讯结局各有不同标记。玩家可以回到已经到达的选择循环，直接从那一刻重试。',
    alt: '第三章线路图显示可回溯的选择、正片之间的连线及不同类型的结局',
  },
  {
    id: 'chapters', title: '用章节目录承接继续游玩',
    description: '章节目录把当前进度和后续入口放在同一屏。Windows 本地试玩已覆盖序章至第三章，玩家通过上一章的结局打开下一章。',
    alt: '章节目录展示序章至终章的章节入口，灰阶表示当前存档尚未解锁',
  },
  {
    id: 'endings', title: '把经历过的结局收回档案',
    description: '片尾卡在正片播完后淡入，将结果留在场景情绪中。看过的结局可在结局册回查，再结合线路图寻找漏掉的选择。',
    alt: '结局册显示已经收录的分支及其简短说明',
  },
];

export function renderBeforeSignOffEntry() {
  return renderAiGameCard({id:slug,title,description:beforeSignOffSummary,
    tags:['互动电影','悬疑分支','线路回看'],status,href:'projects/before-sign-off/',detailLabel:'查看剧情与交互设计'});
}

export function renderBeforeSignOffBody() {
  return `<main id="main" class="detail-main wrap">
    <nav class="breadcrumbs" aria-label="面包屑"><a href="../../index.html#${slug}" data-return-home>返回个人作品</a><span aria-hidden="true">/</span><span>${title}</span></nav>
    <header class="detail-hero">
      <p class="eyebrow">互动电影 · 悬疑叙事</p>
      <h1>${title}<span class="title-dot">.</span></h1>
      <p class="detail-lede">${beforeSignOffSummary}</p>
      <p class="record-source">${status}</p>
    </header>
    <nav class="taptap-section-nav" aria-label="本页内容">${scenes.map(scene=>`<a href="#${scene.id}">${scene.title}</a>`).join('')}</nav>
    <div class="game-design-stories">
      ${scenes.map(scene=>{
        const src=`../../assets/${slug}/${scene.id}.webp`;
        return `<article id="${scene.id}" aria-labelledby="${scene.id}-title">
          <div class="game-design-copy"><h2 id="${scene.id}-title">${scene.title}</h2><p>${scene.description}</p></div>
          <figure class="project-reference-image">
            <a href="${src}" aria-label="查看${scene.title}原图"><img src="${src}" width="1920" height="1080" loading="lazy" decoding="async" alt="${scene.alt}"></a>
            <figcaption>Windows ${version} 本地试玩实机</figcaption>
          </figure>
        </article>`;
      }).join('')}
    </div>
    <section class="ring-haven-section" aria-labelledby="film-edit-title">
      <h2 id="film-edit-title">把生成镜头接进同一场戏</h2>
      <p>生成素材用于补人物反应、手部动作和转场景别。剪辑时对照前后姿态、光线与原台词时码，再用 Windows 包检查正片和选择等待的衔接。${version} 版保留 53 条全高清正片，并在实包中校验了 13 个可循环的抉择节点。</p>
    </section>
    <nav class="detail-footer" aria-label="继续浏览"><a class="button primary" href="../../index.html#${slug}">返回个人作品</a></nav>
  </main>`;
}
