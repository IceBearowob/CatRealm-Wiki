<template>
  <div class="mc-gui-wrapper">
    <div class="mc-raffle-container">
      <!-- 貓幣抽獎狀態切換分頁 -->
      <div
        v-if="props.view === 'coin'"
        class="mc-raffle-tabs"
        role="tablist"
        aria-label="貓幣抽獎模式切換"
      >
        <button
          v-for="tab in COIN_DRAW_TABS"
          :key="tab.id"
          type="button"
          role="tab"
          :aria-selected="coinDrawMode === tab.id"
          class="mc-raffle-tab-btn"
          :class="{ active: coinDrawMode === tab.id }"
          @click="setCoinDrawMode(tab.id)"
        >
          {{ tab.label }}
        </button>
      </div>

      <div
        role="region"
        :aria-label="currentView.label"
        class="mc-raffle-canvas"
        :style="{
          aspectRatio: `${GUI_WIDTH} / ${GUI_HEIGHT}`,
          '--mc-gui-bg': `url(${withBase(currentView.bg)})`
        }"
      >
        <div
          v-for="(slot, idx) in currentView.slots"
          :key="`${props.view}-${slot.key ?? idx}`"
          role="button"
          tabindex="0"
          :aria-label="slot.alt"
          class="mc-pos-item mc-raffle-slot"
          :class="{
            'is-clickable': !!(slot.link || slot.anchor || slot.onToggle),
            'is-full-bleed': !!slot.fullBleed,
            selected: isMobileView && selectedIdx === idx
          }"
          :style="{
            left: (slot.x / GUI_WIDTH * 100) + '%',
            top: (slot.y / GUI_HEIGHT * 100) + '%',
            width: ((slot.w ?? 18) / GUI_WIDTH * 100) + '%',
            height: ((slot.h ?? 18) / GUI_HEIGHT * 100) + '%'
          }"
          @mouseenter="onSlotHover($event, slot)"
          @mouseleave="hideTooltip()"
          @focus="onSlotHover($event, slot)"
          @blur="hideTooltip()"
          @click="onSlotClick($event, idx)"
          @keydown.enter.prevent="onSlotClick($event, idx)"
          @keydown.space.prevent="onSlotClick($event, idx)"
        >
          <div class="mc-slot-highlight"></div>
          <img
            v-if="slot.icon"
            :src="withBase(slot.icon)"
            :alt="slot.alt"
            class="mc-pixel-icon"
          />
        </div>
      </div>

      <!-- 手機版點擊詳情卡 / 操作提示 -->
      <div v-if="isMobileView && selectedSlot" class="mc-mobile-detail-card">
        <div class="mc-detail-header">
          <img
            :src="withBase(selectedSlot.detailIcon ?? selectedSlot.icon ?? '/textures/item/menu/root/raffle.png')"
            :alt="selectedSlot.alt"
            class="mc-detail-icon"
          />
          <div class="mc-detail-title" v-html="formatRaffleText(selectedSlot.title)"></div>
          <button
            type="button"
            class="mc-detail-close"
            aria-label="關閉詳情"
            @click="selectedIdx = null"
          >✕</button>
        </div>
        <div
          v-if="selectedSlot.lore"
          class="mc-detail-lore"
          v-html="formatRaffleText(selectedSlot.lore)"
        ></div>
        <div
          v-if="selectedSlot.link || hasAnchorTarget(selectedSlot.anchor)"
          class="mc-detail-actions"
        >
          <a
            v-if="selectedSlot.link"
            :href="withBase(selectedSlot.link)"
            class="mc-detail-action"
          >
            {{ selectedSlot.actionLabel ?? '前往頁面 →' }}
          </a>
          <button
            v-else-if="hasAnchorTarget(selectedSlot.anchor)"
            type="button"
            class="mc-detail-action"
            @click="scrollToAnchor(selectedSlot.anchor)"
          >
            {{ selectedSlot.actionLabel ?? '跳至獎品清單 ↓' }}
          </button>
        </div>
      </div>
      <div v-else-if="isMobileView" class="mc-mobile-hint">
        {{ currentView.mobileHint }}
      </div>
    </div>

    <!-- Minecraft 經典黑紫 Tooltip 懸浮窗 -->
    <div
      ref="tooltipRef"
      class="mc-floating-tooltip mc-raffle-tooltip"
      :class="{ visible: tooltip.visible, 'placement-bottom': tooltip.placement === 'bottom' }"
      :style="{ left: tooltip.x + 'px', top: tooltip.y + 'px' }"
    >
      <div class="tooltip-title" v-html="formatRaffleText(tooltip.title)"></div>
      <div v-if="tooltip.lore" class="tooltip-lore" v-html="formatRaffleText(tooltip.lore)"></div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue'
import { useRouter, withBase } from 'vitepress'
import {
  COIN_REEL_PREVIEW_ITEMS,
  DIAMOND_REEL_PREVIEW_ITEMS,
  type RafflePrizeItem
} from '../data/raffleData'
import { formatMinecraftText, type InlineEmojiEntry } from '../utils/minecraftText'
import { useMcTooltip } from '../utils/useMcTooltip'

type RaffleGuiView = 'select' | 'diamond' | 'coin'
type DiamondDrawMode = 'diamond' | 'block'
type CoinDrawMode = 'paid' | 'free'

interface RaffleGuiSlot {
  key?: string
  x: number
  y: number
  w?: number
  h?: number
  fullBleed?: boolean
  icon?: string
  detailIcon?: string
  alt: string
  title: string
  lore: string
  link?: string
  anchor?: string
  actionLabel?: string
  onToggle?: () => void
}

interface RaffleGuiViewConfig {
  bg: string
  label: string
  mobileHint: string
  slots: RaffleGuiSlot[]
}

const GUI_WIDTH = 176
const GUI_HEIGHT = 72
const REEL_SLOT_XS = [7, 25, 43, 61, 97, 115, 133, 151] as const

const COIN_DRAW_TABS: readonly { id: CoinDrawMode; label: string }[] = [
  { id: 'paid', label: '一般付費（50 貓幣）' },
  { id: 'free', label: '月卡每日免費' }
]

const props = defineProps<{
  view: RaffleGuiView
}>()

const router = useRouter()
const { tooltipRef, tooltip, isMobileView, showTooltip, hideTooltip } = useMcTooltip()
const selectedIdx = ref<number | null>(null)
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

function formatRaffleText(text: string): string {
  return formatMinecraftText(text, inlineEmojiMap)
}

function buildReelSlots(items: RafflePrizeItem[]): RaffleGuiSlot[] {
  return REEL_SLOT_XS.map((x, idx) => {
    const item = items[idx]
    return {
      key: `reel-${idx}`,
      x,
      y: 23,
      icon: item.icon,
      alt: item.rawName,
      title: item.name,
      lore: item.lore
    }
  })
}

function buildAutoLoopSlot(): RaffleGuiSlot {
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
        ...buildReelSlots(DIAMOND_REEL_PREVIEW_ITEMS),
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
      ...buildReelSlots(COIN_REEL_PREVIEW_ITEMS),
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

const selectedSlot = computed<RaffleGuiSlot | null>(() => {
  if (selectedIdx.value === null) return null
  return currentView.value.slots[selectedIdx.value] ?? null
})

watch(isMobileView, (mobile) => {
  if (!mobile) {
    selectedIdx.value = null
  }
})

watch(
  () => props.view,
  () => {
    selectedIdx.value = null
    hideTooltip()
  }
)

function setCoinDrawMode(mode: CoinDrawMode) {
  coinDrawMode.value = mode
  selectedIdx.value = null
  hideTooltip()
}

function hasAnchorTarget(anchor?: string): boolean {
  return Boolean(anchor && typeof document !== 'undefined' && document.getElementById(anchor))
}

function scrollToAnchor(anchor?: string) {
  if (!anchor || typeof document === 'undefined') return
  const el = document.getElementById(anchor)
  if (!el) return
  el.scrollIntoView({ behavior: 'smooth', block: 'center' })
  el.classList.remove('mc-highlight-target')
  void el.offsetWidth
  el.classList.add('mc-highlight-target')
  setTimeout(() => el.classList.remove('mc-highlight-target'), 2000)
}

function onSlotHover(event: MouseEvent | FocusEvent, slot: RaffleGuiSlot) {
  if (isMobileView.value) return
  showTooltip(event as MouseEvent, slot.title, slot.lore)
}

async function onSlotClick(event: MouseEvent | KeyboardEvent, idx: number) {
  const slot = currentView.value.slots[idx]
  if (!slot) return

  if (slot.onToggle) {
    slot.onToggle()
    if (isMobileView.value) {
      selectedIdx.value = idx
      return
    }
    await nextTick()
    const updatedSlot = currentView.value.slots[idx]
    if (updatedSlot) {
      showTooltip(event as MouseEvent, updatedSlot.title, updatedSlot.lore)
    }
    return
  }

  if (isMobileView.value) {
    selectedIdx.value = selectedIdx.value === idx ? null : idx
    return
  }

  if (slot.link) {
    hideTooltip()
    router.go(withBase(slot.link))
    return
  }

  if (slot.anchor) {
    hideTooltip()
    scrollToAnchor(slot.anchor)
  }
}
</script>

<style scoped>
.mc-raffle-container {
  width: 100%;
  max-width: 528px;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.mc-raffle-tabs {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
  margin-bottom: 12px;
}

.mc-raffle-tab-btn {
  padding: 6px 14px;
  border-radius: 6px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-2);
  font-size: 13px;
  cursor: pointer;
  transition: border-color 0.15s ease, background-color 0.15s ease, color 0.15s ease;
}

.mc-raffle-tab-btn:hover {
  border-color: var(--vp-c-brand-1);
}

.mc-raffle-tab-btn.active {
  background: var(--vp-c-brand-soft);
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
  font-weight: 600;
}

.mc-raffle-canvas {
  position: relative;
  isolation: isolate;
  width: 100%;
  max-width: 528px;
  height: auto;
}

.mc-raffle-canvas::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  background-image: var(--mc-gui-bg);
  background-size: 100% 100%;
  background-repeat: no-repeat;
  image-rendering: pixelated;
  image-rendering: crisp-edges;
  filter: drop-shadow(0 8px 20px rgba(0, 0, 0, 0.45));
}

.mc-raffle-slot {
  z-index: 1;
  cursor: default;
}

.mc-raffle-slot.is-clickable {
  cursor: pointer;
}

.mc-raffle-slot.is-full-bleed .mc-slot-highlight {
  inset: 0;
}

.mc-raffle-slot.selected .mc-slot-highlight {
  opacity: 1;
  background-color: rgba(255, 255, 255, 0.35);
  box-shadow: inset 0 0 0 2px #ffaa00;
}

@media (hover: hover) {
  .mc-raffle-slot:hover .mc-slot-highlight {
    opacity: 1;
  }
}

@media (max-width: 768px), (hover: none), (pointer: coarse) {
  .mc-raffle-slot {
    cursor: pointer;
  }
}

.mc-raffle-tooltip .tooltip-lore {
  margin-top: 10px;
}
</style>
