<template>
  <McReelPreviewGui
    bg="/textures/gui/shield.png"
    label="屏蔽清單介面預覽"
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
  buildSamplePlayerSlot,
  type McGuiPreviewSlot
} from '../utils/mcReelGui'
import McReelPreviewGui from './McReelPreviewGui.vue'

const inlineEmojiMap = pickMcEmojis(['click', 'online', 'copper_rank'])

const GRID_SLOTS: readonly McGuiPreviewSlot[] = [
  buildSamplePlayerSlot('shield_slot_0'),
  ...buildGridSlots(
    36,
    (idx, { x, y }) => ({
      key: `shield_locked_${idx}`,
      x,
      y,
      icon: '/textures/item/menu/locked.png',
      alt: '購買屏蔽容量',
      title: '[click] &f購買屏蔽容量'
    }),
    9
  )
]

const SLOTS: readonly McGuiPreviewSlot[] = [
  ...GRID_SLOTS,
  {
    key: 'add_shield',
    x: 25,
    y: 119,
    icon: '/textures/item/menu/add_on.png',
    alt: '加入屏蔽',
    title: '[click] &f加入屏蔽'
  },
  ...buildPageNavSlots({
    keyPrefix: 'shield',
    prevLabel: '屏蔽上頁',
    nextLabel: '屏蔽下頁'
  })
]
</script>
