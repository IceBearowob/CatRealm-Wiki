import { accessoryPages } from './accessoryData'
import { AUCTION_ROUNDS } from './auctionData'
import { LEISURE_FISHING_CREATURES, type FishingMethod, type FishingZone } from './leisureFishingData'
import { MONTHLY_FURNITURE_RECORDS } from './monthlyFurnitureData'
import { plushPage1, plushPage2, plushPages } from './plushData'
import { COIN_RAFFLE_ITEMS, DIAMOND_RAFFLE_ITEMS } from './raffleData'
import { SEASON_AWARDS, type SeasonAwardStatus } from './seasonAwardData'

export type ItemCatalogKind =
  | 'furniture'
  | 'relics'
  | 'headgear'
  | 'plush'
  | 'style-gear'
  | 'mimicry-card'
  | 'cooked-seafood'
  | 'season-weapons'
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
// 家具（79 件：競標 32 + 每月主題 6 + 引路人獎盃 3 + 累儲寶箱 7 + 活動限定 1 + 暫未公布來源 30）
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

const totalRechargeFurnitureItems: ItemCatalogEntry[] = [
  {
    id: 'furniture.paw_chest_tier.1',
    name: '貓掌寶箱 I',
    icon: '/textures/item/custom/furniture/paw_chest_tier.1.png',
    group: 'total_recharge',
    groupLabel: '累計儲值',
    tone: 'common',
    meta: '累計儲值滿 3,000 貓幣',
    note: '銘牌刻有獲獎者名字'
  },
  {
    id: 'furniture.paw_chest_tier.2',
    name: '貓掌寶箱 II',
    icon: '/textures/item/custom/furniture/paw_chest_tier.2.png',
    group: 'total_recharge',
    groupLabel: '累計儲值',
    tone: 'common',
    meta: '累計儲值滿 9,000 貓幣',
    note: '銘牌刻有獲獎者名字'
  },
  {
    id: 'furniture.paw_chest_tier.3',
    name: '貓掌寶箱 III',
    icon: '/textures/item/custom/furniture/paw_chest_tier.3.png',
    group: 'total_recharge',
    groupLabel: '累計儲值',
    tone: 'rare',
    meta: '累計儲值滿 30,000 貓幣',
    note: '銘牌刻有獲獎者名字'
  },
  {
    id: 'furniture.paw_chest_tier.4',
    name: '貓掌寶箱 IV',
    icon: '/textures/item/custom/furniture/paw_chest_tier.4.png',
    group: 'total_recharge',
    groupLabel: '累計儲值',
    tone: 'rare',
    meta: '累計儲值滿 60,000 貓幣',
    note: '零件會轉動／浮動，銘牌刻有獲獎者名字'
  },
  {
    id: 'furniture.paw_chest_tier.5',
    name: '貓掌寶箱 V',
    icon: '/textures/item/custom/furniture/paw_chest_tier.5.png',
    group: 'total_recharge',
    groupLabel: '累計儲值',
    tone: 'legendary',
    meta: '累計儲值滿 100,000 貓幣',
    note: '零件會轉動／浮動，銘牌刻有獲獎者名字'
  },
  {
    id: 'furniture.paw_chest_tier.6',
    name: '貓掌寶箱 VI',
    icon: '/textures/item/custom/furniture/paw_chest_tier.6.png',
    group: 'total_recharge',
    groupLabel: '累計儲值',
    tone: 'legendary',
    meta: '累計儲值滿 200,000 貓幣',
    note: '零件會轉動／浮動，銘牌刻有獲獎者名字'
  },
  {
    id: 'furniture.paw_chest_tier.7',
    name: '貓掌寶箱 VII',
    icon: '/textures/item/custom/furniture/paw_chest_tier.7.png',
    group: 'total_recharge',
    groupLabel: '累計儲值',
    tone: 'mythic',
    meta: '累計儲值滿 400,000 貓幣',
    note: '零件會轉動／浮動，銘牌刻有獲獎者名字'
  }
]

const eventFurnitureItems: ItemCatalogEntry[] = [
  {
    id: 'furniture.little_snowman',
    name: '小雪人',
    icon: '/textures/item/custom/furniture/little_snowman.png',
    group: 'event',
    groupLabel: '活動限定',
    tone: 'legendary',
    meta: '聖誕快樂各分流積分第一名',
    note: '可重複獲得'
  }
]

const unannouncedFurnitureItems: ItemCatalogEntry[] = [
  { id: 'furniture.garden_birdhouse', name: '鳥屋', icon: '/textures/item/custom/furniture/garden_birdhouse.png', group: 'unannounced', groupLabel: '暫未公布', tone: 'neutral', meta: '花園主題 · 取得方式暫未公布' },
  { id: 'furniture.garden_bonsai', name: '櫻花盆景', icon: '/textures/item/custom/furniture/garden_bonsai.png', group: 'unannounced', groupLabel: '暫未公布', tone: 'neutral', meta: '花園主題 · 取得方式暫未公布' },
  { id: 'furniture.garden_can', name: '澆水壺', icon: '/textures/item/custom/furniture/garden_can.png', group: 'unannounced', groupLabel: '暫未公布', tone: 'neutral', meta: '花園主題 · 取得方式暫未公布' },
  { id: 'furniture.garden_cart', name: '園藝花車', icon: '/textures/item/custom/furniture/garden_cart.png', group: 'unannounced', groupLabel: '暫未公布', tone: 'neutral', meta: '花園主題 · 取得方式暫未公布' },
  { id: 'furniture.garden_daisies', name: '雛菊花箱', icon: '/textures/item/custom/furniture/garden_daisies.png', group: 'unannounced', groupLabel: '暫未公布', tone: 'neutral', meta: '花園主題 · 取得方式暫未公布' },
  { id: 'furniture.garden_fountain', name: '花園噴泉', icon: '/textures/item/custom/furniture/garden_fountain.png', group: 'unannounced', groupLabel: '暫未公布', tone: 'neutral', meta: '花園主題 · 取得方式暫未公布' },
  { id: 'furniture.lunar_candy', name: '糖果盒', icon: '/textures/item/custom/furniture/lunar_candy.png', group: 'unannounced', groupLabel: '暫未公布', tone: 'neutral', meta: '新春主題 · 取得方式暫未公布' },
  { id: 'furniture.lunar_drum', name: '新春大鼓', icon: '/textures/item/custom/furniture/lunar_drum.png', group: 'unannounced', groupLabel: '暫未公布', tone: 'neutral', meta: '新春主題 · 取得方式暫未公布' },
  { id: 'furniture.lunar_firecrackers', name: '鞭炮串', icon: '/textures/item/custom/furniture/lunar_firecrackers.png', group: 'unannounced', groupLabel: '暫未公布', tone: 'neutral', meta: '新春主題 · 取得方式暫未公布' },
  { id: 'furniture.lunar_koi', name: '年年有餘魚缸', icon: '/textures/item/custom/furniture/lunar_koi.png', group: 'unannounced', groupLabel: '暫未公布', tone: 'neutral', meta: '新春主題 · 取得方式暫未公布' },
  { id: 'furniture.lunar_lantern', name: '宮燈', icon: '/textures/item/custom/furniture/lunar_lantern.png', group: 'unannounced', groupLabel: '暫未公布', tone: 'neutral', meta: '新春主題 · 取得方式暫未公布' },
  { id: 'furniture.lunar_money_tree', name: '搖錢樹', icon: '/textures/item/custom/furniture/lunar_money_tree.png', group: 'unannounced', groupLabel: '暫未公布', tone: 'neutral', meta: '新春主題 · 取得方式暫未公布' },
  { id: 'furniture.seaside_buoy', name: '救生圈與船錨', icon: '/textures/item/custom/furniture/seaside_buoy.png', group: 'unannounced', groupLabel: '暫未公布', tone: 'neutral', meta: '海邊主題 · 取得方式暫未公布' },
  { id: 'furniture.seaside_castle', name: '沙堡', icon: '/textures/item/custom/furniture/seaside_castle.png', group: 'unannounced', groupLabel: '暫未公布', tone: 'neutral', meta: '海邊主題 · 取得方式暫未公布' },
  { id: 'furniture.seaside_lighthouse', name: '小燈塔', icon: '/textures/item/custom/furniture/seaside_lighthouse.png', group: 'unannounced', groupLabel: '暫未公布', tone: 'neutral', meta: '海邊主題 · 取得方式暫未公布' },
  { id: 'furniture.seaside_lounger', name: '沙灘椅與陽傘', icon: '/textures/item/custom/furniture/seaside_lounger.png', group: 'unannounced', groupLabel: '暫未公布', tone: 'neutral', meta: '海邊主題 · 取得方式暫未公布' },
  { id: 'furniture.seaside_pail', name: '沙桶與鏟子', icon: '/textures/item/custom/furniture/seaside_pail.png', group: 'unannounced', groupLabel: '暫未公布', tone: 'neutral', meta: '海邊主題 · 取得方式暫未公布' },
  { id: 'furniture.seaside_sailboat', name: '小帆船', icon: '/textures/item/custom/furniture/seaside_sailboat.png', group: 'unannounced', groupLabel: '暫未公布', tone: 'neutral', meta: '海邊主題 · 取得方式暫未公布' },
  { id: 'furniture.valentine_cake', name: '愛心蛋糕', icon: '/textures/item/custom/furniture/valentine_cake.png', group: 'unannounced', groupLabel: '暫未公布', tone: 'neutral', meta: '情人節主題 · 取得方式暫未公布' },
  { id: 'furniture.valentine_chocolates', name: '巧克力禮盒', icon: '/textures/item/custom/furniture/valentine_chocolates.png', group: 'unannounced', groupLabel: '暫未公布', tone: 'neutral', meta: '情人節主題 · 取得方式暫未公布' },
  { id: 'furniture.valentine_dinner', name: '燭光晚餐桌', icon: '/textures/item/custom/furniture/valentine_dinner.png', group: 'unannounced', groupLabel: '暫未公布', tone: 'neutral', meta: '情人節主題 · 取得方式暫未公布' },
  { id: 'furniture.valentine_loveseat', name: '愛心雙人椅', icon: '/textures/item/custom/furniture/valentine_loveseat.png', group: 'unannounced', groupLabel: '暫未公布', tone: 'neutral', meta: '情人節主題 · 取得方式暫未公布' },
  { id: 'furniture.valentine_mailbox', name: '情書信箱', icon: '/textures/item/custom/furniture/valentine_mailbox.png', group: 'unannounced', groupLabel: '暫未公布', tone: 'neutral', meta: '情人節主題 · 取得方式暫未公布' },
  { id: 'furniture.valentine_roses', name: '玫瑰花瓶', icon: '/textures/item/custom/furniture/valentine_roses.png', group: 'unannounced', groupLabel: '暫未公布', tone: 'neutral', meta: '情人節主題 · 取得方式暫未公布' },
  { id: 'furniture.witch_broom', name: '掃帚架', icon: '/textures/item/custom/furniture/witch_broom.png', group: 'unannounced', groupLabel: '暫未公布', tone: 'neutral', meta: '魔女主題 · 取得方式暫未公布' },
  { id: 'furniture.witch_cauldron', name: '魔女大釜', icon: '/textures/item/custom/furniture/witch_cauldron.png', group: 'unannounced', groupLabel: '暫未公布', tone: 'neutral', meta: '魔女主題 · 取得方式暫未公布' },
  { id: 'furniture.witch_crystal', name: '水晶球', icon: '/textures/item/custom/furniture/witch_crystal.png', group: 'unannounced', groupLabel: '暫未公布', tone: 'neutral', meta: '魔女主題 · 取得方式暫未公布' },
  { id: 'furniture.witch_lectern', name: '魔法書台', icon: '/textures/item/custom/furniture/witch_lectern.png', group: 'unannounced', groupLabel: '暫未公布', tone: 'neutral', meta: '魔女主題 · 取得方式暫未公布' },
  { id: 'furniture.witch_mirror', name: '落地魔鏡', icon: '/textures/item/custom/furniture/witch_mirror.png', group: 'unannounced', groupLabel: '暫未公布', tone: 'neutral', meta: '魔女主題 · 取得方式暫未公布' },
  { id: 'furniture.witch_potions', name: '魔藥架', icon: '/textures/item/custom/furniture/witch_potions.png', group: 'unannounced', groupLabel: '暫未公布', tone: 'neutral', meta: '魔女主題 · 取得方式暫未公布' }
]

const FURNITURE_ITEMS: ItemCatalogEntry[] = [
  ...auctionFurnitureItems,
  ...monthlyFurnitureItems,
  ...guideTrophyItems,
  ...totalRechargeFurnitureItems,
  ...eventFurnitureItems,
  ...unannouncedFurnitureItems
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
// 造型物品／物品特殊材質（98 件：全部出自貓幣抽獎）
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
// 能力卡（18 種：黃色 9 + 水藍色 6 + 紫色 3）
// ============================================================================

const MIMICRY_CARD_ITEMS: ItemCatalogEntry[] = [
  // 少見（黃色，95%，每張約 10.6%）
  {
    id: 'mimicry_card.blaze',
    name: '烈焰使者能力卡',
    icon: '/textures/item/custom/mimicry_card/blaze.png',
    group: 'yellow',
    groupLabel: '少見',
    tone: 'legendary',
    meta: '右鍵連射 3 顆小火球（間隔 0.3 秒） · 冷卻 1 秒 · 耗耐久 20（約 50 次）',
    note: '需生成實體權限；主手免疫火焰／岩漿／岩漿塊並冒黑煙，遇水／雨持續受傷、雪球 3 傷、飛濺水瓶 1 傷、粉雪凍傷 5'
  },
  {
    id: 'mimicry_card.cave_spider',
    name: '洞穴蜘蛛能力卡',
    icon: '/textures/item/custom/mimicry_card/cave_spider.png',
    group: 'yellow',
    groupLabel: '少見',
    tone: 'legendary',
    meta: '近戰命中附劇毒 I（15 秒） · 冷卻 0.5 秒 · 耗耐久 4（約 250 次）',
    note: '無右鍵技能；橫掃攻擊不觸發'
  },
  {
    id: 'mimicry_card.creeper',
    name: '苦力怕能力卡',
    icon: '/textures/item/custom/mimicry_card/creeper.png',
    group: 'yellow',
    groupLabel: '少見',
    tone: 'legendary',
    meta: '按住右鍵 1.5 秒引爆威力 3（自傷 100） · 冷卻 5 秒 · 耗耐久 100（約 10 次）',
    note: '生存／創造模式炸毀方塊，冒險模式不會；中途放開引信會緩慢退回'
  },
  {
    id: 'mimicry_card.elder_guardian',
    name: '遠古深海守衛能力卡',
    icon: '/textures/item/custom/mimicry_card/elder_guardian.png',
    group: 'yellow',
    groupLabel: '少見',
    tone: 'legendary',
    meta: '注視 14 格內生物蓄力 4 秒射雷射（3 傷／困難 5 傷＋挖掘疲勞 III 5 分鐘） · 冷卻 0.5 秒 · 耗耐久 12（約 83 次）',
    note: '蓄力期間須保持視線；主手水中不耗氧；對玩家須實際造成傷害才會賦予挖掘疲勞'
  },
  {
    id: 'mimicry_card.guardian',
    name: '深海守衛能力卡',
    icon: '/textures/item/custom/mimicry_card/guardian.png',
    group: 'yellow',
    groupLabel: '少見',
    tone: 'legendary',
    meta: '注視 15 格內生物蓄力 4 秒射雷射（1 傷／困難 3 傷） · 冷卻 0.5 秒 · 耗耐久 10（約 100 次）',
    note: '蓄力期間須保持視線；主手水中不耗氧'
  },
  {
    id: 'mimicry_card.magma_cube',
    name: '岩漿立方怪能力卡',
    icon: '/textures/item/custom/mimicry_card/magma_cube.png',
    group: 'yellow',
    groupLabel: '少見',
    tone: 'legendary',
    meta: '近戰命中附滲漿 I（15 秒） · 冷卻 0.5 秒 · 耗耐久 4（約 250 次）',
    note: '無右鍵技能；橫掃攻擊不觸發；主手免疫火焰／岩漿／岩漿塊，粉雪凍傷 5'
  },
  {
    id: 'mimicry_card.silverfish',
    name: '蠹魚能力卡',
    icon: '/textures/item/custom/mimicry_card/silverfish.png',
    group: 'yellow',
    groupLabel: '少見',
    tone: 'legendary',
    meta: '近戰命中附蛀蝕 I（45 秒） · 冷卻 0.5 秒 · 耗耐久 4（約 250 次）',
    note: '無右鍵技能；橫掃攻擊不觸發'
  },
  {
    id: 'mimicry_card.slime',
    name: '史萊姆能力卡',
    icon: '/textures/item/custom/mimicry_card/slime.png',
    group: 'yellow',
    groupLabel: '少見',
    tone: 'legendary',
    meta: '近戰命中附滲漿 I（45 秒） · 冷卻 0.5 秒 · 耗耐久 4（約 250 次）',
    note: '無右鍵技能；橫掃攻擊不觸發'
  },
  {
    id: 'mimicry_card.spider',
    name: '蜘蛛能力卡',
    icon: '/textures/item/custom/mimicry_card/spider.png',
    group: 'yellow',
    groupLabel: '少見',
    tone: 'legendary',
    meta: '近戰命中附結網 I（45 秒） · 冷卻 0.5 秒 · 耗耐久 4（約 250 次）',
    note: '無右鍵技能；橫掃攻擊不觸發'
  },
  // 稀有（水藍色，4%，每張約 0.67%）
  {
    id: 'mimicry_card.breeze',
    name: '旋風使者能力卡',
    icon: '/textures/item/custom/mimicry_card/breeze.png',
    group: 'aqua',
    groupLabel: '稀有',
    tone: 'rare',
    meta: '右鍵射出風彈 · 冷卻 1 秒 · 耗耐久 20（約 50 次）',
    note: '需生成實體權限；主手免疫摔落與風彈外之投射物（箭、三叉戟等）'
  },
  {
    id: 'mimicry_card.enderman',
    name: '終界使者能力卡',
    icon: '/textures/item/custom/mimicry_card/enderman.png',
    group: 'aqua',
    groupLabel: '稀有',
    tone: 'rare',
    meta: '右鍵隨機傳送至 32 格內 · 冷卻 3 秒 · 耗耐久 50（約 20 次）',
    note: '無效落點仍扣耐久；主手免疫投射物並自動瞬移閃躲（進冷卻扣耐久），遇水／雨持續受傷'
  },
  {
    id: 'mimicry_card.evoker',
    name: '喚魔者能力卡',
    icon: '/textures/item/custom/mimicry_card/evoker.png',
    group: 'aqua',
    groupLabel: '稀有',
    tone: 'rare',
    meta: '對 12 格內生物右鍵召喚尖牙（3 格外一排 16 根／3 格內兩圈） · 冷卻 1 秒 · 耗耐久 20（約 50 次）',
    note: '需生成實體權限；未對到目標不發動不扣耐久；半磚、樓梯、地毯、玻璃上也可出現'
  },
  {
    id: 'mimicry_card.ghast',
    name: '地獄幽靈能力卡',
    icon: '/textures/item/custom/mimicry_card/ghast.png',
    group: 'aqua',
    groupLabel: '稀有',
    tone: 'rare',
    meta: '右鍵射出威力 1 火球 · 冷卻 1 秒 · 耗耐久 20（約 50 次）',
    note: '需生成實體權限；撞擊後產生爆炸'
  },
  {
    id: 'mimicry_card.shulker',
    name: '界伏蚌能力卡',
    icon: '/textures/item/custom/mimicry_card/shulker.png',
    group: 'aqua',
    groupLabel: '稀有',
    tone: 'rare',
    meta: '對 16 格內生物右鍵射追蹤界伏彈 · 冷卻 1 秒 · 耗耐久 20（約 50 次）',
    note: '需生成實體權限；未對到目標不發動不扣耐久；主手免疫摔落傷害'
  },
  {
    id: 'mimicry_card.wither_skeleton',
    name: '凋零骷髏能力卡',
    icon: '/textures/item/custom/mimicry_card/wither_skeleton.png',
    group: 'aqua',
    groupLabel: '稀有',
    tone: 'rare',
    meta: '近戰命中附凋零 I（10 秒） · 冷卻 0.5 秒 · 耗耐久 4（約 250 次）',
    note: '無右鍵技能；橫掃攻擊不觸發'
  },
  // 史詩（紫色，1%，每張約 0.33%）
  {
    id: 'mimicry_card.ender_dragon',
    name: '終界龍能力卡',
    icon: '/textures/item/custom/mimicry_card/ender_dragon.png',
    group: 'purple',
    groupLabel: '史詩',
    tone: 'mythic',
    meta: '右鍵射出龍炎彈 · 冷卻 3 秒 · 耗耐久 100（約 10 次）',
    note: '需生成實體權限'
  },
  {
    id: 'mimicry_card.warden',
    name: '伏守者能力卡',
    icon: '/textures/item/custom/mimicry_card/warden.png',
    group: 'purple',
    groupLabel: '史詩',
    tone: 'mythic',
    meta: '右鍵對 20 格內視線上第一隻生物施放穿牆音爆（10 傷＋擊退） · 冷卻 1 秒 · 耗耐久 20（約 50 次）',
    note: '未對到目標不發動不扣耐久；對玩家須實際造成傷害才會擊退'
  },
  {
    id: 'mimicry_card.wither',
    name: '凋零怪能力卡',
    icon: '/textures/item/custom/mimicry_card/wither.png',
    group: 'purple',
    groupLabel: '史詩',
    tone: 'mythic',
    meta: '右鍵射出凋零頭顱 · 冷卻 1 秒 · 耗耐久 50（約 20 次）',
    note: '需生成實體權限；主手生命一半以下時免疫箭（含追跡之箭）與三叉戟'
  }
]

// ============================================================================
// 海洋生物(物品)（生 144 + 熟 144 = 288 項）
// ============================================================================

const FISHING_METHOD_LABELS: Record<FishingMethod, string> = {
  hand: '空手抓取',
  net: '網子撈捕',
  rod: '釣竿垂釣'
}

const FISHING_ZONE_ORDER: readonly FishingZone[] = [
  '小島陸地',
  '潮間帶',
  '淺海',
  '外海水面',
  '外海',
  '深海'
]

const SEA_CREATURE_ITEMS: readonly ItemCatalogEntry[] = LEISURE_FISHING_CREATURES.flatMap((c) => {
  const tags: string[] = []
  if (c.season) tags.push(`${c.season}季限定`)
  if (c.rarity === 'ancient') tags.push('遠古')
  else if (c.rarity === 'rare') tags.push('稀有')
  else if (c.rarity === 'uncommon') tags.push('少見')
  const note = tags.length > 0 ? tags.join(' · ') : undefined
  return [
    {
      id: `leisure_fishing.creature_${c.key}`,
      name: c.name,
      icon: c.rawIcon,
      group: 'raw',
      groupLabel: '生',
      tone: 'rare' as ItemCatalogTone,
      subGroup: c.zone,
      subGroupLabel: c.zone,
      meta: `${c.zone} · ${FISHING_METHOD_LABELS[c.method]} · 離水${c.dryOut}`,
      note
    },
    {
      id: `leisure_fishing.cooked_${c.key}`,
      name: c.cookedName,
      icon: c.cookedIcon,
      group: 'cooked',
      groupLabel: '熟',
      tone: 'legendary' as ItemCatalogTone,
      subGroup: c.zone,
      subGroupLabel: c.zone,
      meta: `由${c.name}烤熟 · ${c.zone} · ${FISHING_METHOD_LABELS[c.method]}`,
      note
    }
  ]
})

// ============================================================================
// 賽季武器（14 件）
// ============================================================================

const SEASON_STATUS_META: Record<
  SeasonAwardStatus,
  { label: string; tone: ItemCatalogTone }
> = {
  ended: { label: '已結束', tone: 'neutral' },
  current: { label: '當季', tone: 'legendary' },
  upcoming: { label: '後續', tone: 'rare' }
}

const SEASON_WEAPON_ITEMS: readonly ItemCatalogEntry[] = SEASON_AWARDS.flatMap((rec) =>
  rec.weapons.map((w) => {
    const weaponType = w.icon.split('/').pop()?.replace(/\.png$/, '') ?? w.key
    const statusMeta = SEASON_STATUS_META[rec.status]
    return {
      id: `season.${rec.season}.${weaponType}`,
      name: `${w.name}（賽季 ${rec.season} 限定）`,
      icon: w.icon,
      group: rec.status,
      groupLabel: statusMeta.label,
      tone: statusMeta.tone,
      meta: `${rec.label}（${rec.period}）`,
      note: w.note
    }
  })
)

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
      { value: 'companion', label: `陪玩獎盃（${guideTrophyItems.length}）` },
      { value: 'total_recharge', label: `累計儲值（${totalRechargeFurnitureItems.length}）` },
      { value: 'event', label: `活動限定（${eventFurnitureItems.length}）` },
      { value: 'unannounced', label: `暫未公布（${unannouncedFurnitureItems.length}）` }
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
  },
  'mimicry-card': {
    searchPlaceholder: '搜尋能力卡名稱、技能效果、被動或物品 ID…',
    unitLabel: '種',
    primaryFilterLabel: '稀有度',
    primaryFilters: [
      { value: 'all', label: `全部（${MIMICRY_CARD_ITEMS.length}）` },
      { value: 'yellow', label: '少見（9）' },
      { value: 'aqua', label: '稀有（6）' },
      { value: 'purple', label: '史詩（3）' }
    ],
    items: MIMICRY_CARD_ITEMS
  },
  'cooked-seafood': {
    searchPlaceholder: '搜尋生物或料理名稱、區域、捕獲方式或物品 ID…',
    unitLabel: '項',
    primaryFilterLabel: '類型',
    primaryFilters: [
      { value: 'all', label: `全部（${SEA_CREATURE_ITEMS.length}）` },
      { value: 'raw', label: '生（未烹飪）' },
      { value: 'cooked', label: '熟（烤熟）' }
    ],
    secondaryFilterLabel: '來源區域',
    secondaryFilters: [
      { value: 'all', label: '全部' },
      ...FISHING_ZONE_ORDER.map((zone) => ({
        value: zone,
        label: zone
      }))
    ],
    items: SEA_CREATURE_ITEMS
  },
  'season-weapons': {
    searchPlaceholder: '搜尋武器名稱、賽季或物品 ID…',
    unitLabel: '件',
    primaryFilterLabel: '狀態',
    primaryFilters: [
      { value: 'all', label: `全部（${SEASON_WEAPON_ITEMS.length}）` },
      { value: 'current', label: `當季（${SEASON_WEAPON_ITEMS.filter((i) => i.group === 'current').length}）` },
      { value: 'ended', label: `已結束（${SEASON_WEAPON_ITEMS.filter((i) => i.group === 'ended').length}）` },
      { value: 'upcoming', label: `後續（${SEASON_WEAPON_ITEMS.filter((i) => i.group === 'upcoming').length}）` }
    ],
    items: SEASON_WEAPON_ITEMS
  }
}
