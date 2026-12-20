<template>
  <McReelSimulatorShell
    ref="shellRef"
    v-model:skip-animation="skipAnimation"
    v-model:show-list-panel="showOddsPanel"
    v-model:selected-slot-key="selectedSlotKey"
    :active-filter="islandFilter"
    @update:active-filter="islandFilter = $event as IslandFilter"
    bg="/textures/gui/land_draw.png"
    canvas-label="領地抽選模擬器介面"
    :reel-slots="reelSlots"
    empty-reel-slot-label="空島待抽選格"
    :bottom-buttons="bottomButtons"
    :is-drawing="isDrawing"
    primary-label="開始抽選"
    drawing-label="抽選中…"
    :effective-volume="effectiveVolume"
    :is-muted="isMuted"
    :volume-icon="volumeIcon"
    audio-mute-label="靜音抽選音效"
    audio-unmute-label="開啟抽選音效"
    audio-slider-label="抽選音效音量"
    :emoji-map="inlineEmojiMap"
    :get-reel-slot-tooltip="buildSlotTooltip"
    mobile-hint="點擊上方抽選券或下方「開始抽選」模擬領地抽選；點擊各空島可查看出現機率"
    list-panel-title="全部 58 種空島抽選機率"
    list-panel-aria-label="全部 58 種空島抽選機率"
    :total-draws="stats.totalDraws"
    stats-title="累計抽選統計"
    collected-title="抽到的空島"
    filter-group-label="篩選抽到的空島類型"
    :filter-tabs="filterTabs"
    @start-draw="startDraw"
    @skip-draw="skipCurrentDraw"
    @toggle-mute="toggleMute"
    @volume-input="onVolumeInput"
    @reset-stats="resetStats"
  >
    <template #drawing-status>
      <div class="mc-sim-outcome is-drawing" role="status" aria-live="polite">
        <div class="mc-sim-outcome-title">領地抽選中…</div>
        <div class="mc-sim-outcome-desc">
          正在隨機抽選空島（本次耗時隨機），可隨時點擊「跳過」直接查看結果。
        </div>
      </div>
    </template>

    <template #result-banner>
      <div
        v-if="lastResult"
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
    </template>

    <template #list-panel>
      <CatRealmLandOdds />
    </template>

    <template #stats-grid>
      <div class="mc-sim-stat-item">
        <div class="mc-sim-stat-label">抽選次數</div>
        <div class="mc-sim-stat-value">{{ stats.totalDraws.toLocaleString('en-US') }} 次</div>
        <div class="mc-sim-stat-sub">
          生態域 {{ stats.biomeDraws }} / 結構 {{ stats.structureDraws }} / 魔力 {{ stats.manaDraws }}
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
    </template>

    <template #stats-list>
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
                {{ entry.item.kind === 'structure' ? '結構' : entry.item.kind === 'mana' ? '魔力' : '生態域' }}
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
    </template>
  </McReelSimulatorShell>
</template>

<script setup lang="ts">
import { computed, onMounted, reactive, ref, watch } from 'vue'
import { withBase } from 'vitepress'
import type { LandOddsItem } from '../data/landOddsData'
import { REEL_DRAW_SOUND_PATHS } from '../utils/mcAudio'
import { useMcAudio } from '../utils/useMcAudio'
import { useReelPlayback } from '../utils/useReelPlayback'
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
import { pickMcEmojis } from '../utils/mcEmoji'
import McReelSimulatorShell, {
  type ReelBottomButton,
  type ReelDisplaySlot,
  type ReelFilterTab
} from './McReelSimulatorShell.vue'

interface ReelSlotView extends ReelDisplaySlot {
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

type IslandFilter = 'all' | 'structure' | 'biome' | 'mana'

const shellRef = ref<InstanceType<typeof McReelSimulatorShell> | null>(null)
const {
  player: audioPlayer,
  isMuted,
  effectiveVolume,
  volumeIcon,
  toggleMute,
  onVolumeInput
} = useMcAudio(REEL_DRAW_SOUND_PATHS, withBase)

const {
  isDrawing,
  headIndex,
  playSpinPlan,
  skipCurrent: skipCurrentDraw,
  resetPlayback
} = useReelPlayback<LandSpinPlan>(audioPlayer)

const skipAnimation = ref(false)
const showOddsPanel = ref(false)
const selectedSlotKey = ref<string | null>(null)
const islandFilter = ref<IslandFilter>('all')

const activePlan = ref<LandSpinPlan | null>(null)
const lastResult = ref<DrawResultRecord | null>(null)

let drawSeq = 0
let assetsPreloaded = false
let audioPreloaded = false

const stats = reactive({
  totalDraws: 0,
  biomeDraws: 0,
  structureDraws: 0,
  manaDraws: 0,
  mediumDraws: 0,
  largeDraws: 0,
  overworldDraws: 0,
  netherDraws: 0,
  endDraws: 0
})

const islandStatsMap = ref<Record<string, IslandStatRecord>>({})

const inlineEmojiMap = pickMcEmojis(['click', 'currency'])

watch(skipAnimation, (shouldSkip) => {
  if (shouldSkip && isDrawing.value) {
    skipCurrentDraw()
  }
})

function preloadAssets(): void {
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
  preloadAssets()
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

function buildSlotTooltip(slot: ReelDisplaySlot): { title: string; lore: string } | null {
  if (!slot.item) return null
  const oddsItem = slot.item as LandOddsItem
  if (slot.col === 4 && lastResult.value && lastResult.value.item.id === oddsItem.id && !isDrawing.value) {
    const size = lastResult.value.size
    return {
      title: oddsItem.name,
      lore: `&a本次抽中：${SIZE_LABELS[size]}（${SIZE_DIMENSIONS_TEXT[size]}）\n\n${oddsItem.lore}`
    }
  }
  return {
    title: oddsItem.name,
    lore: oddsItem.lore
  }
}

const bottomButtons = computed<ReelBottomButton[]>(() => [
  {
    key: 'ticket',
    x: 79,
    icon: isDrawing.value ? '/textures/item/menu/ticket_off.png' : '/textures/item/menu/ticket_on.png',
    alt: isDrawing.value ? '領地抽選中' : '生成新的隨機領地',
    ariaLabel: isDrawing.value ? '領地抽選中' : '生成新的隨機領地',
    disabled: isDrawing.value,
    tooltipTitle: isDrawing.value ? '&#787878領地抽選中...' : '[click] &f生成新的隨機領地',
    tooltipLore: isDrawing.value
      ? ''
      : `&6${LAND_DRAW_COST.toLocaleString('en-US')} [currency] &f/ 每次`,
    onClick: () => startDraw(),
    mobileActionLabel: '開始抽選 →',
    onMobileAction: () => startDraw()
  },
  {
    key: 'odds',
    x: 151,
    icon: '/textures/item/menu/list_on.png',
    alt: '抽選機率',
    ariaLabel: '展開或收合抽選機率',
    ariaExpanded: showOddsPanel.value,
    tooltipTitle: '[click] &f抽選機率',
    tooltipLore: '&7點擊展開／收合全部 58 種空島機率介面',
    onClick: () => {
      showOddsPanel.value = !showOddsPanel.value
    },
    mobileActionLabel: showOddsPanel.value ? '收合抽選機率' : '展開抽選機率 ↓',
    onMobileAction: () => {
      showOddsPanel.value = !showOddsPanel.value
    }
  }
])

function recordOutcome(plan: LandSpinPlan): void {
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
  } else if (item.kind === 'mana') {
    stats.manaDraws += 1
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

function finalizeDraw(plan: LandSpinPlan): void {
  recordOutcome(plan)
  audioPlayer.play('result', 1.0)
}

function startDraw(): void {
  if (isDrawing.value) return
  selectedSlotKey.value = null
  shellRef.value?.hideTooltip()

  if (!audioPreloaded) {
    audioPreloaded = true
    audioPlayer.preload()
  }

  const plan = buildLandSpinPlan()
  activePlan.value = plan
  playSpinPlan(plan, skipAnimation.value, finalizeDraw)
}

function resetStats(): void {
  if (isDrawing.value) return
  resetPlayback()
  activePlan.value = null
  lastResult.value = null
  selectedSlotKey.value = null
  islandFilter.value = 'all'
  stats.totalDraws = 0
  stats.biomeDraws = 0
  stats.structureDraws = 0
  stats.manaDraws = 0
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
const uniqueManaCount = computed(
  () => sortedIslandStats.value.filter((entry) => entry.item.kind === 'mana').length
)

const filterTabs = computed<ReelFilterTab[]>(() => [
  { id: 'all', label: '全部', count: uniqueIslandCount.value },
  { id: 'structure', label: '結構空島', count: uniqueStructureCount.value },
  { id: 'biome', label: '生態域空島', count: uniqueBiomeCount.value },
  { id: 'mana', label: '魔力空島', count: uniqueManaCount.value }
])

const filteredIslandStats = computed<IslandStatRecord[]>(() => {
  if (islandFilter.value === 'all') return sortedIslandStats.value
  return sortedIslandStats.value.filter((entry) => entry.item.kind === islandFilter.value)
})

function formatSharePercent(count: number): string {
  if (stats.totalDraws <= 0) return '0.0'
  return ((count / stats.totalDraws) * 100).toFixed(1)
}
</script>

<style scoped>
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

.mc-draw-kind-tag {
  font-size: 11px;
  color: var(--vp-c-text-3);
}
</style>
