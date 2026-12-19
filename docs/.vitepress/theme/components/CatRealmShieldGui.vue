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
import { withBase } from 'vitepress'
import type { InlineEmojiEntry } from '../utils/minecraftText'
import type { McGuiPreviewSlot } from '../utils/mcReelGui'
import McReelPreviewGui from './McReelPreviewGui.vue'

const inlineEmojiMap: Record<string, InlineEmojiEntry> = {
  click: { src: withBase('/textures/emoji/click.png'), alt: '點擊' },
  online: { src: withBase('/textures/emoji/online.png'), alt: '在線上', className: 'mc-inline-emoji-coin' },
  copper_rank: { src: withBase('/textures/item/menu/rank/copper_rank.png'), alt: '銅牌' }
}

const GRID_SLOTS: readonly McGuiPreviewSlot[] = [
  {
    key: 'shield_slot_0',
    x: 7,
    y: 23,
    icon: '/textures/emoji/mob/steve.png',
    alt: 'Steve',
    title: '[copper_rank] &rSteve [online]',
    lore: '[click] &f選擇操作'
  },
  ...Array.from({ length: 36 }, (_, i): McGuiPreviewSlot => {
    const idx = i + 9
    const row = Math.floor(idx / 9)
    const col = idx % 9
    return {
      key: `shield_locked_${idx}`,
      x: 7 + col * 18,
      y: 23 + row * 18,
      icon: '/textures/item/menu/locked.png',
      alt: '購買屏蔽容量',
      title: '[click] &f購買屏蔽容量'
    }
  })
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
  {
    key: 'shield_prev_page',
    x: 115,
    y: 119,
    icon: '/textures/item/menu/last_page_off.png',
    alt: '屏蔽上頁',
    title: '&8屏蔽上頁',
    disabled: true
  },
  {
    key: 'shield_next_page',
    x: 133,
    y: 119,
    icon: '/textures/item/menu/next_page_off.png',
    alt: '屏蔽下頁',
    title: '&8屏蔽下頁',
    disabled: true
  }
]
</script>
