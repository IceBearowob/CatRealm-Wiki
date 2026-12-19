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
  currency: { src: withBase('/textures/emoji/currency.png'), alt: '貓幣', className: 'mc-inline-emoji-coin' }
}

const GRID_SLOTS: readonly McGuiPreviewSlot[] = Array.from({ length: 45 }, (_, idx) => {
  const row = Math.floor(idx / 9)
  const col = idx % 9
  const x = 7 + col * 18
  const y = 23 + row * 18

  if (idx < 9) {
    return {
      key: `shield_slot_${idx}`,
      x,
      y,
      alt: `已解鎖屏蔽欄位（${idx + 1}/9）`,
      title: '&a已解鎖屏蔽欄位',
      lore: '&7初始屏蔽容量共 &f9 &7格\n&7已屏蔽玩家的訊息與信件將自動過濾／銷毀'
    }
  }

  return {
    key: `shield_locked_${idx}`,
    x,
    y,
    icon: '/textures/item/menu/locked.png',
    alt: '購買屏蔽容量',
    title: '&f購買屏蔽容量',
    lore: '&7花費 &e20 [currency] &7貓幣增加 &f1 &7格\n&7最高可擴充至 &f1,000 &7格'
  }
})

const SLOTS: readonly McGuiPreviewSlot[] = [
  ...GRID_SLOTS,
  {
    key: 'add_shield',
    x: 25,
    y: 119,
    icon: '/textures/item/menu/add_on.png',
    alt: '加入屏蔽',
    title: '[click] &f加入屏蔽',
    lore: '&7輸入玩家名稱將對方加入屏蔽名單'
  },
  {
    key: 'shield_prev_page',
    x: 115,
    y: 119,
    icon: '/textures/item/menu/last_page_off.png',
    alt: '屏蔽上頁',
    title: '&7屏蔽上頁',
    lore: '&8目前位於第 1 頁',
    disabled: true
  },
  {
    key: 'shield_next_page',
    x: 133,
    y: 119,
    icon: '/textures/item/menu/next_page_off.png',
    alt: '屏蔽下頁',
    title: '&7屏蔽下頁',
    lore: '&8沒有下一頁',
    disabled: true
  }
]
</script>
