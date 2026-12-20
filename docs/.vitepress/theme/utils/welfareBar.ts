import type { McGuiPreviewSlot } from './mcReelGui'

export type WelfareProgressState = 'zero' | 'full'

export type WelfareBarTileKind = 'start' | 'mid' | 'tick' | 'end'

export const WELFARE_STATE_TABS: readonly { id: WelfareProgressState; label: string }[] = [
  { id: 'zero', label: '歸零' },
  { id: 'full', label: '全滿' }
]

const FULL_BAR_TILE_ICONS: Record<WelfareBarTileKind, string> = {
  start: '/textures/item/menu/welfare/bar/start_15.png',
  mid: '/textures/item/menu/welfare/bar/mid_18.png',
  tick: '/textures/item/menu/welfare/bar/tick_18_got.png',
  end: '/textures/item/menu/welfare/bar/end_14_got.png'
}

export interface WelfareGiftSpec {
  col: number
  size: 'small' | 'big'
  alt: string
  title: string
  thresholdLore: string
  detailIcon?: string
}

function getGiftIcon(size: 'small' | 'big', state: WelfareProgressState): string {
  if (state === 'full') {
    return size === 'big'
      ? '/textures/item/menu/sign/gift_big_off.png'
      : '/textures/item/menu/sign/gift_small_off.png'
  }
  return size === 'big'
    ? '/textures/item/menu/sign/gift_big_on.png'
    : '/textures/item/menu/sign/gift_small_on.png'
}

export function buildWelfareProgressSlots(options: {
  state: WelfareProgressState
  tiles: readonly WelfareBarTileKind[]
  gifts: readonly WelfareGiftSpec[]
  barTitle: string
  barAlt: string
  barDetailIcon: string
}): McGuiPreviewSlot[] {
  const { state, tiles, gifts, barTitle, barAlt, barDetailIcon } = options

  const giftSlots: McGuiPreviewSlot[] = gifts.map((gift) => ({
    key: `gift-${gift.col}-${state}`,
    x: 7 + gift.col * 18,
    y: 23,
    icon: getGiftIcon(gift.size, state),
    detailIcon: gift.detailIcon,
    alt: gift.alt,
    title: gift.title,
    lore: state === 'full' ? `${gift.thresholdLore}\n\n[check] &f已寄到信箱` : gift.thresholdLore
  }))

  const barSlots: McGuiPreviewSlot[] = tiles.map((tileKind, col) => ({
    key: `bar-${col}-${state}`,
    x: 7 + col * 18,
    y: 41,
    w: 18,
    h: 18,
    fullBleed: true,
    noHighlight: true,
    icon: state === 'full' ? FULL_BAR_TILE_ICONS[tileKind] : undefined,
    detailIcon: barDetailIcon,
    alt: barAlt,
    title: barTitle
  }))

  return [...giftSlots, ...barSlots]
}
