export const REEL_GUI_WIDTH = 176
export const REEL_GUI_HEIGHT = 72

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

export function hasAnchorTarget(anchor?: string): boolean {
  return Boolean(anchor && typeof document !== 'undefined' && document.getElementById(anchor))
}

export function scrollToAnchor(anchor?: string): void {
  if (!anchor || typeof document === 'undefined') return
  const el = document.getElementById(anchor)
  if (!el) return
  el.scrollIntoView({ behavior: 'smooth', block: 'center' })
  el.classList.remove('mc-highlight-target')
  void el.offsetWidth
  el.classList.add('mc-highlight-target')
  setTimeout(() => el.classList.remove('mc-highlight-target'), 2000)
}
