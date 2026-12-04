<template>
  <div class="mc-gui-wrapper">
    <div class="mc-fg-container">
      <!-- 圖鑑主選單畫布：以 176x54 field_guide.png 作為背景 (3倍像素 528x162) -->
      <div 
        class="mc-fg-canvas"
        :style="{ backgroundImage: `url(${withBase('/textures/gui/field_guide.png')})` }"
      >
        <!-- 7 個圖鑑分類槽位 (y: 23px, 每格 18x18, 從 x: 25px 開始) -->
        <div
          v-for="(tab, idx) in FIELD_GUIDE_LIST"
          :key="tab.id"
          role="button"
          tabindex="0"
          class="mc-pos-item mc-tab-slot"
          :class="{
            selected: isMobileView && selectedIdx === idx
          }"
          :style="{
            left: ((25 + idx * 18) / 176 * 100) + '%',
            top: (23 / 54 * 100) + '%',
            width: (18 / 176 * 100) + '%',
            height: (18 / 54 * 100) + '%'
          }"
          @mouseenter="showTooltip($event, tab.name)"
          @mouseleave="hideTooltip"
          @click="onTabClick(tab, idx)"
          @keydown.enter.prevent="onTabClick(tab, idx)"
          @keydown.space.prevent="onTabClick(tab, idx)"
        >
          <div class="mc-slot-highlight"></div>
          <img :src="withBase(tab.menuIcon)" :alt="tab.rawName" class="mc-pixel-icon" />
        </div>
      </div>

      <!-- 手機版點擊詳情卡 / 操作提示 -->
      <div v-if="isMobileView && selectedTab" class="mc-mobile-detail-card">
        <div class="mc-detail-header">
          <img :src="withBase(selectedTab.menuIcon)" :alt="selectedTab.rawName" class="mc-detail-icon" />
          <div class="mc-detail-title" v-html="formatMinecraftText(selectedTab.name)"></div>
          <button type="button" class="mc-detail-close" aria-label="關閉詳情" @click="selectedIdx = null">✕</button>
        </div>
        <div class="mc-detail-actions">
          <a :href="withBase(selectedTab.link)" class="mc-detail-action">
            進入 {{ selectedTab.rawName }} →
          </a>
        </div>
      </div>
      <div v-else-if="isMobileView" class="mc-mobile-hint">
        點擊上方圖示查看分類，再次點擊即可進入
      </div>
    </div>

    <!-- Minecraft 經典黑紫 Tooltip 懸浮窗 -->
    <div 
      ref="tooltipRef"
      class="mc-floating-tooltip"
      :class="{ visible: tooltip.visible, 'placement-bottom': tooltip.placement === 'bottom' }"
      :style="{ left: tooltip.x + 'px', top: tooltip.y + 'px' }"
    >
      <div class="tooltip-title" v-html="formatMinecraftText(tooltip.title)"></div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRouter, withBase } from 'vitepress'
import { FIELD_GUIDE_LIST, type FieldGuideDefinition } from '../data/fieldGuides'
import { formatMinecraftText } from '../utils/minecraftText'
import { useMcTooltip } from '../utils/useMcTooltip'

const router = useRouter()
const { tooltipRef, tooltip, isMobileView, showTooltip, hideTooltip } = useMcTooltip()

const selectedIdx = ref<number | null>(null)
const selectedTab = computed<FieldGuideDefinition | null>(() =>
  selectedIdx.value !== null ? FIELD_GUIDE_LIST[selectedIdx.value] ?? null : null
)

watch(isMobileView, (mobile) => {
  if (!mobile) {
    selectedIdx.value = null
  }
})

function onTabClick(tab: FieldGuideDefinition, idx: number) {
  if (isMobileView.value) {
    if (selectedIdx.value !== idx) {
      selectedIdx.value = idx
      return
    }
  }
  router.go(withBase(tab.link))
}
</script>

<style scoped>
.mc-fg-container {
  width: 100%;
  max-width: 528px;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.mc-fg-canvas {
  position: relative;
  width: 100%;
  max-width: 528px;
  height: auto;
  aspect-ratio: 176 / 54;
  background-size: 100% 100%;
  background-repeat: no-repeat;
  image-rendering: pixelated;
  image-rendering: crisp-edges;
  filter: drop-shadow(0 8px 20px rgba(0, 0, 0, 0.45));
}

.mc-tab-slot {
  cursor: pointer;
  text-decoration: none;
}

.mc-tab-slot.selected .mc-slot-highlight {
  opacity: 1;
  background-color: rgba(255, 255, 255, 0.35);
  box-shadow: inset 0 0 0 2px #ffaa00;
}

@media (hover: hover) {
  .mc-tab-slot:hover .mc-slot-highlight {
    opacity: 1;
  }
}
</style>
