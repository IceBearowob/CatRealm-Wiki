<template>
  <div class="mc-gui-wrapper">
    <div class="mc-pass-container">
      <div
        role="region"
        aria-label="月卡介面預覽"
        class="mc-pass-canvas"
        :style="{
          aspectRatio: `${GUI_WIDTH} / ${GUI_HEIGHT}`,
          backgroundImage: `url(${withBase('/textures/gui/pass.png')})`
        }"
      >
        <div
          v-for="(slot, idx) in SLOTS"
          :key="idx"
          role="button"
          tabindex="0"
          :aria-label="slot.alt"
          class="mc-pos-item mc-pass-slot"
          :class="{
            'is-clickable': !!slot.anchor,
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
        </div>
      </div>

      <!-- 手機版點擊詳情卡 / 操作提示 -->
      <div v-if="isMobileView && selectedSlot" class="mc-mobile-detail-card">
        <div class="mc-detail-header">
          <img :src="withBase(selectedSlot.detailIcon)" :alt="selectedSlot.alt" class="mc-detail-icon" />
          <div class="mc-detail-title" v-html="formatPassText(selectedSlot.title)"></div>
          <button
            type="button"
            class="mc-detail-close"
            aria-label="關閉詳情"
            @click="selectedIdx = null"
          >✕</button>
        </div>
        <div v-if="selectedSlot.lore" class="mc-detail-lore" v-html="formatPassText(selectedSlot.lore)"></div>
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
        點擊上方圖示查看說明或前往公共傳點
      </div>
    </div>

    <!-- Minecraft 經典黑紫 Tooltip 懸浮窗 -->
    <div
      ref="tooltipRef"
      class="mc-floating-tooltip mc-pass-tooltip"
      :class="{ visible: tooltip.visible, 'placement-bottom': tooltip.placement === 'bottom' }"
      :style="{ left: tooltip.x + 'px', top: tooltip.y + 'px' }"
    >
      <div class="tooltip-title" v-html="formatPassText(tooltip.title)"></div>
      <div v-if="tooltip.lore" class="tooltip-lore" v-html="formatPassText(tooltip.lore)"></div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { withBase } from 'vitepress'
import { formatMinecraftText, type InlineEmojiEntry } from '../utils/minecraftText'
import { useMcTooltip } from '../utils/useMcTooltip'

interface PassGuiSlot {
  x: number
  y: number
  w: number
  h: number
  alt: string
  detailIcon: string
  title: string
  lore: string
  anchor?: string
  actionLabel?: string
}

const GUI_WIDTH = 176
const GUI_HEIGHT = 72

const { tooltipRef, tooltip, isMobileView, showTooltip, hideTooltip } = useMcTooltip()
const selectedIdx = ref<number | null>(null)

const inlineEmojiMap: Record<string, InlineEmojiEntry> = {
  check: { src: withBase('/textures/emoji/check.png'), alt: '包含' },
  click: { src: withBase('/textures/emoji/click.png'), alt: '點擊' },
  command: { src: withBase('/textures/emoji/command.png'), alt: '指令' },
  currency: { src: withBase('/textures/emoji/currency.png'), alt: '貓幣', className: 'mc-inline-emoji-coin' }
}

function formatPassText(text: string): string {
  return formatMinecraftText(text, inlineEmojiMap)
}

const SLOTS: readonly PassGuiSlot[] = [
  {
    x: 17,
    y: 24,
    w: 52,
    h: 34,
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
    anchor: 'public-warp',
    actionLabel: '跳至公共傳點 ↓'
  },
  {
    x: 117,
    y: 25,
    w: 32,
    h: 32,
    alt: '購買月卡',
    detailIcon: '/textures/item/menu/root/pass.png',
    title: '[click] &f購買月卡',
    lore: ''
  }
]

const selectedSlot = computed<PassGuiSlot | null>(() => {
  if (selectedIdx.value === null) return null
  return SLOTS[selectedIdx.value] ?? null
})

watch(isMobileView, (mobile) => {
  if (!mobile) {
    selectedIdx.value = null
  }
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

function onSlotHover(event: MouseEvent | FocusEvent, slot: PassGuiSlot) {
  if (isMobileView.value || !slot.title) return
  showTooltip(event as MouseEvent, slot.title, slot.lore)
}

function onSlotClick(idx: number) {
  const slot = SLOTS[idx]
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
.mc-pass-container {
  width: 100%;
  max-width: 528px;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.mc-pass-canvas {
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

.mc-pass-slot {
  cursor: default;
}

.mc-pass-slot.is-clickable {
  cursor: pointer;
}

.mc-pass-slot .mc-slot-highlight {
  inset: 0;
}

.mc-pass-slot.selected .mc-slot-highlight {
  opacity: 1;
  background-color: rgba(255, 255, 255, 0.35);
  box-shadow: inset 0 0 0 2px #ffaa00;
}

@media (hover: hover) {
  .mc-pass-slot:hover .mc-slot-highlight {
    opacity: 1;
  }
}

@media (max-width: 768px), (hover: none), (pointer: coarse) {
  .mc-pass-slot {
    cursor: pointer;
  }
}

.mc-pass-tooltip .tooltip-lore {
  margin-top: 10px;
}
</style>
