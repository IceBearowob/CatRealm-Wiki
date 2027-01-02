export const REEL_GUI_WIDTH = 176
export const REEL_GUI_HEIGHT = 72

export const MC_GRID_ORIGIN_X = 7
export const MC_GRID_ORIGIN_Y = 23
export const MC_SLOT_SIZE = 18
export const MC_GRID_COLS = 9

export const SAMPLE_PLAYER_BADGE = '[copper_rank] &rSteve [online]'

export const REEL_PREVIEW_SLOT_XS = [7, 25, 43, 61, 97, 115, 133, 151] as const
export const REEL_SIM_SLOT_XS = [7, 25, 43, 61, 79, 97, 115, 133, 151] as const

export interface McGuiPreviewSlot {
  key?: string
  x: number
  y: number
  w?: number
  h?: number
  fullBleed?: boolean
  bgIcon?: string
  icon?: string
  /** 選填：放大並從左下角溢出顯示圖示（例如賽季限定武器）；不影響原本的格子點擊／懸停範圍 */
  iconScale?: number
  detailIcon?: string
  alt: string
  title?: string
  lore?: string
  link?: string
  anchor?: string
  actionLabel?: string
  disabled?: boolean
  noHighlight?: boolean
  onSelect?: () => void
  onToggle?: () => void
}

export interface McReelPreviewItem {
  icon: string
  rawName: string
  name: string
  lore: string
}

export function buildReelPreviewSlots(items: readonly McReelPreviewItem[]): McGuiPreviewSlot[] {
  return REEL_PREVIEW_SLOT_XS.flatMap((x, idx) => {
    const item = items[idx]
    if (!item) return []
    return [
      {
        key: `reel-${idx}`,
        x,
        y: 23,
        icon: item.icon,
        alt: item.rawName,
        title: item.name,
        lore: item.lore
      }
    ]
  })
}

export function gridSlotPos(
  idx: number,
  originX = MC_GRID_ORIGIN_X,
  originY = MC_GRID_ORIGIN_Y,
  cols = MC_GRID_COLS
): { x: number; y: number } {
  return {
    x: originX + (idx % cols) * MC_SLOT_SIZE,
    y: originY + Math.floor(idx / cols) * MC_SLOT_SIZE
  }
}

export function buildGridSlots(
  count: number,
  builder: (idx: number, pos: { x: number; y: number }) => McGuiPreviewSlot,
  startIdx = 0,
  originX = MC_GRID_ORIGIN_X,
  originY = MC_GRID_ORIGIN_Y,
  cols = MC_GRID_COLS
): McGuiPreviewSlot[] {
  return Array.from({ length: count }, (_, i) => {
    const idx = startIdx + i
    return builder(idx, gridSlotPos(idx, originX, originY, cols))
  })
}

export interface PageNavSlotsOptions {
  keyPrefix: string
  prevLabel: string
  nextLabel: string
  y?: number
  prevX?: number
  nextX?: number
  hasPrev?: boolean
  hasNext?: boolean
  disabledColor?: string
  prevLore?: string
  nextLore?: string
  onPrev?: () => void
  onNext?: () => void
}

export function buildPageNavSlots(opts: PageNavSlotsOptions): [McGuiPreviewSlot, McGuiPreviewSlot] {
  const {
    keyPrefix,
    prevLabel,
    nextLabel,
    y = 119,
    prevX = 115,
    nextX = 133,
    hasPrev = false,
    hasNext = false,
    disabledColor = '&8',
    prevLore,
    nextLore,
    onPrev,
    onNext
  } = opts

  return [
    {
      key: `${keyPrefix}_prev_page`,
      x: prevX,
      y,
      icon: hasPrev ? '/textures/item/menu/last_page_on.png' : '/textures/item/menu/last_page_off.png',
      alt: prevLabel,
      title: `${hasPrev ? '&f' : disabledColor}${prevLabel}`,
      lore: prevLore,
      disabled: !hasPrev,
      onToggle: hasPrev ? onPrev : undefined
    },
    {
      key: `${keyPrefix}_next_page`,
      x: nextX,
      y,
      icon: hasNext ? '/textures/item/menu/next_page_on.png' : '/textures/item/menu/next_page_off.png',
      alt: nextLabel,
      title: `${hasNext ? '&f' : disabledColor}${nextLabel}`,
      lore: nextLore,
      disabled: !hasNext,
      onToggle: hasNext ? onNext : undefined
    }
  ]
}

export function buildSamplePlayerSlot(
  key: string,
  x = MC_GRID_ORIGIN_X,
  y = MC_GRID_ORIGIN_Y
): McGuiPreviewSlot {
  return {
    key,
    x,
    y,
    icon: '/textures/emoji/mob/steve.png',
    alt: 'Steve',
    title: SAMPLE_PLAYER_BADGE,
    lore: '[click] &f選擇操作'
  }
}

export function hasAnchorTarget(anchor?: string): boolean {
  return Boolean(anchor && typeof document !== 'undefined' && document.getElementById(anchor))
}

const anchorHighlightTimers = new WeakMap<HTMLElement, ReturnType<typeof setTimeout>>()

export function scrollToAnchor(anchor?: string): void {
  if (!anchor || typeof document === 'undefined') return
  const el = document.getElementById(anchor)
  if (!el) return
  const prevTimer = anchorHighlightTimers.get(el)
  if (prevTimer !== undefined) {
    clearTimeout(prevTimer)
  }
  el.scrollIntoView({ behavior: 'smooth', block: 'center' })
  el.classList.remove('mc-highlight-target')
  void el.offsetWidth
  el.classList.add('mc-highlight-target')
  const timer = setTimeout(() => {
    el.classList.remove('mc-highlight-target')
    anchorHighlightTimers.delete(el)
  }, 2000)
  anchorHighlightTimers.set(el, timer)
}
