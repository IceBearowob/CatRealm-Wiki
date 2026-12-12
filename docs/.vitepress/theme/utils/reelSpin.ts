export const EXTRA_HOP_CHANCE = 0.35
export const RESULT_REVEAL_DELAY_MS = 280
export const MULTI_CLAIM_INTERVAL_MS = 300
export const TICK_SOUND_PITCH = 1.0

export interface ReelSpinSchedule {
  finalHeadIndex: number
  stepDelaysMs: number[]
  claimDelaysMs: number[]
  hasExtraHop: boolean
  extraHopPauseMs: number
  totalDurationMs: number
  resultDelayMs: number
}

export function randomIntInclusive(min: number, max: number, rng: () => number): number {
  return min + Math.floor(rng() * (max - min + 1))
}

export function buildReelSpinSchedule(
  drawCount: number = 1,
  rng: () => number = Math.random
): ReelSpinSchedule {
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
  const firstResultDelayMs = elapsed + RESULT_REVEAL_DELAY_MS
  const claimDelaysMs =
    drawCount > 1
      ? Array.from({ length: drawCount }, (_, idx) => firstResultDelayMs + idx * MULTI_CLAIM_INTERVAL_MS)
      : []
  const resultDelayMs =
    claimDelaysMs.length > 0 ? claimDelaysMs[claimDelaysMs.length - 1] : firstResultDelayMs

  return {
    finalHeadIndex,
    stepDelaysMs,
    claimDelaysMs,
    hasExtraHop,
    extraHopPauseMs,
    totalDurationMs: resultDelayMs,
    resultDelayMs
  }
}

export function buildReelStrip<T extends { id: string }>(
  schedule: ReelSpinSchedule,
  drawCount: number,
  targetItems: readonly T[],
  sampleRandomItem: () => T
): T[] {
  const { finalHeadIndex, hasExtraHop } = schedule
  const stripLength = finalHeadIndex + drawCount + 8
  const strip: T[] = new Array(stripLength)
  for (let i = 0; i < stripLength; i += 1) {
    strip[i] = sampleRandomItem()
  }

  for (let offset = 0; offset < targetItems.length; offset += 1) {
    strip[finalHeadIndex + 4 + offset] = targetItems[offset]
  }

  if (hasExtraHop && targetItems.length > 0) {
    const fakeStopIdx = finalHeadIndex + 3
    let guard = 0
    while (strip[fakeStopIdx].id === targetItems[0].id && guard < 24) {
      strip[fakeStopIdx] = sampleRandomItem()
      guard += 1
    }
  }

  return strip
}
