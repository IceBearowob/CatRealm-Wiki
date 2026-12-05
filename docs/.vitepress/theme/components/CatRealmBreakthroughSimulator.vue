<template>
  <div class="mc-gui-wrapper">
    <div class="mc-bt-container">
      <!-- 畫布：176x90 官方突破台材質，以 3 倍像素比 (528x270) 呈現 -->
      <div
        class="mc-bt-canvas"
        :style="{ backgroundImage: `url(${withBase('/textures/gui/enchant_breakthrough.png')})` }"
      >
        <div
          v-for="slot in visibleSlots"
          :key="slot.key"
          :data-slot="slot.key"
          :role="slot.interactive !== false ? 'button' : undefined"
          :tabindex="slot.interactive !== false ? 0 : undefined"
          :aria-label="slot.interactive !== false ? slot.ariaLabel : undefined"
          :aria-expanded="isPickerSlot(slot.key) ? openPicker === slot.key : undefined"
          :aria-hidden="slot.interactive === false ? 'true' : undefined"
          class="mc-pos-item mc-bt-slot"
          :class="{
            'is-non-interactive': slot.interactive === false,
            'is-locked': isRefining && (isPickerSlot(slot.key) || slot.key === 'result'),
            selected: slot.interactive !== false && (openPicker === slot.key || (isMobileView && selectedSlotKey === slot.key))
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
          <span
            v-if="slot.count"
            class="mc-item-count"
            :class="{ 'is-compact': slot.count.length >= 4 }"
            aria-hidden="true"
          >{{ slot.count }}</span>
        </div>
      </div>

      <!-- 精煉狀態 / 突破結果橫幅 -->
      <div
        v-if="isRefining"
        class="mc-sim-outcome is-refining"
        role="status"
        aria-live="polite"
      >
        <div class="mc-sim-outcome-title">突破中…</div>
        <div class="mc-sim-outcome-desc">
          正在為 {{ selectedGear?.name }} 嘗試突破 {{ selectedStone?.guide.rawName }} {{ ROMAN[targetLevel - 1] }}（成功率 {{ successChance }}%）
        </div>
      </div>
      <div
        v-else-if="lastOutcome"
        :key="lastOutcome.id"
        class="mc-sim-outcome"
        :class="lastOutcome.success ? 'is-success' : 'is-failure'"
        role="status"
        aria-live="polite"
      >
        <div class="mc-sim-outcome-title">
          {{ lastOutcome.success ? (lastOutcome.bigSuccess ? '高階突破成功！' : '突破成功！') : '突破失敗' }}
        </div>
        <div class="mc-sim-outcome-desc">
          <template v-if="lastOutcome.success">
            {{ lastOutcome.gearName }} 已獲得 {{ lastOutcome.stoneName }} {{ lastOutcome.targetRoman }}（成功率 {{ lastOutcome.chance }}%｜消耗 {{ lastOutcome.diamonds.toLocaleString('en-US') }} 鑽石、{{ lastOutcome.levels }} 級、精煉板 ×1、附魔石 ×1）
          </template>
          <template v-else>
            {{ lastOutcome.gearName }} 未能突破 {{ lastOutcome.stoneName }} {{ lastOutcome.targetRoman }}（成功率 {{ lastOutcome.chance }}%｜扣除 {{ lastOutcome.diamonds.toLocaleString('en-US') }} 鑽石、{{ lastOutcome.levels }} 級，未消耗精煉板與附魔石）
          </template>
        </div>
      </div>

      <!-- 目標等級列與突破操作列 -->
      <div class="mc-sim-controls">
        <div v-if="selectedStone" class="mc-sim-levels" role="group" aria-label="選擇突破目標等級">
          <span class="mc-sim-status-badge" :class="{ 'is-capped': isCapped }">
            目前：{{ currentLevel > 0 ? `${selectedStone.guide.rawName} ${ROMAN[currentLevel - 1]}` : '無' }}{{ isCapped ? '（已滿級）' : '' }}
          </span>
          <span class="mc-sim-controls-label">目標等級：</span>
          <button
            v-for="lv in selectedStone.maxLevel"
            :key="lv"
            type="button"
            class="mc-bt-tab-btn"
            :class="{ active: !isCapped && targetLevel === lv }"
            :aria-pressed="!isCapped && targetLevel === lv"
            :disabled="isRefining"
            @click="selectTargetLevel(lv)"
          >
            {{ ROMAN[lv - 1] }}
          </button>
        </div>

        <div class="mc-sim-actions-row">
          <button
            v-if="isReady"
            type="button"
            class="mc-bt-tab-btn mc-sim-refine-btn"
            :disabled="!canRefine"
            @click="startBreakthrough"
          >
            {{ isRefining ? '突破中…' : isCapped ? '已突破至上限' : '開始突破' }}
          </button>
          <label class="mc-sim-toggle">
            <input v-model="skipAnimation" type="checkbox" />
            <span>跳過動畫</span>
          </label>
          <div class="mc-sim-audio">
            <button
              type="button"
              class="mc-sim-audio-btn"
              :aria-label="isMuted || effectiveVolume === 0 ? '開啟突破音效' : '靜音突破音效'"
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
              aria-label="突破音效音量"
              :value="effectiveVolume"
              @input="onVolumeInput"
            />
            <span class="mc-sim-audio-value">{{ effectiveVolume }}%</span>
          </div>
          <button
            v-if="hasAnySelection || stats.attempts > 0"
            type="button"
            class="mc-bt-tab-btn mc-sim-clear-btn"
            @click="clearAll"
          >
            全部清空
          </button>
        </div>
      </div>

      <!-- 展開式 Minecraft 格子選擇面板 -->
      <div v-if="openPicker" class="mc-sim-picker" role="region" :aria-label="pickerTitle">
        <div class="mc-sim-picker-header">
          <span class="mc-sim-picker-title">{{ pickerTitle }}</span>
          <div class="mc-sim-picker-actions">
            <button
              type="button"
              class="mc-sim-picker-btn"
              :disabled="!pickerCanRemove"
              @click="removeCurrentSlot"
            >
              移出
            </button>
            <button
              type="button"
              class="mc-sim-picker-btn"
              aria-label="關閉選擇面板"
              @click="closePicker"
            >
              ✕
            </button>
          </div>
        </div>
        <div class="mc-sim-picker-grid">
          <button
            v-for="item in pickerItems"
            :key="item.id"
            type="button"
            class="mc-sim-picker-slot"
            :class="{
              'is-active': item.active,
              'is-preview': isMobileView && pickerPreviewId === item.id
            }"
            :aria-label="item.label"
            :aria-pressed="item.active"
            @mouseenter="onPickerHover($event, item.title, item.lore)"
            @mouseleave="hideTooltip"
            @click="onPickerItemClick(item)"
          >
            <div class="mc-slot-highlight"></div>
            <img :src="withBase(item.icon)" :alt="item.label" class="mc-pixel-icon" />
          </button>
        </div>
      </div>

      <!-- 手機版選擇面板詳情卡 / 操作提示 -->
      <div v-if="isMobileView && openPicker && pickerPreviewItem" class="mc-mobile-detail-card">
        <div class="mc-detail-header">
          <img
            :src="withBase(pickerPreviewItem.icon)"
            :alt="pickerPreviewItem.label"
            class="mc-detail-icon"
          />
          <div class="mc-detail-title" v-html="formatTableText(pickerPreviewItem.title)"></div>
          <button
            type="button"
            class="mc-detail-close"
            aria-label="關閉詳情"
            @click="pickerPreviewId = null"
          >✕</button>
        </div>
        <div v-if="pickerPreviewItem.lore" class="mc-detail-lore" v-html="formatTableText(pickerPreviewItem.lore)"></div>
        <div class="mc-detail-actions">
          <button
            type="button"
            class="mc-detail-action"
            @click="pickerPreviewItem.onSelect()"
          >
            {{ pickerPreviewItem.active ? '已放入（關閉）' : `放入 ${pickerPreviewItem.label}` }}
          </button>
        </div>
      </div>
      <div v-else-if="isMobileView && openPicker" class="mc-mobile-hint">
        點擊上方格子查看詳細資訊，再次點擊或按「放入」即可套用
      </div>
      <!-- 手機版點擊詳情卡 / 操作提示 -->
      <div v-else-if="isMobileView && selectedSlot" class="mc-mobile-detail-card">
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
        點擊精煉板、物品或突破石欄位進行選取；放齊後點擊下方突破預覽物即可模擬突破
      </div>

      <!-- 本次試算摘要區 -->
      <div v-if="isReady && selectedPlate && selectedStone" class="mc-sim-summary">
        <p v-if="!isCapped" class="mc-sim-summary-main">
          每次花費 <strong>{{ diamondCost.toLocaleString('en-US') }}</strong> 鑽石、<strong>{{ levelCost }}</strong> 級｜成功率 <strong>{{ successChance }}%</strong>｜成功時另扣 {{ selectedPlate.guide.rawName }} ×1、{{ selectedStone.guide.rawName }}附魔石 ×1
        </p>
        <p v-else class="mc-sim-summary-main">
          目前裝備的「<strong>{{ selectedStone.guide.rawName }}</strong>」已突破至最高等級（{{ ROMAN[selectedStone.maxLevel - 1] }}），可更換其他突破石或點選上方目標等級重新模擬。
        </p>
        <p v-if="!isCapped && selectedStone.guide.conflicts && selectedStone.guide.conflicts.length > 0" class="mc-sim-summary-conflict">
          互斥附魔（突破成功時會覆蓋）：{{ selectedStone.guide.conflicts.join('、') }}
        </p>
      </div>

      <!-- 累計模擬統計卡片 -->
      <div v-if="stats.attempts > 0" class="mc-sim-stats">
        <div class="mc-sim-stats-header">
          <span class="mc-sim-stats-title">累計模擬統計</span>
          <button
            type="button"
            class="mc-bt-tab-btn mc-sim-stats-reset"
            :disabled="isRefining"
            @click="resetStats"
          >
            重置統計
          </button>
        </div>
        <div class="mc-sim-stats-grid">
          <div class="mc-sim-stat-item">
            <div class="mc-sim-stat-label">嘗試次數</div>
            <div class="mc-sim-stat-value">{{ stats.attempts.toLocaleString('en-US') }} 次</div>
            <div class="mc-sim-stat-sub">成功 {{ stats.successes }} / 失敗 {{ stats.failures }}</div>
          </div>
          <div class="mc-sim-stat-item">
            <div class="mc-sim-stat-label">累計鑽石</div>
            <div class="mc-sim-stat-value">{{ stats.diamonds.toLocaleString('en-US') }} 顆</div>
            <div v-if="diamondBlockNote" class="mc-sim-stat-sub">{{ diamondBlockNote }}</div>
          </div>
          <div class="mc-sim-stat-item">
            <div class="mc-sim-stat-label">累計等級</div>
            <div class="mc-sim-stat-value">{{ stats.levels.toLocaleString('en-US') }} 級</div>
          </div>
        </div>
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
import { computed, onBeforeUnmount, onMounted, reactive, ref, watch } from 'vue'
import { withBase } from 'vitepress'
import {
  BT_SIM_GEARS,
  BT_SIM_PLATES,
  BT_SIM_STONES,
  gearsForPlate,
  gearsForStone,
  getGear,
  getPlate,
  getStone,
  isStoneCompatible,
  platesForStone,
  stonesForGear,
  stonesForPlate,
  type BtSimGear,
  type BtSimPlate,
  type BtSimStone
} from '../data/breakthroughSimulatorData'
import {
  ROMAN,
  getChanceIcon,
  getDiamondCost,
  getLevelCost,
  getSuccessChance
} from '../utils/breakthroughFormula'
import { formatMinecraftText, type InlineEmojiEntry } from '../utils/minecraftText'
import { createBreakthroughAudioPlayer, type BreakthroughSoundKey } from '../utils/breakthroughAudio'
import { useMcTooltip } from '../utils/useMcTooltip'

type PickerType = 'plate' | 'gear' | 'stone'

interface TableSlot {
  key: string
  x: number
  y: number
  icon: string
  count?: string
  enchanted?: boolean
  interactive?: boolean
  rawName: string
  ariaLabel: string
  title: string
  lore: string
}

interface PickerEntry {
  id: string
  label: string
  icon: string
  title: string
  lore: string
  active: boolean
  onSelect: () => void
}

interface AttemptOutcome {
  id: number
  success: boolean
  bigSuccess: boolean
  gearName: string
  stoneName: string
  targetRoman: string
  chance: number
  diamonds: number
  levels: number
}

const ARROW_FRAMES = [
  '/textures/item/menu/enchant_breakthrough/arrow/0.png',
  '/textures/item/menu/enchant_breakthrough/arrow/1.png',
  '/textures/item/menu/enchant_breakthrough/arrow/2.png',
  '/textures/item/menu/enchant_breakthrough/arrow/3.png',
  '/textures/item/menu/enchant_breakthrough/arrow/4.png',
  '/textures/item/menu/enchant_breakthrough/arrow/5.png',
  '/textures/item/menu/enchant_breakthrough/arrow/6.png',
  '/textures/item/menu/enchant_breakthrough/arrow/7.png',
  '/textures/item/menu/enchant_breakthrough/arrow/8.png'
] as const

const ARROW_ERROR_ICON = '/textures/item/menu/enchant_breakthrough/arrow/error.png'
const ARROW_STEP_MS = 360
const REFINE_TOTAL_MS = 3050
const ARROW_HOLD_AFTER_RESULT_MS = 300
const REFINING_PULSES = [
  { delayMs: 500, pitch: 0.9 },
  { delayMs: 1500, pitch: 1.1 },
  { delayMs: 2500, pitch: 1.3 }
] as const

function dedupeGearsBySilhouette(gears: BtSimGear[]): BtSimGear[] {
  const seen = new Set<string>()
  const result: BtSimGear[] = []
  for (const gear of gears) {
    if (seen.has(gear.silhouette)) continue
    seen.add(gear.silhouette)
    result.push(gear)
  }
  return result
}

const FULL_CYCLE_PAIRS = dedupeGearsBySilhouette(BT_SIM_GEARS).map((gear) => {
  const plate = getPlate(gear.plateId)
  return {
    plateSilhouette: plate?.silhouette ?? '',
    gearSilhouette: gear.silhouette,
    plateName: plate?.guide.rawName ?? '',
    gearKind: gear.kind
  }
})

const plateId = ref<string | null>(null)
const gearId = ref<string | null>(null)
const stoneId = ref<string | null>(null)
const targetLevel = ref(1)
const currentLevel = ref(0)
const openPicker = ref<PickerType | null>(null)
const pickerPreviewId = ref<string | null>(null)
const cycleIdx = ref(0)
const selectedSlotKey = ref<string | null>(null)
const hoveredSlotKey = ref<string | null>(null)

const isRefining = ref(false)
const arrowFrame = ref(0)
const skipAnimation = ref(false)
const lastOutcome = ref<AttemptOutcome | null>(null)
let outcomeSeq = 0

const AUDIO_STORAGE_KEY = 'catrealm-bt-sim-audio'
const audioPlayer = createBreakthroughAudioPlayer(withBase)
const volume = ref(70)
const isMuted = ref(false)
const effectiveVolume = computed(() => (isMuted.value ? 0 : volume.value))
const volumeIcon = computed(() => {
  if (isMuted.value || volume.value === 0) return '🔇'
  if (volume.value < 50) return '🔉'
  return '🔊'
})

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

const stats = reactive({
  attempts: 0,
  successes: 0,
  failures: 0,
  diamonds: 0,
  levels: 0
})

const { tooltipRef, tooltip, isMobileView, showTooltip, hideTooltip } = useMcTooltip()

const selectedPlate = computed(() => getPlate(plateId.value))
const selectedGear = computed(() => getGear(gearId.value))
const selectedStone = computed(() => getStone(stoneId.value))
const hasAnySelection = computed(() => Boolean(plateId.value || gearId.value || stoneId.value))

const isReady = computed(() =>
  Boolean(
    selectedPlate.value &&
      selectedGear.value &&
      selectedStone.value &&
      selectedGear.value.plateId === selectedPlate.value.id &&
      isStoneCompatible(selectedStone.value, selectedGear.value)
  )
)

const isCapped = computed(() =>
  Boolean(selectedStone.value && currentLevel.value >= selectedStone.value.maxLevel)
)

const canRefine = computed(() => isReady.value && !isCapped.value && !isRefining.value)

const hasGearEnchants = computed(() => currentLevel.value > 0)

const diamondCost = computed(() =>
  selectedStone.value ? getDiamondCost(selectedStone.value, targetLevel.value) : 0
)
const levelCost = computed(() =>
  selectedStone.value ? getLevelCost(selectedStone.value, targetLevel.value) : 0
)
const successChance = computed(() =>
  selectedStone.value ? getSuccessChance(selectedStone.value, targetLevel.value) : 0
)

const diamondBlockNote = computed(() => {
  const total = stats.diamonds
  if (total < 9) return ''
  const blocks = Math.floor(total / 9)
  const rem = total % 9
  return rem > 0
    ? `= ${blocks.toLocaleString('en-US')} 鑽石方塊 + ${rem} 顆`
    : `= ${blocks.toLocaleString('en-US')} 鑽石方塊`
})

let cycleTimer: number | null = null
let refineTimers: number[] = []
let arrowResetTimer: number | null = null
let assetsPreloaded = false

function preloadAssets() {
  if (assetsPreloaded || typeof window === 'undefined' || typeof Image === 'undefined') return
  assetsPreloaded = true
  const seen = new Set<string>()
  const paths = [
    ...FULL_CYCLE_PAIRS.map((p) => p.plateSilhouette),
    ...FULL_CYCLE_PAIRS.map((p) => p.gearSilhouette),
    ...ARROW_FRAMES,
    ARROW_ERROR_ICON
  ]
  for (const rawPath of paths) {
    if (!rawPath) continue
    const src = withBase(rawPath)
    if (seen.has(src)) continue
    seen.add(src)
    const img = new Image()
    img.src = src
  }
}

function clearRefineTimers() {
  if (typeof window !== 'undefined') {
    for (const id of refineTimers) {
      window.clearTimeout(id)
    }
  }
  refineTimers = []
}

function clearArrowResetTimer() {
  if (arrowResetTimer !== null && typeof window !== 'undefined') {
    window.clearTimeout(arrowResetTimer)
    arrowResetTimer = null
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
  cycleTimer = window.setInterval(() => {
    cycleIdx.value += 1
  }, 1000)
})

onBeforeUnmount(() => {
  if (cycleTimer !== null && typeof window !== 'undefined') {
    window.clearInterval(cycleTimer)
    cycleTimer = null
  }
  clearRefineTimers()
  clearArrowResetTimer()
  audioPlayer.dispose()
})

watch(isMobileView, (mobile) => {
  if (!mobile) {
    selectedSlotKey.value = null
    pickerPreviewId.value = null
  } else {
    hoveredSlotKey.value = null
  }
})

watch(openPicker, (nextPicker) => {
  if (!nextPicker || !isMobileView.value) {
    pickerPreviewId.value = null
    return
  }
  if (nextPicker === 'plate') {
    pickerPreviewId.value = plateId.value
  } else if (nextPicker === 'gear') {
    pickerPreviewId.value = gearId.value
  } else {
    pickerPreviewId.value = stoneId.value
  }
})

watch(cycleIdx, () => {
  if (!tooltip.visible) return
  const key = hoveredSlotKey.value
  if (key !== 'plate' && key !== 'gear') return
  const slot = visibleSlots.value.find((s) => s.key === key)
  if (slot) {
    tooltip.title = slot.title
    tooltip.lore = slot.lore
  }
})

const inlineEmojiMap: Record<string, InlineEmojiEntry> = {
  diamond: { src: withBase('/textures/emoji/diamond.png'), alt: '鑽石' }
}

function formatTableText(text: string): string {
  return formatMinecraftText(text, inlineEmojiMap)
}

function isPickerSlot(key: string): key is PickerType {
  return key === 'plate' || key === 'gear' || key === 'stone'
}

function stoneTitle(stone: BtSimStone): string {
  const color = stone.guide.name.startsWith('&6') ? '&6' : '&e'
  return `${color}${stone.guide.rawName}附魔石`
}

const visibleSlots = computed<TableSlot[]>(() => {
  const plate = selectedPlate.value
  const gear = selectedGear.value
  const stone = selectedStone.value

  const stoneCyclePairs = stone
    ? dedupeGearsBySilhouette(gearsForStone(stone)).map((g) => {
        const p = getPlate(g.plateId)
        return {
          plateSilhouette: p?.silhouette ?? '',
          gearSilhouette: g.silhouette,
          plateName: p?.guide.rawName ?? '',
          gearKind: g.kind
        }
      })
    : FULL_CYCLE_PAIRS
  const activeCyclePool = stoneCyclePairs.length > 0 ? stoneCyclePairs : FULL_CYCLE_PAIRS
  const fullPair = activeCyclePool[cycleIdx.value % activeCyclePool.length]

  const gearPlate = gear ? getPlate(gear.plateId) : null
  const rawPlateGears = plate ? gearsForPlate(plate.id) : []
  const filteredPlateGears = stone
    ? rawPlateGears.filter((g) => isStoneCompatible(stone, g))
    : rawPlateGears
  const plateGears = dedupeGearsBySilhouette(filteredPlateGears)
  const cycledPlateGear =
    plateGears.length > 0 ? plateGears[cycleIdx.value % plateGears.length] : null

  let arrowIcon: string = ARROW_FRAMES[0]
  if (isRefining.value) {
    arrowIcon = ARROW_FRAMES[arrowFrame.value] ?? ARROW_FRAMES[0]
  } else if (isReady.value && isCapped.value) {
    arrowIcon = ARROW_ERROR_ICON
  }

  const arrowSlot: TableSlot = {
    key: 'arrow',
    x: 79,
    y: 41,
    icon: arrowIcon,
    interactive: false,
    rawName: '',
    ariaLabel: '',
    title: '',
    lore: ''
  }

  const slots: TableSlot[] = [
    plate
      ? {
          key: 'plate',
          x: 61,
          y: 23,
          icon: plate.guide.icon,
          interactive: true,
          rawName: plate.guide.rawName,
          ariaLabel: `精煉板欄位：${plate.guide.rawName}`,
          title: `&b${plate.guide.rawName}`,
          lore: ''
        }
      : {
          key: 'plate',
          x: 61,
          y: 23,
          icon: gearPlate ? gearPlate.silhouette : fullPair.plateSilhouette,
          interactive: true,
          rawName: gearPlate ? gearPlate.guide.rawName : fullPair.plateName,
          ariaLabel: '精煉板欄位',
          title: `&f${gearPlate ? gearPlate.guide.rawName : fullPair.plateName}`,
          lore: ''
        },
    gear
      ? {
          key: 'gear',
          x: 79,
          y: 23,
          icon: gear.icon,
          enchanted: hasGearEnchants.value,
          interactive: true,
          rawName: gear.name,
          ariaLabel: `物品欄位：${gear.name}`,
          title: `${hasGearEnchants.value ? '&b' : '&f'}${gear.name}`,
          lore: ''
        }
      : {
          key: 'gear',
          x: 79,
          y: 23,
          icon: cycledPlateGear ? cycledPlateGear.silhouette : fullPair.gearSilhouette,
          interactive: true,
          rawName: cycledPlateGear ? cycledPlateGear.kind : fullPair.gearKind,
          ariaLabel: '物品欄位',
          title: `&f${cycledPlateGear ? cycledPlateGear.kind : fullPair.gearKind}`,
          lore: ''
        },
    stone
      ? {
          key: 'stone',
          x: 97,
          y: 23,
          icon: stone.guide.icon,
          interactive: true,
          rawName: `${stone.guide.rawName}附魔石`,
          ariaLabel: `突破石欄位：${stone.guide.rawName}`,
          title: stoneTitle(stone),
          lore: ''
        }
      : {
          key: 'stone',
          x: 97,
          y: 23,
          icon: '/textures/item/menu/enchant_breakthrough/stone.png',
          interactive: true,
          rawName: '突破石',
          ariaLabel: '突破石欄位',
          title: '&f突破石',
          lore: ''
        },
    arrowSlot
  ]

  if (isReady.value && gear && stone) {
    if (!isCapped.value) {
      const dCost = diamondCost.value
      const lCost = levelCost.value
      const chance = successChance.value
      const previewLore = `&7${stone.guide.rawName} ${ROMAN[targetLevel.value - 1]}`

      slots.push(
        {
          key: 'diamonds',
          x: 61,
          y: 41,
          icon: '/textures/item/diamond.png',
          count: String(dCost),
          rawName: `${dCost.toLocaleString('en-US')} 鑽石`,
          ariaLabel: `鑽石消耗：${dCost.toLocaleString('en-US')} 鑽石`,
          title: `&#2cbaa8${dCost.toLocaleString('en-US')} [diamond]`,
          lore: ''
        },
        {
          key: 'levels',
          x: 97,
          y: 41,
          icon: '/textures/item/menu/enchant_breakthrough/levels.png',
          count: String(lCost),
          rawName: `${lCost} 級`,
          ariaLabel: `等級消耗：${lCost} 級`,
          title: `&#80ff20${lCost} 級`,
          lore: ''
        },
        {
          key: 'chance',
          x: 61,
          y: 59,
          icon: getChanceIcon(chance),
          rawName: `成功率 ${chance}%`,
          ariaLabel: `成功率 ${chance}%`,
          title: `&f成功率 ${chance}%`,
          lore: ''
        },
        {
          key: 'result',
          x: 79,
          y: 59,
          icon: gear.icon,
          enchanted: true,
          rawName: gear.name,
          ariaLabel: `突破預覽：${gear.name}`,
          title: `&b${gear.name}`,
          lore: previewLore
        }
      )
    } else {
      slots.push({
        key: 'result',
        x: 79,
        y: 59,
        icon: gear.icon,
        enchanted: true,
        rawName: gear.name,
        ariaLabel: `突破預覽：${gear.name}`,
        title: `&b${gear.name}`,
        lore: `&7${stone.guide.rawName} ${ROMAN[stone.maxLevel - 1]}`
      })
    }
  } else {
    slots.push({
      key: 'result',
      x: 79,
      y: 59,
      icon: '',
      interactive: true,
      rawName: '突破預覽',
      ariaLabel: '突破預覽欄位',
      title: '&f突破預覽',
      lore: ''
    })
  }

  return slots
})

const selectedSlot = computed<TableSlot | null>(() => {
  if (!selectedSlotKey.value) return null
  return (
    visibleSlots.value.find((s) => s.key === selectedSlotKey.value && s.interactive !== false) ??
    null
  )
})

function startBreakthrough() {
  if (!canRefine.value || !selectedPlate.value || !selectedGear.value || !selectedStone.value) return
  openPicker.value = null
  pickerPreviewId.value = null
  selectedSlotKey.value = null
  hideTooltip()
  clearRefineTimers()
  clearArrowResetTimer()

  const snapGear = selectedGear.value
  const snapStone = selectedStone.value
  const lv = targetLevel.value
  const dCost = diamondCost.value
  const lCost = levelCost.value
  const chance = successChance.value

  const success = Math.random() * 100 < chance
  const bigSuccess = success && lv >= 4
  const resultSound: BreakthroughSoundKey = bigSuccess
    ? 'success_big'
    : success
      ? 'success'
      : 'failure'

  const resolveAttempt = (holdFullArrow: boolean) => {
    audioPlayer.play(resultSound, 1.0)

    stats.attempts += 1
    stats.diamonds += dCost
    stats.levels += lCost

    if (success) {
      stats.successes += 1
      currentLevel.value = lv

      if (lv < snapStone.maxLevel) {
        targetLevel.value = lv + 1
      } else {
        targetLevel.value = snapStone.maxLevel
      }
    } else {
      stats.failures += 1
    }

    lastOutcome.value = {
      id: ++outcomeSeq,
      success,
      bigSuccess,
      gearName: snapGear.name,
      stoneName: snapStone.guide.rawName,
      targetRoman: ROMAN[lv - 1],
      chance,
      diamonds: dCost,
      levels: lCost
    }

    isRefining.value = false
    if (holdFullArrow && typeof window !== 'undefined') {
      arrowFrame.value = ARROW_FRAMES.length - 1
      arrowResetTimer = window.setTimeout(() => {
        arrowResetTimer = null
        arrowFrame.value = 0
      }, ARROW_HOLD_AFTER_RESULT_MS)
    } else {
      arrowFrame.value = 0
    }
  }

  if (skipAnimation.value || typeof window === 'undefined') {
    resolveAttempt(false)
    return
  }

  isRefining.value = true
  arrowFrame.value = 0
  audioPlayer.play('refine_start', 1.0)
  audioPlayer.preload(['refining', resultSound])

  for (let frame = 1; frame < ARROW_FRAMES.length; frame += 1) {
    refineTimers.push(
      window.setTimeout(() => {
        arrowFrame.value = frame
      }, frame * ARROW_STEP_MS)
    )
  }

  for (const pulse of REFINING_PULSES) {
    refineTimers.push(
      window.setTimeout(() => {
        audioPlayer.play('refining', pulse.pitch)
      }, pulse.delayMs)
    )
  }

  refineTimers.push(
    window.setTimeout(() => {
      clearRefineTimers()
      resolveAttempt(true)
    }, REFINE_TOTAL_MS)
  )
}

function resetEnchantProgress() {
  clearArrowResetTimer()
  arrowFrame.value = 0
  currentLevel.value = 0
  targetLevel.value = 1
  lastOutcome.value = null
}

function selectTargetLevel(lv: number) {
  if (isRefining.value) return
  clearArrowResetTimer()
  arrowFrame.value = 0
  targetLevel.value = lv
  currentLevel.value = Math.max(0, lv - 1)
}

function selectPlate(plate: BtSimPlate) {
  if (isRefining.value) return
  if (plateId.value !== plate.id) {
    plateId.value = plate.id
    if (selectedGear.value && selectedGear.value.plateId !== plate.id) {
      gearId.value = null
    }
    if (
      selectedStone.value &&
      !stonesForPlate(plate.id).some((s) => s.id === selectedStone.value!.id)
    ) {
      stoneId.value = null
    }
    resetEnchantProgress()
  }
  openPicker.value = null
  pickerPreviewId.value = null
  hideTooltip()
}

function selectGear(gear: BtSimGear) {
  if (isRefining.value) return
  if (gearId.value !== gear.id) {
    gearId.value = gear.id
    plateId.value = gear.plateId
    if (selectedStone.value && !isStoneCompatible(selectedStone.value, gear)) {
      stoneId.value = null
    }
    resetEnchantProgress()
  }
  openPicker.value = null
  pickerPreviewId.value = null
  hideTooltip()
}

function selectStone(stone: BtSimStone) {
  if (isRefining.value) return
  if (stoneId.value !== stone.id) {
    stoneId.value = stone.id
    resetEnchantProgress()
  }
  openPicker.value = null
  pickerPreviewId.value = null
  hideTooltip()
}

function removeCurrentSlot() {
  if (isRefining.value) return
  if (openPicker.value === 'plate' && plateId.value) {
    plateId.value = null
    resetEnchantProgress()
  } else if (openPicker.value === 'gear' && gearId.value) {
    gearId.value = null
    resetEnchantProgress()
  } else if (openPicker.value === 'stone' && stoneId.value) {
    stoneId.value = null
    resetEnchantProgress()
  }
  openPicker.value = null
  pickerPreviewId.value = null
  hideTooltip()
}

function closePicker() {
  openPicker.value = null
  pickerPreviewId.value = null
  hideTooltip()
}

function resetStats() {
  if (isRefining.value) return
  stats.attempts = 0
  stats.successes = 0
  stats.failures = 0
  stats.diamonds = 0
  stats.levels = 0
  lastOutcome.value = null
}

function clearAll() {
  clearRefineTimers()
  clearArrowResetTimer()
  audioPlayer.stopAll()
  isRefining.value = false
  arrowFrame.value = 0
  plateId.value = null
  gearId.value = null
  stoneId.value = null
  currentLevel.value = 0
  targetLevel.value = 1
  lastOutcome.value = null
  openPicker.value = null
  pickerPreviewId.value = null
  selectedSlotKey.value = null
  hoveredSlotKey.value = null
  stats.attempts = 0
  stats.successes = 0
  stats.failures = 0
  stats.diamonds = 0
  stats.levels = 0
  hideTooltip()
}

const pickerItems = computed<PickerEntry[]>(() => {
  if (openPicker.value === 'plate') {
    const list = selectedStone.value ? platesForStone(selectedStone.value) : BT_SIM_PLATES
    return list.map((plate) => ({
      id: plate.id,
      label: plate.guide.rawName,
      icon: plate.guide.icon,
      title: `&b${plate.guide.rawName}`,
      lore: plate.guide.lore,
      active: plateId.value === plate.id,
      onSelect: () => selectPlate(plate)
    }))
  }
  if (openPicker.value === 'gear') {
    const baseList = plateId.value ? gearsForPlate(plateId.value) : BT_SIM_GEARS
    const list = selectedStone.value
      ? baseList.filter((g) => isStoneCompatible(selectedStone.value!, g))
      : baseList
    return list.map((gear) => {
      const plate = getPlate(gear.plateId)
      return {
        id: gear.id,
        label: gear.name,
        icon: gear.icon,
        title: `&f${gear.name}`,
        lore: `&7對應精煉板：${plate?.guide.rawName ?? ''}`,
        active: gearId.value === gear.id,
        onSelect: () => selectGear(gear)
      }
    })
  }
  if (openPicker.value === 'stone') {
    const list = selectedGear.value
      ? stonesForGear(selectedGear.value)
      : plateId.value
        ? stonesForPlate(plateId.value)
        : BT_SIM_STONES
    return list.map((stone) => ({
      id: stone.id,
      label: stone.guide.rawName,
      icon: stone.guide.icon,
      title: stoneTitle(stone),
      lore: stone.guide.lore,
      active: stoneId.value === stone.id,
      onSelect: () => selectStone(stone)
    }))
  }
  return []
})

const pickerPreviewItem = computed<PickerEntry | null>(
  () => pickerItems.value.find((item) => item.id === pickerPreviewId.value) ?? null
)

function onPickerItemClick(item: PickerEntry) {
  if (!isMobileView.value) {
    item.onSelect()
    return
  }
  if (pickerPreviewId.value !== item.id) {
    pickerPreviewId.value = item.id
    return
  }
  item.onSelect()
}

const pickerTitle = computed(() => {
  const count = pickerItems.value.length
  if (openPicker.value === 'plate') return `選擇精煉板（${count}）`
  if (openPicker.value === 'gear') return `選擇物品（${count}）`
  if (openPicker.value === 'stone') return `選擇突破石（${count}）`
  return ''
})

const pickerCanRemove = computed(() => {
  if (openPicker.value === 'plate') return Boolean(plateId.value)
  if (openPicker.value === 'gear') return Boolean(gearId.value)
  if (openPicker.value === 'stone') return Boolean(stoneId.value)
  return false
})

function onSlotHover(event: MouseEvent, slot: TableSlot) {
  hoveredSlotKey.value = slot.key
  showTooltip(event, slot.title, slot.lore)
}

function onSlotLeave() {
  hoveredSlotKey.value = null
  hideTooltip()
}

function onPickerHover(event: MouseEvent, title: string, lore: string) {
  hoveredSlotKey.value = null
  showTooltip(event, title, lore)
}

function onSlotClick(slot: TableSlot) {
  if (slot.interactive === false) return
  if (slot.key === 'result') {
    if (isRefining.value) return
    if (canRefine.value) {
      startBreakthrough()
      return
    }
    if (isReady.value && isCapped.value) {
      audioPlayer.play('deny', 1.0)
    }
    if (!isMobileView.value) return
    openPicker.value = null
    selectedSlotKey.value = selectedSlotKey.value === 'result' ? null : 'result'
    return
  }
  if (isPickerSlot(slot.key)) {
    if (isRefining.value) return
    selectedSlotKey.value = null
    openPicker.value = openPicker.value === slot.key ? null : slot.key
    hideTooltip()
    return
  }
  if (!isMobileView.value) return
  openPicker.value = null
  selectedSlotKey.value = selectedSlotKey.value === slot.key ? null : slot.key
}
</script>

<style scoped>
.mc-bt-container {
  width: 100%;
  max-width: 528px;
  display: flex;
  flex-direction: column;
  align-items: center;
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
  image-rendering: crisp-edges;
  filter: drop-shadow(0 10px 24px rgba(0, 0, 0, 0.45));
}

.mc-bt-slot {
  cursor: pointer;
}

.mc-bt-slot.is-non-interactive {
  cursor: default;
  pointer-events: none;
}

.mc-bt-slot.is-locked {
  cursor: wait;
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
  white-space: nowrap;
  font-family: 'Minecraft', 'Noto Sans TC', 'Microsoft JhengHei', monospace;
  font-size: clamp(11px, 3.3vw, 17px);
  font-weight: 700;
  line-height: 1;
  color: #ffffff;
  text-shadow: 2px 2px 0 #3f3f3f;
}

.mc-item-count.is-compact {
  font-size: clamp(8px, 2.3vw, 12px);
}

/* 精煉狀態 / 結果提示橫幅 */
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

.mc-sim-outcome.is-refining {
  border-color: var(--vp-c-warning-1, #e5a93c);
  background: var(--vp-c-warning-soft, rgba(229, 169, 60, 0.12));
}

.mc-sim-outcome.is-success {
  border-color: var(--vp-c-green-1, #18a058);
  background: var(--vp-c-green-soft, rgba(24, 160, 88, 0.14));
}

.mc-sim-outcome.is-failure {
  border-color: var(--vp-c-danger-1, #e05252);
  background: var(--vp-c-danger-soft, rgba(224, 82, 82, 0.14));
}

.mc-sim-outcome-title {
  font-size: 14px;
  font-weight: 700;
  line-height: 1.4;
  color: var(--vp-c-text-1);
}

.mc-sim-outcome.is-refining .mc-sim-outcome-title {
  color: var(--vp-c-warning-1, #c68618);
}

.mc-sim-outcome.is-success .mc-sim-outcome-title {
  color: var(--vp-c-green-1, #18a058);
}

.mc-sim-outcome.is-failure .mc-sim-outcome-title {
  color: var(--vp-c-danger-1, #e05252);
}

.mc-sim-outcome-desc {
  margin-top: 3px;
  font-size: 13px;
  line-height: 1.5;
  color: var(--vp-c-text-1);
}

/* 控制列與目標等級按鈕（沿用突破台按鈕風格） */
.mc-sim-controls {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  width: 100%;
  margin-top: 12px;
}

.mc-sim-levels {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 6px;
}

.mc-sim-status-badge {
  padding: 3px 9px;
  border-radius: 999px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
  font-size: 12.5px;
  font-weight: 600;
}

.mc-sim-status-badge.is-capped {
  border-color: var(--vp-c-green-1, #18a058);
  color: var(--vp-c-green-1, #18a058);
  background: var(--vp-c-green-soft, rgba(24, 160, 88, 0.12));
}

.mc-sim-controls-label {
  font-size: 13px;
  font-weight: 500;
  color: var(--vp-c-text-2);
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

.mc-sim-refine-btn {
  background: var(--vp-c-brand-1);
  border-color: var(--vp-c-brand-1);
  color: #ffffff;
  font-weight: 600;
}

.mc-sim-refine-btn:hover:not(:disabled) {
  background: var(--vp-c-brand-2, var(--vp-c-brand-1));
  border-color: var(--vp-c-brand-2, var(--vp-c-brand-1));
  color: #ffffff;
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

/* 展開式 Minecraft 格子選擇面板 */
.mc-sim-picker {
  width: 100%;
  margin-top: 12px;
  padding: 10px;
  background: #c6c6c6;
  border: 2px solid #000000;
  border-radius: 2px;
  box-shadow:
    inset 2px 2px 0 #ffffff,
    inset -2px -2px 0 #555555,
    0 8px 20px rgba(0, 0, 0, 0.35);
  box-sizing: border-box;
}

.mc-sim-picker-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 8px;
}

.mc-sim-picker-title {
  font-family: 'Minecraft', 'Noto Sans TC', 'Microsoft JhengHei', monospace;
  font-size: 14px;
  font-weight: 700;
  color: #404040;
  line-height: 1.3;
}

.mc-sim-picker-actions {
  display: flex;
  align-items: center;
  gap: 6px;
}

.mc-sim-picker-btn {
  padding: 2px 8px;
  background: #c6c6c6;
  border: 2px solid #373737;
  box-shadow:
    inset 1.5px 1.5px 0 #ffffff,
    inset -1.5px -1.5px 0 #555555;
  color: #2b2b2b;
  font-size: 12px;
  font-weight: 600;
  line-height: 1.4;
  cursor: pointer;
}

.mc-sim-picker-btn:hover:not(:disabled) {
  background: #d6d6d6;
}

.mc-sim-picker-btn:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.mc-sim-picker-grid {
  display: grid;
  grid-template-columns: repeat(9, minmax(0, 1fr));
  gap: 2px;
}

.mc-sim-picker-slot {
  position: relative;
  aspect-ratio: 1;
  padding: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #8b8b8b;
  border: none;
  box-shadow:
    inset 2px 2px 0 #373737,
    inset -2px -2px 0 #ffffff;
  image-rendering: pixelated;
  image-rendering: crisp-edges;
  cursor: pointer;
}

.mc-sim-picker-slot.is-active {
  background: #9e947d;
  box-shadow:
    inset 0 0 0 2px #ffaa00,
    inset 2px 2px 0 #373737,
    inset -2px -2px 0 #ffffff;
}

.mc-sim-picker-slot.is-active .mc-slot-highlight {
  opacity: 0.45;
}

.mc-sim-picker-slot.is-preview:not(.is-active) {
  background: #849a9e;
  box-shadow:
    inset 0 0 0 2px #55ffff,
    inset 2px 2px 0 #373737,
    inset -2px -2px 0 #ffffff;
}

@media (hover: hover) {
  .mc-sim-picker-slot:hover .mc-slot-highlight {
    opacity: 1;
  }
}

/* 本次試算摘要區 */
.mc-sim-summary {
  width: 100%;
  margin-top: 12px;
  padding: 10px 14px;
  border-radius: 8px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  box-sizing: border-box;
  font-size: 14px;
  line-height: 1.6;
  color: var(--vp-c-text-1);
  user-select: text;
}

.mc-sim-summary-main {
  margin: 0;
}

.mc-sim-summary-conflict {
  margin: 4px 0 0;
  font-size: 13px;
  color: var(--vp-c-danger-1, #e05252);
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
  grid-template-columns: repeat(auto-fit, minmax(110px, 1fr));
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
  line-height: 1.3;
}

.mc-sim-stat-value {
  margin-top: 2px;
  font-size: 15px;
  font-weight: 700;
  color: var(--vp-c-text-1);
  line-height: 1.35;
}

.mc-sim-stat-sub {
  margin-top: 2px;
  font-size: 11.5px;
  color: var(--vp-c-text-2);
  line-height: 1.3;
}
</style>
