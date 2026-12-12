<template>
  <div class="mc-gui-wrapper">
    <div class="mc-paged-grid-container">
      <!-- 畫布：176x144, 3 倍像素比 (528x432) -->
      <div
        role="region"
        :aria-label="ariaLabel"
        class="mc-paged-grid-canvas"
        :style="{ '--mc-gui-bg': `url(${withBase(bg)})` }"
      >
        <!-- 9x5 = 45 個格子槽位 -->
        <template v-for="row in 5" :key="'row-' + row">
          <div
            v-for="col in 9"
            :key="'slot-' + row + '-' + col"
            :role="getItem(row - 1, col - 1) ? 'button' : undefined"
            :tabindex="getItem(row - 1, col - 1) ? 0 : undefined"
            :aria-label="getItem(row - 1, col - 1)?.rawName"
            class="mc-pos-item mc-paged-grid-slot"
            :class="{
              hasItem: !!getItem(row - 1, col - 1),
              clickable: !!(getItem(row - 1, col - 1)?.anchor || getItem(row - 1, col - 1)?.link),
              selected: isMobileView && selectedDetail?.key === `slot-${row}-${col}`
            }"
            :style="{
              left: ((7 + (col - 1) * 18) / 176) * 100 + '%',
              top: ((23 + (row - 1) * 18) / 144) * 100 + '%',
              width: (18 / 176) * 100 + '%',
              height: (18 / 144) * 100 + '%'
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

        <!-- 額外底部功能槽位（例如領地機率中央「?」） -->
        <div
          v-for="extra in extraSlots"
          :key="`extra-${extra.key}`"
          role="button"
          tabindex="0"
          :aria-label="extra.ariaLabel ?? extra.rawName"
          class="mc-pos-item mc-paged-grid-slot hasItem"
          :class="{ selected: isMobileView && selectedDetail?.key === `extra-${extra.key}` }"
          :style="{
            left: (extra.x / 176) * 100 + '%',
            top: (extra.y / 144) * 100 + '%',
            width: ((extra.w ?? 18) / 176) * 100 + '%',
            height: ((extra.h ?? 18) / 144) * 100 + '%'
          }"
          @mouseenter="onExtraEnter($event, extra)"
          @mouseleave="hideTooltip"
          @focus="onExtraEnter($event, extra)"
          @blur="hideTooltip"
          @click="onExtraClick(extra)"
          @keydown.enter.prevent="onExtraClick(extra)"
          @keydown.space.prevent="onExtraClick(extra)"
        >
          <div class="mc-slot-highlight"></div>
          <img
            :src="withBase(extra.icon)"
            :alt="extra.rawName"
            class="mc-pixel-icon"
          />
        </div>

        <!-- 底部功能列：上一頁箭頭 (←) -->
        <div
          role="button"
          :tabindex="currentPage > 1 ? 0 : -1"
          :aria-disabled="currentPage <= 1 ? 'true' : undefined"
          :aria-label="prevLabel"
          class="mc-pos-item mc-ctrl-btn"
          :class="{
            disabled: currentPage <= 1,
            'use-after-highlight': !resolvedPageButtons.useHighlightBox
          }"
          :style="{
            left: (resolvedPageButtons.prevX / 176) * 100 + '%',
            top: (resolvedPageButtons.y / 144) * 100 + '%',
            width: (resolvedPageButtons.size / 176) * 100 + '%',
            height: (resolvedPageButtons.size / 144) * 100 + '%'
          }"
          @mouseenter="onCtrlEnter($event, prevPageTooltip)"
          @mouseleave="hideTooltip"
          @click="prevPage"
          @keydown.enter.prevent="prevPage"
          @keydown.space.prevent="prevPage"
        >
          <div
            v-if="resolvedPageButtons.useHighlightBox && currentPage > 1"
            class="mc-slot-highlight"
          ></div>
          <img
            :src="
              withBase(
                currentPage > 1
                  ? '/textures/item/menu/last_page_on.png'
                  : '/textures/item/menu/last_page_off.png'
              )
            "
            :alt="prevLabel"
            class="mc-pixel-icon"
          />
        </div>

        <!-- 底部功能列：下一頁箭頭 (→) -->
        <div
          role="button"
          :tabindex="currentPage < totalPages ? 0 : -1"
          :aria-disabled="currentPage >= totalPages ? 'true' : undefined"
          :aria-label="nextLabel"
          class="mc-pos-item mc-ctrl-btn"
          :class="{
            disabled: currentPage >= totalPages,
            'use-after-highlight': !resolvedPageButtons.useHighlightBox
          }"
          :style="{
            left: (resolvedPageButtons.nextX / 176) * 100 + '%',
            top: (resolvedPageButtons.y / 144) * 100 + '%',
            width: (resolvedPageButtons.size / 176) * 100 + '%',
            height: (resolvedPageButtons.size / 144) * 100 + '%'
          }"
          @mouseenter="onCtrlEnter($event, nextPageTooltip)"
          @mouseleave="hideTooltip"
          @click="nextPage"
          @keydown.enter.prevent="nextPage"
          @keydown.space.prevent="nextPage"
        >
          <div
            v-if="resolvedPageButtons.useHighlightBox && currentPage < totalPages"
            class="mc-slot-highlight"
          ></div>
          <img
            :src="
              withBase(
                currentPage < totalPages
                  ? '/textures/item/menu/next_page_on.png'
                  : '/textures/item/menu/next_page_off.png'
              )
            "
            :alt="nextLabel"
            class="mc-pixel-icon"
          />
        </div>
      </div>

      <!-- 手機版點擊詳情卡 / 操作提示 -->
      <div v-if="isMobileView && selectedDetail" class="mc-mobile-detail-card">
        <div class="mc-detail-header">
          <img :src="withBase(selectedDetail.icon)" :alt="selectedDetail.rawName" class="mc-detail-icon" />
          <div class="mc-detail-title" v-html="formatGridText(selectedDetail.title)"></div>
          <button
            type="button"
            class="mc-detail-close"
            aria-label="關閉詳情"
            @click="selectedDetail = null"
          >✕</button>
        </div>
        <div v-if="selectedDetail.lore" class="mc-detail-lore" v-html="formatGridText(selectedDetail.lore)"></div>
        <div v-if="selectedDetail.link || hasAnchorTarget(selectedDetail.anchor)" class="mc-detail-actions">
          <a v-if="selectedDetail.link" :href="withBase(selectedDetail.link)" class="mc-detail-action">
            前往頁面 →
          </a>
          <button
            v-else-if="hasAnchorTarget(selectedDetail.anchor)"
            type="button"
            class="mc-detail-action"
            @click="scrollToAnchor(selectedDetail.anchor)"
          >
            跳至詳細說明 ↓
          </button>
        </div>
      </div>
      <div v-else-if="isMobileView" class="mc-mobile-hint">
        {{ mobileHint }}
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
      class="mc-floating-tooltip"
      :class="{
        visible: tooltip.visible,
        'placement-bottom': tooltip.placement === 'bottom',
        'is-relaxed-lore': tooltipLoreGap === 'relaxed'
      }"
      :style="{ left: tooltip.x + 'px', top: tooltip.y + 'px' }"
    >
      <div class="tooltip-title" v-html="formatGridText(tooltip.title)"></div>
      <div v-if="tooltip.lore" class="tooltip-lore" v-html="formatGridText(tooltip.lore)"></div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRouter, withBase } from 'vitepress'
import { formatMinecraftText, type InlineEmojiEntry } from '../utils/minecraftText'
import { hasAnchorTarget, scrollToAnchor } from '../utils/mcReelGui'
import { useMcTooltip } from '../utils/useMcTooltip'

export interface McPagedGridItem {
  id: string
  name: string
  rawName: string
  icon: string
  lore: string
  link?: string
  anchor?: string
}

export interface McPagedGridExtraSlot {
  key: string
  x: number
  y: number
  w?: number
  h?: number
  icon: string
  rawName: string
  title: string
  lore: string
  ariaLabel?: string
}

export interface McPagedGridPageButtons {
  prevX: number
  nextX: number
  y: number
  size: number
  useHighlightBox?: boolean
}

interface SelectedDetail {
  key: string
  icon: string
  rawName: string
  title: string
  lore: string
  link?: string
  anchor?: string
}

const props = withDefaults(
  defineProps<{
    bg: string
    pages?: McPagedGridItem[][]
    items?: McPagedGridItem[]
    initialPage?: number
    ariaLabel?: string
    prevLabel?: string
    nextLabel?: string
    mobileHint?: string
    extraSlots?: McPagedGridExtraSlot[]
    pageButtons?: McPagedGridPageButtons
    tooltipLoreGap?: 'compact' | 'relaxed'
    resetPageKey?: string | number
  }>(),
  {
    pages: undefined,
    items: () => [],
    initialPage: 1,
    ariaLabel: '圖鑑介面',
    prevLabel: '上一頁',
    nextLabel: '下一頁',
    mobileHint: '點擊格子查看詳細資訊',
    extraSlots: () => [],
    pageButtons: () => ({
      prevX: 115,
      nextX: 133,
      y: 118,
      size: 18,
      useHighlightBox: true
    }),
    tooltipLoreGap: 'relaxed',
    resetPageKey: undefined
  }
)

const router = useRouter()
const { tooltipRef, tooltip, isMobileView, showTooltip, hideTooltip } = useMcTooltip()

const currentPage = ref(props.initialPage)
const selectedDetail = ref<SelectedDetail | null>(null)

const resolvedPageButtons = computed<McPagedGridPageButtons>(() => ({
  prevX: props.pageButtons.prevX,
  nextX: props.pageButtons.nextX,
  y: props.pageButtons.y,
  size: props.pageButtons.size,
  useHighlightBox: props.pageButtons.useHighlightBox ?? true
}))

const inlineEmojiMap: Record<string, InlineEmojiEntry> = {
  click: { src: withBase('/textures/emoji/click.png'), alt: '點擊' }
}

function formatGridText(text: string): string {
  return formatMinecraftText(text, inlineEmojiMap)
}

watch(isMobileView, (mobile) => {
  if (!mobile) {
    selectedDetail.value = null
  }
})

watch(
  () => props.resetPageKey,
  () => {
    currentPage.value = 1
    selectedDetail.value = null
    hideTooltip()
  }
)

const computedPages = computed<McPagedGridItem[][]>(() => {
  if (props.pages && props.pages.length > 0) {
    return props.pages
  }
  if (props.items && props.items.length > 0) {
    const res: McPagedGridItem[][] = []
    const chunkSize = 45
    for (let i = 0; i < props.items.length; i += chunkSize) {
      res.push(props.items.slice(i, i + chunkSize))
    }
    return res
  }
  return [[]]
})

const totalPages = computed(() => Math.max(1, computedPages.value.length))
const prevPageTooltip = computed(() =>
  currentPage.value > 1 ? `[click] &f${props.prevLabel}` : `&#787878${props.prevLabel}`
)
const nextPageTooltip = computed(() =>
  currentPage.value < totalPages.value ? `[click] &f${props.nextLabel}` : `&#787878${props.nextLabel}`
)

const currentList = computed<McPagedGridItem[]>(() => {
  const pageIdx = Math.min(Math.max(1, currentPage.value), totalPages.value) - 1
  return computedPages.value[pageIdx] || []
})

function getItem(row: number, col: number): McPagedGridItem | undefined {
  return currentList.value[row * 9 + col]
}

function prevPage(): void {
  if (currentPage.value > 1) {
    currentPage.value--
    selectedDetail.value = null
    hideTooltip()
  }
}

function nextPage(): void {
  if (currentPage.value < totalPages.value) {
    currentPage.value++
    selectedDetail.value = null
    hideTooltip()
  }
}

function onSlotEnter(event: MouseEvent | FocusEvent, item?: McPagedGridItem): void {
  if (!item || isMobileView.value) {
    hideTooltip()
    return
  }
  showTooltip(event as MouseEvent, item.name, item.lore)
}

function onExtraEnter(event: MouseEvent | FocusEvent, extra: McPagedGridExtraSlot): void {
  if (isMobileView.value) {
    hideTooltip()
    return
  }
  showTooltip(event as MouseEvent, extra.title, extra.lore)
}

function onCtrlEnter(event: MouseEvent, text: string): void {
  if (isMobileView.value) return
  showTooltip(event, text)
}

function onSlotClick(row: number, col: number, item?: McPagedGridItem): void {
  if (!item) {
    selectedDetail.value = null
    return
  }

  if (isMobileView.value) {
    const key = `slot-${row}-${col}`
    selectedDetail.value =
      selectedDetail.value?.key === key
        ? null
        : {
            key,
            icon: item.icon,
            rawName: item.rawName,
            title: item.name,
            lore: item.lore,
            link: item.link,
            anchor: item.anchor
          }
    return
  }

  if (item.link) {
    if (/^https?:\/\//.test(item.link)) {
      window.location.href = item.link
    } else {
      router.go(withBase(item.link))
    }
    return
  }

  if (item.anchor) {
    scrollToAnchor(item.anchor)
  }
}

function onExtraClick(extra: McPagedGridExtraSlot): void {
  if (!isMobileView.value) return
  const key = `extra-${extra.key}`
  selectedDetail.value =
    selectedDetail.value?.key === key
      ? null
      : {
          key,
          icon: extra.icon,
          rawName: extra.rawName,
          title: extra.title,
          lore: extra.lore
        }
}
</script>

<style scoped>
.mc-paged-grid-container {
  width: 100%;
  max-width: 528px;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.mc-paged-grid-canvas {
  position: relative;
  isolation: isolate;
  width: 100%;
  max-width: 528px;
  aspect-ratio: 176 / 144;
  height: auto;
}

.mc-paged-grid-canvas::before {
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

.mc-paged-grid-slot {
  z-index: 1;
  cursor: default;
}

.mc-paged-grid-slot.clickable {
  cursor: pointer;
}

.mc-paged-grid-slot.selected .mc-slot-highlight {
  opacity: 1;
  background-color: rgba(255, 255, 255, 0.35);
  box-shadow: inset 0 0 0 2px #ffaa00;
}

.mc-ctrl-btn {
  z-index: 1;
  cursor: pointer;
}

.mc-ctrl-btn.use-after-highlight .mc-pixel-icon {
  width: 100%;
  height: 100%;
}

.mc-ctrl-btn.use-after-highlight::after {
  content: '';
  position: absolute;
  inset: 0;
  background-color: rgba(255, 255, 255, 0.45);
  opacity: 0;
  transition: opacity 0.05s ease-in-out;
  pointer-events: none;
  z-index: 2;
}

.mc-ctrl-btn.disabled {
  cursor: not-allowed;
  opacity: 0.8;
}

@media (hover: hover) {
  .mc-paged-grid-slot.hasItem:hover .mc-slot-highlight,
  .mc-ctrl-btn:not(.disabled):not(.use-after-highlight):hover .mc-slot-highlight {
    opacity: 1;
  }

  .mc-ctrl-btn.use-after-highlight:hover:not(.disabled)::after {
    opacity: 1;
  }
}

@media (max-width: 768px), (hover: none), (pointer: coarse) {
  .mc-paged-grid-slot.hasItem {
    cursor: pointer;
  }
}

.mc-floating-tooltip.is-relaxed-lore .tooltip-lore {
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
