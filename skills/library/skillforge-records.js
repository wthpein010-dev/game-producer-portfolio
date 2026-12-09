const existingRecords = {
  ux: {
    category:'ui',id:'game-ui-ux',title:'多端 UI 与焦点导航',author:'gamedev-skills',source:'gh-game-ui-ux',
    summary:'通过锚点、安全区和焦点导航处理多设备 HUD 与菜单。',
    context:'制作 HUD、菜单或弹窗，需要覆盖不同比例、触屏与手柄操作。',
    steps:[
      '盘点项目已有的缩放、主题与输入设备。用锚点和容器组织部件，统一缩放规则。',
      '把血量、计时和提示放进安全区。弹层打开时指定首个焦点，关闭后把焦点还给原界面。',
      '用屏幕栈管理弹层与返回。订阅事件更新 HUD 时，在开始监听时先填一次当前值。'
    ],
    check:'用目标设备上最窄和最宽的屏幕分别走一遍菜单，核对弹窗能否退出、焦点能否回到原按钮。',
    project:'《危机曙光》',example:'已有署名的中英文数字显示规范与 QA 检查点，可对照界面规则的写法。',
    image:'crisis.webp',alt:'危机曙光项目公开画面',caption:'《危机曙光》项目画面 · 具体规则见案例',
    width:960,height:540,path:'projects/crisis-dawn/#hero-numbers'
  },
  theory: {
    category:'docs',id:'game-design-theory',title:'玩法结构与核心循环',author:'pluginagentmarketplace',source:'ssh2-game-design-theory',
    summary:'用 MDA 和核心循环把规则、玩家行为与体验连起来。',
    context:'立项时要说清楚核心乐趣，或试玩后发现目标体验和玩家行为有落差。',
    steps:[
      '用 MDA 依次写出玩家能做什么、规则组合后可能发生什么、最终想给玩家什么感受。',
      '画出一轮玩法，逐项检查行动、结算及反馈、奖励和下一轮目标能否接起来。',
      '结合试玩对照难度与玩家熟练度，留意突然卡住的步骤和压过其他选择的策略。'
    ],
    check:'从试玩记录找出不同玩家实际走的路线，再核对是否出现预期的体验与取舍。'
  },
  size: {
    category:'unity',id:'unity-build-size',title:'Unity 包体优化',author:'gamedev-skills',source:'gh-unity-build-size',
    summary:'用构建报告定位大资源，按同一平台口径复测。',
    context:'Unity 构建需要满足平台体积上限，或减少玩家的实际下载量。',
    steps:[
      '先弄清平台限制的是下载包、安装目录还是单个构建文件，再记录对应的基线。',
      '从构建报告找出体积占比最高的资源，按影响逐项处理纹理、音频和内嵌资源。',
      '用干净目录重打同一目标构建，测同一个文件，并启动到实际玩法验证。'
    ],
    check:'分别记录渠道下载包和构建报告的未压缩大小。比较前后包体时始终用同一口径。',
    project:'《环环小憩》',example:'Android 0.5.1 ARM64 本地测试包从 112.05 MB 降到 69.39 MB。',
    path:'projects/ring-haven/'
  },
  character: {
    category:'art',id:'character-design-sheet',title:'角色设定图',author:'inferen-sh',source:'sm-character-design-sheet',
    summary:'固定角色描述与配色，再制作多视角和表情参考。',
    context:'需要为同一角色准备设定稿、转面、表情或动画参考。',
    steps:[
      '固定角色外观、色值、服装和标志性细节，生成时只改变动作或镜头。',
      '补齐正面、四分之三侧面、侧面和背面，并整理基础表情。',
      '原条目示例使用 inference.sh CLI 与 FLUX Dev LoRA。大量反复生成同一角色时，再评估专用角色 LoRA。'
    ],
    check:'并排核对角色轮廓、色值和关键配饰跨视角是否一致。'
  },
  assets: {
    category:'art',id:'layer-game-assets',title:'游戏美术资产工作流',author:'layerai',source:'gh-layer-game-assets',
    summary:'用 Layer 的角色母图延展同批精灵及可拆分资产。',
    context:'同一游戏需要成套角色图、动作变体或后续绑定用资产。',
    steps:[
      '先确认角色母图，再用同一张母图作为图像编辑的参考，保持同批资产一致。',
      '统一每套精灵的画布规格与底部居中锚点，切换帧时位置保持稳定。',
      '做 Spine 绑定素材时，先生成四肢分开的中立姿势，再按身体部位拆图层。'
    ],
    check:'在同一画布上检查画面和脚底锚点，并确认拆出的图层能用于实际绑定。'
  },
  cli: {
    category:'unity',id:'unity-cli',title:'Unity 编辑器与命令行协作',author:'unity-technologies',source:'gh-unity-cli',
    summary:'先识别目标工程、可用命令和控制台状态，再执行并复查。',
    context:'需要用命令行查询 Unity 编辑器、修改场景对象或复核一次工程改动。',
    steps:[
      '确认 CLI 和目标工程处于可用状态。开了多个编辑器时，显式指定工程路径。',
      '查目标实例实际支持哪些命令，操作前记下控制台当前位置。',
      '完成后查看这一段新增报错；若影响运行行为，在 Play Mode 检查对应状态。'
    ],
    check:'确认工程与操作对象正确，并用操作前后的控制台记录说明本次改动。'
  },
  pixiAssets: {
    category:'ui',id:'pixijs-assets',title:'网页游戏资源分包',author:'pixijs',source:'gh-pixijs-assets',
    summary:'按场景分组加载，用进度事件、下一关预载和离场清理控节奏。',
    context:'用 PixiJS 做多关卡或多场景项目，需要把首屏素材与后续资源分开加载。',
    steps:[
      '用资源清单给各场景定义独立的 bundle，并把共用资源单独归组。',
      '前台加载当前关卡并反馈进度，在空闲时后台预载下一关。',
      '离开关卡后，确认其他界面已无引用，再卸载对应资源。'
    ],
    check:'走一遍首次进关、下一关、返回已离开的关卡，核对进度完成与贴图是否正常。'
  },
  pixiEvents: {
    category:'ui',id:'pixijs-events',title:'网页游戏指针与拖拽',author:'pixijs',source:'gh-pixijs-events',
    summary:'设置交互模式与命中区域，统一鼠标和触屏拖拽的结束状态。',
    context:'棋盘、背包或编辑器需要支持点击与拖动，指针可能移出元素后再松手。',
    steps:[
      '给固定按钮设交互模式。对不规则对象或热点，明确定义命中区域。',
      '拖拽期间跟踪全局指针位置，保证指针离开对象时拖动过程仍连续。',
      '为对象内和对象外松手都接结束处理，清掉选中与拖动状态。'
    ],
    check:'用鼠标和触屏分别把元素拖出原区域后松手，确认新一轮点击和拖拽可以正常开始。'
  },
  pixiAccess: {
    category:'ui',id:'pixijs-accessibility',title:'画布交互的无障碍',author:'pixijs',source:'gh-pixijs-accessibility',
    summary:'把画布里的按钮和状态带进键盘焦点与读屏路径。',
    context:'PixiJS 画布里有主菜单、启动或设置等关键入口，需要键盘与读屏能操作。',
    steps:[
      '启用 AccessibilitySystem，使重要的画布控件具有可访问的对应元素。',
      '为关键按钮指定有意义的可读名称、提示和角色，并设置可交互状态。',
      '按实际操作顺序排列 Tab 焦点，检查类型不同的控件能否按预期激活。'
    ],
    check:'仅用键盘找到菜单、启动和设置按钮，再用读屏确认可识别用途与激活入口。'
  },
  pixel: {
    category:'art',id:'layer-pixel-art',title:'像素精灵与动作帧',author:'layerai',source:'gh-layer-pixel-art',
    summary:'固定像素网格、调色板和脚底锚点，再生成同角色动作帧。',
    context:'需要成套像素角色、姿势变化或能导入引擎的精灵表。',
    steps:[
      '预先定好每帧尺寸、调色板、透明背景和底部居中位置。',
      '先评审基准帧。后续动作以基准帧作参考，专注修改姿势。',
      '帧大小和角色落点统一后再打包，逐帧检查网格、模糊边缘与透明像素。'
    ],
    check:'按顺序播放一套动作帧，检查脚底是否跳动、像素边缘和色板是否一致。'
  },
  blender: {
    category:'art',id:'blender-motion-state-inspection',title:'Blender 动画状态检查',author:'affaan-m',source:'gh-blender-motion-state-inspection',
    summary:'结合骨骼与关键帧截图诊断脚滑、漂浮和朝向错位。',
    context:'角色动画接入前需要判断脚有没有踩实、转向是否一致，或找出动作里出现穿插的位置。',
    steps:[
      '确认资产类型、实际骨架、前轴与上轴，确定后续测量基准。',
      '导出骨骼位置等结构数据，同时抽看接地、抬脚、落脚和转向帧。',
      '先记录可观察的错位与发生帧，再写可能原因和需要复查的关节或姿态。'
    ],
    check:'每个问题附一张对应帧和一句具体观察，能定位它出现的动作与时点。'
  }
};
