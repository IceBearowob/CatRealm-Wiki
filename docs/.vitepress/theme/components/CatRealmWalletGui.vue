<template>
  <McReelPreviewGui
    v-if="props.view === 'welfare'"
    :bg="welfareView.bg"
    :label="welfareView.label"
    :width="176"
    :height="72"
    :slots="welfareView.slots"
    :tabs="WELFARE_TABS"
    :active-tab="activeWelfareTab"
    tabs-label="滿額進度類型切換"
    :secondary-tabs="WELFARE_STATE_TABS"
    :active-secondary-tab="welfareState"
    secondary-tabs-label="進度條狀態切換"
    :reset-key="`${activeWelfareTab}-${welfareState}`"
    mobile-hint="點擊上方禮物盒或進度條查看各階段門檻，或切換類型與狀態"
    :emoji-map="inlineEmojiMap"
    @update:active-tab="onWelfareTabChange"
    @update:active-secondary-tab="onWelfareStateChange"
  />
  <McReelPreviewGui
    v-else
    bg="/textures/gui/coin.png"
    label="錢包與貓幣儲值介面預覽"
    :width="176"
    :height="72"
    :slots="MAIN_SLOTS"
    mobile-hint="點擊上方按鈕查看錢包餘額、超商儲值與 Tebex 商店說明"
    :emoji-map="inlineEmojiMap"
  />
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { withBase } from 'vitepress'
import type { InlineEmojiEntry } from '../utils/minecraftText'
import type { McGuiPreviewSlot } from '../utils/mcReelGui'
import {
  WELFARE_STATE_TABS,
  buildWelfareProgressSlots,
  type WelfareBarTileKind,
  type WelfareGiftSpec,
  type WelfareProgressState
} from '../utils/welfareBar'
import McReelPreviewGui from './McReelPreviewGui.vue'

type WalletGuiView = 'main' | 'welfare'
type WelfareTabId = 'month' | 'total'

const props = withDefaults(
  defineProps<{
    view?: WalletGuiView
  }>(),
  {
    view: 'main'
  }
)

const inlineEmojiMap: Record<string, InlineEmojiEntry> = {
  click: { src: withBase('/textures/emoji/click.png'), alt: '點擊' },
  currency: { src: withBase('/textures/emoji/currency.png'), alt: '貓幣', className: 'mc-inline-emoji-coin' },
  warning: { src: withBase('/textures/emoji/warning.png'), alt: '注意' },
  check: { src: withBase('/textures/emoji/check.png'), alt: '已寄出' }
}

const MAIN_SLOTS: readonly McGuiPreviewSlot[] = [
  {
    key: 'wallet-overview',
    x: 17,
    y: 24,
    w: 52,
    h: 34,
    fullBleed: true,
    detailIcon: '/textures/item/menu/root/wallet.png',
    alt: '購買貓幣與錢包餘額',
    title: '&e購買貓幣！',
    lore: [
      '&f當前餘額 &610,000 [currency]',
      '&7（其中付費餘額 &63,000 [currency]&7）',
      '',
      '&f可以做很多很美好的事情，同時支持貓域持續營運！',
      '',
      '&f在購買前請確保自身有經濟能力，而不是盲目消費。',
      '',
      '&f月內與累計儲值都有滿額好禮，達標後寄到信箱。',
      '',
      '[click] &f選擇操作'
    ].join('\n')
  },
  {
    key: 'coin-pack-3000',
    x: 80,
    y: 24,
    w: 34,
    h: 16,
    fullBleed: true,
    detailIcon: '/textures/emoji/currency.png',
    alt: '3,000 貓幣方案（TWD$ 300）',
    title: '&63,000 [currency]',
    lore: '[warning] &f台灣地區限定\n\n&fTWD$ 300\n\n[click] &f選擇付款方式'
  },
  {
    key: 'coin-pack-6000',
    x: 80,
    y: 42,
    w: 34,
    h: 16,
    fullBleed: true,
    detailIcon: '/textures/emoji/currency.png',
    alt: '6,000 貓幣方案（TWD$ 600）',
    title: '&66,000 [currency]',
    lore: '[warning] &f台灣地區限定\n\n&fTWD$ 600\n\n[click] &f選擇付款方式'
  },
  {
    key: 'coin-pack-20000',
    x: 116,
    y: 24,
    w: 34,
    h: 16,
    fullBleed: true,
    detailIcon: '/textures/emoji/currency.png',
    alt: '20,000 貓幣方案（TWD$ 2,000）',
    title: '&620,000 [currency]',
    lore: '[warning] &f台灣地區限定\n\n&fTWD$ 2,000\n\n[click] &f選擇付款方式'
  },
  {
    key: 'coin-pack-40000',
    x: 116,
    y: 42,
    w: 34,
    h: 16,
    fullBleed: true,
    detailIcon: '/textures/emoji/currency.png',
    alt: '40,000 貓幣方案（TWD$ 4,000）',
    title: '&640,000 [currency]',
    lore: '[warning] &f台灣地區限定\n\n&fTWD$ 4,000\n\n[click] &f選擇付款方式'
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
    title: '&eTebex 商店',
    lore: '&f不受地區限制\n\n&bhttps://catrealm.net\n&7到官網找到「貓幣」→「Tebex」'
  }
]

const WELFARE_TABS: readonly { id: WelfareTabId; label: string }[] = [
  { id: 'month', label: '月內滿額進度' },
  { id: 'total', label: '累計滿額進度' }
]

const MONTH_TILES: readonly WelfareBarTileKind[] = [
  'start', 'mid', 'mid', 'mid', 'tick', 'mid', 'mid', 'mid', 'end'
]

const MONTH_GIFTS: readonly WelfareGiftSpec[] = [
  {
    col: 4,
    size: 'small',
    alt: '本月累儲滿額家具（6,000 貓幣）',
    title: '&b本月累儲滿額家具',
    thresholdLore: '&f本月儲值 &66,000 [currency] &f的贈禮'
  },
  {
    col: 8,
    size: 'big',
    alt: '本月累儲滿額家具（20,000 貓幣）',
    title: '&d本月累儲滿額家具',
    thresholdLore: '&f本月儲值 &620,000 [currency] &f的贈禮'
  }
]

const TOTAL_TILES: readonly WelfareBarTileKind[] = [
  'start', 'mid', 'tick', 'tick', 'tick', 'tick', 'tick', 'tick', 'end'
]

const TOTAL_GIFTS: readonly WelfareGiftSpec[] = [
  {
    col: 2,
    size: 'small',
    alt: '貓掌寶箱 I',
    title: '&b貓掌寶箱 I',
    thresholdLore: '&f累計儲值 &63,000 [currency] &f的贈禮'
  },
  {
    col: 3,
    size: 'small',
    alt: '貓掌寶箱 II',
    title: '&b貓掌寶箱 II',
    thresholdLore: '&f累計儲值 &69,000 [currency] &f的贈禮'
  },
  {
    col: 4,
    size: 'small',
    alt: '貓掌寶箱 III',
    title: '&b貓掌寶箱 III',
    thresholdLore: '&f累計儲值 &630,000 [currency] &f的贈禮'
  },
  {
    col: 5,
    size: 'big',
    alt: '貓掌寶箱 IV',
    title: '&d貓掌寶箱 IV',
    thresholdLore: '&f累計儲值 &660,000 [currency] &f的贈禮'
  },
  {
    col: 6,
    size: 'big',
    alt: '貓掌寶箱 V',
    title: '&d貓掌寶箱 V',
    thresholdLore: '&f累計儲值 &6100,000 [currency] &f的贈禮'
  },
  {
    col: 7,
    size: 'big',
    alt: '貓掌寶箱 VI',
    title: '&d貓掌寶箱 VI',
    thresholdLore: '&f累計儲值 &6200,000 [currency] &f的贈禮'
  },
  {
    col: 8,
    size: 'big',
    alt: '貓掌寶箱 VII',
    title: '&d貓掌寶箱 VII',
    thresholdLore: '&f累計儲值 &6400,000 [currency] &f的贈禮'
  }
]

const activeWelfareTab = ref<WelfareTabId>('month')
const welfareState = ref<WelfareProgressState>('zero')

function onWelfareTabChange(id: string): void {
  activeWelfareTab.value = id as WelfareTabId
}

function onWelfareStateChange(id: string): void {
  welfareState.value = id as WelfareProgressState
}

const welfareView = computed(() => {
  const state = welfareState.value
  if (activeWelfareTab.value === 'total') {
    return {
      bg: '/textures/gui/welfare/total.png',
      label: '累計滿額進度介面預覽',
      slots: buildWelfareProgressSlots({
        state,
        tiles: TOTAL_TILES,
        gifts: TOTAL_GIFTS,
        barTitle: state === 'full' ? '&f累計儲值 &6400,000 [currency]' : '&f累計儲值 &60 [currency]',
        barAlt: '累計儲值進度條',
        barDetailIcon: '/textures/item/menu/root/wallet.png'
      })
    }
  }
  return {
    bg: '/textures/gui/welfare/month.png',
    label: '月內滿額進度介面預覽',
    slots: buildWelfareProgressSlots({
      state,
      tiles: MONTH_TILES,
      gifts: MONTH_GIFTS,
      barTitle: state === 'full' ? '&f本月儲值 &620,000 [currency]' : '&f本月儲值 &60 [currency]',
      barAlt: '本月儲值進度條',
      barDetailIcon: '/textures/item/menu/root/wallet.png'
    })
  }
})
</script>
