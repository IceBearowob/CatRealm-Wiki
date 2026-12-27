import fs from 'node:fs'
import path from 'node:path'
import { execFile } from 'node:child_process'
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
const GIF_PUBLISH_DIR = path.join(PUBLISH_DIR, 'gif')

const args = new Set(process.argv.slice(2))
const shouldPublish = args.has('--publish')
const shouldBuildGif = args.has('--gif')
const forceReencode = args.has('--force')
const CONCURRENCY = 4

function execFileAsync(cmd, cmdArgs, opts = {}) {
  return new Promise((resolve, reject) => {
    execFile(cmd, cmdArgs, opts, (err, stdout, stderr) => {
      if (err) {
        err.stdout = stdout
        err.stderr = stderr
        reject(err)
      } else {
        resolve({ stdout, stderr })
      }
    })
  })
}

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

async function detectSmartEndSec(mp4Path) {
  const W = 160
  const H = 90
  const F = W * H
  const FPS = 6

  const { stdout: probeOut } = await execFileAsync('ffprobe', [
    '-v', 'error',
    '-show_entries', 'format=duration',
    '-of', 'default=noprint_wrappers=1:nokey=1',
    mp4Path
  ])
  const duration = Number.parseFloat(String(probeOut).trim()) || 0
  if (duration <= 2.1) {
    return { duration, trimEnd: null }
  }

  const { stdout: buf } = await execFileAsync(
    'ffmpeg',
    ['-v', 'error', '-i', mp4Path, '-vf', `fps=${FPS},scale=${W}:${H},format=gray`, '-f', 'rawvideo', 'pipe:1'],
    { encoding: 'buffer', maxBuffer: 12 * 1024 * 1024 }
  )

  const n = Math.floor(buf.length / F)
  if (n < 6) {
    return { duration, trimEnd: null }
  }

  // Compare each frame against the final settled frame AND previous frame to detect last active motion/VFX
  const tailRef = buf.subarray((n - 1) * F, n * F)
  let lastActiveIdx = Math.min(n - 1, Math.ceil(1.3 * FPS))

  for (let i = n - 2; i >= 1; i--) {
    const cur = buf.subarray(i * F, (i + 1) * F)
    const prev = buf.subarray((i - 1) * F, i * F)
    let diffTail = 0
    let diffPrev = 0
    for (let j = 0; j < F; j++) {
      if (Math.abs(cur[j] - tailRef[j]) > 14) diffTail++
      if (Math.abs(cur[j] - prev[j]) > 14) diffPrev++
    }
    if (diffTail >= 24 || diffPrev >= 18) {
      lastActiveIdx = i
      break
    }
  }

  const lastActiveSec = lastActiveIdx / FPS
  const targetEnd = Math.min(duration, Math.max(1.85, +(lastActiveSec + 0.55).toFixed(2)))
  if (duration - targetEnd < 0.45) {
    return { duration, trimEnd: null }
  }
  return { duration, trimEnd: targetEnd }
}

async function optimizeAndPublishClip(srcMp4, dstMp4, ov) {
  const { duration, trimEnd: autoTrimEnd } = await detectSmartEndSec(srcMp4)
  const trimStart = ov?.trimStart ?? null
  const trimEnd = ov?.trimEnd ?? autoTrimEnd
  const crf = ov?.crf ?? 21

  const ffArgs = ['-y', '-hide_banner', '-loglevel', 'error']
  if (trimStart) ffArgs.push('-ss', String(trimStart))
  ffArgs.push('-i', srcMp4)
  if (trimEnd) ffArgs.push('-to', String(trimEnd))
  if (ov?.crop) {
    ffArgs.push('-vf', `crop=${ov.crop},scale=1280:720:flags=lanczos,setsar=1`)
  }
  ffArgs.push(
    '-c:v', 'libx264',
    '-preset', 'slow',
    '-profile:v', 'high',
    '-crf', String(crf),
    '-pix_fmt', 'yuv420p',
    '-movflags', '+faststart',
    '-an',
    dstMp4
  )
  await execFileAsync('ffmpeg', ffArgs)
  return {
    origDur: +duration.toFixed(2),
    outDur: trimEnd ? +trimEnd.toFixed(2) : +duration.toFixed(2),
    trimmed: Boolean(trimEnd && trimEnd < duration - 0.1)
  }
}

async function encodePreviewGif(srcMp4, dstGif) {
  const ffArgs = [
    '-y', '-hide_banner', '-loglevel', 'error',
    '-i', srcMp4,
    '-vf', 'fps=10,scale=288:-1:flags=lanczos,split[s0][s1];[s0]palettegen=max_colors=96:stats_mode=diff[p];[s1][p]paletteuse=dither=bayer:bayer_scale=3',
    '-loop', '0',
    dstGif
  ]
  await execFileAsync('ffmpeg', ffArgs)
}

async function main() {
  const weapons = loadMagicWeapons()
  const overrides = loadOverrides()

  if (shouldPublish) {
    fs.mkdirSync(PUBLISH_DIR, { recursive: true })
  }
  if (shouldBuildGif) {
    fs.mkdirSync(GIF_PUBLISH_DIR, { recursive: true })
  }

  const tasks = []
  for (const w of weapons) {
    for (const sk of w.skills) {
      tasks.push({ w, sk })
    }
  }

  const entries = new Array(tasks.length)
  let trimmedCount = 0
  let savedSecTotal = 0

  let cursor = 0
  async function worker() {
    while (cursor < tasks.length) {
      const idx = cursor++
      const { w, sk } = tasks[idx]
      const srcMp4 = path.join(CAPTURES_DIR, `${sk.key}.mp4`)
      const exists = fs.existsSync(srcMp4) && fs.statSync(srcMp4).size > 1024
      const sizeBytes = exists ? fs.statSync(srcMp4).size : 0

      let published = false
      let publishBytes = 0
      let trimInfo = null

      if (shouldPublish && exists) {
        const dstMp4 = path.join(PUBLISH_DIR, `${sk.key}.mp4`)
        const ov = overrides[sk.key]
        const needsUpdate =
          forceReencode ||
          !fs.existsSync(dstMp4) ||
          fs.statSync(srcMp4).mtimeMs > fs.statSync(dstMp4).mtimeMs

        if (needsUpdate) {
          trimInfo = await optimizeAndPublishClip(srcMp4, dstMp4, ov)
          if (trimInfo.trimmed) {
            trimmedCount++
            savedSecTotal += trimInfo.origDur - trimInfo.outDur
          }
        }
        published = true
        publishBytes = fs.statSync(dstMp4).size
      }

      if (shouldBuildGif) {
        const pubMp4 = path.join(PUBLISH_DIR, `${sk.key}.mp4`)
        if (fs.existsSync(pubMp4)) {
          const dstGif = path.join(GIF_PUBLISH_DIR, `${sk.key}.gif`)
          const needsGif =
            forceReencode ||
            !fs.existsSync(dstGif) ||
            fs.statSync(pubMp4).mtimeMs > fs.statSync(dstGif).mtimeMs
          if (needsGif) {
            await encodePreviewGif(pubMp4, dstGif)
          }
        }
      }

      entries[idx] = {
        key: sk.key,
        name: sk.name,
        stage: sk.stage,
        weaponName: w.name,
        group: w.group,
        exists,
        sizeBytes,
        sizeKB: Math.round(sizeBytes / 1024),
        published,
        publishBytes,
        publishKB: Math.round(publishBytes / 1024),
        trimInfo
      }
    }
  }

  await Promise.all(Array.from({ length: CONCURRENCY }, () => worker()))

  if (shouldBuildGif && !shouldPublish) {
    let gifBuilt = 0
    let gifBytes = 0
    for (const e of entries) {
      const dstGif = path.join(GIF_PUBLISH_DIR, `${e.key}.gif`)
      if (fs.existsSync(dstGif)) {
        gifBuilt++
        gifBytes += fs.statSync(dstGif).size
      }
    }
    console.log(
      `Generated GIF previews in ${GIF_PUBLISH_DIR}: ${gifBuilt}/${entries.length} (${(gifBytes / 1024 / 1024).toFixed(2)} MB)`
    )
    return
  }

  const presentCount = entries.filter((e) => e.exists).length
  const totalCaptureBytes = entries.reduce((s, e) => s + e.sizeBytes, 0)
  const totalPublishBytes = entries.reduce((s, e) => s + e.publishBytes, 0)

  const cardsHtml = entries
    .map((e) => {
      const srcRel = e.published ? `../../docs/public/media/magic/${escapeHtml(e.key)}.mp4` : `captures/${escapeHtml(e.key)}.mp4`
      const kbLabel = e.published ? `${e.publishKB} KB (原 ${e.sizeKB} KB)` : `${e.sizeKB} KB`
      const durLabel = e.trimInfo ? ` · ${e.trimInfo.outDur}s` : ''
      const mediaHtml = e.exists
        ? `<video src="${srcRel}" muted loop playsinline preload="metadata" onmouseenter="this.play()" onmouseleave="this.pause();this.currentTime=0" onclick="this.paused?this.play():this.pause()"></video>`
        : `<div class="missing">尚未錄製</div>`
      return `<article class="card ${e.exists ? 'ok' : 'miss'}" data-state="${e.exists ? 'ok' : 'miss'}" data-key="${escapeHtml(e.key)}">
      <div class="thumb">${mediaHtml}</div>
      <div class="meta">
        <div class="title"><strong>${escapeHtml(e.name)}</strong> <span>${escapeHtml(e.weaponName)}</span></div>
        <div class="sub"><code>${escapeHtml(e.key)}</code> · ${e.exists ? `${kbLabel}${durLabel}` : '缺失'}</div>
        <button type="button" onclick="navigator.clipboard.writeText('/wikirecord one ${escapeHtml(e.key)}')">複製重拍指令</button>
      </div>
    </article>`
    })
    .join('\n')

  const sizeHeadline = shouldPublish
    ? `發布 ${(totalPublishBytes / 1024 / 1024).toFixed(2)} MB（原 ${(totalCaptureBytes / 1024 / 1024).toFixed(2)} MB）`
    : `${(totalCaptureBytes / 1024 / 1024).toFixed(2)} MB`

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
  .thumb { aspect-ratio: 16 / 9; background: #1a1c22; display: flex; align-items: center; justify-content: center; }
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
  <h1 style="margin:0;font-size:18px;">魔法技能預覽審核：${presentCount} / ${entries.length}（${sizeHeadline}）</h1>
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
  if (shouldPublish) {
    console.log(
      `Published to ${PUBLISH_DIR}: ${presentCount} clips (${(totalPublishBytes / 1024 / 1024).toFixed(2)} MB, auto-trimmed ${trimmedCount} clips, saved ${savedSecTotal.toFixed(1)}s dead tail)`
    )
  }
  console.log(`Review page: ${REVIEW_HTML_PATH}`)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
