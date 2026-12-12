<template>
  <div class="mc-gui-wrapper">
    <div class="mc-prizes-container">
      <!-- 畫布：176x144, 3 倍像素比 (528x432) -->
      <div
        role="region"
        :aria-label="poolLabel"
        class="mc-prizes-canvas"
        :style="{ '--mc-gui-bg': `url(${withBase(bgPath)})` }"
      >
        <!-- 9x5 = 45 個獎品槽位 -->
        <template v-for="row in 5" :key="'row-' + row">
          <div
            v-for="col in 9"
            :key="'slot-' + row + '-' + col"
            :role="getItem(row - 1, col - 1) ? 'button' : undefined"
            :tabindex="getItem(row - 1, col - 1) ? 0 : undefined"
            :aria-label="getItem(row - 1, col - 1)?.rawName"
            class="mc-pos-item mc-prizes-slot"
            :class="{
              hasItem: !!getItem(row - 1, col - 1),
              selected: isMobileView && selectedDetail?.key === `slot-${row}-${col}`
            }"
            :style="{
              left: ((7 + (col - 1) * 18) / 176 * 100) + '%',
              top: ((23 + (row - 1) * 18) / 144 * 100) + '%',
              width: (18 / 176 * 100) + '%',
              height: (18 / 144 * 100) + '%'
            }"
            @mouseenter="onSlotEnter($event, getItem(row - 1, col - 1))"
            @mouseleave="hideTooltip"
            @focus="onSlotEnter($event, getItem(row - 1, col - 1))"
            @blur="hideTooltip"
            @click="onSlotClick(row, col, getItem(row - 1, col - 1))"
            @keydown.enter.prevent="onSlotClick(row, col, getItem(row - 1, col - 1))"
            @keydown.space.prevent="onSlotClick(row, col, getItem(row - 1, col - 1))"
          >
            <div v-if="getItem(row - 1, col - 1)" class="mc-slot-highlight"></div>
            <img
              v-if="getItem(row - 1, col - 1)"
              :src="withBase(getItem(row - 1, col - 1)!.icon)"
              :alt="getItem(row - 1, col - 1)!.rawName"
              class="mc-pixel-icon"
            />
          </div>
        </template>

        <!-- 底部功能列：獎品清單上頁 (←) -->
        <div
          role="button"
          :tabindex="currentPage > 1 ? 0 : -1"
          :aria-disabled="currentPage <= 1 ? 'true' : undefined"
          aria-label="獎品清單上頁"
          class="mc-pos-item mc-ctrl-btn"
          :class="{ disabled: currentPage <= 1 }"
          :style="{
            left: (115 / 176 * 100) + '%',
            top: (118 / 144 * 100) + '%',
            width: (18 / 176 * 100) + '%',
            height: (18 / 144 * 100) + '%'
          }"
          @mouseenter="showTooltip($event, prevPageTooltip)"
          @mouseleave="hideTooltip"
          @click="prevPage"
          @keydown.enter.prevent="prevPage"
          @keydown.space.prevent="prevPage"
        >
          <div v-if="currentPage > 1" class="mc-slot-highlight"></div>
          <img
            :src="withBase(currentPage > 1 ? '/textures/item/menu/last_page_on.png' : '/textures/item/menu/last_page_off.png')"
            alt="獎品清單上頁"
            class="mc-pixel-icon"
          />
        </div>

        <!-- 底部功能列：獎品清單下頁 (→) -->
        <div
          role="button"
          :tabindex="currentPage < totalPages ? 0 : -1"
          :aria-disabled="currentPage >= totalPages ? 'true' : undefined"
          aria-label="獎品清單下頁"
          class="mc-pos-item mc-ctrl-btn"
          :class="{ disabled: currentPage >= totalPages }"
          :style="{
            left: (133 / 176 * 100) + '%',
            top: (118 / 144 * 100) + '%',
            width: (18 / 176 * 100) + '%',
            height: (18 / 144 * 100) + '%'
          }"
          @mouseenter="showTooltip($event, nextPageTooltip)"
          @mouseleave="hideTooltip"
          @click="nextPage"
          @keydown.enter.prevent="nextPage"
          @keydown.space.prevent="nextPage"
        >
          <div v-if="currentPage < totalPages" class="mc-slot-highlight"></div>
          <img
            :src="withBase(currentPage < totalPages ? '/textures/item/menu/next_page_on.png' : '/textures/item/menu/next_page_off.png')"
            alt="獎品清單下頁"
            class="mc-pixel-icon"
          />
        </div>
      </div>

      <!-- 手機版點擊詳情卡 / 操作提示 -->
      <div v-if="isMobileView && selectedDetail" class="mc-mobile-detail-card">
        <div class="mc-detail-header">
          <img :src="withBase(selectedDetail.icon)" :alt="selectedDetail.rawName" class="mc-detail-icon" />
          <div class="mc-detail-title" v-html="formatPrizeText(selectedDetail.title)"></div>
          <button type="button" class="mc-detail-close" aria-label="關閉詳情" @click="selectedDetail = null">✕</button>
        </div>
        <div v-if="selectedDetail.lore" class="mc-detail-lore" v-html="formatPrizeText(selectedDetail.lore)"></div>
      </div>
      <div v-else-if="isMobileView" class="mc-mobile-hint">
        點擊上方獎品查看出現機率，點擊右下角箭頭切換頁數
      </div>

      <!-- 頁數標籤指示器 -->
      <div class="mc-page-indicator">
        <span class="page-badge">第 {{ currentPage }} / {{ totalPages }} 頁</span>
        <span class="slot-count">（本頁展示 {{ currentList.length }} / 45 格）</span>
      </div>
    </div>

    <!-- Minecraft 經典黑紫 Tooltip 懸浮窗 -->
    <div
      ref="tooltipRef"
      class="mc-floating-tooltip mc-prizes-tooltip"
      :class="{ visible: tooltip.visible, 'placement-bottom': tooltip.placement === 'bottom' }"
      :style="{ left: tooltip.x + 'px', top: tooltip.y + 'px' }"
    >
      <div class="tooltip-title" v-html="formatPrizeText(tooltip.title)"></div>
      <div v-if="tooltip.lore" class="tooltip-lore" v-html="formatPrizeText(tooltip.lore)"></div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { withBase } from 'vitepress'
import {
  COIN_RAFFLE_PAGES,
  DIAMOND_RAFFLE_PAGES,
  type RafflePoolId,
  type RafflePrizeItem
} from '../data/raffleData'
import { formatMinecraftText, type InlineEmojiEntry } from '../utils/minecraftText'
import { useMcTooltip } from '../utils/useMcTooltip'

interface SelectedDetail {
  key: string
  icon: string
  rawName: string
  title: string
  lore: string
}

const props = defineProps<{
  pool: RafflePoolId
}>()

const { tooltipRef, tooltip, isMobileView, showTooltip, hideTooltip } = useMcTooltip()

const currentPage = ref(1)
const selectedDetail = ref<SelectedDetail | null>(null)

const inlineEmojiMap: Record<string, InlineEmojiEntry> = {
  click: { src: withBase('/textures/emoji/click.png'), alt: '點擊' }
}

function formatPrizeText(text: string): string {
  return formatMinecraftText(text, inlineEmojiMap)
}

const pages = computed(() =>
  props.pool === 'diamond' ? DIAMOND_RAFFLE_PAGES : COIN_RAFFLE_PAGES
)

const bgPath = computed(() =>
  props.pool === 'diamond'
    ? '/textures/gui/raffle_diamond_prizes.png'
    : '/textures/gui/raffle_prizes.png'
)

const poolLabel = computed(() =>
  props.pool === 'diamond' ? '鑽石抽獎獎品清單介面' : '貓幣抽獎獎品清單介面'
)

const totalPages = computed(() => pages.value.length)
const currentList = computed(() => pages.value[currentPage.value - 1] ?? [])

const prevPageTooltip = computed(() =>
  currentPage.value > 1 ? '[click] &f獎品清單上頁' : '&#787878獎品清單上頁'
)
const nextPageTooltip = computed(() =>
  currentPage.value < totalPages.value ? '[click] &f獎品清單下頁' : '&#787878獎品清單下頁'
)

watch(isMobileView, (mobile) => {
  if (!mobile) {
    selectedDetail.value = null
  }
})

watch(
  () => props.pool,
  () => {
    currentPage.value = 1
    selectedDetail.value = null
    hideTooltip()
  }
)

function getItem(rowIdx: number, colIdx: number): RafflePrizeItem | undefined {
  return currentList.value[rowIdx * 9 + colIdx]
}

function prevPage() {
  if (currentPage.value > 1) {
    currentPage.value--
    selectedDetail.value = null
    hideTooltip()
  }
}

function nextPage() {
  if (currentPage.value < totalPages.value) {
    currentPage.value++
    selectedDetail.value = null
    hideTooltip()
  }
}

function onSlotEnter(event: MouseEvent | FocusEvent, item?: RafflePrizeItem) {
  if (!item) {
    hideTooltip()
    return
  }
  if (isMobileView.value) return
  showTooltip(event as MouseEvent, item.name, item.lore)
}

function onSlotClick(row: number, col: number, item?: RafflePrizeItem) {
  if (!item || !isMobileView.value) return
  const key = `slot-${row}-${col}`
  if (selectedDetail.value?.key === key) {
    selectedDetail.value = null
    return
  }
  selectedDetail.value = {
    key,
    icon: item.icon,
    rawName: item.rawName,
    title: item.name,
    lore: item.lore
  }
}
</script>

<style scoped>
.mc-prizes-container {
  width: 100%;
  max-width: 528px;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.mc-prizes-canvas {
  position: relative;
  isolation: isolate;
  width: 100%;
  max-width: 528px;
  aspect-ratio: 176 / 144;
  height: auto;
}

.mc-prizes-canvas::before {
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

.mc-prizes-slot {
  z-index: 1;
  cursor: default;
}

.mc-prizes-slot.selected .mc-slot-highlight {
  opacity: 1;
  background-color: rgba(255, 255, 255, 0.35);
  box-shadow: inset 0 0 0 2px #ffaa00;
}

.mc-ctrl-btn {
  z-index: 1;
  cursor: pointer;
}

.mc-ctrl-btn.disabled {
  cursor: not-allowed;
  opacity: 0.8;
}

@media (hover: hover) {
  .mc-prizes-slot.hasItem:hover .mc-slot-highlight,
  .mc-ctrl-btn:not(.disabled):hover .mc-slot-highlight {
    opacity: 1;
  }
}

@media (max-width: 768px), (hover: none), (pointer: coarse) {
  .mc-prizes-slot.hasItem {
    cursor: pointer;
  }
}

.mc-prizes-tooltip .tooltip-lore {
  margin-top: 10px;
}

.mc-page-indicator {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 8px;
  margin-top: 10px;
  font-size: 13px;
  color: var(--vp-c-text-2);
}

.page-badge {
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
  padding: 2px 10px;
  border-radius: 12px;
  font-weight: 600;
  font-size: 12px;
}

.slot-count {
  font-size: 12px;
  color: var(--vp-c-text-3);
}
</style>
