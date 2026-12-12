<template>
  <div class="mc-gui-wrapper">
    <div class="mc-reel-sim-container">
      <!-- 畫布：176x72 官方轉輪介面，3 倍像素比 (528x216) -->
      <div
        role="region"
        :aria-label="canvasLabel"
        class="mc-reel-sim-canvas"
        :style="{ '--mc-gui-bg': `url(${withBase(bg)})` }"
      >
        <!-- 上方 9 格轉輪槽位 -->
        <div
          v-for="slot in reelSlots"
          :key="`reel-${slot.col}`"
          :role="slot.item && !isDrawing ? 'button' : undefined"
          :tabindex="slot.item && !isDrawing ? 0 : undefined"
          :aria-label="slot.item ? slot.item.rawName : emptyReelSlotLabel"
          class="mc-pos-item mc-draw-slot"
          :class="{
            'has-item': Boolean(slot.item),
            'is-center': slot.col === 4,
            'is-spinning': isDrawing,
            'is-claiming': slot.col === 4 && isDrawing && claimingCenter,
            selected: !isDrawing && isMobileView && selectedSlotKey === slot.key
          }"
          :style="{
            left: ((7 + slot.col * 18) / REEL_GUI_WIDTH) * 100 + '%',
            top: (23 / REEL_GUI_HEIGHT) * 100 + '%',
            width: (18 / REEL_GUI_WIDTH) * 100 + '%',
            height: (18 / REEL_GUI_HEIGHT) * 100 + '%'
          }"
          @mouseenter="onReelSlotHover($event, slot)"
          @mouseleave="hideTooltip"
          @focus="onReelSlotHover($event, slot)"
          @blur="hideTooltip"
          @click="onReelSlotClick(slot)"
          @keydown.enter.prevent="onReelSlotClick(slot)"
          @keydown.space.prevent="onReelSlotClick(slot)"
        >
          <div v-if="slot.item && !isDrawing" class="mc-slot-highlight"></div>
          <img
            v-if="slot.item"
            :src="withBase(slot.item.icon)"
            :alt="slot.item.rawName"
            class="mc-pixel-icon"
          />
        </div>

        <!-- 下方功能列按鈕 -->
        <div
          v-for="btn in bottomButtons"
          :key="btn.key"
          role="button"
          :tabindex="btn.disabled ? -1 : 0"
          :aria-disabled="btn.disabled ? 'true' : undefined"
          :aria-pressed="btn.ariaPressed"
          :aria-expanded="btn.ariaExpanded"
          :aria-label="btn.ariaLabel"
          class="mc-pos-item mc-draw-btn"
          :class="{
            'is-disabled': Boolean(btn.disabled),
            selected: !btn.disabled && isMobileView && selectedSlotKey === btn.key
          }"
          :style="{
            left: (btn.x / REEL_GUI_WIDTH) * 100 + '%',
            top: ((btn.y ?? 41) / REEL_GUI_HEIGHT) * 100 + '%',
            width: (18 / REEL_GUI_WIDTH) * 100 + '%',
            height: (18 / REEL_GUI_HEIGHT) * 100 + '%'
          }"
          @mouseenter="onBottomBtnHover($event, btn)"
          @mouseleave="hideTooltip"
          @focus="onBottomBtnHover($event, btn)"
          @blur="hideTooltip"
          @click="onBottomBtnClick($event, btn)"
          @keydown.enter.prevent="onBottomBtnClick($event, btn)"
          @keydown.space.prevent="onBottomBtnClick($event, btn)"
        >
          <div v-if="!btn.disabled" class="mc-slot-highlight"></div>
          <img
            :src="withBase(btn.icon)"
            :alt="btn.alt"
            class="mc-pixel-icon"
          />
        </div>
      </div>

      <!-- 狀態 / 抽選結果橫幅 -->
      <slot v-if="isDrawing" name="drawing-status" />
      <slot v-else name="result-banner" />

      <!-- 操作控制列 -->
      <div class="mc-sim-controls">
        <div class="mc-sim-actions-row">
          <button
            type="button"
            class="mc-bt-tab-btn mc-sim-primary-btn"
            :disabled="isDrawing"
            @click="emit('startDraw')"
          >
            {{ isDrawing ? drawingLabel : primaryLabel }}
          </button>

          <button
            type="button"
            class="mc-bt-tab-btn mc-sim-skip-btn"
            :disabled="!isDrawing"
            @click="emit('skipDraw')"
          >
            跳過
          </button>

          <slot name="primary-actions-extra" />

          <label class="mc-sim-toggle">
            <input
              type="checkbox"
              :checked="skipAnimation"
              @change="emit('update:skipAnimation', ($event.target as HTMLInputElement).checked)"
            />
            <span>跳過動畫</span>
          </label>

          <McAudioControl
            :effective-volume="effectiveVolume"
            :is-muted="isMuted"
            :volume-icon="volumeIcon"
            :mute-label="audioMuteLabel"
            :unmute-label="audioUnmuteLabel"
            :slider-label="audioSliderLabel"
            @toggle-mute="emit('toggleMute')"
            @volume-input="emit('volumeInput', $event)"
          />
        </div>

        <slot name="secondary-actions" />
      </div>

      <!-- 手機版點擊詳情卡 / 操作提示 -->
      <div v-if="!isDrawing && isMobileView && selectedDetail" class="mc-mobile-detail-card">
        <div class="mc-detail-header">
          <img
            :src="withBase(selectedDetail.icon)"
            :alt="selectedDetail.rawName"
            class="mc-detail-icon"
          />
          <div class="mc-detail-title" v-html="formatText(selectedDetail.title)"></div>
          <button
            type="button"
            class="mc-detail-close"
            aria-label="關閉詳情"
            @click="emit('update:selectedSlotKey', null)"
          >✕</button>
        </div>
        <div
          v-if="selectedDetail.lore"
          class="mc-detail-lore"
          v-html="formatText(selectedDetail.lore)"
        ></div>
        <div v-if="selectedDetail.actionLabel" class="mc-detail-actions">
          <button
            type="button"
            class="mc-detail-action"
            @click="selectedDetail.onAction?.()"
          >
            {{ selectedDetail.actionLabel }}
          </button>
        </div>
      </div>
      <div v-else-if="isMobileView" class="mc-mobile-hint">
        {{ mobileHint }}
      </div>

      <!-- 可折疊機率 / 獎品清單面板 -->
      <div
        v-if="showListPanel"
        class="mc-draw-odds-panel"
        role="region"
        :aria-label="listPanelAriaLabel"
      >
        <div class="mc-draw-odds-header">
          <span class="mc-draw-odds-title">{{ listPanelTitle }}</span>
          <button
            type="button"
            class="mc-bt-tab-btn mc-draw-odds-close"
            @click="emit('update:showListPanel', false)"
          >
            收合
          </button>
        </div>
        <slot name="list-panel" />
      </div>

      <!-- 累計模擬統計卡片 -->
      <div v-if="totalDraws > 0" class="mc-sim-stats">
        <div class="mc-sim-stats-header">
          <span class="mc-sim-stats-title">{{ statsTitle }}</span>
          <button
            type="button"
            class="mc-bt-tab-btn mc-sim-stats-reset"
            :disabled="isDrawing"
            @click="emit('resetStats')"
          >
            重置統計
          </button>
        </div>

        <div class="mc-sim-stats-grid" :class="statsGridClass">
          <slot name="stats-grid" />
        </div>

        <div class="mc-draw-island-stats">
          <div class="mc-draw-island-stats-header">
            <span class="mc-draw-island-stats-title">{{ collectedTitle }}</span>
            <div class="mc-draw-filter-group" role="group" :aria-label="filterGroupLabel">
              <button
                v-for="tab in filterTabs"
                :key="tab.id"
                type="button"
                class="mc-bt-tab-btn mc-draw-filter-btn"
                :class="{ active: activeFilter === tab.id }"
                @click="emit('update:activeFilter', tab.id)"
              >
                {{ tab.label }} ({{ tab.count }})
              </button>
            </div>
          </div>

          <slot name="stats-list" />
        </div>
      </div>
    </div>

    <!-- Minecraft 經典黑紫 Tooltip 懸浮窗 -->
    <div
      ref="tooltipRef"
      class="mc-floating-tooltip mc-draw-tooltip"
      :class="{ visible: tooltip.visible, 'placement-bottom': tooltip.placement === 'bottom' }"
      :style="{ left: tooltip.x + 'px', top: tooltip.y + 'px' }"
    >
      <div class="tooltip-title" v-html="formatText(tooltip.title)"></div>
      <div v-if="tooltip.lore" class="tooltip-lore" v-html="formatText(tooltip.lore)"></div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, watch } from 'vue'
import { withBase } from 'vitepress'
import { formatMinecraftText, type InlineEmojiEntry } from '../utils/minecraftText'
import { REEL_GUI_HEIGHT, REEL_GUI_WIDTH } from '../utils/mcReelGui'
import { useMcTooltip } from '../utils/useMcTooltip'
import McAudioControl from './McAudioControl.vue'

export interface ReelDisplaySlot {
  col: number
  key: string
  item: {
    icon: string
    rawName: string
    name: string
    lore: string
  } | null
}

export interface ReelBottomButton {
  key: string
  x: number
  y?: number
  icon: string
  alt: string
  ariaLabel: string
  ariaPressed?: boolean
  ariaExpanded?: boolean
  disabled?: boolean
  tooltipTitle: string
  tooltipLore: string
  refreshTooltipOnClick?: boolean
  onClick: (event: MouseEvent | KeyboardEvent) => void
  mobileActionLabel?: string
  onMobileAction?: () => void
}

export interface ReelFilterTab {
  id: string
  label: string
  count: number
}

interface MobileSelectedDetail {
  icon: string
  rawName: string
  title: string
  lore: string
  actionLabel?: string
  onAction?: () => void
}

const props = withDefaults(
  defineProps<{
    bg: string
    canvasLabel: string
    reelSlots: ReelDisplaySlot[]
    emptyReelSlotLabel?: string
    bottomButtons: ReelBottomButton[]
    isDrawing: boolean
    claimingCenter?: boolean
    skipAnimation: boolean
    primaryLabel: string
    drawingLabel: string
    effectiveVolume: number
    isMuted: boolean
    volumeIcon: string
    audioMuteLabel: string
    audioUnmuteLabel: string
    audioSliderLabel: string
    emojiMap: Record<string, InlineEmojiEntry>
    getReelSlotTooltip: (slot: ReelDisplaySlot) => { title: string; lore: string } | null
    mobileHint: string
    showListPanel: boolean
    listPanelTitle: string
    listPanelAriaLabel: string
    totalDraws: number
    statsTitle: string
    statsGridClass?: string
    collectedTitle: string
    filterGroupLabel: string
    filterTabs: ReelFilterTab[]
    activeFilter: string
    selectedSlotKey: string | null
  }>(),
  {
    emptyReelSlotLabel: '待抽選格',
    claimingCenter: false,
    statsGridClass: undefined
  }
)

const emit = defineEmits<{
  startDraw: []
  skipDraw: []
  'update:skipAnimation': [value: boolean]
  toggleMute: []
  volumeInput: [event: Event]
  'update:showListPanel': [value: boolean]
  resetStats: []
  'update:activeFilter': [value: string]
  'update:selectedSlotKey': [value: string | null]
}>()

const { tooltipRef, tooltip, isMobileView, showTooltip, hideTooltip } = useMcTooltip()

defineExpose({ hideTooltip })

function formatText(text: string): string {
  return formatMinecraftText(text, props.emojiMap)
}

watch(isMobileView, (mobile) => {
  if (!mobile) {
    emit('update:selectedSlotKey', null)
  }
})

const selectedDetail = computed<MobileSelectedDetail | null>(() => {
  if (!isMobileView.value || props.isDrawing || !props.selectedSlotKey) return null

  const btn = props.bottomButtons.find((item) => item.key === props.selectedSlotKey)
  if (btn) {
    return {
      icon: btn.icon,
      rawName: btn.alt,
      title: btn.tooltipTitle,
      lore: btn.tooltipLore,
      actionLabel: btn.mobileActionLabel,
      onAction: btn.onMobileAction
    }
  }

  const slot = props.reelSlots.find((s) => s.key === props.selectedSlotKey)
  if (!slot || !slot.item) return null
  const content = props.getReelSlotTooltip(slot)
  if (!content) return null
  return {
    icon: slot.item.icon,
    rawName: slot.item.rawName,
    title: content.title,
    lore: content.lore
  }
})

function onReelSlotHover(event: MouseEvent | FocusEvent, slot: ReelDisplaySlot): void {
  if (props.isDrawing || isMobileView.value) {
    hideTooltip()
    return
  }
  const content = props.getReelSlotTooltip(slot)
  if (!content) {
    hideTooltip()
    return
  }
  showTooltip(event as MouseEvent, content.title, content.lore)
}

function onReelSlotClick(slot: ReelDisplaySlot): void {
  if (props.isDrawing || !slot.item || !isMobileView.value) return
  emit('update:selectedSlotKey', props.selectedSlotKey === slot.key ? null : slot.key)
}

function onBottomBtnHover(event: MouseEvent | FocusEvent, btn: ReelBottomButton): void {
  if (isMobileView.value) return
  showTooltip(event as MouseEvent, btn.tooltipTitle, btn.tooltipLore)
}

async function onBottomBtnClick(
  event: MouseEvent | KeyboardEvent,
  btn: ReelBottomButton
): Promise<void> {
  if (btn.disabled) return
  if (isMobileView.value && props.selectedSlotKey !== btn.key) {
    emit('update:selectedSlotKey', btn.key)
    return
  }

  btn.onClick(event)
  if (isMobileView.value) return

  if (btn.refreshTooltipOnClick) {
    await nextTick()
    const updated = props.bottomButtons.find((item) => item.key === btn.key)
    if (updated) {
      showTooltip(event as MouseEvent, updated.tooltipTitle, updated.tooltipLore)
    }
  } else {
    hideTooltip()
  }
}
</script>

<style scoped>
.mc-reel-sim-container {
  width: 100%;
  max-width: 528px;
  display: flex;
  flex-direction: column;
  align-items: center;
}

/* 核心畫布：176x72，3 倍像素比 (528x216) */
.mc-reel-sim-canvas {
  position: relative;
  isolation: isolate;
  width: 100%;
  max-width: 528px;
  height: auto;
  aspect-ratio: 176 / 72;
}

.mc-reel-sim-canvas::before {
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
  filter: drop-shadow(0 10px 24px rgba(0, 0, 0, 0.45));
}

.mc-draw-slot,
.mc-draw-btn {
  z-index: 1;
}

.mc-draw-slot {
  cursor: default;
}

.mc-draw-slot.is-spinning {
  pointer-events: none;
}

.mc-draw-slot.is-claiming {
  box-shadow: inset 0 0 0 2px rgba(62, 232, 224, 0.9);
  background-color: rgba(62, 232, 224, 0.2);
}

.mc-draw-btn {
  cursor: pointer;
}

.mc-draw-btn.is-disabled {
  cursor: wait;
}

.mc-draw-slot.selected .mc-slot-highlight,
.mc-draw-btn.selected .mc-slot-highlight {
  opacity: 1;
  background-color: rgba(255, 255, 255, 0.35);
  box-shadow: inset 0 0 0 2px #ffaa00;
}

@media (hover: hover) {
  .mc-draw-slot.has-item:not(.is-spinning):hover .mc-slot-highlight,
  .mc-draw-btn:not(.is-disabled):hover .mc-slot-highlight {
    opacity: 1;
  }
}

@media (max-width: 768px), (hover: none), (pointer: coarse) {
  .mc-draw-slot.has-item {
    cursor: pointer;
  }
}

.mc-draw-tooltip .tooltip-lore {
  margin-top: 8px;
}
</style>
