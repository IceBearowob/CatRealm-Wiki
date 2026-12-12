import {
  COIN_RAFFLE_ITEMS,
  COIN_REEL_PREVIEW_ITEMS,
  DIAMOND_RAFFLE_ITEMS,
  DIAMOND_REEL_PREVIEW_ITEMS,
  type RafflePoolId,
  type RafflePrizeItem
} from '../data/raffleData'

export type DiamondDrawMode = 'diamond' | 'block'

export type DiamondTier = 'mythic' | 'legendary' | 'rare' | 'common'
export type CoinTier = 'jackpot' | 'special' | 'style' | 'headgear'
export type RaffleTier = DiamondTier | CoinTier

export interface RafflePoolEntry {
  item: RafflePrizeItem
  tier: RaffleTier
  tierRank: number
  weight: number
}

export interface RaffleSpinPlan {
  pool: RafflePoolId
  outcomes: RafflePoolEntry[]
  headlineOutcome: RafflePoolEntry
  strip: RafflePrizeItem[]
  finalHeadIndex: number
  stepDelaysMs: number[]
  hasExtraHop: boolean
  extraHopPauseMs: number
  totalDurationMs: number
  resultDelayMs: number
}

export const DIAMOND_DRAW_COST = 64
export const DIAMOND_BLOCK_COST = 64
export const DIAMOND_BLOCK_DRAW_COUNT = 9
export const COIN_DRAW_COST = 50
export const COIN_PITY_THRESHOLD = 400
export const EXTRA_HOP_CHANCE = 0.35
export const RESULT_REVEAL_DELAY_MS = 280
export const AUTO_LOOP_DELAY_MS = 1200
export const AUTO_LOOP_SKIP_DELAY_MS = 260

export const TIER_LABELS: Record<RaffleTier, string> = {
  mythic: '粉紅特獎',
  legendary: '傳說玩偶',
  rare: '稀有玩偶',
  common: '一般玩偶',
  jackpot: '頭獎',
  special: '極稀有造型',
  style: '自訂造型',
  headgear: '仿系列頭飾'
}

export function getItemSubtitle(item: RafflePrizeItem): string | null {
  const newlineIdx = item.name.indexOf('\n')
  if (newlineIdx === -1) return null
  const subtitle = item.name.slice(newlineIdx + 1).replace(/^&7/, '').trim()
  return subtitle || null
}

function buildDiamondPoolEntries(): RafflePoolEntry[] {
  const legendaryItems = DIAMOND_RAFFLE_ITEMS.filter((item) => item.name.startsWith('&b'))
  const rareItems = DIAMOND_RAFFLE_ITEMS.filter((item) => item.name.startsWith('&e'))
  const commonItems = DIAMOND_RAFFLE_ITEMS.filter((item) => item.name.startsWith('&f'))

  const legendaryWeight = legendaryItems.length > 0 ? 0.01 / legendaryItems.length : 0
  const rareWeight = rareItems.length > 0 ? 0.09 / rareItems.length : 0
  const commonWeight = commonItems.length > 0 ? 0.8949 / commonItems.length : 0

  return DIAMOND_RAFFLE_ITEMS.map((item) => {
    if (item.id === 'plush_system_cat') {
      return { item, tier: 'mythic', tierRank: 0, weight: 0.0001 }
    }
    if (item.id === 'nekodragon_feed') {
      return { item, tier: 'mythic', tierRank: 1, weight: 0.005 }
    }
    if (item.name.startsWith('&b')) {
      return { item, tier: 'legendary', tierRank: 2, weight: legendaryWeight }
    }
    if (item.name.startsWith('&e')) {
      return { item, tier: 'rare', tierRank: 3, weight: rareWeight }
    }
    return { item, tier: 'common', tierRank: 4, weight: commonWeight }
  })
}

function isCoinSpecialItem(item: RafflePrizeItem): boolean {
  return (
    item.id === 'style_angel_wings' ||
    item.id === 'style_demon_wings' ||
    item.id.startsWith('style_cat_digging_') ||
    item.id.startsWith('style_shields_')
  )
}

function buildCoinPoolEntries(): RafflePoolEntry[] {
  const wingsItems = COIN_RAFFLE_ITEMS.filter(
    (item) => item.id === 'style_angel_wings' || item.id === 'style_demon_wings'
  )
  const diggingItems = COIN_RAFFLE_ITEMS.filter((item) => item.id.startsWith('style_cat_digging_'))
  const shieldItems = COIN_RAFFLE_ITEMS.filter((item) => item.id.startsWith('style_shields_'))
  const styleItems = COIN_RAFFLE_ITEMS.filter(
    (item) =>
      !item.name.startsWith('&f') &&
      item.id !== 'style_meow_mallet' &&
      !isCoinSpecialItem(item)
  )
  const headgearItems = COIN_RAFFLE_ITEMS.filter((item) => item.name.startsWith('&f'))

  const wingWeight = wingsItems.length > 0 ? 0.0049 / 4 : 0
  const diggingWeight = diggingItems.length > 0 ? (0.0049 / 4) / diggingItems.length : 0
  const shieldWeight = shieldItems.length > 0 ? (0.0049 / 4) / shieldItems.length : 0

  const styleRawWeights = new Map<string, number>()
  let styleRawSum = 0
  for (const item of styleItems) {
    const parsed = Number.parseFloat(item.rate)
    const raw = Number.isFinite(parsed) && parsed > 0 ? parsed : 0.04
    styleRawWeights.set(item.id, raw)
    styleRawSum += raw
  }

  const headgearWeight = headgearItems.length > 0 ? 0.96 / headgearItems.length : 0

  return COIN_RAFFLE_ITEMS.map((item) => {
    if (item.id === 'style_meow_mallet') {
      return { item, tier: 'jackpot', tierRank: 0, weight: 0.0001 }
    }
    if (item.id === 'style_angel_wings' || item.id === 'style_demon_wings') {
      return { item, tier: 'special', tierRank: 1, weight: wingWeight }
    }
    if (item.id.startsWith('style_cat_digging_')) {
      return { item, tier: 'special', tierRank: 1, weight: diggingWeight }
    }
    if (item.id.startsWith('style_shields_')) {
      return { item, tier: 'special', tierRank: 1, weight: shieldWeight }
    }
    if (!item.name.startsWith('&f')) {
      const raw = styleRawWeights.get(item.id) ?? 0.04
      const weight = styleRawSum > 0 ? (raw / styleRawSum) * 0.035 : 0
      return { item, tier: 'style', tierRank: 2, weight }
    }
    return { item, tier: 'headgear', tierRank: 3, weight: headgearWeight }
  })
}

export const DIAMOND_POOL_ENTRIES: readonly RafflePoolEntry[] = buildDiamondPoolEntries()
export const COIN_POOL_ENTRIES: readonly RafflePoolEntry[] = buildCoinPoolEntries()

const DIAMOND_ENTRY_BY_ID = new Map(DIAMOND_POOL_ENTRIES.map((entry) => [entry.item.id, entry]))
const COIN_ENTRY_BY_ID = new Map(COIN_POOL_ENTRIES.map((entry) => [entry.item.id, entry]))

export function getPoolEntries(pool: RafflePoolId): readonly RafflePoolEntry[] {
  return pool === 'diamond' ? DIAMOND_POOL_ENTRIES : COIN_POOL_ENTRIES
}

export function getPoolEntryById(pool: RafflePoolId, id: string): RafflePoolEntry | undefined {
  return pool === 'diamond' ? DIAMOND_ENTRY_BY_ID.get(id) : COIN_ENTRY_BY_ID.get(id)
}

export function getIdleReelItems(pool: RafflePoolId): (RafflePrizeItem | null)[] {
  const preview = pool === 'diamond' ? DIAMOND_REEL_PREVIEW_ITEMS : COIN_REEL_PREVIEW_ITEMS
  return [
    preview[0] ?? null,
    preview[1] ?? null,
    preview[2] ?? null,
    preview[3] ?? null,
    null,
    preview[4] ?? null,
    preview[5] ?? null,
    preview[6] ?? null,
    preview[7] ?? null
  ]
}

function randomIntInclusive(min: number, max: number, rng: () => number): number {
  return min + Math.floor(rng() * (max - min + 1))
}

export function rollRaffleOutcome(
  pool: RafflePoolId,
  rng: () => number = Math.random
): RafflePoolEntry {
  const entries = getPoolEntries(pool)
  const roll = rng()
  let cumulative = 0
  for (const entry of entries) {
    cumulative += entry.weight
    if (roll < cumulative) {
      return entry
    }
  }
  return entries[entries.length - 1]
}

export function pickHeadlineOutcome(outcomes: readonly RafflePoolEntry[]): RafflePoolEntry {
  let best = outcomes[0]
  for (let i = 1; i < outcomes.length; i += 1) {
    const candidate = outcomes[i]
    if (
      candidate.tierRank < best.tierRank ||
      (candidate.tierRank === best.tierRank && candidate.weight < best.weight)
    ) {
      best = candidate
    }
  }
  return best
}

/**
 * 建構與領地抽選一致的隨機時長與尾段往後跳一格轉輪排程。
 */
export function buildRaffleSpinPlan(
  pool: RafflePoolId,
  drawCount: 1 | 9 = 1,
  rng: () => number = Math.random
): RaffleSpinPlan {
  const outcomes: RafflePoolEntry[] = []
  for (let i = 0; i < drawCount; i += 1) {
    outcomes.push(rollRaffleOutcome(pool, rng))
  }
  const headlineOutcome = pickHeadlineOutcome(outcomes)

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
  const strip: RafflePrizeItem[] = new Array(stripLength)
  for (let i = 0; i < stripLength; i += 1) {
    strip[i] = rollRaffleOutcome(pool, rng).item
  }

  if (drawCount === 1) {
    strip[finalHeadIndex + 4] = headlineOutcome.item
    if (hasExtraHop) {
      const fakeStopIdx = finalHeadIndex + 3
      let guard = 0
      while (strip[fakeStopIdx].id === headlineOutcome.item.id && guard < 24) {
        strip[fakeStopIdx] = rollRaffleOutcome(pool, rng).item
        guard += 1
      }
    }
  } else {
    const headlineIdx = outcomes.indexOf(headlineOutcome)
    const remainingItems = outcomes
      .filter((_, idx) => idx !== headlineIdx)
      .map((entry) => entry.item)
    const sideOffsets = [0, 1, 2, 3, 5, 6, 7, 8]

    strip[finalHeadIndex + 4] = headlineOutcome.item
    sideOffsets.forEach((offset, idx) => {
      if (remainingItems[idx]) {
        strip[finalHeadIndex + offset] = remainingItems[idx]
      }
    })

    if (hasExtraHop && strip[finalHeadIndex + 3].id === headlineOutcome.item.id) {
      for (const offset of sideOffsets) {
        if (offset === 3) continue
        if (strip[finalHeadIndex + offset].id !== headlineOutcome.item.id) {
          const temp = strip[finalHeadIndex + 3]
          strip[finalHeadIndex + 3] = strip[finalHeadIndex + offset]
          strip[finalHeadIndex + offset] = temp
          break
        }
      }
    }
  }

  return {
    pool,
    outcomes,
    headlineOutcome,
    strip,
    finalHeadIndex,
    stepDelaysMs,
    hasExtraHop,
    extraHopPauseMs,
    totalDurationMs: resultDelayMs,
    resultDelayMs
  }
}
