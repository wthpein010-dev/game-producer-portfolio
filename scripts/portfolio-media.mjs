// Rebuild checked-in card previews with "node scripts/portfolio-media.mjs".
// Only the asset-generation command needs ffmpeg/ffprobe. The site build reads local assets.
import {readFileSync, writeFileSync, statSync, mkdirSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
import {decorateImageMarkup} from '../src/responsive-images.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const dest = 'assets/portfolio-media';
const manifestFile = path.join(root, dest, 'manifest.json');
const bytes = file => statSync(path.join(root, file)).size;
const hash = file => createHash('sha256').update(readFileSync(path.join(root, file))).digest('hex');

// Extra covers that have no variants in the original site manifest.
const covers = {
  coffee: 'yujiang-coffee/pour.webp',
  life: 'my-life/title-screen.webp',
  duel: 'taptap/fengshen-duel/maker-cover.jpg',
  token: 'token-game/main-menu.webp',
  repair: 'nanjie-repair-shop/cover.webp',
  throne: 'taptap/throne-war/cover.webp',
  bus: 'last-bus-town/cover.webp',
  monster: 'monster-workshop/arena-robot.webp',
  lighthouse: 'ai-game-covers/lighthouse-rescue.webp',
  relay: 'hub-tools/gamespec-relay.png',
  planmap: 'hub-tools/planmap.jpg',
  codex: 'hub-tools/codex-multi-thread-workbench.jpg',
  pocket: 'ai-pocket/home.webp',
};

// Source cover, matching published recording and in-point (seconds). No inferred animations.
const clips = {
  coffee: [covers.coffee, 'yujiang-coffee/brewing.mp4', 15],
  duel: [covers.duel, 'taptap/fengshen-duel/mobile-036-gameplay.mp4', 21],
  repair: [covers.repair, 'nanjie-repair-shop/radio-repair.mp4', 9],
  throne: [covers.throne, 'taptap/throne-war/battle-playback.mp4', 6],
  shadows: ['fading-shadows/menu-cover.webp', 'fading-shadows/gameplay-trailer.mp4', 20],
  food: ['taptap/food-car/campaign-cover.webp', 'taptap/food-car/portrait-gameplay.mp4', 15],
  sheep: ['project-design/home-showcase/sheep-match.webp', 'project-design/sheep-match/slot-playback-redacted.mp4', 7],
};

function regenerate() {
  mkdirSync(path.join(root, dest), {recursive:true});
  const run = (tool, args) => execFileSync(tool, ['-v','error', ...args], {cwd:root,windowsHide:true});
  const probe = file => JSON.parse(run('ffprobe', [
    '-select_streams','v:0','-show_entries','stream=width,height','-of','json',file,
  ])).streams[0];
  const images = {}, previews = {};
  for (const [id, cover] of Object.entries(covers)) {
    const file = 'assets/' + cover;
    const {width, height} = probe(file);
    const sourceSha256 = hash(file);
    const variants = [];
    for (const w of [480, 768, 960]) {
      if (w >= width) continue;
      const src = dest + '/' + id + '-' + sourceSha256.slice(0,10) + '-' + w + '.webp';
      const lossless = file.endsWith('.png');
      run('ffmpeg', ['-y','-i',file,'-frames:v','1','-map_metadata','-1',
        '-vf','scale=' + w + ':-1:flags=lanczos','-c:v','libwebp','-compression_level','6',
        ...(lossless ? ['-lossless','1','-pix_fmt','bgra'] : ['-quality','90']),src]);
      variants.push({src, ...probe(src), bytes:bytes(src)});
    }
    images[file] = {sourceSha256,width,height,bytes:bytes(file),variants};
  }
  for (const [id,[cover,video,start]] of Object.entries(clips)) {
    const file = 'assets/' + video;
    const sourceSha256 = hash(file);
    const {width, height} = probe(file);
    const src = dest + '/' + id + '-' + sourceSha256.slice(0,10) + '-' + start + '.mp4';
    const scale = width > height ? '640:-2' : '-2:480';
    run('ffmpeg',['-y','-ss',String(start),'-i',file,'-t','6','-map_metadata','-1','-an',
      '-vf','fps=24,scale=' + scale + ':flags=lanczos,setsar=1','-c:v','libx264','-crf','22',
      '-preset','medium','-pix_fmt','yuv420p','-movflags','+faststart',src]);
    previews['assets/' + cover] = {source:file,sourceSha256,start,src,bytes:bytes(src)};
  }
  writeFileSync(manifestFile, JSON.stringify({version:1,images,previews},null,2) + '\n');
}

let manifest;
function mediaManifest() {
  if (manifest) return manifest;
  const data = JSON.parse(readFileSync(manifestFile,'utf8'));
  const verify = (file,entry,files) => {
    if (hash(file) !== entry.sourceSha256 || files.some(v => bytes(v.src) !== v.bytes)) {
      throw new Error('Stale home media for ' + file + '. Run node scripts/portfolio-media.mjs');
    }
  };
  for (const [file,entry] of Object.entries(data.images)) verify(file,entry,entry.variants);
  for (const clip of Object.values(data.previews)) verify(clip.source,clip,[clip]);
  return manifest = data;
}

export function enhanceHomeMedia(html) {
  const media = mediaManifest();
  // The same pictures can be full-width on project pages. Only override sizes in card grids.
  const cardImage = /(<figure class="ai-game-cover\b[^"]*">\s*<a\b[^>]*>\s*)?(<img\b[^>]*>)/gi;
  return decorateImageMarkup(html,media).replace(cardImage, (match, game, tag) => {
    const original = tag.match(/\bdata-original-src="([^"]+)"/)?.[1] || tag.match(/\bsrc="([^"]+)"/)?.[1];
    const clip = media.previews[original];
    if (clip && !tag.includes(' data-game-clip=')) tag = tag.replace(/>$/, ' data-game-clip="' + clip.src + '">');
    if (game || original?.startsWith('assets/hub-tools/')) {
      const singleColumn = game ? 620 : 820;
      tag = tag.replace(/ sizes="[^"]*"/, ' sizes="(max-width: ' + singleColumn + 'px) calc(100vw - 42px), (max-width: 1000px) calc(46vw - 12px), min(30vw, 384px)"');
    } else if (original?.startsWith('assets/ai-pocket/')) {
      tag = tag.replace(/ sizes="[^"]*"/, ' sizes="(max-width: 470px) calc(100vw - 60px), 420px"');
    }
    return (game || '') + tag;
  });
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) regenerate();
