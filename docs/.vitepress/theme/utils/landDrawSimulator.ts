import {
  LAND_ODDS_PAGES,
  type LandOddsDimension,
  type LandOddsItem,
  type LandOddsKind
} from '../data/landOddsData'

export type LandIslandSize = 'medium' | 'large'

export interface LandDrawOutcome {
  item: LandOddsItem
  size: LandIslandSize
}

export interface LandSpinPlan {
  outcome: LandDrawOutcome
  strip: LandOddsItem[]
  finalHeadIndex: number
  stepDelaysMs: number[]
  hasExtraHop: boolean
  extraHopPauseMs: number
  totalDurationMs: number
  resultDelayMs: number
}

export const LAND_DRAW_COST = 1000
export const EXTRA_HOP_CHANCE = 0.35
export const RESULT_REVEAL_DELAY_MS = 280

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
  structure: '結構空島'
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

function randomIntInclusive(min: number, max: number, rng: () => number): number {
  return min + Math.floor(rng() * (max - min + 1))
}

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
 * 1. 維度與類型（主世界生態域 46% / 主世界結構 46% / 地獄結構 6% / 終界結構 2%）
 * 2. 尺寸（中型 80% / 大型 20%）
 * 3. 從對應資格池均勻抽選（中型自動排除僅能大型的綠林府邸）
 */
export function rollLandDrawOutcome(rng: () => number = Math.random): LandDrawOutcome {
  const groupRoll = rng()
  let groupPool: readonly LandOddsItem[]
  if (groupRoll < 0.46) {
    groupPool = OVERWORLD_BIOME_ITEMS
  } else if (groupRoll < 0.92) {
    groupPool = OVERWORLD_STRUCTURE_ITEMS
  } else if (groupRoll < 0.98) {
    groupPool = NETHER_STRUCTURE_ITEMS
  } else {
    groupPool = END_STRUCTURE_ITEMS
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

  const fastSteps = randomIntInclusive(20, 50, rng)
  const decelSteps = randomIntInclusive(9, 13, rng)
  const decelEndIntervalMs = randomIntInclusive(360, 460, rng)
  const hasExtraHop = rng() < EXTRA_HOP_CHANCE
  const extraHopPauseMs = hasExtraHop ? randomIntInclusive(580, 780, rng) : 0

  const intervalsMs: number[] = []
  for (let i = 0; i < fastSteps; i += 1) {
    intervalsMs.push(50)
  }

  for (let i = 0; i < decelSteps; i += 1) {
    const progress = decelSteps > 1 ? i / (decelSteps - 1) : 1
    const eased = Math.pow(progress, 2.2)
    const interval = Math.round(65 + (decelEndIntervalMs - 65) * eased)
    intervalsMs.push(interval)
  }

  if (hasExtraHop) {
    intervalsMs.push(extraHopPauseMs)
  }

  const stepDelaysMs: number[] = []
  let elapsed = 0
  for (const interval of intervalsMs) {
    elapsed += interval
    stepDelaysMs.push(elapsed)
  }

  const finalHeadIndex = stepDelaysMs.length
  const resultDelayMs = elapsed + RESULT_REVEAL_DELAY_MS

  const stripLength = finalHeadIndex + 9
  const strip: LandOddsItem[] = new Array(stripLength)
  for (let i = 0; i < stripLength; i += 1) {
    strip[i] = rollLandDrawOutcome(rng).item
  }

  strip[finalHeadIndex + 4] = outcome.item

  if (hasExtraHop) {
    const fakeStopIdx = finalHeadIndex + 3
    let guard = 0
    while (strip[fakeStopIdx].id === outcome.item.id && guard < 24) {
      strip[fakeStopIdx] = rollLandDrawOutcome(rng).item
      guard += 1
    }
  }

  return {
    outcome,
    strip,
    finalHeadIndex,
    stepDelaysMs,
    hasExtraHop,
    extraHopPauseMs,
    totalDurationMs: resultDelayMs,
    resultDelayMs
  }
}
