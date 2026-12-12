<template>
  <div class="mc-gui-wrapper">
    <div class="mc-mode-container">
      <div
        role="region"
        aria-label="模式選單介面預覽"
        class="mc-mode-canvas"
        :style="{
          aspectRatio: `${GUI_WIDTH} / ${GUI_HEIGHT}`,
          backgroundImage: `url(${withBase('/textures/gui/root_mode.png')})`
        }"
      >
        <!-- 左側 4 個分類分頁 -->
        <div role="tablist" aria-label="模式分類">
          <div
            v-for="(cat, idx) in MODE_CATEGORIES"
            :key="cat.id"
            role="tab"
            tabindex="0"
            :aria-label="cat.rawName"
            :aria-selected="activeCategoryId === cat.id"
            class="mc-pos-item mc-mode-tab-slot"
            :class="{
              active: activeCategoryId === cat.id,
              selected: isMobileView && mobileSelection?.kind === 'category' && mobileSelection.category.id === cat.id
            }"
            :style="{
              left: (7 / GUI_WIDTH * 100) + '%',
              top: ((23 + idx * 18) / GUI_HEIGHT * 100) + '%',
              width: (18 / GUI_WIDTH * 100) + '%',
              height: (18 / GUI_HEIGHT * 100) + '%'
            }"
            @mouseenter="onCategoryHover($event, cat)"
            @mouseleave="hideTooltip()"
            @focus="onCategoryHover($event, cat)"
            @blur="hideTooltip()"
            @click="onCategoryClick(cat)"
            @keydown.enter.prevent="onCategoryClick(cat)"
            @keydown.space.prevent="onCategoryClick(cat)"
          >
            <img
              :src="withBase(activeCategoryId === cat.id ? '/textures/item/menu/background/toggle_on.png' : '/textures/item/menu/background/theme_light.png')"
              alt=""
              aria-hidden="true"
              class="mc-pixel-icon mc-mode-tab-bg"
            />
            <img
              :src="withBase(cat.icon)"
              :alt="cat.rawName"
              class="mc-pixel-icon mc-mode-tab-icon"
            />
            <div class="mc-slot-highlight"></div>
          </div>
        </div>

        <!-- 右側 2×3 模式橫幅網格 -->
        <div
          v-for="(mode, idx) in activeCategory.modes"
          :key="`${activeCategory.id}-${mode.id}`"
          role="button"
          tabindex="0"
          :aria-label="mode.rawName"
          class="mc-pos-item mc-mode-slot"
          :class="{
            'is-clickable': !!(mode.link && mode.ready),
            selected: isMobileView && mobileSelection?.kind === 'mode' && mobileSelection.mode.id === mode.id
          }"
          :style="getModeSlotStyle(idx)"
          @mouseenter="onModeHover($event, mode)"
          @mouseleave="hideTooltip()"
          @focus="onModeHover($event, mode)"
          @blur="hideTooltip()"
          @click="onModeClick(mode)"
          @keydown.enter.prevent="onModeClick(mode)"
          @keydown.space.prevent="onModeClick(mode)"
        >
          <div class="mc-mode-tile-composite">
            <img :src="withBase(mode.tile0)" :alt="mode.rawName" class="mc-mode-tile-left" />
            <img :src="withBase(mode.tile1)" alt="" aria-hidden="true" class="mc-mode-tile-right" />
          </div>
          <div class="mc-slot-highlight"></div>
        </div>
      </div>

      <!-- 手機版點擊詳情卡 / 操作提示 -->
      <div v-if="isMobileView && mobileSelection" class="mc-mobile-detail-card">
        <div class="mc-detail-header">
          <img
            v-if="mobileSelection.kind === 'category'"
            :src="withBase(mobileSelection.category.icon)"
            :alt="mobileSelection.category.rawName"
            class="mc-detail-icon"
          />
          <div v-else class="mc-mode-detail-banner">
            <img :src="withBase(mobileSelection.mode.tile0)" :alt="mobileSelection.mode.rawName" class="mc-mode-tile-left" />
            <img :src="withBase(mobileSelection.mode.tile1)" alt="" aria-hidden="true" class="mc-mode-tile-right" />
          </div>
          <div
            class="mc-detail-title"
            v-html="formatMinecraftText(mobileSelection.kind === 'category' ? mobileSelection.category.title : mobileSelection.mode.title)"
          ></div>
          <button
            type="button"
            class="mc-detail-close"
            aria-label="關閉詳情"
            @click="mobileSelection = null"
          >✕</button>
        </div>
        <div
          v-if="mobileSelection.kind === 'category' && mobileSelection.category.lore"
          class="mc-detail-lore"
          v-html="formatMinecraftText(mobileSelection.category.lore)"
        ></div>
        <div v-if="mobileSelection.kind === 'mode' && mobileSelection.mode.link && mobileSelection.mode.ready" class="mc-detail-actions">
          <a :href="withBase(mobileSelection.mode.link)" class="mc-detail-action">
            前往 {{ mobileSelection.mode.rawName }} →
          </a>
        </div>
      </div>
      <div v-else-if="isMobileView" class="mc-mobile-hint">
        點擊左側分類切換模式，點擊右側橫幅查看或前往模式頁面
      </div>
    </div>

    <!-- Minecraft 經典黑紫 Tooltip 懸浮窗 -->
    <div
      ref="tooltipRef"
      class="mc-floating-tooltip mc-mode-tooltip"
      :class="{ visible: tooltip.visible, 'placement-bottom': tooltip.placement === 'bottom' }"
      :style="{ left: tooltip.x + 'px', top: tooltip.y + 'px' }"
    >
      <div class="tooltip-title" v-html="formatMinecraftText(tooltip.title)"></div>
      <div v-if="tooltip.lore" class="tooltip-lore" v-html="formatMinecraftText(tooltip.lore)"></div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRouter, withBase } from 'vitepress'
import {
  MODE_CATEGORIES,
  type ModeCategoryDefinition,
  type ModeCategoryId,
  type ModeItemDefinition
} from '../data/modeData'
import { formatMinecraftText } from '../utils/minecraftText'
import { useMcTooltip } from '../utils/useMcTooltip'

interface ModeSlotCoord {
  x: number
  y: number
  w: number
  h: number
}

type MobileSelection =
  | { kind: 'category'; category: ModeCategoryDefinition }
  | { kind: 'mode'; mode: ModeItemDefinition }
  | null

const GUI_WIDTH = 176
const GUI_HEIGHT = 144

const MODE_SLOT_COORDS: readonly ModeSlotCoord[] = [
  { x: 26, y: 24, w: 70, h: 34 },
  { x: 98, y: 24, w: 70, h: 34 },
  { x: 26, y: 60, w: 70, h: 34 },
  { x: 98, y: 60, w: 70, h: 34 },
  { x: 26, y: 96, w: 70, h: 34 },
  { x: 98, y: 96, w: 70, h: 34 }
]

const props = withDefaults(
  defineProps<{
    initialCategory?: ModeCategoryId
  }>(),
  {
    initialCategory: 'pve'
  }
)

const router = useRouter()
const { tooltipRef, tooltip, isMobileView, showTooltip, hideTooltip } = useMcTooltip()
const activeCategoryId = ref<ModeCategoryId>(props.initialCategory)
const mobileSelection = ref<MobileSelection>(null)

const activeCategory = computed<ModeCategoryDefinition>(
  () => MODE_CATEGORIES.find((cat) => cat.id === activeCategoryId.value) ?? MODE_CATEGORIES[0]
)

watch(
  () => props.initialCategory,
  (categoryId) => {
    activeCategoryId.value = categoryId
    mobileSelection.value = null
  }
)

watch(isMobileView, (mobile) => {
  if (!mobile) {
    mobileSelection.value = null
  }
})

function getModeSlotStyle(idx: number) {
  const coord = MODE_SLOT_COORDS[idx]
  if (!coord) return {}
  return {
    left: (coord.x / GUI_WIDTH * 100) + '%',
    top: (coord.y / GUI_HEIGHT * 100) + '%',
    width: (coord.w / GUI_WIDTH * 100) + '%',
    height: (coord.h / GUI_HEIGHT * 100) + '%'
  }
}

function onCategoryHover(event: MouseEvent | FocusEvent, cat: ModeCategoryDefinition) {
  if (isMobileView.value) return
  showTooltip(event as MouseEvent, cat.title, cat.lore)
}

function onCategoryClick(cat: ModeCategoryDefinition) {
  activeCategoryId.value = cat.id
  if (isMobileView.value) {
    mobileSelection.value = { kind: 'category', category: cat }
    return
  }
  mobileSelection.value = null
}

function onModeHover(event: MouseEvent | FocusEvent, mode: ModeItemDefinition) {
  if (isMobileView.value) return
  showTooltip(event as MouseEvent, mode.title)
}

function onModeClick(mode: ModeItemDefinition) {
  if (isMobileView.value) {
    if (mobileSelection.value?.kind === 'mode' && mobileSelection.value.mode.id === mode.id) {
      if (mode.link && mode.ready) {
        router.go(withBase(mode.link))
      } else {
        mobileSelection.value = null
      }
      return
    }
    mobileSelection.value = { kind: 'mode', mode }
    return
  }
  if (mode.link && mode.ready) {
    hideTooltip()
    router.go(withBase(mode.link))
  }
}
</script>

<style scoped>
.mc-mode-container {
  width: 100%;
  max-width: 528px;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.mc-mode-canvas {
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

.mc-mode-tab-slot {
  cursor: pointer;
}

.mc-mode-tab-bg {
  position: absolute;
  z-index: 0;
}

.mc-mode-tab-icon {
  position: absolute;
  z-index: 1;
}

.mc-mode-tab-slot.selected .mc-slot-highlight {
  opacity: 1;
  background-color: rgba(255, 255, 255, 0.35);
  box-shadow: inset 0 0 0 2px #ffaa00;
}

.mc-mode-slot {
  cursor: default;
}

.mc-mode-slot.is-clickable {
  cursor: pointer;
}

.mc-mode-slot .mc-slot-highlight {
  inset: 0;
}

.mc-mode-slot.selected .mc-slot-highlight {
  opacity: 1;
  background-color: rgba(255, 255, 255, 0.25);
  box-shadow: inset 0 0 0 2px #ffaa00;
}

.mc-mode-tile-composite {
  display: flex;
  width: 100%;
  height: 100%;
}

.mc-mode-tile-left {
  width: calc(54 / 70 * 100%);
  height: 100%;
  flex-shrink: 0;
  object-fit: fill;
  image-rendering: pixelated;
  image-rendering: crisp-edges;
  display: block;
}

.mc-mode-tile-right {
  width: calc(16 / 70 * 100%);
  height: 100%;
  flex-shrink: 0;
  object-fit: fill;
  image-rendering: pixelated;
  image-rendering: crisp-edges;
  display: block;
}

.mc-mode-detail-banner {
  width: 70px;
  height: 34px;
  flex-shrink: 0;
  display: flex;
  border-radius: 2px;
  overflow: hidden;
}

@media (hover: hover) {
  .mc-mode-tab-slot:hover .mc-slot-highlight,
  .mc-mode-slot:hover .mc-slot-highlight {
    opacity: 1;
  }
}

@media (max-width: 768px), (hover: none), (pointer: coarse) {
  .mc-mode-slot {
    cursor: pointer;
  }
}

.mc-mode-tooltip .tooltip-lore {
  margin-top: 10px;
}
</style>
