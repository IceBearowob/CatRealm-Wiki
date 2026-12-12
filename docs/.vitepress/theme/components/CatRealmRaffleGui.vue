<template>
  <McReelPreviewGui
    :bg="currentView.bg"
    :label="currentView.label"
    :slots="currentView.slots"
    :mobile-hint="currentView.mobileHint"
    :tabs="props.view === 'coin' ? COIN_DRAW_TABS : undefined"
    :active-tab="coinDrawMode"
    tabs-label="貓幣抽獎模式切換"
    :emoji-map="inlineEmojiMap"
    default-detail-icon="/textures/item/menu/root/raffle.png"
    default-anchor-label="跳至獎品清單 ↓"
    :reset-key="props.view"
    @update:active-tab="setCoinDrawMode($event as CoinDrawMode)"
  />
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { withBase } from 'vitepress'
import {
  COIN_REEL_PREVIEW_ITEMS,
  DIAMOND_REEL_PREVIEW_ITEMS
} from '../data/raffleData'
import type { InlineEmojiEntry } from '../utils/minecraftText'
import { buildReelPreviewSlots, type McGuiPreviewSlot } from '../utils/mcReelGui'
import McReelPreviewGui from './McReelPreviewGui.vue'

type RaffleGuiView = 'select' | 'diamond' | 'coin'
type DiamondDrawMode = 'diamond' | 'block'
type CoinDrawMode = 'paid' | 'free'

interface RaffleGuiViewConfig {
  bg: string
  label: string
  mobileHint: string
  slots: McGuiPreviewSlot[]
}

const COIN_DRAW_TABS: readonly { id: CoinDrawMode; label: string }[] = [
  { id: 'paid', label: '一般付費（50 貓幣）' },
  { id: 'free', label: '月卡每日免費' }
]

const props = defineProps<{
  view: RaffleGuiView
}>()

const autoLoop = ref(false)
const diamondMode = ref<DiamondDrawMode>('diamond')
const coinDrawMode = ref<CoinDrawMode>('paid')

const inlineEmojiMap: Record<string, InlineEmojiEntry> = {
  click: { src: withBase('/textures/emoji/click.png'), alt: '點擊' },
  close: { src: withBase('/textures/emoji/close.png'), alt: '無' },
  check: { src: withBase('/textures/emoji/check.png'), alt: '已選擇' },
  on: { src: withBase('/textures/emoji/on.png'), alt: '開啟' },
  off: { src: withBase('/textures/emoji/off.png'), alt: '關閉' },
  command: { src: withBase('/textures/emoji/command.png'), alt: '指令' },
  currency: { src: withBase('/textures/emoji/currency.png'), alt: '貓幣', className: 'mc-inline-emoji-coin' },
  diamond: { src: withBase('/textures/emoji/diamond.png'), alt: '鑽石', className: 'mc-inline-emoji-coin' },
  diamond_block: {
    src: withBase('/textures/emoji/diamond_block.png'),
    alt: '鑽石方塊',
    className: 'mc-inline-emoji-coin'
  }
}

function buildAutoLoopSlot(): McGuiPreviewSlot {
  return {
    key: 'auto-loop',
    x: 7,
    y: 41,
    icon: autoLoop.value
      ? '/textures/item/menu/raffle/auto_loop_on.png'
      : '/textures/item/menu/raffle/auto_loop_off.png',
    alt: autoLoop.value ? '自動循環（開啟）' : '自動循環（關閉）',
    title: autoLoop.value ? '[on] &a自動循環' : '[off] &c自動循環',
    lore: '[click] &f切換自動循環開關',
    onToggle: () => {
      autoLoop.value = !autoLoop.value
    }
  }
}

const currentView = computed<RaffleGuiViewConfig>(() => {
  if (props.view === 'select') {
    return {
      bg: '/textures/gui/raffle_select.png',
      label: '抽獎選單介面預覽',
      mobileHint: '點擊左右抽獎卡片查看說明或前往對應子頁面',
      slots: [
        {
          key: 'select-diamond',
          x: 26,
          y: 25,
          w: 52,
          h: 33,
          fullBleed: true,
          detailIcon: '/textures/emoji/diamond.png',
          alt: '鑽石抽獎',
          title: '&f鑽石抽獎',
          lore:
            '&f用鑽石抽生物玩偶\n' +
            '&#2cbaa864 [diamond] &f/ 每次\n' +
            '[close] &c不會累積保底券\n\n' +
            '[click] &f進入抽獎',
          link: '/mechanics/raffle/diamond',
          actionLabel: '前往 鑽石抽獎 →'
        },
        {
          key: 'select-coin',
          x: 98,
          y: 25,
          w: 52,
          h: 33,
          fullBleed: true,
          detailIcon: '/textures/emoji/currency.png',
          alt: '貓幣抽獎',
          title: '&f貓幣抽獎',
          lore:
            '&f用貓幣抽有造型的裝備／工具／武器\n' +
            '&650 [currency] &f/ 每次\n\n' +
            '&f每累積 400 抽送保底券一張\n' +
            '&f保底券 0 張\n\n' +
            '[click] &f進入抽獎',
          link: '/mechanics/raffle/coin',
          actionLabel: '前往 貓幣抽獎 →'
        }
      ]
    }
  }

  if (props.view === 'diamond') {
    const isBlockMode = diamondMode.value === 'block'
    return {
      bg: '/textures/gui/raffle_diamond.png',
      label: '鑽石抽獎介面預覽',
      mobileHint: '點擊按鈕切換狀態、查看說明或跳至獎品清單',
      slots: [
        ...buildReelPreviewSlots(DIAMOND_REEL_PREVIEW_ITEMS),
        buildAutoLoopSlot(),
        {
          key: 'diamond-mode',
          x: 25,
          y: 41,
          icon: '/textures/item/menu/raffle/diamond_mode.png',
          alt: '抽獎模式',
          title: '&f抽獎模式',
          lore: isBlockMode
            ? '    &7鑽石模式（&#2cbaa864 [diamond] &7抽 1 次）\n' +
              '[check] &f鑽石方塊模式（&#2cbaa864 [diamond_block] &f連抽 9 次）\n\n' +
              '[click] &f切換模式'
            : '[check] &f鑽石模式（&#2cbaa864 [diamond] &f抽 1 次）\n' +
              '    &7鑽石方塊模式（&#2cbaa864 [diamond_block] &7連抽 9 次）\n\n' +
              '[click] &f切換模式',
          onToggle: () => {
            diamondMode.value = diamondMode.value === 'diamond' ? 'block' : 'diamond'
          }
        },
        {
          key: 'diamond-draw',
          x: 79,
          y: 41,
          icon: '/textures/item/menu/ticket_on.png',
          alt: isBlockMode ? '連抽 9 次' : '抽一次',
          title: isBlockMode ? '[click] &f連抽 9 次' : '[click] &f抽一次',
          lore: isBlockMode
            ? '&#2cbaa864 [diamond_block] &f/ 連抽 9 次\n\n[close] &c不會累積保底券'
            : '&#2cbaa864 [diamond] &f/ 每次\n\n[close] &c不會累積保底券'
        },
        {
          key: 'diamond-list',
          x: 151,
          y: 41,
          icon: '/textures/item/menu/list_on.png',
          alt: '獎品清單',
          title: '[click] &f獎品清單',
          lore: '',
          anchor: 'diamond-raffle-prizes',
          actionLabel: '跳至獎品清單 ↓'
        }
      ]
    }
  }

  const isFree = coinDrawMode.value === 'free'
  return {
    bg: '/textures/gui/raffle.png',
    label: '貓幣抽獎介面預覽',
    mobileHint: '點擊按鈕切換狀態、查看說明或跳至獎品清單',
    slots: [
      ...buildReelPreviewSlots(COIN_REEL_PREVIEW_ITEMS),
      buildAutoLoopSlot(),
      {
        key: 'coin-draw',
        x: 79,
        y: 41,
        icon: isFree
          ? '/textures/item/menu/raffle/ticket_free.png'
          : '/textures/item/menu/ticket_on.png',
        alt: '抽一次',
        title: '[click] &f抽一次',
        lore: isFree
          ? '&6本次免費！\n\n[close] &c不會累積保底券\n&7&m再 400 抽獲得一張保底券'
          : '&650 [currency] &f/ 每次\n&f再 400 抽獲得一張保底券'
      },
      {
        key: 'coin-list',
        x: 151,
        y: 41,
        icon: '/textures/item/menu/list_on.png',
        alt: '獎品清單',
        title: '[click] &f獎品清單',
        lore: '',
        anchor: 'coin-raffle-prizes',
        actionLabel: '跳至獎品清單 ↓'
      }
    ]
  }
})

function setCoinDrawMode(mode: CoinDrawMode): void {
  coinDrawMode.value = mode
}
</script>
