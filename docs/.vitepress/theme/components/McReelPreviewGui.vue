<template>
  <div class="mc-gui-wrapper">
    <div class="mc-preview-container">
      <!-- 頂部分頁切換列 -->
      <div
        v-if="(tabs && tabs.length > 0) || (secondaryTabs && secondaryTabs.length > 0)"
        class="mc-preview-tabs"
      >
        <div
          v-if="tabs && tabs.length > 0"
          class="mc-preview-tabs-group"
          role="tablist"
          :aria-label="tabsLabel"
        >
          <button
            v-for="tab in tabs"
            :key="tab.id"
            type="button"
            role="tab"
            :aria-selected="activeTab === tab.id"
            class="mc-preview-tab-btn"
            :class="{ active: activeTab === tab.id }"
            @click="emit('update:activeTab', tab.id)"
          >
            {{ tab.label }}
          </button>
        </div>
        <span
          v-if="tabs && tabs.length > 0 && secondaryTabs && secondaryTabs.length > 0"
          class="mc-preview-tabs-divider"
          aria-hidden="true"
        ></span>
        <div
          v-if="secondaryTabs && secondaryTabs.length > 0"
          class="mc-preview-tabs-group"
          role="tablist"
          :aria-label="secondaryTabsLabel"
        >
          <button
            v-for="tab in secondaryTabs"
            :key="tab.id"
            type="button"
            role="tab"
            :aria-selected="activeSecondaryTab === tab.id"
            class="mc-preview-tab-btn"
            :class="{ active: activeSecondaryTab === tab.id }"
            @click="emit('update:activeSecondaryTab', tab.id)"
          >
            {{ tab.label }}
          </button>
        </div>
      </div>

      <div
        role="region"
        :aria-label="label"
        class="mc-preview-canvas"
        :style="{
          aspectRatio: `${width} / ${height}`,
          '--mc-gui-bg': `url(${withBase(bg)})`
        }"
      >
        <div
          v-for="(slot, idx) in slots"
          :key="`${resetKey ?? 'view'}-${slot.key ?? idx}`"
          :role="interactive ? 'button' : undefined"
          :tabindex="interactive ? 0 : undefined"
          :aria-label="interactive ? slot.alt : undefined"
          :aria-disabled="slot.disabled ? 'true' : undefined"
          :aria-hidden="!interactive ? 'true' : undefined"
          class="mc-pos-item mc-preview-slot"
          :class="{
            'is-interactive': interactive,
            'is-clickable': interactive && !slot.disabled && !!(slot.link || slot.anchor || slot.onToggle || slot.onSelect),
            'is-disabled': !!slot.disabled,
            'is-non-interactive': !interactive,
            'is-full-bleed': !!slot.fullBleed,
            selected: interactive && isMobileView && selectedIdx === idx
          }"
          :style="{
            left: (slot.x / width) * 100 + '%',
            top: (slot.y / height) * 100 + '%',
            width: ((slot.w ?? 18) / width) * 100 + '%',
            height: ((slot.h ?? 18) / height) * 100 + '%'
          }"
          @mouseenter="onSlotHover($event, slot)"
          @mouseleave="interactive && hideTooltip()"
          @focus="onSlotHover($event, slot)"
          @blur="interactive && hideTooltip()"
          @click="onSlotClick($event, idx)"
          @keydown.enter.prevent="onSlotClick($event, idx)"
          @keydown.space.prevent="onSlotClick($event, idx)"
        >
          <div v-if="interactive && !slot.disabled && !slot.noHighlight" class="mc-slot-highlight"></div>
          <img
            v-if="slot.bgIcon"
            :src="withBase(slot.bgIcon)"
            alt=""
            aria-hidden="true"
            class="mc-pixel-icon mc-preview-slot-bg"
          />
          <img
            v-if="slot.icon"
            :src="withBase(slot.icon)"
            :alt="slot.alt"
            class="mc-pixel-icon"
          />
        </div>
      </div>

      <!-- 手機版點擊詳情卡 / 操作提示 -->
      <div v-if="interactive && isMobileView && selectedSlot" class="mc-mobile-detail-card">
        <div class="mc-detail-header">
          <img
            v-if="selectedDetailIcon"
            :src="withBase(selectedDetailIcon)"
            :alt="selectedSlot.alt"
            class="mc-detail-icon"
          />
          <div
            class="mc-detail-title"
            v-html="formatText(selectedSlot.title ?? selectedSlot.alt)"
          ></div>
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
          v-html="formatText(selectedSlot.lore)"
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
            @click="onDetailAnchorClick(selectedSlot)"
          >
            {{ selectedSlot.actionLabel ?? defaultAnchorLabel }}
          </button>
        </div>
      </div>
      <div v-else-if="interactive && isMobileView && mobileHint" class="mc-mobile-hint">
        {{ mobileHint }}
      </div>
    </div>

    <!-- Minecraft 經典黑紫 Tooltip 懸浮窗 -->
    <div
      v-if="interactive"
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
import { computed, nextTick, ref, watch } from 'vue'
import { useRouter, withBase } from 'vitepress'
import { formatMinecraftText, type InlineEmojiEntry } from '../utils/minecraftText'
import { hasAnchorTarget, scrollToAnchor, type McGuiPreviewSlot } from '../utils/mcReelGui'
import { useMcTooltip } from '../utils/useMcTooltip'

const props = withDefaults(
  defineProps<{
    bg: string
    label: string
    width?: number
    height?: number
    slots: readonly McGuiPreviewSlot[]
    interactive?: boolean
    mobileHint?: string
    tabs?: readonly { id: string; label: string }[]
    activeTab?: string
    tabsLabel?: string
    secondaryTabs?: readonly { id: string; label: string }[]
    activeSecondaryTab?: string
    secondaryTabsLabel?: string
    emojiMap?: Record<string, InlineEmojiEntry>
    defaultDetailIcon?: string
    defaultAnchorLabel?: string
    resetKey?: string
  }>(),
  {
    width: 176,
    height: 72,
    interactive: true,
    mobileHint: undefined,
    tabs: undefined,
    activeTab: undefined,
    tabsLabel: '介面切換',
    secondaryTabs: undefined,
    activeSecondaryTab: undefined,
    secondaryTabsLabel: '狀態切換',
    emojiMap: undefined,
    defaultDetailIcon: undefined,
    defaultAnchorLabel: '跳至詳細說明 ↓',
    resetKey: undefined
  }
)

const emit = defineEmits<{
  'update:activeTab': [id: string]
  'update:activeSecondaryTab': [id: string]
}>()

const router = useRouter()
const { tooltipRef, tooltip, isMobileView, showTooltip, hideTooltip } = useMcTooltip()
const selectedIdx = ref<number | null>(null)

function formatText(text: string): string {
  return formatMinecraftText(text, props.emojiMap)
}

const selectedSlot = computed<McGuiPreviewSlot | null>(() => {
  if (!props.interactive || selectedIdx.value === null) return null
  return props.slots[selectedIdx.value] ?? null
})

const selectedDetailIcon = computed<string | undefined>(() => {
  if (!selectedSlot.value) return undefined
  return selectedSlot.value.detailIcon ?? selectedSlot.value.icon ?? props.defaultDetailIcon
})

watch(isMobileView, (mobile) => {
  if (!mobile) {
    selectedIdx.value = null
  }
})

watch(
  () => [props.resetKey, props.activeTab, props.activeSecondaryTab],
  () => {
    selectedIdx.value = null
    hideTooltip()
  }
)

function onSlotHover(event: MouseEvent | FocusEvent, slot: McGuiPreviewSlot): void {
  if (!props.interactive || isMobileView.value || !slot.title) return
  showTooltip(event as MouseEvent, slot.title, slot.lore ?? '')
}

async function onSlotClick(event: MouseEvent | KeyboardEvent, idx: number): Promise<void> {
  const slot = props.slots[idx]
  if (!props.interactive || !slot) return

  if (slot.onToggle) {
    slot.onToggle()
    if (isMobileView.value) {
      selectedIdx.value = idx
      return
    }
    await nextTick()
    const updatedSlot = props.slots[idx]
    if (updatedSlot?.title) {
      showTooltip(event as MouseEvent, updatedSlot.title, updatedSlot.lore ?? '')
    }
    return
  }

  if (isMobileView.value) {
    selectedIdx.value = selectedIdx.value === idx ? null : idx
    return
  }

  if (slot.disabled) return
  slot.onSelect?.()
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

function onDetailAnchorClick(slot: McGuiPreviewSlot): void {
  slot.onSelect?.()
  scrollToAnchor(slot.anchor)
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

.mc-preview-tabs {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
}

.mc-preview-tabs-group {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
}

.mc-preview-tabs-divider {
  width: 1px;
  height: 20px;
  background: var(--vp-c-divider);
}

.mc-preview-tab-btn {
  padding: 6px 14px;
  border-radius: 6px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-2);
  font-size: 13px;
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

.mc-preview-canvas {
  position: relative;
  isolation: isolate;
  width: 100%;
  max-width: 528px;
  height: auto;
}

.mc-preview-canvas::before {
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

.mc-preview-slot {
  z-index: 1;
}

.mc-preview-slot-bg {
  position: absolute;
  z-index: 0;
  pointer-events: none;
}

.mc-preview-slot.is-interactive {
  cursor: default;
}

.mc-preview-slot.is-clickable {
  cursor: pointer;
}

.mc-preview-slot.is-disabled {
  cursor: not-allowed;
}

.mc-preview-slot.is-non-interactive {
  cursor: default;
  pointer-events: none;
}

.mc-preview-slot.is-full-bleed .mc-pixel-icon {
  width: 100%;
  height: 100%;
}

.mc-preview-slot.is-full-bleed .mc-slot-highlight {
  inset: 0;
}

.mc-preview-slot.selected .mc-slot-highlight {
  opacity: 1;
  background-color: rgba(255, 255, 255, 0.35);
  box-shadow: inset 0 0 0 2px #ffaa00;
}

@media (hover: hover) {
  .mc-preview-slot.is-interactive:not(.is-disabled):hover .mc-slot-highlight {
    opacity: 1;
  }
}

@media (max-width: 768px), (hover: none), (pointer: coarse) {
  .mc-preview-slot.is-interactive {
    cursor: pointer;
  }
}

.mc-preview-tooltip .tooltip-lore {
  margin-top: 10px;
}
</style>
