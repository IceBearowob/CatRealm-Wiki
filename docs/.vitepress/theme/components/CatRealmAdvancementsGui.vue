<template>
  <McReelPreviewGui
    v-if="props.view === 'tabs'"
    bg="/textures/gui/advancement_tree.png"
    label="進度分頁總覽介面預覽"
    :width="176"
    :height="54"
    :slots="TAB_SLOTS"
    mobile-hint="點擊上方分頁圖示查看說明"
    :emoji-map="inlineEmojiMap"
  />

  <div v-else class="mc-gui-wrapper">
    <div class="mc-preview-container">
      <!-- 頂部控制列：視角切換 + 框線狀態預覽 -->
      <div class="mc-adv-toolbar">
        <div class="mc-adv-control-group" role="group" aria-label="進度樹視角切換">
          <button
            type="button"
            class="mc-preview-tab-btn"
            :class="{ active: scrollRow === -1 }"
            @click="setScrollRow(-1)"
          >
            ▲ 檢視上方（天空遺跡）
          </button>
          <button
            type="button"
            class="mc-preview-tab-btn"
            :class="{ active: scrollRow === 0 }"
            @click="setScrollRow(0)"
          >
            ▼ 檢視下方（陪玩）
          </button>
        </div>

        <div class="mc-adv-control-group" role="group" aria-label="進度框線狀態預覽">
          <button
            type="button"
            class="mc-preview-tab-btn"
            :class="{ active: showDone }"
            @click="showDone = true"
          >
            已完成（金色框）
          </button>
          <button
            type="button"
            class="mc-preview-tab-btn"
            :class="{ active: !showDone }"
            @click="showDone = false"
          >
            未完成（灰色框）
          </button>
        </div>
      </div>

      <div
        role="region"
        aria-label="貓域進度樹介面預覽"
        class="mc-preview-canvas mc-adv-canvas"
        :style="{
          aspectRatio: '176 / 144',
          '--mc-gui-bg': `url(${withBase('/textures/gui/advancement_tree/white_wool.png')})`
        }"
      >
        <div
          ref="viewportRef"
          class="mc-adv-viewport"
          :class="{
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
              transform: `translateY(${scrollRow === -1 ? '0%' : '-14.285714%'})`
            }"
          >
            <div
              v-for="cell in TREE_CELLS"
              :key="cell.key"
              class="mc-pos-item mc-adv-cell"
              :class="{
                'has-node': !!cell.node,
                'is-empty-nav': !cell.node && (cell.row === -1 || cell.row === 0 || cell.row === 5),
                selected: isMobileView && selectedKey === cell.key
              }"
              :style="{
                left: (cell.col / 9) * 100 + '%',
                top: ((cell.row + 1) / 7) * 100 + '%',
                width: (1 / 9) * 100 + '%',
                height: (1 / 7) * 100 + '%'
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

              <!-- 進度框與圖示 -->
              <template v-if="cell.node">
                <div class="mc-slot-highlight mc-adv-highlight"></div>
                <img
                  :src="withBase(getFrameTexture(cell.node.frame))"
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
        {{
          isMobileView
            ? '點擊進度查看說明；長按畫面並上下滑動（或點上方按鈕）可移動進度樹視角'
            : '滑鼠懸浮查看說明；上下拖曳、滾輪或點擊上方按鈕可切換上下列進度'
        }}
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
import McReelPreviewGui from './McReelPreviewGui.vue'

type AdvancementsView = 'tabs' | 'catrealm'
type LineDir = 'up' | 'down' | 'left' | 'right'
type FrameType = 'task' | 'goal' | 'challenge'

interface AdvancementNode {
  alt: string
  title: string
  description: string
  frame: FrameType
  icon: string
}

interface TreeCell {
  key: string
  row: number
  col: number
  lines: readonly LineDir[]
  node?: AdvancementNode
}

const props = withDefaults(
  defineProps<{
    view?: AdvancementsView
  }>(),
  {
    view: 'tabs'
  }
)

const inlineEmojiMap: Record<string, InlineEmojiEntry> = {
  click: { src: withBase('/textures/emoji/click.png'), alt: '點擊' }
}

const TAB_SLOTS: readonly McGuiPreviewSlot[] = [
  {
    key: 'tab_story',
    x: 25,
    y: 23,
    icon: '/textures/block/grass_block.png',
    alt: 'Minecraft（故事）分頁',
    title: '&fMinecraft',
    lore: '&7故事的起點與核心\n[click] 查看進度'
  },
  {
    key: 'tab_nether',
    x: 43,
    y: 23,
    icon: '/textures/block/nether_bricks.png',
    alt: '地獄分頁',
    title: '&f地獄',
    lore: '&7帶著夏裝\n[click] 查看進度'
  },
  {
    key: 'tab_end',
    x: 61,
    y: 23,
    icon: '/textures/block/end_stone.png',
    alt: '終界分頁',
    title: '&f終界',
    lore: '&7或者說開始？\n[click] 查看進度'
  },
  {
    key: 'tab_adventure',
    x: 97,
    y: 23,
    icon: '/textures/item/buried_treasure_map.png',
    alt: '冒險分頁',
    title: '&f冒險',
    lore: '&7冒險、探索與戰鬥\n[click] 查看進度'
  },
  {
    key: 'tab_husbandry',
    x: 115,
    y: 23,
    icon: '/textures/block/hay_block.png',
    alt: '農牧分頁',
    title: '&f農牧',
    lore: '&7世界充滿朋友與美食\n[click] 查看進度'
  },
  {
    key: 'tab_catrealm',
    x: 133,
    y: 23,
    icon: '/textures/item/menu/advancement/root.png',
    alt: '貓域分頁',
    title: '&f貓域',
    lore: '&7catrealm.net 的專屬任務！\n[click] 查看進度',
    anchor: 'catrealm-tree',
    actionLabel: '查看貓域進度樹 ↓'
  }
]

const LINE_TEXTURES: Record<LineDir, string> = {
  up: '/textures/gui/advancement_tree/tile/line_up.png',
  down: '/textures/gui/advancement_tree/tile/line_down.png',
  left: '/textures/gui/advancement_tree/tile/line_left.png',
  right: '/textures/gui/advancement_tree/tile/line_right.png'
}

const FRAME_TEXTURES: Record<FrameType, { open: string; done: string }> = {
  task: {
    open: '/textures/gui/advancement_tree/tile/task.png',
    done: '/textures/gui/advancement_tree/tile/task_done.png'
  },
  goal: {
    open: '/textures/gui/advancement_tree/tile/goal.png',
    done: '/textures/gui/advancement_tree/tile/goal_done.png'
  },
  challenge: {
    open: '/textures/gui/advancement_tree/tile/challenge.png',
    done: '/textures/gui/advancement_tree/tile/challenge_done.png'
  }
}

const NODE_MAP = new Map<string, { lines: readonly LineDir[]; node?: AdvancementNode }>([
  // row -1（最上方：點擊或往上拖曳可顯示）
  ['-1,1', { lines: ['down', 'right'] }],
  [
    '-1,2',
    {
      lines: ['left'],
      node: {
        alt: '完美的「天空遺跡」跑酷',
        title: '&f完美的「天空遺跡」跑酷',
        description: '完全沒有使用傳送功能通關「休閒跑酷」的「天空遺跡」地圖',
        frame: 'goal',
        icon: '/textures/block/stone_bricks.png'
      }
    }
  ],

  // row 0
  ['0,0', { lines: ['down', 'right'] }],
  [
    '0,1',
    {
      lines: ['left', 'up', 'right', 'down'],
      node: {
        alt: '矯若游龍',
        title: '&5矯若游龍',
        description: '完全沒有使用傳送功能通關「休閒跑酷」的所有地圖',
        frame: 'challenge',
        icon: '/textures/item/menu/advancement/perfect_parkours.png'
      }
    }
  ],
  [
    '0,2',
    {
      lines: ['left'],
      node: {
        alt: '完美的「石柱簇」跑酷',
        title: '&f完美的「石柱簇」跑酷',
        description: '完全沒有使用傳送功能通關「休閒跑酷」的「石柱簇」地圖',
        frame: 'goal',
        icon: '/textures/block/stone.png'
      }
    }
  ],

  // row 1
  ['1,0', { lines: ['up', 'down'] }],
  ['1,1', { lines: ['up', 'down', 'right'] }],
  [
    '1,2',
    {
      lines: ['left'],
      node: {
        alt: '完美的「太空船」跑酷',
        title: '&f完美的「太空船」跑酷',
        description: '完全沒有使用傳送功能通關「休閒跑酷」的「太空船」地圖',
        frame: 'goal',
        icon: '/textures/block/sculk.png'
      }
    }
  ],

  // row 2
  [
    '2,0',
    {
      lines: ['up', 'down'],
      node: {
        alt: '貓域',
        title: '&f貓域',
        description: 'catrealm.net 的專屬任務！',
        frame: 'task',
        icon: '/textures/item/menu/advancement/root.png'
      }
    }
  ],
  ['2,1', { lines: ['up', 'right'] }],
  [
    '2,2',
    {
      lines: ['left'],
      node: {
        alt: '完美的「中型地下城」跑酷',
        title: '&f完美的「中型地下城」跑酷',
        description: '完全沒有使用傳送功能通關「休閒跑酷」的「中型地下城」地圖',
        frame: 'goal',
        icon: '/textures/block/mossy_cobblestone.png'
      }
    }
  ],

  // row 3：常態簽到進度線
  ['3,0', { lines: ['up', 'down', 'right'] }],
  [
    '3,1',
    {
      lines: ['left', 'right'],
      node: {
        alt: '日復一日',
        title: '&f日復一日',
        description: '「常態簽到」累計 5 次',
        frame: 'task',
        icon: '/textures/item/menu/advancement/check_in_5d.png'
      }
    }
  ],
  [
    '3,2',
    {
      lines: ['left', 'right'],
      node: {
        alt: '日積月累',
        title: '&f日積月累',
        description: '「常態簽到」累計 30 次',
        frame: 'task',
        icon: '/textures/item/menu/advancement/check_in_30d.png'
      }
    }
  ],
  [
    '3,3',
    {
      lines: ['left', 'right'],
      node: {
        alt: '經年累月',
        title: '&f經年累月',
        description: '「常態簽到」累計 100 次',
        frame: 'goal',
        icon: '/textures/item/menu/advancement/check_in_100d.png'
      }
    }
  ],
  [
    '3,4',
    {
      lines: ['left', 'right'],
      node: {
        alt: '初心不忘',
        title: '&5初心不忘',
        description: '「常態簽到」累計 300 次',
        frame: 'challenge',
        icon: '/textures/item/menu/advancement/check_in_300d.png'
      }
    }
  ],
  [
    '3,5',
    {
      lines: ['left'],
      node: {
        alt: '歷久彌堅',
        title: '&5歷久彌堅',
        description: '「常態簽到」累計 1000 次',
        frame: 'challenge',
        icon: '/textures/item/menu/advancement/check_in_1000d.png'
      }
    }
  ],

  // row 4：結伴同行
  ['4,0', { lines: ['up', 'down', 'right'] }],
  [
    '4,1',
    {
      lines: ['left'],
      node: {
        alt: '結伴同行',
        title: '&f結伴同行',
        description: '第一次有人真的陪你玩',
        frame: 'task',
        icon: '/textures/item/menu/advancement/companioned.png'
      }
    }
  ],

  // row 5：陪玩引路人進度線
  ['5,0', { lines: ['up', 'right'] }],
  [
    '5,1',
    {
      lines: ['left', 'right'],
      node: {
        alt: '伸出援手',
        title: '&f伸出援手',
        description: '第一次真的陪到一位玩家（一起待滿 10 分鐘、彼此都有說話）',
        frame: 'task',
        icon: '/textures/item/menu/advancement/accompany_1.png'
      }
    }
  ],
  [
    '5,2',
    {
      lines: ['left', 'right'],
      node: {
        alt: '熱心嚮導',
        title: '&5熱心嚮導',
        description: '真的陪過 5 位不同的玩家',
        frame: 'challenge',
        icon: '/textures/item/menu/advancement/accompany_5.png'
      }
    }
  ],
  [
    '5,3',
    {
      lines: ['left', 'right'],
      node: {
        alt: '識途老貓',
        title: '&5識途老貓',
        description: '真的陪過 20 位不同的玩家',
        frame: 'challenge',
        icon: '/textures/item/menu/advancement/accompany_20.png'
      }
    }
  ],
  [
    '5,4',
    {
      lines: ['left', 'right'],
      node: {
        alt: '良師益友',
        title: '&5良師益友',
        description: '真的陪過 50 位不同的玩家',
        frame: 'challenge',
        icon: '/textures/item/menu/advancement/accompany_50.png'
      }
    }
  ],
  [
    '5,5',
    {
      lines: ['left'],
      node: {
        alt: '貓域引路人',
        title: '&5貓域引路人',
        description: '真的陪過 100 位不同的玩家',
        frame: 'challenge',
        icon: '/textures/item/menu/advancement/accompany_100.png'
      }
    }
  ]
])

const TREE_CELLS: readonly TreeCell[] = (() => {
  const cells: TreeCell[] = []
  for (let row = -1; row <= 5; row++) {
    for (let col = 0; col < 9; col++) {
      const key = `${row},${col}`
      const entry = NODE_MAP.get(key)
      cells.push({
        key,
        row,
        col,
        lines: entry?.lines ?? [],
        node: entry?.node
      })
    }
  }
  return cells
})()

const { tooltipRef, tooltip, isMobileView, showTooltip, hideTooltip } = useMcTooltip()

const scrollRow = ref<-1 | 0>(0)
const showDone = ref(true)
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

const selectedNode = computed<AdvancementNode | null>(() => {
  if (!selectedKey.value) return null
  return NODE_MAP.get(selectedKey.value)?.node ?? null
})

watch(isMobileView, (mobile) => {
  if (!mobile) {
    selectedKey.value = null
  }
})

function formatText(text: string): string {
  return formatMinecraftText(text, inlineEmojiMap)
}

function getFrameTexture(frame: FrameType): string {
  return showDone.value ? FRAME_TEXTURES[frame].done : FRAME_TEXTURES[frame].open
}

function buildNodeLore(node: AdvancementNode): string {
  const status = showDone.value ? '&a已完成' : '&7未完成'
  return `&7${node.description}\n${status}`
}

function setScrollRow(row: -1 | 0): void {
  scrollRow.value = row
  hideTooltip()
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
  // 點擊最上／最下列空白格比照遊戲內移動視角
  if (cell.row === 0 && scrollRow.value === 0) {
    setScrollRow(-1)
  } else if (cell.row === 4 && scrollRow.value === -1) {
    setScrollRow(0)
  }
}

function onPointerDown(e: PointerEvent): void {
  if (e.pointerType !== 'mouse' || e.button !== 0) return
  mouseStartY = e.clientY
  isMouseDragging.value = true
  suppressNextClick = false
  viewportRef.value?.setPointerCapture?.(e.pointerId)
}

function onPointerMove(e: PointerEvent): void {
  if (e.pointerType !== 'mouse' || !isMouseDragging.value) return
  const dy = e.clientY - mouseStartY
  if (Math.abs(dy) >= 12) {
    suppressNextClick = true
    if (dy > 0) {
      setScrollRow(-1)
    } else {
      setScrollRow(0)
    }
    mouseStartY = e.clientY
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
  if (e.deltaY < 0 && scrollRow.value > -1) {
    e.preventDefault()
    setScrollRow(-1)
  } else if (e.deltaY > 0 && scrollRow.value < 0) {
    e.preventDefault()
    setScrollRow(0)
  }
}

function clearTouchHold(): void {
  if (touchHoldTimer !== null) {
    clearTimeout(touchHoldTimer)
    touchHoldTimer = null
  }
}

function onTouchStart(e: TouchEvent): void {
  if (e.touches.length !== 1) return
  clearTouchHold()
  isTouchDragging.value = false
  touchStartY = e.touches[0].clientY
  touchHoldTimer = setTimeout(() => {
    isTouchDragging.value = true
    suppressNextClick = true
  }, 240)
}

function onTouchMove(e: TouchEvent): void {
  if (e.touches.length !== 1) return
  const dy = e.touches[0].clientY - touchStartY
  if (!isTouchDragging.value) {
    // 尚未進入長按模式就滑動（使用者在滑網頁），取消長按計時
    if (Math.abs(dy) > 8) {
      clearTouchHold()
    }
    return
  }
  e.preventDefault()
  if (Math.abs(dy) >= 14) {
    if (dy > 0) {
      setScrollRow(-1)
    } else {
      setScrollRow(0)
    }
    touchStartY = e.touches[0].clientY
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
  flex-wrap: wrap;
  justify-content: center;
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
  cursor: pointer;
  transition: border-color 0.15s ease, background-color 0.15s ease, color 0.15s ease;
}

.mc-preview-tab-btn:hover {
  border-color: var(--vp-c-brand-1);
}

.mc-preview-tab-btn.active {
  background: var(--vp-c-brand-soft);
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
  font-weight: 600;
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
  cursor: grab;
  touch-action: pan-y;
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
  height: calc(7 / 6 * 100%);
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
