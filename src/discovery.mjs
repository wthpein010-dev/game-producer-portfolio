import { readFileSync } from 'node:fs';
import { jobs, projectWork } from './content.mjs';

// Only read the public directory and note data. No external scripts run during builds.
function skillData(file) {
  const js = readFileSync(new URL('../skills/library/' + file, import.meta.url),'utf8');
  return JSON.parse(js.slice(js.indexOf('{'),js.lastIndexOf('}')+1));
}
const directory = skillData('skillforge-directory.js');
const details = skillData('skillforge-details.js');
export const skillCount = Object.keys(directory).length;
export const careerCount = jobs.reduce((n,job)=>n+job.projects.length,0);
const plain = text => text.replace(/<[^>]+>/g,' ').replace(/&amp;/g,'&').replace(/\s+/gu,' ').trim();
const labels = {
  'idiom-scholar':'成语填字 休闲小游戏 关卡策划 科举',
  'matchmaking-inc':'模拟经营 相亲匹配 NPC',
  'my-town':'模拟经营 数值设计 资源产消 放置',
  'word-villas':'填词 海外手游 运营活动 剧情',
  'vanity-fair':'互动剧 互动电影 剧情 数值设计',
  'zuoyaoji-x':'卡牌 养成 数值设计 作妖记',
  'crisis-dawn':'界面规范 UI UE HUD',
  'train-king':'合成 模拟经营 火车',
  'versatile-dog':'模拟经营 宠物养成',
  'creation-factory':'模拟经营 主线 支线 任务',
  'ring-haven':'包体优化', 'yujiang-coffee':'模拟经营',
  'token-game':'模拟经营', 'work-food-car':'模拟经营',
  'before-sign-off':'AI互动剧 互动视频 雨夜电台 返航名单',
  'night-shift-driver':'AI互动剧 互动视频 夜班有车 港灯杯 周野',
  'silk-seven':'AI互动剧 七号缎 留春坊 古装宅斗 互动字幕 苏明棠',
};

// Card markup is the same for visible and initially collapsed works.
export function personalEntries(html) {
  const groups = [
    ['mobile-games','手游'],['wechat-works','微信小游戏 / 小程序'],
    ['steam-games','Steam 游戏'],['hub-games','电脑与网页'],['ai-dramas','AI互动剧'],['ai-tools','AI 应用']
  ].map(([id,name])=>[html.indexOf('id="'+id+'"'),name]);
  const cards = /<(article|section) class="(?:ai-game-card|secondary-project indie-project|hub-tool-feature|hub-catalog-item|ai-pocket-entry)\b[^"]*" id="([^"]+)"[^>]*>([\s\S]*?)<\/\1>/gu;
  const entries = [];
  for (const match of html.matchAll(cards)) {
    const [, , id,body] = match;
    const type = groups.findLast(([pos])=> pos>=0 && pos<match.index)?.[1];
    const name = plain(body.match(/<h[45]\b[^>]*>(.*?)<\/h[45]>/s)?.[1] ?? '').replace(/\s*\.$/,'');
    if (!name || !type) throw new Error('Incomplete work card: '+id);
    const link = body.match(/href="(projects\/[^"]+\/)"/)?.[1] ?? 'index.html#'+id;
    const copy = plain(body.replace(/<details\b[\s\S]*?<\/details>|<footer\b[\s\S]*?<\/footer>/gu,'')).slice(0,300);
    entries.push({group:'个人作品',name,link,detail:type,terms:[id,labels[id],copy].join(' ')});
  }
  return entries;
}

const synonyms = {
  'balance-check':'数值设计 平衡调优',
  'game-design-theory':'核心循环 玩法设计',
  'level-design':'关卡设计 关卡调优',
  'game-ui-ux':'UE UI/UE 交互设计'
};

export function buildSearchIndex(home) {
  const entries=[];
  for (const job of jobs) {
    entries.push({group:'工作经历',name:job.employer,link:'experience/'+job.slug+'/',detail:job.role+' · '+job.period,terms:[job.lead,...job.scope].join(' ')});
    for (const project of job.projects) {
      const terms = [labels[project.slug],project.description,project.productContext,...(projectWork[project.slug]?.items||[]).map(item=>item.title+' '+item.action)];
      entries.push({group:'职业项目',name:project.title,link:'projects/'+project.slug+'/',detail:job.role+' · '+job.employer,terms:terms.join(' ')});
    }
  }
  entries.push(...personalEntries(home));
  for (const [id,record] of Object.entries(directory)) {
    const data = details[id] || {};
    const terms = [synonyms[record.id],record.id,record.author,record.summary,...record.topics,data.context,data.project,data.example,...(data.steps||[])];
    entries.push({group:'Skill',name:record.title,link:'skills/library/#'+id,detail:record.summary,terms:terms.join(' ')});
  }
  if (new Set(entries.map(e=>e.link)).size !== entries.length) throw new Error('Duplicate search links');
  return entries;
}

// Assets are existing approved portfolio images. A deployment may supply its own public origin.
const companyCovers = {
  jianyou: 'home-showcase/sheep-match.webp',
  iceshi: 'paper-girl/paper-world.jpg',
  haoteng: 'idiom-scholar/promotional-cover.png',
  'hero-games': 'home-showcase/crisis.webp',
  bolang: 'home-showcase/matchmaking.webp',
  beta: 'home-showcase/wordvillas.webp',
  muyou: 'home-showcase/my-town.webp',
};

export function shareTags(title, description, body, escape, page, attrs = '') {
  const root = (process.env.PORTFOLIO_PUBLIC_URL || 'https://wthpein010-dev.github.io/game-producer-portfolio/').replace(/\/?$/,'/');
  const cover = [...body.matchAll(/<img\b[^>]*?\bsrc="(?:\.\.\/)*(assets\/[^"]+\.(?:webp|png|jpe?g))"/gi)]
    .find(m=>!/(?:qrcode|qr-code|wechat-code|avatar|icon)/i.test(m[1]))?.[1];
  const company = attrs.match(/data-company="([^"]+)"/)?.[1];
  const fallback = companyCovers[company] ? 'assets/project-design/' + companyCovers[company] : 'assets/resume-share.jpg';
  const image = new URL(page === 'home' || page === 'company' ? fallback : cover || fallback,root);
  return '<meta property="og:type" content="website"><meta property="og:locale" content="zh_CN">'
    + '<meta property="og:title" content="'+escape(title)+'"><meta property="og:description" content="'+escape(description)+'">'
    + '<meta property="og:image" content="'+escape(image.href)+'"><meta name="twitter:card" content="summary_large_image">';
}
