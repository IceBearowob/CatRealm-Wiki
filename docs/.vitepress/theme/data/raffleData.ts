import { accessoryPages } from './accessoryData'
import { plushPage1, plushPage2 } from './plushData'
import type { FieldGuideItem } from './types'

export type RafflePoolId = 'diamond' | 'coin'

export interface RafflePrizeItem {
  id: string
  name: string
  rawName: string
  icon: string
  rate: string
  lore: string
}

function createRafflePrize(
  id: string,
  colorCode: string,
  rawName: string,
  icon: string,
  rate: string,
  subtitle?: string
): RafflePrizeItem {
  return {
    id,
    name: subtitle ? `${colorCode}${rawName}\n&7${subtitle}` : `${colorCode}${rawName}`,
    rawName,
    icon,
    rate,
    lore: `&6出現機率 ${rate}`
  }
}

function paginateItems(items: RafflePrizeItem[], pageSize = 45): RafflePrizeItem[][] {
  const pages: RafflePrizeItem[][] = []
  for (let i = 0; i < items.length; i += pageSize) {
    pages.push(items.slice(i, i + pageSize))
  }
  return pages
}

// ============================================================================
// 鑽石抽獎（共 93 項，分 3 頁：45 + 45 + 3）
// ============================================================================

const diamondPlushAll: FieldGuideItem[] = [...plushPage1, ...plushPage2]

export const DIAMOND_RAFFLE_ITEMS: RafflePrizeItem[] = [
  createRafflePrize(
    diamondPlushAll[0].id,
    '&d',
    diamondPlushAll[0].rawName,
    diamondPlushAll[0].icon,
    '0.01%'
  ),
  createRafflePrize(
    'nekodragon_feed',
    '&d',
    '貓龍成長餐',
    '/textures/item/custom/nekodragon/feed.png',
    '0.50%'
  ),
  createRafflePrize(
    'key_mythic',
    '&d',
    '神話迷宮鑰匙',
    '/textures/item/custom/infinite_labyrinth/key_mythic.png',
    '0.25%'
  ),
  createRafflePrize(
    'key_legendary',
    '&b',
    '傳說迷宮鑰匙',
    '/textures/item/custom/infinite_labyrinth/key_legendary.png',
    '2.00%'
  ),
  ...diamondPlushAll
    .slice(1, 5)
    .map((item) => createRafflePrize(item.id, '&b', item.rawName, item.icon, '0.25%')),
  ...diamondPlushAll
    .slice(5, 21)
    .map((item) => createRafflePrize(item.id, '&e', item.rawName, item.icon, '0.56%')),
  ...diamondPlushAll
    .slice(21)
    .map((item) => createRafflePrize(item.id, '&f', item.rawName, item.icon, '1.26%'))
]

export const DIAMOND_RAFFLE_PAGES: RafflePrizeItem[][] = paginateItems(DIAMOND_RAFFLE_ITEMS)

// ============================================================================
// 貓幣抽獎（共 178 項，分 4 頁：45 + 45 + 45 + 43）
// ============================================================================

function resolveCoinAccessorySpec(item: FieldGuideItem): {
  colorCode: string
  rate: string
  subtitle?: string
} {
  if (item.id === 'style_meow_mallet') {
    return { colorCode: '&d', rate: '0.01%' }
  }
  if (item.id.startsWith('style_cat_digging_')) {
    return { colorCode: '&d', rate: '0.03%', subtitle: '獄髓鎬' }
  }
  if (item.id.startsWith('style_shields_')) {
    return { colorCode: '&b', rate: '0.02%', subtitle: '盾牌' }
  }
  if (item.id === 'style_angel_wings' || item.id === 'style_demon_wings') {
    return { colorCode: '&d', rate: '0.12%', subtitle: '鞘翅' }
  }
  if (item.id.startsWith('style_cat_costume_')) {
    let subtitle: string | undefined
    if (item.id.endsWith('_helmet')) subtitle = '獄髓頭盔'
    else if (item.id.endsWith('_chest')) subtitle = '獄髓胸甲'
    else if (item.id.endsWith('_leggings')) subtitle = '獄髓護腿'
    else if (item.id.endsWith('_boots')) subtitle = '獄髓靴子'
    return { colorCode: '&d', rate: '0.04%', subtitle }
  }
  if (item.id.startsWith('style_cat_palm_stick_')) {
    return { colorCode: '&d', rate: '0.03%', subtitle: '獄髓劍' }
  }
  if (
    item.id.startsWith('style_cat_palm_glove_') ||
    item.id.startsWith('style_litter_scoop_')
  ) {
    return { colorCode: '&d', rate: '0.03%' }
  }
  if (item.id.startsWith('style_tinned_cat_food_')) {
    return { colorCode: '&d', rate: '0.09%' }
  }
  if (item.id === 'style_bamboo_broom') {
    return { colorCode: '&d', rate: '0.18%' }
  }
  if (item.id.startsWith('style_cat_crossbow_')) {
    return { colorCode: '&d', rate: '0.02%' }
  }
  return { colorCode: '&d', rate: '0.04%' }
}

const coinAccessoryPrizes: RafflePrizeItem[] = accessoryPages
  .flat()
  .filter((item) => item.category === 'raffle')
  .map((item) => {
    const spec = resolveCoinAccessorySpec(item)
    return createRafflePrize(item.id, spec.colorCode, item.rawName, item.icon, spec.rate, spec.subtitle)
  })

type HeadgearSeed = readonly [id: string, rawName: string, icon: string]

// 完整保留字面貼圖路徑，確保 scripts/check-wiki.mjs 正確追蹤所有 80 張 3D 圖示
const COIN_HEADGEAR_SEEDS: readonly HeadgearSeed[] = [
  // 仿天使環（16 色）
  ['style_angel_circle_white', '仿天使環（白色）', '/textures/item/style/angel_circle/white.png'],
  ['style_angel_circle_light_gray', '仿天使環（淺灰色）', '/textures/item/style/angel_circle/light_gray.png'],
  ['style_angel_circle_gray', '仿天使環（灰色）', '/textures/item/style/angel_circle/gray.png'],
  ['style_angel_circle_black', '仿天使環（黑色）', '/textures/item/style/angel_circle/black.png'],
  ['style_angel_circle_brown', '仿天使環（棕色）', '/textures/item/style/angel_circle/brown.png'],
  ['style_angel_circle_red', '仿天使環（紅色）', '/textures/item/style/angel_circle/red.png'],
  ['style_angel_circle_orange', '仿天使環（橙色）', '/textures/item/style/angel_circle/orange.png'],
  ['style_angel_circle_yellow', '仿天使環（黃色）', '/textures/item/style/angel_circle/yellow.png'],
  ['style_angel_circle_lime', '仿天使環（淺綠色）', '/textures/item/style/angel_circle/lime.png'],
  ['style_angel_circle_green', '仿天使環（綠色）', '/textures/item/style/angel_circle/green.png'],
  ['style_angel_circle_cyan', '仿天使環（青色）', '/textures/item/style/angel_circle/cyan.png'],
  ['style_angel_circle_light_blue', '仿天使環（淺藍色）', '/textures/item/style/angel_circle/light_blue.png'],
  ['style_angel_circle_blue', '仿天使環（藍色）', '/textures/item/style/angel_circle/blue.png'],
  ['style_angel_circle_purple', '仿天使環（紫色）', '/textures/item/style/angel_circle/purple.png'],
  ['style_angel_circle_magenta', '仿天使環（洋紅色）', '/textures/item/style/angel_circle/magenta.png'],
  ['style_angel_circle_pink', '仿天使環（粉紅色）', '/textures/item/style/angel_circle/pink.png'],

  // 仿貓耳（16 色）
  ['style_cat_ear_white', '仿貓耳（白色）', '/textures/item/style/cat_ear/white.png'],
  ['style_cat_ear_light_gray', '仿貓耳（淺灰色）', '/textures/item/style/cat_ear/light_gray.png'],
  ['style_cat_ear_gray', '仿貓耳（灰色）', '/textures/item/style/cat_ear/gray.png'],
  ['style_cat_ear_black', '仿貓耳（黑色）', '/textures/item/style/cat_ear/black.png'],
  ['style_cat_ear_brown', '仿貓耳（棕色）', '/textures/item/style/cat_ear/brown.png'],
  ['style_cat_ear_red', '仿貓耳（紅色）', '/textures/item/style/cat_ear/red.png'],
  ['style_cat_ear_orange', '仿貓耳（橙色）', '/textures/item/style/cat_ear/orange.png'],
  ['style_cat_ear_yellow', '仿貓耳（黃色）', '/textures/item/style/cat_ear/yellow.png'],
  ['style_cat_ear_lime', '仿貓耳（淺綠色）', '/textures/item/style/cat_ear/lime.png'],
  ['style_cat_ear_green', '仿貓耳（綠色）', '/textures/item/style/cat_ear/green.png'],
  ['style_cat_ear_cyan', '仿貓耳（青色）', '/textures/item/style/cat_ear/cyan.png'],
  ['style_cat_ear_light_blue', '仿貓耳（淺藍色）', '/textures/item/style/cat_ear/light_blue.png'],
  ['style_cat_ear_blue', '仿貓耳（藍色）', '/textures/item/style/cat_ear/blue.png'],
  ['style_cat_ear_purple', '仿貓耳（紫色）', '/textures/item/style/cat_ear/purple.png'],
  ['style_cat_ear_magenta', '仿貓耳（洋紅色）', '/textures/item/style/cat_ear/magenta.png'],
  ['style_cat_ear_pink', '仿貓耳（粉紅色）', '/textures/item/style/cat_ear/pink.png'],

  // 仿鹿角（16 色）
  ['style_deer_horn_white', '仿鹿角（白色）', '/textures/item/style/deer_horn/white.png'],
  ['style_deer_horn_light_gray', '仿鹿角（淺灰色）', '/textures/item/style/deer_horn/light_gray.png'],
  ['style_deer_horn_gray', '仿鹿角（灰色）', '/textures/item/style/deer_horn/gray.png'],
  ['style_deer_horn_black', '仿鹿角（黑色）', '/textures/item/style/deer_horn/black.png'],
  ['style_deer_horn_brown', '仿鹿角（棕色）', '/textures/item/style/deer_horn/brown.png'],
  ['style_deer_horn_red', '仿鹿角（紅色）', '/textures/item/style/deer_horn/red.png'],
  ['style_deer_horn_orange', '仿鹿角（橙色）', '/textures/item/style/deer_horn/orange.png'],
  ['style_deer_horn_yellow', '仿鹿角（黃色）', '/textures/item/style/deer_horn/yellow.png'],
  ['style_deer_horn_lime', '仿鹿角（淺綠色）', '/textures/item/style/deer_horn/lime.png'],
  ['style_deer_horn_green', '仿鹿角（綠色）', '/textures/item/style/deer_horn/green.png'],
  ['style_deer_horn_cyan', '仿鹿角（青色）', '/textures/item/style/deer_horn/cyan.png'],
  ['style_deer_horn_light_blue', '仿鹿角（淺藍色）', '/textures/item/style/deer_horn/light_blue.png'],
  ['style_deer_horn_blue', '仿鹿角（藍色）', '/textures/item/style/deer_horn/blue.png'],
  ['style_deer_horn_purple', '仿鹿角（紫色）', '/textures/item/style/deer_horn/purple.png'],
  ['style_deer_horn_magenta', '仿鹿角（洋紅色）', '/textures/item/style/deer_horn/magenta.png'],
  ['style_deer_horn_pink', '仿鹿角（粉紅色）', '/textures/item/style/deer_horn/pink.png'],

  // 仿惡魔角（16 色）
  ['style_demon_corner_white', '仿惡魔角（白色）', '/textures/item/style/demon_corner/white.png'],
  ['style_demon_corner_light_gray', '仿惡魔角（淺灰色）', '/textures/item/style/demon_corner/light_gray.png'],
  ['style_demon_corner_gray', '仿惡魔角（灰色）', '/textures/item/style/demon_corner/gray.png'],
  ['style_demon_corner_black', '仿惡魔角（黑色）', '/textures/item/style/demon_corner/black.png'],
  ['style_demon_corner_brown', '仿惡魔角（棕色）', '/textures/item/style/demon_corner/brown.png'],
  ['style_demon_corner_red', '仿惡魔角（紅色）', '/textures/item/style/demon_corner/red.png'],
  ['style_demon_corner_orange', '仿惡魔角（橙色）', '/textures/item/style/demon_corner/orange.png'],
  ['style_demon_corner_yellow', '仿惡魔角（黃色）', '/textures/item/style/demon_corner/yellow.png'],
  ['style_demon_corner_lime', '仿惡魔角（淺綠色）', '/textures/item/style/demon_corner/lime.png'],
  ['style_demon_corner_green', '仿惡魔角（綠色）', '/textures/item/style/demon_corner/green.png'],
  ['style_demon_corner_cyan', '仿惡魔角（青色）', '/textures/item/style/demon_corner/cyan.png'],
  ['style_demon_corner_light_blue', '仿惡魔角（淺藍色）', '/textures/item/style/demon_corner/light_blue.png'],
  ['style_demon_corner_blue', '仿惡魔角（藍色）', '/textures/item/style/demon_corner/blue.png'],
  ['style_demon_corner_purple', '仿惡魔角（紫色）', '/textures/item/style/demon_corner/purple.png'],
  ['style_demon_corner_magenta', '仿惡魔角（洋紅色）', '/textures/item/style/demon_corner/magenta.png'],
  ['style_demon_corner_pink', '仿惡魔角（粉紅色）', '/textures/item/style/demon_corner/pink.png'],

  // 仿兔耳（16 色）
  ['style_rabbit_ear_white', '仿兔耳（白色）', '/textures/item/style/rabbit_ear/white.png'],
  ['style_rabbit_ear_light_gray', '仿兔耳（淺灰色）', '/textures/item/style/rabbit_ear/light_gray.png'],
  ['style_rabbit_ear_gray', '仿兔耳（灰色）', '/textures/item/style/rabbit_ear/gray.png'],
  ['style_rabbit_ear_black', '仿兔耳（黑色）', '/textures/item/style/rabbit_ear/black.png'],
  ['style_rabbit_ear_brown', '仿兔耳（棕色）', '/textures/item/style/rabbit_ear/brown.png'],
  ['style_rabbit_ear_red', '仿兔耳（紅色）', '/textures/item/style/rabbit_ear/red.png'],
  ['style_rabbit_ear_orange', '仿兔耳（橙色）', '/textures/item/style/rabbit_ear/orange.png'],
  ['style_rabbit_ear_yellow', '仿兔耳（黃色）', '/textures/item/style/rabbit_ear/yellow.png'],
  ['style_rabbit_ear_lime', '仿兔耳（淺綠色）', '/textures/item/style/rabbit_ear/lime.png'],
  ['style_rabbit_ear_green', '仿兔耳（綠色）', '/textures/item/style/rabbit_ear/green.png'],
  ['style_rabbit_ear_cyan', '仿兔耳（青色）', '/textures/item/style/rabbit_ear/cyan.png'],
  ['style_rabbit_ear_light_blue', '仿兔耳（淺藍色）', '/textures/item/style/rabbit_ear/light_blue.png'],
  ['style_rabbit_ear_blue', '仿兔耳（藍色）', '/textures/item/style/rabbit_ear/blue.png'],
  ['style_rabbit_ear_purple', '仿兔耳（紫色）', '/textures/item/style/rabbit_ear/purple.png'],
  ['style_rabbit_ear_magenta', '仿兔耳（洋紅色）', '/textures/item/style/rabbit_ear/magenta.png'],
  ['style_rabbit_ear_pink', '仿兔耳（粉紅色）', '/textures/item/style/rabbit_ear/pink.png']
]

const coinHeadgearPrizes: RafflePrizeItem[] = COIN_HEADGEAR_SEEDS.map(([id, rawName, icon]) =>
  createRafflePrize(id, '&f', rawName, icon, '1.20%')
)

export const COIN_RAFFLE_ITEMS: RafflePrizeItem[] = [...coinAccessoryPrizes, ...coinHeadgearPrizes]

export const COIN_RAFFLE_PAGES: RafflePrizeItem[][] = paginateItems(COIN_RAFFLE_ITEMS)

// ============================================================================
// 抽獎轉輪預覽槽位
// ============================================================================

function pickPreviewItems(pool: RafflePrizeItem[], ids: string[]): RafflePrizeItem[] {
  const byId = new Map(pool.map((item) => [item.id, item]))
  return ids.map((id) => byId.get(id)).filter((item): item is RafflePrizeItem => Boolean(item))
}

export const DIAMOND_REEL_PREVIEW_ITEMS: RafflePrizeItem[] = pickPreviewItems(DIAMOND_RAFFLE_ITEMS, [
  'plush_system_cat',
  'nekodragon_feed',
  'plush_ender_dragon',
  'plush_allay',
  'plush_witch',
  'plush_slime',
  'plush_villager',
  'plush_bat'
])

export const COIN_REEL_PREVIEW_ITEMS: RafflePrizeItem[] = pickPreviewItems(COIN_RAFFLE_ITEMS, [
  'style_demon_corner_red',
  'style_cat_ear_purple',
  'style_rabbit_ear_cyan',
  'style_cat_ear_white',
  'style_angel_circle_yellow',
  'style_angel_circle_lime',
  'style_angel_circle_cyan',
  'style_meow_mallet'
])
