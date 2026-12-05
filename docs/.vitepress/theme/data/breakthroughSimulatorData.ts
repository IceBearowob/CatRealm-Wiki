import type { FieldGuideItem } from './types'
import { breakthroughPage1, breakthroughPage2 } from './breakthroughData'

export interface BtSimPlate {
  id: string
  guide: FieldGuideItem
  silhouette: string
}

export interface BtSimGear {
  id: string
  name: string
  icon: string
  plateId: string
  kind: string
  silhouette: string
}

export interface BtSimStone {
  id: string
  guide: FieldGuideItem
  maxLevel: number
  baseChance: number
  finalChance: number
  baseDiamonds: number
  diamondMult: number | null
  baseLevels: number
  levelMult: number | null
  chanceOverrides?: readonly number[]
}

const ALL_GUIDE_ITEMS: FieldGuideItem[] = [...breakthroughPage1, ...breakthroughPage2]

function findGuide(id: string): FieldGuideItem {
  const found = ALL_GUIDE_ITEMS.find((item) => item.id === id)
  if (!found) throw new Error(`[breakthroughSimulatorData] 找不到突破圖鑑條目: ${id}`)
  return found
}

/** 精煉板（17 種，順序同突破圖鑑） */
export const BT_SIM_PLATES: BtSimPlate[] = [
  { id: 'plate_pickaxe', guide: findGuide('plate_pickaxe'), silhouette: '/textures/item/menu/enchant_breakthrough/plate/pickaxe.png' },
  { id: 'plate_axe', guide: findGuide('plate_axe'), silhouette: '/textures/item/menu/enchant_breakthrough/plate/axe.png' },
  { id: 'plate_shovel', guide: findGuide('plate_shovel'), silhouette: '/textures/item/menu/enchant_breakthrough/plate/shovel.png' },
  { id: 'plate_hoe', guide: findGuide('plate_hoe'), silhouette: '/textures/item/menu/enchant_breakthrough/plate/hoe.png' },
  { id: 'plate_tool', guide: findGuide('plate_tool'), silhouette: '/textures/item/menu/enchant_breakthrough/plate/tool.png' },
  { id: 'plate_sword', guide: findGuide('plate_sword'), silhouette: '/textures/item/menu/enchant_breakthrough/plate/sword.png' },
  { id: 'plate_spear', guide: findGuide('plate_spear'), silhouette: '/textures/item/menu/enchant_breakthrough/plate/spear.png' },
  { id: 'plate_mace', guide: findGuide('plate_mace'), silhouette: '/textures/item/menu/enchant_breakthrough/plate/mace.png' },
  { id: 'plate_bow', guide: findGuide('plate_bow'), silhouette: '/textures/item/menu/enchant_breakthrough/plate/bow.png' },
  { id: 'plate_crossbow', guide: findGuide('plate_crossbow'), silhouette: '/textures/item/menu/enchant_breakthrough/plate/crossbow.png' },
  { id: 'plate_trident', guide: findGuide('plate_trident'), silhouette: '/textures/item/menu/enchant_breakthrough/plate/trident.png' },
  { id: 'plate_helmet', guide: findGuide('plate_helmet'), silhouette: '/textures/item/menu/enchant_breakthrough/plate/helmet.png' },
  { id: 'plate_chestplate', guide: findGuide('plate_chestplate'), silhouette: '/textures/item/menu/enchant_breakthrough/plate/chestplate.png' },
  { id: 'plate_leggings', guide: findGuide('plate_leggings'), silhouette: '/textures/item/menu/enchant_breakthrough/plate/leggings.png' },
  { id: 'plate_boots', guide: findGuide('plate_boots'), silhouette: '/textures/item/menu/enchant_breakthrough/plate/boots.png' },
  { id: 'plate_elytra', guide: findGuide('plate_elytra'), silhouette: '/textures/item/menu/enchant_breakthrough/plate/elytra.png' },
  { id: 'plate_shield', guide: findGuide('plate_shield'), silhouette: '/textures/item/menu/enchant_breakthrough/plate/shield.png' }
]

/** 物品（21 件）：有材質等級者以獄髓裝備代表，kind 對應圖鑑「可突破」的裝備名稱 */
export const BT_SIM_GEARS: BtSimGear[] = [
  { id: 'netherite_pickaxe', name: '獄髓鎬', icon: '/textures/item/netherite_pickaxe.png', plateId: 'plate_pickaxe', kind: '鎬', silhouette: '/textures/item/menu/enchant_breakthrough/tool/pickaxe.png' },
  { id: 'netherite_axe', name: '獄髓斧', icon: '/textures/item/netherite_axe.png', plateId: 'plate_axe', kind: '斧', silhouette: '/textures/item/menu/enchant_breakthrough/tool/axe.png' },
  { id: 'netherite_shovel', name: '獄髓鏟', icon: '/textures/item/netherite_shovel.png', plateId: 'plate_shovel', kind: '鏟', silhouette: '/textures/item/menu/enchant_breakthrough/tool/shovel.png' },
  { id: 'netherite_hoe', name: '獄髓鋤', icon: '/textures/item/netherite_hoe.png', plateId: 'plate_hoe', kind: '鋤', silhouette: '/textures/item/menu/enchant_breakthrough/tool/hoe.png' },
  { id: 'shears', name: '剪刀', icon: '/textures/item/shears.png', plateId: 'plate_tool', kind: '剪刀', silhouette: '/textures/item/menu/enchant_breakthrough/tool/shears.png' },
  { id: 'fishing_rod', name: '釣竿', icon: '/textures/item/fishing_rod.png', plateId: 'plate_tool', kind: '釣竿', silhouette: '/textures/item/menu/enchant_breakthrough/tool/fishing_rod.png' },
  { id: 'flint_and_steel', name: '打火石', icon: '/textures/item/flint_and_steel.png', plateId: 'plate_tool', kind: '打火石', silhouette: '/textures/item/menu/enchant_breakthrough/tool/flint_and_steel.png' },
  { id: 'brush', name: '刷子', icon: '/textures/item/brush.png', plateId: 'plate_tool', kind: '刷子', silhouette: '/textures/item/menu/enchant_breakthrough/tool/brush.png' },
  { id: 'netherite_sword', name: '獄髓劍', icon: '/textures/item/netherite_sword.png', plateId: 'plate_sword', kind: '劍', silhouette: '/textures/item/menu/enchant_breakthrough/tool/sword.png' },
  { id: 'netherite_spear', name: '獄髓矛', icon: '/textures/item/netherite_spear.png', plateId: 'plate_spear', kind: '矛', silhouette: '/textures/item/menu/enchant_breakthrough/tool/spear.png' },
  { id: 'mace', name: '重錘', icon: '/textures/item/mace.png', plateId: 'plate_mace', kind: '重錘', silhouette: '/textures/item/menu/enchant_breakthrough/tool/mace.png' },
  { id: 'bow', name: '弓', icon: '/textures/item/bow.png', plateId: 'plate_bow', kind: '弓', silhouette: '/textures/item/menu/enchant_breakthrough/tool/bow.png' },
  { id: 'crossbow', name: '弩', icon: '/textures/item/crossbow_standby.png', plateId: 'plate_crossbow', kind: '弩', silhouette: '/textures/item/menu/enchant_breakthrough/tool/crossbow.png' },
  { id: 'trident', name: '三叉戟', icon: '/textures/item/trident.png', plateId: 'plate_trident', kind: '三叉戟', silhouette: '/textures/item/menu/enchant_breakthrough/tool/trident.png' },
  { id: 'netherite_helmet', name: '獄髓頭盔', icon: '/textures/item/netherite_helmet.png', plateId: 'plate_helmet', kind: '頭盔', silhouette: '/textures/item/menu/enchant_breakthrough/tool/helmet.png' },
  { id: 'turtle_helmet', name: '海龜殼', icon: '/textures/item/turtle_helmet.png', plateId: 'plate_helmet', kind: '頭盔', silhouette: '/textures/item/menu/enchant_breakthrough/tool/helmet.png' },
  { id: 'netherite_chestplate', name: '獄髓胸甲', icon: '/textures/item/netherite_chestplate.png', plateId: 'plate_chestplate', kind: '胸甲', silhouette: '/textures/item/menu/enchant_breakthrough/tool/chestplate.png' },
  { id: 'netherite_leggings', name: '獄髓護腿', icon: '/textures/item/netherite_leggings.png', plateId: 'plate_leggings', kind: '護腿', silhouette: '/textures/item/menu/enchant_breakthrough/tool/leggings.png' },
  { id: 'netherite_boots', name: '獄髓靴子', icon: '/textures/item/netherite_boots.png', plateId: 'plate_boots', kind: '靴子', silhouette: '/textures/item/menu/enchant_breakthrough/tool/boots.png' },
  { id: 'elytra', name: '鞘翅', icon: '/textures/item/elytra.png', plateId: 'plate_elytra', kind: '鞘翅', silhouette: '/textures/item/menu/enchant_breakthrough/tool/elytra.png' },
  { id: 'shield', name: '盾牌', icon: '/textures/item/shield.png', plateId: 'plate_shield', kind: '盾牌', silhouette: '/textures/item/menu/enchant_breakthrough/tool/shield.png' }
]

// [key, maxLevel, baseChance, finalChance, baseDiamonds, diamondMult, baseLevels, levelMult, chanceOverrides?]
type StoneSeed = readonly [string, number, number, number, number, number | null, number, number | null, (readonly number[])?]

const STONE_SEEDS: ReadonlyArray<StoneSeed> = [
  ['overclocking', 5, 65, 6, 96, 2.1, 6, 1.7],
  ['ore_refining', 1, 60, 60, 256, null, 15, null],
  ['critical_chance', 4, 70, 15, 64, 2.1, 5, 1.6],
  ['bloodsucking', 4, 70, 15, 48, 2.1, 5, 1.6],
  ['wisdom', 5, 75, 15, 48, 1.9, 3, 1.6],
  ['frozen', 3, 75, 30, 48, 1.9, 4, 1.5],
  ['miniaturize', 1, 75, 75, 96, null, 6, null],
  ['giganticize', 2, 75, 40, 64, 2.0, 5, 1.6],
  ['sacrifice_experience', 1, 80, 80, 64, null, 5, null],
  ['knockback_resistance', 2, 80, 45, 40, 2.0, 4, 1.5],
  ['delicacy', 3, 85, 45, 24, 1.8, 3, 1.4],
  ['action_sound_kizuna_akari', 1, 80, 80, 128, null, 5, null],
  ['action_sound_yuzuki_yukari', 1, 80, 80, 128, null, 5, null],
  ['action_sound_kotonoha_akane', 1, 80, 80, 128, null, 5, null],
  ['action_sound_kotonoha_aoi', 1, 80, 80, 128, null, 5, null],
  ['healthy', 3, 70, 25, 64, 2.0, 5, 1.6],
  ['stubborn', 4, 75, 25, 40, 1.9, 4, 1.5],
  ['fragile', 3, 60, 15, 160, 2.2, 8, 1.7],
  ['steady_sneak', 3, 80, 35, 32, 1.8, 3, 1.5],
  ['light_speed', 3, 70, 20, 96, 2.0, 6, 1.6],
  ['multi_jump', 5, 70, 10, 64, 2.1, 5, 1.6, [70, 45, 28, 17, 10]],
  ['nimble', 3, 85, 50, 32, 1.7, 3, 1.4],
  ['gale', 3, 85, 50, 32, 1.7, 3, 1.4],
  ['wind_blast', 5, 80, 20, 32, 1.9, 4, 1.5],
  ['auto_repair', 3, 55, 8, 256, 2.4, 12, 1.9],
  ['break_recovery', 1, 90, 90, 96, null, 5, null],
  ['eternal', 1, 35, 35, 1024, null, 40, null],
  ['infinite_durability', 1, 5, 5, 4096, null, 100, null]
]

/** 突破石（28 顆，數值取自 docs/mechanics/breakthrough.md 的數值總表） */
export const BT_SIM_STONES: BtSimStone[] = STONE_SEEDS.map(
  ([key, maxLevel, baseChance, finalChance, baseDiamonds, diamondMult, baseLevels, levelMult, chanceOverrides]) => ({
    id: `stone_${key}`,
    guide: findGuide(`stone_${key}`),
    maxLevel,
    baseChance,
    finalChance,
    baseDiamonds,
    diamondMult,
    baseLevels,
    levelMult,
    ...(chanceOverrides ? { chanceOverrides } : {})
  })
)

export function getPlate(id: string | null): BtSimPlate | null {
  return BT_SIM_PLATES.find((p) => p.id === id) ?? null
}

export function getGear(id: string | null): BtSimGear | null {
  return BT_SIM_GEARS.find((g) => g.id === id) ?? null
}

export function getStone(id: string | null): BtSimStone | null {
  return BT_SIM_STONES.find((s) => s.id === id) ?? null
}

export function isStoneCompatible(stone: BtSimStone, gear: BtSimGear): boolean {
  const gearText = stone.guide.gear ?? ''
  if (gearText === '所有能突破的裝備') return true
  return gearText.split('、').includes(gear.kind)
}

export function gearsForPlate(plateId: string): BtSimGear[] {
  return BT_SIM_GEARS.filter((g) => g.plateId === plateId)
}

export function stonesForGear(gear: BtSimGear): BtSimStone[] {
  return BT_SIM_STONES.filter((s) => isStoneCompatible(s, gear))
}

export function stonesForPlate(plateId: string): BtSimStone[] {
  const gears = gearsForPlate(plateId)
  return BT_SIM_STONES.filter((s) => gears.some((g) => isStoneCompatible(s, g)))
}

export function gearsForStone(stone: BtSimStone): BtSimGear[] {
  return BT_SIM_GEARS.filter((g) => isStoneCompatible(stone, g))
}

export function platesForStone(stone: BtSimStone): BtSimPlate[] {
  const compatiblePlateIds = new Set(gearsForStone(stone).map((g) => g.plateId))
  return BT_SIM_PLATES.filter((p) => compatiblePlateIds.has(p.id))
}
