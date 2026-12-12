import {aiGameCovers} from './ai-game-card.mjs';

// Each short scene is an excerpt. The buttons below model two available choices,
// without loading a game build or writing to a player's save.
const dramas = [
  {
    slug:'before-sign-off', title:'停播之前', genre:'悬疑调查', span:'六章', episode:'第二章 · 只记了末站',
    question:'三号艇只停过一站吗？',
    context:'你是深夜电台主持人林渡。返航单只写了北码头，周珂却指向船务间外的两盏灯。开播之前，你打算先查什么？',
    still:['harbor','周珂在雨夜的船务间门口，画面下方出现两条调查路线'],
    choices:[
      ['查救生衣单','少了一件救生衣','三号艇领走两件救生衣，柜子里只剩一件。另一件记作「转交」。船工说，交接的地方叫旧石阶。',['vest','柜内只有一件救生衣，旁边挂着两枚吊签']],
      ['去看靠岸灯','两盏灯都记了同一艘艇','北码头有一盏高灯，旧石阶还有一盏低灯。两张灯记卡上都写着三号艇。究竟是多跑了一趟，还是同一趟多停了一站？得再核原始名单。',['light','靠岸灯下出现核对原始名单和照亮旧石阶两个行动']],
    ],
    about:'十二年前的录音正在等你决定是否播出。要给另一位证人留出发言的机会，你得先查过线路、整理好来话打印条。正片里，镜头在等待时继续播放，长按确认才接入下一段影片。',
    design:'让观众自己找出矛盾',
    frames:[
      ['choice-hold','长按确认','监控台画面持续播放，进度环走满才切入下一段影片。'],
      ['evidence','对照记录','提问时把候班簿留在画面上，玩家可以边读边答。'],
      ['story-map','回到现场','点亮的节点可以重进，换一条查证路线再听一次。'],
    ]
  },
  {
    slug:'night-shift-driver',title:'我就开个夜班车！',genre:'都市竞速',span:'五章',episode:'序章 · 午夜落槌',
    question:'先封车，还是先查单？',
    context:'午夜前拿出 8,000 元，周野就能把自家的拖车撤拍。热身赛的冠军奖金恰好够数。拍卖行催着封车，梁栀的工具却还在车里。',
    still:['handover','拍卖现场的交割桌，周野面前有四个处理方案'],
    choices:[
      ['先封车，稍后补还工具','空掉的工具格','封条一贴，梁栀拿不到工具，车棚没法完成复验。周野省下了一次交割暂停，却借不到车去跑热身赛。',['tool-ending','序章分支结局《空掉的工具格》']],
      ['把旧回单和签注送上桌','还有哪张纸能签？','镜头停在交割桌，下一步可以核对旧菜市回单上的两个时间。那晚父子俩明明跑了两趟，为什么第二天的长期单还是换了人？',['receipt-choice','交割桌上的第二层选择，周野可以继续查看回单原件']],
    ],
    about:'从夜班拖车到港灯杯，玩家既要跑比赛，也要安排手里有限的车。周野许诺晚上 23:40 给罗玫留一辆车，罗玫就会撤掉原司机。暴潮来临，两个地方同时叫车，你会先把车派给谁？',
    design:'让一场比赛改变下一单生意',
    frames:[
      ['receipt-clue','追查回单','从两个到场时间追到第二天的派车安排。'],
      ['race-select','跑热身赛','八道门里有两处刹车点，赛果直接影响赎车的钱。'],
      ['chapter-route','重选一单','循着走过的剧照回到交割桌，看看另一个承诺会影响谁。'],
    ]
  },
  {
    slug:'silk-seven',title:'我的嫁妆进了宫',genre:'古装宅斗',span:'六回',episode:'第一回 · 退聘',
    question:'最后两束绫，还要合吗？',
    context:'你是留春坊东家苏明棠。八卷新绫已经理成两束，刚好够给两院织娘抵工钱。婆母却把公库钥匙放上了桌，要你再合一次，替小叔补齐聘礼。',
    still:['delivery','两束绫和一张回单留在棋盘上，桂嫂和陆老夫人各有一笔要求'],
    choices:[
      ['留两束绫，抵两院工钱','桂嫂拿出两条样边','东院、西院的织娘各拿到一束。桂嫂把两条样边递到你手里，上面的编号竟然一样。要查那匹送进宫的缎子，现在有了人证。',['wages','留春坊管事桂嫂的演出立绘']],
      ['合成聘礼，换公库钥匙','库门开了，私账也露了面','婆母收下聘礼，你拿到公库钥匙。旧账翻开，夫君经手的那笔钱里，竟然也有你的一份。这一次，你准备把回单拿出来吗？',['key','婆母手按公库钥匙，等明棠交付聘礼']],
    ],
    about:'婆母动了你的嫁妆，准新娘却认出聘礼里的一匹宫缎。第一卷《七号缎》把这桩家事写进了六回插画互动剧。理货、交付和出示回单分别记账，后面的证人和票据会随之改变。',
    design:'把一次合成写进下一场戏',
    frames:[
      ['board','分配新绫','停在两束，能抵工钱。多合一步，就只剩一抬聘礼。'],
      ['matched','当面验票','把两张票并排核对，递签问话前还可以重新摆票。'],
      ['routes','带着凭据重演','重演时只带上当时拿到的证物，已看过的线路仍然保留。'],
    ]
  },
];

export const dramaSummary = '在雨港查一张返航单，赶在午夜前救回一辆拖车，或在退聘宴上决定八卷绫的去处。三部 AI互动剧的分支体验与设计手记。';

export const isDrama = slug => dramas.some(d => d.slug === slug);

export function dramaCardLinks(slug) {
  return {detailLabel:'剧情与设计详解',secondaryLink:{href:'projects/ai-dramas/#'+slug,label:'体验剧情分支'}};
}

export function dramaPreview(slug) {
  return `<p class="taptap-hero-actions"><a class="text-link" href="../ai-dramas/#${slug}">体验剧情分支 <span aria-hidden="true">→</span></a></p>`;
}

export function dramaCrumb(slug) {
  return `<a href="../ai-dramas/#${slug}">AI互动剧</a><span aria-hidden="true">/</span>`;
}

export function dramaFooter(slug) {
  const index = dramas.findIndex(d=>d.slug===slug);
  const next = dramas[(index+1)%dramas.length];
  return `<nav class="detail-footer" aria-label="继续浏览">
    <a class="button primary" href="../ai-dramas/#${slug}">返回 AI互动剧</a>
    <a class="text-link" href="../${next.slug}/">下一部互动剧 · ${next.title} <span aria-hidden="true">→</span></a>
  </nav>`;
}

export function renderDramaCollection(images,e) {
  const shot=(src,alt,eager=false)=>{
    const {width,height}=images[src] || {};
    if(!width || !height) throw Error('Missing drama image: '+src);
    return `<img src="../../${e(src)}" width="${width}" height="${height}" alt="${e(alt)}" loading="${eager?'eager':'lazy'}" decoding="async">`;
  };
  const photo=(slug,[key,alt],eager=false)=>{
    const src='assets/'+slug+'/'+key+'.webp';
    return `<a href="../../${src}" aria-label="放大原图 · ${e(alt)}">${shot(src,alt,eager)}</a>`;
  };
  const tabs=dramas.map(({slug,title,genre,span})=>
    `<a href="#${slug}" aria-controls="${slug}" data-reel="${slug}" aria-label="${e(title)}，${genre}，${span}">${shot(aiGameCovers[slug].src,aiGameCovers[slug].alt,true)}
      <span><strong>${e(title)}</strong><small>${genre} · ${span}</small></span></a>`).join('');
  const sections=dramas.map((d,i)=>{
    const options=d.choices.map(([label],n)=>`<button type="button" data-choice="${n}"><span aria-hidden="true">${n?'B':'A'}</span>${e(label)}</button>`).join('');
    const results=d.choices.map(([label,heading,copy,still],n)=>`<template data-result="${n}">
      <figure>${photo(d.slug,still,true)}</figure>
      <div class="scene-text">
        <p class="scene-index">你的选择 · ${e(label)}</p>
        <h3 tabindex="-1">${e(heading)}</h3><p>${e(copy)}</p>
        <button type="button" data-restart><span aria-hidden="true">↺</span> 换个选择</button>
      </div></template>`).join('');
    const notes=d.frames.map(([key,title,text])=>`<figure>${photo(d.slug,[key,title+' · '+text])}<figcaption><strong>${title}</strong>${text}</figcaption></figure>`).join('');
    return `<section id="${d.slug}" class="drama-reel" aria-label="${e(d.title)}">
      <div class="scene-stage">
        <figure>${photo(d.slug,d.still,i===0)}</figure>
        <div class="scene-text">
          <p class="scene-index">分支节选　/　${d.episode}</p>
          <h3 tabindex="-1">${d.question}</h3><p>${e(d.context)}</p>
          <div class="scene-choices" hidden>${options}</div>
        </div>
      </div>
      ${results}
      <div class="drama-take">
        <div><h2>${e(d.title)}</h2><p>${e(d.about)}</p></div>
        <a class="button primary" href="../${d.slug}/" aria-label="查看《${e(d.title)}》剧情与设计详解">剧情与设计详解 <span aria-hidden="true">→</span></a>
      </div>
      <h3 class="frame-heading">${e(d.design)}</h3>
      <div class="scene-frames">${notes}</div>
    </section>`;
  }).join('');
  return `<main class="wrap drama-hall" id="main">
    <div class="hall-title"><h1>AI互动剧</h1><a href="../../index.html#ai-dramas">返回个人作品 <span aria-hidden="true">↗</span></a></div>
    <nav class="reel-switch" aria-label="选择互动剧">${tabs}</nav>
    ${sections}
    <script src="../../assets/ai-dramas.js" defer></script>
  </main>`;
}
