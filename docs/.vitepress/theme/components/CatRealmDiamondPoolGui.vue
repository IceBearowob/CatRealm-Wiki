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
import { pickMcEmojis } from '../utils/mcEmoji'
import type { McGuiPreviewSlot } from '../utils/mcReelGui'
import McReelPreviewGui from './McReelPreviewGui.vue'

const inlineEmojiMap = pickMcEmojis(['click', 'currency', 'diamond', 'diamond_block', 'warning'])

const SLOTS: readonly McGuiPreviewSlot[] = [
  {
    key: 'pool-status',
    x: 26,
    y: 24,
    w: 34,
    h: 34,
    fullBleed: true,
    detailIcon: '/textures/item/menu/root/diamond_pool.png',
    alt: '鑽泉',
    title: '&f鑽泉',
    lore: [
      '&f用鑽石換貓幣，也能用貓幣買鑽石',
      '&f鑽泉裡現有 &#2cbaa8268,962 [diamond] &f與 &613,274 [currency]',
      '',
      '&f賣 &#2cbaa81 [diamond]&f，約可得 &60.05 [currency]',
      '&f買 &#2cbaa81 [diamond]&f，約要付 &60.05 [currency]',
      '',
      '[warning] &f有人賣出，價格就下跌；有人買入，價格就上漲',
      '[warning] &f一次買賣的數量越多，平均每顆越不划算',
      '[warning] &f每筆交易收 3% 手續費，上面的價格已經算進去',
      '[warning] &f輸入數量後會先顯示實際價格，確定了才會成交',
      '',
      '[click] &f查看你最近 200 筆交易'
    ].join('\n')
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
    title: '&f賣出鑽石',
    lore: [
      '&f你有 &#2cbaa80 [diamond]&f（[diamond_block] &f算 &#2cbaa89 [diamond]&f）',
      '&f賣 &#2cbaa81 [diamond]&f，約可得 &60.05 [currency]',
      '&f至少要賣 &#2cbaa821 [diamond] &f才換得到 &61 [currency]',
      '',
      '[warning] &f會從背包、副手扣，界伏盒和束口袋裡的也算',
      '[warning] &f鑽石不夠時會拆鑽石方塊，多的鑽石會還你',
      '',
      '[click] &f輸入數量'
    ].join('\n')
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
    title: '&f買入鑽石',
    lore: [
      '&f你的餘額 &60 [currency]',
      '&f買 &#2cbaa81 [diamond]&f，約要付 &60.05 [currency]',
      '&f你現在最多能買 &#2cbaa00 [diamond]',
      '',
      '[warning] &f背包放不下的會掉在你腳下',
      '',
      '[click] &f輸入數量'
    ].join('\n')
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
    title: '&f買入鑽石方塊',
    lore: [
      '&f你的餘額 &60 [currency]',
      '&f買 &#2cbaa81 [diamond_block]&f，約要付 &60.46 [currency]',
      '&f你現在最多能買 &#2cbaa80 [diamond_block]',
      '',
      '[warning] &f背包放不下的會掉在你腳下',
      '',
      '[click] &f輸入數量'
    ].join('\n')
  }
]
</script>
