import {renderAiGameCard} from './ai-game-card.mjs';
import recentMedia from './portfolio-recent-media.json' with {type:'json'};
import nightShiftMedia from '../assets/night-shift-driver/media.json' with {type:'json'};

const media = {...recentMedia, 'night-shift-driver':nightShiftMedia.images};

export const recentGames = [
  {
    slug:'poetry-letters', title:'为你赋诗', genre:'竖屏文字解谜 / 书信叙事',
    summary:'为来信补上缺失的字，跟着校园、青春、中年和晚年四幕读完两位主角的一生。可以从停下的段落接着读，也可以翻开十个独立主题。',
    tags:['书信填字','断点续读','1,100 封信'], status:'微信小游戏 · 体验版 0.6.4', compactGallery:true,
    sections:[
      ['打开来信，从停下的地方继续','首页的章节信笺可打开下一封来信。普通关途中退出后，再点「继续主线」会恢复当前段落、已填的字和提示结果，体力只在首次进入时消耗。',['resume-home-064']],
      ['按上下文填字，发现错字可撤回','信纸聚焦当前段落，并保留相邻段落的字迹。填对的字留在原位，标出错字的字格可点回候选盘。卡住时可以把提示用在指定空格。候选字较多时，字盘分三行，当前题面仍完整显示。',['correction-064']],
      ['解开这一封，再把全文读完','答完后收起字盘、展开全文，读完再点「下一封」。如果填完最后一字时中断，回来仍可读完这封信，通关奖励只结算一次。',['letter-complete-064']],
      ['跟着四幕主线读，也能换一个主题','四幕主线共一百封信，每幕配乐独立，目录支持查看进度和回读。前十封填空由六个逐步增至十二个，用同段上下文排除歧义。另有十个独立主题，每个主题一百封信。',['theme-shelf-064']],
    ],
  },
  {
    slug:'laurel-arena', title:'沙与桂冠', genre:'竞技模拟 / 对局观战',
    summary:'从六位角斗士的赛前情报做出三场预测，再跟着场上动作、比分与回放验证自己的判断。',
    tags:['六人阵容','赛前预测','赛后回放'], status:'Unity · Windows 试玩版 0.4.0',
    sections:[
      ['先读懂选手，再预测三场胜负','每轮三场覆盖六位不同的选手，新一轮避开上轮对阵。赛前情报提示选手偏向主动推进、稳定防守或等待先手。肖像方便快速辨认，3D 展台让玩家先看到各自的待机和招牌动作，再决定押哪一侧。',['showcase-040']],
      ['同一场近身交锋，比分从 2:2 到 2:3','右方选手先踏步贴近，进攻动作在盾缘发生可见接触，比分随之更新。看回放时，先看双方怎么接近，再看接触时刻。把动作与比分放在同一屏，是为了让观众有依据回看这一分。',['shield-score-040']],
      ['控场得分与近身交手分开呈现','本场较早还有一次未发生武器接触的控场得分。观战反馈用「控场得分」与「交手得分」区分两种来源。终场比分为 3:4，可在比分走势上找转折，从关键一分入口回看，或自行拖动全场回放。',['control-score-040','result-040']],
      ['一场结束后，还要看整轮的预测','赛中固定呈现双方比分和状态，赛后将三场结果与预测合看。玩家可以用比分走势和关键回放检查之前的判断，再回去看下一轮的不同对阵。',['replay-040']],
    ],
  },
  {
    slug:'monster-workshop', title:'弹幕怪物工厂', genre:'直播互动游戏 / 怪物对战与拼装',
    summary:'在竞技场召唤怪物，用弹幕投部件和陷阱，看它掉件、换招、复活再战。拼装工坊里，观众一起投票选头部和双臂，主播照图纸装配，再把成品亮给全场。',
    tags:['弹幕投件','五座竞技场','观众投票'], status:'Web 互动版 · 本机预演',
    heroShot:'arena-robot',
    sections:[
      ['召唤入场，部件决定下一招','预演中可用礼物指令召唤赤龙、人马或鱼人。怪物自行游走，靠近对手就打约两秒。装上的部件决定能用拳击、翼拍、甩尾还是踢击，只剩头时还能使出头槌。火系部件命中会溅出火花，冰系部件会打出冰晶，受击角色会后仰。怪物可拾取跟缺失位置相符的掉件接着打。观众也能发弹幕投放部件、火焰或骨刺陷阱。',['arena-hit-parts'],'对战与招式'],
      ['五座竞技场，保持整屏可读','机械格斗场、天下武道会、冰晶峡谷、翡翠林地和赤沙遗迹各自有不同的轮廓和色彩。怪物名称跟随角色，击杀榜与互动记录放在场地外围，把中间留给移动、受击和掉件。观众刚进入画面，也能先找到自己的怪物，再看这次召唤或投件改变了什么。',['arena-dojo','arena-ice','arena-forest','arena-desert'],'五座场景'],
      ['拼装工坊，观众决定怪物长什么样','主播开单后依次选头部、左臂和右臂。观众发「投潮鳞」「投赤鳞」「投金甲」选择当前部位，截止前可改投，票数和领先材料即时可见。点赞累积为公用补给，可用于自由搭配的部位。安装时，三种材料分别以水泡、火星、金属闪光提示接合。最后观众在采集画面看到完整成品和各部位的票数。',['workshop-vote-landscape','workshop-reveal-hero'],'投票与亮相'],
      ['从投对一个部件，到协作完成整张图纸','第一关只指定潮鳞头部，另外两处可以自由搭配。第二关同时指定左右臂，第三关验收头部和双臂。指定部件除了选对材料，还得来自观众投票。没达标时，主播能照着提示重新开票。主播台和观众画面同步显示目标、验收和亮相。三关已用模拟弹幕完成本机联调，礼物触发的亮相效果也在本机预演中核对。',['stage-retry-web','stage-clear-web'],'三关协作'],
    ],
  },
  {
    slug:'last-bus-town', title:'小镇末班站', genre:'竖屏单机经营 / 山镇客运站',
    summary:'班车每 45 秒到站，带来下一轮订单。先开一扇热食窗口，备料、出餐、赚下扩建费，再经营杂货和寄存，调度三条山镇线路。',
    tags:['班次经营','三项并行业务','线路调度'], status:'Android／Windows 试玩 · 1.3.1',
    heroShot:'cover',
    sections:[
      ['班车一到，生意就开张','玩家从山镇站台的一扇热食窗起步。点门面可以进店，点站台上的旅客可以查看档案；开业后新增的档口也直接出现在画面里。每 45 秒到一班车，候餐订单会随班次更新，已经接下的餐品可以跨班做完。知道下一班快到了，就有理由提前看一眼库存。',['station'],'站台与订单'],
      ['缺一道食材，补完还能接着做这单','热食单缺料时，点订单直达补给货架，所缺食材会被标出。可以花金币采购，也可以把三件货分拣归位来补货。若仍是同一班次，回店会高亮尚在候餐的原订单，由玩家确认接单。若旅客已离站，界面会提示候餐单已更新。',['hot-food','restock'],'缺料与补给'],
      ['三个档口一起营业，下一班走哪条线','热食铺升到 2 级后可开杂货铺，升到 3 级后可开行李寄存。杂货卖出后要补库存，寄存结账后会腾出柜位。初始是山线，溪桥线增加杂货需求，晚灯环线增加寄存需求和热食小费。调度在下一班生效，玩家可以按现有库存和空柜位安排线路。',['expansion'],'扩建与调度'],
      ['把末班车开进结局，还能继续营业','小铺升到 4 级、三条线各实际发班两次、杂货与寄存各完成五笔，再登记九位旅客并做一次食单研发，就能解锁终章插画。通关后仍可继续营业。Unity UGUI 试玩版复用站台图并精简字体和贴图，1.3.1 的 Android APK 实测由 36.57 MB 降至 26.68 MB，减少 27.0%。Android 已验证覆盖安装可读旧档，Windows 试玩包已验证启动。',['finale'],'终章与试玩'],
    ],
  },
  {
    slug:'night-shift-driver', title:'我就开个夜班车！', genre:'都市互动剧 / 剧情选择与赛车',
    summary:'你是港城的夜班拖车司机。午夜前，要么跑出足够的奖金赎回家里的旧拖车，要么另想办法保住明晚的生计。接单、借车、出赛，每一个答应下来的承诺都会影响下一趟车。',
    tags:['剧情分支','三车道赛车','线路回跳'], status:'Unity · 可玩剧情原型',
    heroShot:'hero',
    sections:[
      ['午夜一到，这辆车就要易主','父亲把家里唯一的拖车送去拍卖，午夜前交 8,000 元能撤拍，隔壁热身赛的冠军奖金也正好是 8,000 元。玩家先决定去公开清点还是到后台验车，再选跑比赛、借车或接班。手里的车、钱和答应过的事，会决定下一单还能怎么接。',['scene-reference','choice'],'夜班开局'],
      ['比赛结果会写进下一场戏','三条车道上可以左右换道、踩刹车过判定点。比赛打完直接回到剧情，实测胜利分支会到账 8,000 元，改变序章能走的路线。也能选剧情模式，把注意力留给故事里的取舍。',['race','race-reference'],'赛车与赛果'],
      ['重回分歧点，看看另一种选择','从序章到第四章，线路图标出走过的节点、可重试的分歧和锁定结局。试另一条路时，会恢复当时的现金、车权和关系状态，已收录的结局留在图鉴。这样既能看见一个承诺后来影响了谁，也能回到当初再选一次。',['route-map','season-map'],'线路回看'],
      ['给关键抉择留一段等得住的镜头','正式影片按前情、选择等待和结果片段拆分。等玩家做决定时，让街边的灯光、人物反应和环境声维持场景，选定后接到对应结果。当前 Unity 原型已接入文字剧情、选择和赛车，章节路线按五章组织。桥脚街的湿路、店灯和人物站位，是拍摄夜景时要延续的要素。',['night-street'],'场景与影片设计'],
    ],
  },
];

export function renderRecentGameEntry(game, {legacyAnchor} = {}) {
  return renderAiGameCard({id:game.slug,title:game.title,description:game.summary,
    tags:game.tags,status:game.status,href:`projects/${game.slug}/`,legacyAnchor});
}

export function renderRecentGameBody(game,e) {
  const figure=(id,{featured=false}={})=>{
    const {src,width,height,alt,caption=alt}=media[game.slug].find(image=>image.id===id);
    const figureClass = featured ? ' class="taptap-hero-shot"' : game.heroShot ? '' : ' class="ring-haven-figure"';
    const linkClass = game.heroShot ? ' class="taptap-image-link"' : '';
    const loading = featured ? 'eager' : 'lazy';
    const priority = featured ? ' fetchpriority="high"' : '';
    return `<figure${figureClass} data-shot-format="${width>height?'landscape':'portrait'}"><a${linkClass} href="../../${e(src)}" aria-label="放大${e(alt)}"><img src="../../${e(src)}" width="${width}" height="${height}" alt="${e(alt)}" loading="${loading}" decoding="async"${priority}></a><figcaption>${e(caption)}</figcaption></figure>`;
  };
  const sections = game.sections.map(([title,description,shots],index)=>{
    const id = index + 1;
    const copy = `<h2 id="case-title-${id}">${e(title)}</h2><p>${e(description)}</p>`;
    const pictures = shots.map(shot=>figure(shot)).join('');
    const gallery = game.heroShot
      ? `<div class="taptap-shot-grid" data-shot-count="${shots.length}">${pictures}</div>`
      : `<div class="ring-haven-pair">${pictures}</div>`;
    const content = `${copy}${game.compactGallery ? pictures : gallery}`;
    return `<section${game.compactGallery?'':' class="ring-haven-section"'} id="case-${id}" aria-labelledby="case-title-${id}">${content}</section>`;
  }).join('');
  const sectionLinks = game.sections.map(([, , , label],index)=>label ? `<a href="#case-${index+1}">${e(label)}</a>` : '').join('');
  const heading = `<header class="detail-hero"><p class="eyebrow">${e(game.genre)}</p><h1>${e(game.title)}<span class="title-dot">.</span></h1><p class="detail-lede">${e(game.summary)}</p><p class="record-source">${e(game.status)}</p></header>`;
  const hero = game.heroShot ? `<div class="recent-game-visual">${heading}${figure(game.heroShot,{featured:true})}</div>` : heading;
  const navigation = sectionLinks ? `    <nav class="taptap-section-nav" aria-label="玩法导览">${sectionLinks}</nav>\n` : '';
  return `<main id="main" class="detail-main wrap ring-haven-page">
    <nav class="breadcrumbs" aria-label="面包屑"><a href="../../index.html#${e(game.slug)}" data-return-home>返回个人作品</a><span aria-hidden="true">/</span><span>${e(game.title)}</span></nav>
    ${hero}
${navigation}    ${game.compactGallery ? `<div class="ring-haven-section ring-haven-pair">${sections}</div>` : sections}
  </main>`;
}
