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
const PUBLIC_DIR = path.join(DOCS_DIR, 'public')
const OUTPUT_PATH = path.join(PUBLIC_DIR, 'api', 'wiki-items.json')
const MP4_DIR = path.join(PUBLIC_DIR, 'media', 'magic')

const SITE_BASE_URL = 'https://icebearowob.github.io/CatRealm-Wiki'
const MAX_SECTIONS_PER_ITEM = 5
const MAX_LINES_PER_SECTION = 8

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
  // Replace inline <img ... alt="X" ...> with its alt text (e.g. 貓幣 icon -> 貓幣)
  s = s.replace(/<img\b[^>]*\balt="([^"]*)"[^>]*\/?>/gi, '$1')
  s = s.replace(/<[^>]+>/g, '')
  // Markdown links [text](url) -> text
  s = s.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
  // Bold / italic / strike / inline code
  s = s.replace(/\*\*([^*]+)\*\*/g, '$1')
  s = s.replace(/__([^_]+)__/g, '$1')
  s = s.replace(/~~([^~]+)~~/g, '$1')
  s = s.replace(/`([^`]+)`/g, '$1')
  s = s.replace(/\s+/g, ' ').trim()
  return s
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

function parseItemMarkdown(filePath) {
  const raw = fs.readFileSync(filePath, 'utf8')
  const withoutFm = raw.replace(/^---\r?\n[\s\S]*?\r?\n---(?:\r?\n|$)/, '')
  const withoutScript = withoutFm.replace(/<script\b[\s\S]*?<\/script>/gi, '')
  const lines = withoutScript.split(/\r?\n/)

  let pageTitle = ''
  let introLines = []
  let currentH2 = null
  let currentH3 = null
  const h2Blocks = []
  const h3ByName = new Map()
  const catalogKinds = []
  const explicitItems = new Map() // key -> { name, meta, note }
  const modelPaths = new Set()

  // Extract custom texture model paths for fallback ITEM_MODEL matching
  for (const m of withoutScript.matchAll(/\/textures\/(?:item|block)\/custom\/([a-z0-9_/-]+)\.png/gi)) {
    const clean = m[1].replace(/__(?:off|on|up|down|north|south|east|west).*$/i, '')
    if (clean) modelPaths.add(clean.toLowerCase())
  }

  for (const m of withoutScript.matchAll(/<CatRealmItemIds[^>]*kind="([^"]+)"/g)) {
    catalogKinds.push(m[1])
  }

  let inFigure = false
  let inDetails = false
  let inCallout = false
  let calloutTitle = ''
  let i = 0

  const pushBulletToCurrent = (text) => {
    const cleaned = stripInlineMarkdown(text)
    if (!cleaned) return
    if (currentH3) {
      let arr = h3ByName.get(currentH3)
      if (!arr) {
        arr = []
        h3ByName.set(currentH3, arr)
      }
      arr.push(cleaned)
    } else if (currentH2) {
      currentH2.lines.push(cleaned)
    }
  }

  while (i < lines.length) {
    const line = lines[i]
    const trimmed = line.trim()

    if (trimmed.startsWith('<figure') || trimmed.startsWith('<div class="mc-block-showcase')) {
      inFigure = true
      i++
      continue
    }
    if (inFigure) {
      if (trimmed.includes('</figure>') || trimmed === '</div>') {
        inFigure = false
      }
      i++
      continue
    }

    if (trimmed.startsWith('<details')) {
      inDetails = true
      i++
      continue
    }
    if (trimmed.startsWith('</details>')) {
      inDetails = false
      i++
      continue
    }

    // Stop before footer "相關頁面："
    if (trimmed === '---' || trimmed.startsWith('相關頁面：')) {
      break
    }

    // Headings
    const h1Match = trimmed.match(/^#\s+(.+)$/)
    if (h1Match && !pageTitle) {
      pageTitle = stripInlineMarkdown(h1Match[1])
      i++
      continue
    }

    const h2Match = trimmed.match(/^##\s+(.+?)(?:\s*\{#[^}]+\})?$/)
    if (h2Match) {
      const title = stripInlineMarkdown(h2Match[1])
      currentH3 = null
      currentH2 = { title, lines: [] }
      h2Blocks.push(currentH2)
      i++
      continue
    }

    const h3Match = trimmed.match(/^###\s+(.+?)(?:\s*\{#[^}]+\})?$/)
    if (h3Match) {
      currentH3 = stripInlineMarkdown(h3Match[1])
      if (!h3ByName.has(currentH3)) {
        h3ByName.set(currentH3, [])
      }
      i++
      continue
    }

    // Callout blocks (> [!TIP] / > [!WARNING] / > [!NOTE])
    if (trimmed.startsWith('>')) {
      const calloutHeader = trimmed.match(/^>\s*\[!(NOTE|TIP|WARNING|IMPORTANT|CAUTION)\]\s*(.*)$/i)
      if (calloutHeader) {
        inCallout = true
        calloutTitle = calloutHeader[2]?.trim() || ''
      } else if (inCallout) {
        const body = stripInlineMarkdown(trimmed.replace(/^>\s*/, ''))
        if (body && !body.includes('資料仍會調整')) {
          pushBulletToCurrent(calloutTitle ? `${calloutTitle}：${body}` : body)
          calloutTitle = ''
        }
      }
      i++
      continue
    } else {
      inCallout = false
      calloutTitle = ''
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
        const idCol = headerLabels.findIndex((h) => h === '物品 ID' || h === '代碼')
        const nameCol = headerLabels.findIndex((h) => h === '名稱' || h === '物品')

        if (idCol >= 0) {
          // Multi-item table with explicit 物品 ID column
          for (const row of tableRows) {
            const key = extractFirstCodeToken(row[idCol] || '')
            if (!key) continue
            const itemName = nameCol >= 0 ? stripInlineMarkdown(row[nameCol] || '') : pageTitle
            const extras = []
            for (let c = 0; c < headerLabels.length && c < row.length; c++) {
              if (c === idCol || c === nameCol || headerLabels[c] === '圖示') continue
              const val = stripInlineMarkdown(row[c] || '')
              if (val) extras.push(`${headerLabels[c]}：${val}`)
            }
            if (!explicitItems.has(key)) {
              explicitItems.set(key, {
                name: itemName || pageTitle,
                meta: extras.join(' · ')
              })
            }
          }
        } else if (headerLabels.length === 2 && (headerLabels[0] === '項目' || headerLabels[0] === '屬性')) {
          // 2-column key-value info table (e.g. command-proxy.md, catnip.md)
          const kv = {}
          let foundId = null
          for (const row of tableRows) {
            const k = stripInlineMarkdown(row[0] || '')
            const vRaw = row[1] || ''
            const v = stripInlineMarkdown(vRaw)
            if (k === '物品 ID') {
              foundId = extractFirstCodeToken(vRaw)
            } else if (k && v) {
              kv[k] = v
            }
          }
          if (foundId) {
            const name = kv['遊戲內名稱'] || pageTitle
            const metaParts = Object.entries(kv)
              .filter(([k]) => k !== '遊戲內名稱')
              .map(([k, v]) => `${k}：${v}`)
            explicitItems.set(foundId, { name, meta: metaParts.join(' · ') })
          } else if (!inDetails && currentH2) {
            for (const [k, v] of Object.entries(kv)) {
              pushBulletToCurrent(`${k}：${v}`)
            }
          }
        } else if (!inDetails && currentH2 && tableRows.length <= 8 && headerLabels.length <= 4) {
          // Small informative table -> condense rows into readable lines
          for (const row of tableRows) {
            const parts = []
            for (let c = 0; c < headerLabels.length && c < row.length; c++) {
              const val = stripInlineMarkdown(row[c] || '')
              if (val) parts.push(c === 0 ? val : `${headerLabels[c]} ${val}`)
            }
            if (parts.length > 0) {
              pushBulletToCurrent(parts.join('｜'))
            }
          }
        }
        continue
      }
    }

    if (inDetails || !trimmed || trimmed.startsWith('<')) {
      i++
      continue
    }

    // Bullet points or plain text paragraphs
    if (!currentH2) {
      const cleaned = stripInlineMarkdown(trimmed)
      if (cleaned) introLines.push(cleaned)
    } else {
      const bulletMatch = trimmed.match(/^[-*]\s+(.+)$/)
      if (bulletMatch) {
        pushBulletToCurrent(bulletMatch[1])
      } else if (!trimmed.startsWith('|')) {
        pushBulletToCurrent(trimmed)
      }
    }
    i++
  }

  const sections = []
  for (const block of h2Blocks) {
    if (/^(物品\s*ID|基本資訊|總覽與價格|.*一覽|物品屬性與\s*ID)$/i.test(block.title)) {
      continue
    }
    const trimmedLines = block.lines.slice(0, MAX_LINES_PER_SECTION)
    if (trimmedLines.length > 0) {
      sections.push({ title: block.title, lines: trimmedLines })
    }
    if (sections.length >= MAX_SECTIONS_PER_ITEM) break
  }

  return {
    pageTitle,
    summary: introLines.join(' ').trim(),
    sections,
    h3ByName,
    catalogKinds,
    explicitItems,
    modelPaths: [...modelPaths]
  }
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
  let gifCount = 0
  for (const weapon of MAGIC_WEAPONS) {
    const itemKey = `magic_system.weapon.${weapon.key}`
    const skills = weapon.skills.map((sk) => {
      totalSkills++
      const hasMp4 = fs.existsSync(path.join(MP4_DIR, `${sk.key}.mp4`))
      if (hasMp4) gifCount++
      return {
        key: sk.key,
        name: sk.name,
        stage: sk.stage,
        costs: sk.costs,
        cooldown: sk.cooldown,
        description: sk.description,
        previewGif: hasMp4 ? `/media/magic/gif/${sk.key}.gif` : null,
        previewMp4: hasMp4 ? `/media/magic/${sk.key}.mp4` : null
      }
    })
    magicWeapons[itemKey] = {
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
  }

  // 2. CatRealm items from docs/items/*.md + itemCatalogData.ts (pages deduplicated by pagePath)
  const pages = {}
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

    // Collect items from <CatRealmItemIds kind="..." />
    for (const kind of parsed.catalogKinds) {
      const cfg = ITEM_CATALOG_CONFIGS[kind]
      if (!cfg) continue
      for (const entry of cfg.items) {
        const metaParts = []
        if (entry.groupLabel) metaParts.push(entry.groupLabel)
        if (entry.subGroupLabel) metaParts.push(entry.subGroupLabel)
        if (entry.meta) metaParts.push(entry.meta)
        if (entry.note) metaParts.push(entry.note)
        items[entry.id] = {
          itemKey: entry.id,
          name: entry.name,
          meta: metaParts.join(' · '),
          pagePath
        }
        registeredAny = true
      }
    }

    // Collect items explicitly listed in tables
    for (const [itemKey, info] of parsed.explicitItems.entries()) {
      const h3Lines = parsed.h3ByName.get(info.name)
      const entry = {
        itemKey,
        name: info.name || parsed.pageTitle,
        meta: info.meta || '',
        pagePath
      }
      if (h3Lines && h3Lines.length > 0) {
        entry.extraSection = {
          title: info.name,
          lines: h3Lines.slice(0, MAX_LINES_PER_SECTION)
        }
      }
      items[itemKey] = entry
      registeredAny = true
    }

    // Pages without /special item IDs (e.g. nekodragon-whistle, lucky-clover): key by synthetic wiki.<slug> + modelPaths
    if (parsed.catalogKinds.length === 0 && parsed.explicitItems.size === 0 && parsed.modelPaths.length > 0) {
      const syntheticKey = `wiki.${slug.replace(/-/g, '_')}`
      items[syntheticKey] = {
        itemKey: syntheticKey,
        name: parsed.pageTitle,
        meta: '',
        pagePath
      }
      for (const mp of parsed.modelPaths) {
        modelAliasMap[mp] = syntheticKey
      }
      registeredAny = true
    }

    if (registeredAny) {
      pages[pagePath] = {
        title: parsed.pageTitle,
        summary: parsed.summary,
        sections: parsed.sections
      }
    }
  }

  const payload = {
    schemaVersion: 1,
    dataVersion,
    baseUrl: SITE_BASE_URL,
    elements,
    magicWeapons,
    pages,
    items,
    modelAliases: modelAliasMap
  }

  fs.mkdirSync(path.dirname(OUTPUT_PATH), { recursive: true })
  fs.writeFileSync(OUTPUT_PATH, JSON.stringify(payload), 'utf8')

  const sizeKB = (fs.statSync(OUTPUT_PATH).size / 1024).toFixed(1)
  console.log(
    `Built ${path.relative(ROOT_DIR, OUTPUT_PATH)} (${sizeKB} KB): ${Object.keys(magicWeapons).length} magic weapons (${totalSkills} skills, ${gifCount} GIFs), ${Object.keys(items).length} items, ${Object.keys(modelAliasMap).length} model aliases.`
  )
}

main()
