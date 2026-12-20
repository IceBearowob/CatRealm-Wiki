<template>
  <McReelPreviewGui
    bg="/textures/gui/auction.png"
    label="每週競標介面預覽"
    :width="176"
    :height="126"
    :slots="AUCTION_SLOTS"
    mobile-hint="點擊上方家具查看底價與名額資訊"
    :emoji-map="inlineEmojiMap"
  />
</template>

<script setup lang="ts">
import { AUCTION_ROUNDS } from '../data/auctionData'
import { pickMcEmojis } from '../utils/mcEmoji'
import type { McGuiPreviewSlot } from '../utils/mcReelGui'
import McReelPreviewGui from './McReelPreviewGui.vue'

const inlineEmojiMap = pickMcEmojis(['click', 'currency', 'diamond'])

const AUCTION_SLOTS: readonly McGuiPreviewSlot[] = AUCTION_ROUNDS
  .filter((round) => round.status !== 'ended')
  .slice(0, 5)
  .flatMap((round, rowIdx) => {
    const isFirstRow = rowIdx === 0

    return round.lots.map((lot, colIdx) => {
      const floorLine =
        lot.floorPrice !== undefined
          ? lot.currency === 'diamond'
            ? `&f底價 &#2cbaa8${lot.floorPrice} [diamond]`
            : `&f底價 &6${lot.floorPrice} [currency]`
          : lot.currency === 'diamond'
            ? '&f底價 &#2cbaa864 [diamond] &7／格'
            : '&f底價 &6100 [currency] &7／格'

      const lore = isFirstRow
        ? `${floorLine}\n&7已有 0 人出價／${lot.slots} 名額\n\n[click] &f出價`
        : `${floorLine}\n&7${lot.slots} 名額`

      return {
        key: `auction_${round.roundId}_${lot.id}`,
        x: 7 + colIdx * 18,
        y: 23 + rowIdx * 18,
        icon: lot.icon,
        alt: lot.rawName,
        title: lot.name,
        lore
      }
    })
  })
</script>
