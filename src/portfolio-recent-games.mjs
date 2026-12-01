import {renderAiGameCard} from './ai-game-card.mjs';
import media from './portfolio-recent-media.json' with {type:'json'};

export const recentGames = [
  {
    slug:'poetry-letters', title:'为你赋诗', genre:'竖屏文字解谜 / 书信叙事',
    summary:'为来信补上缺失的字，跟着校园、青春、中年和晚年四幕读完两位主角的一生。可以从停下的段落接着读，也可以翻开十个独立主题。',
    tags:['书信填字','断点续读','1,100 封信'], status:'微信小游戏 · 体验版 0.6.4',
    sections:[
      ['拆开一封信，先读眼前这一段','在江南首页选一张已开放的章节信笺，打开下一封来信。信纸只清晰显示当前题面，前后文保留模糊字迹。读懂句意后从字盘选字，填对的字随落笔音写回正文。',['home-064','first-letter-064']],
      ['错字可以撤回，提示落到具体空格','错字用红色和撤回角标区分。点它可以把字退回候选盘，已经确认的字继续留在原位。卡在某一处时，可以先选定空格再用提示，保留其余部分的推理。',['correction-064','hint-064']],
      ['暂时合上，回来从原处续读','普通关退出后会恢复当前段落、已经填入的字和提示结果，体力只在首次进入时消耗。如果填完最后一字时中断，回来可以继续展开全文，奖励只结算一次。首关尚未完成的新手引导仍从头开始。',['resume-home-064','letter-complete-064']],
      ['小屏上也留得下三行字盘和上下文','候选字较多时，三行字盘会和完整的当前题面同时显示。相邻的模糊段落各保留至少一行。答完后让出字盘区域展读全文，放大的阅读空间让玩家看清信件，也方便接着翻下一封。',['compact-deck-064','letter-turn-064']],
      ['逐封提高难度，答案有上下文可查','前十封填空由六个逐步增至十二个。策划可逐段配置题面、答案和候选字，用完整的上下文排除歧义。以《失物招领室》为例，时间线索留在同一段，玩家能根据正文推断答案。七个主题的关键剧情节点更换了插画。',['theme-letter-064','chapter-home-064']],
      ['沿着来信目录回读，也能换一个故事','四幕主线共有一百封信，每幕有独立配乐。目录按组显示进度，方便回读已通关的信。主题集集中呈现十个百关主题，与主线共一千一百封。12 月 1 日的 0.6.4 版本通过 1,100 封配置校验、主线 100 封通关回归和 19 种微信安全区模拟检查。',['directory-064','theme-shelf-064']],
    ],
  },
  {
    slug:'laurel-arena', title:'沙与桂冠', genre:'竞技模拟 / 对局观战',
    summary:'从六位角斗士的赛前情报做出三场预测，再跟着场上动作、比分与回放验证自己的判断。',
    tags:['六人阵容','赛前预测','赛后回放'], status:'Unity · Windows 试玩版 0.4.0',
    sections:[
      ['先读懂选手，再预测三场胜负','每轮三场覆盖六位不同的选手，新一轮避开上轮对阵。赛前情报提示选手偏向主动推进、稳定防守或等待先手。肖像方便快速辨认，3D 展台让玩家先看到各自的待机和招牌动作，再决定押哪一侧。',['roster-040','showcase-040']],
      ['同一场近身交锋，比分从 2:2 到 2:3','右方选手先踏步贴近，进攻动作在盾缘发生可见接触，比分随之更新。看回放时，先看双方怎么接近，再看接触时刻。把动作与比分放在同一屏，是为了让观众有依据回看这一分。',['approach-040','shield-score-040']],
      ['控场得分与近身交手分开呈现','本场较早还有一次未发生武器接触的控场得分。观战反馈用「控场得分」与「交手得分」区分两种来源。终场比分为 3:4，可在比分走势上找转折，从关键一分入口回看，或自行拖动全场回放。',['control-score-040','result-040']],
      ['一场结束后，还要看整轮的预测','赛中固定呈现双方比分和状态，赛后将三场结果与预测合看。玩家可以用比分走势和关键回放检查之前的判断，再回去看下一轮的不同对阵。',['match-040','replay-040']],
    ],
  },
  {
    slug:'monster-workshop', title:'怪物拼装工坊', genre:'直播互动原型 / 部件拼装',
    summary:'观众投票选出怪物部件，主播按图纸装配和验收。从单部件练到头部与双臂同时达标，观众可以在同屏看结果。',
    tags:['弹幕投票','三关协作','出画回执'], status:'Web 1.0.1 · 三关本机联调',
    sections:[
      ['弹幕选部件，主播负责最后一装','以「赤龙」的头部投票为例。主播开工后选定部位，观众发「投潮鳞」可把票投给对应头部，截止前能改投。主播可选择有票的部件，也可以用点赞累积的公共补给安装尚未得票的部件。验收时同步亮相，并保留各部位票数和补给标记，刚进场的观众也能看懂成品的来历。',['vote','reveal']],
      ['一条互动进入工坊，怎样确认观众看得到','1.1.26 本机联调用模拟评论、点赞和礼物分别验证。评论改变票面，点赞更新补给，礼物进入队列等待动效。采集窗隐藏时，待处理互动仍可接收。恢复画面后，主播台等采集画面确认呈现再显示「已出画」，测试礼物有单独标识。私密房实际试播仍待完成。',['queued-1126','receipts-1126']],
      ['装齐不等于通过图纸验收','Web 1.0.1 的第一关要求用观众投票选出的潮鳞装头部，另外两处允许自由搭配。装齐但头部不符时，主播与观众都能看到未达标，主播可重新开票再试。第二关同时检查左臂和右臂，两处都要满足图纸并来自观众投票。',['stage-retry-web','stage-double-web']],
      ['三处都达标，才完成整轮协作','第三关同时验收头部与双臂。当前目标和完成勾选在主播台与观众竖屏同步显示。11 月 29 日的 Web 本机验收使用模拟互动走通三关，评论和点赞支持协作，礼物只用于亮相展示。',['stage-clear-web']],
    ],
  },
];

export function renderRecentGameEntry(game, {legacyAnchor} = {}) {
  return renderAiGameCard({id:game.slug,title:game.title,description:game.summary,
    tags:game.tags,status:game.status,href:`projects/${game.slug}/`,legacyAnchor});
}

export function renderRecentGameBody(game,e) {
  const figure=id=>{
    const {src,width,height,alt,caption=alt}=media[game.slug].find(image=>image.id===id);
    return `<figure class="ring-haven-figure" data-shot-format="${width>height?'landscape':'portrait'}"><a href="../../${e(src)}" aria-label="放大${e(alt)}"><img src="../../${e(src)}" width="${width}" height="${height}" alt="${e(alt)}" loading="lazy" decoding="async"></a><figcaption>${e(caption)}</figcaption></figure>`;
  };
  return `<main id="main" class="detail-main wrap ring-haven-page">
    <nav class="breadcrumbs" aria-label="面包屑"><a href="../../index.html#${e(game.slug)}" data-return-home>返回个人作品</a><span aria-hidden="true">/</span><span>${e(game.title)}</span></nav>
    <header class="detail-hero"><p class="eyebrow">${e(game.genre)}</p><h1>${e(game.title)}<span class="title-dot">.</span></h1><p class="detail-lede">${e(game.summary)}</p><p class="record-source">${e(game.status)}</p></header>
    ${game.sections.map(([title,description,shots],index)=>`<section class="ring-haven-section" id="case-${index+1}" aria-labelledby="case-title-${index+1}"><h2 id="case-title-${index+1}">${e(title)}</h2><p>${e(description)}</p><div class="ring-haven-pair">${shots.map(figure).join('')}</div></section>`).join('')}
  </main>`;
}
