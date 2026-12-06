<template>
  <div class="mc-gui-wrapper">
    <div class="mc-odds-container">
      <!-- 畫布：176x144, 3 倍像素比 (528x432) -->
      <div
        role="region"
        aria-label="領地抽選機率介面"
        class="mc-odds-canvas"
        :style="{ backgroundImage: `url(${withBase('/textures/gui/land_odds.png')})` }"
      >
        <!-- 9x5 = 45 個機率槽位 -->
        <template v-for="row in 5" :key="'row-' + row">
          <div
            v-for="col in 9"
            :key="'slot-' + row + '-' + col"
            :role="getItem(row - 1, col - 1) ? 'button' : undefined"
            :tabindex="getItem(row - 1, col - 1) ? 0 : undefined"
            :aria-label="getItem(row - 1, col - 1)?.rawName"
            class="mc-pos-item mc-odds-slot"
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

        <!-- 底部功能列：中央「?」總機率說明 -->
        <div
          role="button"
          tabindex="0"
          aria-label="抽選機率總覽"
          class="mc-pos-item mc-odds-slot hasItem"
          :class="{ selected: isMobileView && selectedDetail?.key === 'summary' }"
          :style="{
            left: (79 / 176 * 100) + '%',
            top: (118 / 144 * 100) + '%',
            width: (18 / 176 * 100) + '%',
            height: (18 / 144 * 100) + '%'
          }"
          @mouseenter="showTooltip($event, LAND_ODDS_SUMMARY.title, LAND_ODDS_SUMMARY.lore)"
          @mouseleave="hideTooltip"
          @focus="onSummaryFocus($event)"
          @blur="hideTooltip"
          @click="onSummaryClick"
          @keydown.enter.prevent="onSummaryClick"
          @keydown.space.prevent="onSummaryClick"
        >
          <div class="mc-slot-highlight"></div>
          <img
            :src="withBase('/textures/item/menu/question.png')"
            :alt="LAND_ODDS_SUMMARY.rawName"
            class="mc-pixel-icon"
          />
        </div>

        <!-- 底部功能列：機率上頁 (←) -->
        <div
          role="button"
          :tabindex="currentPage > 1 ? 0 : -1"
          :aria-disabled="currentPage <= 1 ? 'true' : undefined"
          aria-label="機率上頁"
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
            alt="機率上頁"
            class="mc-pixel-icon"
          />
        </div>

        <!-- 底部功能列：機率下頁 (→) -->
        <div
          role="button"
          :tabindex="currentPage < totalPages ? 0 : -1"
          :aria-disabled="currentPage >= totalPages ? 'true' : undefined"
          aria-label="機率下頁"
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
            alt="機率下頁"
            class="mc-pixel-icon"
          />
        </div>
      </div>

      <!-- 手機版點擊詳情卡 / 操作提示 -->
      <div v-if="isMobileView && selectedDetail" class="mc-mobile-detail-card">
        <div class="mc-detail-header">
          <img :src="withBase(selectedDetail.icon)" :alt="selectedDetail.rawName" class="mc-detail-icon" />
          <div class="mc-detail-title" v-html="formatOddsText(selectedDetail.title)"></div>
          <button type="button" class="mc-detail-close" aria-label="關閉詳情" @click="selectedDetail = null">✕</button>
        </div>
        <div v-if="selectedDetail.lore" class="mc-detail-lore" v-html="formatOddsText(selectedDetail.lore)"></div>
      </div>
      <div v-else-if="isMobileView" class="mc-mobile-hint">
        點擊格子或下方「?」查看抽選機率資訊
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
      class="mc-floating-tooltip mc-odds-tooltip"
      :class="{ visible: tooltip.visible, 'placement-bottom': tooltip.placement === 'bottom' }"
      :style="{ left: tooltip.x + 'px', top: tooltip.y + 'px' }"
    >
      <div class="tooltip-title" v-html="formatOddsText(tooltip.title)"></div>
      <div v-if="tooltip.lore" class="tooltip-lore" v-html="formatOddsText(tooltip.lore)"></div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { withBase } from 'vitepress'
import { LAND_ODDS_PAGES, LAND_ODDS_SUMMARY, type LandOddsItem } from '../data/landOddsData'
import { formatMinecraftText, type InlineEmojiEntry } from '../utils/minecraftText'
import { useMcTooltip } from '../utils/useMcTooltip'

interface SelectedDetail {
  key: string
  icon: string
  rawName: string
  title: string
  lore: string
}

const { tooltipRef, tooltip, isMobileView, showTooltip, hideTooltip } = useMcTooltip()

const currentPage = ref(1)
const selectedDetail = ref<SelectedDetail | null>(null)

const inlineEmojiMap: Record<string, InlineEmojiEntry> = {
  click: { src: withBase('/textures/emoji/click.png'), alt: '點擊' }
}

function formatOddsText(text: string): string {
  return formatMinecraftText(text, inlineEmojiMap)
}

watch(isMobileView, (mobile) => {
  if (!mobile) {
    selectedDetail.value = null
  }
})

const totalPages = computed(() => Math.max(1, LAND_ODDS_PAGES.length))
const prevPageTooltip = computed(() =>
  currentPage.value > 1 ? '[click] &f機率上頁' : '&#787878機率上頁'
)
const nextPageTooltip = computed(() =>
  currentPage.value < totalPages.value ? '[click] &f機率下頁' : '&#787878機率下頁'
)

const currentList = computed<LandOddsItem[]>(() => {
  const pageIdx = Math.min(Math.max(1, currentPage.value), totalPages.value) - 1
  return LAND_ODDS_PAGES[pageIdx] || []
})

function getItem(row: number, col: number): LandOddsItem | undefined {
  return currentList.value[row * 9 + col]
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

function onSlotEnter(event: MouseEvent | FocusEvent, item?: LandOddsItem) {
  if (!item) {
    hideTooltip()
    return
  }
  showTooltip(event as MouseEvent, item.name, item.lore)
}

function onSlotClick(row: number, col: number, item?: LandOddsItem) {
  if (!item) {
    selectedDetail.value = null
    return
  }
  if (!isMobileView.value) return
  const key = `slot-${row}-${col}`
  selectedDetail.value =
    selectedDetail.value?.key === key
      ? null
      : {
          key,
          icon: item.icon,
          rawName: item.rawName,
          title: item.name,
          lore: item.lore
        }
}

function onSummaryFocus(event: FocusEvent) {
  showTooltip(event as unknown as MouseEvent, LAND_ODDS_SUMMARY.title, LAND_ODDS_SUMMARY.lore)
}

function onSummaryClick() {
  if (!isMobileView.value) return
  selectedDetail.value =
    selectedDetail.value?.key === 'summary'
      ? null
      : {
          key: 'summary',
          icon: '/textures/item/menu/question.png',
          rawName: LAND_ODDS_SUMMARY.rawName,
          title: LAND_ODDS_SUMMARY.title,
          lore: LAND_ODDS_SUMMARY.lore
        }
}
</script>

<style scoped>
.mc-odds-container {
  width: 100%;
  max-width: 528px;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.mc-odds-canvas {
  position: relative;
  width: 100%;
  max-width: 528px;
  height: auto;
  aspect-ratio: 176 / 144;
  background-size: 100% 100%;
  background-repeat: no-repeat;
  image-rendering: pixelated;
  image-rendering: crisp-edges;
  filter: drop-shadow(0 10px 24px rgba(0, 0, 0, 0.45));
}

.mc-odds-slot.selected .mc-slot-highlight {
  opacity: 1;
  background-color: rgba(255, 255, 255, 0.35);
  box-shadow: inset 0 0 0 2px #ffaa00;
}

.mc-ctrl-btn {
  cursor: pointer;
}

.mc-ctrl-btn.disabled {
  cursor: not-allowed;
  opacity: 0.8;
}

@media (hover: hover) {
  .mc-odds-slot.hasItem:hover .mc-slot-highlight,
  .mc-ctrl-btn:hover:not(.disabled) .mc-slot-highlight {
    opacity: 1;
  }
}

@media (max-width: 768px), (hover: none), (pointer: coarse) {
  .mc-odds-slot.hasItem {
    cursor: pointer;
  }
}

.mc-odds-tooltip .tooltip-lore {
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
