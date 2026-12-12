import {daynightFate} from './daynight-fate.mjs';
import {wangwangStack} from './wangwang-stack.mjs';
import jigmemePreview from '../assets/taptap/jigmeme/android-060/media.json' with {type:'json'};
import tiankengCaseMedia from '../assets/taptap/tiankeng/case-media.json' with {type:'json'};
import lunarCaseMedia from '../assets/taptap/lunar-freight/case-media.json' with {type:'json'};

const jigmemeKeyShots = ['zh-level-one.webp', 'zh-after-deal.webp', 'zh-artwork.webp', 'zh-album.webp'];

// Public games and Maker case studies, with media provenance retained separately.
export const taptapGames = [
  daynightFate,
  {
    "slug": "jigmeme",
    "title": "拼拼不烧心",
    "genre": "竖屏休闲 / 拼图益智",
    "tags": ["拖拽拼合", "分列补牌", "作品图鉴"],
    "summary": "在同一块棋盘上拼合几幅生活插画。拼好的作品退场，待补碎片分批落下，完整插画可以收进图鉴。",
    "gameplay": "根据画面接缝寻找相邻碎片，拖动单片或已经拼合的小组。完整图片消除后，各列待补碎片进入棋盘。拼出本关全部作品即可结算，也可在结算中回看整图或回图鉴查看收藏进度。",
    "loop": [
      "观察接缝，拖动碎片拼合",
      "拖动拼合小组，完成一幅画",
      "接收补片，继续拼合本关作品",
      "通关领取首通奖励，回图鉴欣赏作品"
    ],
    "design": [
      {"title": "拼合后可以整组移动", "text": "玩家通过拖拽移动单个碎片。相邻碎片拼成小组后，可以整组移动，保留已经找到的接缝。"},
      {"title": "让每次拼成都有明确反馈", "text": "整图完成就消除，按批次补进新的碎片。最后一批落稳后，棋盘再展开，给剩余拼图腾出操作空间。"},
      {"title": "把通关结果变成收藏", "text": "结算展示本关用时、步数、连击和完成的画作。玩家可以逐幅回看原图，并在图鉴中按主题查找收藏。"},
      {"title": "用图鉴承接后续目标", "text": "作品与隐藏收藏分开展示。作品可以按主题和收集状态筛选，隐藏收藏按关卡提示解锁进度。"}
    ],
    "practice": "把拖拽、拼合、整图消除和分列补牌串成关卡循环，再用结算回看和图鉴把短局进度变成长期收藏。试玩验收覆盖首关完整通关、牌库耗尽后的棋盘展开、结算逐图回看与图鉴。",
    "tapUrl": "https://www.taptap.cn/app/1005408",
    "tapLabel": "TapTap 试玩入口",
    "updatedAt": "2026-12-07",
    "shortStatus": "Android 试玩 0.60.0 · 微信开发预览 0.02",
    "wechatStatus": "微信小游戏 · 开发预览 0.02",
    "status": "本页展示 Android 0.60.0 的简体中文试玩画面和微信开发预览 0.02 的画作素材对照。",
    "previewVersion": jigmemePreview.version,
    "captureNote": jigmemePreview.captureNote,
    "linkNote": "前往 TapTap 查看公开发行页。",
    "shots": jigmemePreview.shots.filter(shot => jigmemeKeyShots.includes(shot.src.split('/').at(-1)))
  },
  {
    "slug": "your-child",
    "genre": "家庭照护 / 角色调度 / 生活模拟",
    "tags": [
      "全家协作",
      "照护流程与体力",
      "多日挑战"
    ],
    "summary": "把带娃日常做成一套照护任务链。玩家在爸妈和祖辈之间切换，安排喂养、洗护与休息，在宝宝需求、家人体力和突发事件间取舍。",
    "gameplay": "先操控爸妈熟悉照护，再调度全家应对饭点、工作来电和家庭分歧。玩家可以选择单日、三日、十五日或无尽挑战，练习辅食照护，并用多局积累的经验学习家庭能力。",
    "loop": [
      "观察宝宝需求和家人体力",
      "分配冲奶、喂养、洗护与休息",
      "处理日常事件，积累成长点",
      "学习能力、调整家装并继续挑战"
    ],
    "design": [
      {
        "title": "把照护步骤变成分工决策",
        "text": "奶瓶从冲奶、喂养到清洗、烘干需要依次流转。宝宝与正在使用的设备不能同时分给两个人，玩家要决定谁先照护、谁去准备下一步、谁该恢复体力。"
      },
      {
        "title": "让玩家看清下一步",
        "text": "把当下目标移到左上角，用头像切换并跟随家人，点空地发出移动指令。手动拖动或缩放退出跟随，行动按钮随当前对象提供可用操作。"
      },
      {
        "title": "从一局照护过渡到家庭成长",
        "text": "先用父母教学介绍任务顺序，再由多日挑战逐步加入辅食与工作来电。经验、角色能力与相册承接局外成长，给玩家继续挑战的理由。"
      },
      {
        "title": "家装时暂停照护",
        "text": "家具按功能分类，移动和旋转先给预览，重叠或位置不合适时提示原因。确认后才应用摆放，玩家可以先看清空间，再回到照护节奏。"
      }
    ],
    "practice": "我在迭代中明确了多角色分工、点地移动、头像跟随和暂停家装的交互规则，并把猫咪点选、镜头避让和读档后继续操作纳入回归验收。手机版采用竖屏 2D，Windows 试验版用 3D 验证抱娃、入座、洗护等动作与遮挡。",
    "title": "你的孩子",
    "tapUrl": "https://www.taptap.cn/app/984529",
    "updatedAt": "2026-10-25",
    "shots": [
      {
        "src": "assets/taptap/your-child/public-01.png",
        "width": 720,
        "height": 1280,
        "label": "家庭照护与角色调度",
        "caption": "你的孩子 · TapTap 公开展示图，2026.10.25 收录；保留平台原图。",
        "alt": "你的孩子：家庭照护与角色调度，来自 TapTap 公开游戏页"
      },
      {
        "src": "assets/taptap/your-child/public-02.png",
        "width": 720,
        "height": 1280,
        "label": "家装预览与确认",
        "caption": "你的孩子 · TapTap 公开展示图，2026.10.25 收录；保留平台原图。",
        "alt": "你的孩子：家装预览与确认，来自 TapTap 公开游戏页"
      },
      {
        "src": "assets/taptap/your-child/public-03.png",
        "width": 720,
        "height": 1280,
        "label": "抱起宝宝与房间操作",
        "caption": "你的孩子 · TapTap 公开展示图，2026.10.25 收录；保留平台原图。",
        "alt": "你的孩子：抱起宝宝与房间操作，来自 TapTap 公开游戏页"
      }
    ],
    "status": "TapTap 2D 版提供公开试玩。Windows 3D 试验版 0.34.4 已完成本地运行包验收，持续迭代中。",
    "shortStatus": "TapTap 2D 试玩 · Windows 3D 开发实录",
    "captureNote": "这三张是 TapTap 2D 版公开游戏页的展示图，保留了平台原有的文案。",
    "linkNote": "前往 TapTap 体验 2D 版，当前可玩版本及支持设备以游戏页为准。",
    "windowsPreview": {
      "version": "0.34.4",
      "shots": [
        {"src": "assets/personal-work/your-child/family-dispatch.png", "width": 1280, "height": 800, "label": "全家照护调度", "caption": "左上显示辅食目标，左下切换家人，右下安排当前家具的操作。", "alt": "四房间场景、四位家人的体力条与照护任务面板", "sha256": "34e71fac96ec3fcbc3dfdd3a8ed0943f10e549fcb153ce406737abb87698fa47"},
        {"src": "assets/personal-work/your-child/bottle-feeding.png", "width": 1280, "height": 800, "label": "抱起宝宝喂奶", "caption": "宝宝从床上转到怀中，任务图标提示当前照护动作。", "alt": "妈妈在婴儿床旁抱起宝宝喂奶", "sha256": "3d4ee6fc00772921f7d54072aaa7d8a02d02710e8375fb1b28b8864b580621d1"},
        {"src": "assets/personal-work/your-child/high-chair.png", "width": 1280, "height": 800, "label": "餐椅辅食", "caption": "宝宝坐进餐椅后，照护角色用勺喂食。", "alt": "宝宝坐在餐椅里，妈妈站在一旁喂辅食", "sha256": "39d2cfdadf20853ffac6585548f84ea268e0844c5d1f8ecf14b7ee7fa5e83abe"},
        {"src": "assets/personal-work/your-child/home-planning.png", "width": 1280, "height": 800, "label": "暂停与家具图册", "caption": "暂停照护后，底部图册按照护、生活、环境和墙饰分类。", "alt": "时间暂停的家装界面，底部显示家具分类及已摆放状态", "sha256": "bbf715981b81b0083b656e156a9dcc462a4eddc85fa1a9be7158e196beb44fc4"},
        {"src": "assets/personal-work/your-child/family-growth.png", "width": 1280, "height": 800, "label": "家庭成长与能力", "caption": "选择能力前即可看到适用动作、提升效果和所需经验。", "alt": "家庭成长面板展示妈妈的快速安抚能力、适用动作和学习费用", "sha256": "c302e534d56e1b927087a26648bcf8912060046e0596afce0e953d9bb4c8d15c"}
      ]
    }
  },
  {
    "slug": "fengshen-duel",
    "genre": "卡牌构筑 / 城池布阵 / 自动战斗",
    "tags": [
      "每年一牌",
      "两教八将",
      "手机竖屏"
    ],
    "summary": "三张手牌，一年一战。选择阐教或截教英雄，用有限的资源和地块建城、增援或施法，在十二年征伐中逐步成形自己的军团。",
    "gameplay": "每年从三张手牌里使用或弃置一张。选牌后，点亮起的地块或建筑即可建造、升级、增援或布置法术，神器单独确认。队伍随后自动交战，战后三选一为下一年的阵容补上关键一环。",
    "loop": [
      "选英雄，查看年度对手",
      "在产出、兵力与空地之间取舍",
      "出一张牌，进入自动战斗",
      "从战利品中选一项，带进下一年"
    ],
    "design": [
      {
        "title": "把准备压缩到每年一张牌",
        "text": "收入、战力和格位争用同一次出牌。早建资源建筑能多收几年收益，临战增援能马上补兵，升级则能在有限地块里继续成长。"
      },
      {
        "title": "让战场随阶段切换",
        "text": "准备时高亮可放位置，点建筑主体也能操作。开战时淡出手牌和网格，镜头展开军阵。玩家能先看清落点，再看清布阵怎样影响交锋。"
      },
      {
        "title": "用英雄技能改变构筑方向",
        "text": "雷震子靠连锁雷击压制多目标，多宝道人随已激活的神器种类增伤，龟灵圣母可以减速和治疗。三层修习给同一位英雄不同的成长路线。"
      },
      {
        "title": "为竖屏重新安排操作顺序",
        "text": "把手牌、取消和弃牌放到底部，把长说明收进按需打开的详情。选角按阵营分组，战利品纵向三选一，修习和培养的确认按钮保留在近手位置。"
      }
    ],
    "practice": "我确定玩法节奏和界面方向，提出每回合的决策约束、建造落点、战斗界面和竖屏适配要求，并根据运行画面推进迭代。借助 AI 实现并回归验证 Windows 原型与 TapTap 制造手机版，验证范围覆盖完整征伐、触控流程、存档恢复及英雄培养。",
    "title": "封神对决",
    "tapUrl": "https://www.taptap.cn/app/984008",
    "updatedAt": "2026-11-18",
    "shots": [
      {
        "src": "assets/taptap/fengshen-duel/maker-cover.jpg",
        "width": 1920,
        "height": 1080,
        "label": "阐教与截教",
        "caption": "TapTap 官方横版宣传图。",
        "alt": "封神对决宣传图：阐教与截教人物对峙，背景为山水和城关"
      },
      {
        "src": "assets/taptap/fengshen-duel/mobile-036-02-building-placement.webp",
        "width": 720,
        "height": 1280,
        "label": "选牌与布阵",
        "caption": "牌面显示用途与费用，合法地块高亮，还能看见建筑原有位置。",
        "alt": "选中建筑卡后，城池地块显示合法落点，底部保留三张手牌"
      },
      {
        "src": "assets/taptap/fengshen-duel/mobile-036-01-year5-army.webp",
        "width": 720,
        "height": 1280,
        "label": "第五年军团交战",
        "caption": "开战后收起手牌和网格，保留双方军团、己方城池与战速控制。",
        "alt": "第五年自动战斗中的双方军团、城池与底部战速"
      },
      {
        "src": "assets/taptap/fengshen-duel/mobile-036-05-reward-choice.webp",
        "width": 720,
        "height": 1280,
        "label": "战利品三选一",
        "caption": "战后从三张奖励中选一张，决定下一年的构筑方向。",
        "alt": "战后界面纵向排列三张奖励，可选中后确认"
      },
      {
        "src": "assets/taptap/fengshen-duel/mobile-036-06-hero-selection.webp",
        "width": 720,
        "height": 1280,
        "label": "两教八将",
        "caption": "按阵营浏览英雄，当前角色的定位与启程操作分开展示。",
        "alt": "阐教英雄四人选择、姜子牙立绘与启程按钮"
      },
      {
        "src": "assets/taptap/fengshen-duel/mobile-036-07-training-choice.webp",
        "width": 720,
        "height": 1280,
        "label": "英雄修习",
        "caption": "每位英雄三层修习，每层在两项效果中作选择。",
        "alt": "姜子牙第一层修习的连雷和护阵两个选项"
      },
      {
        "src": "assets/taptap/fengshen-duel/mobile-036-04-leizhenzi-chain.webp",
        "width": 720,
        "height": 1280,
        "label": "雷震子的连锁雷击",
        "caption": "雷光沿实际命中顺序逐跳呈现，便于读出群攻路径。",
        "alt": "雷震子的蓝白雷光沿战场中的实际命中目标连线"
      },
      {
        "src": "assets/taptap/fengshen-duel/mobile-036-03-guiling-healing.webp",
        "width": 720,
        "height": 1280,
        "label": "龟灵圣母的治疗",
        "caption": "局部玄水效果帮助辨认受到治疗的友军。",
        "alt": "龟灵圣母与己方军团在城池前交战并触发治疗反馈"
      },
      {
        "src": "assets/taptap/fengshen-duel/mobile-036-08-cultivation.webp",
        "width": 720,
        "height": 1280,
        "label": "局外英魂培养",
        "caption": "英雄获得胜场并结算后可开启培养，购得效果随下一次征途生效。",
        "alt": "龟灵圣母的英魂培养页和底部购买入口"
      }
    ],
    "status": "Windows 原型已完成本地运行验证。TapTap 制造手机版 0.36 于 2026 年 10 月 26 日发布更新，包含阐教与截教共八位英雄、24 张局外培养卡。",
    "shortStatus": "Windows 原型 · TapTap 手机版 0.36 已发布",
    "captureNote": "八张截图来自 0.36 发布素材，为 Windows 引擎中的 720×1280 竖屏运行画面。",
    "linkNote": "使用 TapTap App 打开游戏页试玩。48 秒实录展示建造、战后选择及英雄技能。",
    "video": {
      "src": "assets/taptap/fengshen-duel/mobile-036-gameplay.mp4",
      "poster": "assets/taptap/fengshen-duel/mobile-036-02-building-placement.webp",
      "title": "48 秒玩法实录"
    }
  },
  {
    "slug": "my-life",
    "genre": "人生模拟 / 月度经营 / 家庭关系",
    "tags": [
      "学习与职业选择",
      "收支和住宅",
      "家谱与人物档案"
    ],
    "summary": "从十八岁开始，选择读书或工作，经营家庭的月度收支与住房。随着家人出生、长大和离世，玩家能在家谱与履历里回看每代人的选择。",
    "gameplay": "平时按月推进，在账本里看收入和开销。遇到关键事件，时间会暂停，等玩家比较选项、作出决定，再结算变化。家庭渐渐扩大后，家谱、人物履历和旧章记录帮助玩家接续下一代。",
    "loop": [
      "查看家人近况，安排学习、工作与家用",
      "推进一个月，依据账本核对收支",
      "遇到人生事件，比较选项并确认结果",
      "回看家谱和履历，继续推进下一月"
    ],
    "design": [
      {
        "title": "每个月都看得懂下一步",
        "text": "用同一张账本承接工资、学费与家庭开销。平时可以推进月份，关键事件单独暂停，给玩家时间读完选项。"
      },
      {
        "title": "让成长选择有可见的代价",
        "text": "把费用、条件与影响放进选项卡。以 Windows 试玩版为例，升学接到实习和面试，预算紧张时还有免费路径。"
      },
      {
        "title": "让跨代经营有迹可循",
        "text": "用家谱定位人物，用履历回看决定。Windows 试玩版中，房产有明确的归属和继承人，告别结果单独记录支出与关怀对象。"
      },
      {
        "title": "把界面调整与存档验证一起做",
        "text": "PC 保留横版导航与人物侧栏，移动版采用竖屏阅读。Windows 试玩版检查了长姓名显示、剧情中途存读档和重复确认，避免角色认错或费用重复结算。"
      }
    ],
    "practice": "我确定了月度经营与家庭叙事的设计方向，提出选项排版、剧情反馈与长线存档要求，并用 Codex 辅助推进 Unity 试玩版与 TapTap 制造竖屏适配。迭代中用实际游戏流程检查界面、规则结算与旧档恢复。",
    "title": "我的一生",
    "tapUrl": "https://www.taptap.cn/app/984393",
    "updatedAt": "2026-10-25",
    "shots": [
      {
        "src": "assets/taptap/my-life/public-04.png",
        "width": 720,
        "height": 1280,
        "label": "生活事件与家庭日常",
        "caption": "我的一生 · TapTap 公开展示图，2026.10.25 收录；保留平台原图。",
        "alt": "我的一生：生活事件与家庭日常，来自 TapTap 公开游戏页"
      },
      {
        "src": "assets/taptap/my-life/public-02.png",
        "width": 720,
        "height": 1280,
        "label": "学习路径与人生选择",
        "caption": "我的一生 · TapTap 公开展示图，2026.10.25 收录；保留平台原图。",
        "alt": "我的一生：学习路径与人生选择，来自 TapTap 公开游戏页"
      },
      {
        "src": "assets/taptap/my-life/public-06.png",
        "width": 720,
        "height": 1280,
        "label": "住宅与角色安排",
        "caption": "我的一生 · TapTap 公开展示图，2026.10.25 收录；保留平台原图。",
        "alt": "我的一生：住宅与角色安排，来自 TapTap 公开游戏页"
      }
    ],
    "status": "TapTap 制造版提供公开测试入口。另有 Windows 0.19 本地试玩版，完成了原生运行、解压启动和存读档检查。",
    "shortStatus": "TapTap 公开测试 · Windows 本地试玩",
    "captureNote": "先展示 2026.10.25 收录的 TapTap 公开展示图，随后附 Windows 试玩流程截图。",
    "linkNote": "打开 TapTap 游戏页可查看移动版的公开测试入口。"
  },
  {
    "slug": "after-hours-stall",
    "title": "下班收摊",
    "genre": "滑动解谜 / 夜市收纳",
    "tags": [
      "50 关公开介绍",
      "滑动落点预览",
      "同色归摊"
    ],
    "summary": "在暖灯夜市里滑动桃桃、抹茶和团团，借箱子与伙伴挡住去路，把大家送回同色摊位。先预览落点，再安排移动顺序。",
    "gameplay": "按住角色拖出方向，预览路线与落点，松手后一滑到底；拖回角色身边可以取消。公开介绍包含 30 个休闲关卡与 20 个限时挑战，并加入单行道、传送、推车、按钮门、节拍门和步数预算。",
    "loop": [
      "观察伙伴、摊位与机关位置",
      "选择角色和方向，借阻挡调整落点",
      "组合路线，让全部伙伴回到同色摊位",
      "复盘步数，挑战下一摊或限时模式"
    ],
    "design": [
      {
        "title": "让移动顺序成为解题核心",
        "text": "同一条道路会因伙伴所在位置而改变。通过角色互相阻挡，把简单方向操作转化为先后顺序与空间位置的推理，适合短时间体验后逐步深入。"
      },
      {
        "title": "六类机关逐步增加变化",
        "text": "单行格约束方向，纸袋负责传送，推车改变阻挡，压力按钮控制门，节拍门需要等待，步数预算约束操作。关卡用组合逐步引入变化，而不是只扩大棋盘。"
      },
      {
        "title": "休闲与挑战共用规则",
        "text": "休闲模式强调尝试与撤销；限时挑战在确认开局后才计时，撤销、提示和等待各有时间成本。窗口失焦会暂停，兼顾碎片时间与挑战节奏。"
      },
      {
        "title": "提示跟随当前棋局",
        "text": "免费提示从玩家当前状态指出下一步，配合方向和落点预览降低理解成本。新版将免费提示与可选视频路线分开，避免不同操作共享模糊热区。"
      }
    ],
    "practice": "围绕滑动规则组织机关、关卡与难度递进，通过 AI 协作实现和检查关卡解法。根据反馈持续调整拖动预览、提示反馈、选关定位和竖屏操作区；视觉从旧版 Unity 原型更新为 Maker 项目的萤灯夜市，统筹角色表情、透明棋盘与图标按钮的呈现。",
    "status": "本页按 2026.10.25 的 TapTap 公开介绍和商店展示图整理。",
    "shortStatus": "TapTap 公开测试 · 2026.10.25 核对",
    "tapUrl": "https://www.taptap.cn/app/963733",
    "captureNote": "以下为 TapTap 公开游戏页的展示图，部分保留商店宣传文案。核对日期为 2026.10.25。",
    "linkNote": "试玩入口与当前可玩版本以 TapTap 游戏页为准；公开介绍中的功能和数量属于开发者在平台展示的信息。",
    "shots": [
      {
        "src": "assets/taptap/after-hours-stall/public-01.png",
        "width": 768,
        "height": 1376,
        "label": "方向与落点预览",
        "caption": "下班收摊 · TapTap 公开展示图，2026.10.25 收录；保留平台原图。",
        "alt": "下班收摊：方向与落点预览，来自 TapTap 公开游戏页"
      },
      {
        "src": "assets/taptap/after-hours-stall/public-02.png",
        "width": 768,
        "height": 1376,
        "label": "伙伴阻挡与路线安排",
        "caption": "下班收摊 · TapTap 公开展示图，2026.10.25 收录；保留平台原图。",
        "alt": "下班收摊：伙伴阻挡与路线安排，来自 TapTap 公开游戏页"
      },
      {
        "src": "assets/taptap/after-hours-stall/public-03.png",
        "width": 768,
        "height": 1376,
        "label": "关卡操作与撤销",
        "caption": "下班收摊 · TapTap 公开展示图，2026.10.25 收录；保留平台原图。",
        "alt": "下班收摊：关卡操作与撤销，来自 TapTap 公开游戏页"
      }
    ],
    "updatedAt": "2026-10-25"
  },
  {
    "slug": "coin-forge",
    "title": "砸钱搞点事",
    "genre": "配对消除 / 概率锻造 / 收集养成",
    "tags": [
      "配对赚金币",
      "剑斧锤各20阶",
      "六位收藏展示"
    ],
    "summary": "配对消除铜钱、银子和金砖，再把收入带回百器工坊。购入剑、斧或锤，沿独立进阶路线锻造、变异并安排收藏展示。",
    "gameplay": "点击或拖动相同钱币进行配对，获得不同收益。金币用于工坊购入和培养兵器，三类武器各有20阶，并提供变异、异色、头像框与六个展示位。体力控制入局节奏；游戏内金币不可兑换现金。",
    "loop": [
      "观察多层砖块，寻找可配对图案",
      "配对消除，让金币即时入账",
      "购买兵器，选择培养与锻造路线",
      "安排收藏展示，继续赚取成长资源"
    ],
    "design": [
      {
        "title": "短局收入连接长期养成",
        "text": "关内完成配对即可看到金币反馈，关外把收入转化为兵器成长。以两个节奏不同的循环衔接，让重复挑战有明确去向。"
      },
      {
        "title": "从图鉴升级为独立培养",
        "text": "本地新工坊将剑、斧、锤分别扩展为 20 阶，培养库可容纳 24 件兵器。玩家不只追逐一个图鉴序号，还能保留并选择不同兵器。"
      },
      {
        "title": "概率结果配合保底与回收",
        "text": "锻造中的成功、失败回收和保底共同影响资源安排；变异与异色形态提供额外收集目标。当前公开介绍以剑、斧、锤三类各20阶的培养路线呈现。"
      },
      {
        "title": "把获得的东西展示出来",
        "text": "六个展示位供玩家自由安排兵器，配合八个免费头像与 27 个成就框形成个性化展示。界面迭代同时关注长名称、奖励说明和手机安全区。"
      }
    ],
    "practice": "通过 AI 协作推进消除与工坊养成的规则衔接，迭代兵器独立培养、收藏展示、头像和成就表现。以真实试玩反馈检查点击和拖拽、收益反馈及奖励说明，并持续整理商店素材和版本介绍，使宣传内容能对应实际构建。",
    "status": "本页按 2026.10.25 的 TapTap 公开介绍和商店展示图整理。",
    "shortStatus": "TapTap 公开测试 · 2026.10.25 核对",
    "tapUrl": "https://www.taptap.cn/app/969065",
    "captureNote": "以下为 TapTap 公开游戏页的展示图，部分保留商店宣传文案。核对日期为 2026.10.25。",
    "linkNote": "试玩入口与当前可玩版本以 TapTap 游戏页为准；公开介绍中的功能和数量属于开发者在平台展示的信息。",
    "shots": [
      {
        "src": "assets/taptap/coin-forge/public-02.png",
        "width": 720,
        "height": 1280,
        "label": "百器工坊培养",
        "caption": "砸钱搞点事 · TapTap 公开展示图，2026.10.25 收录；保留平台原图。",
        "alt": "砸钱搞点事：百器工坊培养，来自 TapTap 公开游戏页"
      },
      {
        "src": "assets/taptap/coin-forge/public-01.png",
        "width": 720,
        "height": 1280,
        "label": "钱币配对消除",
        "caption": "砸钱搞点事 · TapTap 公开展示图，2026.10.25 收录；保留平台原图。",
        "alt": "砸钱搞点事：钱币配对消除，来自 TapTap 公开游戏页"
      },
      {
        "src": "assets/taptap/coin-forge/public-03.png",
        "width": 720,
        "height": 1280,
        "label": "兵器详情与展示位",
        "caption": "砸钱搞点事 · TapTap 公开展示图，2026.10.25 收录；保留平台原图。",
        "alt": "砸钱搞点事：兵器详情与展示位，来自 TapTap 公开游戏页"
      }
    ],
    "updatedAt": "2026-10-25"
  },
  {
    "slug": "food-car",
    "title": "开饭啦！餐车",
    "genre": "合成料理 / 轻经营 / 旅行收集",
    "tags": [
      "三条食材链",
      "六站旅行经营",
      "无营业倒计时"
    ],
    "summary": "我用 AI 协作把合成棋盘做成能摆菜的餐桌。玩家看顾客头顶的订单配餐，用收入升级餐车，沿六个美食站点继续旅行。",
    "gameplay": "免费领取蔬菜、肉类与海鲜，移动、交换或合成食材，再按订单交付。第二站开始加入双料理订单；服务培训、食材篮和餐车陈列各有三级成长。餐桌可从12格扩至16格，六站通关后可继续自由经营。",
    "loop": [
      "领取食材，在餐桌上合成料理",
      "按图文订单给顾客交餐",
      "擦净污渍、扩容并升级餐车",
      "满足站点目标，解锁下一站与菜谱"
    ],
    "design": [
      {
        "title": "把棋盘藏进餐桌",
        "text": "我把合成格藏在连续的木桌里，食材和料理直接摆在桌面。用 AI 辅助制作半身顾客和木纹资产，在引擎里用桌沿遮住顾客下身，把订单气泡放到对应人物上方。"
      },
      {
        "title": "空间整理也是经营选择",
        "text": "餐桌从 12 格扩展到 16 格，通过抹布擦除污渍逐步开放位置。整理操作支持立即撤销，让腾挪食材保留试错空间。"
      },
      {
        "title": "竖屏也能读清两道菜",
        "text": "第二站开始，顾客可能一次点两道菜。订单把菜名、图标和奖励放在一起；后续窄屏布局让两道菜上下排，保留大图并允许菜名换行。"
      },
      {
        "title": "让成长目标可见",
        "text": "三类升级各有三级，菜谱收藏、旅行进度和四项成就分别记录短期与长期目标。成长页面把升级成本、当前效果与下一步放在一起，支持玩家安排收入。"
      }
    ],
    "practice": "我定下合成、交餐、升级、旅行的循环和竖屏阅读顺序，再用 AI 生成并修订主宣传图、顾客立绘和木桌面，用 Codex 协助实现 TapTap Maker 的订单界面、合成反馈和多尺寸布局。通过 Windows 引擎演示检查了从领料、交单到第二站扩容的操作流程。",
    "status": "图册与短片来自竖屏开发版 15c288b 的 Windows 引擎运行。木桌贴图来自后续美术迭代。TapTap 公开测试入口单独提供，当前竖屏新版的正式上线尚未确认。",
    "shortStatus": "竖屏开发实录 · AI 美术与交互",
    "tapUrl": "https://www.taptap.cn/app/969688",
    "captureNote": "四张画面来自竖屏开发版的 Windows 引擎采集，完整保留订单、食材和操作区。",
    "artworkNote": "这两张是接入游戏的 AI 辅助美术。立绘留出透明背景，木桌面把装饰道具放在边缘，给玩家操作留出空间。",
    "linkNote": "约 30 秒的 Windows 引擎操作实录。可看到领取食材、合成、交餐、进入第二站和清理桌面槽位。",
    "galleryScroll": false,
    "shots": [
      {
        "src": "assets/taptap/food-car/campaign-cover.webp",
        "width": 1920,
        "height": 1080,
        "label": "横版宣传插画",
        "caption": "AI 辅助生成并修订的项目主视觉，用厨师交餐、顾客等候和暖色街景讲清餐车主题。",
        "alt": "开饭啦！餐车横版宣传插画，厨师在花丛簇拥的餐车窗口为顾客送上料理"
      },
      {
        "src": "assets/taptap/food-car/order-at-the-table.webp",
        "width": 720,
        "height": 1280,
        "label": "第二站的组合订单",
        "caption": "顾客头顶同时显示菜名、图标和金币。桌上的沙拉已经配齐，左侧订单亮起可交餐状态。",
        "alt": "竖屏运行画面，三名顾客在木桌后，头顶显示单品和两道料理的订单"
      },
      {
        "src": "assets/taptap/food-car/truck-upgrades.webp",
        "width": 720,
        "height": 1280,
        "label": "餐车升级与成就",
        "caption": "三类升级在同一页展示当前效果、等级和费用，玩家能决定把金币投在哪一项。",
        "alt": "竖屏餐车成长界面，按行呈现服务培训、食材篮、餐车陈列及旅途成就"
      },
      {
        "src": "assets/taptap/food-car/recipe-collection.webp",
        "width": 720,
        "height": 1280,
        "label": "三条食材链的菜谱收藏",
        "caption": "蔬菜、肉类和海鲜分别组织，已解锁菜品用成品插画展示，未解锁位置保留提示。",
        "alt": "竖屏菜谱收藏界面，蔬菜、肉类和海鲜分别成组排列"
      },
      {
        "src": "assets/taptap/food-car/food-truck-route.webp",
        "width": 720,
        "height": 1280,
        "label": "旅行站点与解锁条件",
        "caption": "站点缩图表现旅途变化，订单和菜谱目标提示下一步。",
        "alt": "竖屏餐车旅行界面，展示已开启的站点、当前目标与后续站点"
      }
    ],
    "artwork": [
      {
        "src": "assets/taptap/food-car/guest-portrait.webp",
        "width": 1254,
        "height": 1254,
        "label": "半身顾客立绘",
        "caption": "大轮廓和清楚的表情方便在窄屏认人，透明背景让人物能放在桌后与订单气泡对应。",
        "alt": "游戏使用的银发奶奶半身立绘，带圆框眼镜与绿色外衣"
      },
      {
        "src": "assets/taptap/food-car/illustrated-worktop.webp",
        "width": 1086,
        "height": 1448,
        "label": "后续迭代的木桌面贴图",
        "caption": "把盘子和香草放在桌角，中央保留大面积浅木纹，给食材、盘子和拖动反馈让出位置。",
        "alt": "后续开发版的暖色木桌贴图，盘子和香草分布于上方两角，中央留空"
      }
    ],
    "video": {
      "title": "30 秒竖屏玩法实录",
      "src": "assets/taptap/food-car/portrait-gameplay.mp4",
      "poster": "assets/taptap/food-car/order-at-the-table.webp"
    },
    "updatedAt": "2026-11-18"
  },
  {
    "slug": "icecream-master",
    "title": "冰激凌大师",
    "genre": "叠球配餐 / 订单匹配 / 关卡挑战",
    "tags": [
      "300 关",
      "口味顺序辨认",
      "主题成长"
    ],
    "summary": "看清顾客要的口味层次，点选四色冰球，叠好甜筒后通过传送带交餐。300 关串起不同主题场景，每日挑战与小店装扮提供后续目标。",
    "gameplay": "根据顾客图文订单辨认从上到下的口味，选择冰球叠成正确配方并交付。当前公开介绍为 300 关，包含多主题场景、每日挑战和金币换主题；普通闯关无需广告，道具、救援及额外奖励由玩家自愿选择。",
    "loop": [
      "读取订单，辨别数量或顺序要求",
      "选择口味，叠出一至三球甜筒",
      "送上传送带，在容量内完成配餐",
      "获取星级和金币，推进章节与主题"
    ],
    "design": [
      {
        "title": "口味顺序形成观察挑战",
        "text": "颜色、层数与中层变化共同组成订单，点按操作保持简单，难点集中在辨认和排列。"
      },
      {
        "title": "用主题串联连续关卡",
        "text": "海岸、林地、灯塔等场景为长线推进提供环境变化，公开介绍已由早期60关扩展为300关。"
      },
      {
        "title": "制作与交付形成即时反馈",
        "text": "叠放、传送和顾客拿餐连成一条可见流程，让正确配方不仅体现为数字变化。"
      },
      {
        "title": "区分正常闯关与可选奖励",
        "text": "常规挑战与可选道具、救援和额外奖励分开。TapTap 公开介绍标注无内购。"
      }
    ],
    "practice": "以 AI 协作将 Unity 原型迁移至 Maker，围绕订单规则、关卡节奏、操作教学和通关反馈持续打磨。重点迭代顾客接餐动作、持物位置、长文字自适应和顶部宿主安全区，并结合手机显示与按钮操作反馈推进版本验收。",
    "status": "本页按 2026.10.25 的 TapTap 公开介绍和商店展示图整理。",
    "shortStatus": "TapTap 公开测试 · 2026.10.25 核对",
    "tapUrl": "https://www.taptap.cn/app/969204",
    "captureNote": "以下为 TapTap 公开游戏页的展示图，部分保留商店宣传文案。核对日期为 2026.10.25。",
    "linkNote": "试玩入口与当前可玩版本以 TapTap 游戏页为准；公开介绍中的功能和数量属于开发者在平台展示的信息。",
    "shots": [
      {
        "src": "assets/taptap/icecream-master/public-02.png",
        "width": 720,
        "height": 1602,
        "label": "主题关卡与顾客订单",
        "caption": "冰激凌大师 · TapTap 公开展示图，2026.10.25 收录；保留平台原图。",
        "alt": "冰激凌大师：主题关卡与顾客订单，来自 TapTap 公开游戏页"
      },
      {
        "src": "assets/taptap/icecream-master/public-01.png",
        "width": 720,
        "height": 1602,
        "label": "四色口味制作",
        "caption": "冰激凌大师 · TapTap 公开展示图，2026.10.25 收录；保留平台原图。",
        "alt": "冰激凌大师：四色口味制作，来自 TapTap 公开游戏页"
      },
      {
        "src": "assets/taptap/icecream-master/public-03.png",
        "width": 720,
        "height": 1602,
        "label": "多层甜筒交付",
        "caption": "冰激凌大师 · TapTap 公开展示图，2026.10.25 收录；保留平台原图。",
        "alt": "冰激凌大师：多层甜筒交付，来自 TapTap 公开游戏页"
      }
    ],
    "updatedAt": "2026-10-25"
  },
  {
    "slug": "tiankeng",
    "title": "天坑",
    "genre": "文字冒险 RPG / 灯火探索 / 局外成长",
    "tags": [
      "30 层探索",
      "六名独立成长旅人",
      "灯火即步数"
    ],
    "summary": "提灯进入 30 层天坑，在有限灯火中判断战斗、用药和绕行。带回永久成长，再用技能、装备和炼药调整下一次出发。",
    "gameplay": "六名旅人拥有不同特性与独立成长，每人三条技能分支、15 个技能，并可选择终阶。灯火限制行动次数，怪物意图影响战斗决策；探索、支线与收藏解锁角色，技能、装备和九宫格炼药支撑反复尝试。",
    "loop": [
      "选择旅人，准备技能与装备",
      "消耗灯火探索，读取线索和怪物意图",
      "权衡战斗、补给、炼药与绕行",
      "带回永久收获，调整流派再出发"
    ],
    "design": [
      {
        "title": "灯火让每一步都有代价",
        "text": "灯火既是氛围包装，也是探索资源。有限行动、补光物品和未知地格形成路线判断，让文字遭遇与空间探索相互支持。"
      },
      {
        "title": "六位旅人形成不同操作节奏",
        "text": "六人各有三条五节点技能分支，共 90 个节点。弦音通过交替行动积拍，铜芽消耗有限组件等差异机制，提供不同于单纯数值加成的流派选择。"
      },
      {
        "title": "局外成长承接失败与发现",
        "text": "十二件装备、二十件图文收藏和角色技能保留长期进展。终阶选择与免费重配让玩家能调整构筑，再通过新一轮探索检验方案。"
      },
      {
        "title": "长文本与大图同时可读",
        "text": "技能树采用固定详情区，装备页支持属性比较和强化，长说明可以滚动阅读。针对窄屏与顶部宿主胶囊持续调整字号、安全区和触控范围。"
      }
    ],
    "practice": "通过 AI 协作整合文字探索、局外成长和多角色构筑，推进六旅人及 90 技能的内容扩展。将角色差异落实为可运行规则，并根据界面反馈迭代技能详情、大图装备、长文字阅读和手机安全区；结合 Android 模拟器检查不同屏幕比例下的主要页面。",
    "status": "本页按 2026.10.25 的 TapTap 公开介绍和商店展示图整理。",
    "shortStatus": "TapTap 公开测试 · 2026.10.25 核对",
    "tapUrl": "https://www.taptap.cn/app/964337",
    "captureNote": "以下为 TapTap 公开游戏页的展示图，部分保留商店宣传文案。核对日期为 2026.10.25。",
    "linkNote": "试玩入口与当前可玩版本以 TapTap 游戏页为准；公开介绍中的功能和数量属于开发者在平台展示的信息。",
    "shots": [
      {
        "src": "assets/taptap/tiankeng/public-02.jpg",
        "width": 720,
        "height": 1280,
        "label": "天坑探索与灯火",
        "caption": "天坑 · TapTap 公开展示图，2026.10.25 收录；保留平台原图。",
        "alt": "天坑：天坑探索与灯火，来自 TapTap 公开游戏页"
      },
      {
        "src": "assets/taptap/tiankeng/public-01.jpg",
        "width": 720,
        "height": 1280,
        "label": "战斗意图与行动选择",
        "caption": "天坑 · TapTap 公开展示图，2026.10.25 收录；保留平台原图。",
        "alt": "天坑：战斗意图与行动选择，来自 TapTap 公开游戏页"
      },
      {
        "src": "assets/taptap/tiankeng/public-03.jpg",
        "width": 720,
        "height": 1280,
        "label": "九宫格炼药",
        "caption": "天坑 · TapTap 公开展示图，2026.10.25 收录；保留平台原图。",
        "alt": "天坑：九宫格炼药，来自 TapTap 公开游戏页"
      },
      ...tiankengCaseMedia.shots
    ],
    "updatedAt": "2026-10-25"
  },
  {
    "slug": "lunar-freight",
    "title": "月面货运",
    "genre": "低重力驾驶 / 运输任务 / 叙事探索",
    "tags": [
      "六座月面据点",
      "低重力驾驶",
      "运输与章节叙事"
    ],
    "summary": "驾驶六轮月球货车连接六座据点，在低重力路面保护不同货物。导航、太阳能和巡路援助服务运输，联络员与地球家书让旅途带上故事。",
    "gameplay": "规划路线，减速过坑，停稳装卸，在电量、载重和货物状态之间安排运输。公开介绍包含五段章节、十六件货物、八位联络员及十二位巡路宇航员；巡航仍需玩家转向，航路雷达和地面箭头辅助找到目标。",
    "loop": [
      "阅读委托，选择据点间路线",
      "控制车速、电量和货物完整度",
      "停稳装卸，必要时回收掉落货物",
      "签收并阅读回信，推进人物与章节"
    ],
    "design": [
      {
        "title": "运输目标改变驾驶策略",
        "text": "药品的时限、育苗的易损和结构件的重量带来不同侧重。任务不只替换目的地文字，还让玩家重新权衡速度、安全和补给。"
      },
      {
        "title": "为低重力失误保留补救",
        "text": "太阳能充电、车辆扶正和掉货回收支持继续旅程。巡航只维持油门，转向仍由玩家控制，让便利功能保留路线操作。"
      },
      {
        "title": "让状态提示服务当前任务",
        "text": "雷达、地面箭头和运输提示随任务状态变化，区分前往据点、停稳装卸和完成签收。迭代重点是让玩家知道下一步该做什么。"
      },
      {
        "title": "把送货变成人与人的联系",
        "text": "人物章节对话、签收故事和家书给运输目标补充情感动机。后续加入巡路宇航员与补给掉落，丰富据点之间的旅程。"
      }
    ],
    "practice": "围绕安全送达整合 3D 驾驶、货物状态、路线导航与章节叙事，通过 AI 协作推进场景和交互实现。持续打磨六站辨识、货物标记、横屏 HUD、雷达与人物对话，让物理系统和任务状态能够被玩家理解。",
    "status": "本页按 2026.10.25 的 TapTap 公开介绍和商店展示图整理。",
    "shortStatus": "TapTap 公开测试 · 2026.10.25 核对",
    "tapUrl": "https://www.taptap.cn/app/964090",
    "captureNote": "以下为 TapTap 公开游戏页的展示图，部分保留商店宣传文案。核对日期为 2026.10.25。",
    "linkNote": "试玩入口与当前可玩版本以 TapTap 游戏页为准；公开介绍中的功能和数量属于开发者在平台展示的信息。",
    "shots": [
      {
        "src": "assets/taptap/lunar-freight/public-01.jpg",
        "width": 1688,
        "height": 780,
        "label": "六轮月球货车",
        "caption": "月面货运 · TapTap 公开展示图，2026.10.25 收录；保留平台原图。",
        "alt": "月面货运：六轮月球货车，来自 TapTap 公开游戏页"
      },
      {
        "src": "assets/taptap/lunar-freight/public-03.jpg",
        "width": 1688,
        "height": 780,
        "label": "巡路援助与运输目标",
        "caption": "月面货运 · TapTap 公开展示图，2026.10.25 收录；保留平台原图。",
        "alt": "月面货运：巡路援助与运输目标，来自 TapTap 公开游戏页"
      },
      {
        "src": "assets/taptap/lunar-freight/public-05.jpg",
        "width": 1688,
        "height": 780,
        "label": "据点导航与装卸",
        "caption": "月面货运 · TapTap 公开展示图，2026.10.25 收录；保留平台原图。",
        "alt": "月面货运：据点导航与装卸，来自 TapTap 公开游戏页"
      },
      ...lunarCaseMedia.shots
    ],
    "updatedAt": "2026-10-25"
  },
  {
    "slug": "repair-day",
    "title": "修好这一天",
    "genre": "旧物修理 / 轻经营 / 叙事益智",
    "tags": [
      "24 种委托",
      "旧物修理与短益智",
      "18 章街坊故事"
    ],
    "summary": "在街角小铺检测台灯、音乐盒和风扇，清理、校正、组装再测试。短益智连接修理动作，街坊故事和店铺成长赋予旧物新的去处。",
    "gameplay": "接下委托后观察症状，完成检测、维修、组装和交付。公开介绍包含三类旧物、24种委托、六位街坊与18章故事，并加入漏点排查、记忆配对和照片拼图。没有倒计时，失误不扣材料，免费提示可用。",
    "loop": [
      "查看委托与症状，检测故障",
      "选择工具，分步骤维修与组装",
      "通过测试交付旧物，听取街坊往事",
      "升级工具和店铺，迎接下一天"
    ],
    "design": [
      {
        "title": "诊断与维修拆成明确阶段",
        "text": "检测、维修、组装、测试和交付各自承担清晰任务。不同故障需要不同操作，玩家先理解症状再处理，避免所有旧物都退化为同一种点击流程。"
      },
      {
        "title": "短益智服务旧物主题",
        "text": "扫雷式漏点排查、旧物记忆配对和九宫格照片拼图分别提供观察、记忆和空间整理体验，并与修理铺情境相连。"
      },
      {
        "title": "街坊故事跟随营业日推进",
        "text": "故事设有前章依赖和固定日程，让角色关系随维修逐步展开。交付报酬连接工具、工作台与展示柜升级，店铺共三个成长阶段。"
      },
      {
        "title": "把试错压力留在可控范围",
        "text": "无营业倒计时，失误不扣材料，提供免费提示。近期迭代纸面票券风格、按钮三态、大字和棋盘适配，照顾小屏阅读与操作。"
      }
    ],
    "practice": "通过 AI 协作将诊断、维修、短益智、叙事和轻经营组织为完整循环，推进委托与故事内容结构。根据反馈持续调整怀旧纸面 UI、工具提示和小屏按钮，整理实际玩法与宣传资料的对应关系，体现系统规划和移动交互打磨。",
    "status": "本页按 2026.10.25 的 TapTap 公开介绍和商店展示图整理。",
    "shortStatus": "TapTap 公开测试 · 2026.10.25 核对",
    "tapUrl": "https://www.taptap.cn/app/971511",
    "captureNote": "以下为 TapTap 公开游戏页的展示图，部分保留商店宣传文案。核对日期为 2026.10.25。",
    "linkNote": "试玩入口与当前可玩版本以 TapTap 游戏页为准；公开介绍中的功能和数量属于开发者在平台展示的信息。",
    "shots": [
      {
        "src": "assets/taptap/repair-day/public-01.png",
        "width": 768,
        "height": 1376,
        "label": "街角修理铺委托",
        "caption": "修好这一天 · TapTap 公开展示图，2026.10.25 收录；保留平台原图。",
        "alt": "修好这一天：街角修理铺委托，来自 TapTap 公开游戏页"
      },
      {
        "src": "assets/taptap/repair-day/public-02.png",
        "width": 768,
        "height": 1376,
        "label": "旧物与街坊故事",
        "caption": "修好这一天 · TapTap 公开展示图，2026.10.25 收录；保留平台原图。",
        "alt": "修好这一天：旧物与街坊故事，来自 TapTap 公开游戏页"
      },
      {
        "src": "assets/taptap/repair-day/public-03.png",
        "width": 768,
        "height": 1376,
        "label": "接受委托与工作目标",
        "caption": "修好这一天 · TapTap 公开展示图，2026.10.25 收录；保留平台原图。",
        "alt": "修好这一天：接受委托与工作目标，来自 TapTap 公开游戏页"
      }
    ],
    "updatedAt": "2026-10-25"
  },
  {
    "slug": "sticker-scenery",
    "title": "造景贴纸：贴了不烧心",
    "genre": "像素贴纸 / 场景布置 / 轻松收纳",
    "tags": [
      "45 场景 / 600 贴纸",
      "镊子揭贴与吸附",
      "完成后自由布置"
    ],
    "summary": "用小镊子从透明薄膜上揭起贴纸，把家具和小物贴成温暖房间。五大主题、45 个场景与 600 件贴纸，完成目标后继续自由布置。",
    "gameplay": "观察场景，从分套贴纸中选择物件，拖动并在合适位置松手吸附。公开介绍已扩展到五大主题45场景、600件贴纸，其中大场景支持缩放、平移和分区查看。完成后可移动物件、调整层级及撤销；提示、原图和关卡页解锁分别设置。",
    "loop": [
      "选择场景，领取当前一批贴纸",
      "拖动物件，利用预览寻找合适位置",
      "逐批补全房间，完成整幅作品",
      "自由调整摆放、层级，或进入下一关"
    ],
    "design": [
      {
        "title": "从揭起到落位的贴纸触感",
        "text": "透明薄膜、镊子、悬浮预览与落位吸附共同解释拖放过程，处理手指遮挡和目标辨识。"
      },
      {
        "title": "场景规模与操作分区",
        "text": "五大主题提供不同环境；大场景加入缩放、平移和分区查看，让更多物件仍可逐步阅读。"
      },
      {
        "title": "有目标摆放与自由表达",
        "text": "完成场景后继续调整位置和层级，保留撤销及作品进度，让还原目标与个人布置相互衔接。"
      },
      {
        "title": "分开提示、原图和内容解锁",
        "text": "不同辅助入口对应不同需求，公开介绍说明自愿广告与免费提示；页面信息不作为广告效果或存档稳定性的实测证明。"
      }
    ],
    "practice": "通过 AI 协作从首关验证推进到像素场景和连续关卡，统筹原创场景、逐项贴纸素材与统一视觉方向。围绕贴纸拖放、磁吸判定、层级遮挡和作品保存持续迭代，并按反馈调整首页信息层次及提示方式。美术素材由 AI 生成，再按场景和贴纸用途整理。",
    "status": "本页按 2026.10.25 的 TapTap 公开介绍和商店展示图整理。",
    "shortStatus": "TapTap 公开测试 · 2026.10.25 核对",
    "tapUrl": "https://www.taptap.cn/app/974262",
    "captureNote": "以下为 TapTap 公开游戏页的展示图，部分保留商店宣传文案。核对日期为 2026.10.25。",
    "linkNote": "试玩入口与当前可玩版本以 TapTap 游戏页为准；公开介绍中的功能和数量属于开发者在平台展示的信息。",
    "shots": [
      {
        "src": "assets/taptap/sticker-scenery/public-03.jpg",
        "width": 720,
        "height": 1280,
        "label": "窗边书角与自由布置",
        "caption": "造景贴纸：贴了不烧心 · TapTap 公开展示图，2026.10.25 收录；保留平台原图。",
        "alt": "造景贴纸：贴了不烧心：窗边书角与自由布置，来自 TapTap 公开游戏页"
      },
      {
        "src": "assets/taptap/sticker-scenery/public-05.jpg",
        "width": 720,
        "height": 1280,
        "label": "国风庭院与贴纸分层",
        "caption": "造景贴纸：贴了不烧心 · TapTap 公开展示图，2026.10.25 收录；保留平台原图。",
        "alt": "造景贴纸：贴了不烧心：国风庭院与贴纸分层，来自 TapTap 公开游戏页"
      },
      {
        "src": "assets/taptap/sticker-scenery/public-06.jpg",
        "width": 720,
        "height": 1280,
        "label": "温室场景与主题内容",
        "caption": "造景贴纸：贴了不烧心 · TapTap 公开展示图，2026.10.25 收录；保留平台原图。",
        "alt": "造景贴纸：贴了不烧心：温室场景与主题内容，来自 TapTap 公开游戏页"
      }
    ],
    "updatedAt": "2026-10-25"
  },
  {
    "slug": "throne-war",
    "title": "顶上战争：屋顶之旅",
    "genre": "轻策略 / 自走棋 / 卡牌构筑",
    "tags": [
      "采购与合成",
      "屋顶布阵",
      "战中施法"
    ],
    "summary": "在金币和格位有限的屋顶上买牌、合成、布阵，交锋时亲手选择法术落点。最多十回合，率先拿下六胜。",
    "gameplay": "选择英雄后从空手牌开局。金币用于购买或刷新，行动点和格位约束部署。准备阶段摆放部队和陷阱、调整装备；开战后部队自动交锋，玩家选择何时、在哪里施法。",
    "loop": [
      "选英雄，在集市买牌",
      "合成手牌，部署部队与陷阱",
      "观战，择时施放法术",
      "结算胜负，带着阵容进入下一轮"
    ],
    "design": [
      {
        "title": "让购买结果看得见",
        "text": "选角后先进入商店，已买的牌即时进入下方手牌。选购时可以对照现有阵容和合成所需，准备时再决定具体站位。"
      },
      {
        "title": "让格位参与构筑",
        "text": "用屋顶上的罐头障碍标识锁定格。部署时预览陷阱作用范围，地刺作为地面效果，给路线布置留下空间。"
      },
      {
        "title": "让自动战斗保留操作决策",
        "text": "准备时法术置灰，开战默认展示法术牌。施放后保留卡牌，冷却进度直接显示在卡面上，玩家按战况等待下一次机会。"
      },
      {
        "title": "把桌面操作转成竖屏点按",
        "text": "战场保持在中央，手牌按阶段和类型切换。把悬停说明改成点按详情，装备集中到独立入口，结算在同一战场上反馈胜负与收益。"
      }
    ],
    "practice": "我定义了开局采购、战前布阵、战中施法与回合结算的节奏，细化购买到账、可部署状态、卡面冷却与首次教学的反馈，并推进桌面原型向竖屏版本迭代。以买牌到账和上阵可用作为同一条验证链，用画面和战斗录制检查回合交接。",
    "updatedAt": "2026-11-18",
    "shots": [
      {
        "src": "assets/taptap/throne-war/cover.webp",
        "width": 2048,
        "height": 1152,
        "label": "屋顶之旅 · 宣传插画",
        "caption": "项目宣传图，使用 AI 生成插画。",
        "alt": "夕阳屋顶上的提灯英雄与《顶上战争：屋顶之旅》标题"
      },
      {
        "src": "assets/taptap/throne-war/select.webp",
        "width": 720,
        "height": 1280,
        "label": "四种英雄",
        "caption": "在火系、守护、诅咒与雷匠之间选择，开局方向不同。",
        "alt": "竖屏选角界面，显示火系英雄和四个职业入口"
      },
      {
        "src": "assets/taptap/throne-war/shop-bought-hand.webp",
        "width": 720,
        "height": 1280,
        "label": "采购后立即可见",
        "caption": "商店下方保留已购手牌，方便确认到账、判断还缺哪张牌。",
        "alt": "屋顶集市下方的阵容牌栏已出现购买的烛亮卫士"
      },
      {
        "src": "assets/taptap/throne-war/prepare.webp",
        "width": 720,
        "height": 1280,
        "label": "布阵与准备",
        "caption": "战场保持在中间，底部手牌按类型切换。准备阶段法术置灰。",
        "alt": "准备阶段的棋盘、可部署格与置灰的冰霜法术卡"
      },
      {
        "src": "assets/taptap/throne-war/battle.webp",
        "width": 720,
        "height": 1280,
        "label": "卡面冷却",
        "caption": "交锋时保留法术牌，在卡面显示剩余冷却，让出战场视野。",
        "alt": "战场上的双方血条与显示 8 秒冷却的冰霜卡"
      },
      {
        "src": "assets/taptap/throne-war/result.webp",
        "width": 720,
        "height": 1280,
        "label": "胜负与下一轮",
        "caption": "先读胜负和金币奖励，再带着现有阵容回到商店。",
        "alt": "回合胜利结算显示一胜与十枚金币，并提供前往集市按钮"
      },
      {
        "src": "assets/taptap/throne-war/equipment.webp",
        "width": 720,
        "height": 1280,
        "label": "装备信息",
        "caption": "单独查看装备效果、佩戴限制和卸下消耗。",
        "alt": "王冠护符说明，列出生命、攻击与卸下所需行动点"
      },
      {
        "src": "assets/taptap/throne-war/tutorial.webp",
        "width": 720,
        "height": 1280,
        "label": "图文教学",
        "caption": "用分步图文说明施法落点、冷却与阶段限制。",
        "alt": "教程第四步用火球插图说明战斗中如何施法"
      },
      {
        "src": "assets/taptap/throne-war/collection.webp",
        "width": 720,
        "height": 1280,
        "label": "屋顶藏品",
        "caption": "用暗色与锁标呈现未解锁藏品，已收集的图标直接可辨。",
        "alt": "屋顶藏品里显示已解锁的烛亮卫士和三个锁定物品"
      }
    ],
    "galleryScroll": false,
    "shortStatus": "Godot 桌面原型 · TapTap Maker 竖屏测试阶段",
    "status": "已有桌面原型与 Maker 竖屏测试版。作品页展示本地运行素材，公开试玩入口待开放。",
    "captureNote": "以下 8 张为 Windows 上运行的 TapTap Maker 竖屏测试版截图，保留完整画面。截图可用于比对不同阶段的交互，实体手机兼容性待验证。",
    "linkNote": "约 20 秒，静音。展示法术卡冷却、单位自动交锋和回合失败结算。录制来自 Windows 上运行的 TapTap Maker 竖屏测试版。",
    "video": {
      "src": "assets/taptap/throne-war/battle-playback.mp4",
      "poster": "assets/taptap/throne-war/battle.webp"
    }
  },
  wangwangStack,
];
