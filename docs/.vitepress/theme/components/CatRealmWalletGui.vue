<template>
  <McReelPreviewGui
    bg="/textures/gui/coin.png"
    label="錢包與貓幣儲值介面預覽"
    :width="176"
    :height="72"
    :slots="SLOTS"
    mobile-hint="點擊上方按鈕查看錢包餘額、超商儲值與 Tebex 商店說明"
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

const SLOTS: readonly McGuiPreviewSlot[] = [
  {
    key: 'wallet-overview',
    x: 17,
    y: 24,
    w: 52,
    h: 34,
    fullBleed: true,
    detailIcon: '/textures/item/menu/root/wallet.png',
    alt: '錢包餘額與滿額進度',
    title: '&6錢包與滿額進度',
    lore:
      '&f查看總餘額與其中的付費餘額（花費時優先扣除）\n' +
      '&7點擊可檢視「月內滿額進度」、「累計滿額進度」\n' +
      '&7以及個人歷史購買紀錄'
  },
  {
    key: 'coin-pack-3000',
    x: 80,
    y: 24,
    w: 34,
    h: 16,
    fullBleed: true,
    detailIcon: '/textures/emoji/currency.png',
    alt: '3,000 貓幣方案（NT$300）',
    title: '&63,000 [currency] 貓幣',
    lore:
      '&f新台幣 &e300 元 &7（台灣地區限定，需結帳系統開放）\n' +
      '&7支援 7-11 ibon / 全家 FamiPort，24 小時內付款\n\n' +
      '[click] &f建立繳費訂單'
  },
  {
    key: 'coin-pack-6000',
    x: 80,
    y: 42,
    w: 34,
    h: 16,
    fullBleed: true,
    detailIcon: '/textures/emoji/currency.png',
    alt: '6,000 貓幣方案（NT$600）',
    title: '&66,000 [currency] 貓幣',
    lore:
      '&f新台幣 &e600 元 &7（台灣地區限定，需結帳系統開放）\n' +
      '&7支援 7-11 ibon / 全家 FamiPort，24 小時內付款\n\n' +
      '[click] &f建立繳費訂單'
  },
  {
    key: 'coin-pack-20000',
    x: 116,
    y: 24,
    w: 34,
    h: 16,
    fullBleed: true,
    detailIcon: '/textures/emoji/currency.png',
    alt: '20,000 貓幣方案（NT$2,000）',
    title: '&620,000 [currency] 貓幣',
    lore:
      '&f新台幣 &e2,000 元 &7（台灣地區限定，需結帳系統開放）\n' +
      '&7支援 7-11 ibon / 全家 FamiPort，24 小時內付款\n\n' +
      '[click] &f建立繳費訂單'
  },
  {
    key: 'coin-pack-40000',
    x: 116,
    y: 42,
    w: 34,
    h: 16,
    fullBleed: true,
    detailIcon: '/textures/emoji/currency.png',
    alt: '40,000 貓幣方案（NT$4,000）',
    title: '&640,000 [currency] 貓幣',
    lore:
      '&f新台幣 &e4,000 元 &7（台灣地區限定，需結帳系統開放）\n' +
      '&7支援 7-11 ibon / 全家 FamiPort，24 小時內付款\n\n' +
      '[click] &f建立繳費訂單'
  },
  {
    key: 'coin-tebex',
    x: 151,
    y: 23,
    w: 18,
    h: 36,
    fullBleed: true,
    detailIcon: '/textures/item/menu/currency.png',
    alt: 'Tebex 商店',
    title: '&aTebex 商店',
    lore:
      '&f不受地區限制的官網儲值管道\n' +
      '&7到官網 catrealm.net 找到「貓幣」→「Tebex」\n' +
      '&7點擊此格不會直接開啟網頁'
  }
]
</script>
