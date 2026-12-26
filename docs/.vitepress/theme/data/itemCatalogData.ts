import { accessoryPages } from './accessoryData'
import { AUCTION_ROUNDS } from './auctionData'
import { MONTHLY_FURNITURE_RECORDS } from './monthlyFurnitureData'
import { plushPage1, plushPage2, plushPages } from './plushData'
import { COIN_RAFFLE_ITEMS, DIAMOND_RAFFLE_ITEMS } from './raffleData'

export type ItemCatalogKind = 'furniture' | 'relics' | 'headgear' | 'plush' | 'style-gear'
export type ItemCatalogTone = 'neutral' | 'common' | 'rare' | 'legendary' | 'mythic'

export interface ItemCatalogFilterOption {
  value: string
  label: string
}

export interface ItemCatalogEntry {
  id: string
  name: string
  icon: string
  group: string
  groupLabel: string
  tone: ItemCatalogTone
  meta?: string
  note?: string
  subGroup?: string
  subGroupLabel?: string
}

export interface ItemCatalogConfig {
  searchPlaceholder: string
  unitLabel: string
  primaryFilterLabel: string
  primaryFilters: readonly ItemCatalogFilterOption[]
  secondaryFilterLabel?: string
  secondaryFilters?: readonly ItemCatalogFilterOption[]
  items: readonly ItemCatalogEntry[]
}

// ============================================================================
// 家具（有貼圖的 41 件：競標 32 + 每月主題 6 + 引路人獎盃 3）
// ============================================================================

const SWORD_PEDESTAL_IDS = new Set(['frostvow', 'pyreheart', 'voidmaw'])

const auctionFurnitureItems: ItemCatalogEntry[] = AUCTION_ROUNDS.flatMap((round) =>
  round.lots.map((lot) => {
    const isSword = SWORD_PEDESTAL_IDS.has(lot.id)
    const currencyLabel = lot.currency === 'diamond' ? '鑽石' : '貓幣'
    const priceText = lot.floorPrice ? `底價 ${lot.floorPrice} ${currencyLabel}` : `每格 ${lot.currency === 'diamond' ? 64 : 100} ${currencyLabel}`
    return {
      id: `furniture.${lot.id}`,
      name: lot.rawName,
      icon: lot.icon,
      group: 'auction',
      groupLabel: '競標',
      tone: isSword ? 'mythic' : 'rare',
      meta: `${round.endDate.replace(/-/g, '/')} 截標 · ${priceText} · ${lot.slots} 名額`,
      note: isSword ? '右鍵可旋轉劍身' : undefined,
      subGroup: round.theme.includes('海邊') ? '海邊' : round.theme.includes('貓咪') ? '貓咪' : round.theme.includes('聖誕') ? '聖誕' : '模式紀念',
      subGroupLabel: round.theme
    }
  })
)

const monthlyFurnitureItems: ItemCatalogEntry[] = MONTHLY_FURNITURE_RECORDS.flatMap((month) =>
  month.items.map((item) => ({
    id: `furniture.${item.id}`,
    name: item.name,
    icon: item.icon,
    group: item.source === 'sign' ? 'monthly_sign' : 'monthly_recharge',
    groupLabel: item.source === 'sign' ? '月內簽到' : '月內累儲',
    tone: item.source === 'sign' ? 'common' : 'legendary',
    meta: `${month.label} · ${item.condition}`
  }))
)

const guideTrophyItems: ItemCatalogEntry[] = [
  {
    id: 'furniture.guide_trophy_bronze',
    name: '引路人銅獎盃',
    icon: '/textures/item/menu/companion/guide_trophy_bronze.png',
    group: 'companion',
    groupLabel: '陪玩獎盃',
    tone: 'common',
    meta: '留下來的新人達 1 位',
    note: '銘牌刻有受理者名字'
  },
  {
    id: 'furniture.guide_trophy_silver',
    name: '引路人銀獎盃',
    icon: '/textures/item/menu/companion/guide_trophy_silver.png',
    group: 'companion',
    groupLabel: '陪玩獎盃',
    tone: 'rare',
    meta: '留下來的新人達 3 位',
    note: '銘牌刻有受理者名字'
  },
  {
    id: 'furniture.guide_trophy_gold',
    name: '引路人金獎盃',
    icon: '/textures/item/menu/companion/guide_trophy_gold.png',
    group: 'companion',
    groupLabel: '陪玩獎盃',
    tone: 'legendary',
    meta: '留下來的新人達 10 位',
    note: '零件會轉動／浮動，銘牌刻有受理者名字'
  }
]

const FURNITURE_ITEMS: ItemCatalogEntry[] = [
  ...auctionFurnitureItems,
  ...monthlyFurnitureItems,
  ...guideTrophyItems
]

// ============================================================================
// 迷宮遺物（28 件：藏書迷廊 15 + 根脈洞窟 13）
// ============================================================================

const RELIC_ITEMS: ItemCatalogEntry[] = plushPages
  .flat()
  .filter((item) => item.category === 'labyrinth_relic')
  .map((item) => {
    const match = item.icon.match(/relic\/([^/]+)\/([^/]+)\.png$/)
    const zoneKey = match?.[1] ?? 'library'
    const slug = match?.[2] ?? item.id
    const isLibrary = zoneKey === 'library'
    return {
      id: `infinite_labyrinth.relic.${zoneKey}.${slug}`,
      name: item.rawName,
      icon: item.icon,
      group: zoneKey,
      groupLabel: isLibrary ? '藏書迷廊' : '根脈洞窟',
      tone: isLibrary ? 'rare' : 'common',
      meta: '迷宮遠征寶箱／遺骸・須成功撤離'
    }
  })

// ============================================================================
// 頭飾（99 件：小遊戲限定 19 + 仿系列 80）
// ============================================================================

const gameHatItems: ItemCatalogEntry[] = plushPages
  .flat()
  .filter((item) => item.category === 'mini_games')
  .map((item) => {
    const match = item.icon.match(/style\/game_hats\/([^/]+)\.png$/)
    const slug = match?.[1] ?? item.id
    return {
      id: `style.game_hats.${slug}`,
      name: item.rawName,
      icon: item.icon,
      group: 'game_hats',
      groupLabel: '小遊戲限定',
      tone: 'legendary',
      meta: '小遊戲場結算抽獎 2% 平均抽出'
    }
  })

const HEADGEAR_SERIES: ReadonlyArray<{ prefix: string; label: string; note?: string }> = [
  { prefix: 'angel_circle', label: '仿天使環', note: '配戴或手持亮度 8' },
  { prefix: 'cat_ear', label: '仿貓耳' },
  { prefix: 'deer_horn', label: '仿鹿角' },
  { prefix: 'demon_corner', label: '仿惡魔角' },
  { prefix: 'rabbit_ear', label: '仿兔耳' }
]

const imitationHeadgearItems: ItemCatalogEntry[] = COIN_RAFFLE_ITEMS.flatMap((item) => {
  const match = item.icon.match(/\/textures\/item\/style\/([^/]+)\/([^/]+)\.png$/)
  if (!match) return []
  const [, seriesKey, colorKey] = match
  const series = HEADGEAR_SERIES.find((entry) => entry.prefix === seriesKey)
  if (!series) return []
  return [
    {
      id: `style.${seriesKey}.${colorKey}`,
      name: item.rawName,
      icon: item.icon,
      group: seriesKey,
      groupLabel: series.label,
      tone: 'neutral',
      meta: `貓幣抽獎 · 機率 ${item.rate}`,
      note: series.note
    }
  ]
})

const HEADGEAR_ITEMS: ItemCatalogEntry[] = [...gameHatItems, ...imitationHeadgearItems]

// ============================================================================
// 玩偶（90 款：系統貓 1 + 傳說 4 + 稀有 16 + 一般 69）
// ============================================================================

const diamondRateMap = new Map(DIAMOND_RAFFLE_ITEMS.map((item) => [item.id, item.rate]))
const allPlush = [...plushPage1, ...plushPage2]

const PLUSH_ITEMS: ItemCatalogEntry[] = allPlush.map((item, idx) => {
  const slug = item.id.replace(/^plush_/, '')
  const rate = diamondRateMap.get(item.id) ?? '—'
  if (idx === 0) {
    return {
      id: `plush.${slug}`,
      name: item.rawName,
      icon: item.icon,
      group: 'system_cat',
      groupLabel: '系統貓',
      tone: 'mythic',
      meta: `鑽石抽獎 · 機率 ${rate}`
    }
  }
  if (idx >= 1 && idx <= 4) {
    return {
      id: `plush.${slug}`,
      name: item.rawName,
      icon: item.icon,
      group: 'legendary',
      groupLabel: '傳說',
      tone: 'legendary',
      meta: `鑽石抽獎 · 機率 ${rate}`
    }
  }
  if (idx >= 5 && idx <= 20) {
    return {
      id: `plush.${slug}`,
      name: item.rawName,
      icon: item.icon,
      group: 'rare',
      groupLabel: '稀有',
      tone: 'rare',
      meta: `鑽石抽獎 · 機率 ${rate}`
    }
  }
  return {
    id: `plush.${slug}`,
    name: item.rawName,
    icon: item.icon,
    group: 'common',
    groupLabel: '一般',
    tone: 'common',
    meta: `鑽石抽獎 · 機率 ${rate}`
  }
})

// ============================================================================
// 造型武器裝備／物品特殊材質（98 件：全部出自貓幣抽獎）
// ============================================================================

const coinRateMap = new Map(COIN_RAFFLE_ITEMS.map((item) => [item.id, item.rate]))

function resolveStyleGearMeta(relPath: string): {
  group: string
  groupLabel: string
  baseMaterial: string
  tone: ItemCatalogTone
  note?: string
} {
  if (relPath === 'meow_mallet') {
    return {
      group: 'weapon',
      groupLabel: '武器',
      baseMaterial: '重錘',
      tone: 'mythic',
      note: '重擊成功會多叫三聲喵'
    }
  }
  if (relPath === 'angel_wings' || relPath === 'demon_wings') {
    return {
      group: 'wings',
      groupLabel: '翅膀',
      baseMaterial: '鞘翅',
      tone: 'legendary',
      note: '不可於鍛造台升級'
    }
  }
  if (relPath.startsWith('cat_costume/')) {
    const baseMaterial = relPath.endsWith('/helmet')
      ? '獄髓頭盔'
      : relPath.endsWith('/chest')
        ? '獄髓胸甲'
        : relPath.endsWith('/leggings')
          ? '獄髓護腿'
          : '獄髓靴子'
    return {
      group: 'cat_costume',
      groupLabel: '貓咪服裝',
      baseMaterial,
      tone: 'rare',
      note: '不可於鍛造台升級'
    }
  }
  if (relPath.startsWith('maid_outfit/')) {
    const baseMaterial = relPath.endsWith('/helmet')
      ? '獄髓頭盔'
      : relPath.endsWith('/chest')
        ? '獄髓胸甲'
        : relPath.endsWith('/leggings')
          ? '獄髓護腿'
          : '獄髓靴子'
    return {
      group: 'maid_outfit',
      groupLabel: '女僕裝',
      baseMaterial,
      tone: 'rare',
      note: '不可於鍛造台升級'
    }
  }
  if (relPath.startsWith('cat_palm_stick/')) {
    return { group: 'weapon', groupLabel: '武器', baseMaterial: '劍', tone: 'rare' }
  }
  if (relPath.startsWith('cat_palm_glove/')) {
    return { group: 'weapon', groupLabel: '武器', baseMaterial: '斧', tone: 'rare' }
  }
  if (relPath.startsWith('cat_crossbow/')) {
    return { group: 'weapon', groupLabel: '武器', baseMaterial: '十字弩', tone: 'rare' }
  }
  if (relPath.startsWith('cat_digging/')) {
    return { group: 'tool', groupLabel: '工具', baseMaterial: '鎬', tone: 'common' }
  }
  if (relPath.startsWith('litter_scoop/')) {
    return { group: 'tool', groupLabel: '工具', baseMaterial: '鏟', tone: 'common' }
  }
  if (relPath === 'bamboo_broom') {
    return { group: 'tool', groupLabel: '工具', baseMaterial: '鋤', tone: 'common' }
  }
  if (relPath.startsWith('shields/')) {
    return { group: 'shield', groupLabel: '盾牌', baseMaterial: '盾牌', tone: 'legendary' }
  }
  return { group: 'other', groupLabel: '道具', baseMaterial: '打火石', tone: 'neutral' }
}

const STYLE_GEAR_ITEMS: ItemCatalogEntry[] = accessoryPages
  .flat()
  .filter((item) => item.category === 'raffle')
  .map((item) => {
    const relPath = item.icon.replace(/^\/textures\/item\/style\//, '').replace(/\.png$/, '')
    const key = `style.${relPath.replace(/\//g, '.')}`
    const meta = resolveStyleGearMeta(relPath)
    const rate = coinRateMap.get(item.id) ?? '—'
    return {
      id: key,
      name: item.rawName,
      icon: item.icon,
      group: meta.group,
      groupLabel: meta.groupLabel,
      tone: meta.tone,
      meta: `底材：${meta.baseMaterial} · 機率 ${rate}`,
      note: meta.note
    }
  })

// ============================================================================
// 匯出設定表
// ============================================================================

export const ITEM_CATALOG_CONFIGS: Record<ItemCatalogKind, ItemCatalogConfig> = {
  furniture: {
    searchPlaceholder: '搜尋家具名稱或物品 ID…',
    unitLabel: '件',
    primaryFilterLabel: '來源',
    primaryFilters: [
      { value: 'all', label: `全部（${FURNITURE_ITEMS.length}）` },
      { value: 'auction', label: `競標（${auctionFurnitureItems.length}）` },
      { value: 'monthly_sign', label: '月內簽到（4）' },
      { value: 'monthly_recharge', label: '月內累儲（2）' },
      { value: 'companion', label: `陪玩獎盃（${guideTrophyItems.length}）` }
    ],
    items: FURNITURE_ITEMS
  },
  relics: {
    searchPlaceholder: '搜尋遺物名稱或物品 ID…',
    unitLabel: '件',
    primaryFilterLabel: '區域',
    primaryFilters: [
      { value: 'all', label: `全部（${RELIC_ITEMS.length}）` },
      { value: 'library', label: '藏書迷廊（15）' },
      { value: 'roots', label: '根脈洞窟（13）' }
    ],
    items: RELIC_ITEMS
  },
  headgear: {
    searchPlaceholder: '搜尋頭飾名稱、顏色或物品 ID…',
    unitLabel: '種',
    primaryFilterLabel: '系列',
    primaryFilters: [
      { value: 'all', label: `全部（${HEADGEAR_ITEMS.length}）` },
      { value: 'game_hats', label: `小遊戲限定（${gameHatItems.length}）` },
      { value: 'angel_circle', label: '仿天使環（16）' },
      { value: 'cat_ear', label: '仿貓耳（16）' },
      { value: 'deer_horn', label: '仿鹿角（16）' },
      { value: 'demon_corner', label: '仿惡魔角（16）' },
      { value: 'rabbit_ear', label: '仿兔耳（16）' }
    ],
    items: HEADGEAR_ITEMS
  },
  plush: {
    searchPlaceholder: '搜尋玩偶名稱或物品 ID…',
    unitLabel: '款',
    primaryFilterLabel: '分級',
    primaryFilters: [
      { value: 'all', label: `全部（${PLUSH_ITEMS.length}）` },
      { value: 'system_cat', label: '系統貓（1）' },
      { value: 'legendary', label: '傳說（4）' },
      { value: 'rare', label: '稀有（16）' },
      { value: 'common', label: '一般（69）' }
    ],
    items: PLUSH_ITEMS
  },
  'style-gear': {
    searchPlaceholder: '搜尋造型名稱、底材或物品 ID…',
    unitLabel: '件',
    primaryFilterLabel: '分類',
    primaryFilters: [
      { value: 'all', label: `全部（${STYLE_GEAR_ITEMS.length}）` },
      { value: 'weapon', label: '武器（22）' },
      { value: 'tool', label: '工具（10）' },
      { value: 'cat_costume', label: '貓咪服裝（48）' },
      { value: 'maid_outfit', label: '女僕裝（8）' },
      { value: 'wings', label: '翅膀（2）' },
      { value: 'shield', label: '盾牌（6）' },
      { value: 'other', label: '罐裝貓糧（2）' }
    ],
    items: STYLE_GEAR_ITEMS
  }
}
