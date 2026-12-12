import assert from 'node:assert/strict';
import {once} from 'node:events';
import {mkdir,writeFile} from 'node:fs/promises';
import {pathToFileURL} from 'node:url';
import {createSiteServer} from '../scripts/serve.mjs';
import {hubApps,hubGames} from '../src/hub-tools.mjs';
const dependency=process.env.PLAYWRIGHT_MODULE||'playwright';
const {chromium}=await import(/^[A-Z]:[\\/]/iu.test(dependency)?pathToFileURL(dependency).href:dependency);
const server=createSiteServer();server.listen(0,'127.0.0.1');await once(server,'listening');
const base=process.env.PORTFOLIO_TEST_BASE||`http://127.0.0.1:${server.address().port}/`;
const browser=await chromium.launch({executablePath:process.env.PORTFOLIO_CHROME_PATH});
const results=[],errors=[];
const dramaSlugs=['before-sign-off','night-shift-driver','silk-seven'];
await mkdir('artifacts/hub-tools',{recursive:true});
try{
  for(const width of [360,390,768,1440]){
    const context=await browser.newContext({viewport:{width,height:1000},reducedMotion:'reduce'}),page=await context.newPage();
    page.on('pageerror',error=>errors.push(error.message));
    page.on('response',response=>{if(response.status()>=400&&!response.url().endsWith('/favicon.ico'))errors.push(`${response.status()} ${response.url()}`);});
    assert.equal((await page.goto(base+'index.html#ai-tools',{waitUntil:'networkidle'})).status(),200);
    assert.equal(await page.locator('.hub-tool-feature:visible').count(),3);
    assert.equal(await page.locator('#ai-tools .hub-catalog-item:visible').count(),0);
    assert.equal(await page.locator('#hub-games .ai-game-card:visible').count(),5);
    const dramas=page.locator('#ai-dramas .ai-game-card:visible');
    assert.deepEqual(await dramas.evaluateAll(cards=>cards.map(card=>card.id)),dramaSlugs);
    assert.equal(await page.locator('#mobile-games .ai-game-card:visible').count(),9);
    const wechat=page.locator('#wechat-works');
    assert.equal(await wechat.locator('.ai-game-card:visible').count(),3);
    const wechatRows=await wechat.locator('.ai-game-card').evaluateAll(cards=>cards.map(card=>[
      card,card.querySelector('.ai-game-cover'),card.querySelector('.ai-game-tags'),
    ].map(element=>element.getBoundingClientRect().top)));
    for(const row of wechatRows)for(const sibling of wechatRows.filter(card=>card[0]===row[0]))assert.deepEqual(sibling,row);
    if(width===390){
      await page.locator('#work-search-toggle').press('Enter');
      const search=page.locator('#work-search-input');
      assert.equal(await search.evaluate(input=>document.activeElement===input),true);
      await search.fill('南街修物志');
      assert.ok(await page.locator('#nanjie-repair-shop .ai-game-cover img').isVisible());
      assert.equal(await page.locator('#mobile-games > details').getAttribute('open'),'');
      await search.fill('知识画本');
      assert.ok(await wechat.locator('#knowledge-picture-book img').isVisible());
      assert.equal(await wechat.locator('.ai-game-card:visible').count(),1);
      assert.equal(await page.locator('#ai-dramas').isVisible(),false);
      await search.fill('AI互动剧');
      assert.deepEqual(await dramas.evaluateAll(cards=>cards.map(card=>card.id)),dramaSlugs);
      await search.fill('我的嫁妆进了宫');
      assert.deepEqual(await dramas.evaluateAll(cards=>cards.map(card=>card.id)),['silk-seven']);
      assert.equal(await page.locator('#steam-games').isVisible(),false);
      await search.fill('小游戏每日排行');
      assert.equal(await wechat.isVisible(),false);
      assert.ok(await page.locator('#hub-gamepulse-mini-radar .hub-app-banner img').isVisible());
      await search.press('Escape');
      assert.equal(await page.locator('#work-search').isVisible(),false);
      assert.equal(await page.locator('#mobile-games > details').getAttribute('open'),null);
      assert.equal(await page.locator('#hub-apps-title').getAttribute('open'),null);
      assert.equal(await page.locator('#mobile-games .ai-game-card:visible').count(),9);
    }
    await page.locator('.hub-catalog > details > summary').press('Enter');
    assert.equal(await page.locator('#ai-tools .hub-catalog-item:visible').count(),hubApps.length);
    const appCards=page.locator('#hub-more .hub-catalog-item');
    const banners=await appCards.locator('img').evaluateAll(async images=>{
      images.forEach(image=>image.loading='eager');
      return Promise.all(images.map(async image=>{
        await image.decode();
        return [image.naturalWidth,image.naturalHeight,Number(image.getAttribute('width')),Number(image.getAttribute('height'))];
      }));
    });
    assert.equal(banners.length,hubApps.length);
    assert.ok(banners.every(([w,h,declaredWidth,declaredHeight])=>w>0&&h>0&&Math.abs(w*9/16-h)<=1&&declaredWidth*9===declaredHeight*16));
    const appRows=await appCards.evaluateAll(cards=>cards.map(card=>[card,...[
      '.hub-app-heading','.hub-app-banner','.hub-app-description','.hub-app-category','.hub-app-links'
    ].map(selector=>card.querySelector(selector))].map(element=>element.getBoundingClientRect().top)));
    for(const row of appRows)for(const sibling of appRows.filter(card=>card[0]===row[0]))assert.deepEqual(sibling,row);
    await page.locator('#mobile-games > details > summary').press('Enter');
    assert.equal(await page.locator('#ai-games .ai-game-card[id^="hub-"]:visible').count(),hubGames.length);
    assert.equal(await page.locator('#ai-games .ai-game-card:visible').count(),35);
    assert.equal(await page.locator('#ai-pocket').locator('xpath=ancestor::section[@id="ai-tools"]').count(),1);
    assert.equal(await page.locator('.taptap-card[id="work-lunar-freight"]').count(),1);
    assert.equal(await page.locator('.taptap-card[id="work-my-life"]').count(),1);
    assert.equal(await page.locator('#ai-supporting').getAttribute('open'),null);
    for(const image of await page.locator('.hub-tool-feature img').all())await image.evaluate(async el=>{
      el.loading='eager';
      await el.decode();
      if(!el.naturalWidth)throw Error('Blank image');
      // With width descriptors naturalWidth is density-corrected. Check the original separately.
      const source=new Image();
      source.src=el.dataset.originalSrc||el.src;
      await source.decode();
      if(source.naturalWidth!==Number(el.getAttribute('width'))||source.naturalHeight!==Number(el.getAttribute('height')))throw Error('Source geometry mismatch');
      if(Math.abs(el.naturalWidth*source.naturalHeight/source.naturalWidth-el.naturalHeight)>2)throw Error('Preview aspect mismatch');
      const box=el.getBoundingClientRect();
      if(box.height<100||box.width<200)throw Error('Preview too small');
    });
    await page.locator('.hub-featured-grid').screenshot({path:`artifacts/hub-tools/default-${width}.png`});
    await page.locator('.hub-tool-feature figure > a').first().click();assert.equal(await page.locator('dialog[open]').count(),1);await page.keyboard.press('Escape');
    assert.equal(await page.locator('dialog[open]').count(),0);
    await page.goto(base+'index.html#hub-loop-bgm-lab');
    assert.ok(await page.locator('#hub-loop-bgm-lab').isVisible());
    await page.goto(base+'index.html#case-workbench');
    assert.equal(await page.locator('#ai-supporting').getAttribute('open'),null);
    assert.notEqual(await page.locator('#case-workbench').getAttribute('open'),null);
    await page.goto(base+'index.html#case-lighthouse');
    assert.ok(await page.locator('#case-lighthouse').isVisible());
    await page.locator('#hub-lighthouse-rescue a[href="projects/hub-lighthouse-rescue/"]').click();
    assert.ok(await page.locator('#design').isVisible());
    await page.goto(base+'index.html#workflow');
    assert.notEqual(await page.locator('#ai-supporting').getAttribute('open'),null);
    const steps=page.locator('.step-tabs [role="tab"]');
    await steps.first().click();await page.keyboard.press('ArrowRight');
    assert.equal(await steps.nth(1).getAttribute('aria-selected'),'true');
    await page.keyboard.press('End');assert.equal(await steps.nth(3).getAttribute('aria-selected'),'true');
    await page.keyboard.press('Home');assert.equal(await steps.first().getAttribute('aria-selected'),'true');
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false);
    await page.locator('.personal-work-nav a[href="projects/ai-dramas/"]').press('Enter');
    await page.locator('.reel-switch [aria-current]').waitFor();
    for(const [i,slug] of dramaSlugs.entries()){
      if(i)await page.locator('.reel-switch [aria-current]').press('ArrowRight');
      assert.equal(await page.locator('.reel-switch [aria-current]').getAttribute('data-reel'),slug);
      assert.equal(await page.locator('.drama-reel:visible').getAttribute('id'),slug);
      const stage=page.locator(`#${slug} .scene-stage`);
      const opening=await stage.locator('h3').innerText();
      const headings=new Set([opening]);
      for(const choice of ['0','1']){
        await stage.locator(`[data-choice="${choice}"]`).click();
        headings.add(await stage.locator('h3:focus').innerText());
        await stage.locator('[data-restart]').click();
        assert.equal(await stage.locator('h3:focus').innerText(),opening);
      }
      assert.equal(headings.size,3,slug+' has two distinct outcomes');
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false);
    }
    await page.locator('#silk-seven .drama-take a').click();
    await page.locator('.detail-footer a[href="../ai-dramas/#silk-seven"]').click();
    await page.locator('[data-reel="silk-seven"][aria-current]').waitFor();
    assert.equal(await page.locator('.drama-reel:visible').getAttribute('id'),'silk-seven');
    results.push({width,passed:true});console.log('PASS hub tools '+width);await context.close();
  }
  const context=await browser.newContext({javaScriptEnabled:false,viewport:{width:390,height:844},reducedMotion:'reduce'}),page=await context.newPage();
  await page.goto(base+'index.html#ai-tools');
  assert.equal(await page.locator('#work-search-toggle').isVisible(),false);
  assert.equal(await page.locator('#wechat-works .ai-game-card:visible').count(),3);
  await page.locator('.hub-catalog > details > summary').press('Enter');
  assert.equal(await page.locator('#ai-tools .hub-catalog-item:visible').count(),hubApps.length);
  assert.equal(await page.locator('#hub-games .ai-game-card:visible').count(),5);
  assert.equal(await page.locator('#ai-dramas .ai-game-card:visible').count(),3);
  await page.locator('#mobile-games > details > summary').press('Enter');
  assert.equal(await page.locator('#ai-games .ai-game-card[id^="hub-"]:visible').count(),hubGames.length);
  assert.ok(await page.evaluate(()=>document.querySelector('#career-cases').getBoundingClientRect().top < document.querySelector('#producer-skills').getBoundingClientRect().top));
  const caseDetails=page.locator('#case-gamespec');
  assert.equal(await caseDetails.getAttribute('open'),null);
  await caseDetails.locator('summary').press('Enter');
  assert.notEqual(await caseDetails.getAttribute('open'),null);
  assert.equal(await page.locator('.hub-tool-feature figure > a').count(),3);
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false);
  await page.locator('.personal-work-nav a[href="projects/ai-dramas/"]').click();
  await page.locator('.drama-hall').waitFor();
  assert.equal(await page.locator('.drama-reel:visible .drama-take a:visible').count(),3);
  assert.equal(await page.locator('.scene-choices button:visible').count(),0);
  await context.close();assert.deepEqual(errors,[]);console.log('PASS no-script hub catalog');
}finally{
  await writeFile('artifacts/hub-tools/report.json',JSON.stringify({base,results,errors},null,2)+'\n');
  await browser.close();await new Promise(resolve=>server.close(resolve));
}
