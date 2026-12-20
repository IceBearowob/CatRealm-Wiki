import {
  LAND_ODDS_PAGES,
  type LandOddsDimension,
  type LandOddsItem,
  type LandOddsKind
} from '../data/landOddsData'
import {
  EXTRA_HOP_CHANCE,
  RESULT_REVEAL_DELAY_MS,
  buildReelSpinSchedule,
  buildReelStrip,
  type ReelSpinSchedule
} from './reelSpin'

export { EXTRA_HOP_CHANCE, RESULT_REVEAL_DELAY_MS }

export type LandIslandSize = 'medium' | 'large'

export interface LandDrawOutcome {
  item: LandOddsItem
  size: LandIslandSize
}

export interface LandSpinPlan extends ReelSpinSchedule {
  outcome: LandDrawOutcome
  strip: LandOddsItem[]
}

export const LAND_DRAW_COST = 1000

export const ALL_LAND_ODDS_ITEMS: readonly LandOddsItem[] = LAND_ODDS_PAGES.flat()

export const LAND_ODDS_BY_ID: ReadonlyMap<string, LandOddsItem> = new Map(
  ALL_LAND_ODDS_ITEMS.map((item) => [item.id, item])
)

export const DEFAULT_IDLE_REEL_IDS: readonly (string | null)[] = [
  'ice_spikes',
  'swamp_hut',
  'ancient_city',
  'trail_ruins',
  null,
  'deep_dark',
  'sunflower_plains',
  'monument',
  'stronghold'
]

export const DIMENSION_LABELS: Record<LandOddsDimension, string> = {
  overworld: '主世界',
  nether: '地獄',
  end: '終界'
}

export const KIND_LABELS: Record<LandOddsKind, string> = {
  biome: '生態域空島',
  structure: '結構空島',
  mana: '魔力空島'
}

export const SIZE_LABELS: Record<LandIslandSize, string> = {
  medium: '中型島',
  large: '大型島'
}

export const SIZE_DIMENSIONS_TEXT: Record<LandIslandSize, string> = {
  medium: '最大約 80 × 112 × 80 格',
  large: '約 112 × 144 × 112 格'
}

const OVERWORLD_BIOME_ITEMS = ALL_LAND_ODDS_ITEMS.filter(
  (item) => item.dimension === 'overworld' && item.kind === 'biome'
)
const OVERWORLD_STRUCTURE_ITEMS = ALL_LAND_ODDS_ITEMS.filter(
  (item) => item.dimension === 'overworld' && item.kind === 'structure'
)
const NETHER_STRUCTURE_ITEMS = ALL_LAND_ODDS_ITEMS.filter(
  (item) => item.dimension === 'nether' && item.kind === 'structure'
)
const END_STRUCTURE_ITEMS = ALL_LAND_ODDS_ITEMS.filter(
  (item) => item.dimension === 'end' && item.kind === 'structure'
)
const MANA_ISLAND_ITEMS = ALL_LAND_ODDS_ITEMS.filter(
  (item) => item.kind === 'mana'
)

function pickRandomItem(pool: readonly LandOddsItem[], rng: () => number): LandOddsItem {
  const index = Math.min(pool.length - 1, Math.floor(rng() * pool.length))
  return pool[index]
}

export function getOutcomeSizeRate(item: LandOddsItem, size: LandIslandSize): string {
  if (size === 'medium') {
    return item.mediumRate ?? item.largeRate
  }
  return item.largeRate
}

/**
 * 依伺服器領地抽選機率三階段抽選：
 * 1. 維度與類型（主世界生態域 45.75% / 主世界結構 45.75% / 地獄結構 6% / 終界結構 2% / 主世界魔力空島 0.5%）
 * 2. 尺寸（中型 80% / 大型 20%）
 * 3. 從對應資格池均勻抽選（中型自動排除僅能大型的綠林府邸）
 */
export function rollLandDrawOutcome(rng: () => number = Math.random): LandDrawOutcome {
  const groupRoll = rng()
  let groupPool: readonly LandOddsItem[]
  if (groupRoll < 0.4575) {
    groupPool = OVERWORLD_BIOME_ITEMS
  } else if (groupRoll < 0.915) {
    groupPool = OVERWORLD_STRUCTURE_ITEMS
  } else if (groupRoll < 0.975) {
    groupPool = NETHER_STRUCTURE_ITEMS
  } else if (groupRoll < 0.995) {
    groupPool = END_STRUCTURE_ITEMS
  } else {
    groupPool = MANA_ISLAND_ITEMS
  }

  const size: LandIslandSize = rng() < 0.8 ? 'medium' : 'large'
  const eligiblePool =
    size === 'medium' ? groupPool.filter((item) => Boolean(item.mediumRate)) : groupPool
  const pool = eligiblePool.length > 0 ? eligiblePool : groupPool

  return {
    item: pickRandomItem(pool, rng),
    size
  }
}

/**
 * 建構隨機時長與尾段往後跳一格機制的轉輪排程。
 */
export function buildLandSpinPlan(rng: () => number = Math.random): LandSpinPlan {
  const outcome = rollLandDrawOutcome(rng)
  const schedule = buildReelSpinSchedule(1, rng)
  const strip = buildReelStrip(
    schedule,
    1,
    [outcome.item],
    () => rollLandDrawOutcome(rng).item
  )

  return {
    ...schedule,
    outcome,
    strip
  }
}
