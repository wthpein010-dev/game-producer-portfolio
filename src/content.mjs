export const hubBase = 'https://wthpein010-dev.github.io/ai-application-hub/';
export const sourceSha = '3ad59bf1f24dcd99dcbb660e4a9186a8353cdb06';
export const profile = {
  name: '吴天昊', role: '游戏制作人',
  description: '吴天昊，游戏制作人，拥有 9 年以上游戏研发经验。通过《成语小秀才》《Wordvillas》《中国式相亲》等项目，分享休闲玩法设计、系统策划、团队协作与 AI 辅助研发实践。',
  experience: '9 年以上', projectExperience: '10 款以上',
  education: '北京联合大学 · 计算机科学与技术 · 本科 · 2015.09—2017.07'
};
export const jobs = [
  {slug:'jianyou', employer:'北京简游科技有限公司', role:'游戏制作人', period:'2026.05.18—2026.11.17', start:'2026-05-18', end:'2026-11-17', layout:'producer', teamSize:6,
    projects:[{slug:'sheep-match',title:'羊了个羊：对对碰',description:'我负责配对玩法、操作反馈与系统设计，协调团队把版本任务拆到可联调、可试玩的阶段，跟进微信和抖音两端的交付。'}],
    scope:['整体方向','玩法与系统','团队与排期','数据迭代'],
    lead:'我负责微信、抖音双端的玩法与系统设计，拆分版本任务、安排联调和验收，再根据试玩反馈确定下一轮调整顺序。',
    note:'我负责制作与统筹。团队成员分工覆盖程序、美术与发行运营。'},
  {slug:'hero-games', employer:'英雄游戏科技股份有限公司', role:'高级系统策划', period:'2025.07—2026.05.15', start:'2025-07', end:'2026-05-15', layout:'workbench',
    projects:[{slug:'crisis-dawn',title:'危机曙光',description:'把移动端的操作带到 PC 上，玩家怎样辨认提示、切换目标、读清资源数量？我负责 UI/UE 和 HUD 调整，制定显示规范，并跟进家园与公会的体验优化。'}],
    scope:['SOC 项目 PC 端移植','UI/UE 重构','HUD 与操作逻辑','家园及公会调优','问题整理与跨岗位推进'],
    lead:'在约 10 人的系统组里，我负责 SOC 项目 PC 端的界面与操作调整，制定中英文数值显示和红点规范，也参与了家园、公会调优。'},
  {slug:'bolang',employer:'北京波浪科技有限公司',role:'主策划 / 执行制作人',period:'2022.07—2025.07',start:'2022-07',end:'2025-07',layout:'duology',
    projects:[{slug:'matchmaking-inc',title:'中国式相亲',description:'玩家既是相亲会所的经营者，也有自己的感情线。我负责系统搭建、剧情大纲和验收，把城市招募、会员配对和角色关系串进会所经营。',publicSource:'https://store.steampowered.com/app/2103130/?l=schinese',productContext:'现代都市背景的恋爱养成与模拟经营游戏。玩家接手相亲会所，招募会员、按需求撮合关系，并在城市探索与情感选择中推进故事。'},
      {slug:'vanity-fair',title:'名利游戏',description:'同一句对白选了不同答案，故事会在哪里汇合？我负责全部系统界面功能和线路图绘制与摆放，参与分支线路设计、数值奖励设计与配置。',publicSource:'https://store.steampowered.com/app/2758000/?l=schinese',productContext:'以娱乐圈与导演人生为背景的真人互动叙事游戏。玩家跟随陆远，在权力、金钱与情感之间作出选择，推动多条故事线并走向不同结局。'}],
    scope:[],lead:'在《中国式相亲》负责系统框架、剧情大纲和验收。在《名利游戏》负责系统界面和分支线路图，参与线路设计与奖励配置。'},
  {slug:'muyou',employer:'北京牧游科技有限公司',role:'主策划',period:'2021.05—2022.07',start:'2021-05',end:'2022-07',layout:'blueprint',
    projects:[{slug:'my-town',title:'我的小镇',description:'我负责经营数值、任务、宝箱、图鉴、新手引导和角色美术需求。以开店为例，玩家既要决定先卖什么，也要判断下一笔钱该花在货品升级还是店铺扩容上。'}, {slug:'zuoyaoji-x',title:'作妖计',description:'我撰写并修订魔罩、魔宠系统方案。魔罩侧重防护投入与收益，魔宠需要在培养、技能搭配和出战顺序之间做选择。'}],
    scope:['从 0 到 1 的玩法与系统','经营数值与配置','任务、宝箱与新手引导','魔罩与魔宠成长系统','UI/UE与美术需求交付'],lead:'从零搭建经营玩法和系统，设计《我的小镇》的任务、宝箱、图鉴、引导和经营数值，另为《作妖计》设计魔罩与魔宠养成规则。'},
  {slug:'beta',employer:'北京贝塔科技股份有限公司',role:'高级系统策划',period:'2020.03—2021.02',start:'2020-03',end:'2021-02',layout:'board',
    projects:[{slug:'word-villas',title:'Wordvillas',description:'通关之后，玩家为什么还想再拼一局？我设计锦标赛、分支剧情、限时活动和投骰子玩法，从 UI/UE 原型跟进到开发、测试和上线。'}, {slug:'words-with-colors',title:'Words with Colors',description:'参与颜色目标拼词游戏，负责图鉴收集系统设计，把关卡收集、主题照片解锁和奖励反馈连成一条成长路径。'}],
    scope:['系统调优','新手留存分析','锦标赛与分支剧情','运营活动','立项及项目进度管理'],lead:'在约百人规模的项目团队中，我与程序、美术和剧情组协作，推动 Wordvillas 的锦标赛和分支剧情上线，也参与排期、任务拆分与组内验收。'},
  {slug:'haoteng',employer:'北京豪腾嘉科科技有限公司（疯狂游戏）',role:'主策划',period:'2018.02—2020.03',start:'2018-02',end:'2020-03',layout:'archive',
    projects:[{slug:'idiom-scholar',title:'成语小秀才',description:'一局只需要补全几个空格，长期目标却可以是从穷秀才一路考取功名。我是这个项目的唯一策划，主导成语答题、科举题材包装与角色养成。'}, {slug:'train-king',title:'谁是火车王',description:'我以主策划身份参与这款合成经营游戏。车辆等级和拖动位置决定了列车会合并、换位还是上轨工作。关键是让玩家松手前就能判断结果。'}, {slug:'versatile-dog',title:'百变汪星人',description:'我以主策划身份参与项目，撰写养成经营立项方案。狗场容量有限，玩家需要在培养现有狗狗、扩大场地和收集新品种之间分配资源。'}],
    scope:[],lead:'我是《成语小秀才》的唯一策划，主导成语填字和科举养成设计，也担任《谁是火车王》和《百变汪星人》的主策划。'},
  {slug:'iceshi',employer:'北京冰狮科技有限公司',role:'QA 经理 / 游戏策划',period:'2017.03—2018.01',start:'2017-03',end:'2018-01',layout:'lab',
    projects:[{slug:'paper-girl',title:'纸片少女',description:'我参与关卡调优。玩家拖动多层纸片，让原本分离的平台与楼梯对接，再引导安妮穿过场景。'}, {slug:'creation-factory',title:'造物梦工厂',description:'我参与主支线任务设计，让 NPC 提出的委托带着玩家去接单、搭配玩偶部件和经营店铺。'}],
    scope:['测试管理','关卡调优','资源整理','文案与主支线任务'],lead:'我从测试管理做起，参与《纸片少女》的关卡调优和《造物梦工厂》的主支线任务设计，同时承担资源整理与文案工作。'}
];
export const skills = [
  {title:'玩法与系统',text:'决定玩家一局里做什么、结算后得到什么，以及为什么愿意再玩一局。',links:[['简游任职职责','experience/jianyou/?section=scope'],['从 0 到 1 的系统','experience/muyou/?section=scope'],['任务与经营设计','projects/my-town/#town-delivery']]},
  {title:'制作与推进',text:'把版本需求分给各岗位，明确前后依赖、联调时间和验收标准。',links:[['协作方法与管理实践','skills/ai-collaboration/#ownership'],['项目统筹与交付','experience/jianyou/'],['跨组协作与 PM','experience/beta/#work-value']]},
  {title:'交互与体验',text:'从新手第一次点击，到 PC 端鼠标操作和 HUD 提示，检查每一步的结果是否符合预期。',links:[['PC 端移植与重构','experience/hero-games/'],['新手留存分析','experience/beta/?section=scope']]},
  {title:'测试与质量',text:'从正常流程出发，再检查中断恢复、重复操作和条件不足时的提示。',links:[['QA 与游戏策划','experience/iceshi/'],['需求验收实践','#case-gamespec']]},
  {title:'AI 协作与原型',text:'用 AI 辅助核对方案和配置、制作可玩的原型，也尝试为独立游戏制作界面、角色与声音。',links:[['AI 辅助研发工作流','skills/ai-collaboration/'],['小团队完整策划','#indie-games'],['多线程工作台','#case-workbench'],['本地模拟玩法','#case-lighthouse']]},
  {title:'结构表达与工具',text:'用思维导图梳理功能，用流程图检查分支，再把关卡规则和任务整理成配置。',links:[['思维导图快捷工作流',hubBase+'projects/planmap/index.html'],['玩法与系统职责','projects/sheep-match/gameplay/']]}
];

// Value statements describe why the work matters, not measured business results.
export const companyWork = {
  jianyou:{items:[
    {title:'玩法与系统设计',action:'围绕配对、入槽和结算，梳理每次操作的反馈与各阶段验收要求。',value:'验收时可以逐步检查玩家选中的牌、露出的牌和剩余槽位是否一致。',link:['设计与交付职责','projects/sheep-match/#sheep-product-case']},
    {title:'团队协作与交付',action:'把微信、抖音版本拆成任务，协调排期、联调和组内验收。',value:'先确认哪些改动涉及多个岗位，再确定各自的完成顺序。',link:['团队与排期职责','projects/sheep-match/team/']},
    {title:'体验反馈与迭代',action:'根据体验测试梳理问题，安排调整顺序并复验。',value:'区分影响一局能否继续的问题和细节打磨，优先保证主要玩法可玩。',link:['体验迭代职责','projects/sheep-match/#sheep-revision-case']},
  ],note:'我负责玩法方向和版本验收。程序、美术和发行运营分别由对应岗位执行。'},
  'hero-games':{items:[
    {title:'PC 移植中的交互重构',action:'梳理 HUD 和大地图上的输入逻辑，区分拖动地图、放置标记和开始导航。',value:'即便鼠标落在同一个位置，拖动与点击也应各有明确的结果，避免误触。',link:['PC 端交互设计','projects/crisis-dawn/design-summary/']},
    {title:'数值显示规范',action:'把中英文单位、精确数字和紧凑物品格的缩写规则写进规范，列出 QA 检查点。',value:'玩家在背包里要快速辨别量级，在升级界面却需要看清具体还差多少。两种场景需要不同精度。',link:['中英文数字显示示例','projects/crisis-dawn/#hero-numbers']},
    {title:'家园与公会调优',action:'参与家园、公会体验调整，整理问题并协调相关岗位跟进。',value:'资源是否足够、当前是否有权限、操作失败后回到哪里，都要能在界面上找到答案。',link:['项目工作记录','projects/crisis-dawn/#scope']},
  ],note:'我负责 PC 移植中的界面和操作设计，另有数值规范、红点和活动方案的创建及修订记录。'},
  bolang:{items:[
    {title:'成长条件与界面反馈',action:'在《中国式相亲》设计技能与相亲节目，参与情感系统重构，修订装修和购买交互。',value:'当玩家选中一件家具时，预览、购买条件和购买后的空间变化能放在一起比较。',link:['技能、装修与相亲节目','projects/matchmaking-inc/#matchmaking-supplement']},
    {title:'分支选择与回看',action:'负责《名利游戏》全部系统界面功能和线路图绘制与摆放，参与分支线路与奖励配置。',value:'玩家能回看已经走过的分支，理解哪些选项改变了路线、哪些结果还受前置条件影响。',link:['系统界面与线路设计','projects/vanity-fair/#vanity-design']},
  ],note:'两个项目都涉及角色关系。《中国式相亲》着重经营与养成，《名利游戏》着重分支的选择与回看。'},
  muyou:{items:[
    {title:'经营数值与店铺成长',action:'为《我的小镇》设计任务、宝箱、图鉴、新手引导及数值，按店铺对照货物的成本、售价和收益。',value:'玩家可以据此权衡补货、升级和扩容的先后顺序。',link:['经营框架与数值资料','projects/my-town/#town-framework']},
    {title:'成长规则与上阵反馈',action:'撰写和修订《作妖计》魔罩与魔宠方案，细化培养门槛、上阵顺序和材料需求。',value:'从材料不足到阵容已满，玩家要知道下一步去哪里补材料、怎样换下已上阵的魔宠。',link:['魔罩与魔宠设计','projects/zuoyaoji-x/#zuoyao-design']},
    {title:'版本任务拆分',action:'将基础文档、玩法、文案、数值和角色美术需求拆开安排，跟进阶段进度。',value:'有了明确的分工，策划、程序和美术可以围绕同一个界面状态核对需求。',link:['策划交付与排期资料','projects/my-town/#town-delivery']},
  ],note:'我负责《我的小镇》的策划任务与经营数值，也撰写了《作妖计》的两份成长系统方案。'},
  beta:{items:[
    {title:'为不同进度的玩家安排目标',action:'我撰写锦标赛策划案，覆盖预热、参赛、阶段领奖、排行结算和休赛期未领奖补发。',value:'短期可以冲下一档奖励，长期可以追赛季名次。错过结算的玩家也有明确的领奖路径。',link:['锦标赛规则','projects/word-villas/#beta-tournament']},
    {title:'章节重玩与任务返回',action:'撰写分支剧情和限时任务文档，明确入口、章节锁定、重玩、领奖及埋点需求。',value:'把重玩当前章节与从头重玩区分开，玩家可以回到想看的节点。',link:['剧情与限时活动','projects/word-villas/#beta-story']},
    {title:'跨组协作与部分 PM 工作',action:'在约百人规模的项目中与程序、美术、剧情、运营和 UI 团队协作，参与排期、任务拆分和组内验收。',value:'从活动入口到结算，把交互原型、规则文档和测试检查项对应起来，各组可按同一条路径验收。',link:['上线设计与交互资料','projects/word-villas/#word-design-excerpts']},
  ],note:'Wordvillas 的拼词关卡之外，我还负责竞赛、剧情和活动方案，并承担部分项目管理工作。'},
  haoteng:{items:[
    {title:'从一局答题到科举成长',action:'作为《成语小秀才》的唯一策划，我主导填字玩法与科举养成线。',value:'玩家既能在一局内看见字格补全，也能在多局之间看到官阶变化。',link:['该段任职与项目','experience/haoteng/#projects']},
    {title:'填字判定与回看',action:'围绕每日挑战、玩家创建关卡和生词本，梳理发布、返回与收藏的交互路径。',value:'结算时可以直接查释义、存生词，保留复习入口，也不打断下一关。',link:['成语系统与交互资料','projects/idiom-scholar/#idiom-design']},
    {title:'火车合成与轨道控制',action:'《谁是火车王》的设计涵盖拖拽合成、路线开关、新手引导、地点推进和铁轨拼图。',value:'用轨道节点图标出开关之间的联动，让团队能核对每次改道后列车的去向。',link:['火车项目设计案例','projects/train-king/#train-design']},
  ],note:'我在三款轻度游戏中担任主策划，分别围绕答题、合成和放置经营设计成长目标。'},
  iceshi:{items:[
    {title:'从 QA 到关卡调优',action:'担任 QA 经理及游戏策划，负责测试管理，参与《纸片少女》的关卡调优。',value:'纸片移动前后，画面上看起来连通的路线，应与角色真正能走通的路线一致。',link:['测试与关卡职责','experience/iceshi/#scope']},
    {title:'让委托落到具体操作上',action:'参与《造物梦工厂》的主支线任务设计，结合订单、组装与经营目标组织文案。',value:'玩家从委托要求就能判断需要哪种部件、应该去哪里制作。',link:['QA 与游戏策划经历','experience/iceshi/#role']},
  ],note:'这一阶段，我同时承担测试管理、关卡调优和任务文案工作。'},
};

export const sharedCompanyWork = companyWork;

export const projectWork = {
  'words-with-colors':{basis:'document',items:[
    {title:'收集物如何变成照片',action:'我撰写《图鉴收集系统》，让玩家在不同关卡获得的收集物共同推进一张主题照片的解锁进度。',value:'关卡的颜色目标只持续一局，图鉴把多局的收集成果保存在一起。点开照片就知道下一步还缺什么。',link:['图鉴解锁与反馈','projects/words-with-colors/#career-project-detail']},
  ],note:'收集进度和照片解锁的规则取自《图鉴收集系统》。'},
  'paper-girl':{basis:'role',items:[
    {title:'看得到的路，安妮能走过去吗？',action:'我参与关卡调优。以游戏中的纸片拼接为例，移动前景可能接通一段楼梯，也可能挡住原来的通道。',value:'复看这类谜题时，我会把观察图层、拼接路径和实际通行分开检查，区分解法本身的难度与操作造成的困惑。',link:['纸片场景与解谜步骤','projects/paper-girl/#career-project-detail']},
  ],note:'以下用公开的游戏画面说明解谜方式。'},
  'creation-factory':{basis:'role',items:[
    {title:'用订单带动主线，用造物讲支线',action:'我参与主线与支线任务设计。主线把指定订单、材料和经营目标放进人物事件，支线把 NPC 的喜好转成玩偶部件与外观要求。',value:'玩家读完委托，可以顺着任务去接单、组合或制造。下一次收到来信时，又能看到角色对这次交付的回应。',link:['订单与 DIY 界面','projects/creation-factory/#career-project-detail']},
  ],note:'任务案例来自主支线设计方案，画面为团队历史界面效果稿。'},
  'zuoyaoji-x':{basis:'document',items:[
    {title:'魔罩进阶与投入',action:'在进阶按钮上方并列放置当前与下一级的吸收伤害值，下方展示所需材料和金币。',value:'升级前就能判断这次投入能多承受多少伤害，材料不足时也能看清缺口。',link:['魔罩成长与交互','projects/zuoyaoji-x/#zuoyao-shield']},
    {title:'培养与出战顺序',action:'区分升级和升星。阵容未满时直接上阵，满员时打开调整面板，显示已出战的魔宠和剩余位置。',value:'同一个上阵入口兼顾首次添加和满员替换，玩家不用退出养成界面再找阵容。',link:['魔宠培养与阵容','projects/zuoyaoji-x/#zuoyao-pet-growth']},
  ],note:'魔罩解决队伍的防护需求，魔宠则把养成选择带进战斗。两份系统方案均由我撰写，界面效果稿由团队制作。'},
  'versatile-dog':{basis:'document',items:[
    {title:'培养一只，还是多养一只？',action:'在立项案中把金桶收取、扩展场地、培养和图鉴串起来。投入培养可以提高单只产出，解锁地块则能容纳更多狗狗。',value:'让同一笔金币有两种花法，再用单只满级和整套图鉴奖励引出下一次收集。',link:['系统与循环原图','projects/versatile-dog/#goose-systems']},
    {title:'好友邀请与派遣',action:'在好友邀请流程中，区分可派遣、已占用、等待收取和结束。入口不同，返回位置也随之变化。',value:'从排行榜拜访时保留原分页，从邀请进入时返回自己的狗场，减少重复找人的操作。',link:['交互与界面方案','projects/versatile-dog/#goose-social']},
  ],note:'我撰写的立项案沿用早期名称《超级铲屎官》。以下按设计版本介绍玩法，图中美术由团队制作。'},
  'train-king':{basis:'document',items:[
    {title:'拖动火车后，哪个位置会空出来？',action:'同级车合并，异级车交换。拖到车站可让列车上轨工作，轨道满了则退回原槽并提示。',value:'购买和下架都需要空槽。让商店和车站同步显示容量，玩家才能预判一次拖动会带来什么变化。',link:['核心玩法与 UE','projects/train-king/#train-core']},
    {title:'让一次收集接上一段铁轨',action:'列车拾到的礼盒可以开出弯轨和直轨。活动里，放对零件才扣库存，放错就飞回零件栏。',value:'收集来自日常经营，拼图给零件一个用途。缺少特定铁轨时可以从对应位置发起求助。',link:['活动与交互案例','projects/train-king/#train-puzzle']},
  ],note:'我在项目中担任主策划。以下依据团队的历史方案介绍合成、经营和活动规则，美术与程序由相应岗位承担。'},
  'sheep-match':{basis:'role',...companyWork.jianyou},
  'crisis-dawn':{basis:'role',...companyWork['hero-games']},
  'matchmaking-inc':{basis:'document',items:[
    {title:'经营会所的一天',action:'我负责所有系统从框架到落地。玩家出门招募会员，回会所按双方需求撮合，再把经营所得投入会所成长。',value:'招募决定可以撮合哪些人，会员诉求决定如何配对，会所成长又影响下一次招募。循环图与上线版本基本一致。',link:['系统框架与资源循环','projects/matchmaking-inc/#matchmaking-design']},
    {title:'角色成长与关系推进',action:'设计技能树和解锁条件，修订好感度规则，参与情感系统重构。',value:'让玩家看懂下一个可达成的关系阶段，以及当前还缺什么条件。',link:['技能与情感修订资料','projects/matchmaking-inc/#match-skills']},
    {title:'让装修效果在购买前就可见',action:'我修订了空间页签、装修评分和购买后自动应用的规则，区分家具未解锁、可购买和已使用状态。',value:'把预览和实际变化放在同一空间里对照，避免购买之后还要重新找家具、手动摆放。',link:['装修交互与修订记录','projects/matchmaking-inc/#match-decor']},
  ],note:'我负责系统与剧情大纲，跟进后续剧情验收。情感与装修系统由团队共同迭代，界面美术由美术组制作。'},
  'vanity-fair':{basis:'role',items:[
    {title:'从继续播放到回看',action:'我负责全部系统界面功能，设计主菜单、设置、章节选择、剧情选项和图鉴等页面的跳转与反馈。',value:'从存档进入时直接回到对应片段，探索其他结果时从章节和故事线定位已经解锁的节点。',link:['系统功能与操作流程','projects/vanity-fair/#vanity-modules']},
    {title:'把分支铺成可读的线路图',action:'我负责线路图绘制与摆放，参与分支线路设计。横向表示章节推进，纵向错开并行选择，汇合处保留共同节点。',value:'选择不同的对白后，即使片段重新汇合，结算仍可能读取此前的状态。拆开这两层逻辑，才能分别检查分支播放和结算条件。',link:['线路图与交互表达','projects/vanity-fair/#vanity-storyline']},
    {title:'选择数值和探索奖励',action:'参与数值奖励设计与配置，分别梳理对话选择带来的数值变化、章节探索进度和领奖条件。',value:'同一段剧情可以有多种进入方式。检查结算时，既看玩家走过哪个节点，也看之前的选择留下了什么状态。',link:['数值奖励与配置关系','projects/vanity-fair/#vanity-rewards']},
  ],note:'我负责系统交互与线路图，和剧情组配合处理分支及奖励。剧本创作由剧情组承担。'},
  'my-town':{basis:'project-material',items:[
    {title:'经营从一家小卖部开始',action:'从空地建店，给货架补货，再招募顾客。顾客位和货架位分别限制能接待多少人、能同时卖多少货。',value:'店里有人等却没货卖，和货架堆满却没顾客，是两种不同的问题。玩家可以据此决定优先扩哪一边。',link:['经营界面与流程图','projects/my-town/#town-navigation']},
    {title:'新手引导中断与任务领奖',action:'我把建店、生产和招募分步引导，途中离开会检查未完成的步骤。宝箱位满时，在提交任务前说明仍能获得什么、会失去什么。',value:'中断后能继续，领奖前能反悔，让新手有机会先腾出一个箱位，再回来领奖。',link:['新手和任务交互资料','projects/my-town/#town-onboarding']},
    {title:'从单件收益到整店曲线',action:'按建筑区分货物，比较每种商品的成本、售价、数量和盈利，再对照等级变化检查基础与满级收益。',value:'单件利润高的商品不一定适合优先升级。放在同一张表里比较产量和投入，更容易发现成长过快或回报偏低的档位。',link:['货物配置与等级曲线','projects/my-town/#town-economy']},
  ],note:'我负责经营数值、任务、宝箱、图鉴、新手引导及角色美术需求。下图保留设计阶段的界面与配置示例。'},
  'word-villas':{basis:'document',items:[
    {title:'从玩法原型跟到上线',action:'我撰写锦标赛、分支剧情和限时任务方案，设计投骰子玩法，从界面原型跟进开发测试直至上线。',value:'锦标赛把通关收集的蝴蝶同时用于阶段进度和赛季竞争。分支剧情允许重玩本章或从第一章开始，满足不同的回看需求。',link:['设计原型与交互截图','projects/word-villas/#word-design-excerpts']},
    {title:'上线后的反馈',action:'分支剧情上线后，相关收入有明显提升。锦标赛对核心用户留存和道具付费也有明显提升。',value:'以上是本人确认的定性结果，具体数据未公开。两项玩法关注点不同，剧情看玩家是否愿意继续读，比赛看玩家是否愿意持续参赛。',link:['活动与剧情设计','projects/word-villas/#beta-design']},
    companyWork.beta.items[2],
  ],note:'我负责系统与 UI/UE 设计，程序、剧情、美术和运营团队共同跟进版本。'},
  'idiom-scholar':{basis:'project-material',items:[
    {title:'把短局答题接到长期成长上',action:'用科举升官串起连续关卡。玩家中途退出，再回来时保留未完成关卡的填字状态，已解锁的关卡不重复扣费。',value:'碎片时间里可以随时答上几题，下次既能接着填，又有下一次升官的目标。',link:['成长循环与玩法资料','projects/idiom-scholar/#idiom-systems']},
    {title:'答完一道题，还能做什么？',action:'每日挑战提供计时和排行，玩家也能选词出题。碰到不熟悉的成语，可以在结算页查看释义并加入生词本。',value:'把查词和收藏放在答完题之后，让想继续闯关的人直接进入下一关，也给想复习的人留下入口。',link:['挑战与交互资料','projects/idiom-scholar/#idiom-interaction']},
  ],note:'作为项目唯一策划，我主导了成语填字、科举题材包装和养成线。程序与美术由团队对应岗位完成。'},
};
