import {
  COIN_RAFFLE_ITEMS,
  COIN_REEL_PREVIEW_ITEMS,
  DIAMOND_RAFFLE_ITEMS,
  DIAMOND_REEL_PREVIEW_ITEMS,
  type RafflePoolId,
  type RafflePrizeItem
} from '../data/raffleData'
import {
  EXTRA_HOP_CHANCE,
  MULTI_CLAIM_INTERVAL_MS,
  RESULT_REVEAL_DELAY_MS,
  buildReelSpinSchedule,
  buildReelStrip,
  type ReelSpinSchedule
} from './reelSpin'

export { EXTRA_HOP_CHANCE, MULTI_CLAIM_INTERVAL_MS, RESULT_REVEAL_DELAY_MS }

export type DiamondDrawMode = 'diamond' | 'block'

export type DiamondTier = 'mythic' | 'legendary' | 'rare' | 'common'
export type CoinTier = 'coin-legendary' | 'coin-rare' | 'coin-common'
export type RaffleTier = DiamondTier | CoinTier

export interface RafflePoolEntry {
  item: RafflePrizeItem
  tier: RaffleTier
  tierRank: number
  weight: number
}

export interface RaffleSpinPlan extends ReelSpinSchedule {
  pool: RafflePoolId
  outcomes: RafflePoolEntry[]
  headlineOutcome: RafflePoolEntry
  strip: RafflePrizeItem[]
}

export const DIAMOND_DRAW_COST = 64
export const DIAMOND_BLOCK_COST = 64
export const DIAMOND_BLOCK_DRAW_COUNT = 9
export const COIN_DRAW_COST = 50
export const COIN_PITY_THRESHOLD = 400
export const AUTO_LOOP_DELAY_MS = 1200
export const AUTO_LOOP_SKIP_DELAY_MS = 260

export const TIER_LABELS: Record<RaffleTier, string> = {
  mythic: '頂級',
  legendary: '傳說',
  rare: '稀有玩偶',
  common: '一般玩偶',
  'coin-legendary': '傳說',
  'coin-rare': '稀有',
  'coin-common': '普通'
}

export function getItemSubtitle(item: RafflePrizeItem): string | null {
  const newlineIdx = item.name.indexOf('\n')
  if (newlineIdx === -1) return null
  const subtitle = item.name.slice(newlineIdx + 1).replace(/^&7/, '').trim()
  return subtitle || null
}

function buildDiamondPoolEntries(): RafflePoolEntry[] {
  const legendaryPlushItems = DIAMOND_RAFFLE_ITEMS.filter(
    (item) => item.id.startsWith('plush_') && item.name.startsWith('&b')
  )
  const rareItems = DIAMOND_RAFFLE_ITEMS.filter((item) => item.name.startsWith('&e'))
  const commonItems = DIAMOND_RAFFLE_ITEMS.filter((item) => item.name.startsWith('&f'))

  const legendaryPlushWeight = legendaryPlushItems.length > 0 ? 0.01 / legendaryPlushItems.length : 0
  const rareWeight = rareItems.length > 0 ? 0.09 / rareItems.length : 0
  const commonWeight = commonItems.length > 0 ? 0.8724 / commonItems.length : 0

  return DIAMOND_RAFFLE_ITEMS.map((item) => {
    if (item.id === 'plush_system_cat') {
      return { item, tier: 'mythic', tierRank: 0, weight: 0.0001 }
    }
    if (item.id === 'nekodragon_feed') {
      return { item, tier: 'mythic', tierRank: 1, weight: 0.005 }
    }
    if (item.id === 'key_mythic') {
      return { item, tier: 'mythic', tierRank: 1, weight: 0.0025 }
    }
    if (item.id === 'key_legendary') {
      return { item, tier: 'legendary', tierRank: 2, weight: 0.02 }
    }
    if (item.name.startsWith('&b')) {
      return { item, tier: 'legendary', tierRank: 2, weight: legendaryPlushWeight }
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
      return { item, tier: 'coin-legendary', tierRank: 0, weight: 0.0001 }
    }
    if (item.id === 'style_angel_wings' || item.id === 'style_demon_wings') {
      return { item, tier: 'coin-legendary', tierRank: 0, weight: wingWeight }
    }
    if (item.id.startsWith('style_cat_digging_')) {
      return { item, tier: 'coin-legendary', tierRank: 0, weight: diggingWeight }
    }
    if (item.id.startsWith('style_shields_')) {
      return { item, tier: 'coin-rare', tierRank: 1, weight: shieldWeight }
    }
    if (!item.name.startsWith('&f')) {
      const raw = styleRawWeights.get(item.id) ?? 0.04
      const weight = styleRawSum > 0 ? (raw / styleRawSum) * 0.035 : 0
      return { item, tier: 'coin-legendary', tierRank: 0, weight }
    }
    return { item, tier: 'coin-common', tierRank: 2, weight: headgearWeight }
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
  const schedule = buildReelSpinSchedule(drawCount, rng)
  const strip = buildReelStrip(
    schedule,
    drawCount,
    outcomes.map((entry) => entry.item),
    () => rollRaffleOutcome(pool, rng).item
  )

  return {
    ...schedule,
    pool,
    outcomes,
    headlineOutcome,
    strip
  }
}
