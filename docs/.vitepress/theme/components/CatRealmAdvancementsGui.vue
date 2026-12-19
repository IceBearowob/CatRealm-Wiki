<template>
  <McReelPreviewGui
    v-if="props.view === 'tabs'"
    bg="/textures/gui/advancement_tree.png"
    label="進度分頁總覽介面預覽"
    :width="176"
    :height="54"
    :slots="TAB_SLOTS"
    mobile-hint="點擊上方分頁圖示切換並查看對應進度樹"
    :emoji-map="inlineEmojiMap"
  />

  <div v-else class="mc-gui-wrapper">
    <div class="mc-preview-container">
      <!-- 頂部分頁切換列 -->
      <div class="mc-adv-toolbar">
        <div class="mc-adv-control-group" role="tablist" aria-label="進度分頁切換">
          <button
            v-for="tab in ADVANCEMENT_TABS"
            :key="tab.id"
            type="button"
            role="tab"
            :aria-selected="activeTabId === tab.id"
            class="mc-preview-tab-btn mc-adv-tab-btn"
            :class="{ active: activeTabId === tab.id }"
            @click="selectTab(tab.id)"
          >
            <img
              :src="withBase(tab.icon)"
              alt=""
              aria-hidden="true"
              class="mc-adv-tab-icon"
            />
            <span>{{ tab.label }}</span>
          </button>
        </div>

        <!-- 垂直捲動控制（僅當進度樹超過 6 列時顯示） -->
        <div
          v-if="canScroll"
          class="mc-adv-control-group mc-adv-scroll-group"
          role="group"
          aria-label="進度樹視角捲動"
        >
          <button
            v-if="currentTree.totalRows > 10"
            type="button"
            class="mc-preview-tab-btn"
            :disabled="scrollRow <= currentTree.minScrollRow"
            @click="setScrollRow(currentTree.minScrollRow)"
          >
            ⤒ 頂部
          </button>
          <button
            type="button"
            class="mc-preview-tab-btn"
            :disabled="scrollRow <= currentTree.minScrollRow"
            @click="stepScroll(-scrollStep)"
          >
            ▲ 上移
          </button>
          <button
            type="button"
            class="mc-preview-tab-btn mc-adv-pos-btn"
            title="回到根進度視角"
            @click="setScrollRow(0)"
          >
            第 {{ visibleStartRow }}–{{ visibleEndRow }} / {{ currentTree.totalRows }} 列
          </button>
          <button
            type="button"
            class="mc-preview-tab-btn"
            :disabled="scrollRow >= currentTree.maxScrollRow"
            @click="stepScroll(scrollStep)"
          >
            ▼ 下移
          </button>
          <button
            v-if="currentTree.totalRows > 10"
            type="button"
            class="mc-preview-tab-btn"
            :disabled="scrollRow >= currentTree.maxScrollRow"
            @click="setScrollRow(currentTree.maxScrollRow)"
          >
            ⤓ 底部
          </button>
        </div>
      </div>

      <div
        role="region"
        :aria-label="`${currentTab.label}進度樹介面預覽`"
        class="mc-preview-canvas mc-adv-canvas"
        :style="{
          aspectRatio: '176 / 144',
          '--mc-gui-bg': `url(${withBase(currentTab.bg)})`
        }"
      >
        <div
          ref="viewportRef"
          class="mc-adv-viewport"
          :class="{
            'is-scrollable': canScroll,
            'is-dragging': isMouseDragging || isTouchDragging,
            'is-touch-drag-ready': isTouchDragging
          }"
          @pointerdown="onPointerDown"
          @pointermove="onPointerMove"
          @pointerup="onPointerUp"
          @pointercancel="onPointerUp"
          @wheel="onWheel"
          @touchstart.passive="onTouchStart"
          @touchmove="onTouchMove"
          @touchend="onTouchEnd"
          @touchcancel="onTouchEnd"
        >
          <div
            class="mc-adv-track"
            :style="{
              height: `${(displayRows / ADVANCEMENT_VIEWPORT_ROWS) * 100}%`,
              transform: `translateY(${-((scrollRow - trackStartRow) / displayRows) * 100}%)`
            }"
          >
            <div
              v-for="cell in currentTree.cells"
              :key="`${activeTabId}-${cell.key}`"
              class="mc-pos-item mc-adv-cell"
              :class="{
                'has-node': !!cell.node,
                'is-empty-nav': canScroll && !cell.node && isEdgeNavRow(cell.row),
                selected: isMobileView && selectedKey === cell.key
              }"
              :style="{
                left: (cell.col / ADVANCEMENT_VIEWPORT_COLS) * 100 + '%',
                top: ((cell.row - trackStartRow) / displayRows) * 100 + '%',
                width: (1 / ADVANCEMENT_VIEWPORT_COLS) * 100 + '%',
                height: (1 / displayRows) * 100 + '%'
              }"
              :role="cell.node ? 'button' : undefined"
              :tabindex="cell.node ? 0 : undefined"
              :aria-label="cell.node ? cell.node.alt : undefined"
              @mouseenter="cell.node && onNodeHover($event, cell.node)"
              @mouseleave="cell.node && hideTooltip()"
              @focus="cell.node && onNodeHover($event, cell.node)"
              @blur="cell.node && hideTooltip()"
              @click="onCellClick(cell)"
              @keydown.enter.prevent="onCellClick(cell)"
              @keydown.space.prevent="onCellClick(cell)"
            >
              <!-- 進度樹連線（18x18 貼圖） -->
              <img
                v-for="dir in cell.lines"
                :key="dir"
                :src="withBase(LINE_TEXTURES[dir])"
                alt=""
                aria-hidden="true"
                class="mc-adv-line"
              />

              <!-- 金色進度框與圖示 -->
              <template v-if="cell.node">
                <div class="mc-slot-highlight mc-adv-highlight"></div>
                <img
                  :src="withBase(DONE_FRAME_TEXTURES[cell.node.frame])"
                  alt=""
                  aria-hidden="true"
                  class="mc-adv-frame"
                />
                <img
                  :src="withBase(cell.node.icon)"
                  :alt="cell.node.alt"
                  class="mc-adv-icon"
                />
              </template>
            </div>
          </div>
        </div>
      </div>

      <!-- 手機版詳情卡 / 提示 -->
      <div v-if="isMobileView && selectedNode" class="mc-mobile-detail-card">
        <div class="mc-detail-header">
          <img
            :src="withBase(selectedNode.icon)"
            :alt="selectedNode.alt"
            class="mc-detail-icon"
          />
          <div class="mc-detail-title" v-html="formatText(selectedNode.title)"></div>
          <button
            type="button"
            class="mc-detail-close"
            aria-label="關閉詳情"
            @click="selectedKey = null"
          >✕</button>
        </div>
        <div class="mc-detail-lore" v-html="formatText(buildNodeLore(selectedNode))"></div>
      </div>
      <div v-else class="mc-adv-hint">
        {{ hintText }}
      </div>
    </div>

    <!-- Minecraft 經典黑紫 Tooltip -->
    <div
      ref="tooltipRef"
      class="mc-floating-tooltip mc-preview-tooltip"
      :class="{ visible: tooltip.visible, 'placement-bottom': tooltip.placement === 'bottom' }"
      :style="{ left: tooltip.x + 'px', top: tooltip.y + 'px' }"
    >
      <div class="tooltip-title" v-html="formatText(tooltip.title)"></div>
      <div v-if="tooltip.lore" class="tooltip-lore" v-html="formatText(tooltip.lore)"></div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { withBase } from 'vitepress'
import { formatMinecraftText, type InlineEmojiEntry } from '../utils/minecraftText'
import type { McGuiPreviewSlot } from '../utils/mcReelGui'
import { useMcTooltip } from '../utils/useMcTooltip'
import {
  ADVANCEMENT_TABS,
  ADVANCEMENT_TREES,
  ADVANCEMENT_VIEWPORT_COLS,
  ADVANCEMENT_VIEWPORT_ROWS,
  type AdvancementNode,
  type AdvancementTabId,
  type FrameType,
  type LineDir,
  type TreeCell
} from '../data/advancementData'
import McReelPreviewGui from './McReelPreviewGui.vue'

type AdvancementsView = 'tabs' | 'tree' | 'catrealm'

const props = withDefaults(
  defineProps<{
    view?: AdvancementsView
  }>(),
  {
    view: 'tabs'
  }
)

// 模組層級共用分頁狀態，讓上方「分頁總覽」與下方「進度樹」同步切換
const activeTabId = ref<AdvancementTabId>('story')

const inlineEmojiMap: Record<string, InlineEmojiEntry> = {
  click: { src: withBase('/textures/emoji/click.png'), alt: '點擊' }
}

const LINE_TEXTURES: Record<LineDir, string> = {
  up: '/textures/gui/advancement_tree/tile/line_up.png',
  down: '/textures/gui/advancement_tree/tile/line_down.png',
  left: '/textures/gui/advancement_tree/tile/line_left.png',
  right: '/textures/gui/advancement_tree/tile/line_right.png'
}

const DONE_FRAME_TEXTURES: Record<FrameType, string> = {
  task: '/textures/gui/advancement_tree/tile/task_done.png',
  goal: '/textures/gui/advancement_tree/tile/goal_done.png',
  challenge: '/textures/gui/advancement_tree/tile/challenge_done.png'
}

const TAB_SLOTS: readonly McGuiPreviewSlot[] = ADVANCEMENT_TABS.map((tab) => ({
  key: `tab_${tab.id}`,
  x: tab.slotX,
  y: 23,
  icon: tab.icon,
  alt: `${tab.label}分頁`,
  title: tab.title,
  lore: `&7${tab.subtitle}\n[click] 查看進度`,
  anchor: 'advancement-tree',
  actionLabel: `切換並查看「${tab.label}」進度樹 ↓`,
  onSelect: () => {
    activeTabId.value = tab.id
  }
}))

const { tooltipRef, tooltip, isMobileView, showTooltip, hideTooltip } = useMcTooltip()

const scrollRow = ref(0)
const selectedKey = ref<string | null>(null)
const viewportRef = ref<HTMLElement | null>(null)

// 桌機滑鼠上下拖曳平移狀態
const isMouseDragging = ref(false)
let mouseStartY = 0
let suppressNextClick = false

// 手機長按拖曳平移狀態
const isTouchDragging = ref(false)
let touchHoldTimer: ReturnType<typeof setTimeout> | null = null
let touchStartY = 0

const currentTab = computed(
  () => ADVANCEMENT_TABS.find((t) => t.id === activeTabId.value) ?? ADVANCEMENT_TABS[0]
)

const currentTree = computed(() => ADVANCEMENT_TREES[activeTabId.value])

const trackStartRow = computed(() => Math.min(0, currentTree.value.minRow))
const displayRows = computed(() =>
  Math.max(ADVANCEMENT_VIEWPORT_ROWS, currentTree.value.totalRows)
)
const canScroll = computed(
  () => currentTree.value.maxScrollRow > currentTree.value.minScrollRow
)
const scrollStep = computed(() => (currentTree.value.totalRows > 12 ? 3 : 1))

const visibleStartRow = computed(() => scrollRow.value - currentTree.value.minRow + 1)
const visibleEndRow = computed(() =>
  Math.min(
    currentTree.value.totalRows,
    visibleStartRow.value + ADVANCEMENT_VIEWPORT_ROWS - 1
  )
)

const selectedNode = computed<AdvancementNode | null>(() => {
  if (!selectedKey.value) return null
  return currentTree.value.nodeMap.get(selectedKey.value) ?? null
})

const hintText = computed(() => {
  if (!canScroll.value) {
    return isMobileView.value ? '點擊進度查看說明' : '滑鼠懸浮查看說明'
  }
  return isMobileView.value
    ? '點擊進度查看說明；長按畫面並上下滑動（或點上方按鈕）可移動進度樹視角'
    : '滑鼠懸浮查看說明；上下拖曳、滾輪或點擊上方按鈕可捲動檢視所有進度'
})

watch(activeTabId, () => {
  scrollRow.value = 0
  selectedKey.value = null
  hideTooltip()
})

watch(isMobileView, (mobile) => {
  if (!mobile) {
    selectedKey.value = null
  }
})

function selectTab(tabId: AdvancementTabId): void {
  if (activeTabId.value === tabId) return
  activeTabId.value = tabId
}

function clampScrollRow(row: number): number {
  const { minScrollRow, maxScrollRow } = currentTree.value
  return Math.max(minScrollRow, Math.min(maxScrollRow, row))
}

function setScrollRow(row: number): void {
  scrollRow.value = clampScrollRow(row)
  hideTooltip()
}

function stepScroll(delta: number): void {
  setScrollRow(scrollRow.value + delta)
}

function isEdgeNavRow(row: number): boolean {
  return (
    (row === scrollRow.value && scrollRow.value > currentTree.value.minScrollRow) ||
    (row === scrollRow.value + ADVANCEMENT_VIEWPORT_ROWS - 1 &&
      scrollRow.value < currentTree.value.maxScrollRow)
  )
}

function formatText(text: string): string {
  return formatMinecraftText(text, inlineEmojiMap)
}

function buildNodeLore(node: AdvancementNode): string {
  const color = node.frame === 'challenge' ? '&5' : '&a'
  return node.description
    .split('\n')
    .map((line) => `${color}${line}`)
    .join('\n')
}

function onNodeHover(event: MouseEvent | FocusEvent, node: AdvancementNode): void {
  if (isMobileView.value || isMouseDragging.value) return
  showTooltip(event as MouseEvent, node.title, buildNodeLore(node))
}

function onCellClick(cell: TreeCell): void {
  if (suppressNextClick) {
    suppressNextClick = false
    return
  }
  if (cell.node) {
    if (isMobileView.value) {
      selectedKey.value = selectedKey.value === cell.key ? null : cell.key
    }
    return
  }
  if (!canScroll.value) return
  // 點擊目前畫面最上／最下列空白格比照遊戲內移動視角
  if (cell.row === scrollRow.value && scrollRow.value > currentTree.value.minScrollRow) {
    stepScroll(-1)
  } else if (
    cell.row === scrollRow.value + ADVANCEMENT_VIEWPORT_ROWS - 1 &&
    scrollRow.value < currentTree.value.maxScrollRow
  ) {
    stepScroll(1)
  }
}

function onPointerDown(e: PointerEvent): void {
  if (!canScroll.value || e.pointerType !== 'mouse' || e.button !== 0) return
  mouseStartY = e.clientY
  isMouseDragging.value = true
  suppressNextClick = false
  viewportRef.value?.setPointerCapture?.(e.pointerId)
}

function onPointerMove(e: PointerEvent): void {
  if (!canScroll.value || e.pointerType !== 'mouse' || !isMouseDragging.value) return
  const dy = e.clientY - mouseStartY
  if (Math.abs(dy) >= 24) {
    const steps = Math.trunc(dy / 24)
    if (steps !== 0) {
      suppressNextClick = true
      stepScroll(-steps)
      mouseStartY += steps * 24
    }
  }
}

function onPointerUp(e: PointerEvent): void {
  if (e.pointerType !== 'mouse') return
  isMouseDragging.value = false
  if (viewportRef.value?.hasPointerCapture?.(e.pointerId)) {
    viewportRef.value.releasePointerCapture(e.pointerId)
  }
}

function onWheel(e: WheelEvent): void {
  if (!canScroll.value) return
  if (e.deltaY < 0 && scrollRow.value > currentTree.value.minScrollRow) {
    e.preventDefault()
    stepScroll(-1)
  } else if (e.deltaY > 0 && scrollRow.value < currentTree.value.maxScrollRow) {
    e.preventDefault()
    stepScroll(1)
  }
}

function clearTouchHold(): void {
  if (touchHoldTimer !== null) {
    clearTimeout(touchHoldTimer)
    touchHoldTimer = null
  }
}

function onTouchStart(e: TouchEvent): void {
  if (!canScroll.value || e.touches.length !== 1) return
  clearTouchHold()
  isTouchDragging.value = false
  touchStartY = e.touches[0].clientY
  touchHoldTimer = setTimeout(() => {
    isTouchDragging.value = true
    suppressNextClick = true
  }, 240)
}

function onTouchMove(e: TouchEvent): void {
  if (!canScroll.value || e.touches.length !== 1) return
  const dy = e.touches[0].clientY - touchStartY
  if (!isTouchDragging.value) {
    if (Math.abs(dy) > 8) {
      clearTouchHold()
    }
    return
  }
  e.preventDefault()
  if (Math.abs(dy) >= 24) {
    const steps = Math.trunc(dy / 24)
    if (steps !== 0) {
      stepScroll(-steps)
      touchStartY += steps * 24
    }
  }
}

function onTouchEnd(): void {
  clearTouchHold()
  if (isTouchDragging.value) {
    isTouchDragging.value = false
    setTimeout(() => {
      suppressNextClick = false
    }, 50)
  }
}
</script>

<style scoped>
.mc-preview-container {
  width: 100%;
  max-width: 528px;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.mc-adv-toolbar {
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
}

.mc-adv-control-group {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 6px;
}

.mc-preview-tab-btn {
  padding: 5px 11px;
  border-radius: 6px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-2);
  font-size: 12.5px;
  line-height: 1.3;
  cursor: pointer;
  transition: border-color 0.15s ease, background-color 0.15s ease, color 0.15s ease;
}

.mc-preview-tab-btn:hover:not(:disabled) {
  border-color: var(--vp-c-brand-1);
}

.mc-preview-tab-btn:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.mc-preview-tab-btn.active {
  background: var(--vp-c-brand-soft);
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
  font-weight: 600;
}

.mc-adv-tab-btn {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 5px 10px;
}

.mc-adv-tab-icon {
  width: 16px;
  height: 16px;
  object-fit: contain;
  image-rendering: pixelated;
  image-rendering: crisp-edges;
  pointer-events: none;
  flex-shrink: 0;
}

.mc-adv-pos-btn {
  font-variant-numeric: tabular-nums;
  cursor: pointer;
}

.mc-adv-canvas {
  position: relative;
  isolation: isolate;
  width: 100%;
  max-width: 528px;
  height: auto;
}

.mc-adv-canvas::before {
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

.mc-adv-viewport {
  position: absolute;
  left: calc(7 / 176 * 100%);
  top: calc(23 / 144 * 100%);
  width: calc(162 / 176 * 100%);
  height: calc(108 / 144 * 100%);
  overflow: hidden;
  z-index: 1;
  touch-action: pan-y;
}

.mc-adv-viewport.is-scrollable {
  cursor: grab;
}

.mc-adv-viewport.is-dragging {
  cursor: grabbing;
}

.mc-adv-viewport.is-touch-drag-ready {
  box-shadow: inset 0 0 0 2px rgba(255, 170, 0, 0.85);
}

.mc-adv-track {
  position: relative;
  width: 100%;
  transition: transform 0.16s ease-out;
}

.mc-adv-cell {
  z-index: 1;
}

.mc-adv-cell.has-node,
.mc-adv-cell.is-empty-nav {
  cursor: pointer;
}

.mc-adv-line,
.mc-adv-frame {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: contain;
  image-rendering: pixelated;
  image-rendering: crisp-edges;
  pointer-events: none;
}

.mc-adv-line {
  z-index: 0;
}

.mc-adv-frame {
  z-index: 1;
}

.mc-adv-icon {
  position: relative;
  width: calc(12 / 18 * 100%);
  height: calc(12 / 18 * 100%);
  object-fit: contain;
  image-rendering: pixelated;
  image-rendering: crisp-edges;
  z-index: 2;
  pointer-events: none;
}

.mc-adv-highlight {
  z-index: 3;
}

.mc-adv-cell.selected .mc-adv-highlight {
  opacity: 1;
  background-color: rgba(255, 255, 255, 0.35);
  box-shadow: inset 0 0 0 2px #ffaa00;
}

@media (hover: hover) {
  .mc-adv-cell.has-node:hover .mc-adv-highlight {
    opacity: 1;
  }
}

.mc-adv-hint {
  width: 100%;
  margin-top: 10px;
  padding: 7px 12px;
  border-radius: 6px;
  font-size: 12.5px;
  text-align: center;
  color: var(--vp-c-text-2);
  background: var(--vp-c-bg-soft);
  border: 1px dashed var(--vp-c-divider);
  box-sizing: border-box;
}

.mc-preview-tooltip .tooltip-lore {
  margin-top: 10px;
}
</style>
