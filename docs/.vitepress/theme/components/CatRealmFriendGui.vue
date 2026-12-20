<template>
  <McReelPreviewGui
    bg="/textures/gui/friend.png"
    label="朋友清單介面預覽"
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

const inlineEmojiMap = pickMcEmojis([
  'click',
  'online',
  'copper_rank',
  'on',
  'off',
  'check',
  'close',
  'command'
])

const GRID_SLOTS: readonly McGuiPreviewSlot[] = [
  buildSamplePlayerSlot('friend_slot_0'),
  ...buildGridSlots(
    41,
    (idx, { x, y }) => ({
      key: `friend_locked_${idx}`,
      x,
      y,
      icon: '/textures/item/menu/locked.png',
      alt: '購買朋友容量',
      title: '[click] &f購買朋友容量'
    }),
    4
  )
]

const SLOTS: readonly McGuiPreviewSlot[] = [
  ...GRID_SLOTS,
  {
    key: 'add_friend',
    x: 25,
    y: 119,
    icon: '/textures/item/menu/add_on.png',
    alt: '申請成為朋友',
    title: '[click] &f申請成為朋友'
  },
  {
    key: 'online_alert',
    x: 61,
    y: 119,
    icon: '/textures/item/menu/friend/online_and_offline_alert_on.png',
    alt: '朋友上線和離線通知（開啟）',
    title: '[on] &a朋友上線和離線通知',
    lore: '[check] &f朋友線上狀態改變時播放通知音效\n\n[click] &f切換狀態'
  },
  {
    key: 'dnd_mode',
    x: 79,
    y: 119,
    icon: '/textures/item/menu/friend/do_not_disturb_mode_off.png',
    alt: '朋友勿打擾模式（關閉）',
    title: '[off] &c朋友勿打擾模式',
    lore: '[close] &7&m朋友無法追蹤位置或 [command] /go 過來。\n[check] &f朋友可以追蹤位置或 [command] /go 過來。\n\n[click] &f切換狀態'
  },
  ...buildPageNavSlots({
    keyPrefix: 'friend',
    prevLabel: '朋友上頁',
    nextLabel: '朋友下頁'
  })
]
</script>
