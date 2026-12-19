<template>
  <McReelPreviewGui
    bg="/textures/gui/auction.png"
    label="每週競標介面預覽"
    :width="176"
    :height="126"
    :slots="AUCTION_SLOTS"
    mobile-hint="點擊上方家具查看該輪競標截標日期、貨幣與名額規則"
    :emoji-map="inlineEmojiMap"
  />
</template>

<script setup lang="ts">
import { withBase } from 'vitepress'
import { AUCTION_ROUNDS } from '../data/auctionData'
import type { InlineEmojiEntry } from '../utils/minecraftText'
import type { McGuiPreviewSlot } from '../utils/mcReelGui'
import McReelPreviewGui from './McReelPreviewGui.vue'

const inlineEmojiMap: Record<string, InlineEmojiEntry> = {
  currency: { src: withBase('/textures/emoji/currency.png'), alt: '貓幣', className: 'mc-inline-emoji-coin' },
  diamond: { src: withBase('/textures/emoji/diamond.png'), alt: '鑽石', className: 'mc-inline-emoji-coin' }
}

const AUCTION_SLOTS: readonly McGuiPreviewSlot[] = AUCTION_ROUNDS.slice(0, 5).flatMap((round, rowIdx) => {
  const isFirstRow = rowIdx === 0
  const roundLabel = isFirstRow ? `&a第 1 列（開放中）` : `&e第 ${rowIdx + 1} 列（後續預告）`

  return round.lots.map((lot, colIdx) => {
    const currencyText =
      lot.currency === 'diamond' ? '&#2cbaa8鑽石 [diamond]' : '&6貓幣 [currency]'
    const floorRule =
      lot.currency === 'diamond'
        ? '&7底價依家具佔格數計算：每格 &b64 [diamond]'
        : '&7底價依家具佔格數計算：每格 &6100 [currency]'
    const slotTag = lot.isSwordStand ? '（劍座）' : ''

    return {
      key: `auction_${round.roundId}_${lot.id}`,
      x: 7 + colIdx * 18,
      y: 23 + rowIdx * 18,
      icon: lot.icon,
      alt: `${lot.rawName}（${round.endDate} 截標）`,
      title: lot.name,
      lore:
        `${roundLabel} &7｜ ${round.theme}\n` +
        `&f截標開標：&f${round.endDate} 20:30\n` +
        `&f出價貨幣：${currencyText}\n` +
        `&f得標名額：&f${lot.slots} 個${slotTag}\n` +
        `${floorRule}`
    }
  })
})
</script>
