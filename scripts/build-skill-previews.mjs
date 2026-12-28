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
const shouldCheck = args.has('--check')
const fromPublished = args.has('--from-published')
const forceReencode = args.has('--force')
const CONCURRENCY = 4

const TARGET_WIDTH = 960
const TARGET_HEIGHT = 540
const TARGET_FPS = 24
const TARGET_GOP = 24
const DEFAULT_CRF = 21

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

async function optimizeAndPublishClip(srcMp4, dstMp4, ov, { skipSmartTrim = false } = {}) {
  const { duration, trimEnd: autoTrimEnd } = skipSmartTrim
    ? { duration: 0, trimEnd: null }
    : await detectSmartEndSec(srcMp4)
  const trimStart = ov?.trimStart ?? null
  const trimEnd = ov?.trimEnd ?? autoTrimEnd
  const crf = ov?.crf ?? DEFAULT_CRF

  const vfParts = []
  if (ov?.crop) {
    vfParts.push(`crop=${ov.crop}`)
  }
  vfParts.push(
    `scale=${TARGET_WIDTH}:${TARGET_HEIGHT}:flags=lanczos`,
    `fps=${TARGET_FPS}`,
    'setsar=1'
  )

  const tmpMp4 = `${dstMp4}.tmp.mp4`
  const ffArgs = ['-y', '-hide_banner', '-loglevel', 'error']
  if (trimStart) ffArgs.push('-ss', String(trimStart))
  ffArgs.push('-i', srcMp4)
  if (trimEnd) ffArgs.push('-to', String(trimEnd))
  ffArgs.push(
    '-vf', vfParts.join(','),
    '-c:v', 'libx264',
    '-preset', 'slow',
    '-profile:v', 'baseline',
    '-level:v', '3.1',
    '-bf', '0',
    '-g', String(TARGET_GOP),
    '-crf', String(crf),
    '-pix_fmt', 'yuv420p',
    '-movflags', '+faststart',
    '-an',
    tmpMp4
  )
  try {
    await execFileAsync('ffmpeg', ffArgs)
    fs.renameSync(tmpMp4, dstMp4)
  } catch (err) {
    if (fs.existsSync(tmpMp4)) fs.rmSync(tmpMp4, { force: true })
    throw err
  }
  return {
    origDur: +duration.toFixed(2),
    outDur: trimEnd ? +trimEnd.toFixed(2) : +duration.toFixed(2),
    trimmed: Boolean(trimEnd && duration > 0 && trimEnd < duration - 0.1)
  }
}

async function probeMp4Compliance(mp4Path) {
  const { stdout } = await execFileAsync('ffprobe', [
    '-v', 'error',
    '-show_entries', 'stream=codec_type,codec_name,profile,width,height,r_frame_rate,pix_fmt,has_b_frames',
    '-of', 'json',
    mp4Path
  ])
  const parsed = JSON.parse(stdout)
  const streams = parsed.streams || []
  const videoStreams = streams.filter((s) => s.codec_type === 'video')
  const audioStreams = streams.filter((s) => s.codec_type === 'audio')
  const issues = []

  if (videoStreams.length !== 1) {
    issues.push(`預期 1 條視訊軌，實際 ${videoStreams.length} 條`)
  }
  if (audioStreams.length > 0) {
    issues.push(`不應包含音軌（偵測到 ${audioStreams.length} 條）`)
  }

  const v = videoStreams[0]
  if (v) {
    if (v.codec_name !== 'h264') {
      issues.push(`codec 應為 h264，實際 ${v.codec_name}`)
    }
    if (v.profile !== 'Constrained Baseline' && v.profile !== 'Baseline') {
      issues.push(`profile 應為 Constrained Baseline，實際 ${v.profile}`)
    }
    if (v.pix_fmt !== 'yuv420p') {
      issues.push(`pix_fmt 應為 yuv420p，實際 ${v.pix_fmt}`)
    }
    if (Number(v.has_b_frames) !== 0) {
      issues.push(`has_b_frames 應為 0，實際 ${v.has_b_frames}`)
    }
    if (Number(v.width) !== TARGET_WIDTH || Number(v.height) !== TARGET_HEIGHT) {
      issues.push(`解析度應為 ${TARGET_WIDTH}x${TARGET_HEIGHT}，實際 ${v.width}x${v.height}`)
    }
    const [num, den] = String(v.r_frame_rate || '0/1').split('/').map(Number)
    const fps = den ? num / den : 0
    if (Math.abs(fps - TARGET_FPS) > 0.05) {
      issues.push(`FPS 應為 ${TARGET_FPS}，實際 ${fps.toFixed(2)} (${v.r_frame_rate})`)
    }
  }

  return {
    issues,
    bytes: fs.statSync(mp4Path).size,
    video: v || null
  }
}

async function runComplianceCheck(weapons) {
  const skills = []
  for (const w of weapons) {
    for (const sk of w.skills) {
      skills.push(sk)
    }
  }

  const errors = []
  const sizes = []
  let cursor = 0

  async function checkWorker() {
    while (cursor < skills.length) {
      const sk = skills[cursor++]
      const mp4Path = path.join(PUBLISH_DIR, `${sk.key}.mp4`)
      if (!fs.existsSync(mp4Path)) {
        errors.push(`[Missing] ${sk.key}.mp4 不存在`)
        continue
      }
      const res = await probeMp4Compliance(mp4Path)
      sizes.push({ key: sk.key, bytes: res.bytes })
      if (res.issues.length > 0) {
        errors.push(`[${sk.key}.mp4] ${res.issues.join('；')}`)
      }
    }
  }

  await Promise.all(Array.from({ length: Math.min(8, CONCURRENCY * 2) }, () => checkWorker()))

  if (errors.length > 0) {
    console.error(`Magic MP4 check failed with ${errors.length} error(s):`)
    for (const err of errors) {
      console.error(`  - ${err}`)
    }
    process.exit(1)
  }

  const totalBytes = sizes.reduce((sum, s) => sum + s.bytes, 0)
  const avgKB = Math.round(totalBytes / sizes.length / 1024)
  sizes.sort((a, b) => a.bytes - b.bytes)
  const smallest = sizes[0]
  const largest = sizes[sizes.length - 1]
  console.log(
    `Magic MP4 check passed: ${sizes.length}/${skills.length} clips OK (Constrained Baseline H.264, ${TARGET_WIDTH}x${TARGET_HEIGHT} @ ${TARGET_FPS}fps, yuv420p, 0 B-frames, no audio).`
  )
  console.log(
    `Total: ${(totalBytes / 1024 / 1024).toFixed(2)} MB | Avg: ${avgKB} KB | Min: ${Math.round(smallest.bytes / 1024)} KB (${smallest.key}) | Max: ${Math.round(largest.bytes / 1024)} KB (${largest.key})`
  )
}

async function encodePreviewGif(srcMp4, dstGif) {
  const ffArgs = [
    '-y', '-hide_banner', '-loglevel', 'error',
    '-i', srcMp4,
    '-vf', 'fps=12,scale=640:-1:flags=lanczos,split[s0][s1];[s0]palettegen=max_colors=256:stats_mode=diff[p];[s1][p]paletteuse=dither=sierra2_4a',
    '-loop', '0',
    dstGif
  ]
  await execFileAsync('ffmpeg', ffArgs)
}

async function main() {
  const weapons = loadMagicWeapons()

  if (shouldCheck) {
    await runComplianceCheck(weapons)
    return
  }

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
      const captureMp4 = path.join(CAPTURES_DIR, `${sk.key}.mp4`)
      const dstMp4 = path.join(PUBLISH_DIR, `${sk.key}.mp4`)
      const hasCapture = !fromPublished && fs.existsSync(captureMp4) && fs.statSync(captureMp4).size > 1024
      const hasPublishedSrc = fs.existsSync(dstMp4) && fs.statSync(dstMp4).size > 1024
      const usePublishedAsSrc = !hasCapture && (fromPublished || shouldPublish) && hasPublishedSrc
      const srcMp4 = hasCapture ? captureMp4 : dstMp4
      const exists = hasCapture || usePublishedAsSrc
      const sizeBytes = exists ? fs.statSync(srcMp4).size : 0

      let published = false
      let publishBytes = 0
      let trimInfo = null

      if (shouldPublish && exists) {
        const ov = overrides[sk.key]
        const needsUpdate =
          forceReencode ||
          !fs.existsSync(dstMp4) ||
          (hasCapture && fs.statSync(srcMp4).mtimeMs > fs.statSync(dstMp4).mtimeMs)

        if (needsUpdate) {
          trimInfo = await optimizeAndPublishClip(srcMp4, dstMp4, ov, {
            skipSmartTrim: usePublishedAsSrc
          })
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
