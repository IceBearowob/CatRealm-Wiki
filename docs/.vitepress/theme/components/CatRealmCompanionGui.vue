<template>
  <McReelPreviewGui
    v-if="resolvedView === 'trophy'"
    bg="/textures/gui/welfare/guide.png"
    label="引路人獎盃進度介面預覽"
    :width="176"
    :height="72"
    :slots="trophySlots"
    :tabs="WELFARE_STATE_TABS"
    :active-tab="trophyState"
    tabs-label="進度條狀態切換"
    :reset-key="trophyState"
    mobile-hint="點擊上方禮物盒或進度條查看各階段引路人獎盃條件"
    :emoji-map="trophyEmojiMap"
    @update:active-tab="onTrophyStateChange"
  />
  <div v-else class="mc-gui-wrapper">
    <div class="mc-companion-container">
      <div
        role="region"
        :aria-label="currentView.label"
        class="mc-companion-canvas"
        :style="{
          aspectRatio: `${GUI_WIDTH} / ${GUI_HEIGHT}`,
          backgroundImage: `url(${withBase(currentView.bg)})`
        }"
      >
        <div
          v-for="(slot, idx) in currentView.slots"
          :key="`${resolvedView}-${idx}`"
          role="button"
          tabindex="0"
          :aria-label="slot.alt"
          class="mc-pos-item mc-companion-slot"
          :class="{
            'is-clickable': !!slot.anchor,
            'is-full-bleed': slot.variant === 'panel',
            'is-tall-slot': slot.variant === 'tall',
            selected: isMobileView && selectedIdx === idx
          }"
          :style="{
            left: (slot.x / GUI_WIDTH * 100) + '%',
            top: (slot.y / GUI_HEIGHT * 100) + '%',
            width: (slot.w / GUI_WIDTH * 100) + '%',
            height: (slot.h / GUI_HEIGHT * 100) + '%'
          }"
          @mouseenter="onSlotHover($event, slot)"
          @mouseleave="hideTooltip()"
          @focus="onSlotHover($event, slot)"
          @blur="hideTooltip()"
          @click="onSlotClick(idx)"
          @keydown.enter.prevent="onSlotClick(idx)"
          @keydown.space.prevent="onSlotClick(idx)"
        >
          <div class="mc-slot-highlight"></div>
          <img
            v-if="slot.icon"
            :src="withBase(slot.icon)"
            :alt="slot.alt"
            class="mc-pixel-icon"
            :class="{ 'mc-tall-pixel-icon': slot.variant === 'tall' }"
          />
        </div>
      </div>

      <!-- 手機版點擊詳情卡 / 操作提示 -->
      <div v-if="isMobileView && selectedSlot" class="mc-mobile-detail-card">
        <div class="mc-detail-header">
          <img :src="withBase(selectedSlot.detailIcon)" :alt="selectedSlot.alt" class="mc-detail-icon" />
          <div class="mc-detail-title" v-html="formatCompanionText(selectedSlot.title)"></div>
          <button
            type="button"
            class="mc-detail-close"
            aria-label="關閉詳情"
            @click="selectedIdx = null"
          >✕</button>
        </div>
        <div v-if="selectedSlot.lore" class="mc-detail-lore" v-html="formatCompanionText(selectedSlot.lore)"></div>
        <div v-if="hasAnchorTarget(selectedSlot.anchor)" class="mc-detail-actions">
          <button
            type="button"
            class="mc-detail-action"
            @click="scrollToAnchor(selectedSlot.anchor)"
          >
            {{ selectedSlot.actionLabel ?? '跳至詳細說明 ↓' }}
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
      class="mc-floating-tooltip mc-companion-tooltip"
      :class="{ visible: tooltip.visible, 'placement-bottom': tooltip.placement === 'bottom' }"
      :style="{ left: tooltip.x + 'px', top: tooltip.y + 'px' }"
    >
      <div class="tooltip-title" v-html="formatCompanionText(tooltip.title)"></div>
      <div v-if="tooltip.lore" class="tooltip-lore" v-html="formatCompanionText(tooltip.lore)"></div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { withBase } from 'vitepress'
import { formatMinecraftText, type InlineEmojiEntry } from '../utils/minecraftText'
import { useMcTooltip } from '../utils/useMcTooltip'
import {
  WELFARE_STATE_TABS,
  buildWelfareProgressSlots,
  type WelfareBarTileKind,
  type WelfareGiftSpec,
  type WelfareProgressState
} from '../utils/welfareBar'
import McReelPreviewGui from './McReelPreviewGui.vue'

type CompanionGuiView = 'main' | 'trophy'

interface CompanionGuiSlot {
  x: number
  y: number
  w: number
  h: number
  variant?: 'panel' | 'tall' | 'slot'
  icon?: string
  detailIcon: string
  alt: string
  title: string
  lore: string
  anchor?: string
  actionLabel?: string
}

interface CompanionGuiViewConfig {
  bg: string
  label: string
  mobileHint: string
  slots: readonly CompanionGuiSlot[]
}

const GUI_WIDTH = 176
const GUI_HEIGHT = 72

const props = withDefaults(
  defineProps<{
    view?: CompanionGuiView
  }>(),
  {
    view: 'main'
  }
)

const { tooltipRef, tooltip, isMobileView, showTooltip, hideTooltip } = useMcTooltip()
const selectedIdx = ref<number | null>(null)

const inlineEmojiMap: Record<string, InlineEmojiEntry> = {
  click: { src: withBase('/textures/emoji/click.png'), alt: '點擊' }
}

const trophyEmojiMap: Record<string, InlineEmojiEntry> = {
  check: { src: withBase('/textures/emoji/check.png'), alt: '已寄出' }
}

const TROPHY_TILES: readonly WelfareBarTileKind[] = [
  'start', 'mid', 'tick', 'mid', 'mid', 'tick', 'mid', 'mid', 'end'
]

const TROPHY_GIFTS: readonly WelfareGiftSpec[] = [
  {
    col: 2,
    size: 'small',
    alt: '引路人銅獎盃',
    title: '&b引路人銅獎盃',
    thresholdLore: '&f留下來的新人 1 位的贈禮',
    detailIcon: '/textures/item/menu/companion/guide_trophy_bronze.png'
  },
  {
    col: 5,
    size: 'small',
    alt: '引路人銀獎盃',
    title: '&b引路人銀獎盃',
    thresholdLore: '&f留下來的新人 3 位的贈禮',
    detailIcon: '/textures/item/menu/companion/guide_trophy_silver.png'
  },
  {
    col: 8,
    size: 'big',
    alt: '引路人金獎盃',
    title: '&d引路人金獎盃',
    thresholdLore: '&f留下來的新人 10 位的贈禮',
    detailIcon: '/textures/item/menu/companion/guide_trophy_gold.png'
  }
]

const trophyState = ref<WelfareProgressState>('zero')

function onTrophyStateChange(id: string): void {
  trophyState.value = id as WelfareProgressState
}

const trophySlots = computed(() =>
  buildWelfareProgressSlots({
    state: trophyState.value,
    tiles: TROPHY_TILES,
    gifts: TROPHY_GIFTS,
    barTitle: trophyState.value === 'full' ? '&f留下來的新人 10 位' : '&f留下來的新人 0 位',
    barAlt: '引路人獎盃進度條',
    barDetailIcon:
      trophyState.value === 'full'
        ? '/textures/item/menu/companion/guide_trophy_gold.png'
        : '/textures/item/menu/companion/guide_trophy_none.png'
  })
)

function formatCompanionText(text: string): string {
  return formatMinecraftText(text, inlineEmojiMap)
}

const VIEW_MAP: Record<CompanionGuiView, CompanionGuiViewConfig> = {
  main: {
    bg: '/textures/gui/companion.png',
    label: '陪玩介面預覽',
    mobileHint: '點擊上方圖示查看陪玩功能與獎盃說明',
    slots: [
      {
        x: 26,
        y: 24,
        w: 52,
        h: 34,
        variant: 'panel',
        detailIcon: '/textures/item/menu/root/companion.png',
        alt: '找人陪我',
        title: '&f找人陪我',
        lore: [
          '&f寫下想做的事，老玩家看到會來陪你。',
          '&f最多等 10 分鐘，等的時候可以照常玩。',
          '',
          '[click] &f發起陪玩'
        ].join('\n'),
        anchor: 'find-companion',
        actionLabel: '跳至找人陪我說明 ↓'
      },
      {
        x: 79,
        y: 23,
        w: 18,
        h: 36,
        variant: 'tall',
        icon: '/textures/item/menu/companion/guide_trophy_none.png',
        detailIcon: '/textures/item/menu/companion/guide_trophy_none.png',
        alt: '引路人獎盃',
        title: '&f引路人獎盃',
        lore: [
          '&f帶過的新人留下來滿 1 / 3 / 10 位，各送一座獎盃',
          '&f留下來的新人 0 位',
          '',
          '[click] &f查看引路人獎盃進度'
        ].join('\n'),
        anchor: 'guide-trophy',
        actionLabel: '查看引路人獎盃進度 ↓'
      },
      {
        x: 98,
        y: 24,
        w: 52,
        h: 34,
        variant: 'panel',
        detailIcon: '/textures/item/menu/root/companion.png',
        alt: '我來陪人',
        title: '&f我來陪人',
        lore: [
          '&f帶新玩家熟悉伺服器，你陪的新玩家留下來就有獎勵。',
          '&f目前有 &60 &f筆徵求'
        ].join('\n'),
        anchor: 'be-companion',
        actionLabel: '跳至我來陪人說明 ↓'
      }
    ]
  },
  trophy: {
    bg: '/textures/gui/welfare/guide.png',
    label: '引路人獎盃進度介面預覽',
    mobileHint: '點擊上方禮物盒查看各階段引路人獎盃條件',
    slots: [
      {
        x: 43,
        y: 23,
        w: 18,
        h: 18,
        variant: 'slot',
        icon: '/textures/item/menu/sign/gift_small_on.png',
        detailIcon: '/textures/item/menu/companion/guide_trophy_bronze.png',
        alt: '引路人銅獎盃',
        title: '&b引路人銅獎盃',
        lore: '&f留下來的新人 1 位的贈禮'
      },
      {
        x: 97,
        y: 23,
        w: 18,
        h: 18,
        variant: 'slot',
        icon: '/textures/item/menu/sign/gift_small_on.png',
        detailIcon: '/textures/item/menu/companion/guide_trophy_silver.png',
        alt: '引路人銀獎盃',
        title: '&b引路人銀獎盃',
        lore: '&f留下來的新人 3 位的贈禮'
      },
      {
        x: 151,
        y: 23,
        w: 18,
        h: 18,
        variant: 'slot',
        icon: '/textures/item/menu/sign/gift_big_on.png',
        detailIcon: '/textures/item/menu/companion/guide_trophy_gold.png',
        alt: '引路人金獎盃',
        title: '&d引路人金獎盃',
        lore: '&f留下來的新人 10 位的贈禮'
      }
    ]
  }
}

const resolvedView = computed<CompanionGuiView>(() => (props.view === 'trophy' ? 'trophy' : 'main'))
const currentView = computed<CompanionGuiViewConfig>(() => VIEW_MAP[resolvedView.value])

const selectedSlot = computed<CompanionGuiSlot | null>(() => {
  if (selectedIdx.value === null) return null
  return currentView.value.slots[selectedIdx.value] ?? null
})

watch(isMobileView, (mobile) => {
  if (!mobile) {
    selectedIdx.value = null
  }
})

watch(resolvedView, () => {
  selectedIdx.value = null
  hideTooltip()
})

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

function onSlotHover(event: MouseEvent | FocusEvent, slot: CompanionGuiSlot) {
  if (isMobileView.value || !slot.title) return
  showTooltip(event as MouseEvent, slot.title, slot.lore)
}

function onSlotClick(idx: number) {
  const slot = currentView.value.slots[idx]
  if (!slot) return

  if (isMobileView.value) {
    selectedIdx.value = selectedIdx.value === idx ? null : idx
    return
  }

  if (slot.anchor) {
    hideTooltip()
    scrollToAnchor(slot.anchor)
  }
}
</script>

<style scoped>
.mc-companion-container {
  width: 100%;
  max-width: 528px;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.mc-companion-canvas {
  position: relative;
  width: 100%;
  max-width: 528px;
  height: auto;
  background-size: 100% 100%;
  background-repeat: no-repeat;
  image-rendering: pixelated;
  image-rendering: crisp-edges;
  filter: drop-shadow(0 8px 20px rgba(0, 0, 0, 0.45));
}

.mc-companion-slot {
  cursor: default;
}

.mc-companion-slot.is-clickable {
  cursor: pointer;
}

.mc-companion-slot.is-full-bleed .mc-slot-highlight {
  inset: 0;
}

.mc-companion-slot.is-tall-slot .mc-slot-highlight {
  inset: calc(1 / 36 * 100%) calc(1 / 18 * 100%);
}

.mc-tall-pixel-icon {
  width: calc(16 / 18 * 100%);
  height: calc(34 / 36 * 100%);
}

.mc-companion-slot.selected .mc-slot-highlight {
  opacity: 1;
  background-color: rgba(255, 255, 255, 0.35);
  box-shadow: inset 0 0 0 2px #ffaa00;
}

@media (hover: hover) {
  .mc-companion-slot:hover .mc-slot-highlight {
    opacity: 1;
  }
}

@media (max-width: 768px), (hover: none), (pointer: coarse) {
  .mc-companion-slot {
    cursor: pointer;
  }
}

.mc-companion-tooltip .tooltip-lore {
  margin-top: 10px;
}
</style>
