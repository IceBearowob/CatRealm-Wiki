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
import { withBase } from 'vitepress'
import type { InlineEmojiEntry } from '../utils/minecraftText'
import type { McGuiPreviewSlot } from '../utils/mcReelGui'
import McReelPreviewGui from './McReelPreviewGui.vue'

const inlineEmojiMap: Record<string, InlineEmojiEntry> = {
  click: { src: withBase('/textures/emoji/click.png'), alt: '點擊' },
  online: { src: withBase('/textures/emoji/online.png'), alt: '在線上', className: 'mc-inline-emoji-coin' },
  copper_rank: { src: withBase('/textures/item/menu/rank/copper_rank.png'), alt: '銅牌' },
  on: { src: withBase('/textures/emoji/on.png'), alt: '開啟' },
  off: { src: withBase('/textures/emoji/off.png'), alt: '關閉' },
  check: { src: withBase('/textures/emoji/check.png'), alt: '啟用' },
  close: { src: withBase('/textures/emoji/close.png'), alt: '停用' },
  command: { src: withBase('/textures/emoji/command.png'), alt: '指令' }
}

const GRID_SLOTS: readonly McGuiPreviewSlot[] = [
  {
    key: 'friend_slot_0',
    x: 7,
    y: 23,
    icon: '/textures/emoji/mob/steve.png',
    alt: 'Steve',
    title: '[copper_rank] &rSteve [online]',
    lore: '[click] &f選擇操作'
  },
  ...Array.from({ length: 41 }, (_, i): McGuiPreviewSlot => {
    const idx = i + 4
    const row = Math.floor(idx / 9)
    const col = idx % 9
    return {
      key: `friend_locked_${idx}`,
      x: 7 + col * 18,
      y: 23 + row * 18,
      icon: '/textures/item/menu/locked.png',
      alt: '購買朋友容量',
      title: '[click] &f購買朋友容量'
    }
  })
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
  {
    key: 'friend_prev_page',
    x: 115,
    y: 119,
    icon: '/textures/item/menu/last_page_off.png',
    alt: '朋友上頁',
    title: '&8朋友上頁',
    disabled: true
  },
  {
    key: 'friend_next_page',
    x: 133,
    y: 119,
    icon: '/textures/item/menu/next_page_off.png',
    alt: '朋友下頁',
    title: '&8朋友下頁',
    disabled: true
  }
]
</script>
