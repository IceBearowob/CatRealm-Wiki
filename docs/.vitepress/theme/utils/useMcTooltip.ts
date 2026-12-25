import { computed, nextTick, onBeforeUnmount, onMounted, reactive, ref, watch } from 'vue'

export const MOBILE_MEDIA_QUERY = '(max-width: 768px), (hover: none), (pointer: coarse)'

export interface McTooltipState {
  visible: boolean
  x: number
  y: number
  placement: 'top' | 'bottom'
  title: string
  lore: string
}

export interface McTooltipElTarget {
  el: HTMLElement | null
}

export function useMcTooltip() {
  const tooltipRef = ref<HTMLElement | McTooltipElTarget | null>(null)
  const isCompactViewport = ref(false)
  const isTouchInteraction = ref(false)
  const isMobileView = computed(() => isCompactViewport.value || isTouchInteraction.value)
  const tooltip = reactive<McTooltipState>({
    visible: false,
    x: 0,
    y: 0,
    placement: 'top',
    title: '',
    lore: ''
  })

  let mediaQueryList: MediaQueryList | null = null
  let activeCallId = 0

  function hideTooltip() {
    activeCallId++
    tooltip.visible = false
  }

  watch(isMobileView, (mobile) => {
    if (mobile) {
      hideTooltip()
    }
  })

  function updateCompactViewport() {
    isCompactViewport.value = mediaQueryList?.matches ?? false
  }

  function onPointerDown(event: PointerEvent) {
    isTouchInteraction.value = event.pointerType !== 'mouse'
  }

  function onTouchStart() {
    isTouchInteraction.value = true
  }

  onMounted(() => {
    if (typeof window === 'undefined') return
    if (typeof window.matchMedia === 'function') {
      mediaQueryList = window.matchMedia(MOBILE_MEDIA_QUERY)
      updateCompactViewport()
      mediaQueryList.addEventListener('change', updateCompactViewport)
    }
    if (typeof PointerEvent !== 'undefined') {
      window.addEventListener('pointerdown', onPointerDown, { capture: true, passive: true })
    } else {
      window.addEventListener('touchstart', onTouchStart, { capture: true, passive: true })
    }
  })

  onBeforeUnmount(() => {
    mediaQueryList?.removeEventListener('change', updateCompactViewport)
    mediaQueryList = null
    if (typeof window !== 'undefined') {
      window.removeEventListener('pointerdown', onPointerDown, { capture: true })
      window.removeEventListener('touchstart', onTouchStart, { capture: true })
    }
  })

  async function showTooltip(event: MouseEvent, title: string, lore = '') {
    if (isMobileView.value) return

    const target = event.currentTarget as HTMLElement | null
    if (!target) return

    const callId = ++activeCallId
    const rect = target.getBoundingClientRect()

    tooltip.title = title
    tooltip.lore = lore

    await nextTick()

    if (callId !== activeCallId || typeof window === 'undefined') return
    const rawTip = tooltipRef.value
    const tipEl = rawTip instanceof HTMLElement ? rawTip : rawTip?.el ?? null
    if (!tipEl) return

    const tipRect = tipEl.getBoundingClientRect()
    const margin = 12
    const halfWidth = tipRect.width / 2
    const minX = margin + halfWidth
    const maxX = window.innerWidth - margin - halfWidth

    if (minX > maxX) {
      tooltip.x = window.innerWidth / 2
    } else {
      tooltip.x = Math.min(Math.max(rect.left + rect.width / 2, minX), maxX)
    }

    if (rect.top - 8 - tipRect.height < 68 && rect.bottom + 8 + tipRect.height <= window.innerHeight - margin) {
      tooltip.placement = 'bottom'
      tooltip.y = rect.bottom + 8
    } else {
      tooltip.placement = 'top'
      tooltip.y = rect.top - 8
    }

    tooltip.visible = true
  }

  return {
    tooltipRef,
    tooltip,
    isMobileView,
    showTooltip,
    hideTooltip
  }
}
