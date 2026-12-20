<template>
  <McReelPreviewGui
    bg="/textures/gui/pass.png"
    label="月卡介面預覽"
    :width="176"
    :height="72"
    :slots="SLOTS"
    mobile-hint="點擊上方圖示查看說明或前往公共傳點"
    :emoji-map="inlineEmojiMap"
  />
</template>

<script setup lang="ts">
import { pickMcEmojis } from '../utils/mcEmoji'
import type { McGuiPreviewSlot } from '../utils/mcReelGui'
import McReelPreviewGui from './McReelPreviewGui.vue'

const inlineEmojiMap = pickMcEmojis(['check', 'click', 'command', 'currency'], {
  check: { alt: '包含' }
})

const SLOTS: readonly McGuiPreviewSlot[] = [
  {
    key: 'pass-info',
    x: 17,
    y: 24,
    w: 52,
    h: 34,
    fullBleed: true,
    alt: '購買月卡！（查看月卡福利與公共傳點操作）',
    detailIcon: '/textures/item/menu/root/pass.png',
    title: '&f購買月卡！',
    lore: [
      '&f每 30 天 &63,000 [currency]',
      '',
      '&f有效期間內可享受到：',
      '[check] &f無限的領地飛行體力',
      '[check] &f最遠視野距離從 6 提升至 18',
      '[check] &f活躍載入距離從 6 提升至 8',
      '[check] &f每日任務數量從 2 提升至 3',
      '[check] &f每日免費抽獎 1 次（不累積保底券）',
      '[check] &f遊戲暱稱與 Discord 暱稱同步',
      '[check] &f設定 [command] /to by 開放所有人傳送',
      '[check] &fDiscord 商店建立快速銷售',
      '',
      '[click] &f選擇操作'
    ].join('\n'),
    link: '/mechanics/pass/public-warp',
    actionLabel: '前往公共傳點 →'
  },
  {
    key: 'pass-buy',
    x: 117,
    y: 25,
    w: 32,
    h: 32,
    fullBleed: true,
    alt: '購買月卡',
    detailIcon: '/textures/item/menu/root/pass.png',
    title: '[click] &f購買月卡',
    lore: ''
  }
]
</script>
