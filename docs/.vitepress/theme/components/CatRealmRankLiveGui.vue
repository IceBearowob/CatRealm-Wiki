<template>
  <McReelPreviewGui
    bg="/textures/gui/root_live.png"
    label="牌位與直播介面預覽"
    :width="176"
    :height="126"
    :slots="SLOTS"
    :emoji-map="inlineEmojiMap"
    mobile-hint="點擊上方牌位或直播按鈕查看說明或前往對應子頁面"
  />
</template>

<script setup lang="ts">
import { pickMcEmojis } from '../utils/mcEmoji'
import type { McGuiPreviewSlot } from '../utils/mcReelGui'
import McReelPreviewGui from './McReelPreviewGui.vue'

const inlineEmojiMap = pickMcEmojis(['off', 'click'], {
  rank_copper: { src: '/textures/item/menu/rank/copper_rank.png', alt: '銅牌', className: 'mc-inline-emoji-coin' },
  rank_iron: { src: '/textures/item/menu/rank/iron_rank.png', alt: '鐵牌', className: 'mc-inline-emoji-coin' },
  rank_gold: { src: '/textures/item/menu/rank/gold_rank.png', alt: '金牌', className: 'mc-inline-emoji-coin' },
  rank_emerald: { src: '/textures/item/menu/rank/emerald_rank.png', alt: '綠牌', className: 'mc-inline-emoji-coin' },
  rank_diamond: { src: '/textures/item/menu/rank/diamond_rank.png', alt: '鑽牌', className: 'mc-inline-emoji-coin' },
  rank_master: { src: '/textures/item/menu/rank/master_rank.png', alt: '大師', className: 'mc-inline-emoji-coin' },
  rank_king: { src: '/textures/item/menu/rank/king_rank.png', alt: '王者', className: 'mc-inline-emoji-coin' }
})

const RANK_SLOTS: readonly McGuiPreviewSlot[] = [
  {
    key: 'rank-copper',
    x: 25,
    y: 41,
    w: 18,
    h: 18,
    icon: '/textures/item/menu/rank/copper_rank.png',
    alt: '銅牌',
    title: '&#B66448銅牌',
    lore: '[rank_copper] &#B66448銅牌 >= 0',
    link: '/mechanics/rank-live/rank',
    actionLabel: '前往 牌位 →'
  },
  {
    key: 'rank-iron',
    x: 43,
    y: 41,
    w: 18,
    h: 18,
    icon: '/textures/item/menu/rank/iron_rank.png',
    alt: '鐵牌',
    title: '&#E0E0E0鐵牌',
    lore: '[rank_iron] &#E0E0E0鐵牌 >= 500',
    link: '/mechanics/rank-live/rank',
    actionLabel: '前往 牌位 →'
  },
  {
    key: 'rank-gold',
    x: 61,
    y: 41,
    w: 18,
    h: 18,
    icon: '/textures/item/menu/rank/gold_rank.png',
    alt: '金牌',
    title: '&#F9E64C金牌',
    lore: '[rank_gold] &#F9E64C金牌 >= 1,000',
    link: '/mechanics/rank-live/rank',
    actionLabel: '前往 牌位 →'
  },
  {
    key: 'rank-emerald',
    x: 79,
    y: 41,
    w: 18,
    h: 18,
    icon: '/textures/item/menu/rank/emerald_rank.png',
    alt: '綠牌',
    title: '&#17D960綠牌',
    lore: '[rank_emerald] &#17D960綠牌 >= 1,500',
    link: '/mechanics/rank-live/rank',
    actionLabel: '前往 牌位 →'
  },
  {
    key: 'rank-diamond',
    x: 97,
    y: 41,
    w: 18,
    h: 18,
    icon: '/textures/item/menu/rank/diamond_rank.png',
    alt: '鑽牌',
    title: '&#6EF6EB鑽牌',
    lore: '[rank_diamond] &#6EF6EB鑽牌 >= 2,000',
    link: '/mechanics/rank-live/rank',
    actionLabel: '前往 牌位 →'
  },
  {
    key: 'rank-master',
    x: 115,
    y: 41,
    w: 18,
    h: 18,
    icon: '/textures/item/menu/rank/master_rank.png',
    alt: '大師',
    title: '&#DC3BFF大師',
    lore: '[rank_master] &#DC3BFF大師 >= 2,500',
    link: '/mechanics/rank-live/rank',
    actionLabel: '前往 牌位 →'
  },
  {
    key: 'rank-king',
    x: 133,
    y: 41,
    w: 18,
    h: 18,
    icon: '/textures/item/menu/rank/king_rank.png',
    alt: '王者',
    title: '&#FF2727王者',
    lore: '[rank_king] &#FF2727王者 >= 3,000',
    link: '/mechanics/rank-live/rank',
    actionLabel: '前往 牌位 →'
  }
]

const SLOTS: readonly McGuiPreviewSlot[] = [
  ...RANK_SLOTS,
  {
    key: 'live-allow-strip',
    x: 25,
    y: 77,
    w: 126,
    h: 18,
    fullBleed: true,
    icon: '/textures/item/menu/root/live/strip_off.png',
    detailIcon: '/textures/emoji/off.png',
    alt: '允許上鏡（預設關閉）',
    title: '[off] &c允許上鏡',
    lore: '&7打開後，你的畫面才可能出現在直播中\n\n[click] &f開啟允許上鏡',
    link: '/mechanics/rank-live/live',
    actionLabel: '前往 直播 →'
  },
  {
    key: 'live-bell',
    x: 61,
    y: 95,
    w: 54,
    h: 18,
    fullBleed: true,
    detailIcon: '/textures/image/chat_manager/scope/live.png',
    alt: '快看我！',
    title: '&f&l快看我！',
    lore: '&7現在沒有直播',
    link: '/mechanics/rank-live/live',
    actionLabel: '前往 直播 →'
  }
]
</script>
