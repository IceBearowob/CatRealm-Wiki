<template>
  <McReelPreviewGui
    bg="/textures/gui/beacon.png"
    label="信標清單介面預覽"
    :width="176"
    :height="144"
    :slots="SLOTS"
    mobile-hint="點擊上方圖示查看欄位與功能說明"
    :emoji-map="inlineEmojiMap"
  />
</template>

<script setup lang="ts">
import { pickMcEmojis } from '../utils/mcEmoji'
import {
  buildGridSlots,
  buildPageNavSlots,
  type McGuiPreviewSlot
} from '../utils/mcReelGui'
import McReelPreviewGui from './McReelPreviewGui.vue'

const inlineEmojiMap = pickMcEmojis(['click'])

const GRID_SLOTS: readonly McGuiPreviewSlot[] = [
  {
    key: 'beacon_slot_0',
    x: 7,
    y: 23,
    icon: '/textures/item/apple.png',
    alt: '範例信標（家）',
    title: '&f家',
    lore: '&f主世界 / 100 / 64 / -200\n\n[click] &f選擇操作'
  },
  ...buildGridSlots(
    43,
    (idx, { x, y }) => ({
      key: `beacon_locked_${idx}`,
      x,
      y,
      icon: '/textures/item/menu/locked.png',
      alt: '購買信標容量',
      title: '[click] &f購買信標容量'
    }),
    2
  )
]

const SLOTS: readonly McGuiPreviewSlot[] = [
  ...GRID_SLOTS,
  {
    key: 'add_beacon',
    x: 25,
    y: 119,
    icon: '/textures/item/menu/add_on.png',
    alt: '將當前位置加入信標',
    title: '[click] &f將當前位置加入信標'
  },
  ...buildPageNavSlots({
    keyPrefix: 'beacon',
    prevLabel: '信標上頁',
    nextLabel: '信標下頁'
  })
]
</script>
