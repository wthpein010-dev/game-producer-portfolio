import {buildSearchIndex} from '../src/discovery.mjs';
import {materialCases,materialDiagram} from '../src/material-cases.mjs';
import {mkdir,readFile,writeFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
import {jobs} from '../src/content.mjs';
import {validateImageManifest} from '../src/responsive-images.mjs';
import {renderHome,renderDetail,renderDiagram,renderPublicNote,renderMaterialNote} from '../src/render.mjs';
import {sheepNotes,renderSheepNoteDiagram} from '../src/sheep-notes.mjs';
import {renderIdiomSummary,renderTownSummary,renderBetaSummary,renderZuoyaoSummary} from '../src/render.mjs';
import {taptapGames} from '../src/taptap-games.mjs';
import {renderTapTapDetail} from '../src/render.mjs';
import {renderCollaborationPage,renderAiPocketPage,renderKnowledgePictureBookPage,renderRingHavenPage,renderTokenGamePage,renderNanjiePage,renderZhuyinPage} from '../src/render.mjs';
import {renderYujiangCoffeePage,renderFadingShadowsPage,renderHubGameDetail} from '../src/render.mjs';
import {hubGames} from '../src/hub-tools.mjs';
import {hubGameSlug} from '../src/hub-game-stories.mjs';
import {recentGames} from '../src/portfolio-recent-games.mjs';
import {renderAssemblyWorkshopPage,renderBeforeSignOffPage,renderDramaPage,renderIndieCaseStudyPage,renderRecentGamePage} from '../src/render.mjs';
import {indieCaseStudies} from '../src/indie-case-studies.mjs';
export const siteRoot=fileURLToPath(new URL('../',import.meta.url));

function graphicTheme(css) {
  const value = name => {
    const color=css.match(new RegExp(`${name}:\\s*(#[a-f\\d]{6});`,'i'))?.[1];
    if(!color)throw new Error(`Missing canonical graphic color ${name}`);
    return color;
  };
  const groups = {
    '--paper':['#f6f3e9','#eceee9'],
    '--surface':['#cadac6','#f3da9c','#d3cae8','#efc9b0','#bfdae1'],
    '--plum':['#382f48','#28372e','#304b37','#385a43','#2d4f3d'],
    '--ink':['#26362c'], '--line':['#c6d2c4','#7e718d','#babdb5'],
    '--plum-soft':['#eeeaf3'], '--lime':['#d7ed92'],
    '--muted':['#625e6c'], '--on-primary-muted':['#d4ccdf'],
  };
  const map = new Map(Object.entries(groups).flatMap(([name,colors])=>colors.map(color=>[color,value(name)])));
  return svg=>svg.replace(/#[a-f\d]{6}\b/gi,color=>map.get(color.toLowerCase())||color);
}
export async function build() {
  validateImageManifest(siteRoot,JSON.parse(await readFile(path.join(siteRoot,'assets/optimized/manifest.json'),'utf8')));
  const ai=await readFile(path.join(siteRoot,'src/ai.html'),'utf8');
  const theme=graphicTheme(await readFile(path.join(siteRoot,'assets/site.css'),'utf8'));
  await mkdir(path.join(siteRoot,'assets/diagrams'),{recursive:true});
  const home=renderHome(ai);
  await writeFile(path.join(siteRoot,'index.html'),home);
  await writeFile(path.join(siteRoot,'assets/search-index.json'),JSON.stringify(buildSearchIndex(home)));
  const collaborationDir=path.join(siteRoot,'skills','ai-collaboration');
  await mkdir(collaborationDir,{recursive:true});
  await writeFile(path.join(collaborationDir,'index.html'),renderCollaborationPage());
  const pocketDir=path.join(siteRoot,'projects','ai-pocket');
  await mkdir(pocketDir,{recursive:true});
  await writeFile(path.join(pocketDir,'index.html'),renderAiPocketPage());
  const knowledgeDir=path.join(siteRoot,'projects','knowledge-picture-book');
  await mkdir(knowledgeDir,{recursive:true});
  await writeFile(path.join(knowledgeDir,'index.html'),renderKnowledgePictureBookPage());
  const ringDir=path.join(siteRoot,'projects','ring-haven');
  await mkdir(ringDir,{recursive:true});
  await writeFile(path.join(ringDir,'index.html'),renderRingHavenPage());
  const tokenGameDir=path.join(siteRoot,'projects','token-game');
  await mkdir(tokenGameDir,{recursive:true});
  await writeFile(path.join(tokenGameDir,'index.html'),renderTokenGamePage());
  for(const game of recentGames) {
    const directory=path.join(siteRoot,'projects',game.slug);
    await mkdir(directory,{recursive:true});
    await writeFile(path.join(directory,'index.html'),renderRecentGamePage(game));
  }
  for(const project of indieCaseStudies) {
    const directory=path.join(siteRoot,'projects',project.slug);
    await mkdir(directory,{recursive:true});
    await writeFile(path.join(directory,'index.html'),renderIndieCaseStudyPage(project));
  }
  const dramaDir=path.join(siteRoot,'projects','ai-dramas');
  await mkdir(dramaDir,{recursive:true});
  await writeFile(path.join(dramaDir,'index.html'),renderDramaPage());
  const signOffDir=path.join(siteRoot,'projects','before-sign-off');
  await mkdir(signOffDir,{recursive:true});
  await writeFile(path.join(signOffDir,'index.html'),renderBeforeSignOffPage());
  const assemblyDir=path.join(siteRoot,'projects','assembly-workshop');
  await mkdir(assemblyDir,{recursive:true});
  await writeFile(path.join(assemblyDir,'index.html'),renderAssemblyWorkshopPage());
  const zhuyinDir=path.join(siteRoot,'projects','zhuyin-jianghu');
  await mkdir(zhuyinDir,{recursive:true});
  await writeFile(path.join(zhuyinDir,'index.html'),renderZhuyinPage());

  const nanjieDir=path.join(siteRoot,'projects','nanjie-repair-shop');
  await mkdir(nanjieDir,{recursive:true});
  await writeFile(path.join(nanjieDir,'index.html'),renderNanjiePage());
  const fadingShadowsDir=path.join(siteRoot,'projects','fading-shadows');
  await mkdir(fadingShadowsDir,{recursive:true});
  await writeFile(path.join(fadingShadowsDir,'index.html'),renderFadingShadowsPage());
  for(const game of hubGames) {
    const dir=path.join(siteRoot,'projects',hubGameSlug(game));
    await mkdir(dir,{recursive:true});
    await writeFile(path.join(dir,'index.html'),renderHubGameDetail(game));
  }
  const formerWordPuzzle=path.join(siteRoot,'projects','hub-fill-what');
  await mkdir(formerWordPuzzle,{recursive:true});
  await writeFile(path.join(formerWordPuzzle,'index.html'),`<!doctype html>
<html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta http-equiv="refresh" content="0; url=../poetry-letters/"><link rel="canonical" href="../poetry-letters/"><title>为你赋诗 · 个人作品</title></head><body><main><p>前往 <a href="../poetry-letters/">《为你赋诗》玩法详情</a>。</p></main></body></html>
`);
  for(const game of taptapGames) {
    const dir=path.join(siteRoot,'projects','taptap-'+game.slug);
    await mkdir(dir,{recursive:true});
    await writeFile(path.join(dir,'index.html'),renderTapTapDetail(game));
  }
  for(const job of jobs) {
    const dir=path.join(siteRoot,'experience',job.slug);
    await mkdir(dir,{recursive:true});
    await writeFile(path.join(dir,'index.html'),renderDetail(job));
    await writeFile(path.join(siteRoot,'assets/diagrams',job.slug+'.svg'),theme(renderDiagram(job)));
    for(const p of job.projects) {
      const pdir=path.join(siteRoot,'projects',p.slug);
      await mkdir(pdir,{recursive:true});
      await writeFile(path.join(pdir,'index.html'),renderDetail(job,p));
      await writeFile(path.join(siteRoot,'assets/diagrams',p.slug+'.svg'),theme(renderDiagram(job,p)));
    }
  }
  for(const note of sheepNotes) {
    const dir=path.join(siteRoot,'projects','sheep-match',note.slug);
    await mkdir(dir,{recursive:true});
    await writeFile(path.join(dir,'index.html'),renderPublicNote(note));
    await writeFile(path.join(siteRoot,'assets/diagrams',`sheep-match-${note.slug}.svg`),theme(renderSheepNoteDiagram(note)));
  }
  for(const c of materialCases){const dir=path.join(siteRoot,'projects',c.project,'design-summary');await mkdir(dir,{recursive:true});await writeFile(path.join(dir,'index.html'),renderMaterialNote(c));await writeFile(path.join(siteRoot,'assets/diagrams','material-'+c.project+'.svg'),theme(materialDiagram(c)));}
  const idiomSummary=path.join(siteRoot,'projects','idiom-scholar','design-summary');
  await mkdir(idiomSummary,{recursive:true});
  await writeFile(path.join(idiomSummary,'index.html'),renderIdiomSummary());
  const townSummary=path.join(siteRoot,'projects','my-town','design-summary');
  await mkdir(townSummary,{recursive:true});
  await writeFile(path.join(townSummary,'index.html'),renderTownSummary());
  const betaSummary=path.join(siteRoot,'projects','word-villas','design-summary');
  await mkdir(betaSummary,{recursive:true});
  await writeFile(path.join(betaSummary,'index.html'),renderBetaSummary());
  const zuoyaoSummary=path.join(siteRoot,'projects','zuoyaoji-x','design-summary');
  await mkdir(zuoyaoSummary,{recursive:true});
  await writeFile(path.join(zuoyaoSummary,'index.html'),renderZuoyaoSummary());
  const coffeeDir=path.join(siteRoot,'projects','yujiang-coffee');
  await mkdir(coffeeDir,{recursive:true});
  await writeFile(path.join(coffeeDir,'index.html'),renderYujiangCoffeePage());
  await writeFile(path.join(siteRoot,'.nojekyll'),'');
  console.log(`Built home, ${jobs.length} company pages, ${jobs.reduce((n,j)=>n+j.projects.length,0)} career project pages, ${taptapGames.length} TapTap project pages and ${sheepNotes.length} public responsibility notes.`);
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url))await build();
