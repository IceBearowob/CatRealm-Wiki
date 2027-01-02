import fs from 'node:fs'
import { FIELD_GUIDE_LIST } from './theme/data/fieldGuides'
import { ITEM_CATALOG_CONFIGS, type ItemCatalogKind } from './theme/data/itemCatalogData'
import { MAGIC_WEAPONS, MANA_ORBS } from './theme/data/magicSystemData'
import { LEISURE_FISHING_CREATURES } from './theme/data/leisureFishingData'
import {
  LABYRINTH_BOSS_CREATURES,
  LABYRINTH_FRIENDLY_CREATURES,
  LABYRINTH_HOSTILE_MOBS
} from './theme/data/labyrinthCreatureData'
import { AUCTION_ROUNDS } from './theme/data/auctionData'
import { SEASON_AWARDS } from './theme/data/seasonAwardData'
import { MONTHLY_FURNITURE_RECORDS, type MonthlyFurnitureSource } from './theme/data/monthlyFurnitureData'

const GUIDE_MAP = new Map<string, (typeof FIELD_GUIDE_LIST)[number]>(
  FIELD_GUIDE_LIST.map((g) => [g.id, g])
)

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

/**
 * 依據 Markdown 內使用的 Vue 資料元件，補注對應的純文字關鍵字供 VitePress Local Search 索引
 * （僅影響建置期搜尋索引，不會出現在實際網頁 DOM 中）。
 */
export function buildComponentSearchText(src: string): string {
  const chunks: string[] = []

  for (const m of src.matchAll(/<CatRealmFieldGuide\b[^>]*\bcategory=["']([^"']+)["']/g)) {
    const guide = GUIDE_MAP.get(m[1])
    if (!guide) continue
    const terms = guide.pages.flat().map((item) =>
      item.source ? `${item.rawName} ${item.id} ${item.source}` : `${item.rawName} ${item.id}`
    )
    chunks.push(terms.join(' '))
  }

  for (const m of src.matchAll(/<CatRealmItemCatalog\b[^>]*\bkind=["']([^"']+)["']/g)) {
    const kind = m[1] as ItemCatalogKind
    const config = ITEM_CATALOG_CONFIGS[kind]
    if (!config) continue
    const terms = config.items.map((item) =>
      [item.name, item.id, item.groupLabel, item.meta, item.note].filter(Boolean).join(' ')
    )
    chunks.push(terms.join(' '))
  }

  if (/<CatRealmMagicWeapons\b/.test(src)) {
    const terms = MAGIC_WEAPONS.map((w) => {
      const skillsText = w.skills
        .map((s) => `${s.name} ${s.key} ${s.description}`)
        .join(' ')
      return `${w.name} ${w.enName} ${w.key} ${skillsText}`
    })
    chunks.push(terms.join(' '))
  }

  if (/<CatRealmManaOrbs\b/.test(src)) {
    chunks.push(MANA_ORBS.map((o) => `${o.name} ${o.enName} ${o.key}`).join(' '))
  }

  if (/<CatRealmFishingCreatures\b/.test(src)) {
    chunks.push(
      LEISURE_FISHING_CREATURES.map((f) =>
        [f.name, f.cookedName, f.key, f.zone, f.season].filter(Boolean).join(' ')
      ).join(' ')
    )
  }

  for (const m of src.matchAll(/<CatRealmLabyrinthCreatures\b[^>]*\bkind=["']([^"']+)["']/g)) {
    const kind = m[1]
    if (kind === 'friendly') {
      chunks.push(
        LABYRINTH_FRIENDLY_CREATURES.map(
          (c) => `${c.name} ${c.shinyName} ${c.key} ${c.zone}`
        ).join(' ')
      )
    } else if (kind === 'hostile') {
      chunks.push(
        LABYRINTH_HOSTILE_MOBS.map((c) => `${c.name} ${c.key} ${c.zone}`).join(' ')
      )
    } else if (kind === 'boss') {
      chunks.push(
        LABYRINTH_BOSS_CREATURES.map((c) => `${c.name} ${c.key} ${c.zone}`).join(' ')
      )
    }
  }

  if (/<CatRealmAuctionHistory\b/.test(src)) {
    chunks.push(
      AUCTION_ROUNDS.map(
        (r) => `${r.theme} ${r.startDate} ${r.endDate} ${r.lots.map((l) => l.rawName).join(' ')}`
      ).join(' ')
    )
  }

  if (/<CatRealmSeasonAwardHistory\b/.test(src)) {
    chunks.push(
      SEASON_AWARDS.map(
        (s) => `${s.label} ${s.period} ${s.weapons.map((w) => w.name).join(' ')}`
      ).join(' ')
    )
  }

  for (const m of src.matchAll(/<CatRealmMonthlyFurnitureHistory\b([^>]*)\/?>/g)) {
    const sourceMatch = m[1].match(/\bsource=["'](recharge|sign)["']/)
    const sourceFilter = sourceMatch?.[1] as MonthlyFurnitureSource | undefined
    chunks.push(
      MONTHLY_FURNITURE_RECORDS.map((month) => {
        const items = sourceFilter
          ? month.items.filter((i) => i.source === sourceFilter)
          : month.items
        if (items.length === 0) return ''
        return `${month.label} ${items.map((i) => i.name).join(' ')}`
      })
        .filter(Boolean)
        .join(' ')
    )
  }

  if (chunks.length === 0) return ''
  return `\n<p>${escapeHtml(chunks.join(' '))}</p>`
}

/**
 * 若頁面未手動填寫 frontmatter description，從 Markdown 正文第一段自動擷取乾淨摘要作為 SEO / OG 描述。
 */
export function extractPageDescription(filePath: string, maxLength = 140): string {
  if (!fs.existsSync(filePath)) return ''
  const raw = fs.readFileSync(filePath, 'utf8')
  const withoutFm = raw.replace(/^---\r?\n[\s\S]*?\r?\n---(?:\r?\n|$)/, '')
  const cleaned = withoutFm
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '')
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '')
    .replace(/```[\s\S]*?```/g, '')
    .replace(/<figure\b[^>]*>[\s\S]*?<\/figure>/gi, '')
    .replace(/<div\s+class="(?:cmd-top-toc|mc-item-infobox|mc-block-showcase-group|catrealm-home-logo|mc-creature-grid)[^"]*">[\s\S]*?<\/div>/gi, '')
    .replace(/<CatRealm[A-Za-z0-9]+\b[\s\S]*?(?:\/>|<\/CatRealm[A-Za-z0-9]+>)/g, '')

  const lines = cleaned.split(/\r?\n/)
  const paragraphLines: string[] = []
  let inContainer = false

  for (const line of lines) {
    const t = line.trim()
    if (/^:::/.test(t)) {
      inContainer = !inContainer
      continue
    }
    if (inContainer) continue
    if (!t) {
      if (paragraphLines.length > 0) break
      continue
    }
    if (
      t.startsWith('#') ||
      t.startsWith('>') ||
      t.startsWith('|') ||
      t.startsWith('---') ||
      t.startsWith('![') ||
      t.startsWith('<div') ||
      t.startsWith('</div') ||
      t.startsWith('<details') ||
      t.startsWith('</details') ||
      t.startsWith('<summary')
    ) {
      if (paragraphLines.length > 0) break
      continue
    }
    if (/^[-*+]\s+/.test(t) || /^\d+\.\s+/.test(t)) {
      if (paragraphLines.length > 0) break
      continue
    }
    paragraphLines.push(t)
  }

  if (paragraphLines.length === 0) return ''

  let text = paragraphLines
    .join(' ')
    .replace(/<img\b[^>]*\balt="貓幣"[^>]*\/?>/gi, '貓幣')
    .replace(/<img\b[^>]*\/?>/gi, '')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/<[^>]+>/g, '')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/__([^_]+)__/g, '$1')
    .replace(/~~([^~]+)~~/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/貓幣\s*貓幣/g, '貓幣')
    .replace(/\s+/g, ' ')
    .trim()

  if (!text) return ''
  if (text.length <= maxLength) return text

  const slice = text.slice(0, maxLength)
  const stopIdx = Math.max(slice.lastIndexOf('。'), slice.lastIndexOf('；'), slice.lastIndexOf('！'))
  if (stopIdx >= Math.floor(maxLength * 0.5)) {
    return slice.slice(0, stopIdx + 1)
  }
  const commaIdx = Math.max(slice.lastIndexOf('，'), slice.lastIndexOf('、'), slice.lastIndexOf(' '))
  if (commaIdx >= Math.floor(maxLength * 0.65)) {
    return `${slice.slice(0, commaIdx)}…`
  }
  return `${slice.trimEnd()}…`
}
