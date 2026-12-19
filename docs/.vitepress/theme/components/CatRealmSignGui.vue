<template>
  <div v-if="props.view === 'select'" class="mc-gui-wrapper">
    <div class="mc-sign-select-container">
      <div
        role="region"
        aria-label="簽到簿清單介面預覽"
        class="mc-sign-select-canvas"
        :style="{
          aspectRatio: '176 / 126',
          '--mc-gui-bg': `url(${withBase('/textures/gui/sign.png')})`
        }"
      >
        <div
          v-for="(sheet, idx) in SIGN_SHEETS"
          :key="sheet.id"
          role="button"
          tabindex="0"
          :aria-label="sheet.label"
          class="mc-pos-item mc-sign-banner-slot"
          :class="{
            active: activeSheetId === sheet.id,
            selected: isMobileView && selectedSheetId === sheet.id
          }"
          :style="{
            left: (8 / 176) * 100 + '%',
            top: ((24 + idx * 18) / 126) * 100 + '%',
            width: (160 / 176) * 100 + '%',
            height: (16 / 126) * 100 + '%'
          }"
          @mouseenter="onBannerHover($event, sheet)"
          @mouseleave="hideTooltip()"
          @focus="onBannerHover($event, sheet)"
          @blur="hideTooltip()"
          @click="onBannerClick(sheet)"
          @keydown.enter.prevent="onBannerClick(sheet)"
          @keydown.space.prevent="onBannerClick(sheet)"
        >
          <div class="mc-sign-banner-tiles">
            <img
              :src="withBase(sheet.tiles[0])"
              :alt="sheet.label"
              class="mc-sign-tile mc-sign-tile-0"
            />
            <img
              :src="withBase(sheet.tiles[1])"
              alt=""
              aria-hidden="true"
              class="mc-sign-tile mc-sign-tile-1"
            />
            <img
              :src="withBase(sheet.tiles[2])"
              alt=""
              aria-hidden="true"
              class="mc-sign-tile mc-sign-tile-2"
            />
          </div>
          <div class="mc-slot-highlight mc-sign-banner-highlight"></div>
        </div>
      </div>

      <!-- 手機版詳情卡 / 提示 -->
      <div v-if="isMobileView && selectedSheet" class="mc-mobile-detail-card">
        <div class="mc-detail-header">
          <div class="mc-sign-detail-banner">
            <img
              :src="withBase(selectedSheet.tiles[0])"
              :alt="selectedSheet.label"
              class="mc-sign-tile mc-sign-tile-0"
            />
            <img
              :src="withBase(selectedSheet.tiles[1])"
              alt=""
              aria-hidden="true"
              class="mc-sign-tile mc-sign-tile-1"
            />
            <img
              :src="withBase(selectedSheet.tiles[2])"
              alt=""
              aria-hidden="true"
              class="mc-sign-tile mc-sign-tile-2"
            />
          </div>
          <div class="mc-detail-title" v-html="formatText(selectedSheet.selectTitle)"></div>
          <button
            type="button"
            class="mc-detail-close"
            aria-label="關閉詳情"
            @click="selectedSheetId = null"
          >✕</button>
        </div>
        <div class="mc-detail-lore" v-html="formatText(selectedSheet.selectLore)"></div>
        <div class="mc-detail-actions">
          <button
            type="button"
            class="mc-detail-action"
            @click="jumpToSheet(selectedSheet.id)"
          >
            切換並查看「{{ selectedSheet.label }}」簽到簿 ↓
          </button>
        </div>
      </div>
      <div v-else-if="isMobileView" class="mc-mobile-hint">
        點擊上方簽到簿橫幅切換並查看對應簽到簿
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

  <McReelPreviewGui
    v-else
    :bg="activeSheet.bg"
    :label="`${activeSheet.label}介面預覽`"
    :width="176"
    :height="144"
    :slots="activeSheet.slots"
    :tabs="SHEET_TABS"
    :active-tab="activeSheetId"
    tabs-label="簽到簿切換"
    :reset-key="activeSheetId"
    :emoji-map="inlineEmojiMap"
    mobile-hint="點擊上方格子查看每日獎勵與簽到按鈕說明"
    @update:active-tab="onTabChange"
  />
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { withBase } from 'vitepress'
import { formatMinecraftText, type InlineEmojiEntry } from '../utils/minecraftText'
import { scrollToAnchor } from '../utils/mcReelGui'
import { useMcTooltip } from '../utils/useMcTooltip'
import {
  SIGN_SHEETS,
  SIGN_SHEET_MAP,
  type SignSheetDefinition,
  type SignSheetId
} from '../data/signData'
import McReelPreviewGui from './McReelPreviewGui.vue'

type SignGuiView = 'select' | 'sheet'

const props = withDefaults(
  defineProps<{
    view?: SignGuiView
  }>(),
  {
    view: 'select'
  }
)

// 模組層級共用狀態，讓上方「簽到簿清單」與下方「簽到簿預覽」同步切換
const activeSheetId = ref<SignSheetId>('normal')

const SHEET_TABS = SIGN_SHEETS.map((sheet) => ({
  id: sheet.id,
  label: sheet.label
}))

const inlineEmojiMap: Record<string, InlineEmojiEntry> = {
  click: { src: withBase('/textures/emoji/click.png'), alt: '點擊' },
  paperclip: { src: withBase('/textures/emoji/paperclip.png'), alt: '規則' },
  mail: { src: withBase('/textures/item/menu/mail/entry_unread.png'), alt: '信件' },
  currency: { src: withBase('/textures/emoji/currency.png'), alt: '貓幣', className: 'mc-inline-emoji-coin' },
  rank: { src: withBase('/textures/emoji/rank.png'), alt: '牌位點數', className: 'mc-inline-emoji-coin' }
}

const { tooltipRef, tooltip, isMobileView, showTooltip, hideTooltip } = useMcTooltip()
const selectedSheetId = ref<SignSheetId | null>(null)

const activeSheet = computed(() => SIGN_SHEET_MAP[activeSheetId.value])
const selectedSheet = computed<SignSheetDefinition | null>(() =>
  selectedSheetId.value ? SIGN_SHEET_MAP[selectedSheetId.value] : null
)

watch(isMobileView, (mobile) => {
  if (!mobile) {
    selectedSheetId.value = null
  }
})

function formatText(text: string): string {
  return formatMinecraftText(text, inlineEmojiMap)
}

function onBannerHover(event: MouseEvent | FocusEvent, sheet: SignSheetDefinition): void {
  if (isMobileView.value) return
  showTooltip(event as MouseEvent, sheet.selectTitle, sheet.selectLore)
}

function jumpToSheet(id: SignSheetId): void {
  activeSheetId.value = id
  hideTooltip()
  scrollToAnchor('sign-sheet-preview')
}

function onBannerClick(sheet: SignSheetDefinition): void {
  if (isMobileView.value) {
    selectedSheetId.value = selectedSheetId.value === sheet.id ? null : sheet.id
    return
  }
  jumpToSheet(sheet.id)
}

function onTabChange(id: string): void {
  activeSheetId.value = id as SignSheetId
}
</script>

<style scoped>
.mc-sign-select-container {
  width: 100%;
  max-width: 528px;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.mc-sign-select-canvas {
  position: relative;
  isolation: isolate;
  width: 100%;
  max-width: 528px;
  height: auto;
}

.mc-sign-select-canvas::before {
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

.mc-sign-banner-slot {
  z-index: 1;
  cursor: pointer;
}

.mc-sign-banner-tiles {
  display: flex;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.mc-sign-tile {
  display: block;
  height: 100%;
  object-fit: fill;
  image-rendering: pixelated;
  image-rendering: crisp-edges;
  pointer-events: none;
}

.mc-sign-tile-0,
.mc-sign-tile-1 {
  width: calc(54 / 160 * 100%);
}

.mc-sign-tile-2 {
  width: calc(52 / 160 * 100%);
}

.mc-sign-banner-highlight {
  inset: 0;
}

.mc-sign-banner-slot.selected .mc-sign-banner-highlight {
  opacity: 1;
  background-color: rgba(255, 255, 255, 0.3);
  box-shadow: inset 0 0 0 2px #ffaa00;
}

@media (hover: hover) {
  .mc-sign-banner-slot:hover .mc-sign-banner-highlight {
    opacity: 1;
    background-color: rgba(255, 255, 255, 0.25);
  }
}

.mc-sign-detail-banner {
  display: flex;
  width: 120px;
  height: 12px;
  flex-shrink: 0;
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.mc-preview-tooltip .tooltip-lore {
  margin-top: 10px;
}
</style>
