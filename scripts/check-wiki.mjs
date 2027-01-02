import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { createRequire } from 'node:module'
import { createMarkdownRenderer } from 'vitepress'

const require = createRequire(import.meta.url)
const esbuild = require('esbuild')

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const rootDir = path.resolve(__dirname, '..')
const docsDir = path.join(rootDir, 'docs')
const publicDir = path.join(docsDir, 'public')

function walkFiles(dir, ignoreDirs = new Set()) {
  const results = []
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (ignoreDirs.has(entry.name)) continue
      results.push(...walkFiles(path.join(dir, entry.name), ignoreDirs))
    } else {
      results.push(path.join(dir, entry.name))
    }
  }
  return results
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

const errors = []

// 1. 驗證全站設定檔的 themeConfig.dataVersion，並確認 Markdown 頁面未重複設定獨立 dataVersion
const configPath = path.join(docsDir, '.vitepress/config.mts')
const configContent = fs.readFileSync(configPath, 'utf8')
const siteVersionMatch = configContent.match(/^\s*dataVersion:\s*(['"])([^'"]+)\1\s*,?\s*(?:\/\/.*)?$/m)
const siteDataVersion = siteVersionMatch?.[2]?.trim() || ''
if (!siteDataVersion) {
  errors.push(
    `[Config] docs/.vitepress/config.mts: 缺少或未使用引號包覆的全站 themeConfig.dataVersion（例如 dataVersion: '26.12.24'）`
  )
}

const mdFiles = walkFiles(docsDir, new Set(['public', 'dist', 'cache', 'node_modules'])).filter((file) =>
  file.endsWith('.md')
)

for (const mdFile of mdFiles) {
  const relPath = path.relative(rootDir, mdFile).replace(/\\/g, '/')
  const content = fs.readFileSync(mdFile, 'utf8')
  const fmMatch = content.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/)
  if (fmMatch && /^dataVersion\s*:/m.test(fmMatch[1])) {
    errors.push(`[Frontmatter] ${relPath}: 請移除單頁 dataVersion（全站版本已改由 docs/.vitepress/config.mts 統一管理）`)
  }
}

// 2. 掃描 docs/public 所有實際檔案
const publicFiles = walkFiles(publicDir).map(
  (file) => '/' + path.relative(publicDir, file).replace(/\\/g, '/')
)
const publicSet = new Set(publicFiles)

// 3. 驗證圖鑑註冊表資料與分類頁數／總數文案
const { FIELD_GUIDE_LIST } = loadTsModule(path.join(docsDir, '.vitepress/theme/data/fieldGuides.ts'))
const referencedTextures = new Set()
let totalGuideItems = 0

for (const guide of FIELD_GUIDE_LIST) {
  if (!guide.menuIcon || !publicSet.has(guide.menuIcon)) {
    errors.push(`[Guide:${guide.id}] menuIcon 不存在於 docs/public: ${guide.menuIcon}`)
  } else {
    referencedTextures.add(guide.menuIcon)
  }

  if (!guide.bg || !publicSet.has(guide.bg)) {
    errors.push(`[Guide:${guide.id}] bg 不存在於 docs/public: ${guide.bg}`)
  } else {
    referencedTextures.add(guide.bg)
  }

  if (!Array.isArray(guide.pages) || guide.pages.length === 0) {
    errors.push(`[Guide:${guide.id}] pages 不可為空`)
    continue
  }

  const seenIds = new Set()
  let guideCount = 0

  guide.pages.forEach((page, pageIdx) => {
    if (!Array.isArray(page) || page.length === 0 || page.length > 45) {
      errors.push(`[Guide:${guide.id}] 第 ${pageIdx + 1} 頁項目數異常 (${page?.length ?? 0})，應介於 1..45`)
    }
    for (const item of page) {
      guideCount++
      if (!item.id || !item.name || !item.rawName || !item.icon) {
        errors.push(`[Guide:${guide.id}] 第 ${pageIdx + 1} 頁存在缺少必要欄位 (id/name/rawName/icon) 的條目`)
        continue
      }
      if (seenIds.has(item.id)) {
        errors.push(`[Guide:${guide.id}] 重複的條目 ID: ${item.id}`)
      }
      seenIds.add(item.id)
      if (!publicSet.has(item.icon)) {
        errors.push(`[Guide:${guide.id}] 條目 ${item.id} 缺少貼圖: ${item.icon}`)
      }
      referencedTextures.add(item.icon)
    }
  })

  totalGuideItems += guideCount

  const guideMdPath = path.join(docsDir, 'guide', `${guide.id}.md`)
  if (!fs.existsSync(guideMdPath)) {
    errors.push(`[Guide:${guide.id}] 缺少對應 Markdown 頁面: docs/guide/${guide.id}.md`)
  } else {
    const guideMd = fs.readFileSync(guideMdPath, 'utf8')
    const countMatch = guideMd.match(/共\s*(\d+)\s*種/)
    if (countMatch && Number(countMatch[1]) !== guideCount) {
      errors.push(
        `[Guide:${guide.id}] docs/guide/${guide.id}.md 文案標註「共 ${countMatch[1]} 種」，但實際資料共有 ${guideCount} 筆`
      )
    }
  }
}

// 3b. 驗證悠閒釣魚生物資料與 creatureData.ts 完全一致，並註冊 3D 模型與 2D 生／熟圖示
const { LEISURE_FISHING_CREATURES } = loadTsModule(
  path.join(docsDir, '.vitepress/theme/data/leisureFishingData.ts')
)
const creatureGuideFishing = FIELD_GUIDE_LIST.find((g) => g.id === 'creature')
  ?.pages.flat()
  .filter((item) => item.category === 'fishing') ?? []

if (LEISURE_FISHING_CREATURES.length !== 144) {
  errors.push(`[LeisureFishing] 應有 144 種生物，目前為 ${LEISURE_FISHING_CREATURES.length} 種`)
}
const seenFishKeys = new Set()
const guideFishMap = new Map(creatureGuideFishing.map((item) => [item.id, item]))
for (const fish of LEISURE_FISHING_CREATURES) {
  if (seenFishKeys.has(fish.key)) {
    errors.push(`[LeisureFishing] 重複的生物 key: ${fish.key}`)
  }
  seenFishKeys.add(fish.key)
  const guideItem = guideFishMap.get(`fishing_${fish.key}`)
  if (!guideItem) {
    errors.push(`[LeisureFishing] creatureData.ts 缺少對應條目: fishing_${fish.key}`)
  } else {
    if (guideItem.rawName !== fish.name) {
      errors.push(`[LeisureFishing] 名稱不一致 (${fish.key}): data="${fish.name}" vs guide="${guideItem.rawName}"`)
    }
    const expectedSource = fish.season ? `悠閒釣魚・${fish.season}` : '悠閒釣魚'
    if (guideItem.source !== expectedSource) {
      errors.push(`[LeisureFishing] 季節來源不一致 (${fish.key}): data="${expectedSource}" vs guide="${guideItem.source}"`)
    }
  }
  for (const asset of [fish.modelImage, fish.rawIcon, fish.cookedIcon]) {
    if (!publicSet.has(asset)) {
      errors.push(`[LeisureFishing] 缺少資源檔 (${fish.key}): ${asset}`)
    }
    referencedTextures.add(asset)
  }
}

// 3c. 驗證迷宮遠征生物資料（24 奇幻 × 一般/異色、36 敵對、7 Boss）與 creatureData.ts 一致並註冊 3D 模型資源
const {
  LABYRINTH_FRIENDLY_CREATURES,
  LABYRINTH_HOSTILE_MOBS,
  LABYRINTH_BOSS_CREATURES
} = loadTsModule(path.join(docsDir, '.vitepress/theme/data/labyrinthCreatureData.ts'))
const creatureGuideLabyrinth = FIELD_GUIDE_LIST.find((g) => g.id === 'creature')
  ?.pages.flat()
  .filter((item) => item.category === 'labyrinth') ?? []
const guideLabyrinthMap = new Map(creatureGuideLabyrinth.map((item) => [item.id, item]))

if (LABYRINTH_FRIENDLY_CREATURES.length !== 24) {
  errors.push(`[Labyrinth] 奇幻生物應有 24 種，目前為 ${LABYRINTH_FRIENDLY_CREATURES.length} 種`)
}
const seenLabyrinthFriendly = new Set()
for (const item of LABYRINTH_FRIENDLY_CREATURES) {
  if (seenLabyrinthFriendly.has(item.key)) {
    errors.push(`[Labyrinth] 重複的奇幻生物 key: ${item.key}`)
  }
  seenLabyrinthFriendly.add(item.key)
  const normalGuide = guideLabyrinthMap.get(`labyrinth_${item.key}`)
  const shinyGuide = guideLabyrinthMap.get(`labyrinth_${item.key}_shiny`)
  if (!normalGuide || !shinyGuide) {
    errors.push(`[Labyrinth] creatureData.ts 缺少奇幻生物圖鑑條目: ${item.key}`)
  } else {
    if (normalGuide.rawName !== item.name || shinyGuide.rawName !== item.shinyName) {
      errors.push(`[Labyrinth] 奇幻生物名稱不一致 (${item.key})`)
    }
    const expectedSource = `迷宮遠征的${item.zone}`
    if (normalGuide.source !== expectedSource || shinyGuide.source !== expectedSource) {
      errors.push(`[Labyrinth] 奇幻生物區域不一致 (${item.key})`)
    }
  }
  for (const asset of [item.modelImage, item.shinyModelImage, item.bottleIcon, item.shinyBottleIcon]) {
    if (!publicSet.has(asset)) {
      errors.push(`[Labyrinth] 缺少奇幻生物資源檔 (${item.key}): ${asset}`)
    }
    referencedTextures.add(asset)
  }
}

if (LABYRINTH_HOSTILE_MOBS.length !== 36) {
  errors.push(`[Labyrinth] 敵對生物應有 36 種（35 一般＋寶箱怪），目前為 ${LABYRINTH_HOSTILE_MOBS.length} 種`)
}
const seenLabyrinthHostile = new Set()
for (const mob of LABYRINTH_HOSTILE_MOBS) {
  if (seenLabyrinthHostile.has(mob.key)) {
    errors.push(`[Labyrinth] 重複的敵對生物 key: ${mob.key}`)
  }
  seenLabyrinthHostile.add(mob.key)
  if (!publicSet.has(mob.modelImage)) {
    errors.push(`[Labyrinth] 缺少敵對生物資源檔 (${mob.key}): ${mob.modelImage}`)
  }
  referencedTextures.add(mob.modelImage)
}

if (LABYRINTH_BOSS_CREATURES.length !== 7) {
  errors.push(`[Labyrinth] Boss 生物應有 7 位區域精英，目前為 ${LABYRINTH_BOSS_CREATURES.length} 位`)
}
const seenLabyrinthBoss = new Set()
for (const boss of LABYRINTH_BOSS_CREATURES) {
  if (seenLabyrinthBoss.has(boss.key)) {
    errors.push(`[Labyrinth] 重複的 Boss 生物 key: ${boss.key}`)
  }
  seenLabyrinthBoss.add(boss.key)
  if (!publicSet.has(boss.modelImage)) {
    errors.push(`[Labyrinth] 缺少 Boss 生物資源檔 (${boss.key}): ${boss.modelImage}`)
  }
  referencedTextures.add(boss.modelImage)
}

// 3d. 驗證魔法武器 100 招施放預覽影片（docs/public/media/magic/<skill_key>.mp4）
const { MAGIC_WEAPONS } = loadTsModule(
  path.join(docsDir, '.vitepress/theme/data/magicSystemData.ts')
)
const seenMagicSkillKeys = new Set()
for (const weapon of MAGIC_WEAPONS) {
  for (const skill of weapon.skills) {
    if (seenMagicSkillKeys.has(skill.key)) {
      errors.push(`[MagicWeapons] 重複的技能 key: ${skill.key}`)
    }
    seenMagicSkillKeys.add(skill.key)
    const videoAsset = `/media/magic/${skill.key}.mp4`
    if (!publicSet.has(videoAsset)) {
      errors.push(`[MagicWeapons] 缺少技能預覽影片 (${skill.key}): ${videoAsset}`)
    }
    referencedTextures.add(videoAsset)
  }
}

// 3e. 驗證模組連動用靜態 JSON API（docs/public/api/wiki-items.json）
const wikiItemsApiAsset = '/api/wiki-items.json'
if (!publicSet.has(wikiItemsApiAsset)) {
  errors.push(`[WikiApi] 缺少靜態索引檔: ${wikiItemsApiAsset}（請執行 npm run build:api）`)
} else {
  referencedTextures.add(wikiItemsApiAsset)
  try {
    const parsedApi = JSON.parse(fs.readFileSync(path.join(publicDir, 'api', 'wiki-items.json'), 'utf8'))
    if (siteDataVersion && parsedApi.dataVersion !== siteDataVersion) {
      errors.push(
        `[WikiApi] wiki-items.json dataVersion (${parsedApi.dataVersion}) 與 config.mts (${siteDataVersion}) 不符（請執行 npm run build:api）`
      )
    }
    const apiWeapons = Object.values(parsedApi.magicWeapons || {})
    if (apiWeapons.length !== MAGIC_WEAPONS.length) {
      errors.push(`[WikiApi] wiki-items.json 魔法武器數 (${apiWeapons.length}) 與 magicSystemData.ts (${MAGIC_WEAPONS.length}) 不符`)
    }
    const apiCreatures = Object.values(parsedApi.creatures || {})
    const expectedMinCreatures =
      LABYRINTH_BOSS_CREATURES.length +
      LABYRINTH_HOSTILE_MOBS.length +
      LABYRINTH_FRIENDLY_CREATURES.length +
      LEISURE_FISHING_CREATURES.length +
      13
    if (apiCreatures.length < expectedMinCreatures) {
      errors.push(`[WikiApi] wiki-items.json 生物數 (${apiCreatures.length}) 少於預期 (${expectedMinCreatures})`)
    }
    let apiRecipeCount = 0
    for (const [pagePath, page] of Object.entries(parsedApi.pages || {})) {
      for (const field of ['obtainRecipe', 'usageRecipe']) {
        const recipe = page?.[field]
        if (!recipe) continue
        apiRecipeCount++
        if (!Array.isArray(recipe.slots) || recipe.slots.length !== 9) {
          errors.push(`[WikiApi] ${pagePath} ${field} 必須包含 9 個 slots`)
        }
        if (!recipe.output || !recipe.output.name) {
          errors.push(`[WikiApi] ${pagePath} ${field} 缺少 output`)
        }
        for (const slot of [...(recipe.slots || []), recipe.output]) {
          if (slot?.icon && !publicSet.has(slot.icon)) {
            errors.push(`[WikiApi] ${pagePath} ${field} 圖示不存在: ${slot.icon}`)
          }
        }
      }
    }
    if (apiRecipeCount < 5) {
      errors.push(`[WikiApi] wiki-items.json 合成表數 (${apiRecipeCount}) 少於預期 (5)`)
    }
    for (const weapon of apiWeapons) {
      for (const skill of weapon.skills || []) {
        if (!skill.previewMp4) continue
        if (skill.mp4Codec !== 'h264-baseline') {
          errors.push(`[WikiApi] 技能 ${skill.key} 缺少或不符預期的 mp4Codec: ${skill.mp4Codec}`)
        }
        const meta = skill.previewMeta
        if (!meta || !meta.width || !meta.height || !meta.fps || !meta.bytes) {
          errors.push(`[WikiApi] 技能 ${skill.key} 缺少完整的 previewMeta（width/height/fps/bytes）`)
        }
      }
    }
  } catch (err) {
    errors.push(`[WikiApi] wiki-items.json 解析失敗: ${err.message}`)
  }
}

// 4. 掃描原始碼與 Markdown 的靜態 / 動態資源（貼圖／音效／圖片／影片）引用，檢查缺漏與孤立資源
const sourceFiles = walkFiles(docsDir, new Set(['public', 'dist', 'cache', 'node_modules'])).filter((file) =>
  /\.(ts|mts|vue|md|css)$/.test(file)
)

for (const sourceFile of sourceFiles) {
  const content = fs.readFileSync(sourceFile, 'utf8')
  const matches = content.match(/\/(?:textures|sounds|images|media)\/[^'"` )>\r\n]+/g) || []
  for (const match of matches) {
    if (!match.includes('${')) {
      referencedTextures.add(match)
    }
  }
}

const btTablePath = path.join(docsDir, '.vitepress/theme/components/CatRealmBreakthroughTable.vue')
const btTableSource = fs.readFileSync(btTablePath, 'utf8')
for (const [, plate, tool] of btTableSource.matchAll(/plate:\s*'([^']+)',\s*tool:\s*'([^']+)'/g)) {
  referencedTextures.add(`/textures/item/menu/enchant_breakthrough/plate/${plate}.png`)
  referencedTextures.add(`/textures/item/menu/enchant_breakthrough/tool/${tool}.png`)
}

const missingAssets = [...referencedTextures].filter((asset) => !publicSet.has(asset)).sort()
const unusedAssets = publicFiles.filter((file) => !referencedTextures.has(file)).sort()

for (const asset of missingAssets) {
  errors.push(`[Assets] 找不到被參照的資源檔: ${asset}`)
}
for (const asset of unusedAssets) {
  errors.push(`[Assets] docs/public 存在未被任何程式碼或文件參照的孤立檔案: ${asset}`)
}

// 5. 驗證所有 Markdown 無未解析的 **／~~ 粗體與刪除線語法、並蒐集全站標題與錨點 ID
const mdRenderer = await createMarkdownRenderer(docsDir, {
  languageAlias: { gradle: 'groovy' }
})
const routeToFile = new Map()
const routeAnchors = new Map()
const mdTokensByFile = new Map()

function normalizeDocRoute(relDocPath) {
  const clean = relDocPath.replace(/\\/g, '/').replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '')
  return '/' + clean
}

function registerRouteKey(map, route, value) {
  map.set(route, value)
  if (route.length > 1 && route.endsWith('/')) {
    map.set(route.slice(0, -1), value)
  } else if (route !== '/' && !route.endsWith('/')) {
    map.set(`${route}/`, value)
  }
}

for (const mdFile of mdFiles) {
  const relPath = path.relative(rootDir, mdFile).replace(/\\/g, '/')
  const relDocPath = path.relative(docsDir, mdFile).replace(/\\/g, '/')
  const route = normalizeDocRoute(relDocPath)
  const content = fs.readFileSync(mdFile, 'utf8')
  const body = content.replace(/^---\r?\n[\s\S]*?\r?\n---(?:\r?\n|$)/, (fm) =>
    fm.replace(/[^\r\n]/g, '')
  )
  const tokens = mdRenderer.parse(body, {})
  mdTokensByFile.set(mdFile, { relPath, relDocPath, route, body, tokens })

  // 渲染 HTML 以取得完整標題與自訂 id 屬性（含 VitePress anchor slug 與 HTML id="..."）
  const renderedHtml = mdRenderer.render(body, {})
  const anchorSet = new Set()
  for (const m of renderedHtml.matchAll(/\bid="([^"]+)"/g)) {
    anchorSet.add(m[1])
    try {
      anchorSet.add(decodeURIComponent(m[1]))
    } catch {
      // ignore malformed URI sequence
    }
  }
  registerRouteKey(routeToFile, route, relPath)
  registerRouteKey(routeAnchors, route, anchorSet)

  let currentLine = 1
  const seenLineKeys = new Set()
  for (const token of tokens) {
    if (token.map && token.map.length > 0) {
      currentLine = token.map[0] + 1
    }
    if (token.type !== 'inline' || !token.children) continue
    for (const child of token.children) {
      if (child.type !== 'text') continue
      const match = child.content.match(/\*\*|~~/)
      if (!match) continue
      const lineKey = `${currentLine}:${match[0]}`
      if (seenLineKeys.has(lineKey)) continue
      seenLineKeys.add(lineKey)
      const snippet = child.content.trim().slice(0, 60)
      errors.push(
        `[Markdown] ${relPath}:${currentLine}: 偵測到未被解析的「${match[0]}」語法（片段：「${snippet}」）；請改用 [**文字**](url) 或在 ** 外側補空白`
      )
    }
  }
}

// 6. 驗證側邊欄覆蓋率（所有 Markdown 頁面皆應列於 sidebar，且無失效側欄連結）
const sidebarLinks = new Set()
for (const m of configContent.matchAll(/link:\s*['"](\/[^'"]+)['"]/g)) {
  sidebarLinks.add(m[1])
}
for (const link of sidebarLinks) {
  const norm = link.replace(/\.html$/, '')
  if (!routeToFile.has(norm)) {
    errors.push(`[Sidebar] docs/.vitepress/config.mts 包含不存在的側邊欄連結: ${link}`)
  }
}
for (const mdFile of mdFiles) {
  const relDocPath = path.relative(docsDir, mdFile).replace(/\\/g, '/')
  const route = normalizeDocRoute(relDocPath)
  if (route === '/') continue
  const alt = route.endsWith('/') ? route.slice(0, -1) : `${route}/`
  if (!sidebarLinks.has(route) && !sidebarLinks.has(alt)) {
    errors.push(`[Sidebar] 頁面未收錄於 docs/.vitepress/config.mts 側邊欄: docs/${relDocPath}`)
  }
}

// 7. 驗證全站 Markdown 站內連結、#anchor 錨點與 :href="withBase(...)" 連結目標
function validateInternalLink(relPath, relDocPath, currentRoute, rawHref) {
  const href = rawHref.trim()
  if (!href || /^(?:https?:|mailto:|tel:|javascript:)/i.test(href)) return

  const hashIdx = href.indexOf('#')
  const urlPart = hashIdx >= 0 ? href.slice(0, hashIdx) : href
  const rawHash = hashIdx >= 0 ? href.slice(hashIdx + 1) : ''

  let targetRoute = currentRoute
  if (urlPart) {
    if (urlPart.startsWith('/')) {
      const cleanPath = urlPart.replace(/\.html$/, '').replace(/\.md$/, '')
      if (publicSet.has(urlPart)) return
      targetRoute = cleanPath || '/'
    } else {
      const baseDir = '/' + path.posix.dirname(relDocPath)
      const resolved = path.posix
        .normalize(path.posix.join(baseDir, urlPart))
        .replace(/\.html$/, '')
        .replace(/\.md$/, '')
      targetRoute = resolved
    }
    if (!routeToFile.has(targetRoute)) {
      errors.push(`[Link] ${relPath}: 找不到站內連結目標「${rawHref}」`)
      return
    }
  }

  if (rawHash) {
    let decodedHash = rawHash
    try {
      decodedHash = decodeURIComponent(rawHash)
    } catch {
      // keep rawHash
    }
    const anchors = routeAnchors.get(targetRoute)
    if (!anchors || (!anchors.has(rawHash) && !anchors.has(decodedHash))) {
      errors.push(`[Anchor] ${relPath}: 找不到目標錨點「${rawHref}」`)
    }
  }
}

for (const { relPath, relDocPath, route, body, tokens } of mdTokensByFile.values()) {
  for (const token of tokens) {
    if (token.type !== 'inline' || !token.children) continue
    for (const child of token.children) {
      if (child.type !== 'link_open') continue
      const href = child.attrGet('href')
      if (href) validateInternalLink(relPath, relDocPath, route, href)
    }
  }
  const withoutCode = body.replace(/```[\s\S]*?```/g, '')
  for (const m of withoutCode.matchAll(/:href="withBase\('([^']+)'\)"/g)) {
    validateInternalLink(relPath, relDocPath, route, m[1])
  }
}

// 8. 驗證跨頁計數文案（/special item 物品數、/commands 指令數）
const specialItemsPath = path.join(docsDir, 'commands', 'special-items.md')
if (fs.existsSync(specialItemsPath)) {
  const specialItemsText = fs.readFileSync(specialItemsPath, 'utf8')
  const specialCodes = new Set()
  for (const line of specialItemsText.split(/\r?\n/)) {
    if (!line.startsWith('| `')) continue
    for (const m of line.matchAll(/\|\s*`([^`]+)`\s*\|/g)) {
      specialCodes.add(m[1])
    }
  }
  const actualSpecialCount = specialCodes.size
  for (const checkRel of ['commands/special-items.md', 'commands/special.md']) {
    const p = path.join(docsDir, checkRel)
    if (!fs.existsSync(p)) continue
    const txt = fs.readFileSync(p, 'utf8')
    const match = txt.match(/\*\*(\d+)\s*項\*\*/)
    if (match && Number(match[1]) !== actualSpecialCount) {
      errors.push(
        `[Count] docs/${checkRel}: 文案標註「${match[1]} 項」，但 special-items.md 實際有 ${actualSpecialCount} 項`
      )
    }
  }
}

const cmdIndexPath = path.join(docsDir, 'commands', 'index.md')
if (fs.existsSync(cmdIndexPath)) {
  const cmdIndexText = fs.readFileSync(cmdIndexPath, 'utf8')
  const actualCmdCount = (cmdIndexText.match(/^\|\s*\[`\/[^`]+`\]\(\/commands\//gm) || []).length
  const statedCmdMatch = cmdIndexText.match(/全部\s*\*\*(\d+)\s*個\*\*/)
  if (statedCmdMatch && Number(statedCmdMatch[1]) !== actualCmdCount) {
    errors.push(
      `[Count] docs/commands/index.md: 文案標註「全部 ${statedCmdMatch[1]} 個」，但 A–Z 表格實際有 ${actualCmdCount} 個`
    )
  }
}

if (errors.length > 0) {
  console.error(`Wiki check failed with ${errors.length} error(s):`)
  for (const err of errors) {
    console.error(`  - ${err}`)
  }
  process.exit(1)
}

const textureCount = publicFiles.filter((file) => file.startsWith('/textures/')).length
const soundCount = publicFiles.filter((file) => file.startsWith('/sounds/')).length
const imageCount = publicFiles.filter((file) => file.startsWith('/images/')).length
const mediaCount = publicFiles.filter((file) => file.startsWith('/media/')).length

console.log(
  `Wiki check passed: ${mdFiles.length} pages (version ${siteDataVersion}), ${FIELD_GUIDE_LIST.length} guides (${totalGuideItems} items), ${textureCount} textures, ${soundCount} sounds, ${imageCount} images, ${mediaCount} media (0 missing, 0 unused).`
)
