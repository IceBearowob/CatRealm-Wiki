<template>
  <McReelPreviewGui
    bg="/textures/gui/diamond_pool.png"
    label="鑽泉交易池介面預覽"
    :width="176"
    :height="72"
    :slots="SLOTS"
    mobile-hint="點擊上方按鈕查看鑽泉賣出／買入規則"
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
  currency: { src: withBase('/textures/emoji/currency.png'), alt: '貓幣', className: 'mc-inline-emoji-coin' },
  diamond: { src: withBase('/textures/emoji/diamond.png'), alt: '鑽石', className: 'mc-inline-emoji-coin' },
  diamond_block: {
    src: withBase('/textures/emoji/diamond_block.png'),
    alt: '鑽石方塊',
    className: 'mc-inline-emoji-coin'
  }
}

const SLOTS: readonly McGuiPreviewSlot[] = [
  {
    key: 'pool-status',
    x: 26,
    y: 24,
    w: 34,
    h: 34,
    fullBleed: true,
    detailIcon: '/textures/item/menu/root/diamond_pool.png',
    alt: '鑽泉即時庫存與交易紀錄',
    title: '&b鑽泉狀態與交易紀錄',
    lore:
      '&f全服共用的鑽石交易池，價格隨池內庫存浮動\n' +
      '&7有人賣出價格下跌、有人買入價格上漲\n' +
      '&7每筆收 &e3% &7手續費，交易冷卻 &f3 秒\n' +
      '&7可查看最近 &f200 筆 &7個人交易紀錄'
  },
  {
    key: 'pool-sell',
    x: 80,
    y: 24,
    w: 34,
    h: 34,
    fullBleed: true,
    detailIcon: '/textures/emoji/diamond.png',
    alt: '賣出鑽石',
    title: '&b賣出鑽石',
    lore:
      '&f將 [diamond] 鑽石或 [diamond_block] 鑽石方塊賣入換取 [currency] 貓幣\n' +
      '&7會從背包、副手與背包內的界伏盒／束口袋扣除\n' +
      '&7不足時自動拆鑽石方塊找零，僅認原版鑽石\n\n' +
      '[click] &f輸入賣出數量'
  },
  {
    key: 'pool-buy-diamond',
    x: 116,
    y: 24,
    w: 34,
    h: 16,
    fullBleed: true,
    detailIcon: '/textures/emoji/diamond.png',
    alt: '買入鑽石',
    title: '&b買入鑽石',
    lore:
      '&f使用 [currency] 貓幣買入 [diamond] 鑽石\n' +
      '&7輸入數量後先顯示含手續費的實際報價\n\n' +
      '[click] &f輸入買入數量'
  },
  {
    key: 'pool-buy-block',
    x: 116,
    y: 42,
    w: 34,
    h: 16,
    fullBleed: true,
    detailIcon: '/textures/emoji/diamond_block.png',
    alt: '買入鑽石方塊',
    title: '&b買入鑽石方塊',
    lore:
      '&f使用 [currency] 貓幣買入 [diamond_block] 鑽石方塊\n' +
      '&7背包放不下時物品會掉落於腳邊\n\n' +
      '[click] &f輸入買入數量'
  }
]
</script>
