import { onMounted, onUnmounted, ref, type Ref } from 'vue'

/**
 * 僅在客戶端掛載後定時更新目前時間戳（SSR 階段維持 null 以避免 hydration mismatch）
 */
export function useNow(intervalMs = 30_000): Ref<number | null> {
  const nowMs = ref<number | null>(null)
  let timerId: number | undefined

  onMounted(() => {
    nowMs.value = Date.now()
    timerId = window.setInterval(() => {
      nowMs.value = Date.now()
    }, intervalMs)
  })

  onUnmounted(() => {
    if (timerId !== undefined) {
      window.clearInterval(timerId)
    }
  })

  return nowMs
}

/**
 * 將剩餘毫秒格式化為「{prefix} X 天 Y 小時」／「X 小時 Y 分」／「Y 分」
 */
export function formatCountdown(diffMs: number, prefix: string): string {
  const safeMs = Math.max(0, diffMs)
  const totalMinutes = Math.floor(safeMs / 60_000)
  const days = Math.floor(totalMinutes / (60 * 24))
  const hours = Math.floor((totalMinutes % (60 * 24)) / 60)
  const minutes = totalMinutes % 60
  if (days > 0) return `${prefix} ${days} 天 ${hours} 小時`
  if (hours > 0) return `${prefix} ${hours} 小時 ${minutes} 分`
  return `${prefix} ${minutes} 分`
}
