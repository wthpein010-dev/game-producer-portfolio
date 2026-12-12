import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile, readdir, stat } from 'node:fs/promises';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import './magicar-planning.test.mjs';
import './taptap-refresh.test.mjs';
import './project-name.test.mjs';
import './muyou-update.test.mjs';
import './retired-content.test.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const companySlugs = ['jianyou', 'hero-games', 'bolang', 'muyou', 'beta', 'haoteng', 'iceshi'];
const layouts = ['producer', 'workbench', 'duology', 'blueprint', 'board', 'archive', 'lab'];
const publicNotes = ['gameplay', 'team', 'data'];
const dramas = [
  {slug:'before-sign-off',title:'停播之前',stills:['harbor','vest','light']},
  {slug:'night-shift-driver',title:'我就开个夜班车！',stills:['handover','tool-ending','receipt-choice']},
  {slug:'silk-seven',title:'我的嫁妆进了宫',stills:['delivery','wages','key']},
];
const voidTags = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'param', 'source', 'track', 'wbr']);
const hasClass = (node, name) => (node.attrs.class || '').split(/\s+/u).includes(name);
const originalSource = node => node.attrs['data-original-src'] || node.attrs.src;

function decode(value) {
  return value.replace(/&#(x[\da-f]+|\d+);/giu, (_, code) => String.fromCodePoint(code[0].toLowerCase() === 'x' ? parseInt(code.slice(1), 16) : Number(code)))
    .replace(/&(?:amp|lt|gt|quot|apos|nbsp);/gu, entity => ({ '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&apos;': "'", '&nbsp;': ' ' })[entity]);
}

// The generated pages use ordinary HTML. This small structural reader keeps the
// static suite dependency-free, while checking relationships rather than substrings.
function parseHtml(html) {
  const document = { tag: '#document', attrs: {}, children: [] };
  const stack = [document];
  const tokens = html.matchAll(/<!--[\s\S]*?-->|<![^>]*>|<\/?[a-z][^>]*>|[^<]+/giu);
  for (const match of tokens) {
    const token = match[0];
    if (token.startsWith('<!--') || token.startsWith('<!')) continue;
    if (token.startsWith('</')) {
      const tag = token.match(/^<\/([\w:-]+)/u)?.[1]?.toLowerCase();
      for (let index = stack.length - 1; index > 0; index--) {
        if (stack[index].tag === tag) { stack.length = index; break; }
      }
      continue;
    }
    if (!token.startsWith('<')) { stack.at(-1).children.push(decode(token)); continue; }
    const tag = token.match(/^<([\w:-]+)/u)?.[1]?.toLowerCase();
    if (!tag) continue;
    const attrs = {};
    const attributes = token.slice(tag.length + 1).replace(/\/?\s*>$/u, '');
    for (const attribute of attributes.matchAll(/([^\s=/>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/gu)) {
      attrs[attribute[1].toLowerCase()] = decode(attribute[2] ?? attribute[3] ?? attribute[4] ?? '');
    }
    const node = { tag, attrs, children: [], parent: stack.at(-1) };
    stack.at(-1).children.push(node);
    if (!voidTags.has(tag) && !token.endsWith('/>')) stack.push(node);
  }
  return document;
}

function nodes(document, predicate) {
  const result = [];
  function visit(node) {
    if (typeof node === 'string') return;
    if (predicate(node)) result.push(node);
    node.children.forEach(visit);
  }
  visit(document);
  return result;
}

function textOf(node) {
  if (typeof node === 'string') return node;
  if (['script', 'style', 'template'].includes(node.tag)) return '';
  return node.children.map(textOf).join(' ').replace(/\s+/gu, ' ').trim();
}

function one(document, predicate, label) {
  const result = nodes(document, predicate);
  assert.equal(result.length, 1, `${label}: expected one element, found ${result.length}`);
  return result[0];
}

async function page(path) {
  const html = await readFile(join(root, path), 'utf8');
  return { path, html, document: parseHtml(html) };
}

let sitePromise;
function site() {
  sitePromise ||= (async () => {
    const content = await import(pathToFileURL(join(root, 'src', 'content.mjs')).href);
    const home = await page('index.html');
    const companies = await Promise.all(companySlugs.map(slug => page(`experience/${slug}/index.html`)));
    const projectRecords = content.jobs.flatMap(job => job.projects.map(project => ({ ...project, companySlug: job.slug })));
    const projects = await Promise.all(projectRecords.map(project => page(`projects/${project.slug}/index.html`)));
    const {taptapGames} = await import('../src/taptap-games.mjs');
    const taptapPages = await Promise.all(taptapGames.map(game => page(`projects/taptap-${game.slug}/index.html`)));
    const {hubGames} = await import('../src/hub-tools.mjs');
    const {hubGameSlug} = await import('../src/hub-game-stories.mjs');
    const hubGamePages = await Promise.all(hubGames.map(game => page(`projects/${hubGameSlug(game)}/index.html`)));
    const notes = (await Promise.all(publicNotes.map(slug => page(`projects/sheep-match/${slug}/index.html`).catch(error => {
      if (error.code === 'ENOENT') return null;
      throw error;
    })))).filter(Boolean);
    const collaboration=await page('skills/ai-collaboration/index.html');
    const pocket=await page('projects/ai-pocket/index.html');
    const knowledge=await page('projects/knowledge-picture-book/index.html');
    const ringHaven=await page('projects/ring-haven/index.html');
    const nanjie=await page('projects/nanjie-repair-shop/index.html');
    const coffee=await page('projects/yujiang-coffee/index.html');
    const moreGames = await Promise.all(['token-game','zhuyin-jianghu','fading-shadows','poetry-letters','laurel-arena','monster-workshop','assembly-workshop','last-bus-town','luoyu-killing-array'].map(slug => page(`projects/${slug}/index.html`)));
    const dramaCollection = await page('projects/ai-dramas/index.html');
    const dramaPages = await Promise.all(dramas.map(({slug}) => page(`projects/${slug}/index.html`)));
    const gamePages = [...taptapPages, ...hubGamePages, ringHaven, nanjie, coffee, ...moreGames, ...dramaPages];
    return { content, home, companies, projects, notes, projectRecords, taptapPages, hubGamePages, gamePages, dramaCollection, dramaPages, pages: [home, ...companies, ...projects, ...notes, ...gamePages, dramaCollection, collaboration, pocket, knowledge] };
  })();
  return sitePromise;
}

function routeFor(href, from) {
  const url = new URL(href, `https://site.invalid/${from}`);
  assert.equal(url.origin, 'https://site.invalid', `Unexpected origin in local reference ${href}`);
  const path = decodeURIComponent(url.pathname.slice(1));
  return { path: path.endsWith('/') ? `${path}index.html` : path, hash: decodeURIComponent(url.hash.slice(1)) };
}

test('confirmed job facts produce seven newest-first companies and thirteen unique projects', async () => {
  const { content, projectRecords } = await site();
  assert.deepEqual(content.jobs.map(job => job.slug), companySlugs);
  assert.equal(projectRecords.length, 13);
  assert.equal(new Set(projectRecords.map(project => project.slug)).size, 13);
  assert.equal(new Set(projectRecords.map(project => project.title)).size, 13);
  assert.ok(projectRecords.every(project => typeof project.title === 'string' && project.title.trim()), 'Every project has a real title');
  assert.equal(content.jobs[0].teamSize, 6, 'Jianyou project team contains six people in total');
  assert.ok(content.jobs.slice(1).every(job => job.teamSize !== 6), 'The six-person team belongs only to Jianyou');
  assert.equal(content.skills.length, 6);
});

test('home presents the full timeline and semantic company, role, project, and scope routes', async () => {
  const { home, projectRecords } = await site();
  one(home.document, node => node.tag === 'body' && node.attrs['data-page'] === 'home', 'Home body');
  one(home.document, node => node.tag === 'main' && node.attrs.id === 'main', 'Home main landmark');
  const entries = nodes(home.document, node => node.tag === 'article' && hasClass(node, 'company-entry'));
  assert.deepEqual(entries.map(node => node.attrs['data-company']), companySlugs);
  const allProjectRoutes = [];
  for (const [index, slug] of companySlugs.entries()) {
    const entry = entries[index];
    assert.equal(entry.attrs.id, `company-${slug}`);
    const companyLink = one(entry, node => node.tag === 'a' && hasClass(node, 'company-title'), `${slug} company root link`);
    assert.equal(routeFor(companyLink.attrs.href, home.path).path, `experience/${slug}/index.html`);
    assert.ok(textOf(companyLink).length > 1, `${slug} company root has a name`);
    const role = one(entry, node => node.tag === 'a' && hasClass(node, 'role-node'), `${slug} role node`);
    assert.equal(new URL(role.attrs.href, 'https://site.invalid/index.html').searchParams.get('section'), 'role');
    assert.equal(routeFor(role.attrs.href, home.path).path, `experience/${slug}/index.html`);
    for (const branch of ['projects', 'scope']) {
      const group = one(entry, node => node.tag === 'details' && node.attrs.id === `branch-${slug}-${branch}`, `${slug} ${branch} branch`);
      one(group, node => node.tag === 'summary', `${slug} ${branch} native disclosure`);
      const links = nodes(group, node => node.tag === 'a' && hasClass(node, 'mindmap-node'));
      assert.ok(links.length > 0, `${slug} ${branch} has meaningful nodes`);
      for (const link of links) {
        assert.ok(textOf(link), `${slug} ${branch} node has an accessible label`);
        assert.equal(link.attrs['data-kind'], branch === 'projects' ? 'project' : 'scope');
        if (branch === 'projects') allProjectRoutes.push(routeFor(link.attrs.href, home.path).path);
        else {
          assert.equal(routeFor(link.attrs.href, home.path).path, `experience/${slug}/index.html`);
          assert.equal(new URL(link.attrs.href, 'https://site.invalid/index.html').searchParams.get('section'), 'scope');
        }
      }
    }
  }
  assert.deepEqual(new Set(allProjectRoutes), new Set(projectRecords.map(project => `projects/${project.slug}/index.html`)));
  assert.equal(nodes(entries[0], node => node.attrs['data-priority'] === 'true').length, 0);
  assert.equal(nodes(home.document, node => hasClass(node, 'team-note')).length, 0);
  assert.doesNotMatch(textOf(entries[0]), /项目团队共\s*6\s*人/u);
  assert.match(textOf(entries[0]), /2026\.05\.18—2026\.11\.17/u);
  assert.doesNotMatch(textOf(entries[0]), /CURRENT CHAPTER|至今/u);
  assert.doesNotMatch(textOf(home.document), /当前项目|当前制作职责|6 人项目团队/u);
  assert.match(textOf(entries[1]), /2026[.\-/]05[.\-/]15/u);
});

test('the introduction chapter rail navigates seven real career records in their timeline order', async () => {
  const { home, content } = await site();
  const rail = one(home.document, node => node.tag === 'nav' && hasClass(node, 'chapter-rail'), 'Career chapter navigation');
  const links = nodes(rail, node => node.tag === 'a');
  assert.equal(links.length, 7);
  for (const [index, link] of links.entries()) {
    assert.equal(routeFor(link.attrs.href, home.path).hash, `company-${companySlugs[index]}`);
    assert.ok(link.attrs['aria-label']?.includes(content.jobs[index].employer), 'Numbered chapter has its real company in the accessible label');
    assert.match(textOf(link), new RegExp(String(index + 1).padStart(2, '0'), 'u'));
  }
});

test('all detail routes retain independent layouts, factual panels, illustrations, and exact return hashes', async () => {
  const { companies, projects, projectRecords, content } = await site();
  const illustrationRoutes = [];
  for (const [index, detail] of companies.entries()) {
    const slug = companySlugs[index];
    const body = one(detail.document, node => node.tag === 'body', `${detail.path} body`);
    assert.equal(body.attrs['data-page'], 'company', detail.path);
    assert.equal(body.attrs['data-company'], slug, detail.path);
    assert.equal(body.attrs['data-layout'], layouts[index], detail.path);
  }
  for (const [index, detail] of projects.entries()) {
    const record = projectRecords[index];
    const body = one(detail.document, node => node.tag === 'body', `${detail.path} body`);
    assert.equal(body.attrs['data-page'], 'project', detail.path);
    assert.equal(body.attrs['data-company'], record.companySlug, detail.path);
    const projectIndex = content.jobs.find(job => job.slug === record.companySlug).projects.findIndex(project => project.slug === record.slug);
    assert.ok(hasClass(body, `project-variant-${projectIndex % 3}`), `${detail.path} has its project composition variant`);
    const title = one(detail.document, node => node.tag === 'h1', `${detail.path} title`);
    assert.ok(textOf(title).includes(record.title), `${detail.path} uses its own project title`);
    one(detail.document, node => hasClass(node, 'project-context'), `${detail.path} project context`);
    const sharedDuties = one(detail.document, node => hasClass(node, 'company-level-note'), `${detail.path} company-level duty note`);
    assert.match(textOf(sharedDuties), /公司|任职|岗位/u, `${detail.path} identifies the duty source`);
    assert.match(textOf(sharedDuties), /(?:不|非|不能|并非|未)[^。]{0,40}(?:专属|逐项|独立|单个|单一|全部|完整)|(?:公司|岗位|任职)[^。]{0,40}(?:共享|共同|层面|记录)/u, `${detail.path} avoids attributing every duty solely to this project`);
  }
  for (const detail of [...companies, ...projects]) {
    const body = one(detail.document, node => node.tag === 'body', `${detail.path} body`);
    one(detail.document, node => node.tag === 'main' && hasClass(node, 'detail-main'), `${detail.path} detail main`);
    one(detail.document, node => hasClass(node, 'detail-hero'), `${detail.path} hero`);
    one(detail.document, node => hasClass(node, 'detail-grid'), `${detail.path} composition`);
    one(detail.document, node => hasClass(node, 'breadcrumbs'), `${detail.path} breadcrumbs`);
    for (const id of ['role', 'scope', 'projects']) one(detail.document, node => node.attrs.id === id, `${detail.path} ${id} panel`);
    one(detail.document, node => hasClass(node, 'record-panel'), `${detail.path} verified record`);
    const figure = one(detail.document, node => node.tag === 'figure' && hasClass(node, 'illustration'), `${detail.path} illustration`);
    const caption = one(figure, node => node.tag === 'figcaption', `${detail.path} image caption`);
    assert.match(textOf(caption), /原创职责结构示意/u);
    assert.match(textOf(caption), /非游戏实机画面/u);
    const image = one(figure, node => node.tag === 'img', `${detail.path} illustrated image`);
    assert.match(originalSource(image), /\.svg(?:[?#].*)?$/u, `${detail.path} original structure illustration`);
    illustrationRoutes.push(routeFor(originalSource(image), detail.path).path);
    assert.ok(Number(image.attrs.width) > 0 && Number(image.attrs.height) > 0, `${detail.path} image declares dimensions`);
    assert.ok(image.attrs.alt?.trim().length > 4, `${detail.path} illustration has a useful alternative`);
    const footer = one(detail.document, node => hasClass(node, 'detail-footer'), `${detail.path} footer`);
    const returnLink = one(footer, node => node.tag === 'a' && 'data-return-home' in node.attrs, `${detail.path} footer return link`);
    const route = routeFor(returnLink.attrs.href, detail.path);
    assert.equal(route.path, 'index.html', detail.path);
    assert.equal(route.hash, `company-${body.attrs['data-company']}`, detail.path);
  }
  assert.equal(new Set(illustrationRoutes).size, 20, 'Each company and project has its own original illustration');
});

test('all career pages lead with work value and distinguish project evidence from shared company duties', async()=>{
  const {home,companies,projects,content}=await site();
  for(const p of [...companies,...projects]){
    const section=one(p.document,n=>n.attrs.id==='work-value','Work-first resume section');
    assert.match(textOf(section),/工作.*价值/u);
    const items=nodes(section,n=>hasClass(n,'work-value-item'));assert.ok(items.length>=1&&items.length<=3);
    for(const item of items){assert.match(textOf(item),/具体工作/u);assert.match(textOf(item),/工作价值/u);assert.ok(textOf(item).length>40);}
    const main=one(p.document,n=>n.tag==='main','Main');
    assert.ok(main.children.indexOf(section)<main.children.findIndex(n=>typeof n!=='string'&&hasClass(n,'detail-grid')),'Work value precedes archival panels');
    assert.doesNotMatch(textOf(section),/提升\s*\d+%|增长\s*\d+%|独立完成全部|保证上线|全部由我/u);
    assert.doesNotMatch(textOf(one(p.document,n=>hasClass(n,'detail-lede'),'Lead')),/参与的项目之一|以现代都市为背景|围绕人生选择/u);
  }
  for(const slug of ['words-with-colors','paper-girl','creation-factory']){
    const target=projects.find(p=>p.path===`projects/${slug}/index.html`);
    const section=one(target.document,n=>n.attrs.id==='work-value','Project duty scope');
    assert.equal(section.attrs['data-work-basis'],slug==='words-with-colors'?'document':'role');
    const subjects={'words-with-colors':/图鉴/u,'paper-girl':/关卡调优/u,'creation-factory':/主.*支线/u};
    assert.match(textOf(section),subjects[slug]);
    for(const link of nodes(section,n=>n.tag==='a'))assert.equal(link.attrs.href,'../../projects/'+slug+'/#career-project-detail');
    for(const item of nodes(section,n=>hasClass(n,'work-value-item')))assert.doesNotMatch(textOf(item),/撰写.*锦标赛|填字判定|小镇.*流程图/u,'No other project-specific contribution in shared scope');
  }
  const word=projects.find(p=>p.path==='projects/word-villas/index.html');assert.match(textOf(one(word.document,n=>n.attrs.id==='work-value','Authored contribution')),/署名|撰写/u);
  const match=projects.find(p=>p.path==='projects/matchmaking-inc/index.html');assert.match(textOf(one(match.document,n=>n.attrs.id==='work-value','Revision contribution')),/修订|重构/u);
  for(const job of content.jobs){const entry=one(home.document,n=>n.attrs.id===`company-${job.slug}`,'Timeline work summary');assert.ok(textOf(entry).includes(job.lead));}
});

test('Creation Factory pairs its historical interface art with the design cases', async () => {
  const detail = await page('projects/creation-factory/index.html');
  const section = one(detail.document, node => node.attrs.id === 'career-project-detail', 'Creation Factory portfolio');
  const files = nodes(section, node => node.tag === 'img');
  assert.deepEqual(files.map(image => originalSource(image).split('/').at(-1)), [
    'diy-design.webp', 'blueprint-gallery.webp', 'npc-order.webp', 'diy-saved.webp',
  ]);
  for (const img of files) {
    assert.equal(img.attrs.width, '1920');
    assert.equal(img.attrs.height, '1440');
    assert.ok(img.attrs.alt && img.attrs.srcset);
    const figure = one(section, node => node.tag === 'figure' && nodes(node, child => child === img).length, 'Interface figure');
    one(figure, node => node.tag === 'a' && node.attrs.href === originalSource(img), 'Open full interface');
    assert.match(textOf(figure), /团队历史界面效果稿/u);
  }
  assert.doesNotMatch(detail.html, /diy-test\.jpg|production-test\.jpg|shelf-test\.jpg|甜蜜测试季/u);
});

test('skills show six concrete evidence groups without empty or placeholder anchors', async () => {
  const { home } = await site();
  const cards = nodes(home.document, node => hasClass(node, 'skill-card'));
  assert.equal(cards.length, 6);
  for (const card of cards) {
    assert.ok(nodes(card, node => /^h[2-6]$/u.test(node.tag)).length, 'Each skill group has a heading');
    const evidence = nodes(card, node => node.tag === 'a');
    assert.ok(evidence.length > 0, `${textOf(card).slice(0, 30)} has evidence links`);
    assert.ok(evidence.every(node => node.attrs.href && node.attrs.href !== '#' && textOf(node)), 'Evidence links have destinations and names');
  }
});

test('Sheep Match offers three clearly sourced public responsibility notes without presenting internal material as evidence', async () => {
  const { projects, notes } = await site();
  const project = projects.find(value => value.path === 'projects/sheep-match/index.html');
  const reading = one(project.document, node => node.attrs.id === 'project-reading', 'Sheep Match public reading section');
  const links = nodes(reading, node => node.tag === 'a' && hasClass(node, 'note-link'));
  assert.deepEqual(links.map(node => routeFor(node.attrs.href, project.path).path), publicNotes.map(slug => `projects/sheep-match/${slug}/index.html`));
  assert.equal(notes.length, 3, 'All public notes are real directly addressable pages');
  for (const [index, note] of notes.entries()) {
    one(note.document, node => node.tag === 'body' && node.attrs['data-page'] === 'document', `${note.path} readable document`);
    one(note.document, node => node.tag === 'h1', `${note.path} title`);
    const provenance = one(note.document, node => hasClass(node, 'note-provenance'), `${note.path} source statement`);
    assert.match(textOf(provenance), /已确认/u);
    assert.match(textOf(provenance), /公开摘要/u);
    const figure = one(note.document, node => node.tag === 'figure' && hasClass(node, 'note-figure'), `${note.path} responsibility illustration`);
    assert.match(textOf(figure), /职责图示/u);
    const image = one(figure, node => node.tag === 'img', `${note.path} image`);
    assert.equal(routeFor(originalSource(image), note.path).path, `assets/diagrams/sheep-match-${publicNotes[index]}.svg`);
    assert.ok(Number(image.attrs.width) && Number(image.attrs.height) && image.attrs.alt?.length > 4);
    const back = one(note.document, node => node.tag === 'a' && hasClass(node, 'note-return'), `${note.path} project return`);
    assert.equal(routeFor(back.attrs.href, note.path).path, project.path);
    assert.equal(routeFor(back.attrs.href, note.path).hash, 'project-reading');
    assert.doesNotMatch(note.html, /(?:Tower|飞书|VitaMahjongUnity|\.docx|\.xlsx|\.csv|原始报告下载|已实现增长|独立完成全部)/iu);
  }
  assert.match(textOf(notes[1].document), /项目团队共 6 人/u);
  assert.match(textOf(notes[1].document), /不等同于 6 名直接下属/u);
});

test('every local href, src, and fragment resolves inside the public site', async () => {
  const { pages } = await site();
  const parsedPages = new Map(pages.map(value => [value.path, value.document]));
  for (const current of pages) {
    const ids = nodes(current.document, node => node.attrs.id).map(node => node.attrs.id);
    assert.equal(new Set(ids).size, ids.length, `${current.path} has no duplicate IDs`);
    const references = nodes(current.document, node => node.attrs.href !== undefined || node.attrs.src !== undefined);
    for (const node of references) {
      for (const attribute of ['href', 'src']) {
        const value = node.attrs[attribute];
        if (value === undefined) continue;
        assert.ok(value.trim(), `${current.path} has no empty ${attribute}`);
        assert.ok(!/^\s*(?:javascript|mailto|tel|file):/iu.test(value), `${current.path} forbids executable, contact, or private references: ${value}`);
        if (/^(?:https?:|data:)/iu.test(value)) continue;
        assert.ok(!value.startsWith('/'), `${current.path}: ${value} must retain the GitHub Pages repository base`);
        const target = routeFor(value, current.path);
        let destination = join(root, target.path);
        const resolved = relative(root, destination);
        assert.ok(!resolved.startsWith('..'), `${current.path}: reference escapes the public root: ${value}`);
        let metadata;
        try { metadata = await stat(destination); } catch { assert.fail(`${current.path}: missing ${attribute} target ${value}`); }
        if (metadata.isDirectory()) destination = join(destination, 'index.html');
        await stat(destination);
        if (target.hash && destination.endsWith('.html')) {
          const destinationPath = relative(root, destination).replaceAll('\\', '/');
          if (!parsedPages.has(destinationPath)) parsedPages.set(destinationPath, parseHtml(await readFile(destination, 'utf8')));
          assert.ok(nodes(parsedPages.get(destinationPath), item => item.attrs.id === target.hash).length, `${current.path}: missing fragment ${value}`);
        }
      }
    }
  }
});

test('Sheep Match design references retain reviewed originals, readable alternatives, and clear role attribution', async () => {
      const {projects,companies}=await site();
      const project=projects.find(p=>p.path==='projects/sheep-match/index.html');
      assert.equal(nodes(project.document,n=>n.attrs.id==='project-design').length,0);
      const section=one(project.document,n=>n.attrs.id==='sheep-evidence','Public responsibilities');
      assert.equal(nodes(section,n=>n.tag==='article').length,3);
      assert.equal(nodes(section,n=>n.tag==='img').length,0);
      assert.doesNotMatch(project.html,/次日留存|人均挑战次数|哈希|交易市场|lucky-items-flow|board-no-pair|login-flow|collection-interface-flow/u);
      const company=companies.find(c=>c.path==='experience/jianyou/index.html');
      one(company.document,n=>n.tag==='a'&&n.attrs.href==='../../projects/sheep-match/#sheep-product-case','Company responsibilities entry');
    });

test('public pages exclude contacts, private artifacts, local placeholders, and unsupported commercial claims', async () => {
  const { pages, companies, projects } = await site();
  const forbidden = [
    [/\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/iu, 'email address'],
    [/(?:^|\D)(?:\+?86[ -]?)?1[3-9]\d{9}(?:\D|$)/u, 'personal telephone number'],
    [/(?:mailto:|tel:|\.pdf(?:["'?#\s<]|$))/iu, 'contact or raw PDF reference'],
    [/(?:file:\/\/|(?<![a-z0-9])[A-Z]:[\\/]|sediment:\/\/|\.worktrees[\\/]|192\.168\.\d+\.\d+|127\.0\.0\.1|localhost)/iu, 'private path or local endpoint'],
    [/(?:TODO|TBD|lorem ipsum|本地专用|仅本地|本地可见|待补充|待上传|占位图|编辑占位)/iu, 'local-only or editorial placeholder'],
    [/(?:[¥￥]\s*\d|\d[\d,.]*\s*(?:亿元|万元|万人民币|元预算|元流水)|(?:DAU|日活|营收|流水|预算)\s*[:：=]?\s*\d)/iu, 'unverified monetary or audience metric'],
  ];
  for (const current of pages) {
    assert.match(current.html, /<html\b[^>]*lang=["']zh(?:-CN)?["']/iu, `${current.path} declares Chinese`);
    assert.equal(nodes(current.document, node => node.tag === 'h1').length, 1, `${current.path} has one page heading`);
    for (const [pattern, label] of forbidden) assert.equal(pattern.test(current.html), false, `${current.path} contains ${label}: ${current.html.match(pattern)?.[0] || ''}`);
    const directReports = textOf(current.document).split(/[。；]/u).filter(sentence => /(?:6|六)\s*(?:名|位|人)?\s*(?:直属|直接下属)|(?:直属|直接下属)[^。]{0,10}(?:6|六)/u.test(sentence));
    assert.ok(directReports.every(sentence => /不等同|不是|不代表|并非|不意味着/u.test(sentence)), `${current.path} makes no six-direct-reports claim`);
    for (const image of nodes(current.document, node => node.tag === 'img')) assert.ok('alt' in image.attrs, `${current.path} image declares its alternative`);
  }
  const jianyou = [companies[0], ...projects.filter(detail => nodes(detail.document, node => node.tag === 'body' && node.attrs['data-company'] === 'jianyou').length)];
  for (const current of jianyou) {
    assert.match(textOf(current.document), /2026\.05\.18—2026\.11\.17/u, `${current.path} confirmed Jianyou tenure`);
    assert.doesNotMatch(textOf(current.document), /2026\.05\.18—至今/u);
    assert.doesNotMatch(textOf(current.document), /(?:负责|主导|统筹|管理|承担)[^。；]{0,25}(?:美术|投放|上线运营)|(?:美术|上线运营)[^。；]{0,25}(?:负责|主导|统筹)/u, `${current.path} makes no unsupported art or launch-duty claim`);
  }
  assert.match(textOf(companies[1].document), /2026[.\-/]05[.\-/]15/u, 'Hero Games corrected end date');
});

test('TapTap works follow the independent games and replace the retired stall prototype', async () => {
  const { home } = await site();
  const selected = one(home.document, n => n.attrs.id === 'selected', 'Personal works');
  const collection = one(selected, n => n.attrs.id === 'mobile-games', 'Mobile games');
  const games = one(selected, n => n.attrs.id === 'ai-games', 'AI games');
  one(games, n => n === collection, 'Mobile game group');
  const steam=one(games, n => n.attrs.id === 'steam-games', 'Steam game group');
  one(steam, n => n.attrs.id === 'indie-games', 'Steam releases');
  assert.doesNotMatch(textOf(games), /TapTap 游戏实践/u);
  one(games, n => n.attrs.id === 'ring-haven', 'Ring Haven personal prototype');
  one(games, n => n.attrs.id === 'token-game', 'Token game personal prototype');
  one(collection, n => n.attrs.id === 'my-life-showcase', 'My Life legacy anchor');
  for (const id of ['hub-lunar-freight','hub-icecream']) one(collection, n => n.attrs.id === id, id);
  assert.ok(home.html.indexOf('id="mobile-games"') < home.html.indexOf('id="steam-games"'));
  const cards = nodes(collection, n => n.tag === 'article' && hasClass(n,'taptap-card'));
  assert.equal(cards.length, 14, 'Twelve public games and two Maker test projects');
  assert.equal(cards[0].attrs.id, 'work-sticker-scenery');
  assert.equal(cards.at(-1).attrs.id, 'work-tiankeng');
  assert.equal(nodes(collection,n=>hasClass(n,'ai-game-card')).at(-1).attrs.id,'zhuyin-jianghu');
  for (const title of ['昼夜命运：塔罗之城','下班收摊','砸钱搞点事','开饭啦！餐车','冰激凌大师','天坑','月面货运','修好这一天','造景贴纸：贴了不烧心','你的孩子','封神对决','我的一生']) {
    const card = one(collection, n => n.tag === 'article' && textOf(n).includes(title), title);
    assert.ok(nodes(card, n => n.tag === 'img' && n.attrs.alt && Number(n.attrs.width) > 0 && Number(n.attrs.height) > 0).length >= 1);
    assert.ok(nodes(card, n => n.tag === 'a' && /^https:\/\/www\.taptap\.cn\/app\/\d+/u.test(n.attrs.href || '')).length >= 1);
    assert.ok(nodes(card, n => n.tag === 'a' && /^projects\/taptap-/u.test(n.attrs.href || '')).length >= 1);
  }
  assert.doesNotMatch(home.html, /ai-application-hub\/projects\/after-hours-stall\/|10 关 \/ 滑动整理|Unity 原创游戏/u);
});

test('Nanjie is an illustrated personal work with a public video and a return link', async () => {
  const home = await page('index.html');
  const selected = one(home.document, n => n.attrs.id === 'selected', 'Personal works');
  const entry = one(selected, n => n.attrs.id === 'nanjie-repair-shop', 'Nanjie entry');
  assert.match(textOf(entry), /南街修物志/u);
  one(entry, n => n.tag === 'a' && n.attrs.href === 'projects/nanjie-repair-shop/', 'Nanjie detail link');
  const detail = await page('projects/nanjie-repair-shop/index.html');
  one(detail.document, n => n.tag === 'a' && n.attrs.href === '../../index.html#nanjie-repair-shop', 'Return link');
  const images = nodes(detail.document, n => n.tag === 'img');
  assert.equal(images.length, 9);
  for (const {attrs} of images) {
    assert.ok(attrs.alt && Number(attrs.width) > 0 && Number(attrs.height) > 0);
    assert.ok((await stat(join(root, routeFor(attrs.src, detail.path).path))).size > 0);
  }
  const {attrs} = one(detail.document, n => n.tag === 'video' && 'controls' in n.attrs, 'Native video controls');
  assert.ok((await stat(join(root, routeFor(attrs.src, detail.path).path))).size > 0);
  assert.doesNotMatch(detail.html, /1009474|localDev|bef2eb86/u);
});

test('TapTap details retain real media, version context and verified public game links', async () => {
  const {taptapGames} = await import('../src/taptap-games.mjs');
  const expected = ["989864","1005408","984529","984008","984393","963733","969065","969688","969204","964337","964090","971511","974262",null,null];
  assert.equal(taptapGames.length, expected.length);
  for (const [index,game] of taptapGames.entries()) {
    assert.equal(game.tapUrl ? new URL(game.tapUrl).pathname : null, expected[index] ? '/app/'+expected[index] : null, game.title);
    const html = await readFile(join(root,'projects','taptap-'+game.slug,'index.html'),'utf8');
    const doc = parseHtml(html);
    assert.equal(textOf(one(doc,n=>n.tag==='h1','Project title')).replace(/\s+\.$/u,'.'),game.title+'.');
    if (game.tapUrl) assert.ok(nodes(doc,n=>n.tag==='a'&&n.attrs.href===game.tapUrl).length>=1);
    one(doc,n=>n.tag==='a'&&n.attrs.href===`../../index.html#work-${game.slug}`&&textOf(n).includes('返回个人作品 ↑'),'Exact return anchor');
    for(const id of ['gameplay-title','screenshots-title','design-title','play-title']) one(doc,n=>n.attrs.id===id,id);
    const design=one(doc,n=>n.attrs.id==='design','System design');
    assert.ok(nodes(design,n=>n.tag==='figure').length>0,game.title);
    assert.ok(game.shots.length>=2);
    for(const shot of game.shots) {
      const img=one(doc,n=>n.tag==='img'&&originalSource(n)==='../../'+shot.src,'Real game screenshot');
      assert.equal(Number(img.attrs.width),shot.width);
      assert.equal(Number(img.attrs.height),shot.height);
      assert.ok((await stat(join(root,shot.src))).size>1000);
    }
    assert.doesNotMatch(html, /(?:E:|C:)[\\/]|raw-sessions|resume-cards|app\/788134|localhost|待补充/u);
  }
});

test('汪汪叠宝 shows attributed preview captures and availability in personal works', async () => {
  const {home,taptapPages}=await site();
  const card=one(home.document,n=>n.attrs.id==='work-wangwang-stack','汪汪叠宝 card');
  assert.match(textOf(card),/测试版本/u);
  assert.equal(nodes(card,n=>n.tag==='a'&&n.attrs.href==='projects/taptap-wangwang-stack/').length,1);
  assert.equal(nodes(card,n=>n.tag==='a'&&/^https?:/u.test(n.attrs.href||'')).length,0);
  const detail=taptapPages.find(page=>page.path==='projects/taptap-wangwang-stack/index.html');
  assert.ok(detail);
  assert.match(textOf(detail.document),/暂无公开试玩入口/u);
  assert.doesNotMatch(detail.html, /1001884|tapcode-sce|待审核/u);
  const proof=JSON.parse(await readFile(join(root,'src/wangwang-media.json'),'utf8'));
  assert.deepEqual(proof.media.map(media=>media.kind),['promotional-art',...Array(7).fill('native-preview'),'android-emulator','android-emulator']);
  assert.match(textOf(detail.document),/Android 0\.7\.0.*模拟器.*重启/u);
  for(const media of proof.media) {
    const img=one(detail.document,n=>n.tag==='img'&&originalSource(n)==='../../'+media.src,media.src);
    assert.deepEqual([Number(img.attrs.width),Number(img.attrs.height)],[media.width,media.height]);
    assert.ok(img.attrs.alt);
    one(detail.document,n=>n.tag==='a'&&n.attrs.href===originalSource(img),'Full image link');
    assert.equal(createHash('sha256').update(await readFile(join(root,media.src))).digest('hex'),media.sha256);
  }
});

test('Throne War appears in personal works with reviewed captures and a playable recording', async () => {
  const {home} = await site();
  const selected = one(home.document,n=>n.attrs.id==='selected','Personal works');
  const card = one(selected,n=>n.attrs.id==='work-throne-war','Throne War card');
  one(card,n=>n.tag==='a'&&n.attrs.href==='projects/taptap-throne-war/'&&textOf(n).includes('玩法与设计详情'),'Project link');
  assert.match(textOf(card), /顶上战争：屋顶之旅/u);
  assert.match(textOf(card), /测试阶段/u);

  const {taptapGames} = await import('../src/taptap-games.mjs');
  const game = taptapGames.find(entry=>entry.slug==='throne-war');
  const detail = parseHtml(await readFile(join(root,'projects/taptap-throne-war/index.html'),'utf8'));
  const gallery = one(detail,n=>n.attrs.id==='screenshots','Game screenshots');
  const design = one(detail,n=>n.attrs.id==='design','System design');
  assert.equal(nodes(gallery,n=>n.tag==='img').length+nodes(design,n=>n.tag==='img').length,game.shots.length-1);
  assert.match(textOf(detail),/宣传插画.*生成/u);
  assert.match(textOf(detail),/Windows.*竖屏/u);
  const video = one(detail,n=>n.tag==='video'&&Object.hasOwn(n.attrs,'controls'),'Battle playback');
  const source = one(video,n=>n.tag==='source'&&n.attrs.type==='video/mp4','Video source');
  assert.equal(source.attrs.src,'../../'+game.video.src);
  assert.equal(video.attrs.poster,'../../'+game.video.poster);
  assert.ok((await stat(join(root,game.video.src))).size>1000);
  for (const surface of [card,detail]) {
    assert.equal(nodes(surface,n=>n.tag==='a'&&/taptap\.cn\/app\//u.test(n.attrs.href||'')).length,0);
  }
});

test('Game and WeChat project cards have one attributable landscape cover and aligned content rows',async()=>{
  const {home}=await site();
  const section=one(home.document,n=>n.attrs.id==='ai-games','AI games');
  const cards=nodes(section,n=>hasClass(n,'ai-game-card'));
  const {covers}=JSON.parse(await readFile(join(root,'assets/ai-game-covers/manifest.json'),'utf8'));
  const coversBySource=new Map(Object.values(covers).map(cover=>[cover.src,cover]));
  assert.equal(cards.length,35);
  for(const card of cards){
    const children=card.children.filter(child=>typeof child!=='string');
    assert.deepEqual(children.map(n=>n.tag),['header','figure','p','ul','p','footer']);
    const img=one(children[1],n=>n.tag==='img','Game cover');
    const cover=coversBySource.get(originalSource(img));
    assert.ok(cover&&cover.sources.length>0);
    assert.equal(Number(img.attrs.width)*9,Number(img.attrs.height)*16);
    assert.match(img.attrs.alt,/\S/u);
    assert.equal(createHash('sha256').update(await readFile(join(root,cover.src))).digest('hex'),cover.sha256);
  }
});

test('Fading Shadows links the personal-works card to the verified game design case',async()=>{
  const {home}=await site();
  const works=one(home.document,n=>n.attrs.id==='steam-games','Steam game projects');
  const card=one(works,n=>n.attrs.id==='fading-shadows','Fading Shadows card');
  one(card,n=>n.tag==='a'&&n.attrs.href==='projects/fading-shadows/','Project link');
  const detail=await page('projects/fading-shadows/index.html');
  one(detail.document,n=>n.tag==='h1'&&textOf(n).includes('影逝之境'),'Project title');
  assert.match(textOf(detail.document),/影之刃.*12 名角色各有 7 种普攻动作.*归锋横断.*穿步送剑.*撤步回削.*红光提示不可格挡.*路牌/u);
  assert.doesNotMatch(detail.html,/file:\/\/|[\w-]+\.ug\.link|已上线|已发行|[A-Z]:[\\/]/u);
  one(detail.document,n=>n.tag==='a'&&n.attrs.href==='../../index.html#fading-shadows'&&textOf(n)==='返回个人作品','Return to the same card');
  const {images}=JSON.parse(await readFile(join(root,'assets/fading-shadows/media.json'),'utf8'));
  const figures=nodes(detail.document,n=>n.tag==='figure');
  assert.ok(figures.length>=26);
  assert.match(textOf(detail.document),/人物传/u);
  const trailer=one(detail.document,n=>n.tag==='video','Playable gameplay trailer');
  assert.ok(Object.hasOwn(trailer.attrs,'controls'));
  assert.equal(trailer.attrs.preload,'none');
  one(trailer,n=>n.tag==='source'&&n.attrs.src.endsWith('/gameplay-trailer.mp4'),'Public trailer source');
  one(detail.document,n=>n.attrs.id==='fading-publishing','Publisher overview');
  assert.equal(images.length,figures.length);
  for(const image of images){
    const src='../../assets/fading-shadows/'+image.file;
    const figure=one(detail.document,n=>n.tag==='figure'&&nodes(n,el=>el.tag==='img'&&originalSource(el)===src).length===1,image.file);
    const view=one(figure,n=>n.tag==='img','Game screenshot');
    assert.equal(Number(view.attrs.width),image.width);
    assert.equal(Number(view.attrs.height),image.height);
    assert.equal(view.attrs.alt,image.alt);
    one(figure,n=>n.tag==='a'&&n.attrs.href===src,'Same public full image');
    const bytes=await readFile(join(root,'assets/fading-shadows',image.file));
    assert.equal(createHash('sha256').update(bytes).digest('hex'),image.sha256);
  }
});

test('All AI game details show play and design without standalone role and version panels',async()=>{
  const {home,gamePages,hubGamePages}=await site();
  assert.equal(gamePages.length,34);
  for(const detail of gamePages){
    const main=one(detail.document,n=>n.tag==='main','Game details');
    assert.ok(nodes(main,n=>n.tag==='h2').length>=2,detail.path);
    assert.ok(nodes(main,n=>n.tag==='figure'&&nodes(n,child=>child.tag==='img').length>0).length,detail.path);
    assert.doesNotMatch(textOf(main),/我的工作|画面与版本|我的实践|我的策划与版本推进|我怎么用 AI 做这个项目/u,detail.path);
    assert.equal(nodes(main,n=>hasClass(n,'taptap-practice')||hasClass(n,'taptap-version')).length,0,detail.path);
  }
  const {hubGames}=await import('../src/hub-tools.mjs');
  const {hubGameSlug}=await import('../src/hub-game-stories.mjs');
  for(const game of hubGames){
    const slug=hubGameSlug(game);
    one(home.document,n=>n.tag==='a'&&n.attrs.href===`projects/${slug}/`,'Case link');
    const detail=hubGamePages.find(candidate=>candidate.path===`projects/${slug}/index.html`);
    one(detail.document,n=>n.tag==='a'&&hasClass(n,'button')&&n.attrs.href===game.entry,'Playable entry');
    assert.ok(nodes(detail.document,n=>n.tag==='a'&&n.attrs.href===game.video).length);
  }
});

test('WeChat works follow mobile and contain exactly the three requested projects', async()=>{
  const {home}=await site();
  const mobile=one(home.document,node=>node.attrs.id==='mobile-games','Mobile projects');
  const wechat=one(home.document,node=>node.attrs.id==='wechat-works','WeChat works');
  const steam=one(home.document,node=>node.attrs.id==='steam-games','Steam works');
  assert.equal(wechat.parent,mobile.parent);
  assert.equal(wechat.parent,steam.parent);
  const sections=wechat.parent.children.filter(node=>typeof node!=='string'&&node.tag==='section');
  assert.deepEqual(sections.map(node=>node.attrs.id),['mobile-games','wechat-works','steam-games','ai-dramas']);
  const entries=[
    ['poetry-letters','projects/poetry-letters/','微信小游戏'],
    ['work-jigmeme','projects/taptap-jigmeme/','微信小游戏'],
    ['knowledge-picture-book','projects/knowledge-picture-book/','微信小程序'],
  ];
  assert.deepEqual(nodes(wechat,node=>node.tag==='article').map(node=>node.attrs.id),entries.map(([id])=>id));
  for(const [id,route,type] of entries){
    const card=one(home.document,node=>node.tag==='article'&&node.attrs.id===id,'One card for '+id);
    one(wechat,node=>node===card,'Located in WeChat works');
    one(card,node=>node.tag==='a'&&node.attrs.href===route,'Detail entry');
    assert.ok(textOf(card).includes(type));
  }
});

test('Poetry Letters retains the old link in the WeChat section', async () => {
  const {home}=await site();
  const wechat=one(home.document,node=>node.attrs.id==='wechat-works','WeChat works');
  const current=one(wechat,node=>node.tag==='article'&&node.attrs.id==='poetry-letters','Poetry Letters card');
  one(current,node=>node.attrs.id==='hub-fill-what','Former homepage anchor');
  assert.doesNotMatch(textOf(wechat),/填了个啥/u);
  const former=await page('projects/hub-fill-what/index.html');
  one(former.document,node=>node.tag==='meta'&&node.attrs.content==='0; url=../poetry-letters/','Former project redirect');
  one(former.document,node=>node.tag==='a'&&node.attrs.href==='../poetry-letters/','Redirect fallback');
  const detail=await page('projects/poetry-letters/index.html');
  const main=one(detail.document,node=>node.tag==='main','Project details');
  const figures=nodes(main,node=>node.tag==='figure');
  assert.deepEqual(figures.map(figure=>{
    const img=one(figure,node=>node.tag==='img','One full gameplay screenshot');
    const source=originalSource(img);
    one(figure,node=>node.tag==='a'&&node.attrs.href===source,'Open the original screenshot');
    return source.split('/').at(-1);
  }), ['resume-home-076.webp','correction-076.webp','letter-complete-076.webp','lantern-076.webp']);
  assert.match(textOf(main),/开发版 0\.7\.6 已上传.*纵横灯谜.*1,100 关/u);
});

test('AI dramas have their own homepage section and direct links to the collection and each story', async()=>{
  const {home}=await site();
  const games=one(home.document,n=>n.attrs.id==='ai-games','Games and interactive stories');
  const desktop=one(games,n=>n.attrs.id==='hub-games','Computer and web works');
  assert.equal(nodes(desktop,n=>hasClass(n,'ai-game-card')).length,5);
  const catalog=one(games,n=>n.tag==='section'&&n.attrs.id==='ai-dramas','AI dramas');
  assert.equal(catalog.parent,games);
  one(catalog,n=>n.tag==='h3'&&textOf(n)==='AI互动剧','Drama section heading');
  one(catalog,n=>n.tag==='a'&&n.attrs.href==='projects/ai-dramas/','Try a scene from the home section');
  const shortcut=one(home.document,n=>n.tag==='nav'&&hasClass(n,'personal-work-nav'),'Category navigation');
  one(shortcut,n=>n.tag==='a'&&n.attrs.href==='projects/ai-dramas/'&&textOf(n).includes('AI互动剧'),'Drama collection link');
  const cards=nodes(catalog,n=>hasClass(n,'ai-game-card'));
  assert.deepEqual(cards.map(n=>n.attrs.id),dramas.map(d=>d.slug));
  for(const [i,{slug,title}] of dramas.entries()){
    one(cards[i],n=>n.tag==='h4'&&textOf(n)===title,slug+' title');
    one(cards[i],n=>n.tag==='a'&&n.attrs.href===`projects/${slug}/`,slug+' detail');
    one(cards[i],n=>n.tag==='a'&&n.attrs.href===`projects/ai-dramas/#${slug}`,slug+' branch preview');
    assert.equal(nodes(desktop,n=>n.attrs.id===slug).length,0);
  }
});

test('the drama collection exposes three addressable scenes and two reversible choices per story', async()=>{
  const {dramaCollection:{document:doc}}=await site();
  one(doc,n=>n.tag==='h1'&&textOf(n)==='AI互动剧','Collection heading');
  one(doc,n=>n.tag==='a'&&n.attrs.href==='../../index.html#ai-dramas','Back to the home section');
  one(doc,n=>n.tag==='link'&&n.attrs.href?.split('?')[0]==='../../assets/ai-dramas.css','Collection stylesheet');
  one(doc,n=>n.tag==='script'&&n.attrs.src?.split('?')[0]==='../../assets/ai-dramas.js'&&'defer' in n.attrs,'Scene script');
  const nav=one(doc,n=>n.tag==='nav'&&hasClass(n,'reel-switch'),'Drama selection');
  const links=nodes(nav,n=>n.tag==='a');
  const reels=nodes(doc,n=>n.tag==='section'&&hasClass(n,'drama-reel'));
  assert.deepEqual(links.map(n=>n.attrs['data-reel']),dramas.map(d=>d.slug));
  assert.deepEqual(reels.map(n=>n.attrs.id),dramas.map(d=>d.slug));
  for(const [i,{slug,title,stills}] of dramas.entries()){
    const reel=reels[i],link=links[i];
    assert.equal(link.attrs.href,'#'+slug);
    assert.equal(link.attrs['aria-controls'],slug);
    assert.ok(textOf(link).includes(title));
    assert.ok(!('hidden' in reel.attrs),'All stories remain readable without scripts');
    one(reel,n=>n.tag==='h2'&&textOf(n)===title,slug+' heading');
    one(reel,n=>n.tag==='a'&&n.attrs.href===`../${slug}/`,slug+' detail link');
    const stage=one(reel,n=>hasClass(n,'scene-stage'),slug+' opening');
    const options=one(stage,n=>hasClass(n,'scene-choices')&&'hidden' in n.attrs,slug+' script-only choices');
    const buttons=nodes(options,n=>n.tag==='button'&&n.attrs.type==='button');
    const results=nodes(reel,n=>n.tag==='template');
    assert.deepEqual(buttons.map(n=>n.attrs['data-choice']),['0','1']);
    assert.deepEqual(results.map(n=>n.attrs['data-result']),['0','1']);
    for(const [j,result] of results.entries()){
      const label=textOf(buttons[j]).replace(/^[AB]\s*/u,'');
      one(result,n=>hasClass(n,'scene-index')&&label&&textOf(n).includes(label),slug+' selected choice');
      one(result,n=>n.tag==='button'&&'data-restart' in n.attrs&&textOf(n).includes('换个选择'),slug+' replay button');
    }
    for(const [j,scene] of [stage,...results].entries()){
      one(scene,n=>n.tag==='h3'&&n.attrs.tabindex==='-1'&&textOf(n),slug+' focusable heading');
      const src=`../../assets/${slug}/${stills[j]}.webp`;
      const full=one(scene,n=>n.tag==='a'&&n.attrs.href===src,src);
      one(full,n=>n.tag==='img'&&originalSource(n)===src&&n.attrs.alt,slug+' scene still');
    }
    const frames=one(reel,n=>hasClass(n,'scene-frames'),slug+' design notes');
    assert.equal(nodes(frames,n=>n.tag==='figcaption'&&textOf(n)).length,3);
  }
});

test('drama details return to the matching reel and home card, and cycle through all three stories', async()=>{
  const {dramaPages}=await site();
  for(const [i,{slug,title}] of dramas.entries()){
    const {document:doc}=dramaPages[i];
    const next=dramas[(i+1)%dramas.length];
    const back=`../ai-dramas/#${slug}`;
    one(doc,n=>n.tag==='h1'&&textOf(n).includes(title),slug+' title');
    const crumbs=one(doc,n=>hasClass(n,'breadcrumbs'),slug+' breadcrumbs');
    one(crumbs,n=>n.tag==='a'&&n.attrs.href===`../../index.html#${slug}`&&'data-return-home' in n.attrs,slug+' home card');
    one(crumbs,n=>n.tag==='a'&&n.attrs.href===back&&textOf(n)==='AI互动剧',slug+' collection breadcrumb');
    const footer=one(doc,n=>hasClass(n,'detail-footer'),slug+' footer');
    one(footer,n=>n.tag==='a'&&n.attrs.href===back&&hasClass(n,'button'),slug+' return to scene');
    one(footer,n=>n.tag==='a'&&n.attrs.href===`../${next.slug}/`&&textOf(n).includes(next.title),slug+' next story');
  }
});

test('Before Sign Off presents the Windows trial and its six chapters', async () => {
  const {home,dramaPages}=await site();
  const card=one(home.document,node=>node.attrs.id==='before-sign-off','Before Sign Off card');
  assert.match(textOf(card), /Windows 0\.7\.3 本地试玩/u);
  one(card,node=>node.tag==='img'&&originalSource(node)==='assets/before-sign-off/menu.webp','New menu cover');
  const detail=dramaPages.find(page=>page.path==='projects/before-sign-off/index.html');
  const scenes=nodes(detail.document,node=>node.tag==='figure');
  assert.ok(scenes.length>=12);
  const choice=one(detail.document,node=>node.tag==='article'&&node.attrs.id==='choice','Interactive choice');
  one(choice,node=>node.tag==='img'&&originalSource(node)==='../../assets/before-sign-off/choice-hold.webp','Held choice feedback');
  for (const id of ['opening','choice','evidence','story-map','chapters','endings']) {
    const part=one(detail.document,node=>node.tag==='article'&&node.attrs.id===id,'Interactive story case');
    const original='../../assets/before-sign-off/'+id+'.webp';
    one(part,node=>node.tag==='a'&&node.attrs.href===original,'Public full image');
    one(part,node=>node.tag==='img'&&originalSource(node)===original&&node.attrs.srcset,'Responsive preview');
  }
  assert.match(textOf(detail.document),/序章、第一至第四章和终章，共六章/u);
});

test('Night Shift Driver distinguishes playable scenes and race evidence from film production art', async()=>{
  const {dramaPages}=await site();
  const detail=dramaPages.find(candidate=>candidate.path==='projects/night-shift-driver/index.html');
  const main=one(detail.document,node=>node.tag==='main','Night Shift Driver details');
  const media=JSON.parse(await readFile(join(root,'assets/night-shift-driver/media.json'),'utf8')).images;
  assert.equal(media.length,11);
  const figures=nodes(main,node=>node.tag==='figure');
  assert.equal(figures.length,media.length);
  for(const shot of media){
    const figure=one(main,node=>node.tag==='figure'&&nodes(node,link=>link.tag==='a'&&link.attrs.href===`../../${shot.src}`).length,'Original image');
    const image=one(figure,node=>node.tag==='img'&&originalSource(node)===`../../${shot.src}`,'Responsive image');
    assert.ok(image.attrs.srcset);
    assert.equal(textOf(one(figure,node=>node.tag==='figcaption','Source caption')).trim(),shot.caption);
    assert.equal(createHash('sha256').update(await readFile(join(root,shot.src))).digest('hex'),shot.sha256);
  }
  for(const term of ['Unity · 可玩剧情原型','8,000 元','03:18','03:42','港灯杯热身赛','原创制片构图'])assert.ok(textOf(main).includes(term),term);
});

test('Silk Seven shows the six-act illustrated edition, its inventory choices and four endings', async()=>{
  const {dramaPages}=await site();
  const detail=dramaPages.find(candidate=>candidate.path==='projects/silk-seven/index.html');
  const main=one(detail.document,node=>node.tag==='main','Silk Seven details');
  for(const term of ['第一卷《七号缎》','六回','56 场','四个终局','织娘','公库钥匙','递签问话','重演'])assert.ok(textOf(main).includes(term),term);
  const nav=one(main,n=>hasClass(n,'taptap-section-nav'),'Silk Seven section links');
  assert.equal(nodes(nav,n=>n.tag==='a').length,6);
  const figures=nodes(main,n=>n.tag==='figure');
  assert.equal(figures.length,11);
  for(const name of ['menu','banquet','chapters','board','delivery','cast','routes','dock','tickets','matched','verdict']){
    const src=`../../assets/silk-seven/${name}.webp`;
    const figure=one(main,n=>n.tag==='figure'&&nodes(n,link=>link.tag==='a'&&link.attrs.href===src).length,src);
    one(figure,n=>n.tag==='img'&&originalSource(n)===src&&n.attrs.srcset&&n.attrs.alt,src+' responsive still');
    one(figure,n=>n.tag==='figcaption'&&textOf(n),src+' caption');
  }
});

test('Last Bus Town appears once in mobile works with a promotional cover and sourced play examples', async()=>{
  const {home,gamePages}=await site();
  const mobile=one(home.document,node=>node.attrs.id==='mobile-games','Mobile works');
  const card=one(mobile,node=>node.tag==='article'&&node.attrs.id==='last-bus-town','Last Bus Town card');
  assert.equal(nodes(home.document,node=>node.attrs.id==='last-bus-town').length,1);
  one(card,node=>node.tag==='a'&&node.attrs.href==='projects/last-bus-town/','Details link');
  const detail=gamePages.find(candidate=>candidate.path==='projects/last-bus-town/index.html');
  const main=one(detail.document,node=>node.tag==='main','Last Bus Town details');
  one(main,node=>node.tag==='h1'&&textOf(node).includes('小镇末班站'),'Actual project title');
  const navigation=one(main,node=>node.tag==='nav'&&node.attrs['aria-label']==='玩法导览','Play navigation');
  assert.equal(nodes(navigation,node=>node.tag==='a').length,4);
  assert.match(textOf(main),/45 秒.*高亮.*下一班.*27\.0%/u);
  assert.doesNotMatch(detail.html,/file:\/\/|[A-Z]:[\\/]|已上线|已发行/u);
  const media=JSON.parse(await readFile(join(root,'src/portfolio-recent-media.json'),'utf8'))['last-bus-town'];
  assert.equal(nodes(main,node=>node.tag==='figure').length,media.length);
  for(const shot of media){
    const src='../../'+shot.src;
    const figure=one(main,node=>node.tag==='figure'&&nodes(node,child=>child.tag==='img'&&originalSource(child)===src).length===1,shot.id);
    const img=one(figure,node=>node.tag==='img','Full screenshot');
    one(figure,node=>node.tag==='a'&&node.attrs.href===src,'Original image link');
    assert.equal(Number(img.attrs.width),shot.width);
    assert.equal(Number(img.attrs.height),shot.height);
    assert.equal(createHash('sha256').update(await readFile(join(root,shot.src))).digest('hex'),shot.sha256);
  }
});

test('Luoyu links to a Steam preparation case with reviewed game and editor visuals', async()=>{
  const {home,gamePages}=await site();
  const steam=one(home.document,node=>node.tag==='section'&&node.attrs['aria-labelledby']==='steam-dev-title','Steam preparation');
  const card=one(steam,node=>node.tag==='article'&&node.attrs.id==='luoyu-killing-array','Luoyu card');
  one(card,node=>node.tag==='a'&&node.attrs.href==='projects/luoyu-killing-array/','Luoyu detail link');
  const detail=gamePages.find(candidate=>candidate.path==='projects/luoyu-killing-array/index.html');
  const main=one(detail.document,node=>node.tag==='main','Luoyu details');
  one(main,node=>node.tag==='h1'&&textOf(node).includes('落狱杀阵'),'Verified title');
  one(main,node=>node.tag==='a'&&node.attrs.href==='https://wthpein010-dev.github.io/luoyu-level-editor/','Public editor');
  assert.match(textOf(main),/Steam 发行筹备/u);
  assert.doesNotMatch(detail.html,/file:\/\/|[A-Z]:[\\/]|feishu\.cn|已上线|已发行/u);
  const media=JSON.parse(await readFile(join(root,'src/portfolio-recent-media.json'),'utf8'))['luoyu-killing-array'];
  assert.equal(nodes(main,node=>node.tag==='figure').length,media.length);
  for(const shot of media){
    const src='../../'+shot.src;
    const figure=one(main,node=>node.tag==='figure'&&nodes(node,child=>child.tag==='img'&&originalSource(child)===src).length===1,shot.id);
    one(figure,node=>node.tag==='a'&&node.attrs.href===src,'Full-size image link');
    assert.equal(createHash('sha256').update(await readFile(join(root,shot.src))).digest('hex'),shot.sha256);
  }
});

test('Knowledge Picture Book links from WeChat works to the actual development case', async()=>{
  const {home}=await site();
  const {aiGameCovers}=await import('../src/ai-game-card.mjs');
  const section=one(home.document,node=>node.tag==='section'&&node.attrs.id==='wechat-works','WeChat works');
  const card=one(section,node=>node.tag==='article'&&node.attrs.id==='knowledge-picture-book','App card');
  one(card,node=>node.attrs.id==='hub-knowledge-picture-book','Former app anchor');
  one(card,node=>node.tag==='a'&&node.attrs.href==='projects/knowledge-picture-book/','App details link');
  const banner=aiGameCovers['knowledge-picture-book'];
  assert.equal(banner.width*9,banner.height*16);
  assert.equal(createHash('sha256').update(await readFile(join(root,banner.src))).digest('hex'),banner.sha256);
  const detail=await page('projects/knowledge-picture-book/index.html');
  one(detail.document,node=>node.tag==='h1'&&textOf(node).includes('知识画本'),'App title');
  assert.match(textOf(detail.document),/0\.0\.2/u);
  assert.ok(nodes(detail.document,node=>node.tag==='figure').length>=3);
  assert.doesNotMatch(detail.html,/file:\/\/|[A-Z]:[\\/]|已上线|已发布/u);
});

test('Assembly Workshop has one browser-game card, a public demo and a visual design detail', async () => {
  const {home,gamePages}=await site();
  const catalog=one(home.document,n=>n.attrs.id==='hub-games','Computer and web works');
  const card=one(catalog,n=>n.attrs.id==='assembly-workshop','Assembly Workshop card');
  one(card,n=>n.tag==='a'&&n.attrs.href==='projects/assembly-workshop/','Workshop detail');
  const publicDemo='https://wthpein010-dev.github.io/assembly-workshop/';
  one(card,n=>n.tag==='a'&&n.attrs.href===publicDemo,'Public demo from the card');
  assert.equal(nodes(home.document,n=>n.attrs.id==='assembly-workshop').length,1);
  const detail=gamePages.find(page=>page.path==='projects/assembly-workshop/index.html');
  const originals=nodes(detail.document,n=>n.tag==='a'&&n.attrs.href?.startsWith('../../assets/assembly-workshop/'));
  assert.deepEqual(originals.map(link=>link.attrs.href.split('/').at(-1)).sort(),[
    'factory.webp','case-start.webp','case-retry.webp','case-result.webp',
    'pc-hud-station.webp','pc-creator.webp','pc-activities.webp',
  ].sort());
  one(detail.document,n=>n.tag==='a'&&n.attrs.href===publicDemo,'Public demo from the detail');
  one(detail.document,n=>n.tag==='a'&&n.attrs.href==='../../index.html#assembly-workshop','Return to the card');
});

test('TapTap reading starts with named projects, a complete jump index and an early game image', async () => {
  const {home,taptapPages}=await site();
  const {taptapGames}=await import('../src/taptap-games.mjs');
  const collection=one(home.document,n=>n.attrs.id==='mobile-games','Mobile game collection');
  const expanded=one(collection,n=>n.tag==='details'&&hasClass(n,'work-catalog-toggle'),'Expanded mobile catalog');
  assert.deepEqual(expanded.children.filter(n=>typeof n!=='string').map(n=>n.tag),['summary','div']);
  const defaultGrid=collection.children.find(n=>typeof n!=='string'&&hasClass(n,'ai-game-grid'));
  assert.equal(nodes(defaultGrid,n=>hasClass(n,'ai-game-card')).length,9);
  const desktopCatalog=one(home.document,n=>n.attrs.id==='hub-games','Computer and web games');
  one(desktopCatalog,n=>n.tag==='details'&&'open' in n.attrs,'Computer and web games visible by default');
  const mobileCards=nodes(collection,n=>hasClass(n,'ai-game-card'));
  assert.equal(mobileCards.filter(card=>hasClass(card,'taptap-card')).length,taptapGames.filter(game=>!game.wechatStatus).length);
  for(const card of nodes(collection,n=>hasClass(n,'taptap-card'))) {
    const children=card.children.filter(n=>typeof n!=='string');
    assert.equal(children[0].tag,'header','Project name precedes its screenshot in the reading order');
    assert.ok(nodes(children[0],n=>n.tag==='h4').length===1);
  }
  for(const page of taptapPages) {
    const hero=one(page.document,n=>hasClass(n,'taptap-hero'),'Image-led project introduction');
    assert.equal(nodes(hero,n=>n.tag==='img').length,1,'First game image appears beside the introduction');
    const nav=one(page.document,n=>n.tag==='nav'&&n.attrs['aria-label']==='本页内容','In-page reading navigation');
    const hasWindowsPreview=nodes(page.document,n=>n.attrs.id==='windows-preview').length===1;
    const hasProductionArt=nodes(page.document,n=>n.attrs.id==='production-art').length===1;
    assert.equal(nodes(nav,n=>n.tag==='a').length,4+Number(hasWindowsPreview)+Number(hasProductionArt));
    for(const link of nodes(nav,n=>n.tag==='a'))one(page.document,n=>n.attrs.id===link.attrs.href.slice(1),'Reading section target');
  }
});

test('shared styles and scripts use content versions so cached assets cannot mix releases', async () => {
  const {pages}=await site();
  const names=['legacy.css','site.css','app.js','reading.js'];
  const hash=createHash('sha256');
  for(const name of names)hash.update((await readFile(join(root,'assets',name),'utf8')).replace(/\r\n/g,'\n'));
  const expected=hash.digest('hex').slice(0,12);
  for(const current of pages)for(const name of names) {
    const asset=one(current.document,n=>['link','script'].includes(n.tag)&&new URL(n.attrs.href||n.attrs.src||'','https://site.invalid/').pathname.endsWith('/assets/'+name),name);
    assert.equal(new URL(asset.attrs.href||asset.attrs.src,'https://site.invalid/').searchParams.get('v'),expected,current.path+' '+name);
  }
});

test('homepage independent games retain original screenshots and confirmed two-person attribution', async () => {
  const { home } = await site();
  const selected = one(home.document, node => node.attrs.id === 'selected', 'Personal works');
  const indie = one(selected, node => node.attrs.id === 'indie-games', 'Independent games');
  const contentBlocks = selected.children.filter(node => typeof node !== 'string');
  assert.equal(contentBlocks[1].tag, 'nav', 'Personal works provides category shortcuts');
  assert.equal(indie.parent?.attrs.id,'steam-games');
  assert.deepEqual(nodes(contentBlocks[1],node=>node.tag==='a').map(node=>node.attrs.href),['#mobile-games','#wechat-works','#steam-games','projects/ai-dramas/','#ai-tools']);
  assert.match(textOf(indie), /参与《中国式相亲》期间[^。]*闲暇时间[^。]*一位程序员[^。]*两人团队/u);
  assert.doesNotMatch(textOf(indie), /AI 协作|负责美术|独立完成/u);
  const games = nodes(indie, node => node.tag === 'article');
  assert.equal(games.length, 2);
  const originals = [
    ['舌尖上的魔术师', 'magicar-steam.png', '93a17192e69ff63bb1ddabdfa645d6a9447f16a7d45c01b9cbdceefab3b8db89'],
    ['除灵事务所', 'exorcism-office-steam.png', '846273ca66c5ed0d232756fe430b839da9e45c7d0682566dc3a2b06137b9c9fa'],
  ];
  for (const [index, game] of games.entries()) {
    const [title, filename, hash] = originals[index];
    assert.equal(textOf(one(game, node => node.tag === 'h4', 'Game title')), title);
    const image = one(game, node => node.tag === 'img' && originalSource(node) === `assets/project-design/${filename}`, 'Preserved original game screenshot');
    const link = one(game, node => node.tag === 'a' && node.attrs.href === originalSource(image), 'Original image link');
    assert.equal(originalSource(image), `assets/project-design/${filename}`);
    assert.equal(link.attrs.href, originalSource(image));
    assert.ok(Number(image.attrs.width) > 0 && Number(image.attrs.height) > 0);
    assert.equal(createHash('sha256').update(await readFile(join(root, originalSource(image)))).digest('hex'), hash);
  }
});

test('Steam project cards link to their illustrated case studies and back', async () => {
  const { home } = await site();
  for (const [slug, sections, count] of [
    ['magicar', ['battle', 'cook', 'stall'], 4],
    ['exorcism', ['track', 'boss', 'deck'], 3],
  ]) {
    const card = one(home.document, node => node.attrs.id === 'indie-' + slug, 'Steam project card');
    one(card, node => node.tag === 'a' && node.attrs.href === 'projects/' + slug + '/', 'Case study link');
    const detail = await page('projects/' + slug + '/index.html');
    const main = one(detail.document, node => node.tag === 'main', 'Case study content');
    for (const id of sections) {
      one(main, node => node.tag === 'section' && node.attrs.id === id, 'Gameplay section ' + id);
      one(main, node => node.tag === 'a' && node.attrs.href === '#' + id, 'Gameplay jump ' + id);
    }
    const figures = nodes(main, node => node.tag === 'figure' && hasClass(node, 'project-reference-image'));
    assert.equal(figures.length, count);
    for (const figure of figures) {
      const img = one(figure, node => node.tag === 'img', 'Official screenshot');
      assert.equal(img.attrs.loading, 'lazy');
      assert.ok(img.attrs.srcset && img.attrs.alt);
      one(figure, node => node.tag === 'a' && node.attrs.href === originalSource(img), 'Full screenshot link');
      assert.match(textOf(figure), /Steam 官方商店截图/u);
    }
    assert.ok(nodes(main, node => node.tag === 'a' && node.attrs.href === '../../index.html#indie-' + slug).length);
  }
});

test('Idiom Scholar exposes sourced systems, gameplay and interaction evidence without claiming individual artwork', async () => {
  const { projects, companies } = await site();
  const project = projects.find(value => value.path === 'projects/idiom-scholar/index.html');
  const design = one(project.document, node => node.attrs.id === 'idiom-design', 'Idiom design evidence');
  for (const id of ['idiom-systems', 'idiom-gameplay', 'idiom-interaction', 'idiom-assets']) {
    one(design, node => node.attrs.id === id, `Evidence category ${id}`);
  }
  assert.match(textOf(design), /美术执行由团队相应岗位承担/u);
  assert.match(textOf(design), /不能单独证明[^。]*作者/u);
  assert.match(textOf(design), /不代表[^。]*上线/u);
  assert.match(textOf(design), /填字核心玩法文档说明/u);
  assert.match(textOf(design), /每日挑战系统设计/u);
  assert.match(textOf(design), /新手引导说明/u);
  for (const other of projects.filter(value => value !== project)) {
    assert.equal(nodes(other.document, node => node.attrs.id === 'idiom-design').length, 0, 'Idiom evidence stays with the actual project');
  }
  const images = nodes(design, node => node.tag === 'img');
  assert.ok(images.length >= 6);
  for (const image of images) {
    assert.match(originalSource(image), /assets\/project-design\/idiom-scholar\//u);
    assert.ok(Number(image.attrs.width) > 0 && Number(image.attrs.height) > 0);
    assert.ok(image.attrs.alt?.length > 12);
  }
  const company = companies.find(value => value.path === 'experience/haoteng/index.html');
  const companyEntry = one(company.document, node => hasClass(node, 'idiom-company-entry'), 'Original company evidence section');
  one(companyEntry, node => node.tag === 'a' && node.attrs.href === '../../projects/idiom-scholar/#idiom-design', 'Company evidence entry');
  const summary = await page('projects/idiom-scholar/design-summary/index.html');
  one(summary.document, node => node.attrs.id === 'idiom-design', 'Directly accessible design summary');
  assert.equal(nodes(summary.document, node => node.tag === 'h1').length, 1);
  assert.doesNotMatch(summary.html, /file:\/\/|(?<![a-z0-9])[A-Z]:[\\/]|mailto:|\.docx["']/iu);
  const { idiomAssets } = await import('../src/idiom-design.mjs');
  assert.equal(idiomAssets.length, 6);
  for (const item of idiomAssets) {
    const bytes = await readFile(join(root, 'assets/project-design/idiom-scholar', item.file));
    assert.equal(createHash('sha256').update(bytes).digest('hex'), item.sha256, 'Selected reference retains original pixels');
    assert.equal(bytes.readUInt32BE(16), item.width);
    assert.equal(bytes.readUInt32BE(20), item.height);
    assert.ok(item.source.length > 8);
  }
});

test('four supplied idiom activity documents add scoped visual cases with version and privacy boundaries', async()=>{
  const {projects,companies}=await site();
  const targets=[projects.find(p=>p.path==='projects/idiom-scholar/index.html'),await page('projects/idiom-scholar/design-summary/index.html')];
  for(const target of targets){
    const section=one(target.document,n=>n.attrs.id==='idiom-events','Idiom activity evidence');
    for(const id of ['idiom-judgement','idiom-qixi','idiom-qingming','idiom-dragon']){
      const card=one(section,n=>n.attrs.id===id,'Scoped activity case');
      assert.equal(nodes(card,n=>n.tag==='li').length,3);
      one(card,n=>n.tag==='details','Original large image');
      one(card,n=>n.tag==='a'&&hasClass(n,'design-original'),'Original image entry');
    }
    assert.match(textOf(section),/倒计时.*不一致/u);
    assert.match(textOf(section),/未发现正文.*署名/u);
    assert.match(textOf(section),/不.*上线.*业绩/u);
    assert.doesNotMatch(textOf(section),/10\s*万|100000|DAU|judge\.xlsx|spring\.xlsx|Pain|Nitta/u);
  }
  const company=companies.find(p=>p.path==='experience/haoteng/index.html');
  one(company.document,n=>n.tag==='a'&&n.attrs.href==='../../projects/idiom-scholar/#idiom-events','Company activity entry');
  const {idiomEventAssets}=await import('../src/idiom-events.mjs');
  assert.equal(idiomEventAssets.length,4);
  for(const a of idiomEventAssets){
    const bytes=await readFile(join(root,'assets/project-design/idiom-scholar',a.file));
    assert.equal(createHash('sha256').update(bytes).digest('hex'),a.sha256);
    assert.equal(bytes.readUInt32BE(16),a.width);assert.equal(bytes.readUInt32BE(20),a.height);
  }
  for(const p of projects.filter(p=>p.path!=='projects/idiom-scholar/index.html'))assert.equal(nodes(p.document,n=>n.attrs.id==='idiom-events').length,0);
});

test('Matchmaking prioritizes two reviewed system maps across project, company and summary routes', async () => {
  const { projects, companies } = await site();
  const targets = [projects.find(p => p.path === 'projects/matchmaking-inc/index.html'), companies.find(c => c.path === 'experience/bolang/index.html'), await page('projects/matchmaking-inc/design-summary/index.html')];
  for (const target of targets) {
    const gallery = one(target.document, n => n.attrs.id === 'matchmaking-design', 'System design maps');
    const maps = nodes(gallery, n => n.tag === 'article');
    assert.equal(maps.length, 2);
    assert.match(textOf(gallery), /整体系统结构/u);
    assert.match(textOf(gallery), /玩法循环与资源产出/u);
    assert.match(textOf(gallery), /不代表[^。]*全部上线/u);
    for (const card of maps) {
      const originals = nodes(card, n => n.tag === 'a' && hasClass(n, 'design-original'));
      assert.equal(originals.length, 1);
      const image = nodes(card, n => n.tag === 'img')[0];
      assert.equal(originals[0].attrs.href, originalSource(image));
      one(card, n => n.tag === 'details', 'Native large map disclosure');
    }
  }
  for (const other of projects.filter(p => p.path !== 'projects/matchmaking-inc/index.html')) assert.equal(nodes(other.document, n => n.attrs.id === 'matchmaking-design').length, 0);
  const { matchmakingMaps } = await import('../src/matchmaking-design.mjs');
  for (const item of matchmakingMaps) {
    const bytes = await readFile(join(root,'assets/project-design/matchmaking-inc',item.file));
    assert.equal(createHash('sha256').update(bytes).digest('hex'),item.sha256);
    assert.equal(bytes.readUInt32BE(16),item.width);
    assert.equal(bytes.readUInt32BE(20),item.height);
  }
});

test('Matchmaking details show sourced gameplay and scene visuals with full-size links', async () => {
  const {projects, companies}=await site();
  const project=projects.find(p=>p.path==='projects/matchmaking-inc/index.html');
  const gallery=one(project.document,n=>n.attrs.id==='matchmaking-showcase','Core visuals');
  const groups=nodes(gallery,n=>hasClass(n,'matchmaking-visual-group'));
  assert.deepEqual(groups.map(group=>nodes(group,n=>n.tag==='figure').length),[4,3,2,2]);
  assert.match(textOf(gallery),/Steam 官方商店截图/u);
  assert.match(textOf(gallery),/团队界面效果图 · 设计阶段/u);
  assert.match(textOf(gallery),/中心公园 · 白天.*中心公园 · 夜晚/u);
  for (const figure of nodes(gallery,n=>n.tag==='figure')) {
    const image=one(figure,n=>n.tag==='img','Landscape or design image');
    const original=one(figure,n=>n.tag==='a','Full-size image');
    assert.equal(original.attrs.href,originalSource(image));
    assert.match(original.attrs.href,/^\.\.\/\.\.\/assets\/project-design\/matchmaking-inc\/[a-z-]+\.webp$/u);
    assert.ok(Number(image.attrs.width)>0&&Number(image.attrs.height)>0);
  }
  for (const detail of [...companies,...projects.filter(p=>p!==project)]) {
    assert.equal(nodes(detail.document,n=>n.attrs.id==='matchmaking-showcase').length,0);
  }
});

test('My Town has curated evidence, summary and company entry without leaking shared duties or internal records', async () => {
  const {projects,companies}=await site();
  const project=projects.find(p=>p.path==='projects/my-town/index.html');
  const gallery=one(project.document,n=>n.attrs.id==='town-design','Town design evidence');
  assert.equal(nodes(gallery,n=>n.tag==='article').length,7);
  assert.match(textOf(gallery),/中断/u);
  assert.match(textOf(gallery),/不代表[^。]*上线/u);
  assert.match(textOf(gallery),/团队/u);
  assert.doesNotMatch(textOf(gallery),/张维|密码|独立完成所有/u);
  const summary=await page('projects/my-town/design-summary/index.html');
  one(summary.document,n=>n.attrs.id==='town-design','Town summary');
  const company=companies.find(c=>c.path==='experience/muyou/index.html');
  const companyEntry=one(company.document,n=>hasClass(n,'idiom-company-entry')&&n.attrs['aria-labelledby']==='town-company-title','Original town company evidence section');
  one(companyEntry,n=>n.tag==='a'&&n.attrs.href==='../../projects/my-town/#town-design','Town company entry');
  for(const other of projects.filter(p=>p!==project))assert.equal(nodes(other.document,n=>n.attrs.id==='town-design').length,0);
  const {townMaps}=await import('../src/town-design.mjs');
  assert.equal(townMaps.length,4);
  assert.ok(townMaps.some(item=>item.id==='town-shop-supply'));
  for(const item of townMaps){
    const bytes=await readFile(join(root,'assets/project-design/my-town',item.file));
    assert.equal(createHash('sha256').update(bytes).digest('hex'),item.sha256);
    const img=one(gallery,n=>n.tag==='img'&&originalSource(n).endsWith(item.file)&&n.parent?.tag==='a','Town original image');
    assert.equal(Number(img.attrs.width),item.width);assert.equal(Number(img.attrs.height),item.height);
  }
});

test('Beta authored evidence connects Wordvillas, company and summary with explicit document and art attribution', async()=>{
  const {projects,companies}=await site();
  const targets=[projects.find(p=>p.path==='projects/word-villas/index.html'),companies.find(c=>c.path==='experience/beta/index.html')];
  for(const target of targets){
    const design=one(target.document,n=>n.attrs.id==='beta-design','Beta design evidence');
    assert.equal(nodes(design,n=>n.tag==='article'&&hasClass(n,'matchmaking-map')).length,4);
    assert.match(textOf(design),/文档撰写人：吴天昊/u);
    assert.match(textOf(design),/未领奖/u);
    assert.match(textOf(design),/重玩/u);
    assert.match(textOf(design),/每日任务/u);
    assert.match(textOf(design),/美术[^。]*团队/u);
    assert.match(textOf(design),/设计目标[^。]*业绩/u);
    one(design,n=>n.tag==='a'&&n.attrs.href==='../../projects/word-villas/design-summary/','Beta summary entry');
  }
  const summary=await page('projects/word-villas/design-summary/index.html');
  one(summary.document,n=>n.attrs.id==='beta-design','Beta summary evidence');
  for(const other of projects.filter(p=>p.path!=='projects/word-villas/index.html'))assert.equal(nodes(other.document,n=>n.attrs.id==='beta-design').length,0);
  const {betaAssets,betaDocuments}=await import('../src/beta-design.mjs');
  assert.equal(betaAssets.length,6);assert.equal(betaDocuments.length,3);
  for(const doc of betaDocuments){assert.equal(doc.author,'吴天昊');assert.equal(doc.signature,'文档撰写人：吴天昊');}
  for(const item of betaAssets){const bytes=await readFile(join(root,'assets/project-design/word-villas',item.file));assert.equal(createHash('sha256').update(bytes).digest('hex'),item.sha256);assert.equal(bytes.readUInt32BE(16),item.width);assert.equal(bytes.readUInt32BE(20),item.height);assert.ok(item.source.length>10);}
});

test('Bolang supplements connect both projects without replacing existing evidence or claiming team execution', async()=>{
  const {projects,companies}=await site();
  const company=companies.find(p=>p.path==='experience/bolang/index.html');
  for(const [slug,id,count] of [['matchmaking-inc','matchmaking-supplement',4],['vanity-fair','vanity-design',6]]){
    for(const target of [projects.find(p=>p.path===`projects/${slug}/index.html`),company,await page(`projects/${slug}/design-summary/index.html`)]){
      const section=one(target.document,n=>n.attrs.id===id,'Bolang curated evidence');
      assert.equal(nodes(section,n=>n.tag==='article'&&hasClass(n,'matchmaking-map')).length,count);
      assert.match(textOf(section),/团队/u);assert.match(textOf(section),/历史/u);
      assert.doesNotMatch(textOf(section),/独立完成所有|实际提升|@/u);
      for(const article of nodes(section,n=>n.tag==='article')){
        if(!nodes(article,n=>n.tag==='img').length)continue;
        one(article,n=>n.tag==='details','Native enlarged reading');
        one(article,n=>n.tag==='a'&&hasClass(n,'design-original'),'Original image entry');
      }
    }
    for(const other of projects.filter(p=>p.path!==`projects/${slug}/index.html`))assert.equal(nodes(other.document,n=>n.attrs.id===id).length,0);
  }
  const match=projects.find(p=>p.path==='projects/matchmaking-inc/index.html');
  one(match.document,n=>n.attrs.id==='matchmaking-design','Preserve two system maps');
  const matchText=textOf(one(match.document,n=>n.attrs.id==='matchmaking-supplement','Match source and versions'));
  assert.match(matchText,/修改人[^。]*吴天昊/u);assert.match(matchText,/创建[^。]*其他/u);assert.match(matchText,/早期[^。]*版本/u);
  const vanityText=textOf(one(projects.find(p=>p.path==='projects/vanity-fair/index.html').document,n=>n.attrs.id==='vanity-design','Vanity source scope'));
  assert.match(vanityText,/未署名/u);assert.match(vanityText,/待定/u);assert.match(vanityText,/贴图[^。]*完整界面/u);
  assert.match(vanityText,/全部系统界面功能/u);assert.match(vanityText,/绘制与摆放/u);
  assert.match(vanityText,/参与.*分支.*线路/u);assert.match(vanityText,/数值奖励.*设计与配置/u);
  assert.match(vanityText,/不包含剧本撰写或剧情创作/u);
  const vanityWork=textOf(one(projects.find(p=>p.path==='projects/vanity-fair/index.html').document,n=>n.attrs.id==='work-value','Confirmed Vanity responsibilities'));
  assert.match(vanityWork,/全部系统界面功能/u);assert.match(vanityWork,/绘制与摆放/u);assert.match(vanityWork,/数值奖励/u);
  assert.doesNotMatch(vanityWork,/只.*需求背景|仅.*项目背景/u);
  const {bolangAssets}=await import('../src/bolang-design.mjs');assert.equal(bolangAssets.length,10);
  for(const a of bolangAssets){
    const b=await readFile(join(root,'assets/project-design',a.project,a.file));
    assert.equal(createHash('sha256').update(b).digest('hex'),a.sha256);
    const losslessSize=b.toString('ascii',12,16)==='VP8L' ? b.readUInt32LE(21) : null;
    const dimensions=losslessSize!==null
      ? [(losslessSize&0x3fff)+1,((losslessSize>>>14)&0x3fff)+1]
      : a.file.endsWith('.webp')
      ? [b.readUInt16LE(26)&0x3fff,b.readUInt16LE(28)&0x3fff]
      : [b.readUInt32BE(16),b.readUInt32BE(20)];
    assert.deepEqual(dimensions,[a.width,a.height]);
    assert.ok(a.source.length>10);
  }
});

test('PC responsibility diagrams never reuse overlapping node positions', async()=>{
  const {content}=await site();
  for(const job of content.jobs.filter(j=>j.layout==='workbench'))for(const slug of [job.slug,...job.projects.map(p=>p.slug)]){
    const document=parseHtml(await readFile(join(root,`assets/diagrams/${slug}.svg`),'utf8'));
    const rects=nodes(document,n=>n.tag==='rect'&&n.parent?.tag==='g');
    for(let i=0;i<rects.length;i++)for(let j=i+1;j<rects.length;j++){
      const a=rects[i].attrs,b=rects[j].attrs;
      const width=Math.min(+a.x + +a.width,+b.x + +b.width)-Math.max(+a.x,+b.x);
      const height=Math.min(+a.y + +a.height,+b.y + +b.height)-Math.max(+a.y,+b.y);
      assert.ok(width<=0||height<=0,`${slug}: node ${i+1} overlaps ${j+1}`);
    }
  }
});

test('Hero evidence separates documented contributions from team context across all three entries', async()=>{
  const {projects,companies}=await site();
  const targets=[projects.find(p=>p.path==='projects/crisis-dawn/index.html'),companies.find(c=>c.path==='experience/hero-games/index.html'),await page('projects/crisis-dawn/design-summary/index.html')];
  for(const target of targets){
    const section=one(target.document,n=>n.attrs.id==='hero-design','Hero selected design evidence');
    assert.equal(nodes(section,n=>n.tag==='article'&&hasClass(n,'matchmaking-map')).length,9);
    assert.match(textOf(section),/数值显示/u);assert.match(textOf(section),/吴天昊/u);
    for(const id of ['hero-red-dots','hero-map-ue','hero-ranking'])one(section,n=>n.attrs.id===id&&n.attrs['data-evidence-basis']==='authored',id);
    assert.match(textOf(section),/2026 年 3 月创建/u);assert.doesNotMatch(textOf(section),/早于已确认任期/u);
    assert.match(textOf(section),/其他成员|团队/u);assert.match(textOf(section),/不.*全部.*上线/u);
    assert.equal(nodes(section,n=>n.attrs.id==='hero-delivery').length,1);
    assert.doesNotMatch(section.raw||textOf(section),/留存提升\d|全部由我|独立完成所有/u);
    assert.equal(nodes(section,n=>n.tag==='img'&&/assets\/project-design\/crisis-dawn\//u.test(originalSource(n))).length,10);
  }
  for(const other of projects.filter(p=>p.path!=='projects/crisis-dawn/index.html'))assert.equal(nodes(other.document,n=>n.attrs.id==='hero-design').length,0);
  const {heroAssets}=await import('../src/hero-design.mjs');assert.equal(heroAssets.length,5);
  for(const asset of heroAssets){const bytes=await readFile(join(root,'assets/project-design/crisis-dawn',asset.file));assert.equal(createHash('sha256').update(bytes).digest('hex'),asset.sha256);assert.ok(asset.width>0&&asset.height>0&&asset.source.length>10);}
});

test('official Steam context stays separate from personal contribution and links to the four supplied products', async()=>{
  const {home,projects}=await site();
  const indie=one(home.document,n=>n.attrs.id==='indie-games','Indie area');
  assert.match(textOf(indie),/闲暇时间.*一位程序员.*两人团队/u);
  for(const [title,id] of [['舌尖上的魔术师','2904420'],['除灵事务所','3408380']]){
    const card=one(indie,n=>n.tag==='article'&&textOf(n).includes(title),'Indie product');
    const contribution=one(card,n=>hasClass(n,'indie-contribution'),'Confirmed personal contribution');
    assert.match(textOf(contribution),/我的分工.*全部策划内容.*关卡设计.*数值设计.*策划文档.*UI\/UE 界面设计/u);
    assert.doesNotMatch(textOf(contribution),/程序开发|美术制作|全部独立完成/u);
    one(card,n=>n.tag==='a'&&n.attrs.href===`https://store.steampowered.com/app/${id}/?l=schinese`,'Official store entry');
    assert.match(textOf(card),/玩法简介依据官方 Steam 页面/u);
    one(card,n=>n.tag==='a'&&/assets\/project-design\/.*-steam\.png/u.test(n.attrs.href),'Preserved original screenshot');
  }
  for(const [slug,id] of [['matchmaking-inc','2103130'],['vanity-fair','2758000']]){
    const target=projects.find(p=>p.path===`projects/${slug}/index.html`);
    const context=one(target.document,n=>hasClass(n,'official-product-context'),'Official product context');
    assert.match(textOf(context),/官方产品背景/u);
    one(context,n=>n.tag==='a'&&n.attrs.href===`https://store.steampowered.com/app/${id}/?l=schinese`,'Correct official source');
    assert.doesNotMatch(textOf(context),/我负责|独立完成/u);
    one(target.document,n=>n.attrs.id==='work-value','Preserved personal work');
    assert.ok(target.html.indexOf('id="work-value"')<target.html.indexOf('class="official-product-context"'));
  }
});

test('Train evidence replaces the misattributed Goose proposal and preserves version and ownership boundaries', async()=>{
  const {projects,companies}=await site();
  const targets=[projects.find(p=>p.path==='projects/train-king/index.html'),companies.find(c=>c.path==='experience/haoteng/index.html'),await page('projects/train-king/design-summary/index.html')];
  for(const target of targets){
    const section=one(target.document,n=>n.attrs.id==='train-design','Train project evidence');
    assert.match(textOf(section),/未发现明确个人署名/u);
    assert.match(textOf(section),/Train/u);assert.match(textOf(section),/团队/u);
    assert.equal(nodes(section,n=>n.tag==='article'&&hasClass(n,'matchmaking-map')).length,6);
    assert.equal(nodes(section,n=>n.tag==='details').length,5);
    assert.equal(nodes(section,n=>n.tag==='a'&&hasClass(n,'design-original')).length,5);
    if(target.path!=='experience/haoteng/index.html'){
      assert.equal(nodes(target.document,n=>n.attrs.id==='goose-design').length,0);
      assert.doesNotMatch(target.html,/超级铲屎官|#goose-|train-king\/(system-map|economy-cycle|social-flow|home-proposal)/u);
    }
    assert.match(textOf(section),/存在差异/u);assert.match(textOf(section),/设计目标/u);
    assert.doesNotMatch(textOf(section),/独立完成所有|留存提升|程序实现由我/u);
  }
  const train=targets[0];assert.equal(one(train.document,n=>n.attrs.id==='work-value','Document-supported work').attrs['data-work-basis'],'document');
  for(const other of projects.filter(p=>p.path!=='projects/train-king/index.html'))assert.equal(nodes(other.document,n=>n.attrs.id==='train-design').length,0);
  const {trainAssets}=await import('../src/train-design.mjs');assert.equal(trainAssets.length,5);
  const hashes=['49883c9f976b048d64cbaed792598760176b41b1dc711865c25015ad6f7759de','4f0848f7a1ab11770980f31afa496bc30274e35044c5d7b43201e973da42c44f','0daafd3f140073e95c69c2d71a3450125bb082419085880ae5fa93234f03c7bd','b32ed33895e384369948499e115108295139fa71a3b9291c438307dfd2092379','9d4d005daf35bf01a87dfcd862f65b300df6d5116e7526cbf9b5cf037de2b639'];
  for(const [i,asset] of trainAssets.entries()){const bytes=await readFile(join(root,'assets/project-design/train-king',asset.file));assert.equal(createHash('sha256').update(bytes).digest('hex'),hashes[i]);assert.ok(asset.width>0&&asset.height>0);}
});

test('Goose evidence belongs to Versatile Dog, not Train, and retains reviewed originals and historical naming', async()=>{
  const {projects,companies}=await site();
  const dog=projects.find(p=>p.path==='projects/versatile-dog/index.html');
  const targets=[dog,companies.find(c=>c.path==='experience/haoteng/index.html'),await page('projects/versatile-dog/design-summary/index.html')];
  for(const target of targets){
    const section=one(target.document,n=>n.attrs.id==='goose-design','Dog design evidence');
    assert.match(textOf(section),/百变汪星人/u);assert.match(textOf(section),/超级铲屎官/u);assert.match(textOf(section),/策划：吴天昊/u);
    assert.match(textOf(section),/最终上线名称/u);assert.match(textOf(section),/历史方案/u);
    assert.equal(nodes(section,n=>n.tag==='article').length,4);
    assert.equal(nodes(section,n=>n.tag==='details').length,4);
    assert.equal(nodes(section,n=>n.tag==='a'&&hasClass(n,'design-original')).length,4);
    assert.doesNotMatch(textOf(section),/归入“谁是火车王”|独立完成所有|留存提升/u);
    for(const img of nodes(section,n=>n.tag==='img'))assert.match(originalSource(img),/project-design\/versatile-dog\//u);
  }
  for(const other of projects.filter(p=>p.path!==dog.path))assert.equal(nodes(other.document,n=>n.attrs.id==='goose-design').length,0);
  const {gooseAssets}=await import('../src/goose-design.mjs');
  for(const a of gooseAssets){const bytes=await readFile(join(root,'assets/project-design/versatile-dog',a.file));assert.equal(createHash('sha256').update(bytes).digest('hex'),a.sha256);}
  assert.equal(one(dog.document,n=>n.attrs.id==='work-value','Evidence-supported work').attrs['data-work-basis'],'document');
});

test('Train and Goose publish separate reviewed interface galleries with design context',async()=>{
  const {projects}=await site();
  const {trainUiViews}=await import('../src/train-design.mjs');
  const {gooseUiViews}=await import('../src/goose-design.mjs');
  for(const [slug,id,views] of [['train-king','train-ui',trainUiViews],['versatile-dog','goose-ui',gooseUiViews]]){
    const project=projects.find(p=>p.path===`projects/${slug}/index.html`);
    const gallery=one(project.document,n=>n.attrs.id===id,'Project interface gallery');
    assert.ok(views.length>=3,slug);
    assert.match(textOf(gallery),/历史界面/u);
    assert.match(views[0].title,/主界面/u);
    one(project.document,n=>n.tag==='a'&&n.attrs.href==='#'+id,'Interface shortcut');
    for(const view of views){
      const rootPath=`assets/project-design/${slug}/${view.file}`;
      const image=one(gallery,n=>n.tag==='img'&&originalSource(n)==='../../'+rootPath,view.file);
      assert.equal(image.attrs.alt,view.alt);
      assert.equal(Number(image.attrs.width),view.width);
      assert.equal(Number(image.attrs.height),view.height);
      one(gallery,n=>n.tag==='a'&&n.attrs.href==='../../'+rootPath,'Open the reviewed image');
      assert.match(textOf(gallery),/界面/u);
      assert.equal(createHash('sha256').update(await readFile(join(root,rootPath))).digest('hex'),view.sha256);
    }
    for(const other of projects.filter(p=>p.path!==project.path)){
      assert.equal(nodes(other.document,n=>n.attrs.id===id).length,0);
    }
  }
  const manifest=JSON.parse(await readFile(join(root,'assets/optimized/manifest.json'),'utf8'));
  for(const slug of ['train-king','versatile-dog']){
    for(const name of ['home-proposal.png','social-flow.jpeg']){
      const retired=`assets/project-design/${slug}/${name}`;
      assert.ok(!manifest.images[retired],retired);
      await assert.rejects(stat(join(root,retired)),{code:'ENOENT'});
    }
  }
});

test('home prioritizes three confirmed career cases before the full timeline', async()=>{
  const {home}=await site();
  const section=one(home.document,n=>n.attrs.id==='career-cases','Featured career cases');
  const cards=nodes(section,n=>n.tag==='article');
  assert.deepEqual(cards.map(c=>one(c,n=>n.tag==='h3','Case heading').children.join('')),['成语小秀才','Wordvillas','中国式相亲']);
  assert.ok(home.html.indexOf('id="career-cases"')<home.html.indexOf('id="producer-skills"'));
  assert.ok(home.html.indexOf('id="career-cases"')<home.html.indexOf('id="experience"'));
  assert.match(textOf(section),/唯一策划/u);assert.match(textOf(section),/分支剧情.*上线/u);
  assert.match(textOf(section),/系统框架.*剧情大纲/u);
  for(const card of cards){one(card,n=>n.tag==='img','Real project evidence');one(card,n=>n.tag==='a'&&/^projects\/[\w-]+\/$/u.test(n.attrs.href),'Project entry');}
});

test('home publishes three landscape covers and seven linked gallery images', async()=>{
  const {home}=await site();
  const featured=one(home.document,n=>n.attrs.id==='career-cases','Featured career cases');
  const gallery=one(home.document,n=>n.attrs.id==='project-gallery','More projects');
  const images=nodes(featured,n=>n.tag==='img');
  assert.deepEqual(images.map(originalSource),[
    'assets/project-design/idiom-scholar/promotional-cover.png',
    'assets/project-design/home-showcase/wordvillas.webp',
    'assets/project-design/home-showcase/matchmaking.webp'
  ]);
  const galleryLinks=nodes(gallery,n=>n.tag==='a');
  assert.deepEqual(galleryLinks.map(n=>n.attrs.href),[
    'projects/sheep-match/','projects/my-town/','projects/zuoyaoji-x/','projects/vanity-fair/',
    'projects/magicar/','projects/exorcism/','projects/crisis-dawn/'
  ]);
  assert.equal(nodes(gallery,n=>n.tag==='p'||n.tag==='article').length,0);
  for(const link of galleryLinks){
    assert.ok(link.attrs['aria-label']);
    one(link,n=>hasClass(n,'project-gallery-label')&&textOf(n).length>2,'Visible project title');
    images.push(one(link,n=>n.tag==='img','Project gallery image'));
  }
  for(const img of images){
    assert.ok(Number(img.attrs.width)>Number(img.attrs.height));
    assert.ok(img.attrs.alt);
    assert.ok((await stat(join(root,originalSource(img)))).size>10000);
  }
  assert.match(one(gallery,n=>n.attrs.src?.endsWith('/my-town.webp'),'Reviewed Town showcase').attrs.alt,/界面效果/u);
});

test('planning skills links use the same label and destination throughout the site', async()=>{
  const {home,pages}=await site();
  const tree=one(home.document,n=>n.attrs.id==='producer-skills','Producer skill tree');
  assert.equal(textOf(one(tree,n=>n.tag==='h2','Skills heading')),'策划技能点');
  assert.deepEqual(nodes(tree,n=>n.tag==='h3').map(textOf),['策划设计','玩家体验','研发交付']);
  assert.equal(nodes(tree,n=>n.tag==='a').length,6);
  const intro=one(home.document,n=>hasClass(n,'home-intro'),'Homepage intro');
  const header=one(home.document,n=>hasClass(n,'site-header'),'Homepage header');
  for(const block of [intro,header])assert.equal(nodes(block,n=>n.attrs.href?.endsWith('#taptap-games')).length,0);
  assert.equal(nodes(home.document,n=>n.attrs.id==='taptap-games').length,1);
  for(const page of pages) {
    const navigation=one(page.document,n=>hasClass(n,'site-header'),'Site header');
    one(navigation,n=>n.tag==='a'&&n.attrs.href?.endsWith('#producer-skills')&&textOf(n)==='策划技能点','Unified skills navigation');
  }
});

test('current project presents personal contributions before the gameplay media', async()=>{
  const {projects}=await site();
  const sheep=projects.find(p=>p.path==='projects/sheep-match/index.html');
  const brief=one(sheep.document,n=>n.attrs.id==='project-contributions','Contribution brief');
  assert.deepEqual(nodes(brief,n=>n.tag==='strong').map(textOf),['玩法与系统设计','团队协作与交付','体验反馈与迭代']);
  assert.ok(sheep.html.indexOf('id="project-contributions"')<sheep.html.indexOf('id="sheep-playtest"'));
});

test('visual reading enhancement loads on every page and retains no-script evidence', async()=>{
  const {pages,home}=await site();
  for(const p of pages){
    const script=one(p.document,n=>n.tag==='script'&&new URL(n.attrs.src,'https://site.invalid/').pathname.endsWith('/reading.js'),'Reading interactions');
    assert.ok('defer' in script.attrs);
  }
  const js=await readFile(join(root,'assets/reading.js'),'utf8');
  for(const token of ['prefers-reduced-motion','hashchange','ArrowRight','showModal','IntersectionObserver'])assert.ok(js.includes(token));
  assert.doesNotMatch(js,/setInterval\s*\(/u);
  const css=await readFile(join(root,'assets/site.css'),'utf8');
  assert.match(css,/reading-gallery/u);assert.match(css,/company-evidence-fold/u);
});

test('independent games lead with official publicity while keeping original store screenshots', async()=>{
  const {home}=await site();
  for(const file of ['magicar','exorcism']){
    const img=one(home.document,n=>n.tag==='img'&&originalSource(n)===`assets/project-design/indie/${file}-publicity.jpg`,'Official indie cover');
    assert.equal(img.attrs.width,'460');assert.equal(img.attrs.height,'215');assert.match(img.attrs.alt,/官方.*宣传/u);
  }
});

test('new confirmations distinguish shipped contributions from qualitative outcomes', async()=>{
  const {projects,companies}=await site();
  const word=projects.find(p=>p.path==='projects/word-villas/index.html');
  const work=one(word.document,n=>n.attrs.id==='work-value','Word contribution');
  assert.match(textOf(work),/投骰子/u);assert.match(textOf(work),/开发测试.*上线/u);
  assert.match(textOf(work),/收入.*提升/u);assert.match(textOf(work),/核心用户留存.*道具付费/u);
  assert.match(textOf(work),/本人确认.*定性/u);assert.doesNotMatch(textOf(work),/提升\s*\d+%/u);
  const idiom=projects.find(p=>p.path==='projects/idiom-scholar/index.html');
  assert.match(textOf(one(idiom.document,n=>n.attrs.id==='work-value','Idiom contribution')),/唯一策划.*主导/u);
  const match=projects.find(p=>p.path==='projects/matchmaking-inc/index.html');
  assert.match(textOf(one(match.document,n=>n.attrs.id==='work-value','Match contribution')),/所有系统.*框架.*落地/u);
  assert.match(textOf(match.document),/循环图与上线版本基本一致/u);
  const beta=companies.find(c=>c.path==='experience/beta/index.html');
  assert.match(textOf(beta.document),/约百人.*协作/u);assert.match(textOf(beta.document),/排期.*任务拆分.*验收/u);
  assert.doesNotMatch(textOf(beta.document),/管理百人/u);
});

test('reviewed Moqups excerpts keep their project, attribution and readable originals', async()=>{
  const {projects,companies}=await site();
  const word=projects.find(p=>p.path==='projects/word-villas/index.html');
  const section=one(word.document,n=>n.attrs.id==='word-design-excerpts','Moqups excerpts');
  assert.equal(nodes(section,n=>n.tag==='article').length,4);
  assert.match(textOf(section),/Moqups/u);assert.match(textOf(section),/团队美术/u);assert.match(textOf(section),/原型.*最终/u);
  for(const article of nodes(section,n=>n.tag==='article')){one(article,n=>n.tag==='details','Large image');one(article,n=>hasClass(n,'design-original'),'Original entry');}
  for(const other of projects.filter(p=>p!==word))assert.equal(nodes(other.document,n=>n.attrs.id==='word-design-excerpts').length,0);
  const company=companies.find(c=>c.path==='experience/beta/index.html');
  one(company.document,n=>n.tag==='a'&&n.attrs.href==='../../projects/word-villas/#word-design-excerpts','Company entry');
  const {wordExcerpts}=await import('../src/word-excerpts.mjs');
  for(const asset of wordExcerpts){const bytes=await readFile(join(root,'assets/project-design/word-villas',asset.file));assert.equal(createHash('sha256').update(bytes).digest('hex'),asset.sha256);}
  assert.doesNotMatch(section.raw||textOf(section),/192\.168\.|docs\.google|app\.moqups\.com/u);
});

test('exorcism retrospective adds scoped planning evidence without claiming all proposals shipped', async () => {
  const {home}=await site();
  const section=one(home.document,n=>n.attrs.id==='exorcism-planning','Exorcism planning retrospective');
  assert.equal(section.tag,'details');
  assert.equal(nodes(section,n=>n.tag==='li').length,5);
  for(const term of ['祖玛','卡牌','部位','数值','UI/UE','单局','交接'])assert.ok(textOf(section).includes(term),term);
  assert.match(textOf(section),/AI.*整理/u);
  assert.match(textOf(section),/开发阶段的策划案例/u);
  assert.doesNotMatch(textOf(section),/已全部上线|全部完成上线/u);
  assert.match(textOf(section),/程序.*合作者/u);
  assert.doesNotMatch(textOf(section),/790|1968|0\.2|feishu\.cn|UniREST|结算金额|全部由我完成/u);
  assert.ok(home.html.indexOf('id="exorcism-planning"')>home.html.indexOf('<h4>除灵事务所</h4>'));
  const card=one(home.document,n=>n.tag==='article'&&hasClass(n,'indie-project')&&textOf(n).includes('除灵事务所'),'Exorcism card');
  one(card,n=>n.tag==='a'&&n.attrs.href==='https://store.steampowered.com/app/3408380/?l=schinese','Preserved store entry');
});

test('Sheep supplied evidence separates design, release scope and personal ownership', async () => {
      const {projects,companies}=await site();
      const project=projects.find(p=>p.path==='projects/sheep-match/index.html');
      assert.equal(nodes(project.document,n=>n.attrs.id==='project-design').length,0);
      const section=one(project.document,n=>n.attrs.id==='sheep-evidence','Public responsibilities');
      assert.equal(nodes(section,n=>n.tag==='article').length,3);
      assert.equal(nodes(section,n=>n.tag==='img').length,0);
      assert.doesNotMatch(project.html,/次日留存|人均挑战次数|哈希|交易市场|lucky-items-flow|board-no-pair|login-flow|collection-interface-flow/u);
      const company=companies.find(c=>c.path==='experience/jianyou/index.html');
      one(company.document,n=>n.tag==='a'&&n.attrs.href==='../../projects/sheep-match/#sheep-product-case','Company responsibilities entry');
    });

test('browser artifacts stay private and the publish tree has no PDF files', async () => {
  const ignore = await readFile(join(root, '.gitignore'), 'utf8');
  assert.match(ignore, /(?:^|\n)\/?artifacts\/(?:\r?\n|$)/u, 'Screenshots and reports must be ignored');
  async function check(directory) {
    for (const entry of await readdir(directory, { withFileTypes: true })) {
      if (['.git', 'node_modules', 'artifacts'].includes(entry.name)) continue;
      const path = join(directory, entry.name);
      assert.doesNotMatch(entry.name, /\.pdf$/iu, `Raw/private PDF in public tree: ${relative(root, path)}`);
      if (entry.isDirectory()) await check(path);
    }
  }
  await check(root);
});


test('every responsive preview candidate exists and retains the reviewed original identity',async()=>{
  const {pages}=await site();
  const manifest=JSON.parse(await readFile(join(root,'assets/optimized/manifest.json'),'utf8'));
  Object.assign(manifest.images,JSON.parse(await readFile(join(root,'assets/portfolio-media/manifest.json'),'utf8')).images);
  let previews=0;
  for(const current of pages)for(const img of nodes(current.document,n=>n.tag==='img'&&n.attrs['data-original-src'])) {
    previews++;
    const original=routeFor(img.attrs['data-original-src'],current.path).path;
    const entry=manifest.images[original];
    assert.ok(entry?.variants.length,original);
    assert.ok(Number(img.attrs.width)>0&&Number(img.attrs.height)>0&&img.attrs.alt);
    let lastWidth=0;
    for(const candidate of img.attrs.srcset.split(', ')) {
      const [url,descriptor]=candidate.split(' ');
      const file=routeFor(url,current.path).path;
      const width=Number(descriptor.slice(0,-1));
      assert.ok(width>lastWidth&&width<=entry.width,candidate);
      lastWidth=width;
      const source=file===original?entry:entry.variants.find(v=>v.src===file);
      assert.equal(width,source?.width,candidate);
      assert.equal((await stat(join(root,file))).size,source.bytes);
    }
    assert.equal(lastWidth,entry.width,original);
    assert.ok(entry.variants.some(v=>v.src===routeFor(img.attrs.src,current.path).path));
    assert.equal(img.attrs.decoding,'async');
  }
  assert.ok(previews>100,'Shared processing covers all page types');
});


test('chapter navigation accessible names include their visible chapter number',async()=>{
  const {home}=await site();
  const rail=one(home.document,n=>hasClass(n,'chapter-rail'),'Chapter navigation');
  for(const link of nodes(rail,n=>n.tag==='a')) {
    const visible=link.children.filter(n=>typeof n==='string').join('').trim();
    assert.ok(link.attrs['aria-label'].includes(visible),`Accessible name includes ${visible}`);
  }
});

test('the shared search index covers all four collections with working destinations', async () => {
  const {home, projectRecords, companies} = await site();
  const {buildSearchIndex,skillCount,personalEntries} = await import('../src/discovery.mjs');
  const rows = JSON.parse(await readFile(join(root,'assets/search-index.json'),'utf8'));
  assert.deepEqual(rows, buildSearchIndex(home.html));
  const counts = {'工作经历':companies.length,'职业项目':projectRecords.length,'个人作品':personalEntries(home.html).length,'Skill':skillCount};
  assert.equal(counts.个人作品,59);
  const stories=rows.filter(row=>row.group==='个人作品'&&row.detail==='AI互动剧');
  assert.deepEqual(stories.map(row=>[row.name,row.link]),dramas.map(d=>[d.title,`projects/${d.slug}/`]));
  for (const [group,n] of Object.entries(counts)) {
    assert.ok(n > 0);
    assert.equal(rows.filter(row => row.group === group).length,n,group);
  }
  for (const row of rows) {
    const route = routeFor(row.link,home.path);
    assert.ok((await stat(join(root,route.path))).isFile(),row.name);
    if (row.group === 'Skill') {
      assert.match(route.hash,/^[\w-]+$/);
      assert.ok((await stat(join(root,'skills/library/notes',route.hash+'.md'))).size > 0,row.name);
    } else if (route.hash) {
      assert.ok(home.html.includes('id="'+route.hash+'"'),row.name);
    }
  }
});

test('share cards use real portfolio files and the employer covers are distinct', async () => {
  const {pages,home,companies} = await site();
  const cover = doc => doc.html.match(/property="og:image" content="([^"]+)"/)?.[1];
  assert.match(cover(home),/\/assets\/resume-share\.jpg$/);
  assert.equal(new Set(companies.map(cover)).size,companies.length);
  for (const doc of pages) {
    const link = cover(doc);
    assert.ok(link,doc.path);
    assert.equal(new URL(link).origin,new URL(process.env.PORTFOLIO_PUBLIC_URL || 'https://wthpein010-dev.github.io/game-producer-portfolio/').origin,doc.path);
    const path = decodeURIComponent(new URL(link).pathname);
    assert.ok(path.includes('/assets/'),doc.path);
    assert.ok((await stat(join(root,path.slice(path.indexOf('/assets/')+1)))).size > 0,doc.path);
  }
});
