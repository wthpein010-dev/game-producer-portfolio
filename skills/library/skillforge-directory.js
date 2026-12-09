const directoryRecords = {
  "gh-game-ui-ux": {
    "source": "gh-game-ui-ux",
    "category": "ui",
    "title": "多端 UI 与焦点导航",
    "summary": "用锚点和容器做自适应布局，检查手柄焦点、返回路径和安全区。",
    "id": "game-ui-ux",
    "topics": [
      "1. Anchors and containers",
      "2. Scaling settings"
    ],
    "author": "gamedev-skills",
    "readable": true
  },
  "sm-level-design": {
    "source": "sm-level-design",
    "category": "docs",
    "title": "关卡白盒与节奏",
    "summary": "由体验目标安排关卡起伏，白盒阶段先测试方向感、路径与难度。",
    "id": "level-design",
    "topics": [
      "Level Structure Patterns",
      "Pacing & Flow"
    ],
    "author": "pluginagentmarketplace",
    "readable": true,
    "context": "适合搭建第一版关卡，或调整试玩中出现的迷路、疲劳和难度突升。",
    "steps": [
      "先写关卡要教会的动作，再画出引入、加压、挑战与休息段。",
      "用灰盒搭出关键路线和视线。在线性、枢纽或能力解锁结构中选择符合体验目标的一种。",
      "让测试者独立通关，记下犹豫、折返和失败点，再调距离、提示或挑战顺序。"
    ],
    "check": "观察首次进入时玩家从哪里看出下一步，能否先在低压情境练习，再在挑战中应用。"
  },
  "gh-balance-check": {
    "source": "gh-balance-check",
    "category": "docs",
    "title": "游戏数值平衡检查",
    "summary": "对照实际配置、公式和设计目标找突变、异常值和失效选择。",
    "id": "balance-check",
    "topics": [
      "Phase 1: Identify Balance Domain",
      "Phase 2: Read Data Files"
    ],
    "author": "donchitos",
    "readable": true,
    "context": "调整伤害、掉落或经济后，需要检查新数值会怎样影响策略和节奏。",
    "steps": [
      "确认本轮要查的系统，找到配置、公式及策划文档中的目标区间。",
      "对照实际值与目标，按系统检查击杀时间、产出与消耗比例或升级所需成本。",
      "记录超出区间的条目和缺少目标的条目，修正后按相同口径再测。"
    ],
    "check": "每项异常都能回溯原始配置、期望范围和改动后的结果。"
  },
  "gh-tycoon-game-economy-design-agent-skill": {
    "source": "gh-tycoon-game-economy-design-agent-skill",
    "category": "docs",
    "title": "模拟经营经济设计",
    "summary": "梳理资源产出、消耗与库存，借助模拟定位长期通胀或卡点。",
    "id": "tycoon-game-economy-design-agent-skill",
    "topics": [
      "SKILL.md - tycoon-game-economy-design v3.0.0",
      "1. At a glance"
    ],
    "author": "dungnotnull",
    "readable": true,
    "context": "适合检查模拟经营或放置游戏的产消失衡、升级等待和长期资源积压。",
    "steps": [
      "明确要诊断的货币或材料，整理产出渠道、消耗项目、库存和解锁限制。",
      "把不同活跃程度的行为作为模拟输入，记录假设和随机种子以便复算。",
      "按阶段看库存、缺口和等待变化，抽查异常交易并把候选调参重新代入。"
    ],
    "check": "把模型推算和项目观测分开记录，保留能找回参数和复跑结果的证据。"
  },
  "gh-playtest-report": {
    "source": "gh-playtest-report",
    "category": "docs",
    "title": "试玩笔记与问题归档",
    "summary": "把试玩现象、证据和量化信息整理成优先级明确的改进项。",
    "id": "playtest-report",
    "topics": [
      "Phase 1: Parse Arguments",
      "Phase 2A: New Template Mode"
    ],
    "author": "donchitos",
    "readable": true,
    "context": "一轮试玩结束，需要把观察交给策划、数值或研发继续处理。",
    "steps": [
      "记录试玩版本、路线、首次理解和实测数据，为关键问题保留复现条件。",
      "对照设计目标整理观察，把崩溃、软锁等实现问题单列，保留玩家困惑和决策卡点。",
      "按设计、数值、缺陷和打磨分派后续事项，给重要问题写下一次验证目标。"
    ],
    "check": "根据报告可以重现关键问题，并知道每项由哪个方向跟进。"
  },
  "ssh2-game-design-theory": {
    "source": "ssh2-game-design-theory",
    "category": "docs",
    "title": "玩法结构与核心循环",
    "summary": "用 MDA 和核心循环把规则、玩家行为与体验连起来。",
    "id": "game-design-theory",
    "topics": [
      "The MDA Framework",
      "Core Game Loop"
    ],
    "author": "pluginagentmarketplace",
    "readable": true
  },
  "gh-msw-planning": {
    "source": "gh-msw-planning",
    "category": "docs",
    "title": "从立项到最小原型",
    "summary": "先明确核心循环与必须验证的目标，用一张地图跑通，再拆分开发阶段。",
    "id": "msw-planning",
    "topics": [
      "STEP 1 — Guided questions (batched)",
      "STEP 4 — Produce the GDD/roadmap"
    ],
    "author": "msw-git",
    "readable": true,
    "context": "适合在 MapleStory Worlds 上启动新项目、协作立项或评估第一版的工作量。",
    "steps": [
      "先明确题材、核心循环、目标平台和首版必做项。",
      "查玩法类型目录，评估地图规格与实现成本。",
      "把玩法系统对应到平台组件，按最小可玩版本拆分阶段。"
    ],
    "check": "原型清单能跑通一张地图的核心循环，每项交付都有验收状态。"
  },
  "game-design-documentation": {
    "source": "game-design-documentation",
    "category": "docs",
    "title": "从碎片想法到功能文档",
    "summary": "区分事实与假设，挑最少文档交付规则、状态、边界和验收条件。",
    "id": "game-design-documentation",
    "topics": [
      "Game Design Documentation",
      "Establish project truth"
    ],
    "author": "AnonKasumi",
    "readable": true,
    "context": "原型或立项资料分散在聊天、草稿和已有项目文件里，需要一套能开发与验收的规则。",
    "steps": [
      "从已有资料抽出已确认的决定、推断和待定问题，给每个问题留下出处。",
      "按项目阶段选择所需文档。原型覆盖核心循环和可玩目标，制作阶段补状态、数据和交接。",
      "把功能写成触发条件、操作与结算、异常分支和通过标准，补上实现依赖。"
    ],
    "check": "从任一验收条目能找到规则来源。遇到待定边界时，文档能指出需要谁定什么。"
  },
  "sm-develop-web-game": {
    "source": "sm-develop-web-game",
    "category": "ui",
    "title": "网页小游戏迭代验证",
    "summary": "每轮完成一项可见改动，固定输入后用截图、状态和日志验证。",
    "id": "develop-web-game",
    "topics": [
      "Develop Web Game",
      "Skill paths (set once)"
    ],
    "author": "openai",
    "readable": true,
    "context": "浏览器小游戏刚加了新操作、过关结算或状态切换，需要跑一遍实际流程。",
    "steps": [
      "给关键玩法状态提供简短 JSON 输出，并加一个可按毫秒推进的测试入口。",
      "用 Playwright 跑一段短输入，按节奏推进时间，保存截图、状态和新增控制台报错。",
      "修复后用同一段操作复跑，再检查会被波及的关键交互。"
    ],
    "check": "测试能从开始进入真实玩法，并用画面与状态一起确认本次改动。"
  },
  "gh-cocos-creator-skill": {
    "source": "gh-cocos-creator-skill",
    "category": "engine",
    "title": "Cocos Creator 组件开发",
    "summary": "核实引擎版本，保留节点和组件职责，回编辑器检查实际运行。",
    "id": "cocos-creator-skill",
    "topics": [],
    "author": "hsiaozzz",
    "readable": true,
    "context": "适合在 Cocos Creator 工程中做小游戏的节点、交互、资源接入或跨平台构建。",
    "steps": [
      "从工程信息核实引擎版本和目录约定，再选择对应的脚本 API。",
      "区分组件初始化、跨节点依赖和事件订阅释放。修改资源时核对编辑器生成的引用。",
      "走一次正常的编辑器预览和目标平台构建，运行新功能并复测场景切换。"
    ],
    "check": "场景重新进入后，资源能加载，事件只触发一次，目标平台构建可打开。"
  },
  "gh-ai-game-art-pipeline-skill": {
    "source": "gh-ai-game-art-pipeline-skill",
    "category": "art",
    "title": "AI 美术资产生产流程",
    "summary": "先定引擎规格，再生成图片或视频，清理并验证为可用游戏资产。",
    "id": "ai-game-art-pipeline-skill",
    "topics": [
      "AI Game Art Pipeline",
      "Core Rule"
    ],
    "author": "ybuild-ai",
    "readable": true,
    "context": "为 Unity、Godot、PixiJS 或 Canvas 批量制作道具、角色动画和场景素材。",
    "steps": [
      "先列出素材的引擎用途，检查是否已有角色设定或可复用的标准精灵表。",
      "静态道具先做易去底的小样，复杂战斗动画先定关键帧，再用二维网格整理帧。",
      "脚本统一整理尺寸、锚点、帧率和贴图规格，先在目标设备预览，再单独返修出问题的动作。"
    ],
    "check": "核对导出包里的尺寸、格式、锚点与贴图限制，确认动画能在目标设备正常播放。"
  },
  "gh-unity-build-size": {
    "source": "gh-unity-build-size",
    "category": "engine",
    "title": "Unity 包体优化",
    "summary": "确认包体统计口径，用构建报告排查大资源并重新测量同一构建目标。",
    "id": "unity-build-size",
    "topics": [
      "1. Pin what is limited",
      "2. Measure what ships"
    ],
    "author": "gamedev-skills",
    "readable": true
  },
  "ssh2-multiplayer-game": {
    "source": "ssh2-multiplayer-game",
    "category": "net",
    "title": "多人房间与状态同步",
    "summary": "根据对局节奏选择状态更新频率，定义加入、重连与服务器状态校验。",
    "id": "multiplayer-game",
    "topics": [
      "Starter Code",
      "Server Simulation"
    ],
    "author": "rivet-dev",
    "readable": true,
    "context": "适合社交小游戏、回合制对局和带实时状态的在线原型。",
    "steps": [
      "回合制或派对玩法按行动更新，实时玩法设置固定模拟频率。",
      "服务器维护共享状态，加入或重连时发送完整快照。",
      "平时发送必要增量，并区分房间广播和玩家私有数据。"
    ],
    "check": "新进房和掉线重连后，双方看到相同的对局阶段、比分与可操作状态。"
  },
  "sm-character-design-sheet": {
    "source": "sm-character-design-sheet",
    "category": "art",
    "title": "角色设定图",
    "summary": "保持发型、服装和配色一致，扩展为多视角及基础表情参考。",
    "id": "character-design-sheet",
    "topics": [
      "Character Design Sheet",
      "The Consistency Problem"
    ],
    "author": "inferen-sh",
    "readable": true
  },
  "gh-godot-master": {
    "source": "gh-godot-master",
    "category": "engine",
    "title": "Godot 场景架构",
    "summary": "明确节点职责和场景复用边界，按依赖关系选择通信方式。",
    "id": "godot-master",
    "topics": [
      "The Godot \"Layer Cake\"",
      "The Signal Bus Tiered Architecture"
    ],
    "author": "thedivergentai",
    "readable": true,
    "context": "适合新建 Godot 游戏，或梳理小型原型里相互耦合的玩法模块。",
    "steps": [
      "按复用需要拆分角色、关卡、HUD 和玩法管理场景。",
      "在场景内部用信号连接父子节点，跨场景时确定通信入口。",
      "检查高密度对象是否能用更轻量的服务器 API 承载。"
    ],
    "check": "换一张关卡也能继续复用角色和界面，场景能独立实例化并测试。"
  },
  "sm-godot-optimization": {
    "source": "sm-godot-optimization",
    "category": "engine",
    "title": "Godot 性能定位",
    "summary": "用 Profiler 和运行监视器确认瓶颈，高频逻辑、绘制、物理分别排查。",
    "id": "godot-optimization",
    "topics": [
      "Performance Profiling",
      "Built-in Godot Profiler"
    ],
    "author": "zate",
    "readable": true,
    "context": "适合 Godot 2D 或 3D 原型出现卡顿、帧率波动或对象数量增长时。",
    "steps": [
      "运行一个可重复的场景，在 Profiler 里记录帧耗时。",
      "定位耗时集中的脚本、物理或绘制环节。",
      "按测量结果降低高频任务调用或优化对象更新。"
    ],
    "check": "使用同一场景和设置复测，对比调整前后的帧耗时和瓶颈。"
  },
  "sm-unity-ecs-patterns": {
    "source": "sm-unity-ecs-patterns",
    "category": "engine",
    "title": "Unity DOTS 与 ECS",
    "summary": "按数据组件、实体和系统拆分高频逻辑，选择合适的 Job 调度方式。",
    "id": "unity-ecs-patterns",
    "topics": [
      "Unity ECS Patterns",
      "1. ECS vs OOP"
    ],
    "author": "wshobson",
    "readable": true,
    "context": "适合 Unity 项目需要批量更新弹幕、群体单位或其他高频实体时。",
    "steps": [
      "把实体状态写成组件数据，按实际访问需求定义查询。",
      "按帧调度 ISystem 和 Jobs，把结构变更放入命令缓冲。",
      "对并行安全的热点任务启用 Burst 和 ScheduleParallel。"
    ],
    "check": "在相同实体数量与场景下对比耗时，验证更新结果和实体生命周期一致。"
  },
  "ssh2-game-developer": {
    "source": "ssh2-game-developer",
    "category": "engine",
    "title": "Unity 与 Unreal 玩法开发",
    "summary": "以场景内可验证的玩法切片交付，并用引擎分析器排查帧耗时。",
    "id": "game-developer",
    "topics": [
      "MUST DO",
      "MUST NOT DO"
    ],
    "author": "jeffallan",
    "readable": true,
    "context": "适合将系统策划方案交给 Unity 或 Unreal 的实现团队，并统一性能检查方式。",
    "steps": [
      "写清目标设备、多人数和帧率等基本约束。",
      "确定玩法逻辑、配置数据和对象生命周期的实现归属。",
      "用 Unity Profiler 或 Unreal Insights 验证 CPU、GPU 和帧时间。"
    ],
    "check": "在目标设备和压力场景里校验帧时间、内存与关键玩法状态。"
  },
  "ssh-game-engine": {
    "source": "ssh-game-engine",
    "category": "ui",
    "title": "Web 游戏引擎入门",
    "summary": "从浏览器帧循环起步，将输入、更新和 Canvas 或 WebGL 绘制分开。",
    "id": "game-engine",
    "topics": [
      "Game Loop",
      "Physics and Collision Detection"
    ],
    "author": "github",
    "readable": true,
    "context": "适合快速验证能直接在桌面或移动浏览器运行的 2D、3D 玩法。",
    "steps": [
      "先确定 Canvas 画布与键盘、触控等输入动作。",
      "用 requestAnimationFrame 串起状态更新和绘制。",
      "把碰撞、渲染和音频反馈接入最小核心循环。"
    ],
    "check": "用键盘和触控各跑一轮，查看缩放、边界碰撞和操作响应。"
  },
  "gh-msw-behaviourtree": {
    "source": "gh-msw-behaviourtree",
    "category": "platform",
    "title": "MSW 行为树",
    "summary": "以项目现有节点和参数为准编排条件、动作与黑板数据。",
    "id": "msw-behaviourtree",
    "topics": [
      "1. Collect input from the user",
      "2. Mint UUIDs"
    ],
    "author": "msw-git",
    "readable": true,
    "context": "适合 MapleStory Worlds 项目需要配置 NPC 状态、条件与行动链路时。",
    "steps": [
      "扫描项目已有节点，确认自定义行为的定义 ID。",
      "先建立黑板变量和类型，再把变量绑定到节点属性。",
      "按触发条件和优先级组装节点，并验证节点与引用。"
    ],
    "check": "行为树能导入项目，关键分支能触发，节点和变量引用可以解析。"
  },
  "gh-game-design-document": {
    "source": "gh-game-design-document",
    "category": "docs",
    "title": "GDD 与项目提案",
    "summary": "通过访谈明确玩法、用户与制作范围，再整理设计文档和项目提案。",
    "id": "game-design-document",
    "topics": [
      "Game Design Document Generator",
      "ACTIVATION TRIGGERS"
    ],
    "author": "ityes22",
    "readable": true,
    "context": "适合立项路演、团队交接，或把现有玩法介绍扩展成可执行的方案。",
    "steps": [
      "按单局、短期目标和长期成长描述核心循环。",
      "逐项写明玩家输入、系统判定、表现反馈、参数和边界。",
      "从完整方案提炼一页提案和可展示的路演材料。"
    ],
    "check": "程序能根据规格接机制，测试能根据触发条件和边界写验收用例。"
  },
  "gh-ue-cpp-foundations": {
    "source": "gh-ue-cpp-foundations",
    "category": "engine",
    "title": "UE C++ 反射与对象",
    "summary": "按属性暴露、蓝图接口和引用所有权选用反射宏与指针。",
    "id": "ue-cpp-foundations",
    "topics": [
      "Reflection Macros",
      "USTRUCT, UENUM, UINTERFACE"
    ],
    "author": "quodsoler",
    "readable": true,
    "context": "适合为蓝图提供 C++ 接口，或把关键玩法数据与事件写成可复用组件。",
    "steps": [
      "按蓝图与序列化需求确定反射宏及要暴露的属性。",
      "按事件的订阅和通知方式配置委托。",
      "根据持有关系选择对象指针，检查垃圾回收和引用清理。"
    ],
    "check": "C++ 代码能编译，蓝图能调用约定接口，释放对象后事件与引用状态正确。"
  },
  "gh-ue-ui-umg-slate": {
    "source": "gh-ue-ui-umg-slate",
    "category": "ui",
    "title": "UE UMG 与 Slate 界面",
    "summary": "理清 Widget 的创建、显示、绑定和输入焦点，再处理跨端控件。",
    "id": "ue-ui-umg-slate",
    "topics": [
      "Widget Lifecycle",
      "Creation, viewport, visibility"
    ],
    "author": "quodsoler",
    "readable": true,
    "context": "适合 Unreal 项目的游戏内界面，尤其涉及鼠标、键盘或手柄切换时。",
    "steps": [
      "按 UUserWidget 生命周期安排数据初始化和事件绑定。",
      "用 BindWidget 对齐 C++ 成员和蓝图控件名，检查可选控件。",
      "打开和关闭菜单时交接焦点，按项目输入框架配置返回动作。"
    ],
    "check": "菜单反复打开和关闭后，点击、焦点移动和返回游戏操作都正常。"
  },
  "ssh2-unity-developer": {
    "source": "ssh2-unity-developer",
    "category": "engine",
    "title": "Unity 项目开发",
    "summary": "围绕脚本结构、性能采样和跨平台设置处理 Unity 开发任务。",
    "id": "unity-developer",
    "topics": [
      "Core Unity Mastery",
      "Modern Rendering Pipelines"
    ],
    "author": "rmyndharis",
    "readable": true,
    "context": "适合需要桌面与移动端发布，或从可玩原型推进到稳定版本的 Unity 项目。",
    "steps": [
      "按设备预算选择合适的渲染管线和质量档位。",
      "用 Profiler、Frame Debugger 与 Memory Profiler 排查热点。",
      "为核心规则写编辑模式或运行模式验证，并检查实机构建。"
    ],
    "check": "目标设备能完成关键操作流程，读到稳定可复测的性能数据。"
  },
  "gh-layer-3d": {
    "source": "gh-layer-3d",
    "category": "art",
    "title": "Layer 3D 资产流程",
    "summary": "用参考图界定网格用途，按项目目标安排重拓扑、材质和绑定。",
    "id": "layer-3d",
    "topics": [
      "Start from an image",
      "Say what the mesh is for"
    ],
    "author": "layerai",
    "readable": true,
    "context": "从角色设定或道具图起步生成模型，目标可能是静态道具、可编辑模型或可动角色。",
    "steps": [
      "先确认光线均匀、主体独立的四分之三视角参考图，减少阴影被误判成几何的问题。",
      "按用途指定面数、拓扑和材质。需要后续变形或细分时优先约定四边面，静态道具允许三角面。",
      "可动角色先出四肢分开的中立姿势，再绑骨和设权重，最后对骨架加动作。"
    ],
    "check": "按目标引擎检查面数、贴图是否齐全，以及角色弯曲时的关节变形。"
  },
  "gh-asset-pipeline": {
    "source": "gh-asset-pipeline",
    "category": "art",
    "title": "原画与精灵的引擎交付",
    "summary": "从目标格式倒推透明背景、帧尺寸、最近邻缩放和贴图打包规则。",
    "id": "asset-pipeline",
    "topics": [
      "2. 2D pipeline",
      "4. Textures and materials"
    ],
    "author": "rehan-remade",
    "readable": true,
    "context": "为已有项目补角色、道具或图块，资源需要沿用引擎原有的读取规则。",
    "steps": [
      "抽取两三份现有素材，记录帧尺寸、排布、朝向、锚点、透明度与文件格式。",
      "先做一份样品。像素素材裁净背景后只做一次最近邻缩放，按原项目的锚点装入画布。",
      "把样品与原素材并排放进游戏。确认比例、朝向和轮廓后，固定同一套参数批量转换。"
    ],
    "check": "通过实际关卡截图核对样品落脚点、轮廓、调色板和透明边缘。"
  },
  "gh-character-animation-creator-skill": {
    "source": "gh-character-animation-creator-skill",
    "category": "art",
    "title": "多方向角色精灵表",
    "summary": "固定格子规格、方向与动作，以统一的锚点和帧序验收精灵表。",
    "id": "character-animation-creator-skill",
    "topics": [
      "Game Character Sprites",
      "Size Contract"
    ],
    "author": "tachikomared",
    "readable": true,
    "context": "俯视角角色需要四向或八向的待机、行走、攻击等动画。",
    "steps": [
      "先约定单帧尺寸与角色辨识特征。有多套原生分辨率需求时，每套独立制作。",
      "按方向检查轮廓。向北应露出背部，向南应面向镜头，斜向需能和相邻两向区分。",
      "只重做朝向有误的那一组，再用脚本对齐帧格、整理透明预览和精灵表。"
    ],
    "check": "逐行播放，检查相邻方向是否清楚区分，以及脚步和躯干朝向是否一致。"
  },
  "gh-ai-pixel-art-image-generation": {
    "source": "gh-ai-pixel-art-image-generation",
    "category": "art",
    "title": "生成像素精灵与瓦片",
    "summary": "按单图、瓦片和动画任务选择生成流程，并核对像素规格。",
    "id": "ai-pixel-art-image-generation",
    "topics": [
      "Available Image Models",
      "OpenAI / Azure"
    ],
    "author": "ianlintner",
    "readable": true,
    "context": "制作像素地图原型，或把地形图块与简单角色动画交给关卡编辑。",
    "steps": [
      "先约定图块边长、每行列数和色板，把草地、水面、道路等用途列清楚。",
      "打包 PNG 图集并导出 TSX 图块集、TMJ 示例地图，在编辑器里先确认格子和名称。",
      "制作角色循环时用首帧约束其余帧的外形与配色，再在 TSX 里设置播放间隔。"
    ],
    "check": "打开示例地图和动画预览，检查图块边界、色板、帧格及播放速度。"
  },
  "gh-blender-modeling": {
    "source": "gh-blender-modeling",
    "category": "art",
    "title": "Blender 模型结构",
    "summary": "处理长轴朝向、部件接缝和尺寸关系，检查模型轮廓。",
    "id": "blender-modeling",
    "topics": [
      "Decision tree",
      "Code-execution rules (recap)"
    ],
    "author": "roble3",
    "readable": true,
    "context": "搭建道具、车辆外壳或建筑零件，需要快速出灰模并保留可修改结构。",
    "steps": [
      "用有清晰命名的基础几何体搭灰模，先核对整体构图、主轴和比例。",
      "对称部件优先用镜像，孔洞及凹槽可用布尔。硬表面需要细分时，先倒角再细分。",
      "检查布尔和曲线转网格后的面与接缝，确认最终轮廓后再推进细节。"
    ],
    "check": "检查斜视轮廓、接缝和反光面，确认倒角后没有明显拉伸或阴影破面。"
  },
  "gh-blender-image-to-3d": {
    "source": "gh-blender-image-to-3d",
    "category": "art",
    "title": "从概念图到可用 3D 资产",
    "summary": "拆解比例与结构，从灰模到材质、绑定与导出逐段检查。",
    "id": "blender-image-to-3d",
    "topics": [
      "Phase 1: calibration and master file",
      "Phase 2: blockout and silhouette gate"
    ],
    "author": "majidmanzarpour",
    "readable": true,
    "context": "有道具、建筑或角色参考图，需要交付造型接近且能进游戏的模型。",
    "steps": [
      "先整理正侧视角、镜头和地面基准，记录比例、尺度和关节或支点的位置。",
      "用大体块搭灰模，在对应机位比整体剪影，再用实际游戏里的显示尺寸看主形是否清楚。",
      "造型通过后做交付用低模。关节、表情和折边处按变形需要安排拓扑。"
    ],
    "check": "用同机位渲染对照参考，检查轮廓、尺度和关节中心，并保留游戏尺寸的预览。"
  },
  "gh-blender-web-pipeline": {
    "source": "gh-blender-web-pipeline",
    "category": "art",
    "title": "Blender 到 Web 3D",
    "summary": "导出前确定浏览器所需几何和材质，随后检查 glTF 文件及运行效果。",
    "id": "blender-web-pipeline",
    "topics": [
      "glTF 2.0 Format",
      "Blender Python API (bpy)"
    ],
    "author": "freshtechbro",
    "readable": true,
    "context": "把 Blender 模型、场景或动画接入 Three.js、Babylon.js 或其他网页端渲染器。",
    "steps": [
      "按目标设备约定体积、面数和贴图大小。出包前合并可共用的材质或图集。",
      "使用能映射到 glTF 的 Principled BSDF 和 PBR 通道，复杂节点效果按需烘焙成贴图。",
      "导出 glTF 或 GLB 并在查看器预览，随后到目标网页确认贴图是否齐全、动画是否播放。"
    ],
    "check": "实测导出文件大小和网页首次加载，逐一查看材质、模型方向及动画。"
  },
  "gh-substance-3d-texturing": {
    "source": "gh-substance-3d-texturing",
    "category": "art",
    "title": "Substance PBR 材质",
    "summary": "按目标渲染器配置贴图打包方式和分辨率，再检查引擎内材质。",
    "id": "substance-3d-texturing",
    "topics": [
      "Export Presets",
      "Texture Resolution"
    ],
    "author": "freshtechbro",
    "readable": true,
    "context": "把 Substance 3D Painter 的资产交付给网页渲染或实时游戏引擎。",
    "steps": [
      "先约定目标引擎和导出预设，分别确认基础色、法线、金属度和粗糙度。",
      "在引擎确认基础色按 sRGB 读取，法线的绿色通道与目标引擎约定一致。",
      "按目标设备控制贴图尺寸并检查打包顺序。glTF 合并图的蓝通道为金属度、绿通道为粗糙度。"
    ],
    "check": "把样品导入目标引擎，转动光照核对凹凸方向、金属质感与 UV 接缝。"
  },
  "gh-blockbench-modeling": {
    "source": "gh-blockbench-modeling",
    "category": "art",
    "title": "Blockbench 低多边形建模",
    "summary": "根据模型形态选择方块或网格，检查层级、枢轴和可编辑性。",
    "id": "blockbench-modeling",
    "topics": [
      "Available Tools",
      "Cube Tools"
    ],
    "author": "jasonjgardner",
    "readable": true,
    "context": "制作方块风低模角色、家具或道具，需要编辑结构并支持简单部件动画。",
    "steps": [
      "根据结构先建骨骼组层级，把组原点放在关节或者部件实际转轴。",
      "用基础方块搭体型，复制对称件时核对偏移与归属，脸部和肢体按需要细分。",
      "开启方块自动 UV 后检查贴图面布局，再用模型纲要核对零件和骨骼组。"
    ],
    "check": "试转每个关节或铰链，确认零件跟组移动、贴图朝向正确。"
  },
  "gh-pixijs-performance": {
    "source": "gh-pixijs-performance",
    "category": "ui",
    "title": "PixiJS 渲染性能",
    "summary": "检查批处理、纹理释放、剔除与销毁时机，对照调整前后的渲染数据。",
    "id": "pixijs-performance",
    "topics": [
      "Proper destroy with cleanup",
      "Application destroy/recreate cycle"
    ],
    "author": "pixijs",
    "readable": true,
    "context": "网页游戏出现大场景掉帧、弹幕卡顿，或者多次重进关卡后内存持续增长。",
    "steps": [
      "在问题场景录制浏览器性能，先区分主线程耗时、绘制批次和资源上传。",
      "按瓶颈重排批次、合并精灵表，或复用频繁创建的对象。",
      "检查销毁顺序和共享纹理引用，在批量清理前后复测帧耗时。"
    ],
    "check": "用同一场景和输入复测，比较卡顿峰值，并反复进出关卡确认贴图正常。"
  },
  "gh-pixijs-scene-dom-container": {
    "source": "gh-pixijs-scene-dom-container",
    "category": "ui",
    "title": "画布中的原生 HTML",
    "summary": "将表单等 DOM 元素跟随 PixiJS 场景位移，同时检查交互和浏览器支持。",
    "id": "pixijs-scene-dom-container",
    "topics": [
      "Constructor options",
      "Setup and the side-effect import"
    ],
    "author": "pixijs",
    "readable": true,
    "context": "网页游戏或互动视频需要输入、视频控件等原生网页能力，同时保留画布内的场景定位。",
    "steps": [
      "在需要的位置挂入 DOMContainer，设置锚点、缩放和透明度。",
      "通过 DOM 和 CSS 设置输入框或视频样式，使用外层容器管理额外图形。",
      "切换页面或场景时同步隐藏或销毁元素，保持原生控件与画布生命周期一致。"
    ],
    "check": "缩放或移动场景后复核输入框位置，切场后检查原元素是否仍可聚焦。"
  },
  "gh-pixijs-scene-text": {
    "source": "gh-pixijs-scene-text",
    "category": "ui",
    "title": "PixiJS 文本渲染",
    "summary": "在普通文字、位图字体和 HTML 文本之间按样式及更新频率选择。",
    "id": "pixijs-scene-text",
    "topics": [
      "Update cost comparison",
      "Quick concepts"
    ],
    "author": "pixijs",
    "readable": true,
    "context": "菜单标题、计分、倒计时和富文本对渲染方式的要求不同。",
    "steps": [
      "普通标题和说明用 Text，计分或计时等频繁更新的文字优先评估 BitmapText。",
      "需要较复杂的 HTML 排版时选 HTMLText，需要逐字动画时用 SplitText。",
      "预先确认字体资源和字形覆盖，用容器编排多个文字对象。"
    ],
    "check": "启动计时与计分，在目标分辨率下核对字形、排版和更新代价。"
  },
  "gh-pixijs-ticker": {
    "source": "gh-pixijs-ticker",
    "category": "ui",
    "title": "PixiJS 帧循环与计时",
    "summary": "用正确的时间单位推进逻辑，检查回调优先级和停止条件。",
    "id": "pixijs-ticker",
    "topics": [
      "Time units",
      "Priority ordering and context binding"
    ],
    "author": "pixijs",
    "readable": true,
    "context": "移动、倒计时或动画挂在渲染循环里，需要处理慢帧、暂停和恢复。",
    "steps": [
      "按逻辑需要明确使用毫秒或归一化步长，用同一种单位定义速度和计时。",
      "让输入和玩法更新按优先级在绘制前执行，暂停时停止对应 Ticker。",
      "按目标设备设定帧率上限，场景结束时移除对应的更新回调。"
    ],
    "check": "在不同刷新率和恢复场景时对照移动距离、时间和状态推进。"
  },
  "gh-phaser": {
    "source": "gh-phaser",
    "category": "ui",
    "title": "Phaser 3 网页游戏开发",
    "summary": "用 TypeScript、场景和独立系统组织游戏，再在浏览器走通流程。",
    "id": "phaser",
    "topics": [
      "Spectacle Events",
      "Mandatory Conventions"
    ],
    "author": "playableintelligence",
    "readable": true,
    "context": "正在制作 2D 浏览器游戏，需要从可试玩核心开始迭代。",
    "steps": [
      "先搭好预载与玩法场景，把得分、胜负与重开接进最小流程。",
      "关卡、敌人和参数放在数据里，跨场景事件通过 EventBus 传递。",
      "给玩法选择合适的触屏控件，并让键盘或鼠标走同一套行为。"
    ],
    "check": "用桌面和触屏分别打完一局并重开，确认输入与计分能重新开始。"
  },
  "gh-opengame": {
    "source": "gh-opengame",
    "category": "ui",
    "title": "OpenGame 浏览器原型",
    "summary": "把创意简报落成能打开并游玩的 2D 或 3D 浏览器原型。",
    "id": "opengame",
    "topics": [
      "Connect once"
    ],
    "author": "nexu-io",
    "readable": true,
    "context": "手里有创意简报或模板，需要整理出可试玩的 2D 或 3D 原型及展示画面。",
    "steps": [
      "在 OpenGame Studio 中选择新建或改编流程，明确本次验证的核心交互。",
      "运行无界面试玩并检查玩法流程，依据结果调整原型。",
      "从已验证的版本截取玩法封面或预告，按目标平台选择对应导出流程。"
    ],
    "check": "试玩版本与封面取自同一份原型，并能通过画面看到核心互动。"
  },
  "gh-game-setup-and-config": {
    "source": "gh-game-setup-and-config",
    "category": "ui",
    "title": "Phaser 4 启动与配置",
    "summary": "核对渲染后端、Canvas 挂载、缩放和场景启动顺序。",
    "id": "game-setup-and-config",
    "topics": [
      "Boot Sequence (src/core/Game.js)",
      "Config Parsing (src/core/Config.js)"
    ],
    "author": "phaserjs",
    "readable": true,
    "context": "Phaser 4 项目新建，或者窗口变化后画布出现拉伸、裁切和锯齿问题。",
    "steps": [
      "先确定画布的页面容器和设计分辨率，确认是否需要透明背景或指定渲染器。",
      "按玩法选择铺满窗口或保持长宽比，并确认是否居中。",
      "像素项目按需要启用 pixelArt 和位置取整，再用目标设备验证缩放效果。"
    ],
    "check": "在宽屏、竖屏和调整窗口后检查画布比例、显示边缘以及触点位置。"
  },
  "gh-game-design-skills-bundle": {
    "source": "gh-game-design-skills-bundle",
    "category": "docs",
    "title": "策划专项评审集",
    "summary": "把新手体验、流程、公平感和失败循环拆开检查，再汇总为设计建议。",
    "id": "game-design-skills-bundle",
    "topics": [
      "Repository structure",
      "New extractor / audit additions"
    ],
    "author": "Stanestane",
    "readable": true,
    "context": "已有原型或试玩反馈，需要判断问题在引导、关卡节奏、失败反馈还是玩家对规则的理解。",
    "steps": [
      "先写清抽查哪一个场景和哪类玩家，再按体验问题挑评审方法。",
      "用首次体验检查找到卡住的操作，用挑战变化和玩家熟练度对照关卡节奏。",
      "复盘失败时，记录玩家认为输在哪里、系统反馈给了什么，以及下次有没有可尝试的动作。"
    ],
    "check": "每条结论对应一个实际记录，并写出改动后能在下一轮试玩看到的变化。"
  },
  "gh-game-automation": {
    "source": "gh-game-automation",
    "category": "engine",
    "title": "桌面游戏实机验证",
    "summary": "固定窗口和可重现输入，通过游戏截图、运行日志和结果判断是否通过。",
    "id": "game-automation",
    "topics": [
      "Make the window predictable",
      "Crashes and cleanup"
    ],
    "author": "rehan-remade",
    "readable": true,
    "context": "适合验证桌面游戏中必须在真实运行场景里观察的功能、资源或界面变化。",
    "steps": [
      "固定要测试的游戏版本、启动场景、窗口大小和预期结果。",
      "优先使用可重现的测试场景或已支持的控制接口，必要时再按标准菜单路径操作。",
      "同时保存截图、异常日志和断言结果，退出后确认进程与临时记录已处理。"
    ],
    "check": "另一次运行复用同样的输入，能看到同一状态变化并排除停在菜单或加载页的误判。"
  },
  "gh-gamedev-skill": {
    "source": "gh-gamedev-skill",
    "category": "docs",
    "title": "制作分工与阶段推进",
    "summary": "用共享项目状态管理多岗位交接，按阶段里程碑和试玩反馈推进。",
    "id": "gamedev-skill",
    "topics": [
      "ENTRY SEQUENCE (every invocation, in order)",
      "PLAYTEST FEEDBACK LOOP (replaces test suites)"
    ],
    "author": "JMSolorzano-13",
    "readable": true,
    "context": "小团队已有可玩方向，需要把策划、开发、美术、测试和上线交接变成清晰的下一步。",
    "steps": [
      "整理共享项目记录，列出阶段目标、当前决定、未决项和承担者。",
      "先让依赖的方案与素材到位，再将明确结果交给后续岗位核对。",
      "把试玩记录转成优先级明确的问题，每轮更新完成证据和接下来的里程碑。"
    ],
    "check": "接手者从共享记录就能找到最近的验证结果、剩余依赖和下一个可执行任务。"
  },
  "gh-msw-scripting": {
    "source": "gh-msw-scripting",
    "category": "platform",
    "title": "MSW 脚本开发",
    "summary": "查项目里的现有脚本与执行域，再处理 .mlua 生命周期和模块归档。",
    "id": "msw-scripting",
    "topics": [
      "1.1 Existing Script First",
      "1.4 Lint (LSP diagnostics)"
    ],
    "author": "msw-git",
    "readable": true
  },
  "gh-msw-general": {
    "source": "gh-msw-general",
    "category": "platform",
    "title": "MSW 项目开发基础",
    "summary": "借助已有模型、资源和实体约定，确定新对象的创建与复用方式。",
    "id": "msw-general",
    "topics": [
      "Placing multiple entities — model first",
      "Entity Work Preflight — MUST"
    ],
    "author": "msw-git",
    "readable": true
  },
  "gh-msw-combat-system": {
    "source": "gh-msw-combat-system",
    "category": "platform",
    "title": "MSW 2D 战斗规则",
    "summary": "从命中区域和目标过滤出发，理清伤害、无敌窗口与击退的处理顺序。",
    "id": "msw-combat-system",
    "topics": [
      "0. Coverage matrix",
      "1. Attack Resolution"
    ],
    "author": "msw-git",
    "readable": true
  },
  "gh-msw-defaultplayer": {
    "source": "gh-msw-defaultplayer",
    "category": "platform",
    "title": "MSW 默认玩家配置",
    "summary": "通过 ModelBuilder 调整默认角色的移动、跳跃和基础属性。",
    "id": "msw-defaultplayer",
    "topics": [
      "What is DefaultPlayer?",
      "File location and structure"
    ],
    "author": "msw-git",
    "readable": true
  },
  "gh-msw-painter": {
    "source": "gh-msw-painter",
    "category": "art",
    "title": "像素画转游戏精灵",
    "summary": "按画布和颜色要求选 SVG 或 Canvas，渲染 PNG 后再用于游戏。",
    "id": "msw-painter",
    "topics": [
      "1. Choosing the medium",
      "Minimal SVG template"
    ],
    "author": "msw-git",
    "readable": true
  },
  "gh-msw-avatar": {
    "source": "gh-msw-avatar",
    "category": "platform",
    "title": "MSW 装扮与角色状态",
    "summary": "区分资源 ID、装备槽与动作状态映射，核对修改生效的对象。",
    "id": "msw-avatar",
    "topics": [
      "Where to edit, by target",
      "Applying changes: MCP refresh"
    ],
    "author": "msw-git",
    "readable": true
  },
  "gh-msw-sprite-ruid": {
    "source": "gh-msw-sprite-ruid",
    "category": "platform",
    "title": "MSW 精灵资源引用",
    "summary": "根据渲染组件区分静态缩略图、单段动画和多状态动画的资源用法。",
    "id": "msw-sprite-ruid",
    "topics": [
      "Native type support",
      "animationclip: single animation vs multi-state"
    ],
    "author": "msw-git",
    "readable": true
  },
  "gh-msw-packages": {
    "source": "gh-msw-packages",
    "category": "platform",
    "title": "MSW 官方功能包",
    "summary": "先判断需求范围，再检索通知、背包、排行或任务等可复用功能包。",
    "id": "msw-packages",
    "topics": [
      "Decision Flow",
      "Feature → Package Mapping"
    ],
    "author": "msw-git",
    "readable": true
  },
  "gh-unity-cli": {
    "source": "gh-unity-cli",
    "category": "engine",
    "title": "Unity 编辑器命令行",
    "summary": "先定位工程与编辑器，再将对象、场景和资产操作落到对应项目。",
    "id": "unity-cli",
    "topics": [
      "Global flags",
      "Environment variables"
    ],
    "author": "unity-technologies",
    "readable": true
  },
  "gh-pixijs": {
    "source": "gh-pixijs",
    "category": "ui",
    "title": "PixiJS v8 指南索引",
    "summary": "按初始化、场景、资源、交互和渲染任务查到相应子指南。",
    "id": "pixijs",
    "topics": [
      "Pitfalls that fail silently"
    ],
    "author": "pixijs",
    "readable": true
  },
  "gh-blender-motion-state-inspection": {
    "source": "gh-blender-motion-state-inspection",
    "category": "art",
    "title": "Blender 动画状态检查",
    "summary": "将时间点截图与骨骼、接触点和包围盒数据对照，定位错位和脚滑。",
    "id": "blender-motion-state-inspection",
    "topics": [
      "How It Works",
      "Recommended Report Shape"
    ],
    "author": "affaan-m",
    "readable": true
  },
  "gh-openmotion": {
    "source": "gh-openmotion",
    "category": "art",
    "title": "参考视频转角色动作",
    "summary": "区分浏览器游戏原型与视频转动作流程，按目标选 OpenGame 或 OpenMotion。",
    "id": "openmotion",
    "topics": [
      "Connect once"
    ],
    "author": "nexu-io",
    "readable": true
  },
  "gh-pixijs-application": {
    "source": "gh-pixijs-application",
    "category": "ui",
    "title": "PixiJS 应用生命周期",
    "summary": "检视异步初始化、画布尺寸、渲染控制和页面退出时的资源回收。",
    "id": "pixijs-application",
    "topics": [
      "Lifecycle: construct, init, render, destroy",
      "Key init options"
    ],
    "author": "pixijs",
    "readable": true
  },
  "gh-pixijs-core-concepts": {
    "source": "gh-pixijs-core-concepts",
    "category": "ui",
    "title": "PixiJS 渲染器原理",
    "summary": "理解后端、渲染系统和管线的分工，按设备能力选择后端。",
    "id": "pixijs-core-concepts",
    "topics": [
      "Quick concepts",
      "Renderer = systems + pipes"
    ],
    "author": "pixijs",
    "readable": true
  },
  "gh-pixijs-assets": {
    "source": "gh-pixijs-assets",
    "category": "ui",
    "title": "PixiJS 资源组织",
    "summary": "用清单与资源包组织加载，遇到特殊文件类型时明确解析器。",
    "id": "pixijs-assets",
    "topics": [
      "Supported file types",
      "Forcing a parser with parser"
    ],
    "author": "pixijs",
    "readable": true
  },
  "gh-pixijs-scene-graphics": {
    "source": "gh-pixijs-scene-graphics",
    "category": "ui",
    "title": "PixiJS 矢量绘制",
    "summary": "将形状定义与填充、描边组合，处理路径、孔洞与重复样式。",
    "id": "pixijs-scene-graphics",
    "topics": [
      "Constructor options",
      "Advanced shape primitives"
    ],
    "author": "pixijs",
    "readable": true
  },
  "gh-pixijs-scene-sprite": {
    "source": "gh-pixijs-scene-sprite",
    "category": "ui",
    "title": "PixiJS 精灵与帧动画",
    "summary": "根据静态贴图、帧序列或九宫格需求选择显示对象，检查锚点。",
    "id": "pixijs-scene-sprite",
    "topics": [
      "Quick concepts",
      "Anchor vs pivot"
    ],
    "author": "pixijs",
    "readable": true
  },
  "gh-pixijs-scene-container": {
    "source": "gh-pixijs-scene-container",
    "category": "ui",
    "title": "PixiJS 容器与变换",
    "summary": "用容器管理父子变换、显示顺序与可见性，准确区分容器和叶子对象。",
    "id": "pixijs-scene-container",
    "topics": [
      "Constructor options",
      "Leaves vs containers"
    ],
    "author": "pixijs",
    "readable": true
  },
  "gh-pixijs-math": {
    "source": "gh-pixijs-math",
    "category": "ui",
    "title": "PixiJS 坐标与几何",
    "summary": "用点、矩阵和基础几何形状处理局部坐标转换与命中判定。",
    "id": "pixijs-math",
    "topics": [
      "Point and ObservablePoint",
      "Matrix (2D affine transform)"
    ],
    "author": "pixijs",
    "readable": true
  },
  "gh-pixijs-events": {
    "source": "gh-pixijs-events",
    "category": "ui",
    "title": "PixiJS 事件与拖拽",
    "summary": "利用指针事件、交互区域与传播规则完成统一的鼠标和触屏操作。",
    "id": "pixijs-events",
    "topics": [
      "eventMode values",
      "Event types"
    ],
    "author": "pixijs",
    "readable": true
  },
  "gh-pixijs-scene-core-concepts": {
    "source": "gh-pixijs-scene-core-concepts",
    "category": "ui",
    "title": "PixiJS 场景图",
    "summary": "按容器和叶子节点组织显示层级，明确渲染顺序和局部坐标。",
    "id": "pixijs-scene-core-concepts",
    "topics": [
      "What the scene graph is",
      "Container vs leaf (CRITICAL)"
    ],
    "author": "pixijs",
    "readable": true
  },
  "gh-pixijs-filters": {
    "source": "gh-pixijs-filters",
    "category": "ui",
    "title": "PixiJS 内置与自定义滤镜",
    "summary": "根据效果范围和输出后端选择滤镜，检查滤镜边距与性能。",
    "id": "pixijs-filters",
    "topics": [
      "Built-in filters",
      "Custom filter with Filter.from()"
    ],
    "author": "pixijs",
    "readable": true
  },
  "gh-pixijs-custom-rendering": {
    "source": "gh-pixijs-custom-rendering",
    "category": "ui",
    "title": "PixiJS 自定义着色器",
    "summary": "明确 Shader 的纹理和参数资源，为目标渲染后端准备对应实现。",
    "id": "pixijs-custom-rendering",
    "topics": [
      "Dual-renderer shader (WebGL + WebGPU)",
      "Textures as resources"
    ],
    "author": "pixijs",
    "readable": true
  },
  "gh-pixijs-scene-particle-container": {
    "source": "gh-pixijs-scene-particle-container",
    "category": "ui",
    "title": "PixiJS 大量轻量精灵",
    "summary": "为大量批量对象选择粒子容器，明确哪些属性需要逐帧更新。",
    "id": "pixijs-scene-particle-container",
    "topics": [
      "Constructor options",
      "Particle creation"
    ],
    "author": "pixijs",
    "readable": true
  },
  "gh-pixijs-create": {
    "source": "gh-pixijs-create",
    "category": "ui",
    "title": "建立 PixiJS 工程",
    "summary": "按包管理器和工程类型选脚手架参数，区分新建与接入已有项目。",
    "id": "pixijs-create",
    "topics": [
      "Adding PixiJS to an existing project",
      "Choose a package manager"
    ],
    "author": "pixijs",
    "readable": true
  },
  "gh-pixijs-blend-modes": {
    "source": "gh-pixijs-blend-modes",
    "category": "ui",
    "title": "PixiJS 混合模式",
    "summary": "区分常见叠加模式和高级混合，检查绘制顺序及批次影响。",
    "id": "pixijs-blend-modes",
    "topics": [
      "Standard blend modes",
      "Advanced blend modes"
    ],
    "author": "pixijs",
    "readable": true
  },
  "gh-pixijs-scene-mesh": {
    "source": "gh-pixijs-scene-mesh",
    "category": "ui",
    "title": "PixiJS 网格对象",
    "summary": "在平面、绳索、透视和自定义几何体之间选择，安排顶点数据。",
    "id": "pixijs-scene-mesh",
    "topics": [
      "Quick concepts",
      "MeshGeometry owns the vertex data"
    ],
    "author": "pixijs",
    "readable": true
  },
  "gh-pixijs-color": {
    "source": "gh-pixijs-color",
    "category": "ui",
    "title": "PixiJS 颜色转换",
    "summary": "统一输入颜色的处理方式，按材质或 UI 需要转换数字、数组和字符串。",
    "id": "pixijs-color",
    "topics": [
      "Accepted input formats",
      "Conversion methods"
    ],
    "author": "pixijs",
    "readable": true
  },
  "gh-pixijs-scene-gif": {
    "source": "gh-pixijs-scene-gif",
    "category": "ui",
    "title": "PixiJS GIF 播放",
    "summary": "配置 GIF 资源加载和播放控制，管理循环及退出后的资源状态。",
    "id": "pixijs-scene-gif",
    "topics": [
      "Constructor options",
      "Setup and the side-effect import"
    ],
    "author": "pixijs",
    "readable": true
  },
  "gh-pixijs-accessibility": {
    "source": "gh-pixijs-accessibility",
    "category": "ui",
    "title": "PixiJS 键盘与读屏支持",
    "summary": "补充可访问名称、Tab 顺序与按键反馈，测试画布元素的焦点流转。",
    "id": "pixijs-accessibility",
    "topics": [
      "Container accessible properties",
      "Custom tab order"
    ],
    "author": "pixijs",
    "readable": true
  },
  "gh-layer-pixel-art": {
    "source": "gh-layer-pixel-art",
    "category": "art",
    "title": "像素精灵与图块",
    "summary": "固定像素网格和调色板，再生产动作帧、图块与可拼接边缘。",
    "id": "layer-pixel-art",
    "topics": [
      "Name the grid and the palette",
      "Exclude the defaults, in the prompt"
    ],
    "author": "layerai",
    "readable": true
  },
  "gh-pixijs-migration-v8": {
    "source": "gh-pixijs-migration-v8",
    "category": "ui",
    "title": "PixiJS v7 迁移 v8",
    "summary": "按初始化、导入、图形绘制和文本变更重查升级代码。",
    "id": "pixijs-migration-v8",
    "topics": [
      "Migration Checklist: v7 to v8",
      "Graphics API"
    ],
    "author": "pixijs",
    "readable": true
  },
  "sm-bmad-gds": {
    "source": "sm-bmad-gds",
    "category": "docs",
    "title": "BMAD 游戏开发流程",
    "summary": "目录简介指向从创意到制作的文档、叙事与机制流程。",
    "id": "bmad-gds",
    "topics": [],
    "author": "supercent-io",
    "readable": false
  },
  "gh-layer-game-assets": {
    "source": "gh-layer-game-assets",
    "category": "art",
    "title": "可入引擎的成套美术",
    "summary": "用已确认的角色母图扩展同套素材，统一画布、脚底锚点和拆层。",
    "id": "layer-game-assets",
    "topics": [
      "Characters and casts",
      "Props and sprite sets"
    ],
    "author": "layerai",
    "readable": true
  },
  "imp-game-development": {
    "source": "imp-game-development",
    "category": "docs",
    "title": "游戏开发方向选择",
    "summary": "按平台、2D 或 3D 与当前任务找到策划、开发或专项流程。",
    "id": "game-development",
    "topics": [
      "Sub-Skill Routing",
      "Platform Selection"
    ],
    "author": "sickn33",
    "readable": true
  },
  "ssh2-mcp-developer": {
    "source": "ssh2-mcp-developer",
    "category": "engine",
    "title": "MCP 接口开发",
    "summary": "按协议定义工具输入，验证服务端和客户端的交互与错误反馈。",
    "id": "mcp-developer",
    "topics": [
      "Minimal Working Example",
      "TypeScript — Tool with Zod Validation"
    ],
    "author": "jeffallan",
    "readable": true
  },
  "ssh2-game-ui-design": {
    "source": "ssh2-game-ui-design",
    "category": "ui",
    "title": "游戏界面设计原则",
    "summary": "检查重要信息是否醒目、控件状态是否易辨和界面反馈是否一致。",
    "id": "game-ui-design",
    "topics": [],
    "author": "omer-metin",
    "readable": true
  },
  "ssh2-pixel-art-sprites": {
    "source": "ssh2-pixel-art-sprites",
    "category": "art",
    "title": "像素精灵绘制参考",
    "summary": "围绕固定分辨率、轮廓与配色制作能在实际尺寸下辨认的精灵。",
    "id": "pixel-art-sprites",
    "topics": [],
    "author": "omer-metin",
    "readable": true
  },
  "sm-godot-ui": {
    "source": "sm-godot-ui",
    "category": "ui",
    "title": "Godot Control 界面",
    "summary": "用容器和锚点安排控件，核对主题、焦点和分辨率适配。",
    "id": "godot-ui",
    "topics": [
      "Core UI Knowledge",
      "Control Node Hierarchy"
    ],
    "author": "zate",
    "readable": true
  },
  "daily-shader-dev": {
    "source": "daily-shader-dev",
    "category": "art",
    "title": "着色器效果选型",
    "summary": "按几何、距离场和材质等问题确定技术路径，再分阶段验证画面。",
    "id": "shader-dev",
    "topics": [
      "Shader Craft",
      "Skill Structure"
    ],
    "author": "minimax-ai",
    "readable": true
  },
  "gh-spritekit": {
    "source": "gh-spritekit",
    "category": "platform",
    "title": "Apple SpriteKit 2D 游戏",
    "summary": "用场景、节点、帧循环和比例设置组织 Apple 平台 2D 玩法。",
    "id": "spritekit",
    "topics": [
      "Scene Setup",
      "Creating a Scene"
    ],
    "author": "dpearson2699",
    "readable": true
  },
  "gh-gamekit": {
    "source": "gh-gamekit",
    "category": "net",
    "title": "Apple Game Center 功能接入",
    "summary": "先处理玩家认证，再接排行榜、成就和相关多人功能。",
    "id": "gamekit",
    "topics": [
      "Access Point",
      "Submitting Scores"
    ],
    "author": "dpearson2699",
    "readable": true
  },
  "gh-threejs-3d-generator": {
    "source": "gh-threejs-3d-generator",
    "category": "art",
    "title": "生成并交付网页 3D 模型",
    "summary": "从文本或参考图生成模型，按角色需要处理绑定、动画和质量检查。",
    "id": "threejs-3d-generator",
    "topics": [
      "API key",
      "Resuming and Recovery"
    ],
    "author": "majidmanzarpour",
    "readable": true
  },
  "gh-pixijs-html-source": {
    "source": "gh-pixijs-html-source",
    "category": "ui",
    "title": "HTML 内容用作纹理",
    "summary": "区分实时 HTML 画面与静态快照，先检测目标浏览器支持。",
    "id": "pixijs-html-source",
    "topics": [
      "Constructor options",
      "Setup and the side-effect import"
    ],
    "author": "pixijs",
    "readable": true
  },
  "gh-pixijs-2d": {
    "source": "gh-pixijs-2d",
    "category": "ui",
    "title": "PixiJS 2D 渲染原型",
    "summary": "用场景初始化、贴图、图形和容器搭建浏览器 2D 画面。",
    "id": "pixijs-2d",
    "topics": [
      "1. Application & Renderer",
      "2. Sprites & Textures"
    ],
    "author": "freshtechbro",
    "readable": true
  },
  "gh-babylonjs-engine": {
    "source": "gh-babylonjs-engine",
    "category": "ui",
    "title": "Babylon.js 场景搭建",
    "summary": "配置渲染、相机和灯光，并按需求装配网格、材质与输入。",
    "id": "babylonjs-engine",
    "topics": [
      "Related Skills",
      "1. Engine and Scene Initialization"
    ],
    "author": "freshtechbro",
    "readable": true
  },
  "gh-aframe-webxr": {
    "source": "gh-aframe-webxr",
    "category": "ui",
    "title": "A-Frame WebXR 场景",
    "summary": "用实体组件搭建相机、灯光和交互，核对沉浸模式及桌面表现。",
    "id": "aframe-webxr",
    "topics": [
      "1. Entity-Component-System (ECS)",
      "2. Scene Setup"
    ],
    "author": "freshtechbro",
    "readable": true
  },
  "gh-playcanvas-engine": {
    "source": "gh-playcanvas-engine",
    "category": "ui",
    "title": "PlayCanvas Web 3D",
    "summary": "用实体和组件组织场景，在更新循环内管理输入和交互。",
    "id": "playcanvas-engine",
    "topics": [
      "1. Application",
      "2. Entity-Component System"
    ],
    "author": "freshtechbro",
    "readable": true
  },
  "gh-img2threejs": {
    "source": "gh-img2threejs",
    "category": "art",
    "title": "从参考图搭程序化 3D",
    "summary": "按参考图拆分主体几何与材质，用分阶段截图核对浏览器重建效果。",
    "id": "img2threejs",
    "topics": [
      "Canonical shared checkout",
      "Core Promise"
    ],
    "author": "img2threejs",
    "readable": true
  },
  "gh-roblox-building": {
    "source": "gh-roblox-building",
    "category": "platform",
    "title": "Roblox 场景与照明",
    "summary": "用 Studio 定位建筑、网格和光照问题，在实际场景中核对。",
    "id": "roblox-building",
    "topics": [
      "Traps (symptom -> cause -> fix)",
      "3. Lighting engine state (creator-docs, 2026-11)"
    ],
    "author": "tabooharmony",
    "readable": true
  },
  "gh-roblox-animation-vfx": {
    "source": "gh-roblox-animation-vfx",
    "category": "platform",
    "title": "Roblox 动画与特效",
    "summary": "检查动画状态图、播放过渡与 Studio 内的动态表现。",
    "id": "roblox-animation-vfx",
    "topics": [
      "1. Animation Graphs (2026-11)",
      "2. Checking motion in Studio"
    ],
    "author": "tabooharmony",
    "readable": true
  },
  "gh-teardown": {
    "source": "gh-teardown",
    "category": "ui",
    "title": "网页部件分解演示",
    "summary": "用共享时序和视图渲染函数编排部件拆解，在浏览器核对动画。",
    "id": "teardown",
    "topics": [
      "First run",
      "The 3 examples"
    ],
    "author": "elvarofficial",
    "readable": true
  },
  "sm-phaser-gamedev": {
    "source": "sm-phaser-gamedev",
    "category": "ui",
    "title": "Phaser 场景与物理",
    "summary": "按项目需要选物理系统和渲染配置，通过多个场景组织流程。",
    "id": "phaser-gamedev",
    "topics": [
      "Phaser Game Development",
      "Game Configuration"
    ],
    "author": "chongdashu",
    "readable": true
  },
  "sm-godot-best-practices": {
    "source": "sm-godot-best-practices",
    "category": "engine",
    "title": "Godot 工程组织",
    "summary": "用可独立测试的场景组织节点和脚本，明确资源及节点的生命周期。",
    "id": "godot-best-practices",
    "topics": [],
    "author": "jwynia",
    "readable": true
  },
  "sm-godot-development": {
    "source": "sm-godot-development",
    "category": "engine",
    "title": "Godot 节点与项目结构",
    "summary": "安排场景树、脚本和资源目录，按节点职责选择 GDScript 写法。",
    "id": "godot-development",
    "topics": [
      "Godot Development Skill",
      "Godot MCP Tools"
    ],
    "author": "zate",
    "readable": true
  },
  "sm-roblox-game-development": {
    "source": "sm-roblox-game-development",
    "category": "platform",
    "title": "Roblox 玩法开发",
    "summary": "将玩法、界面、持久化和网络逻辑分到 Roblox 对应服务。",
    "id": "roblox-game-development",
    "topics": [
      "Roblox Game Development Skill",
      "Resource Library"
    ],
    "author": "greedychipmunk",
    "readable": true
  },
  "sm-godot-asset-generator": {
    "source": "sm-godot-asset-generator",
    "category": "art",
    "title": "生成 Godot 美术资产",
    "summary": "从引擎需要的尺寸及格式出发，将生成图转为可导入资产。",
    "id": "godot-asset-generator",
    "topics": [
      "Godot Asset Generator",
      "Generate a Single Image"
    ],
    "author": "jwynia",
    "readable": true
  },
  "sm-unreal-engine-cpp-pro": {
    "source": "sm-unreal-engine-cpp-pro",
    "category": "engine",
    "title": "UE C++ 项目写法",
    "summary": "检查组件查找、对象引用和命名规范，保持组件集成稳定。",
    "id": "unreal-engine-cpp-pro",
    "topics": [
      "Naming Conventions (Strict)",
      "Common Patterns"
    ],
    "author": "sickn33",
    "readable": true
  },
  "daily-minecraftconsoles-lce": {
    "source": "daily-minecraftconsoles-lce",
    "category": "platform",
    "title": "Minecraft 主机版项目指南",
    "summary": "介绍该延续项目的 C++ 工程、构建环境和版本范围。",
    "id": "minecraftconsoles-lce",
    "topics": [
      "MinecraftConsoles (Legacy Console Edition) Skill",
      "What This Project Is"
    ],
    "author": "aradotso",
    "readable": true
  },
  "gh-murder-mystery-2-analytics-toolkit": {
    "source": "gh-murder-mystery-2-analytics-toolkit",
    "category": "platform",
    "title": "MM2 库存与交易分析",
    "summary": "围绕 Roblox 特定游戏读库存、记录交易，并查看物品价值变化。",
    "id": "murder-mystery-2-analytics-toolkit",
    "topics": [
      "Automated Setup",
      "Manual Installation"
    ],
    "author": "aradotso",
    "readable": true
  },
  "gh-mm2-roblox-analytics-tracker": {
    "source": "gh-mm2-roblox-analytics-tracker",
    "category": "platform",
    "title": "MM2 物品追踪",
    "summary": "用项目工具记录特定物品的库存、交易与分析结果。",
    "id": "mm2-roblox-analytics-tracker",
    "topics": [
      "What It Does",
      "Automated Setup"
    ],
    "author": "aradotso",
    "readable": true
  },
  "gh-omniverse-usd-performance-tuning": {
    "source": "gh-omniverse-usd-performance-tuning",
    "category": "art",
    "title": "USD 场景性能诊断",
    "summary": "记录加载、内存和帧率基线，再按资产结构和渲染成本定位瓶颈。",
    "id": "omniverse-usd-performance-tuning",
    "topics": [
      "Scope and authorization",
      "Load only the relevant guidance"
    ],
    "author": "nvidia",
    "readable": true
  },
  "gh-game-designer": {
    "source": "gh-game-designer",
    "category": "ui",
    "title": "浏览器游戏视觉方向",
    "summary": "从进入游戏的第一屏和主题一致性检查构图、配色及画面识别度。",
    "id": "game-designer",
    "topics": [
      "Push the Pose — Thematic Commitment",
      "Opening Moment"
    ],
    "author": "playableintelligence",
    "readable": true
  },
  "gh-game-assets": {
    "source": "gh-game-assets",
    "category": "art",
    "title": "代码绘制游戏资产",
    "summary": "按资产复杂度选绘制方案，控制二维像素资源与角色动画的运行成本。",
    "id": "game-assets",
    "topics": [
      "Performance Notes",
      "Asset Tiers"
    ],
    "author": "playableintelligence",
    "readable": true
  },
  "gh-design-game": {
    "source": "gh-design-game",
    "category": "ui",
    "title": "现有游戏的界面审计",
    "summary": "先通读项目与现状，再提出能在游戏内对照验证的视觉修改。",
    "id": "design-game",
    "topics": [
      "Design Game",
      "Step 1: Audit"
    ],
    "author": "playableintelligence",
    "readable": true
  },
  "gh-spritecook-generate-sprites": {
    "source": "gh-spritecook-generate-sprites",
    "category": "art",
    "title": "制作透明底游戏精灵",
    "summary": "先定像素或高清规格，再按同批参考图生成并检查尺寸。",
    "id": "spritecook-generate-sprites",
    "topics": [
      "Pixel-Art Model Default",
      "Exact-Size Sprites: Pixel Engine Image"
    ],
    "author": "spritecook",
    "readable": true
  },
  "gh-mod-any-game": {
    "source": "gh-mod-any-game",
    "category": "platform",
    "title": "PC 游戏模组制作流程",
    "summary": "从目标变化出发选择可用模组接口，留存游戏中实际生效的记录。",
    "id": "mod-any-game",
    "topics": [
      "Your tools",
      "The loop"
    ],
    "author": "rehan-remade",
    "readable": true
  },
  "gh-game-recon": {
    "source": "gh-game-recon",
    "category": "platform",
    "title": "模组制作前的项目调查",
    "summary": "确认指定游戏的版本、引擎和公开模组生态，评估可用工作路径。",
    "id": "game-recon",
    "topics": [
      "0. Has another agent been here?",
      "1. Find it and fingerprint it"
    ],
    "author": "rehan-remade",
    "readable": true
  },
  "gh-mashup-mods": {
    "source": "gh-mashup-mods",
    "category": "platform",
    "title": "跨游戏内容适配方案",
    "summary": "按目标范围选择内容移植、联动或整体转换，先验证最小链路。",
    "id": "mashup-mods",
    "topics": [
      "Before picking a pattern",
      "Pattern 1: port the content (lightest)"
    ],
    "author": "rehan-remade",
    "readable": true
  },
  "gh-publish-mod": {
    "source": "gh-publish-mod",
    "category": "platform",
    "title": "模组发布准备",
    "summary": "检查归档中是否含有无权分发的资源，整理安装说明、版本与更新记录。",
    "id": "publish-mod",
    "topics": [
      "1. Lint",
      "4. Version and changelog"
    ],
    "author": "rehan-remade",
    "readable": true
  },
  "gh-fal-assets": {
    "source": "gh-fal-assets",
    "category": "art",
    "title": "批量生成模组美术",
    "summary": "为图标、精灵、纹理等资产选择处理方式，统一样式与尺寸。",
    "id": "fal-assets",
    "topics": [
      "Setup (check once per session)",
      "Which interface"
    ],
    "author": "rehan-remade",
    "readable": true
  },
  "gh-sprites-and-images": {
    "source": "gh-sprites-and-images",
    "category": "ui",
    "title": "Phaser 4 图片与精灵",
    "summary": "按是否使用帧动画选择 Image 或 Sprite，确认纹理和帧索引。",
    "id": "sprites-and-images",
    "topics": [
      "Sprite vs Image",
      "The Component Mixin System"
    ],
    "author": "phaserjs",
    "readable": true
  },
  "gh-unity-vrc-udon-sharp": {
    "source": "gh-unity-vrc-udon-sharp",
    "category": "net",
    "title": "VRChat 同步与 UdonSharp",
    "summary": "以当前 SDK 支持的语法和网络事件为准，处理归属及状态同步。",
    "id": "unity-vrc-udon-sharp",
    "topics": [
      "Why This Skill Matters",
      "Before Writing Network Code"
    ],
    "author": "niaka3dayo",
    "readable": true
  },
  "gh-dream-loop": {
    "source": "gh-dream-loop",
    "category": "ui",
    "title": "按目标图验证画面迭代",
    "summary": "建立目标图与实际截图的对照，按可观察差异调整并复查。",
    "id": "dream-loop",
    "topics": [
      "The target image",
      "Time budget"
    ],
    "author": "achimala",
    "readable": true
  },
  "gh-threejs-assets": {
    "source": "gh-threejs-assets",
    "category": "ui",
    "title": "Three.js 模型资源管理",
    "summary": "设置 glTF、纹理和解码器加载，统一进度、缓存及清理。",
    "id": "threejs-assets",
    "topics": [],
    "author": "cesartevisual",
    "readable": true
  },
  "gh-minecraft-modding": {
    "source": "gh-minecraft-modding",
    "category": "platform",
    "title": "Minecraft 模组工程",
    "summary": "确认 NeoForge、Fabric 或 Forge 的目标版本，再选择构建与测试流程。",
    "id": "minecraft-modding",
    "topics": [
      "Routing Boundaries",
      "1. Identifying the Platform"
    ],
    "author": "jahrome907",
    "readable": true
  },
  "sm-threejs-game": {
    "source": "sm-threejs-game",
    "category": "ui",
    "title": "Three.js 3D 游戏开发",
    "summary": "将场景、角色控制、碰撞和动画串成可在浏览器运行的测试流程。",
    "id": "threejs-game",
    "topics": [
      "Three.js Game Development Skill",
      "Basic Game Setup"
    ],
    "author": "natea",
    "readable": true
  },
  "sm-gog-cli": {
    "source": "sm-gog-cli",
    "category": "platform",
    "title": "GOG 游戏库管理",
    "summary": "借助命令行管理个人游戏库及下载任务，核对账号与所选版本。",
    "id": "gog-cli",
    "topics": [
      "Operating rules",
      "Install and auth"
    ],
    "author": "intellectronica",
    "readable": true
  },
  "gh-roblox-game-skill": {
    "source": "gh-roblox-game-skill",
    "category": "platform",
    "title": "Roblox 发布与系统流程",
    "summary": "根据任务查开发工具、玩法实现、数据保存和发布步骤。",
    "id": "roblox-game-skill",
    "topics": [
      "Roblox Game Development Skill",
      "MCP Detection Logic"
    ],
    "author": "brockmartin",
    "readable": true
  },
  "imp-godot-gdscript-patterns": {
    "source": "imp-godot-gdscript-patterns",
    "category": "engine",
    "title": "Godot GDScript 常用结构",
    "summary": "按通信范围和生命周期选择信号、场景组织与状态管理方式。",
    "id": "godot-gdscript-patterns",
    "topics": [
      "Use this skill when"
    ],
    "author": "sickn33",
    "readable": true
  },
  "gh-factorio-ai-companion": {
    "source": "gh-factorio-ai-companion",
    "category": "platform",
    "title": "Factorio AI 对话集成",
    "summary": "介绍在指定游戏中把聊天、状态与外部 AI 工具接入同一个流程。",
    "id": "factorio-ai-companion",
    "topics": [
      "1. Install Dependencies",
      "2. Install Factorio Mod"
    ],
    "author": "lveillard",
    "readable": true
  },
  "gh-anti-toxicity-chat-moderation-agent-skill": {
    "source": "gh-anti-toxicity-chat-moderation-agent-skill",
    "category": "net",
    "title": "游戏聊天治理",
    "summary": "用分类和严重程度组织聊天风险，按证据设置升级与人工复核。",
    "id": "anti-toxicity-chat-moderation-agent-skill",
    "topics": [
      "Skill Type: Main Harness",
      "Execution Model"
    ],
    "author": "dungnotnull",
    "readable": true
  },
  "gh-lovgame-skill": {
    "source": "gh-lovgame-skill",
    "category": "art",
    "title": "一句话生成游戏图像资产",
    "summary": "从精灵、贴图或产品图的用途出发，明确透明背景和输出要求。",
    "id": "lovgame-skill",
    "topics": [
      "lovgame — Game Asset Generator",
      "Step 3: Generate"
    ],
    "author": "jingx8885",
    "readable": true
  }
};
