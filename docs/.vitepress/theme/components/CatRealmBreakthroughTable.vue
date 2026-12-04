<template>
  <div class="mc-gui-wrapper">
    <div class="mc-bt-container">
      <!-- 狀態切換按鈕列 -->
      <div class="mc-bt-tabs" role="tablist" aria-label="突破台介面狀態切換">
        <button
          v-for="tab in modeTabs"
          :key="tab.id"
          type="button"
          role="tab"
          :aria-selected="mode === tab.id"
          class="mc-bt-tab-btn"
          :class="{ active: mode === tab.id }"
          @click="setMode(tab.id)"
        >
          {{ tab.label }}
        </button>
      </div>

      <!-- 畫布：176x90 官方突破台材質，以 3 倍像素比 (528x270) 呈現 -->
      <div
        class="mc-bt-canvas"
        :style="{ backgroundImage: `url(${withBase('/textures/gui/enchant_breakthrough.png')})` }"
      >
        <div
          v-for="slot in visibleSlots"
          :key="slot.key"
          :role="slot.interactive !== false ? 'button' : undefined"
          :tabindex="slot.interactive !== false ? 0 : undefined"
          :aria-label="slot.interactive !== false ? slot.rawName : undefined"
          :aria-hidden="slot.interactive === false ? 'true' : undefined"
          class="mc-pos-item mc-bt-slot"
          :class="{
            'is-non-interactive': slot.interactive === false,
            selected: slot.interactive !== false && isMobileView && selectedSlotKey === slot.key
          }"
          :style="{
            left: (slot.x / 176 * 100) + '%',
            top: (slot.y / 90 * 100) + '%',
            width: (18 / 176 * 100) + '%',
            height: (18 / 90 * 100) + '%'
          }"
          @mouseenter="slot.interactive !== false && onSlotHover($event, slot)"
          @mouseleave="slot.interactive !== false && onSlotLeave()"
          @focus="slot.interactive !== false && onSlotHover($event as unknown as MouseEvent, slot)"
          @blur="slot.interactive !== false && onSlotLeave()"
          @click="slot.interactive !== false && onSlotClick(slot)"
          @keydown.enter.prevent="slot.interactive !== false && onSlotClick(slot)"
          @keydown.space.prevent="slot.interactive !== false && onSlotClick(slot)"
        >
          <div v-if="slot.interactive !== false" class="mc-slot-highlight"></div>
          <img
            v-if="slot.icon"
            :src="withBase(slot.icon)"
            :alt="slot.rawName"
            class="mc-pixel-icon"
            :class="{ 'is-enchanted': slot.enchanted }"
          />
          <span v-if="slot.count" class="mc-item-count" aria-hidden="true">{{ slot.count }}</span>
        </div>
      </div>

      <!-- 手機版點擊詳情卡 / 操作提示 -->
      <div v-if="isMobileView && selectedSlot" class="mc-mobile-detail-card">
        <div class="mc-detail-header">
          <img
            v-if="selectedSlot.icon"
            :src="withBase(selectedSlot.icon)"
            :alt="selectedSlot.rawName"
            class="mc-detail-icon"
            :class="{ 'is-enchanted': selectedSlot.enchanted }"
          />
          <div class="mc-detail-title" v-html="formatTableText(selectedSlot.title)"></div>
          <button
            type="button"
            class="mc-detail-close"
            aria-label="關閉詳情"
            @click="selectedSlotKey = null"
          >✕</button>
        </div>
        <div v-if="selectedSlot.lore" class="mc-detail-lore" v-html="formatTableText(selectedSlot.lore)"></div>
      </div>
      <div v-else-if="isMobileView" class="mc-mobile-hint">
        點擊突破台槽位或圖示查看說明
      </div>
    </div>

    <!-- Minecraft 經典黑紫 Tooltip 懸浮窗 -->
    <div
      ref="tooltipRef"
      class="mc-floating-tooltip"
      :class="{ visible: tooltip.visible, 'placement-bottom': tooltip.placement === 'bottom' }"
      :style="{ left: tooltip.x + 'px', top: tooltip.y + 'px' }"
    >
      <div class="tooltip-title" v-html="formatTableText(tooltip.title)"></div>
      <div v-if="tooltip.lore" class="tooltip-lore" v-html="formatTableText(tooltip.lore)"></div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { withBase } from 'vitepress'
import { formatMinecraftText, type InlineEmojiEntry } from '../utils/minecraftText'
import { useMcTooltip } from '../utils/useMcTooltip'

type TableMode = 'empty' | 'ready' | 'shortage'

interface TableSlot {
  key: string
  x: number
  y: number
  icon: string
  count?: string
  enchanted?: boolean
  interactive?: boolean
  rawName: string
  title: string
  lore: string
}

const EMPTY_CYCLE_PAIRS: ReadonlyArray<{
  plate: string
  tool: string
  plateName: string
  toolName: string
}> = [
  { plate: 'pickaxe', tool: 'pickaxe', plateName: '鎬精煉板', toolName: '鎬' },
  { plate: 'axe', tool: 'axe', plateName: '斧精煉板', toolName: '斧' },
  { plate: 'shovel', tool: 'shovel', plateName: '鏟精煉板', toolName: '鏟' },
  { plate: 'hoe', tool: 'hoe', plateName: '鋤精煉板', toolName: '鋤' },
  { plate: 'tool', tool: 'shears', plateName: '道具精煉板', toolName: '剪刀' },
  { plate: 'tool', tool: 'fishing_rod', plateName: '道具精煉板', toolName: '釣竿' },
  { plate: 'tool', tool: 'flint_and_steel', plateName: '道具精煉板', toolName: '打火石' },
  { plate: 'tool', tool: 'brush', plateName: '道具精煉板', toolName: '刷子' },
  { plate: 'sword', tool: 'sword', plateName: '劍精煉板', toolName: '劍' },
  { plate: 'spear', tool: 'spear', plateName: '矛精煉板', toolName: '矛' },
  { plate: 'mace', tool: 'mace', plateName: '重錘精煉板', toolName: '重錘' },
  { plate: 'bow', tool: 'bow', plateName: '弓精煉板', toolName: '弓' },
  { plate: 'crossbow', tool: 'crossbow', plateName: '弩精煉板', toolName: '弩' },
  { plate: 'trident', tool: 'trident', plateName: '三叉戟精煉板', toolName: '三叉戟' },
  { plate: 'helmet', tool: 'helmet', plateName: '頭盔精煉板', toolName: '頭盔' },
  { plate: 'chestplate', tool: 'chestplate', plateName: '胸甲精煉板', toolName: '胸甲' },
  { plate: 'leggings', tool: 'leggings', plateName: '護腿精煉板', toolName: '護腿' },
  { plate: 'boots', tool: 'boots', plateName: '靴子精煉板', toolName: '靴子' },
  { plate: 'elytra', tool: 'elytra', plateName: '鞘翅精煉板', toolName: '鞘翅' },
  { plate: 'shield', tool: 'shield', plateName: '盾牌精煉板', toolName: '盾牌' }
]

const modeTabs: { id: TableMode; label: string }[] = [
  { id: 'empty', label: '空白介面' },
  { id: 'ready', label: '範例：可突破（智慧 I）' },
  { id: 'shortage', label: '範例：資源不足（缺鑽石）' }
]

const mode = ref<TableMode>('ready')
const emptyCycleIdx = ref(0)
const selectedSlotKey = ref<string | null>(null)
const hoveredSlotKey = ref<string | null>(null)

const { tooltipRef, tooltip, isMobileView, showTooltip, hideTooltip } = useMcTooltip()

let cycleTimer: number | null = null
let cyclePreloaded = false

function preloadEmptyCycleImages() {
  if (cyclePreloaded || typeof window === 'undefined' || typeof Image === 'undefined') return
  cyclePreloaded = true
  const seen = new Set<string>()
  for (const pair of EMPTY_CYCLE_PAIRS) {
    const paths = [
      withBase(`/textures/item/menu/enchant_breakthrough/plate/${pair.plate}.png`),
      withBase(`/textures/item/menu/enchant_breakthrough/tool/${pair.tool}.png`)
    ]
    for (const src of paths) {
      if (seen.has(src)) continue
      seen.add(src)
      const img = new Image()
      img.src = src
    }
  }
}

function stopEmptyCycle() {
  if (cycleTimer !== null && typeof window !== 'undefined') {
    window.clearInterval(cycleTimer)
    cycleTimer = null
  }
}

function syncEmptyCycle() {
  stopEmptyCycle()
  if (typeof window === 'undefined' || mode.value !== 'empty') return
  preloadEmptyCycleImages()
  cycleTimer = window.setInterval(() => {
    emptyCycleIdx.value = (emptyCycleIdx.value + 1) % EMPTY_CYCLE_PAIRS.length
  }, 1000)
}

onMounted(() => {
  syncEmptyCycle()
})

onBeforeUnmount(() => {
  stopEmptyCycle()
})

watch(mode, (nextMode) => {
  if (nextMode === 'empty') {
    emptyCycleIdx.value = 0
  }
  syncEmptyCycle()
})

watch(isMobileView, (mobile) => {
  if (!mobile) {
    selectedSlotKey.value = null
  } else {
    hoveredSlotKey.value = null
  }
})

watch(emptyCycleIdx, () => {
  if (mode.value !== 'empty' || !tooltip.visible || !hoveredSlotKey.value) return
  const hovered = visibleSlots.value.find((s) => s.key === hoveredSlotKey.value)
  if (hovered) {
    tooltip.title = hovered.title
    tooltip.lore = hovered.lore
  }
})

const inlineEmojiMap: Record<string, InlineEmojiEntry> = {
  diamond: { src: withBase('/textures/emoji/diamond.png'), alt: '鑽石' }
}

function formatTableText(text: string): string {
  return formatMinecraftText(text, inlineEmojiMap)
}

function onSlotHover(event: MouseEvent, slot: TableSlot) {
  hoveredSlotKey.value = slot.key
  showTooltip(event, slot.title, slot.lore)
}

function onSlotLeave() {
  hoveredSlotKey.value = null
  hideTooltip()
}

function setMode(nextMode: TableMode) {
  mode.value = nextMode
  selectedSlotKey.value = null
  hoveredSlotKey.value = null
  hideTooltip()
}

const visibleSlots = computed<TableSlot[]>(() => {
  const m = mode.value

  if (m === 'empty') {
    const pair = EMPTY_CYCLE_PAIRS[emptyCycleIdx.value] ?? EMPTY_CYCLE_PAIRS[0]
    return [
      {
        key: 'plate',
        x: 61,
        y: 23,
        icon: `/textures/item/menu/enchant_breakthrough/plate/${pair.plate}.png`,
        interactive: true,
        rawName: pair.plateName,
        title: `&f${pair.plateName}`,
        lore: ''
      },
      {
        key: 'gear',
        x: 79,
        y: 23,
        icon: `/textures/item/menu/enchant_breakthrough/tool/${pair.tool}.png`,
        interactive: true,
        rawName: pair.toolName,
        title: `&f${pair.toolName}`,
        lore: ''
      },
      {
        key: 'stone',
        x: 97,
        y: 23,
        icon: '/textures/item/menu/enchant_breakthrough/stone.png',
        interactive: true,
        rawName: '突破石',
        title: '&f突破石',
        lore: ''
      },
      {
        key: 'arrow',
        x: 79,
        y: 41,
        icon: '/textures/item/menu/enchant_breakthrough/arrow/0.png',
        interactive: false,
        rawName: '',
        title: '',
        lore: ''
      },
      {
        key: 'result',
        x: 79,
        y: 59,
        icon: '',
        interactive: true,
        rawName: '突破預覽',
        title: '&f突破預覽',
        lore: ''
      }
    ]
  }

  const isShortage = m === 'shortage'

  return [
    {
      key: 'plate',
      x: 61,
      y: 23,
      icon: '/textures/item/custom/enchant_breakthrough/plate/sword.png',
      rawName: '劍精煉板',
      title: '&b劍精煉板',
      lore: ''
    },
    {
      key: 'gear',
      x: 79,
      y: 23,
      icon: '/textures/item/netherite_sword.png',
      rawName: '獄髓劍',
      title: '&f獄髓劍',
      lore: ''
    },
    {
      key: 'stone',
      x: 97,
      y: 23,
      icon: '/textures/item/custom/enchant_breakthrough/stone/wisdom.png',
      rawName: '智慧附魔石',
      title: '&e智慧附魔石',
      lore: ''
    },
    isShortage
      ? {
          key: 'diamonds',
          x: 61,
          y: 41,
          icon: '/textures/item/menu/enchant_breakthrough/diamonds_short.png',
          count: '48',
          rawName: '48 鑽石（不足）',
          title: '&c48 [diamond]',
          lore: ''
        }
      : {
          key: 'diamonds',
          x: 61,
          y: 41,
          icon: '/textures/item/diamond.png',
          count: '48',
          rawName: '48 鑽石',
          title: '&#2cbaa848 [diamond]',
          lore: ''
        },
    {
      key: 'arrow',
      x: 79,
      y: 41,
      icon: isShortage
        ? '/textures/item/menu/enchant_breakthrough/arrow/error.png'
        : '/textures/item/menu/enchant_breakthrough/arrow/0.png',
      interactive: false,
      rawName: '',
      title: '',
      lore: ''
    },
    {
      key: 'levels',
      x: 97,
      y: 41,
      icon: '/textures/item/menu/enchant_breakthrough/levels.png',
      count: '3',
      rawName: '3 級',
      title: '&#80ff203 級',
      lore: ''
    },
    {
      key: 'chance',
      x: 61,
      y: 59,
      icon: '/textures/item/menu/enchant_breakthrough/chance/6.png',
      rawName: '成功率 75%',
      title: '&f成功率 75%',
      lore: ''
    },
    {
      key: 'result',
      x: 79,
      y: 59,
      icon: '/textures/item/netherite_sword.png',
      enchanted: true,
      rawName: '獄髓劍',
      title: '&b獄髓劍',
      lore: '&7智慧 I'
    }
  ]
})

const selectedSlot = computed<TableSlot | null>(() => {
  if (!selectedSlotKey.value) return null
  return visibleSlots.value.find((s) => s.key === selectedSlotKey.value && s.interactive !== false) ?? null
})

function onSlotClick(slot: TableSlot) {
  if (!isMobileView.value || slot.interactive === false) return
  if (selectedSlotKey.value === slot.key) {
    selectedSlotKey.value = null
  } else {
    selectedSlotKey.value = slot.key
  }
}
</script>

<style scoped>
.mc-gui-wrapper {
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 16px 0 20px;
  user-select: none;
}

.mc-bt-container {
  width: 100%;
  max-width: 528px;
  display: flex;
  flex-direction: column;
  align-items: center;
}

/* 狀態切換按鈕列 */
.mc-bt-tabs {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
  margin-bottom: 12px;
  width: 100%;
}

.mc-bt-tab-btn {
  padding: 5px 12px;
  border-radius: 6px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-2);
  font-size: 13px;
  font-weight: 500;
  line-height: 1.4;
  cursor: pointer;
  transition: background-color 0.15s ease, border-color 0.15s ease, color 0.15s ease;
}

.mc-bt-tab-btn:hover {
  color: var(--vp-c-text-1);
  border-color: var(--vp-c-brand-1);
}

.mc-bt-tab-btn.active {
  background: var(--vp-c-brand-soft);
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
  font-weight: 600;
}

/* 核心畫布：176x90，3 倍像素比 (528x270) */
.mc-bt-canvas {
  position: relative;
  width: 100%;
  max-width: 528px;
  height: auto;
  aspect-ratio: 176 / 90;
  background-size: 100% 100%;
  background-repeat: no-repeat;
  image-rendering: pixelated;
  image-rendering: -moz-crisp-edges;
  image-rendering: crisp-edges;
  filter: drop-shadow(0 10px 24px rgba(0, 0, 0, 0.45));
}

.mc-pos-item {
  position: absolute;
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
}

.mc-bt-slot {
  cursor: pointer;
}

.mc-bt-slot.is-non-interactive {
  cursor: default;
  pointer-events: none;
}

.mc-slot-highlight {
  position: absolute;
  inset: calc(1 / 18 * 100%);
  background-color: rgba(255, 255, 255, 0.42);
  opacity: 0;
  transition: opacity 0.05s ease-in-out;
  pointer-events: none;
  z-index: 2;
}

.mc-bt-slot.selected .mc-slot-highlight {
  opacity: 1;
  background-color: rgba(255, 255, 255, 0.35);
  box-shadow: inset 0 0 0 2px #ffaa00;
}

@media (hover: hover) {
  .mc-bt-slot:not(.is-non-interactive):hover .mc-slot-highlight {
    opacity: 1;
  }
}

.mc-pixel-icon {
  width: calc(16 / 18 * 100%);
  height: calc(16 / 18 * 100%);
  object-fit: contain;
  image-rendering: pixelated;
  image-rendering: -moz-crisp-edges;
  image-rendering: crisp-edges;
  z-index: 1;
  display: block;
}

/* 附魔預覽紫色光澤 */
.is-enchanted {
  filter: sepia(0.35) hue-rotate(245deg) saturate(2.4) brightness(1.08)
    drop-shadow(0 0 2px rgba(176, 126, 224, 0.75));
}

/* Minecraft 物品堆疊數量文字 */
.mc-item-count {
  position: absolute;
  right: calc(1 / 18 * 100%);
  bottom: 0;
  z-index: 3;
  pointer-events: none;
  font-family: 'Minecraft', 'Noto Sans TC', 'Microsoft JhengHei', monospace;
  font-size: clamp(11px, 3.3vw, 17px);
  font-weight: 700;
  line-height: 1;
  color: #ffffff;
  text-shadow: 2px 2px 0 #3f3f3f;
}
</style>
