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

const inlineEmojiMap = pickMcEmojis(['click', 'currency'])

const GRID_SLOTS: readonly McGuiPreviewSlot[] = buildGridSlots(45, (idx, { x, y }) => {
  if (idx < 2) {
    return {
      key: `beacon_slot_${idx}`,
      x,
      y,
      alt: `已解鎖信標欄位（${idx + 1}/2）`,
      title: '&a已解鎖信標欄位',
      lore: '&7初始信標容量共 &f2 &7格\n&7點擊已儲存的信標可傳送、改名、改圖示、寫備註或追蹤'
    }
  }

  return {
    key: `beacon_locked_${idx}`,
    x,
    y,
    icon: '/textures/item/menu/locked.png',
    alt: '購買信標容量',
    title: '&f購買信標容量',
    lore: '&7花費 &e100 [currency] &7貓幣增加 &f1 &7格\n&7最高可擴充至 &f1,000 &7格（新手衝刺簽到另贈 3 格）'
  }
})

const SLOTS: readonly McGuiPreviewSlot[] = [
  ...GRID_SLOTS,
  {
    key: 'add_beacon',
    x: 25,
    y: 119,
    icon: '/textures/item/menu/add_on.png',
    alt: '將當前位置加入信標',
    title: '[click] &f將當前位置加入信標',
    lore: '&7儲存目前站立的座標位置\n&7名稱不可含空白、最多 60 字，且須有領地「設置傳送點」權限'
  },
  ...buildPageNavSlots({
    keyPrefix: 'beacon',
    prevLabel: '信標上頁',
    nextLabel: '信標下頁',
    disabledColor: '&7',
    prevLore: '&8目前位於第 1 頁',
    nextLore: '&8沒有下一頁'
  })
]
</script>
