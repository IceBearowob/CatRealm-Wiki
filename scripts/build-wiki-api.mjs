import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { createRequire } from 'node:module'

const require = createRequire(import.meta.url)
const esbuild = require('esbuild')

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT_DIR = path.resolve(__dirname, '..')
const DOCS_DIR = path.join(ROOT_DIR, 'docs')
const ITEMS_DIR = path.join(DOCS_DIR, 'items')
const CREATURES_DIR = path.join(DOCS_DIR, 'creatures')
const PUBLIC_DIR = path.join(DOCS_DIR, 'public')
const OUTPUT_PATH = path.join(PUBLIC_DIR, 'api', 'wiki-items.json')
const MP4_DIR = path.join(PUBLIC_DIR, 'media', 'magic')

const SITE_BASE_URL = 'https://icebearowob.github.io/CatRealm-Wiki'
const SCHEMA_VERSION = 9
const MAX_OBTAIN_LINES = 3
const MAX_USAGE_LINES = 3
const MAX_TABLE_ROWS = 8

const NOISE_LINE_RE = /(?:資料仍會調整|請前往|可先使用.*模擬器|完整.*請直接前往)/
const HTML_TAG_RE = /<\/?(?:img|div|span|figure|figcaption|br|a|p|code|strong|em|details|summary|table|thead|tbody|tr|th|td|script)\b[^>]*>/gi

const MIMICRY_GROUP_ODDS = {
  少見: '品階 95%，單張約 10.6%',
  稀有: '品階 4%，單張約 0.67%',
  史詩: '品階 1%，單張約 0.33%'
}

const RARE_ENCHANT_STONES = new Set([
  'overclocking',
  'miniaturize',
  'giganticize',
  'multi_jump',
  'auto_repair'
])

const PLATE_TARGETS = {
  pickaxe: '鎬。',
  axe: '斧。',
  shovel: '鏟。',
  hoe: '鋤。',
  tool: '剪刀、釣竿（含胡蘿蔔釣竿、扭曲蕈菇釣竿）、打火石、刷子、網子、魔法武器。',
  sword: '劍。',
  spear: '矛。',
  mace: '重錘。',
  bow: '弓（僅能突破 4 種通用特殊附魔：自動修補、損毀救援、不滅、無限耐久）。',
  crossbow: '弩（僅能突破 4 種通用特殊附魔：自動修補、損毀救援、不滅、無限耐久）。',
  trident: '三叉戟（僅能突破 4 種通用特殊附魔：自動修補、損毀救援、不滅、無限耐久）。',
  helmet: '頭盔（含海龜殼）。',
  chestplate: '胸甲。',
  leggings: '護腿。',
  boots: '靴子。',
  elytra: '鞘翅。',
  shield: '盾牌。'
}

function findMp4Box(buf, start, end, targetType) {
  let offset = start
  while (offset + 8 <= end) {
    let size = buf.readUInt32BE(offset)
    const type = buf.toString('ascii', offset + 4, offset + 8)
    let headerSize = 8
    if (size === 1) {
      if (offset + 16 > end) break
      size = Number(buf.readBigUInt64BE(offset + 8))
      headerSize = 16
    } else if (size === 0) {
      size = end - offset
    }
    if (size < headerSize || offset + size > end) break
    if (type === targetType) {
      return { start: offset, dataStart: offset + headerSize, end: offset + size }
    }
    offset += size
  }
  return null
}

function readMp4PreviewMeta(mp4Path) {
  const buf = fs.readFileSync(mp4Path)
  const bytes = buf.length
  const moov = findMp4Box(buf, 0, bytes, 'moov')
  if (!moov) return null

  let offset = moov.dataStart
  while (offset + 8 <= moov.end) {
    let size = buf.readUInt32BE(offset)
    const type = buf.toString('ascii', offset + 4, offset + 8)
    let headerSize = 8
    if (size === 1) {
      if (offset + 16 > moov.end) break
      size = Number(buf.readBigUInt64BE(offset + 8))
      headerSize = 16
    } else if (size === 0) {
      size = moov.end - offset
    }
    if (size < headerSize || offset + size > moov.end) break

    if (type === 'trak') {
      const trakEnd = offset + size
      const mdia = findMp4Box(buf, offset + headerSize, trakEnd, 'mdia')
      if (mdia) {
        const hdlr = findMp4Box(buf, mdia.dataStart, mdia.end, 'hdlr')
        const handlerType = hdlr && hdlr.dataStart + 12 <= hdlr.end
          ? buf.toString('ascii', hdlr.dataStart + 8, hdlr.dataStart + 12)
          : null

        if (handlerType === 'vide') {
          let timescale = 0
          const mdhd = findMp4Box(buf, mdia.dataStart, mdia.end, 'mdhd')
          if (mdhd) {
            const version = buf[mdhd.dataStart]
            if (version === 1 && mdhd.dataStart + 24 <= mdhd.end) {
              timescale = buf.readUInt32BE(mdhd.dataStart + 20)
            } else if (mdhd.dataStart + 16 <= mdhd.end) {
              timescale = buf.readUInt32BE(mdhd.dataStart + 12)
            }
          }

          let width = null
          let height = null
          let profileIdc = null
          let fps = null

          const minf = findMp4Box(buf, mdia.dataStart, mdia.end, 'minf')
          const stbl = minf ? findMp4Box(buf, minf.dataStart, minf.end, 'stbl') : null
          if (stbl) {
            const stsd = findMp4Box(buf, stbl.dataStart, stbl.end, 'stsd')
            if (stsd && stsd.dataStart + 8 <= stsd.end) {
              const sampleEntry =
                findMp4Box(buf, stsd.dataStart + 8, stsd.end, 'avc1') ||
                findMp4Box(buf, stsd.dataStart + 8, stsd.end, 'avc3')
              if (sampleEntry && sampleEntry.dataStart + 78 <= sampleEntry.end) {
                width = buf.readUInt16BE(sampleEntry.dataStart + 24)
                height = buf.readUInt16BE(sampleEntry.dataStart + 26)
                const avcC = findMp4Box(buf, sampleEntry.dataStart + 78, sampleEntry.end, 'avcC')
                if (avcC && avcC.dataStart + 4 <= avcC.end) {
                  profileIdc = buf[avcC.dataStart + 1]
                }
              }
            }

            const stts = findMp4Box(buf, stbl.dataStart, stbl.end, 'stts')
            if (stts && stts.dataStart + 8 <= stts.end && timescale > 0) {
              const entryCount = buf.readUInt32BE(stts.dataStart + 4)
              let totalSamples = 0
              let totalDelta = 0
              for (let i = 0; i < entryCount; i++) {
                const pos = stts.dataStart + 8 + i * 8
                if (pos + 8 > stts.end) break
                const count = buf.readUInt32BE(pos)
                const delta = buf.readUInt32BE(pos + 4)
                totalSamples += count
                totalDelta += count * delta
              }
              if (totalSamples > 0 && totalDelta > 0) {
                const rawFps = (totalSamples * timescale) / totalDelta
                fps = Math.abs(rawFps - Math.round(rawFps)) < 0.05
                  ? Math.round(rawFps)
                  : Number(rawFps.toFixed(2))
              }
            }
          }

          return {
            mp4Codec: profileIdc === 66 ? 'h264-baseline' : 'h264',
            previewMeta: {
              width,
              height,
              fps,
              bytes
            }
          }
        }
      }
    }

    offset += size
  }
  return null
}

function loadTsModule(entryPath) {
  const result = esbuild.buildSync({
    entryPoints: [entryPath],
    bundle: true,
    write: false,
    format: 'cjs',
    platform: 'node'
  })
  const mod = { exports: {} }
  const fn = new Function('exports', 'require', 'module', result.outputFiles[0].text)
  fn(mod.exports, require, mod)
  return mod.exports
}

function readDataVersion() {
  const configPath = path.join(DOCS_DIR, '.vitepress', 'config.mts')
  const configContent = fs.readFileSync(configPath, 'utf8')
  const match = configContent.match(/^\s*dataVersion:\s*(['"])([^'"]+)\1/m)
  return match?.[2]?.trim() || 'unknown'
}

function stripInlineMarkdown(raw) {
  let s = String(raw || '')
  s = s.replace(/<img\b[^>]*\balt="貓幣"[^>]*\/?>/gi, '貓幣')
  s = s.replace(/<img\b[^>]*\/?>/gi, '')
  // Unwrap markdown links BEFORE stripping HTML so placeholders like [<內文>] stay intact
  s = s.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
  s = s.replace(HTML_TAG_RE, '')
  s = s.replace(/\*\*([^*]+)\*\*/g, '$1')
  s = s.replace(/__([^_]+)__/g, '$1')
  s = s.replace(/~~([^~]+)~~/g, '$1')
  s = s.replace(/`([^`]+)`/g, '$1')
  // Avoid "100 貓幣 貓幣" when markdown has "<img alt='貓幣'/> 貓幣"
  s = s.replace(/貓幣\s*貓幣/g, '貓幣')
  s = s.replace(/([\u4e00-\u9fff\u3000-\u303f\uff00-\uffef])\s+([\u4e00-\u9fff\u3000-\u303f\uff00-\uffef])/g, '$1$2')
  s = s.replace(/([\u4e00-\u9fff\u3000-\u303f\uff00-\uffef])\s+([\u4e00-\u9fff\u3000-\u303f\uff00-\uffef])/g, '$1$2')
  s = s.replace(/\s+/g, ' ').trim()
  return s
}

function stripParentheticalNotes(text) {
  return String(text || '')
    .replace(/（(?:詳見|見|請見|請參閱|完整[^）]*|目前[^）]*|其餘[^）]*|亦可使用[^）]*|注意[^）]*|圖鑑總覽[^）]*|例如[^）]*|花費與模式[^）]*)[^）]*）/g, '')
    .replace(/\s+/g, ' ')
    .trim()
}

/**
 * Simplifies prose without ever cutting mid-sentence or appending "...":
 * 1) drops long parenthetical asides (>=14 chars) and cross-reference notes
 * 2) keeps the complete first sentence (or first semicolon clause) intact.
 */
function simplifySentence(text, keepSemicolonClause = false) {
  if (!text) return ''
  let s = stripParentheticalNotes(text)
    .replace(/（[^（）%]{14,}）/g, '')
    .replace(/\s+/g, ' ')
    .trim()

  const firstStop = s.indexOf('。')
  if (firstStop > 0) {
    const first = s.slice(0, firstStop + 1)
    // Preserve a following sentence when it holds probability (%) details omitted by the lead sentence
    if (!first.includes('%') && s.includes('%')) {
      const rest = s.slice(firstStop + 1).trim()
      const nextStop = rest.indexOf('。')
      const second = nextStop > 0 ? rest.slice(0, nextStop + 1) : rest
      s = second.includes('%') ? `${first}${second}` : first
    } else {
      s = first
    }
  }
  if (keepSemicolonClause) {
    const semi = s.indexOf('；')
    const openParensBeforeSemi = semi > 0 ? (s.slice(0, semi).match(/（/g) || []).length : 0
    const closeParensBeforeSemi = semi > 0 ? (s.slice(0, semi).match(/）/g) || []).length : 0
    if (semi >= 12 && openParensBeforeSemi <= closeParensBeforeSemi && !s.slice(semi).includes('%')) {
      s = s.slice(0, semi) + '。'
    }
  }
  return s.replace(/[，、；：]+$/, '。').trim()
}

function simplifyCell(text) {
  if (!text) return ''
  return stripParentheticalNotes(text)
    .replace(/（[^（）]{18,}）/g, '')
    .replace(/\s+/g, ' ')
    .trim()
}

function parseSpecialEnchantDetail(id) {
  const detailPath = path.join(DOCS_DIR, 'mechanics', 'special-enchants', `${id}.md`)
  if (!fs.existsSync(detailPath)) return ''
  const raw = fs.readFileSync(detailPath, 'utf8')
  const match = raw.match(/##\s+附魔效果與機制\r?\n([\s\S]*?)(?=\r?\n##\s+|$)/)
  if (!match) return ''
  const bullets = match[1]
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line.startsWith('- '))
    .map((line) => stripParentheticalNotes(stripInlineMarkdown(line.slice(2))))
    .filter(Boolean)
  return bullets.join(' ')
}

function parseSpecialEnchants() {
  const filePath = path.join(DOCS_DIR, 'mechanics', 'special-enchants.md')
  if (!fs.existsSync(filePath)) return new Map()
  const raw = fs.readFileSync(filePath, 'utf8')
  const byId = new Map()

  for (const line of raw.split(/\r?\n/)) {
    const trimmed = line.trim()
    // Table rows: | <img ...> [**超頻**](/mechanics/special-enchants/overclocking) | V | 附魔內容 | 衝突附魔 | 可突破物品 | 獲取方式 |
    if (trimmed.startsWith('|')) {
      const idMatch = trimmed.match(/\/mechanics\/special-enchants\/([a-z0-9_]+)/) || trimmed.match(/#enchant-([a-z0-9_]+)/)
      if (!idMatch) continue
      const cells = parseTableRow(trimmed)
      if (cells.length >= 6) {
        const id = idMatch[1]
        byId.set(id, {
          id,
          name: stripInlineMarkdown(cells[0]),
          maxLevel: stripInlineMarkdown(cells[1]),
          effect: stripInlineMarkdown(cells[2]),
          conflicts: stripInlineMarkdown(cells[3]),
          targets: stripInlineMarkdown(cells[4]),
          obtain: stripInlineMarkdown(cells[5]),
          detail: parseSpecialEnchantDetail(id)
        })
      }
      continue
    }

    // Legacy fallback detail bullets: - <span id="enchant-overclocking" ...></span>**超頻**：...
    if (trimmed.startsWith('- ') && trimmed.includes('id="enchant-')) {
      const ids = [...trimmed.matchAll(/id="enchant-([a-z0-9_]+)"/g)].map((m) => m[1])
      const cleanDetail = stripParentheticalNotes(stripInlineMarkdown(trimmed.slice(2)))
      for (const id of ids) {
        const entry = byId.get(id)
        if (entry && cleanDetail) {
          entry.detail = cleanDetail
        }
      }
    }
  }
  return byId
}

function parseTableRow(line) {
  const trimmed = line.trim().replace(/^\|/, '').replace(/\|$/, '')
  return trimmed.split('|').map((cell) => cell.trim())
}

function isSeparatorRow(cells) {
  return cells.length > 0 && cells.every((c) => /^:?-{3,}:?$/.test(c))
}

function extractFirstCodeToken(cell) {
  const m = cell.match(/`([a-z0-9][a-z0-9_.-]*)`/)
  return m ? m[1] : null
}

function buildCompactTable(headerLabels, rawRows) {
  // Drop purely visual icon columns (e.g. "圖示")
  const keepCols = []
  for (let c = 0; c < headerLabels.length; c++) {
    if (headerLabels[c] === '圖示') continue
    keepCols.push(c)
  }
  if (keepCols.length === 0 || rawRows.length === 0) return null

  const headers = keepCols.map((c) => headerLabels[c])
  const rows = []
  for (const row of rawRows.slice(0, MAX_TABLE_ROWS)) {
    const cells = keepCols.map((c) => simplifyCell(stripInlineMarkdown(row[c] || '')))
    if (cells.some((cell) => cell.length > 0)) {
      rows.push(cells)
    }
  }
  if (rows.length === 0) return null
  return { headers, rows }
}

function isUsableLine(rawClean) {
  const withoutNotes = stripParentheticalNotes(rawClean)
  if (!withoutNotes || withoutNotes.length < 4) return false
  if (/[：:]$/.test(withoutNotes)) return false
  if (NOISE_LINE_RE.test(withoutNotes)) return false
  return true
}

function parseRecipeSlotObject(rawObj) {
  if (!rawObj) return null
  const iconMatch = rawObj.match(/\bicon\s*:\s*['"]([^'"]+)['"]/)
  const nameMatch = rawObj.match(/\bname\s*:\s*['"]([^'"]+)['"]/)
  if (!nameMatch) return null
  const countMatch = rawObj.match(/\bcount\s*:\s*(\d+)/)
  const slot = {
    name: stripInlineMarkdown(nameMatch[1])
  }
  if (iconMatch && iconMatch[1].startsWith('/')) {
    slot.icon = iconMatch[1]
  }
  const count = countMatch ? Number.parseInt(countMatch[1], 10) : 1
  if (Number.isFinite(count) && count > 1) {
    slot.count = count
  }
  return slot
}

function parseCraftingRecipeTag(block) {
  const slotsMatch = block.match(/:slots\s*=\s*"\[([\s\S]*?)\]"/)
  const outputMatch = block.match(/:output\s*=\s*"(\{[\s\S]*?\})"/)
  if (!slotsMatch || !outputMatch) return null

  const output = parseRecipeSlotObject(outputMatch[1])
  if (!output) return null

  const rawTokens = slotsMatch[1].match(/null|\{[^}]*\}/g) || []
  const slots = Array.from({ length: 9 }, (_, idx) => {
    const token = rawTokens[idx]
    if (!token || token === 'null') return null
    return parseRecipeSlotObject(token)
  })
  if (!slots.some(Boolean)) return null

  const shapeless = /\bshapeless\b/.test(block)
  return shapeless ? { shapeless: true, slots, output } : { slots, output }
}

function parseItemMarkdown(filePath) {
  const raw = fs.readFileSync(filePath, 'utf8')
  const withoutFm = raw.replace(/^---\r?\n[\s\S]*?\r?\n---(?:\r?\n|$)/, '')
  const withoutScript = withoutFm.replace(/<script\b[\s\S]*?<\/script>/gi, '')
  const lines = withoutScript.split(/\r?\n/)

  let pageTitle = ''
  const introLines = []
  const infobox = []
  let currentH2 = null
  let currentH3 = null
  const obtainLines = []
  let obtainTable = null
  let obtainRecipe = null
  const usageLines = []
  let usageTable = null
  let usageRecipe = null
  const h3UsageByName = new Map() // itemName -> string[]
  const catalogKinds = []
  const explicitItems = new Map() // key -> { name }
  const summaryByName = new Map() // itemName -> { what?, obtain? }
  const modelPaths = new Set()
  const pageImages = []

  for (const m of withoutScript.matchAll(/withBase\('(\/(?:images|textures)\/[^']+\.png)'\)/gi)) {
    pageImages.push(m[1])
  }
  const slugHint = path.basename(filePath, '.md').split('-').pop() || ''
  const pageImage =
    pageImages.find((img) => slugHint && img.toLowerCase().includes(slugHint.toLowerCase())) ||
    pageImages[0] ||
    null

  for (const m of withoutScript.matchAll(/\/textures\/(?:item|block)\/custom\/([a-z0-9_/-]+)\.png/gi)) {
    const clean = m[1].replace(/__(?:off|on|up|down|north|south|east|west).*$/i, '')
    if (clean) modelPaths.add(clean.toLowerCase())
  }
  for (const m of withoutScript.matchAll(/<CatRealmItemIds[^>]*kind="([^"]+)"/g)) {
    catalogKinds.push(m[1])
  }

  let inIntro = false
  let inInfobox = false
  let inFigure = false
  let inDetails = false
  let inComponent = false
  let i = 0

  while (i < lines.length) {
    const line = lines[i]
    const trimmed = line.trim()

    if (trimmed === '<div class="mc-item-intro">') {
      inIntro = true
      i++
      continue
    }
    if (trimmed === '<div class="mc-item-infobox">') {
      inIntro = false
      inInfobox = true
      i++
      continue
    }
    if (trimmed === '</div>') {
      if (inFigure) {
        inFigure = false
      } else if (inInfobox) {
        inInfobox = false
      } else if (inIntro) {
        inIntro = false
      }
      i++
      continue
    }

    if (trimmed.startsWith('<figure') || trimmed.startsWith('<div class="mc-block-showcase')) {
      inFigure = true
      i++
      continue
    }
    if (inFigure) {
      if (trimmed.includes('</figure>')) inFigure = false
      i++
      continue
    }

    if (trimmed.startsWith('<details') || /^:::\s*details\b/.test(trimmed)) {
      inDetails = true
      i++
      continue
    }
    if (trimmed.startsWith('</details>') || (inDetails && trimmed === ':::')) {
      inDetails = false
      i++
      continue
    }

    if (inComponent) {
      if (trimmed.endsWith('/>') || trimmed.includes('</CatRealm')) inComponent = false
      i++
      continue
    }
    if (trimmed.startsWith('<CatRealmCraftingRecipe')) {
      const tagLines = [line]
      while (!lines[i].trim().endsWith('/>') && !lines[i].includes('</CatRealmCraftingRecipe>') && i + 1 < lines.length) {
        i++
        tagLines.push(lines[i])
      }
      const parsedRecipe = parseCraftingRecipeTag(tagLines.join('\n'))
      if (parsedRecipe) {
        if (currentH2 === '獲取方式' && !obtainRecipe) {
          obtainRecipe = parsedRecipe
        } else if (currentH2 === '使用方法' && !usageRecipe) {
          usageRecipe = parsedRecipe
        }
      }
      i++
      continue
    }
    if (trimmed.startsWith('<CatRealm')) {
      if (!trimmed.endsWith('/>') && !trimmed.includes('</CatRealm')) inComponent = true
      i++
      continue
    }

    if (trimmed === '---' || trimmed.startsWith('相關頁面：')) break

    const h1Match = trimmed.match(/^#\s+(.+)$/)
    if (h1Match && !pageTitle) {
      pageTitle = stripInlineMarkdown(h1Match[1])
      i++
      continue
    }

    const h2Match = trimmed.match(/^##\s+(.+?)(?:\s*\{#[^}]+\})?$/)
    if (h2Match) {
      inIntro = false
      inInfobox = false
      currentH3 = null
      currentH2 = stripInlineMarkdown(h2Match[1])
      i++
      continue
    }

    const h3Match = trimmed.match(/^###\s+(.+?)(?:\s*\{#[^}]+\})?$/)
    if (h3Match) {
      currentH3 = stripInlineMarkdown(h3Match[1])
      if (currentH2 === '使用方法' && !h3UsageByName.has(currentH3)) {
        h3UsageByName.set(currentH3, [])
      }
      i++
      continue
    }

    // Skip callouts to keep cards focused
    if (trimmed.startsWith('>')) {
      i++
      continue
    }

    // Markdown tables
    if (trimmed.startsWith('|') && i + 1 < lines.length && lines[i + 1].trim().startsWith('|')) {
      const headerCells = parseTableRow(trimmed)
      const sepCells = parseTableRow(lines[i + 1])
      if (isSeparatorRow(sepCells)) {
        const tableRows = []
        i += 2
        while (i < lines.length && lines[i].trim().startsWith('|')) {
          tableRows.push(parseTableRow(lines[i]))
          i++
        }

        const headerLabels = headerCells.map(stripInlineMarkdown)

        if (inInfobox) {
          for (const row of tableRows) {
            const k = stripInlineMarkdown(row[0] || '')
            const v = simplifyCell(stripInlineMarkdown(row[1] || ''))
            if (k && v) {
              infobox.push([k, v])
            }
          }
          continue
        }

        const idCol = headerLabels.findIndex((h) => h === '物品 ID' || h === '代碼')
        const nameCol = headerLabels.findIndex((h) => h === '名稱' || h === '物品' || h === '鑰匙')

        if (idCol >= 0) {
          for (const row of tableRows) {
            const key = extractFirstCodeToken(row[idCol] || '')
            if (!key || explicitItems.has(key)) continue
            const itemName = nameCol >= 0 ? stripInlineMarkdown(row[nameCol] || '') : pageTitle
            const rowImgMatch = row.join(' ').match(/withBase\('(\/(?:images|textures)\/[^']+\.png)'\)/i)
            explicitItems.set(key, {
              name: itemName || pageTitle,
              image: rowImgMatch ? rowImgMatch[1] : null
            })
          }
          continue
        }

        // Capture structured tables inside 獲取方式 / 使用方法 / 其他機率分節
        if (currentH2 === '獲取方式' && !obtainTable) {
          obtainTable = buildCompactTable(headerLabels, tableRows)
        } else if (currentH2 === '使用方法' && !usageTable) {
          usageTable = buildCompactTable(headerLabels, tableRows)
        } else if (currentH2 === '其他' && currentH3 && currentH3.includes('機率') && !usageTable) {
          usageTable = buildCompactTable(headerLabels, tableRows)
        } else if (currentH2 === '其他' && nameCol >= 0) {
          // Harvest per-item retail price / summary from "價格與用途總覽" tables (e.g. utility-items.md)
          for (const row of tableRows) {
            const itemName = stripInlineMarkdown(row[nameCol] || '')
            if (!itemName) continue
            const info = summaryByName.get(itemName) || {}
            for (let c = 0; c < headerLabels.length && c < row.length; c++) {
              if (c === nameCol || headerLabels[c] === '圖示') continue
              const col = headerLabels[c]
              const val = stripInlineMarkdown(row[c] || '')
              if (!val) continue
              if (/零售價|價格/.test(col)) {
                info.obtain = `零售價 ${val}`
              } else if (/用途|摘要|行為|個性|效果/.test(col)) {
                info.what = simplifySentence(val, true)
              }
            }
            if (info.what || info.obtain) {
              summaryByName.set(itemName, info)
            }
          }
        }
        continue
      }
    }

    if (inDetails || inInfobox || !trimmed || trimmed.startsWith('<')) {
      i++
      continue
    }

    // Intro text (before first H2)
    if (!currentH2) {
      const cleaned = stripInlineMarkdown(trimmed)
      if (cleaned && !NOISE_LINE_RE.test(cleaned)) {
        introLines.push(cleaned)
      }
      i++
      continue
    }

    // Skip indented sub-bullets so summaries stay crisp
    if (/^\s{2,}[-*]\s+/.test(line)) {
      i++
      continue
    }

    const bulletMatch = trimmed.match(/^[-*]\s+(.+)$/)
    const contentText = bulletMatch ? bulletMatch[1] : (!trimmed.startsWith('|') ? trimmed : '')
    const rawClean = stripInlineMarkdown(contentText)

    if (currentH2 === '獲取方式' && isUsableLine(rawClean) && obtainLines.length < MAX_OBTAIN_LINES) {
      obtainLines.push(simplifySentence(rawClean, true))
    } else if (currentH2 === '使用方法' && isUsableLine(rawClean)) {
      const simplified = simplifySentence(rawClean, true)
      if (currentH3) {
        const arr = h3UsageByName.get(currentH3)
        if (arr && arr.length < MAX_USAGE_LINES) {
          arr.push(simplified)
        }
      }
      if (usageLines.length < MAX_USAGE_LINES) {
        usageLines.push(simplified)
      }
    } else if (
      currentH2 === '其他' &&
      currentH3 &&
      currentH3.includes('機率') &&
      rawClean.includes('%') &&
      isUsableLine(rawClean) &&
      usageLines.length <= MAX_USAGE_LINES
    ) {
      usageLines.push(simplifySentence(rawClean, true))
    } else if (
      currentH2 === '其他' &&
      currentH3 &&
      currentH3.includes('獲取方法') &&
      /^\d+\.\s+/.test(trimmed) &&
      isUsableLine(rawClean) &&
      obtainLines.length < MAX_OBTAIN_LINES + 3
    ) {
      const prefix = `${currentH3}：`
      if (!obtainLines.includes(prefix)) {
        obtainLines.push(prefix)
      }
      obtainLines.push(simplifySentence(rawClean, true))
    }
    i++
  }

  return {
    pageTitle,
    what: simplifySentence(introLines.join(' ').trim(), false),
    infobox,
    obtain: obtainLines,
    obtainTable,
    obtainRecipe,
    usage: usageLines,
    usageTable,
    usageRecipe,
    h3UsageByName,
    summaryByName,
    catalogKinds,
    explicitItems,
    modelPaths: [...modelPaths],
    pageImage
  }
}

function filterTableForItem(table, itemName) {
  if (!table || !itemName || table.rows.length <= 1) return null
  // Only filter if first column looks like an item/key name column matching this exact item
  const firstHeader = table.headers[0] || ''
  if (!/^(?:名稱|物品|鑰匙|類型|寶箱)$/.test(firstHeader)) return null
  const matched = table.rows.filter((r) => r[0] === itemName)
  if (matched.length === 1) {
    return { headers: table.headers, rows: matched }
  }
  return null
}

const LABYRINTH_TIER_LABELS = {
  common: '一般',
  rare: '稀有',
  legendary: '傳說',
  mythic: '神話'
}

const FISHING_METHOD_LABELS = {
  hand: '空手抓取',
  net: '網子撈捕',
  rod: '釣竿垂釣'
}

const FISHING_RARITY_LABELS = {
  common: '一般',
  uncommon: '少見',
  rare: '稀有',
  ancient: '遠古'
}

function sanitizeNoEllipsis(text) {
  return String(text || '').replace(/\.\.\.|…/g, '').trim()
}

function parseCreatureMarkdown(filePath) {
  const raw = fs.readFileSync(filePath, 'utf8')
  const withoutFm = raw.replace(/^---\r?\n[\s\S]*?\r?\n---(?:\r?\n|$)/, '')
  const withoutScript = withoutFm.replace(/<script\b[\s\S]*?<\/script>/gi, '')
  const lines = withoutScript.split(/\r?\n/)

  let title = ''
  let what = ''
  let image = null
  const infobox = []
  const bullets = []
  const tables = []

  let section = 'intro'
  let inTable = false
  let tableHeaders = null
  let tableRows = []
  let capturedInfobox = false

  function flushTable() {
    if (!inTable || !tableHeaders) {
      inTable = false
      tableHeaders = null
      tableRows = []
      return
    }
    const isInfobox =
      !capturedInfobox &&
      section === 'intro' &&
      tableHeaders.length === 2 &&
      tableHeaders[0] === '項目'
    const isSpawnEggTable = tableHeaders.some((h) => h.includes('物品 ID'))

    if (isInfobox) {
      capturedInfobox = true
      for (const row of tableRows) {
        const k = sanitizeNoEllipsis(simplifyCell(stripInlineMarkdown(row[0] || '')))
        const v = sanitizeNoEllipsis(simplifyCell(stripInlineMarkdown(row[1] || '')))
        if (k && v) infobox.push([k, v])
      }
    } else if (!isSpawnEggTable) {
      const compact = buildCompactTable(tableHeaders, tableRows)
      if (compact) {
        tables.push({ section, table: compact })
      }
    }
    inTable = false
    tableHeaders = null
    tableRows = []
  }

  for (const line of lines) {
    const trimmed = line.trim()
    if (!image) {
      const imgMatch = trimmed.match(/withBase\('(\/(?:images|textures)\/[^']+)'\)/)
      if (imgMatch) {
        image = imgMatch[1]
      }
    }

    if (trimmed.startsWith('|')) {
      const cells = parseTableRow(trimmed)
      if (!inTable) {
        tableHeaders = cells.map((c) => stripInlineMarkdown(c))
        tableRows = []
        inTable = true
      } else if (!isSeparatorRow(cells)) {
        tableRows.push(cells)
      }
      continue
    }
    if (inTable) {
      flushTable()
    }

    if (trimmed.startsWith('# ')) {
      title = stripInlineMarkdown(trimmed.slice(2))
      section = 'intro'
      continue
    }
    if (trimmed.startsWith('## ')) {
      section = stripInlineMarkdown(trimmed.slice(3))
      continue
    }
    if (trimmed.startsWith('### ')) {
      continue
    }
    if (!trimmed || trimmed === '---' || trimmed.startsWith('>') || trimmed.startsWith('<') || trimmed.startsWith('返回 ') || trimmed.startsWith('相關頁面')) {
      continue
    }
    if (section.includes('生怪蛋') || section.includes('相關連結')) {
      continue
    }

    if (section === 'intro' && !what) {
      const cleaned = sanitizeNoEllipsis(stripInlineMarkdown(trimmed))
      if (cleaned) {
        what = cleaned
      }
      continue
    }

    if (trimmed.startsWith('- ')) {
      const cleaned = sanitizeNoEllipsis(stripParentheticalNotes(stripInlineMarkdown(trimmed.slice(2))))
      if (cleaned && isUsableLine(cleaned) && bullets.length < 8) {
        bullets.push(cleaned)
      }
    }
  }
  if (inTable) {
    flushTable()
  }

  return { title, what, image, infobox, bullets, tables }
}

function buildCreatures(pages) {
  const {
    LABYRINTH_BOSS_CREATURES,
    LABYRINTH_HOSTILE_MOBS,
    LABYRINTH_FRIENDLY_CREATURES
  } = loadTsModule(path.join(DOCS_DIR, '.vitepress', 'theme', 'data', 'labyrinthCreatureData.ts'))
  const { LEISURE_FISHING_CREATURES } = loadTsModule(
    path.join(DOCS_DIR, '.vitepress', 'theme', 'data', 'leisureFishingData.ts')
  )

  const creatures = {}

  // 1. Boss Trial bosses (3)
  const bossTrialFiles = [
    ['boss_trial.tri_mage', 'tri-mage'],
    ['boss_trial.banner_warlord', 'banner-warlord'],
    ['boss_trial.crystal_colossus', 'crystal-colossus']
  ]
  for (const [key, slug] of bossTrialFiles) {
    const mdPath = path.join(CREATURES_DIR, 'boss-trial-bosses', `${slug}.md`)
    if (!fs.existsSync(mdPath)) continue
    const parsed = parseCreatureMarkdown(mdPath)
    const entry = {
      key,
      name: parsed.title,
      category: 'boss_trial',
      categoryLabel: '首領試煉',
      badge: '首領',
      what: parsed.what,
      infobox: parsed.infobox,
      obtain: [
        '首領試煉進場隨機抽選三組首領之一，須於 15 分鐘內擊倒主首領，通關開啟全隊共享結算寶箱。'
      ],
      usage: parsed.bullets,
      pagePath: `/creatures/boss-trial-bosses/${slug}.html`,
      image: parsed.image
    }
    if (parsed.tables.length > 0) {
      entry.usageTable = parsed.tables[0].table
    }
    creatures[key] = entry
  }

  // 2. Emergency Task bosses (3)
  const emergencyFiles = [
    ['emergency_task.gorge', 'gorge'],
    ['emergency_task.bouncer', 'bouncer'],
    ['emergency_task.strider', 'strider']
  ]
  for (const [key, slug] of emergencyFiles) {
    const mdPath = path.join(CREATURES_DIR, 'emergency-task-bosses', `${slug}.md`)
    if (!fs.existsSync(mdPath)) continue
    const parsed = parseCreatureMarkdown(mdPath)
    creatures[key] = {
      key,
      name: parsed.title,
      category: 'emergency_task',
      categoryLabel: '緊急任務',
      badge: '瘋魔',
      what: parsed.what,
      infobox: parsed.infobox,
      obtain: [
        '每晚 21:00 緊急任務隨機出現，同分流玩家共同討伐；血量依參戰人數計算（每人 2,000）。'
      ],
      usage: parsed.bullets,
      pagePath: `/creatures/emergency-task-bosses/${slug}.html`,
      image: parsed.image
    }
  }

  // 3. Labyrinth shared pages + bosses (7), hostiles (36), friendlies (24)
  pages['/creatures/labyrinth/bosses.html'] = {
    title: '迷宮遠征 Boss 生物',
    what: '迷宮遠征每 5 層（第 5 至 35 層）為精英層，由該區專屬精英 Boss 鎮守大廳，擊倒第 35 層無光君主即算通關。',
    infobox: [],
    obtain: [
      '精英平時沉睡於大廳中，被打、靠近或發出聲響即會甦醒。',
      '每名精英必掉同級迷宮鑰匙與 1 件傳說寶箱品質的魔法裝備；擊倒後開啟寶庫寶箱、撤離陣與攀爬傳送陣。'
    ],
    usage: [
      '一般精英回復副手魔力水晶 19.2 點，最終關主無光君主回復 80 點。',
      '所有戰利品皆須站上撤離陣成功撤離才能帶回領地。'
    ]
  }
  for (const boss of LABYRINTH_BOSS_CREATURES) {
    const key = `labyrinth.boss.${boss.key}`
    const entry = {
      key,
      name: boss.name,
      category: 'labyrinth_boss',
      categoryLabel: '迷宮 Boss',
      badge: boss.isFinalBoss ? '最終關主' : '精英',
      what: boss.isFinalBoss
        ? `${boss.name}是迷宮遠征「${boss.zone}」第 ${boss.floor} 層的最終關主，打倒即算通關。`
        : `${boss.name}是迷宮遠征「${boss.zone}」第 ${boss.floor} 層鎮守精英，擊倒後開啟寶庫寶箱與撤離陣。`,
      infobox: [
        ['出沒區域', boss.zone],
        ['鎮守樓層', `第 ${boss.floor} 層`],
        ['定位', boss.isFinalBoss ? '最終關主' : '區域精英'],
        ['魔力球回復', `${boss.manaRestore} 點`]
      ],
      pagePath: '/creatures/labyrinth/bosses.html',
      image: boss.modelImage
    }
    if (boss.specialNote) {
      entry.usage = [
        sanitizeNoEllipsis(boss.specialNote),
        '一般精英必掉同級迷宮鑰匙與 1 件傳說寶箱品質魔法裝備；須站上撤離陣帶出戰利品。'
      ]
    }
    creatures[key] = entry
  }

  pages['/creatures/labyrinth/hostile.html'] = {
    title: '迷宮遠征敵對生物',
    what: '迷宮遠征 7 大區域共有 35 種區域敵對怪物與 1 種全區出口特殊敵人（寶箱怪），須擊倒當層所有敵對生物才可開啟出口。',
    infobox: [],
    obtain: [
      '打倒掉落金幣、經驗與魔力球（一般小怪 9.6 點、寶箱怪 19.2 點）；普通層最後一隻怪物有 30% 機率掉落稀有迷宮鑰匙。'
    ],
    usage: [
      '當層剩餘 3 隻以內時，剩餘怪物會顯示紅色外框方便尋找。',
      '對敵人施加緩速、冰凍或麻痺會產生最多 2 秒破綻，期間命中破綻的魔法傷害提高 25%。'
    ]
  }
  for (const mob of LABYRINTH_HOSTILE_MOBS) {
    const key = `labyrinth.hostile.${mob.key}`
    const entry = {
      key,
      name: mob.name,
      category: 'labyrinth_hostile',
      categoryLabel: '迷宮敵對',
      badge: mob.isMimic ? '寶箱怪' : mob.zone,
      what: mob.isMimic
        ? '寶箱怪是迷宮遠征普通層清完怪物後，出口第二個寶箱有 25% 機率偽裝而成的特殊敵人。'
        : `${mob.name}是迷宮遠征「${mob.zone}」（${mob.floors}）的區域敵對怪物，須擊倒當層全部敵對生物才會開啟出口。`,
      infobox: [
        ['出沒區域', mob.zone],
        ['出沒樓層', mob.floors],
        ['魔力球回復', `${mob.manaRestore} 點`]
      ],
      pagePath: '/creatures/labyrinth/hostile.html',
      image: mob.modelImage
    }
    if (mob.isMimic) {
      entry.obtain = ['擊倒噴出 2 倍金幣與 5 倍經驗，並回復副手魔力水晶 19.2 點。']
    }
    creatures[key] = entry
  }

  pages['/creatures/labyrinth/fantasy.html'] = {
    title: '迷宮遠征奇幻生物',
    what: '迷宮遠征七大區域共棲息 24 種奇幻生物（各有一般與異色外觀，共 48 個生物圖鑑條目），不算敵人、無須擊倒。',
    infobox: [],
    obtain: [
      '在迷宮中遇見即解鎖對應外觀的生物圖鑑（一般與異色分開計算）。',
      '持空的捕捉瓶對奇幻生物按使用鍵可裝瓶，須於精英層成功撤離才能帶回領地。'
    ],
    usage: [
      '靠近時會逃跑（稀有以上還會瞬移），建議準備好捕捉瓶後再接近。'
    ]
  }
  for (const friendly of LABYRINTH_FRIENDLY_CREATURES) {
    const key = `labyrinth.friendly.${friendly.key}`
    const tierLabel = LABYRINTH_TIER_LABELS[friendly.tier] || friendly.tier
    creatures[key] = {
      key,
      name: friendly.name,
      category: 'labyrinth_friendly',
      categoryLabel: '迷宮奇幻',
      badge: tierLabel,
      what: `${friendly.name}棲息於迷宮遠征「${friendly.zone}」（${friendly.floorRange}），具一般與「${friendly.shinyName}」異色外觀，可用捕捉瓶裝瓶帶回領地。`,
      infobox: [
        ['棲息區域', friendly.zone],
        ['出沒樓層', friendly.floorRange],
        ['稀有度', tierLabel],
        ['異色外觀', friendly.shinyName],
        ['逃跑特性', friendly.canTeleport ? '靠近會逃跑並可能瞬移' : '靠近會逃跑']
      ],
      pagePath: '/creatures/labyrinth/fantasy.html',
      image: friendly.modelImage,
      imageVariants: [
        ['一般', friendly.modelImage],
        ['異色', friendly.shinyModelImage]
      ]
    }
  }

  // 4. Leisure Fishing creatures (144)
  pages['/creatures/leisure-fishing-creatures.html'] = {
    title: '海洋生物',
    what: '悠閒釣魚海域共收錄 144 種海洋生物，生成於玩家周圍 16～44 格（體型小／中／大機率 90%／9%／1%）。',
    infobox: [],
    obtain: [
      '依種類分為空手抓取（35 種）、網子撈捕（34 種）與釣竿垂釣（75 種），部分為春／夏／秋／冬限定。'
    ],
    usage: [
      '生的海洋生物不能直接食用，可放入熔爐（10 秒）、煙燻爐（5 秒）或營火（30 秒）烤熟食用並解鎖食譜圖鑑。',
      '對空中右鍵可將捕獲的活體放進準星 5 格內水裡。'
    ]
  }
  for (const fish of LEISURE_FISHING_CREATURES) {
    const key = `fishing.${fish.key}`
    const methodLabel = FISHING_METHOD_LABELS[fish.method] || fish.method
    const rarityLabel = FISHING_RARITY_LABELS[fish.rarity] || fish.rarity
    const seasonLabel = fish.season ? `${fish.season}季限定` : '全季'
    const traits = []
    if (fish.bite) {
      traits.push(`主動追咬（${fish.bite.range}，傷害 ${fish.bite.multiplier}×${fish.bite.poison ? '＋中毒' : ''}）`)
    }
    if (fish.touchPoison) traits.push('觸碰中毒')
    if (fish.electric) traits.push('觸碰觸電（2 點傷害＋緩慢 II 2 秒）')
    if (fish.stationary) traits.push('固定不動')

    const infobox = [
      ['棲息海域', fish.zone],
      ['捕獲方式', methodLabel],
      ['出現季節', seasonLabel],
      ['稀有度', rarityLabel],
      ['離水耐受', fish.dryOut],
      ['熟食名稱', fish.cookedName]
    ]
    if (traits.length > 0) {
      infobox.push(['特殊特性', traits.join('；')])
    }

    const traitSentence = traits.length > 0 ? `；具${traits.join('、')}特性。` : '。'
    creatures[key] = {
      key,
      name: fish.name,
      category: 'fishing',
      categoryLabel: '海洋生物',
      badge: rarityLabel,
      what: `${fish.name}棲息於悠閒釣魚「${fish.zone}」（${seasonLabel}），以${methodLabel}捕獲${traitSentence}`,
      infobox,
      pagePath: '/creatures/leisure-fishing-creatures.html',
      image: fish.modelImage
    }
  }

  // 5. Companion & special world entities (7): 6 elemental Nekodragons + Mana Ball
  const nekoPath = path.join(CREATURES_DIR, 'nekodragon.md')
  if (fs.existsSync(nekoPath)) {
    const parsed = parseCreatureMarkdown(nekoPath)
    const formsTable = parsed.tables.find((t) => t.section.includes('型態'))?.table
    const skillsTable = parsed.tables.find((t) => t.section.includes('戰鬥'))?.table

    const nekoPage = {
      title: parsed.title || '貓龍',
      what: parsed.what,
      infobox: [],
      obtain: [
        '須以龍蛋孵化機孵化產出小貓龍與龍蛋殼，再以龍蛋殼合成龍哨子綁定。',
        '餵食貓龍成長餐推進成長：0 份小貓龍、20 份龍女、40 份可騎乘戰鬥龍態、50 份解鎖屬性大絕。'
      ],
      usage: parsed.bullets.slice(0, 6)
    }
    if (formsTable) nekoPage.obtainTable = formsTable
    if (skillsTable) nekoPage.usageTable = skillsTable
    pages['/creatures/nekodragon.html'] = nekoPage

    const nekodragonSpecs = [
      ['fire', '火焰貓龍', '火焰', '19%', '火焰槍式吐息', '焚天火環', '朝目標噴射 1.5 秒火焰並使其著火（對迷你終界主島首領龍打不痛）。'],
      ['ice', '冰凍貓龍', '冰凍', '19%', '寒氣吐息', '永凍領域', '噴吐寒氣並施加冷凍效果。'],
      ['storm', '風暴貓龍', '風暴', '19%', '風刃', '颶風之眼', '放出交叉成 X 形的風刃，穿透沿途生物並擊退。'],
      ['thunder', '雷暴貓龍', '雷暴', '19%', '落雷', '萬雷天降', '於目標頭頂聚集雷雲後落雷，傷害目標與周圍。'],
      ['earth', '土石貓龍', '土石', '19%', '隕石', '隕石雨', '召喚隕石自目標頭頂砸落，對周圍造成傷害並彈開。'],
      ['void', '虛空貓龍', '虛空', '5%', '虛空能量球', '虛空黑洞', '蓄力吐出略帶追蹤效果的能量球，命中後炸開並擊退。']
    ]
    for (const [elKey, name, elLabel, odds, normalSkill, ultSkill, skillDesc] of nekodragonSpecs) {
      const key = `creature.nekodragon.${elKey}`
      creatures[key] = {
        key,
        name,
        category: 'other',
        categoryLabel: '夥伴與實體',
        badge: elLabel,
        what: `${name}是透過龍蛋孵化機孵出的${elLabel}屬性貓龍（孵化機率 ${odds}），具備小貓龍、龍女與可騎乘戰鬥龍態三種成長型態。`,
        infobox: [
          ['屬性色系', `${elLabel}（孵化機率 ${odds}）`],
          ['普通招式', `${normalSkill}（6 魔力）`],
          ['屬性大絕', `${ultSkill}（40 魔力，50 份成長餐解鎖）`],
          ['控制道具', '龍哨子（召喚、切換型態、下令施法）'],
          ['成長上限', '貓龍成長餐 50 份（20 龍女／40 龍態／50 大絕）']
        ],
        usage: [
          `${elLabel}招式（${normalSkill}／${ultSkill}）：${skillDesc}`,
          '所有貓龍共用主人副手的魔力水晶；大絕冷卻 60 秒，須吃滿 50 份成長餐且面對首領／百血以上敵人或周圍 3 隻以上敵人。'
        ],
        pagePath: '/creatures/nekodragon.html',
        image: `/images/creatures/nekodragon_dragon_${elKey}.png`,
        imageVariants: [
          ['龍態', `/images/creatures/nekodragon_dragon_${elKey}.png`],
          ['龍女', `/images/creatures/nekodragon_girl_${elKey}.png`],
          ['小貓龍', `/images/creatures/nekodragon_cat_${elKey}.png`]
        ]
      }
    }
  }

  const manaBallPath = path.join(CREATURES_DIR, 'mana-ball.md')
  if (fs.existsSync(manaBallPath)) {
    const parsed = parseCreatureMarkdown(manaBallPath)
    const sourceTable = parsed.tables[0]?.table
    const entry = {
      key: 'creature.mana_ball',
      name: parsed.title || '魔力球',
      category: 'other',
      categoryLabel: '夥伴與實體',
      badge: '場地實體',
      what: parsed.what,
      infobox: [
        ['尺寸外觀', '小、中、大（依魔力多寡）'],
        ['存活時間', '掉落後 5 分鐘消失'],
        ['補給方式', '主手或副手持魔力水晶靠近自動吸附']
      ],
      obtain: [
        '可透過迷宮遠征擊殺怪物、投擲魔力瓶或站在魔力空島領地上產生。'
      ],
      usage: parsed.bullets,
      pagePath: '/creatures/mana-ball.html',
      image: parsed.image || '/textures/item/custom/magic_system/mana_ball/l.png',
      imageVariants: [
        ['大', '/textures/item/custom/magic_system/mana_ball/l.png'],
        ['中', '/textures/item/custom/magic_system/mana_ball/m.png'],
        ['小', '/textures/item/custom/magic_system/mana_ball/s.png']
      ]
    }
    if (sourceTable) entry.obtainTable = sourceTable
    creatures['creature.mana_ball'] = entry
  }

  return creatures
}

function main() {
  const dataVersion = readDataVersion()
  const { MAGIC_WEAPONS, MAGIC_ELEMENTS } = loadTsModule(
    path.join(DOCS_DIR, '.vitepress', 'theme', 'data', 'magicSystemData.ts')
  )
  const { ITEM_CATALOG_CONFIGS } = loadTsModule(
    path.join(DOCS_DIR, '.vitepress', 'theme', 'data', 'itemCatalogData.ts')
  )

  const elements = {}
  for (const el of MAGIC_ELEMENTS) {
    elements[el.key] = {
      name: el.name,
      enName: el.enName,
      color: el.color
    }
  }

  // 1. Magic weapons (45 weapons, 100 skills)
  const magicWeapons = {}
  let totalSkills = 0
  let mp4Count = 0
  for (const weapon of MAGIC_WEAPONS) {
    const itemKey = `magic_system.weapon.${weapon.key}`
    const skills = weapon.skills.map((sk) => {
      totalSkills++
      const mp4Path = path.join(MP4_DIR, `${sk.key}.mp4`)
      const hasMp4 = fs.existsSync(mp4Path)
      const mp4Info = hasMp4 ? readMp4PreviewMeta(mp4Path) : null
      if (hasMp4) mp4Count++
      const entry = {
        key: sk.key,
        name: sk.name,
        stage: sk.stage,
        costs: sk.costs,
        cooldown: sk.cooldown,
        description: sk.description,
        previewMp4: hasMp4 ? `/media/magic/${sk.key}.mp4` : null
      }
      if (mp4Info) {
        entry.mp4Codec = mp4Info.mp4Codec
        entry.previewMeta = mp4Info.previewMeta
      }
      return entry
    })
    const weaponTexRel = `/textures/item/custom/magic_system/weapon/${weapon.key}.png`
    const weaponEntry = {
      key: weapon.key,
      itemKey,
      name: weapon.name,
      enName: weapon.enName,
      rarity: weapon.rarity,
      group: weapon.group,
      elements: weapon.elements,
      pagePath: '/items/magic-weapons.html',
      skills
    }
    if (fs.existsSync(path.join(PUBLIC_DIR, weaponTexRel.slice(1)))) {
      weaponEntry.image = weaponTexRel
    }
    magicWeapons[itemKey] = weaponEntry
  }

  // 2. CatRealm items: standardized what / infobox / obtain(+table) / usage(+table)
  const specialEnchants = parseSpecialEnchants()
  const pages = {}
  const magicWeaponsMdPath = path.join(ITEMS_DIR, 'magic-weapons.md')
  if (fs.existsSync(magicWeaponsMdPath)) {
    const parsedMagic = parseItemMarkdown(magicWeaponsMdPath)
    const magicPageObj = {
      title: parsedMagic.pageTitle,
      what: parsedMagic.what,
      infobox: parsedMagic.infobox,
      obtain: parsedMagic.obtain,
      usage: parsedMagic.usage
    }
    if (parsedMagic.obtainTable) magicPageObj.obtainTable = parsedMagic.obtainTable
    if (parsedMagic.usageTable) magicPageObj.usageTable = parsedMagic.usageTable
    pages['/items/magic-weapons.html'] = magicPageObj
  }
  const items = {}
  const modelAliasMap = {}
  const mdFiles = fs
    .readdirSync(ITEMS_DIR)
    .filter((f) => f.endsWith('.md') && f !== 'magic-weapons.md')
    .sort()

  for (const file of mdFiles) {
    const slug = file.replace(/\.md$/, '')
    const pagePath = `/items/${slug}.html`
    const parsed = parseItemMarkdown(path.join(ITEMS_DIR, file))
    let registeredAny = false

    for (const kind of parsed.catalogKinds) {
      const cfg = ITEM_CATALOG_CONFIGS[kind]
      if (!cfg) continue
      for (const entry of cfg.items) {
        const itemEntry = {
          itemKey: entry.id,
          name: entry.name,
          pagePath
        }
        if (entry.icon) {
          itemEntry.image = entry.icon
        }

        if (kind === 'mimicry-card') {
          // For mimicry cards, entry.meta is the skill usage/cooldown and entry.note is passive/constraints
          if (entry.groupLabel) {
            const odds = MIMICRY_GROUP_ODDS[entry.groupLabel]
            itemEntry.obtain = odds
              ? `開啟能力卡包取得（${entry.groupLabel}：${odds}）。`
              : `開啟能力卡包取得（${entry.groupLabel}）。`
          }
          const usageList = []
          if (entry.meta) usageList.push(entry.meta)
          if (entry.note) usageList.push(entry.note)
          if (usageList.length > 0) itemEntry.usage = usageList
        } else if (kind === 'relics') {
          itemEntry.obtain = `${entry.groupLabel}（迷宮遠征寶箱／遺骸，須成功撤離）：一般寶箱 15%／稀有 30%／傳說 50%／神話 100%。`
          if (entry.note) {
            itemEntry.usage = [simplifySentence(entry.note, true)]
          }
        } else if (kind === 'cooked-seafood') {
          if (entry.meta) {
            itemEntry.obtain = entry.meta
          }
          if (entry.group === 'raw') {
            itemEntry.usage = [
              '生的不能吃，須放入熔爐（10 秒）、煙燻爐（5 秒）或營火（30 秒）烤熟後食用。',
              '對空中右鍵可放進準星 5 格內水裡。'
            ]
          } else {
            itemEntry.usage = ['食用後可回復飢餓值並解鎖食譜圖鑑，體型越大回復越多。']
          }
          if (entry.note) {
            itemEntry.usage.push(entry.note)
          }
        } else if (kind === 'style-gear') {
          const obtainParts = ['貓幣抽獎']
          if (entry.groupLabel) obtainParts.push(entry.groupLabel)
          if (entry.meta) obtainParts.push(entry.meta)
          itemEntry.obtain = obtainParts.join(' · ')
          if (entry.note) {
            itemEntry.usage = [entry.note, '功能、耐久度與附魔皆與原版底材相同，僅外觀不同。']
          }
        } else if (kind === 'season-weapons') {
          const parts = []
          if (entry.meta) parts.push(`${entry.meta} 王者牌位結算獎勵`)
          if (entry.groupLabel) parts.push(entry.groupLabel)
          if (parts.length > 0) itemEntry.obtain = parts.join(' · ')
          if (entry.note) itemEntry.usage = [entry.note]
        } else {
          const obtainParts = []
          if (entry.groupLabel) obtainParts.push(entry.groupLabel)
          if (entry.subGroupLabel) obtainParts.push(entry.subGroupLabel)
          if (entry.meta) obtainParts.push(entry.meta)
          if (obtainParts.length > 0) {
            itemEntry.obtain = obtainParts.join(' · ')
          }
          if (entry.note) {
            itemEntry.usage = [simplifySentence(entry.note, true)]
          }
        }

        items[entry.id] = itemEntry
        registeredAny = true
      }
    }

    for (const [itemKey, info] of parsed.explicitItems.entries()) {
      const itemName = info.name || parsed.pageTitle
      const itemEntry = {
        itemKey,
        name: itemName,
        pagePath
      }
      const itemImg = info.image || parsed.pageImage
      if (itemImg) {
        itemEntry.image = itemImg
      }
      const extra = parsed.summaryByName.get(itemName)
      if (extra?.what) itemEntry.what = extra.what
      if (extra?.obtain) itemEntry.obtain = extra.obtain

      const h3Lines = parsed.h3UsageByName.get(itemName)
      if (h3Lines && h3Lines.length > 0) {
        itemEntry.usage = h3Lines.slice(0, MAX_USAGE_LINES)
      }

      const matchedObtainRow = filterTableForItem(parsed.obtainTable, itemName)
      if (matchedObtainRow) {
        itemEntry.obtainTable = matchedObtainRow
      }
      const matchedUsageRow = filterTableForItem(parsed.usageTable, itemName)
      if (matchedUsageRow) {
        itemEntry.usageTable = matchedUsageRow
      }

      // Enrich enchant stones with per-enchant effect, limits, and full details from special-enchants.md
      if (itemKey.startsWith('enchant_breakthrough.stone.')) {
        const enchantId = itemKey.slice('enchant_breakthrough.stone.'.length)
        const ench = specialEnchants.get(enchantId)
        if (ench) {
          itemEntry.what = `${ench.name}（最高 ${ench.maxLevel} 級）：${ench.effect}`
          itemEntry.infobox = [
            ['類型', '突破材料（附魔石）'],
            ['最高等級', ench.maxLevel],
            ['可突破物品', ench.targets],
            ['衝突附魔', ench.conflicts],
            ['可堆疊數量', '1（不可堆疊）'],
            ['正常遊玩是否可以獲得', ench.obtain === '暫無' ? '不可以（目前暫無來源）' : '可以']
          ]
          if (ench.obtain === '暫無') {
            itemEntry.obtain = '目前尚未開放取得。'
          } else if (enchantId === 'infinite_durability') {
            itemEntry.obtain = '天魔滅世贏得冠軍取得（各分流冠軍隊伍的房主透過郵件獲得 1 顆）；不包含在首領試煉結算寶箱或王者賽季獎勵中。'
          } else if (RARE_ENCHANT_STONES.has(enchantId)) {
            itemEntry.obtain = '首領試煉結算寶箱掉落（稀有附魔石，單種：簡單 0.20%／普通 1.00%／困難 2.00%）；或王者賽季獎勵隨機 × 2。'
          } else if (ench.obtain && !ench.obtain.includes('首領試煉') && !ench.obtain.includes('賽季獎勵')) {
            itemEntry.obtain = ench.obtain
          } else {
            itemEntry.obtain = '首領試煉結算寶箱掉落（一般附魔石，單種約：簡單 1.36%／普通 1.82%／困難 2.05%）；或王者賽季獎勵隨機 × 2。'
          }
          const stoneUsage = ['於附魔突破台搭配對應精煉板、鑽石與經驗進行突破，僅成功時消耗。']
          if (ench.detail) {
            stoneUsage.push(ench.detail)
          }
          itemEntry.usage = stoneUsage
        }
      }

      // Enrich refining plates with exact drop odds and target tools/equipment
      if (itemKey.startsWith('enchant_breakthrough.plate.')) {
        const plateSlug = itemKey.slice('enchant_breakthrough.plate.'.length)
        itemEntry.obtain = plateSlug === 'tool'
          ? '首領試煉結算寶箱掉落（簡單 13.60%／普通 10.60%／困難 8.40%）；或王者賽季獎勵隨機 × 1。'
          : '首領試煉結算寶箱掉落（簡單 3.40%／普通 2.65%／困難 2.10%）；或王者賽季獎勵隨機 × 1。'
        const targetTools = PLATE_TARGETS[plateSlug]
        if (targetTools) {
          itemEntry.usage = [
            `適用裝備：${targetTools}`,
            '於附魔突破台搭配附魔石、鑽石與經驗進行突破，僅成功時消耗。'
          ]
        }
      }

      if (itemKey === 'mimicry_card_draw') {
        itemEntry.usage = [
          '主手拿著能力卡包按右鍵，直接抽出一張綁定本人的能力卡。',
          '開包機率：少見 95%（9 種，單張約 10.6%）、稀有 4%（6 種，單張約 0.67%）、史詩 1%（3 種，單張約 0.33%）。'
        ]
      }

      items[itemKey] = itemEntry
      registeredAny = true
    }

    if (parsed.catalogKinds.length === 0 && parsed.explicitItems.size === 0 && parsed.modelPaths.length > 0) {
      const syntheticKey = `wiki.${slug.replace(/-/g, '_')}`
      const syntheticEntry = {
        itemKey: syntheticKey,
        name: parsed.pageTitle,
        pagePath
      }
      if (parsed.pageImage) {
        syntheticEntry.image = parsed.pageImage
      }
      items[syntheticKey] = syntheticEntry
      for (const mp of parsed.modelPaths) {
        modelAliasMap[mp] = syntheticKey
      }
      registeredAny = true
    }

    if (registeredAny) {
      const pageObj = {
        title: parsed.pageTitle,
        what: parsed.what,
        infobox: parsed.infobox,
        obtain: parsed.obtain,
        usage: parsed.usage
      }
      if (parsed.obtainTable) pageObj.obtainTable = parsed.obtainTable
      if (parsed.obtainRecipe) pageObj.obtainRecipe = parsed.obtainRecipe
      if (parsed.usageTable) pageObj.usageTable = parsed.usageTable
      if (parsed.usageRecipe) pageObj.usageRecipe = parsed.usageRecipe
      pages[pagePath] = pageObj
    }
  }

  const creatures = buildCreatures(pages)

  const payload = {
    schemaVersion: SCHEMA_VERSION,
    dataVersion,
    baseUrl: SITE_BASE_URL,
    elements,
    magicWeapons,
    pages,
    items,
    creatures,
    modelAliases: modelAliasMap
  }

  fs.mkdirSync(path.dirname(OUTPUT_PATH), { recursive: true })
  fs.writeFileSync(OUTPUT_PATH, JSON.stringify(payload), 'utf8')

  const sizeKB = (fs.statSync(OUTPUT_PATH).size / 1024).toFixed(1)
  console.log(
    `Built ${path.relative(ROOT_DIR, OUTPUT_PATH)} (${sizeKB} KB, schema v${SCHEMA_VERSION}): ${Object.keys(magicWeapons).length} magic weapons (${totalSkills} skills, ${mp4Count} MP4s), ${Object.keys(items).length} items, ${Object.keys(creatures).length} creatures, ${Object.keys(modelAliasMap).length} model aliases.`
  )
}

main()
