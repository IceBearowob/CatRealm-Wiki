import { onBeforeUnmount, ref } from 'vue'
import type { McAudioPlayer } from './mcAudio'
import { TICK_SOUND_PITCH, type ReelSpinSchedule } from './reelSpin'

export function useReelPlayback<P extends ReelSpinSchedule>(
  audioPlayer: McAudioPlayer<'tick' | 'result'>
) {
  const isDrawing = ref(false)
  const headIndex = ref(0)
  const multiClaimIndex = ref<number | null>(null)

  let drawTimers: number[] = []
  let activeFinalize: (() => void) | null = null

  function clearDrawTimers(): void {
    if (typeof window !== 'undefined') {
      for (const id of drawTimers) {
        window.clearTimeout(id)
      }
    }
    drawTimers = []
  }

  function finishWith(plan: P, onFinalize: (plan: P) => void): void {
    clearDrawTimers()
    isDrawing.value = false
    headIndex.value = plan.finalHeadIndex
    if (plan.claimDelaysMs.length > 1) {
      multiClaimIndex.value = plan.claimDelaysMs.length - 1
    }
    activeFinalize = null
    onFinalize(plan)
  }

  function playSpinPlan(
    plan: P,
    skipAnimation: boolean,
    onFinalize: (plan: P) => void
  ): void {
    clearDrawTimers()
    multiClaimIndex.value = null

    if (skipAnimation || typeof window === 'undefined') {
      finishWith(plan, onFinalize)
      return
    }

    isDrawing.value = true
    headIndex.value = 0
    activeFinalize = () => finishWith(plan, onFinalize)

    plan.stepDelaysMs.forEach((delayMs, idx) => {
      const stepNumber = idx + 1
      drawTimers.push(
        window.setTimeout(() => {
          if (!isDrawing.value) return
          headIndex.value = stepNumber
          audioPlayer.play('tick', TICK_SOUND_PITCH)
        }, delayMs)
      )
    })

    if (plan.claimDelaysMs.length > 1) {
      for (let claimIdx = 0; claimIdx < plan.claimDelaysMs.length - 1; claimIdx += 1) {
        drawTimers.push(
          window.setTimeout(() => {
            if (!isDrawing.value) return
            headIndex.value = plan.finalHeadIndex
            multiClaimIndex.value = claimIdx
            audioPlayer.play('result', 1.0)
          }, plan.claimDelaysMs[claimIdx])
        )
      }
      drawTimers.push(
        window.setTimeout(() => {
          if (!isDrawing.value) return
          finishWith(plan, onFinalize)
        }, plan.claimDelaysMs[plan.claimDelaysMs.length - 1])
      )
    } else {
      drawTimers.push(
        window.setTimeout(() => {
          if (!isDrawing.value) return
          finishWith(plan, onFinalize)
        }, plan.resultDelayMs)
      )
    }
  }

  function skipCurrent(): void {
    if (!isDrawing.value || !activeFinalize) return
    audioPlayer.stopAll()
    activeFinalize()
  }

  function resetPlayback(): void {
    clearDrawTimers()
    isDrawing.value = false
    headIndex.value = 0
    multiClaimIndex.value = null
    activeFinalize = null
  }

  onBeforeUnmount(() => {
    clearDrawTimers()
  })

  return {
    isDrawing,
    headIndex,
    multiClaimIndex,
    clearDrawTimers,
    playSpinPlan,
    skipCurrent,
    resetPlayback
  }
}
