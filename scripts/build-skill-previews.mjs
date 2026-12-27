import fs from 'node:fs'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { createRequire } from 'node:module'

const require = createRequire(import.meta.url)
const esbuild = require('esbuild')

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT_DIR = path.resolve(__dirname, '..')
const DATA_PATH = path.join(ROOT_DIR, 'docs', '.vitepress', 'theme', 'data', 'magicSystemData.ts')
const CAPTURES_DIR = path.join(ROOT_DIR, 'tools', 'skill-recorder', 'captures')
const OVERRIDES_PATH = path.join(ROOT_DIR, 'tools', 'skill-recorder', 'overrides.json')
const REVIEW_HTML_PATH = path.join(ROOT_DIR, 'tools', 'skill-recorder', 'review.html')
const PUBLISH_DIR = path.join(ROOT_DIR, 'docs', 'public', 'media', 'magic')

const args = new Set(process.argv.slice(2))
const shouldPublish = args.has('--publish')
const forceReencode = args.has('--force')

function loadMagicWeapons() {
  const result = esbuild.buildSync({
    entryPoints: [DATA_PATH],
    bundle: true,
    write: false,
    format: 'cjs',
    platform: 'node'
  })
  const mod = { exports: {} }
  const fn = new Function('exports', 'require', 'module', result.outputFiles[0].text)
  fn(mod.exports, require, mod)
  return mod.exports.MAGIC_WEAPONS
}

function loadOverrides() {
  if (!fs.existsSync(OVERRIDES_PATH)) return {}
  return JSON.parse(fs.readFileSync(OVERRIDES_PATH, 'utf8'))
}

function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
}

const weapons = loadMagicWeapons()
const overrides = loadOverrides()

const entries = []
let presentCount = 0
let totalCaptureBytes = 0
let totalPublishBytes = 0

if (shouldPublish) {
  fs.mkdirSync(PUBLISH_DIR, { recursive: true })
}

for (const w of weapons) {
  for (const sk of w.skills) {
    const srcMp4 = path.join(CAPTURES_DIR, `${sk.key}.mp4`)
    const exists = fs.existsSync(srcMp4) && fs.statSync(srcMp4).size > 1024
    const sizeBytes = exists ? fs.statSync(srcMp4).size : 0
    if (exists) {
      presentCount++
      totalCaptureBytes += sizeBytes
    }

    let published = false
    let publishBytes = 0
    if (shouldPublish && exists) {
      const dstMp4 = path.join(PUBLISH_DIR, `${sk.key}.mp4`)
      const ov = overrides[sk.key]
      const needsUpdate =
        forceReencode ||
        !fs.existsSync(dstMp4) ||
        fs.statSync(srcMp4).mtimeMs > fs.statSync(dstMp4).mtimeMs

      if (needsUpdate) {
        if (ov && (ov.trimStart || ov.trimEnd || ov.crf || ov.crop)) {
          const ffArgs = ['-y', '-hide_banner', '-loglevel', 'error']
          if (ov.trimStart) ffArgs.push('-ss', String(ov.trimStart))
          ffArgs.push('-i', srcMp4)
          if (ov.trimEnd) ffArgs.push('-to', String(ov.trimEnd))
          if (ov.crop) ffArgs.push('-vf', `crop=${ov.crop},scale=1280:720:flags=lanczos,setsar=1`)
          ffArgs.push(
            '-c:v', 'libx264',
            '-preset', 'slow',
            '-profile:v', 'high',
            '-crf', String(ov.crf ?? 19),
            '-pix_fmt', 'yuv420p',
            '-movflags', '+faststart',
            '-an',
            dstMp4
          )
          execFileSync('ffmpeg', ffArgs, { stdio: 'inherit' })
        } else {
          fs.copyFileSync(srcMp4, dstMp4)
        }
      }
      published = true
      publishBytes = fs.statSync(dstMp4).size
      totalPublishBytes += publishBytes
    }

    entries.push({
      key: sk.key,
      name: sk.name,
      stage: sk.stage,
      weaponName: w.name,
      group: w.group,
      exists,
      sizeKB: Math.round(sizeBytes / 1024),
      published,
      publishKB: Math.round(publishBytes / 1024)
    })
  }
}

const cardsHtml = entries
  .map((e) => {
    const mediaHtml = e.exists
      ? `<video src="captures/${escapeHtml(e.key)}.mp4" muted loop playsinline preload="metadata" onmouseenter="this.play()" onmouseleave="this.pause();this.currentTime=0" onclick="this.paused?this.play():this.pause()"></video>`
      : `<div class="missing">尚未錄製</div>`
    return `<article class="card ${e.exists ? 'ok' : 'miss'}" data-state="${e.exists ? 'ok' : 'miss'}" data-key="${escapeHtml(e.key)}">
      <div class="thumb">${mediaHtml}</div>
      <div class="meta">
        <div class="title"><strong>${escapeHtml(e.name)}</strong> <span>${escapeHtml(e.weaponName)}</span></div>
        <div class="sub"><code>${escapeHtml(e.key)}</code> · ${e.exists ? `${e.sizeKB} KB` : '缺失'}</div>
        <button type="button" onclick="navigator.clipboard.writeText('/wikirecord one ${escapeHtml(e.key)}')">複製重拍指令</button>
      </div>
    </article>`
  })
  .join('\n')

const html = `<!doctype html>
<html lang="zh-Hant">
<head>
<meta charset="utf-8" />
<title>CatRealm 魔法技能預覽審核（${presentCount}/${entries.length}）</title>
<style>
  body { margin: 0; font-family: system-ui, sans-serif; background: #111318; color: #e5e7eb; padding: 20px; }
  header { display: flex; flex-wrap: wrap; gap: 12px; align-items: center; margin-bottom: 18px; }
  button { background: #262b36; color: #e5e7eb; border: 1px solid #3b4252; border-radius: 6px; padding: 6px 10px; cursor: pointer; }
  button:hover { background: #343c4d; }
  .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 14px; }
  .card { background: #1a1e27; border: 1px solid #2b3140; border-radius: 10px; overflow: hidden; }
  .card.miss { opacity: 0.65; border-color: #5b2c2c; }
  .thumb { aspect-ratio: 16 / 9; background: #0b0d11; display: flex; align-items: center; justify-content: center; }
  video { width: 100%; height: 100%; object-fit: cover; display: block; }
  .missing { color: #f87171; font-size: 13px; }
  .meta { padding: 10px 12px; display: flex; flex-direction: column; gap: 6px; }
  .title { display: flex; justify-content: space-between; gap: 8px; font-size: 14px; }
  .title span { color: #9ca3af; font-size: 12px; }
  .sub { font-size: 12px; color: #9ca3af; }
  code { background: #111318; padding: 2px 5px; border-radius: 4px; color: #93c5fd; }
</style>
</head>
<body>
<header>
  <h1 style="margin:0;font-size:18px;">魔法技能預覽審核：${presentCount} / ${entries.length}（${(totalCaptureBytes / 1024 / 1024).toFixed(2)} MB）</h1>
  <button onclick="filter('all')">全部 (${entries.length})</button>
  <button onclick="filter('ok')">已錄 (${presentCount})</button>
  <button onclick="filter('miss')">缺失 (${entries.length - presentCount})</button>
  <button onclick="playAll(true)">全部播放</button>
  <button onclick="playAll(false)">全部暫停</button>
</header>
<main class="grid">${cardsHtml}</main>
<script>
function filter(mode) {
  document.querySelectorAll('.card').forEach(el => {
    el.style.display = (mode === 'all' || el.dataset.state === mode) ? '' : 'none';
  });
}
function playAll(play) {
  document.querySelectorAll('video').forEach(v => play ? v.play() : v.pause());
}
</script>
</body>
</html>
`

fs.mkdirSync(path.dirname(REVIEW_HTML_PATH), { recursive: true })
fs.writeFileSync(REVIEW_HTML_PATH, html, 'utf8')

console.log(`Captures found: ${presentCount}/${entries.length} (${(totalCaptureBytes / 1024 / 1024).toFixed(2)} MB)`)
console.log(`Review page: ${REVIEW_HTML_PATH}`)
if (shouldPublish) {
  console.log(`Published to ${PUBLISH_DIR}: ${presentCount} clips (${(totalPublishBytes / 1024 / 1024).toFixed(2)} MB)`)
}
