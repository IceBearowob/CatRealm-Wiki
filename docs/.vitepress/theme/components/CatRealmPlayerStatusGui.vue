<template>
  <McReelPreviewGui
    bg="/textures/gui/player_status.png"
    label="玩家狀態介面預覽"
    :width="176"
    :height="82"
    :slots="SLOTS"
    mobile-hint="點擊上方圖示查看玩家狀態欄位與操作說明"
    :emoji-map="inlineEmojiMap"
  />
</template>

<script setup lang="ts">
import { pickMcEmojis } from '../utils/mcEmoji'
import type { McGuiPreviewSlot } from '../utils/mcReelGui'
import McReelPreviewGui from './McReelPreviewGui.vue'

const inlineEmojiMap = pickMcEmojis([
  'click',
  'close',
  'copper_rank',
  'offline'
])

const SLOTS: readonly McGuiPreviewSlot[] = [
  {
    key: 'player_head',
    x: 20,
    y: 26,
    w: 30,
    h: 30,
    fullBleed: true,
    icon: '/textures/emoji/mob/steve.png',
    alt: 'Steve（玩家狀態）',
    title: '[copper_rank] &fSteve [offline]',
    lore: [
      '[offline] &f最後上線 44 天 之前',
      '',
      '[click] &f選擇操作'
    ].join('\n')
  },
  {
    key: 'current_rank',
    x: 62,
    y: 32,
    icon: '/textures/item/menu/rank/copper_rank.png',
    alt: '當前牌位：銅牌',
    title: '&#B66448當前牌位 [copper_rank] &#B66448銅牌',
    link: '/mechanics/rank-live/rank',
    actionLabel: '前往 牌位 →'
  },
  {
    key: 'history_rank',
    x: 80,
    y: 32,
    icon: '/textures/item/menu/rank/copper_rank.png',
    alt: '歷史最高牌位：銅牌',
    title: '&#B66448歷史最高牌位 [copper_rank] &#B66448銅牌',
    link: '/mechanics/rank-live/rank',
    actionLabel: '前往 牌位 →'
  },
  {
    key: 'add_friend',
    x: 116,
    y: 14,
    icon: '/textures/item/menu/player_status/add_friend.png',
    alt: '申請成為朋友',
    title: '[click] &f申請成為朋友',
    link: '/mechanics/friend',
    actionLabel: '前往 朋友 →'
  },
  {
    key: 'add_shield',
    x: 134,
    y: 14,
    icon: '/textures/item/menu/player_status/shield.png',
    alt: '加入屏蔽',
    title: '[click] &f加入屏蔽',
    link: '/mechanics/shield',
    actionLabel: '前往 屏蔽 →'
  },
  {
    key: 'send_mail',
    x: 116,
    y: 32,
    icon: '/textures/item/menu/player_status/mail.png',
    alt: '發送郵件',
    title: '[click] &f發送郵件',
    link: '/mechanics/mail',
    actionLabel: '前往 信件 →'
  },
  {
    key: 'send_message',
    x: 134,
    y: 32,
    icon: '/textures/item/menu/player_status/message.png',
    alt: '發送私人訊息（沒有在線上）',
    title: '&7發送私人訊息',
    lore: '[close] &f沒有在線上',
    disabled: true
  },
  {
    key: 'discord_status',
    x: 152,
    y: 32,
    icon: '/textures/item/menu/player_status/discord.png',
    alt: '沒有綁定 Discord',
    title: '[close] &f沒有綁定 Discord',
    disabled: true
  },
  {
    key: 'teleport_friend',
    x: 116,
    y: 50,
    icon: '/textures/item/menu/player_status/teleport.png',
    alt: '傳送到朋友身邊（不是朋友）',
    title: '&7傳送到朋友身邊',
    lore: '[close] &f不是朋友',
    disabled: true
  }
]
</script>
