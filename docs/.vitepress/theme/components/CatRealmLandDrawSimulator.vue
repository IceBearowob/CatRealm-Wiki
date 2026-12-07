<template>
  <div class="mc-gui-wrapper">
    <div class="mc-draw-sim-container">
      <!-- 畫布：176x72 官方領地抽選介面，3 倍像素比 (528x216) -->
      <div
        role="region"
        aria-label="領地抽選模擬器介面"
        class="mc-draw-sim-canvas"
        :style="{ backgroundImage: `url(${withBase('/textures/gui/land_draw.png')})` }"
      >
        <!-- 上方 9 格空島轉輪槽位 -->
        <div
          v-for="slot in reelSlots"
          :key="`reel-${slot.col}`"
          :role="slot.item && !isDrawing ? 'button' : undefined"
          :tabindex="slot.item && !isDrawing ? 0 : undefined"
          :aria-label="slot.item ? slot.item.rawName : '空島待抽選格'"
          class="mc-pos-item mc-draw-slot"
          :class="{
            'has-item': Boolean(slot.item),
            'is-center': slot.col === 4,
            'is-spinning': isDrawing,
            selected: !isDrawing && isMobileView && selectedSlotKey === slot.key
          }"
          :style="{
            left: ((7 + slot.col * 18) / 176 * 100) + '%',
            top: (23 / 72 * 100) + '%',
            width: (18 / 176 * 100) + '%',
            height: (18 / 72 * 100) + '%'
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

        <!-- 下方中央：開始抽選按鈕 -->
        <div
          role="button"
          :tabindex="isDrawing ? -1 : 0"
          :aria-disabled="isDrawing ? 'true' : undefined"
          :aria-label="isDrawing ? '領地抽選中' : '生成新的隨機領地'"
          class="mc-pos-item mc-draw-btn"
          :class="{ 'is-disabled': isDrawing, selected: isMobileView && selectedSlotKey === 'ticket' }"
          :style="{
            left: (79 / 176 * 100) + '%',
            top: (41 / 72 * 100) + '%',
            width: (18 / 176 * 100) + '%',
            height: (18 / 72 * 100) + '%'
          }"
          @mouseenter="onTicketHover($event)"
          @mouseleave="hideTooltip"
          @focus="onTicketHover($event)"
          @blur="hideTooltip"
          @click="onTicketClick"
          @keydown.enter.prevent="onTicketClick"
          @keydown.space.prevent="onTicketClick"
        >
          <div v-if="!isDrawing" class="mc-slot-highlight"></div>
          <img
            :src="withBase(isDrawing ? '/textures/item/menu/ticket_off.png' : '/textures/item/menu/ticket_on.png')"
            :alt="isDrawing ? '領地抽選中' : '生成新的隨機領地'"
            class="mc-pixel-icon"
          />
        </div>

        <!-- 下方右側：抽選機率清單按鈕 -->
        <div
          role="button"
          tabindex="0"
          :aria-expanded="showOddsPanel"
          aria-label="展開或收合抽選機率"
          class="mc-pos-item mc-draw-btn"
          :class="{
            selected: isMobileView && selectedSlotKey === 'odds'
          }"
          :style="{
            left: (151 / 176 * 100) + '%',
            top: (41 / 72 * 100) + '%',
            width: (18 / 176 * 100) + '%',
            height: (18 / 72 * 100) + '%'
          }"
          @mouseenter="onOddsHover($event)"
          @mouseleave="hideTooltip"
          @focus="onOddsHover($event)"
          @blur="hideTooltip"
          @click="onOddsClick"
          @keydown.enter.prevent="onOddsClick"
          @keydown.space.prevent="onOddsClick"
        >
          <div class="mc-slot-highlight"></div>
          <img
            :src="withBase('/textures/item/menu/list_on.png')"
            alt="抽選機率"
            class="mc-pixel-icon"
          />
        </div>
      </div>

      <!-- 狀態 / 抽選結果橫幅 -->
      <div
        v-if="isDrawing"
        class="mc-sim-outcome is-drawing"
        role="status"
        aria-live="polite"
      >
        <div class="mc-sim-outcome-title">領地抽選中…</div>
        <div class="mc-sim-outcome-desc">
          正在隨機抽選空島（本次耗時隨機），可隨時點擊「跳過」直接查看結果。
        </div>
      </div>
      <div
        v-else-if="lastResult"
        :key="lastResult.id"
        class="mc-sim-outcome is-result"
        :class="`dim-${lastResult.item.dimension}`"
        role="status"
        aria-live="polite"
      >
        <div class="mc-draw-result-row">
          <img
            :src="withBase(lastResult.item.icon)"
            :alt="lastResult.item.rawName"
            class="mc-draw-result-icon"
          />
          <div class="mc-draw-result-body">
            <div class="mc-sim-outcome-title mc-draw-result-title">
              <span>抽中：{{ lastResult.item.rawName }}（{{ SIZE_LABELS[lastResult.size] }}）</span>
              <span class="mc-draw-badge" :class="`dim-${lastResult.item.dimension}`">
                {{ DIMENSION_LABELS[lastResult.item.dimension] }} · {{ KIND_LABELS[lastResult.item.kind] }}
              </span>
            </div>
            <div class="mc-sim-outcome-desc">
              出現機率 {{ lastResult.item.totalRate }}（{{ SIZE_LABELS[lastResult.size] }} {{ getOutcomeSizeRate(lastResult.item, lastResult.size) }}）｜尺寸：{{ SIZE_DIMENSIONS_TEXT[lastResult.size] }}
            </div>
          </div>
        </div>
      </div>

      <!-- 操作控制列 -->
      <div class="mc-sim-controls">
        <div class="mc-sim-actions-row">
          <button
            type="button"
            class="mc-bt-tab-btn mc-sim-primary-btn"
            :disabled="isDrawing"
            @click="startDraw"
          >
            {{ isDrawing ? '抽選中…' : `開始抽選` }}
          </button>

          <button
            type="button"
            class="mc-bt-tab-btn mc-sim-skip-btn"
            :disabled="!isDrawing"
            @click="skipCurrentDraw"
          >
            跳過
          </button>

          <label class="mc-sim-toggle">
            <input v-model="skipAnimation" type="checkbox" />
            <span>跳過動畫</span>
          </label>

          <div class="mc-sim-audio">
            <button
              type="button"
              class="mc-sim-audio-btn"
              :aria-label="isMuted || effectiveVolume === 0 ? '開啟抽選音效' : '靜音抽選音效'"
              :aria-pressed="isMuted || effectiveVolume === 0"
              @click="toggleMute"
            >
              {{ volumeIcon }}
            </button>
            <input
              type="range"
              min="0"
              max="100"
              step="5"
              class="mc-sim-audio-slider"
              aria-label="抽選音效音量"
              :value="effectiveVolume"
              @input="onVolumeInput"
            />
            <span class="mc-sim-audio-value">{{ effectiveVolume }}%</span>
          </div>
        </div>
      </div>

      <!-- 手機版點擊詳情卡 / 操作提示 -->
      <div v-if="!isDrawing && isMobileView && selectedDetail" class="mc-mobile-detail-card">
        <div class="mc-detail-header">
          <img
            :src="withBase(selectedDetail.icon)"
            :alt="selectedDetail.rawName"
            class="mc-detail-icon"
          />
          <div class="mc-detail-title" v-html="formatDrawText(selectedDetail.title)"></div>
          <button
            type="button"
            class="mc-detail-close"
            aria-label="關閉詳情"
            @click="selectedSlotKey = null"
          >✕</button>
        </div>
        <div v-if="selectedDetail.lore" class="mc-detail-lore" v-html="formatDrawText(selectedDetail.lore)"></div>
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
        點擊上方抽選券或下方「開始抽選」模擬領地抽選；點擊各空島可查看出現機率
      </div>

      <!-- 可折疊抽選機率面板 -->
      <div v-if="showOddsPanel" class="mc-draw-odds-panel" role="region" aria-label="全部 56 種空島抽選機率">
        <div class="mc-draw-odds-header">
          <span class="mc-draw-odds-title">全部 56 種空島抽選機率</span>
          <button
            type="button"
            class="mc-bt-tab-btn mc-draw-odds-close"
            @click="showOddsPanel = false"
          >
            收合
          </button>
        </div>
        <CatRealmLandOdds />
      </div>

      <!-- 累計模擬統計卡片 -->
      <div v-if="stats.totalDraws > 0" class="mc-sim-stats">
        <div class="mc-sim-stats-header">
          <span class="mc-sim-stats-title">累計抽選統計</span>
          <button
            type="button"
            class="mc-bt-tab-btn mc-sim-stats-reset"
            :disabled="isDrawing"
            @click="resetStats"
          >
            重置統計
          </button>
        </div>

        <div class="mc-sim-stats-grid">
          <div class="mc-sim-stat-item">
            <div class="mc-sim-stat-label">抽選次數</div>
            <div class="mc-sim-stat-value">{{ stats.totalDraws.toLocaleString('en-US') }} 次</div>
            <div class="mc-sim-stat-sub">
              生態域 {{ stats.biomeDraws }} / 結構 {{ stats.structureDraws }}
            </div>
          </div>

          <div class="mc-sim-stat-item">
            <div class="mc-sim-stat-label">累計花費</div>
            <div class="mc-sim-stat-value">
              {{ (stats.totalDraws * LAND_DRAW_COST).toLocaleString('en-US') }} 貓幣
            </div>
            <div class="mc-sim-stat-sub">
              中型 {{ stats.mediumDraws }} / 大型 {{ stats.largeDraws }}
            </div>
          </div>

          <div class="mc-sim-stat-item">
            <div class="mc-sim-stat-label">已抽到空島種數</div>
            <div class="mc-sim-stat-value">
              {{ uniqueIslandCount }} / {{ ALL_LAND_ODDS_ITEMS.length }} 種
            </div>
            <div class="mc-sim-stat-sub">
              主世界 {{ stats.overworldDraws }} · 地獄 {{ stats.netherDraws }} · 終界 {{ stats.endDraws }}
            </div>
          </div>
        </div>

        <!-- 抽到的空島統計清單 -->
        <div class="mc-draw-island-stats">
          <div class="mc-draw-island-stats-header">
            <span class="mc-draw-island-stats-title">抽到的空島</span>
            <div class="mc-draw-filter-group" role="group" aria-label="篩選抽到的空島類型">
              <button
                type="button"
                class="mc-bt-tab-btn mc-draw-filter-btn"
                :class="{ active: islandFilter === 'all' }"
                @click="islandFilter = 'all'"
              >
                全部 ({{ uniqueIslandCount }})
              </button>
              <button
                type="button"
                class="mc-bt-tab-btn mc-draw-filter-btn"
                :class="{ active: islandFilter === 'structure' }"
                @click="islandFilter = 'structure'"
              >
                結構空島 ({{ uniqueStructureCount }})
              </button>
              <button
                type="button"
                class="mc-bt-tab-btn mc-draw-filter-btn"
                :class="{ active: islandFilter === 'biome' }"
                @click="islandFilter = 'biome'"
              >
                生態域空島 ({{ uniqueBiomeCount }})
              </button>
            </div>
          </div>

          <div v-if="filteredIslandStats.length > 0" class="mc-draw-island-list">
            <div
              v-for="entry in filteredIslandStats"
              :key="entry.item.id"
              class="mc-draw-island-row"
            >
              <img
                :src="withBase(entry.item.icon)"
                :alt="entry.item.rawName"
                class="mc-draw-island-icon"
              />
              <div class="mc-draw-island-info">
                <div class="mc-draw-island-name-line">
                  <span class="mc-draw-island-name">{{ entry.item.rawName }}</span>
                  <span class="mc-draw-badge" :class="`dim-${entry.item.dimension}`">
                    {{ DIMENSION_LABELS[entry.item.dimension] }}
                  </span>
                  <span class="mc-draw-kind-tag">
                    {{ entry.item.kind === 'structure' ? '結構' : '生態域' }}
                  </span>
                </div>
                <div class="mc-draw-island-size-line">
                  <template v-if="entry.item.mediumRate">
                    中型 {{ entry.mediumCount }} · 大型 {{ entry.largeCount }}
                  </template>
                  <template v-else>
                    大型 {{ entry.largeCount }}
                  </template>
                </div>
              </div>
              <div class="mc-draw-island-metrics">
                <div class="mc-draw-island-count">
                  ×{{ entry.count }}
                  <span class="mc-draw-island-pct">({{ formatSharePercent(entry.count) }}%)</span>
                </div>
                <div class="mc-draw-island-theory">理論 {{ entry.item.totalRate }}</div>
              </div>
            </div>
          </div>
          <div v-else class="mc-draw-island-empty">
            此分類目前尚未抽到任何空島
          </div>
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
      <div class="tooltip-title" v-html="formatDrawText(tooltip.title)"></div>
      <div v-if="tooltip.lore" class="tooltip-lore" v-html="formatDrawText(tooltip.lore)"></div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, reactive, ref, watch } from 'vue'
import { withBase } from 'vitepress'
import type { LandOddsItem } from '../data/landOddsData'
import { createLandDrawAudioPlayer } from '../utils/landDrawAudio'
import {
  ALL_LAND_ODDS_ITEMS,
  DEFAULT_IDLE_REEL_IDS,
  DIMENSION_LABELS,
  KIND_LABELS,
  LAND_DRAW_COST,
  LAND_ODDS_BY_ID,
  SIZE_DIMENSIONS_TEXT,
  SIZE_LABELS,
  buildLandSpinPlan,
  getOutcomeSizeRate,
  type LandIslandSize,
  type LandSpinPlan
} from '../utils/landDrawSimulator'
import { formatMinecraftText, type InlineEmojiEntry } from '../utils/minecraftText'
import { useMcTooltip } from '../utils/useMcTooltip'

interface ReelSlotView {
  col: number
  key: string
  item: LandOddsItem | null
}

interface DrawResultRecord {
  id: number
  item: LandOddsItem
  size: LandIslandSize
}

interface IslandStatRecord {
  item: LandOddsItem
  count: number
  mediumCount: number
  largeCount: number
  lastOrder: number
}

interface MobileSelectedDetail {
  icon: string
  rawName: string
  title: string
  lore: string
  actionLabel?: string
  onAction?: () => void
}

type IslandFilter = 'all' | 'structure' | 'biome'

const AUDIO_STORAGE_KEY = 'catrealm-land-draw-sim-audio'
const TICK_SOUND_PITCH = 1.0

const { tooltipRef, tooltip, isMobileView, showTooltip, hideTooltip } = useMcTooltip()
const audioPlayer = createLandDrawAudioPlayer(withBase)

const volume = ref(70)
const isMuted = ref(false)
const effectiveVolume = computed(() => (isMuted.value ? 0 : volume.value))
const volumeIcon = computed(() => {
  if (isMuted.value || volume.value === 0) return '🔇'
  if (volume.value < 50) return '🔉'
  return '🔊'
})

const isDrawing = ref(false)
const skipAnimation = ref(false)
const showOddsPanel = ref(false)
const selectedSlotKey = ref<string | null>(null)
const islandFilter = ref<IslandFilter>('all')

const activePlan = ref<LandSpinPlan | null>(null)
const headIndex = ref(0)
const lastResult = ref<DrawResultRecord | null>(null)

let drawSeq = 0
let drawTimers: number[] = []
let assetsPreloaded = false
let audioPreloaded = false

const stats = reactive({
  totalDraws: 0,
  biomeDraws: 0,
  structureDraws: 0,
  mediumDraws: 0,
  largeDraws: 0,
  overworldDraws: 0,
  netherDraws: 0,
  endDraws: 0
})

const islandStatsMap = ref<Record<string, IslandStatRecord>>({})

const inlineEmojiMap: Record<string, InlineEmojiEntry> = {
  click: { src: withBase('/textures/emoji/click.png'), alt: '點擊' },
  currency: { src: withBase('/textures/emoji/currency.png'), alt: '貓幣', className: 'mc-inline-emoji-coin' }
}

function formatDrawText(text: string): string {
  return formatMinecraftText(text, inlineEmojiMap)
}

function toggleMute() {
  if (isMuted.value) {
    isMuted.value = false
    if (volume.value === 0) {
      volume.value = 70
    }
  } else {
    isMuted.value = true
  }
}

function onVolumeInput(event: Event) {
  const next = Number((event.target as HTMLInputElement).value)
  if (!Number.isFinite(next)) return
  const clamped = Math.max(0, Math.min(100, Math.round(next)))
  if (clamped === 0) {
    isMuted.value = true
    return
  }
  volume.value = clamped
  if (isMuted.value) {
    isMuted.value = false
  }
}

watch(
  effectiveVolume,
  (nextVol) => {
    audioPlayer.setVolume(nextVol / 100)
  },
  { immediate: true }
)

watch([volume, isMuted], ([nextVol, nextMuted]) => {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(
      AUDIO_STORAGE_KEY,
      JSON.stringify({ volume: nextVol, muted: nextMuted })
    )
  } catch {
    // Ignore storage quota or privacy mode errors.
  }
})

watch(isMobileView, (mobile) => {
  if (!mobile) {
    selectedSlotKey.value = null
  }
})

watch(skipAnimation, (shouldSkip) => {
  if (shouldSkip && isDrawing.value) {
    skipCurrentDraw()
  }
})

function clearDrawTimers() {
  if (typeof window !== 'undefined') {
    for (const id of drawTimers) {
      window.clearTimeout(id)
    }
  }
  drawTimers = []
}

function preloadAssets() {
  if (assetsPreloaded || typeof window === 'undefined' || typeof Image === 'undefined') return
  assetsPreloaded = true
  const seen = new Set<string>()
  const paths = [
    ...ALL_LAND_ODDS_ITEMS.map((item) => item.icon),
    '/textures/item/menu/ticket_off.png',
    '/textures/item/menu/ticket_on.png',
    '/textures/item/menu/list_on.png'
  ]
  for (const rawPath of paths) {
    const src = withBase(rawPath)
    if (seen.has(src)) continue
    seen.add(src)
    const img = new Image()
    img.src = src
  }
}

onMounted(() => {
  if (typeof window === 'undefined') return
  try {
    const saved = window.localStorage.getItem(AUDIO_STORAGE_KEY)
    if (saved) {
      const parsed = JSON.parse(saved) as { volume?: unknown; muted?: unknown }
      if (typeof parsed.volume === 'number' && Number.isFinite(parsed.volume)) {
        volume.value = Math.max(0, Math.min(100, Math.round(parsed.volume)))
      }
      if (typeof parsed.muted === 'boolean') {
        isMuted.value = parsed.muted
      }
    }
  } catch {
    // Ignore storage read errors.
  }
  audioPlayer.setVolume(effectiveVolume.value / 100)
  preloadAssets()
})

onBeforeUnmount(() => {
  clearDrawTimers()
  audioPlayer.dispose()
})

const reelSlots = computed<ReelSlotView[]>(() => {
  const plan = activePlan.value
  if (!plan) {
    return DEFAULT_IDLE_REEL_IDS.map((id, col) => ({
      col,
      key: `slot-${col}`,
      item: id ? (LAND_ODDS_BY_ID.get(id) ?? null) : null
    }))
  }

  const start = Math.max(0, Math.min(headIndex.value, plan.finalHeadIndex))
  const windowItems = plan.strip.slice(start, start + 9)
  return Array.from({ length: 9 }, (_, col) => ({
    col,
    key: `slot-${col}`,
    item: windowItems[col] ?? null
  }))
})

function buildSlotTooltip(slot: ReelSlotView): { title: string; lore: string } | null {
  if (!slot.item) return null
  if (slot.col === 4 && lastResult.value && lastResult.value.item.id === slot.item.id && !isDrawing.value) {
    const size = lastResult.value.size
    return {
      title: slot.item.name,
      lore: `&a本次抽中：${SIZE_LABELS[size]}（${SIZE_DIMENSIONS_TEXT[size]}）\n\n${slot.item.lore}`
    }
  }
  return {
    title: slot.item.name,
    lore: slot.item.lore
  }
}

const selectedDetail = computed<MobileSelectedDetail | null>(() => {
  if (!isMobileView.value || isDrawing.value || !selectedSlotKey.value) return null
  if (selectedSlotKey.value === 'ticket') {
    return {
      icon: '/textures/item/menu/ticket_on.png',
      rawName: '生成新的隨機領地',
      title: '[click] &f生成新的隨機領地',
      lore: `&6${LAND_DRAW_COST.toLocaleString('en-US')} [currency] &f/ 每次`,
      actionLabel: '開始抽選 →',
      onAction: () => startDraw()
    }
  }
  if (selectedSlotKey.value === 'odds') {
    return {
      icon: '/textures/item/menu/list_on.png',
      rawName: '抽選機率',
      title: '[click] &f抽選機率',
      lore: '&7點擊展開／收合全部 56 種空島機率介面',
      actionLabel: showOddsPanel.value ? '收合抽選機率' : '展開抽選機率 ↓',
      onAction: () => {
        showOddsPanel.value = !showOddsPanel.value
      }
    }
  }
  const slot = reelSlots.value.find((s) => s.key === selectedSlotKey.value)
  if (!slot || !slot.item) return null
  const content = buildSlotTooltip(slot)
  if (!content) return null
  return {
    icon: slot.item.icon,
    rawName: slot.item.rawName,
    title: content.title,
    lore: content.lore
  }
})

function recordOutcome(plan: LandSpinPlan) {
  const { item, size } = plan.outcome
  drawSeq += 1

  lastResult.value = {
    id: drawSeq,
    item,
    size
  }

  stats.totalDraws += 1
  if (item.kind === 'biome') {
    stats.biomeDraws += 1
  } else {
    stats.structureDraws += 1
  }

  if (size === 'medium') {
    stats.mediumDraws += 1
  } else {
    stats.largeDraws += 1
  }

  if (item.dimension === 'overworld') {
    stats.overworldDraws += 1
  } else if (item.dimension === 'nether') {
    stats.netherDraws += 1
  } else {
    stats.endDraws += 1
  }

  const nextMap = { ...islandStatsMap.value }
  const existing = nextMap[item.id]
  if (existing) {
    nextMap[item.id] = {
      ...existing,
      count: existing.count + 1,
      mediumCount: existing.mediumCount + (size === 'medium' ? 1 : 0),
      largeCount: existing.largeCount + (size === 'large' ? 1 : 0),
      lastOrder: drawSeq
    }
  } else {
    nextMap[item.id] = {
      item,
      count: 1,
      mediumCount: size === 'medium' ? 1 : 0,
      largeCount: size === 'large' ? 1 : 0,
      lastOrder: drawSeq
    }
  }
  islandStatsMap.value = nextMap
}

function finalizeDraw(plan: LandSpinPlan) {
  clearDrawTimers()
  isDrawing.value = false
  headIndex.value = plan.finalHeadIndex
  recordOutcome(plan)
  audioPlayer.play('result', 1.0)
}

function startDraw() {
  if (isDrawing.value) return
  clearDrawTimers()
  selectedSlotKey.value = null
  hideTooltip()

  if (!audioPreloaded) {
    audioPreloaded = true
    audioPlayer.preload()
  }

  const plan = buildLandSpinPlan()
  activePlan.value = plan

  if (skipAnimation.value || typeof window === 'undefined') {
    finalizeDraw(plan)
    return
  }

  isDrawing.value = true
  headIndex.value = 0

  plan.stepDelaysMs.forEach((delayMs, idx) => {
    const stepNumber = idx + 1
    drawTimers.push(
      window.setTimeout(() => {
        if (!isDrawing.value) return
        headIndex.value = stepNumber
        audioPlayer.play('tick', TICK_SOUND_PITCH)
      }, delayMs)
    )
  })

  drawTimers.push(
    window.setTimeout(() => {
      if (!isDrawing.value) return
      finalizeDraw(plan)
    }, plan.resultDelayMs)
  )
}

function skipCurrentDraw() {
  if (!isDrawing.value || !activePlan.value) return
  audioPlayer.stopAll()
  finalizeDraw(activePlan.value)
}

function resetStats() {
  if (isDrawing.value) return
  clearDrawTimers()
  activePlan.value = null
  headIndex.value = 0
  lastResult.value = null
  selectedSlotKey.value = null
  islandFilter.value = 'all'
  stats.totalDraws = 0
  stats.biomeDraws = 0
  stats.structureDraws = 0
  stats.mediumDraws = 0
  stats.largeDraws = 0
  stats.overworldDraws = 0
  stats.netherDraws = 0
  stats.endDraws = 0
  islandStatsMap.value = {}
}

const sortedIslandStats = computed<IslandStatRecord[]>(() =>
  Object.values(islandStatsMap.value).sort((a, b) => {
    if (b.count !== a.count) return b.count - a.count
    return b.lastOrder - a.lastOrder
  })
)

const uniqueIslandCount = computed(() => sortedIslandStats.value.length)
const uniqueStructureCount = computed(
  () => sortedIslandStats.value.filter((entry) => entry.item.kind === 'structure').length
)
const uniqueBiomeCount = computed(
  () => sortedIslandStats.value.filter((entry) => entry.item.kind === 'biome').length
)

const filteredIslandStats = computed<IslandStatRecord[]>(() => {
  if (islandFilter.value === 'all') return sortedIslandStats.value
  return sortedIslandStats.value.filter((entry) => entry.item.kind === islandFilter.value)
})

function formatSharePercent(count: number): string {
  if (stats.totalDraws <= 0) return '0.0'
  return ((count / stats.totalDraws) * 100).toFixed(1)
}

function onReelSlotHover(event: MouseEvent | FocusEvent, slot: ReelSlotView) {
  if (isDrawing.value || isMobileView.value) {
    hideTooltip()
    return
  }
  const content = buildSlotTooltip(slot)
  if (!content) {
    hideTooltip()
    return
  }
  showTooltip(event as MouseEvent, content.title, content.lore)
}

function onReelSlotClick(slot: ReelSlotView) {
  if (isDrawing.value || !slot.item || !isMobileView.value) return
  selectedSlotKey.value = selectedSlotKey.value === slot.key ? null : slot.key
}

function onTicketHover(event: MouseEvent | FocusEvent) {
  if (isMobileView.value) return
  if (isDrawing.value) {
    showTooltip(event as MouseEvent, '&#787878領地抽選中...', '')
    return
  }
  showTooltip(
    event as MouseEvent,
    '[click] &f生成新的隨機領地',
    `&6${LAND_DRAW_COST.toLocaleString('en-US')} [currency] &f/ 每次`
  )
}

function onTicketClick() {
  if (isDrawing.value) return
  if (isMobileView.value) {
    if (selectedSlotKey.value !== 'ticket') {
      selectedSlotKey.value = 'ticket'
      return
    }
  }
  startDraw()
}

function onOddsHover(event: MouseEvent | FocusEvent) {
  if (isMobileView.value) return
  showTooltip(
    event as MouseEvent,
    '[click] &f抽選機率',
    '&7點擊展開／收合全部 56 種空島機率介面'
  )
}

function onOddsClick() {
  if (isMobileView.value && selectedSlotKey.value !== 'odds') {
    selectedSlotKey.value = 'odds'
    return
  }
  showOddsPanel.value = !showOddsPanel.value
  hideTooltip()
}
</script>

<style scoped>
.mc-draw-sim-container {
  width: 100%;
  max-width: 528px;
  display: flex;
  flex-direction: column;
  align-items: center;
}

/* 核心畫布：176x72，3 倍像素比 (528x216) */
.mc-draw-sim-canvas {
  position: relative;
  width: 100%;
  max-width: 528px;
  height: auto;
  aspect-ratio: 176 / 72;
  background-size: 100% 100%;
  background-repeat: no-repeat;
  image-rendering: pixelated;
  image-rendering: crisp-edges;
  filter: drop-shadow(0 10px 24px rgba(0, 0, 0, 0.45));
}

.mc-draw-slot {
  cursor: default;
}

.mc-draw-slot.is-spinning {
  pointer-events: none;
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

/* 狀態 / 結果橫幅 */
.mc-sim-outcome {
  width: 100%;
  margin-top: 12px;
  padding: 10px 14px;
  border-radius: 8px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  box-sizing: border-box;
  user-select: text;
  animation: mc-outcome-in 0.18s ease-out;
}

@keyframes mc-outcome-in {
  from {
    opacity: 0;
    transform: translateY(-4px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.mc-sim-outcome.is-drawing {
  border-color: var(--vp-c-warning-1, #e5a93c);
  background: var(--vp-c-warning-soft, rgba(229, 169, 60, 0.12));
}

.mc-sim-outcome.is-result {
  border-color: var(--vp-c-green-1, #18a058);
  background: var(--vp-c-green-soft, rgba(24, 160, 88, 0.12));
}

.mc-sim-outcome.is-result.dim-nether {
  border-color: #e05a47;
  background: rgba(224, 90, 71, 0.12);
}

.mc-sim-outcome.is-result.dim-end {
  border-color: #a864e8;
  background: rgba(168, 100, 232, 0.13);
}

.mc-draw-result-row {
  display: flex;
  align-items: center;
  gap: 12px;
}

.mc-draw-result-icon {
  width: 36px;
  height: 36px;
  flex-shrink: 0;
  object-fit: contain;
  image-rendering: pixelated;
  image-rendering: crisp-edges;
}

.mc-draw-result-body {
  flex: 1;
  min-width: 0;
}

.mc-sim-outcome-title {
  font-size: 14px;
  font-weight: 700;
  line-height: 1.4;
  color: var(--vp-c-text-1);
}

.mc-sim-outcome.is-drawing .mc-sim-outcome-title {
  color: var(--vp-c-warning-1, #c68618);
}

.mc-draw-result-title {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
}

.mc-sim-outcome-desc {
  margin-top: 3px;
  font-size: 13px;
  line-height: 1.5;
  color: var(--vp-c-text-1);
}

.mc-draw-badge {
  display: inline-flex;
  align-items: center;
  padding: 1px 7px;
  border-radius: 999px;
  font-size: 11.5px;
  font-weight: 600;
  line-height: 1.4;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-2);
}

.mc-draw-badge.dim-overworld {
  border-color: rgba(24, 160, 88, 0.45);
  color: var(--vp-c-green-1, #18a058);
}

.mc-draw-badge.dim-nether {
  border-color: rgba(224, 90, 71, 0.45);
  color: #e05a47;
}

.mc-draw-badge.dim-end {
  border-color: rgba(168, 100, 232, 0.5);
  color: #a864e8;
}

/* 控制列 */
.mc-sim-controls {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  width: 100%;
  margin-top: 12px;
}

.mc-sim-actions-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 8px;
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

.mc-bt-tab-btn:hover:not(:disabled) {
  color: var(--vp-c-text-1);
  border-color: var(--vp-c-brand-1);
}

.mc-bt-tab-btn.active {
  background: var(--vp-c-brand-soft);
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
  font-weight: 600;
}

.mc-bt-tab-btn:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.mc-sim-primary-btn {
  background: var(--vp-c-brand-1);
  border-color: var(--vp-c-brand-1);
  color: #ffffff;
  font-weight: 600;
}

.mc-sim-primary-btn:hover:not(:disabled) {
  background: var(--vp-c-brand-2, var(--vp-c-brand-1));
  border-color: var(--vp-c-brand-2, var(--vp-c-brand-1));
  color: #ffffff;
}

.mc-sim-skip-btn {
  font-weight: 600;
}

.mc-sim-skip-btn:not(:disabled) {
  border-color: #e5a93c;
  color: #c68618;
  background: rgba(229, 169, 60, 0.12);
}

.mc-sim-toggle {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  border-radius: 6px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  font-size: 13px;
  color: var(--vp-c-text-2);
  cursor: pointer;
}

.mc-sim-toggle input {
  margin: 0;
  cursor: pointer;
  accent-color: var(--vp-c-brand-1);
}

.mc-sim-audio {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  border-radius: 6px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  font-size: 13px;
  color: var(--vp-c-text-2);
}

.mc-sim-audio-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  width: 20px;
  height: 20px;
  border: none;
  background: transparent;
  font-size: 14px;
  line-height: 1;
  cursor: pointer;
  color: inherit;
}

.mc-sim-audio-slider {
  width: 76px;
  margin: 0;
  cursor: pointer;
  accent-color: var(--vp-c-brand-1);
}

.mc-sim-audio-value {
  min-width: 36px;
  text-align: right;
  font-size: 12px;
  font-variant-numeric: tabular-nums;
  color: var(--vp-c-text-2);
}

/* 展開式抽選機率面板 */
.mc-draw-odds-panel {
  width: 100%;
  margin-top: 12px;
  padding: 12px 14px 4px;
  border-radius: 8px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  box-sizing: border-box;
}

.mc-draw-odds-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.mc-draw-odds-title {
  font-size: 13.5px;
  font-weight: 700;
  color: var(--vp-c-text-1);
}

.mc-draw-odds-close {
  padding: 2px 9px;
  font-size: 12px;
}

/* 累計模擬統計卡片 */
.mc-sim-stats {
  width: 100%;
  margin-top: 12px;
  padding: 12px 14px;
  border-radius: 8px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  box-sizing: border-box;
  user-select: text;
}

.mc-sim-stats-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 10px;
}

.mc-sim-stats-title {
  font-size: 13.5px;
  font-weight: 700;
  color: var(--vp-c-text-1);
}

.mc-sim-stats-reset {
  padding: 2px 9px;
  font-size: 12px;
}

.mc-sim-stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
  gap: 8px;
}

.mc-sim-stat-item {
  padding: 8px 10px;
  border-radius: 6px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
}

.mc-sim-stat-label {
  font-size: 12px;
  color: var(--vp-c-text-2);
}

.mc-sim-stat-value {
  margin-top: 2px;
  font-size: 15px;
  font-weight: 700;
  color: var(--vp-c-text-1);
  font-variant-numeric: tabular-nums;
}

.mc-sim-stat-sub {
  margin-top: 2px;
  font-size: 11.5px;
  color: var(--vp-c-text-3);
}

/* 抽到的空島列表 */
.mc-draw-island-stats {
  margin-top: 12px;
  padding-top: 12px;
  border-top: 1px solid var(--vp-c-divider);
}

.mc-draw-island-stats-header {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 8px;
}

.mc-draw-island-stats-title {
  font-size: 13px;
  font-weight: 700;
  color: var(--vp-c-text-1);
}

.mc-draw-filter-group {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.mc-draw-filter-btn {
  padding: 2px 8px;
  font-size: 12px;
}

.mc-draw-island-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
  max-height: 340px;
  overflow-y: auto;
  padding-right: 2px;
}

.mc-draw-island-row {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 7px 10px;
  border-radius: 6px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
}

.mc-draw-island-icon {
  width: 26px;
  height: 26px;
  flex-shrink: 0;
  object-fit: contain;
  image-rendering: pixelated;
  image-rendering: crisp-edges;
}

.mc-draw-island-info {
  flex: 1;
  min-width: 0;
}

.mc-draw-island-name-line {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
}

.mc-draw-island-name {
  font-size: 13px;
  font-weight: 600;
  color: var(--vp-c-text-1);
}

.mc-draw-kind-tag {
  font-size: 11px;
  color: var(--vp-c-text-3);
}

.mc-draw-island-size-line {
  margin-top: 2px;
  font-size: 11.5px;
  color: var(--vp-c-text-2);
  font-variant-numeric: tabular-nums;
}

.mc-draw-island-metrics {
  text-align: right;
  flex-shrink: 0;
}

.mc-draw-island-count {
  font-size: 13.5px;
  font-weight: 700;
  color: var(--vp-c-text-1);
  font-variant-numeric: tabular-nums;
}

.mc-draw-island-pct {
  font-size: 12px;
  font-weight: 500;
  color: var(--vp-c-brand-1);
}

.mc-draw-island-theory {
  margin-top: 2px;
  font-size: 11px;
  color: var(--vp-c-text-3);
  font-variant-numeric: tabular-nums;
}

.mc-draw-island-empty {
  padding: 14px 10px;
  text-align: center;
  font-size: 12.5px;
  color: var(--vp-c-text-3);
  border-radius: 6px;
  border: 1px dashed var(--vp-c-divider);
  background: var(--vp-c-bg);
}
</style>
