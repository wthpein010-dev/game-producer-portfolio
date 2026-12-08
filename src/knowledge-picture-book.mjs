const mediaRoot = 'assets/knowledge-picture-book/';
const backlink = '../../index.html#hub-knowledge-picture-book';
export const knowledgePictureBookSummary = '把生活里的科学现象画成 12 篇短画本。先用插图观察，再看图解理解原理，还能播放泡泡和露珠的循环演示。';

export const knowledgePictureBookEntry = {
  id: 'knowledge-picture-book',
  name: '知识画本',
  category: '科普阅读',
  entry: 'projects/knowledge-picture-book/',
  banner: {
    src: mediaRoot + 'banner.webp',
    width: 1200,
    height: 675,
    alt: '知识画本，12 篇日常科学图解，右侧为吸管折射的观察插画',
    description: knowledgePictureBookSummary,
    sha256: '78bc6b59a7057927a12c262c5bbced880034e4b797b9d7dc8340bfe1291bb17f',
    source: '吸管折射篇原画 refraction.jpg',
  },
};

export const knowledgePictureBookMedia = {
  bookshelf: {
    file:'bookshelf.webp',width:149,height:321,
    alt:'知识画本首页的三列插画书架，展示光、水与自然现象主题',
    caption:'微信模拟器实拍。书架展示 12 篇画本，首页也能按关键词搜索。',
    source:'01-expanded-shelf.png',
    sha256:'78e38b02cea43844eba0b4cfeb7aef73b67c7c553aaad2058d3ac77a514816c9',
  },
  reading: {
    file:'reading.webp',width:149,height:321,
    alt:'吸管折射阅读页，用玻璃杯中的吸管插画和短文引导观察',
    caption:'先从水杯里的吸管开始，邀请读者观察水面上下的变化。',
    source:'02-refraction-reading.png',
    sha256:'f9b345102d17dcfbd573cc35caa17b3632f2d775474295b92f7374f5c626200c',
  },
  diagram: {
    file:'diagram.webp',width:1068,height:711,
    alt:'小孔成像原理插画，窗框上下两束光穿过小孔后形成倒像',
    caption:'小孔成像原理插画，由小程序源组件渲染。窗框上下的光线在孔处交叉，在纸屏上形成倒像。',
    source:'comic-art 小孔成像组件（index.wxml、index.wxss）',
    sha256:'950cc0cdb1f142c40bc6cfb8e5e79c7c89738e39609d564207d2ef4628c606e3',
  },
  dew: {
    file:'dew-demo.webp',width:149,height:321,
    alt:'露珠读本的演示页显示冷杯壁凝结水珠，后接原理和知识回顾',
    caption:'露珠篇，把叶面的露珠和冷杯壁的水珠联系起来。画面取自小程序演示页。',
    source:'dew-in-reader.png',
    sha256:'daaca247db5df5e071c8f455119f75b278defabbb8b2952af3e221cad98e18fe',
  },
};

function screenshot(key,e){
  const {file,width,height,alt,caption}=knowledgePictureBookMedia[key];
  const href='../../'+mediaRoot+file;
  return `<figure class="ring-haven-figure"><a href="${href}" aria-label="放大${e(alt)}"><img src="${href}" width="${width}" height="${height}" alt="${e(alt)}" loading="lazy" decoding="async"></a><figcaption>${e(caption)}</figcaption></figure>`;
}

export function renderKnowledgePictureBookBody(e){
  const {banner}=knowledgePictureBookEntry;
  const bannerPath='../../'+banner.src;
  return `<main id="main" class="detail-main wrap ring-haven-page">
    <nav class="breadcrumbs" aria-label="面包屑"><a href="${backlink}" data-return-home>返回 AI 应用</a><span aria-hidden="true">/</span><span>知识画本</span></nav>
    <div class="recent-game-visual">
      <header class="detail-hero">
        <p class="eyebrow">AI 应用 · 微信小程序</p>
        <h1>知识画本<span class="title-dot">.</span></h1>
        <p class="detail-lede">${e(knowledgePictureBookSummary)}</p>
        <p class="record-source">微信开发版 0.0.2 已上传。</p>
      </header>
      <figure class="taptap-hero-shot" data-shot-format="landscape">
        <a class="taptap-image-link" href="${bannerPath}" aria-label="放大知识画本宣传图"><img src="${bannerPath}" width="${banner.width}" height="${banner.height}" alt="${e(banner.alt)}" loading="eager" decoding="async" fetchpriority="high"></a>
      </figure>
    </div>
    <nav class="taptap-section-nav" aria-label="本页内容"><a href="#bookshelf">书架与搜索</a><a href="#reading">观察与图解</a><a href="#demonstration">循环演示与续读</a></nav>

    <section class="ring-haven-section" id="bookshelf" aria-labelledby="knowledge-bookshelf-title">
      <h2 id="knowledge-bookshelf-title">在书架上找一个好奇的问题</h2>
      <div class="ring-haven-workflow">
        <p>首页先用可横滑的精选封面吸引读者，再以三列书架摆出全部画本。可以顺着天空观察、光与影、植物与水三个主题浏览，也可以直接搜索「月亮」「吸管」或「露珠」，找到正在想的问题。</p>
        ${screenshot('bookshelf',e)}
      </div>
    </section>
    <section class="ring-haven-section" id="reading" aria-labelledby="knowledge-reading-title">
      <h2 id="knowledge-reading-title">先看见现象，再理解原因</h2>
      <p>每篇先用原创插画摆出一个熟悉的观察场景，再用短文和示意图说明原理。比如先看吸管浸入水后为什么像折了一下，再追踪光线穿过水面时的变化。末尾留一句重点，读完就能复述发现。</p>
      <div class="ring-haven-pair">${screenshot('reading',e)}${screenshot('diagram',e)}</div>
    </section>
    <section class="ring-haven-section" id="demonstration" aria-labelledby="knowledge-demonstration-title">
      <h2 id="knowledge-demonstration-title">把几秒钟的变化放进图解里</h2>
      <div class="ring-haven-workflow">
        <div><p>泡泡和露珠篇用 MiniMax H3 生成约 5 秒的循环画面，读者可以按需播放、暂停或重播。关闭动效后仍保留静态示意图和原文。</p><p>字号、动效偏好和阅读进度保存在设备上，下次打开可以从原处接着读。</p></div>
        ${screenshot('dew',e)}
      </div>
    </section>
  </main>`;
}
