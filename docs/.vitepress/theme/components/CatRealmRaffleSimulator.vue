<template>
  <McReelSimulatorShell
    ref="shellRef"
    v-model:skip-animation="skipAnimation"
    v-model:show-list-panel="showPrizesPanel"
    v-model:selected-slot-key="selectedSlotKey"
    :active-filter="prizeFilter"
    @update:active-filter="prizeFilter = $event as PrizeFilterId"
    :bg="props.pool === 'diamond' ? '/textures/gui/raffle_diamond.png' : '/textures/gui/raffle.png'"
    :canvas-label="props.pool === 'diamond' ? '鑽石抽獎模擬器介面' : '貓幣抽獎模擬器介面'"
    :reel-slots="reelSlots"
    empty-reel-slot-label="待抽獎格"
    :bottom-buttons="bottomButtons"
    :is-drawing="isDrawing"
    :claiming-center="multiClaimIndex !== null"
    :primary-label="primaryDrawLabel"
    drawing-label="抽獎中…"
    :effective-volume="effectiveVolume"
    :is-muted="isMuted"
    :volume-icon="volumeIcon"
    audio-mute-label="靜音抽獎音效"
    audio-unmute-label="開啟抽獎音效"
    audio-slider-label="抽獎音效音量"
    :emoji-map="inlineEmojiMap"
    :get-reel-slot-tooltip="buildSlotTooltip"
    :mobile-hint="
      props.pool === 'diamond'
        ? '點擊上方抽獎券或下方按鈕模擬鑽石抽獎；點擊各獎品可查看出現機率'
        : '點擊上方抽獎券或下方按鈕模擬貓幣抽獎；點擊各獎品可查看出現機率'
    "
    :list-panel-title="props.pool === 'diamond' ? '全部 90 項鑽石抽獎獎品清單' : '全部 178 項貓幣抽獎獎品清單'"
    :list-panel-aria-label="props.pool === 'diamond' ? '全部 90 項鑽石抽獎獎品清單' : '全部 178 項貓幣抽獎獎品清單'"
    :total-draws="stats.totalDraws"
    stats-title="累計抽獎統計"
    :stats-grid-class="props.pool === 'coin' ? 'is-coin-grid' : undefined"
    collected-title="抽到的獎品"
    filter-group-label="篩選抽到的獎品稀有度"
    :filter-tabs="filterTabs"
    @start-draw="startDraw()"
    @skip-draw="skipCurrentDraw"
    @toggle-mute="toggleMute"
    @volume-input="onVolumeInput"
    @reset-stats="resetStats"
  >
    <template #drawing-status>
      <div class="mc-sim-outcome is-drawing" role="status" aria-live="polite">
        <template v-if="claimingProgressOutcomes.length > 0 && activePlan">
          <div class="mc-sim-outcome-title">
            鑽石方塊 9 連抽領取中（{{ claimingProgressOutcomes.length }} / {{ activePlan.outcomes.length }}）…
          </div>
          <div class="mc-sim-outcome-desc">
            正在依序將抽中的 9 項獎品拿下來，可隨時點擊「跳過」立即全部揭曉。
          </div>
          <div class="mc-raffle-multi-grid">
            <div
              v-for="(entry, idx) in claimingProgressOutcomes"
              :key="`claiming-${idx}-${entry.item.id}`"
              class="mc-raffle-multi-cell"
              :class="`tier-${entry.tier}`"
            >
              <img
                :src="withBase(entry.item.icon)"
                :alt="entry.item.rawName"
                class="mc-raffle-multi-icon"
              />
              <span class="mc-raffle-multi-name">{{ entry.item.rawName }}</span>
            </div>
          </div>
        </template>
        <template v-else>
          <div class="mc-sim-outcome-title">{{ drawingStatusTitle }}</div>
          <div class="mc-sim-outcome-desc">
            {{
              autoLoop
                ? '自動循環開啟中，可隨時點擊「跳過」揭曉本次結果，或關閉自動循環。'
                : '正在隨機轉動獎池（本次耗時隨機），可隨時點擊「跳過」直接查看結果。'
            }}
          </div>
        </template>
      </div>
    </template>

    <template #result-banner>
      <div
        v-if="lastResult"
        :key="lastResult.id"
        class="mc-sim-outcome is-result"
        :class="`tier-${lastResult.headline.tier}`"
        role="status"
        aria-live="polite"
      >
        <template v-if="lastResult.kind === 'single'">
          <div class="mc-draw-result-row">
            <img
              :src="withBase(lastResult.headline.item.icon)"
              :alt="lastResult.headline.item.rawName"
              class="mc-draw-result-icon"
            />
            <div class="mc-draw-result-body">
              <div class="mc-sim-outcome-title mc-draw-result-title">
                <span>抽中：{{ lastResult.headline.item.rawName }}</span>
                <span class="mc-raffle-tier-badge" :class="`tier-${lastResult.headline.tier}`">
                  {{ TIER_LABELS[lastResult.headline.tier] }}
                </span>
                <span v-if="getItemSubtitle(lastResult.headline.item)" class="mc-raffle-sub-tag">
                  {{ getItemSubtitle(lastResult.headline.item) }}
                </span>
              </div>
              <div class="mc-sim-outcome-desc">
                出現機率 {{ lastResult.headline.item.rate }}
                <template v-if="props.pool === 'coin'">
                  ｜距離下次保底券：還差 {{ remainingForPity }} 抽
                </template>
              </div>
              <div v-if="lastResult.pityEarned > 0" class="mc-raffle-pity-banner">
                累積滿 {{ COIN_PITY_THRESHOLD }} 抽，獲得 {{ lastResult.pityEarned }} 張保底券！
              </div>
            </div>
          </div>
        </template>

        <template v-else-if="lastResult.kind === 'multi9'">
          <div class="mc-draw-result-row">
            <img
              :src="withBase(lastResult.headline.item.icon)"
              :alt="lastResult.headline.item.rawName"
              class="mc-draw-result-icon"
            />
            <div class="mc-draw-result-body">
              <div class="mc-sim-outcome-title mc-draw-result-title">
                <span>鑽石方塊 9 連抽最佳：{{ lastResult.headline.item.rawName }}</span>
                <span class="mc-raffle-tier-badge" :class="`tier-${lastResult.headline.tier}`">
                  {{ TIER_LABELS[lastResult.headline.tier] }}
                </span>
              </div>
              <div class="mc-sim-outcome-desc">
                本次消耗 {{ DIAMOND_BLOCK_COST }} 個鑽石方塊（{{ DIAMOND_BLOCK_COST * 9 }} 顆鑽石），共抽得 9 項獎品：
              </div>
            </div>
          </div>
          <div class="mc-raffle-multi-grid">
            <div
              v-for="(entry, idx) in lastResult.outcomes"
              :key="`multi-${lastResult.id}-${idx}`"
              class="mc-raffle-multi-cell"
              :class="`tier-${entry.tier}`"
            >
              <img
                :src="withBase(entry.item.icon)"
                :alt="entry.item.rawName"
                class="mc-raffle-multi-icon"
              />
              <span class="mc-raffle-multi-name">{{ entry.item.rawName }}</span>
            </div>
          </div>
        </template>

        <template v-else-if="lastResult.kind === 'batch'">
          <div class="mc-draw-result-row">
            <img
              :src="withBase(lastResult.headline.item.icon)"
              :alt="lastResult.headline.item.rawName"
              class="mc-draw-result-icon"
            />
            <div class="mc-draw-result-body">
              <div class="mc-sim-outcome-title mc-draw-result-title">
                <span>快速 {{ lastResult.count }} 抽最佳：{{ lastResult.headline.item.rawName }}</span>
                <span class="mc-raffle-tier-badge" :class="`tier-${lastResult.headline.tier}`">
                  {{ TIER_LABELS[lastResult.headline.tier] }}
                </span>
                <span v-if="getItemSubtitle(lastResult.headline.item)" class="mc-raffle-sub-tag">
                  {{ getItemSubtitle(lastResult.headline.item) }}
                </span>
              </div>
              <div class="mc-sim-outcome-desc">
                {{ lastResult.summaryText }}
              </div>
              <div v-if="lastResult.pityEarned > 0" class="mc-raffle-pity-banner">
                本次快速連抽共獲得 {{ lastResult.pityEarned }} 張保底券！
              </div>
            </div>
          </div>
        </template>
      </div>
    </template>

    <template #primary-actions-extra>
      <button
        v-if="autoLoop"
        type="button"
        class="mc-bt-tab-btn mc-sim-autoloop-stop"
        @click="stopAutoLoop"
      >
        停止自動循環
      </button>
    </template>

    <template #secondary-actions>
      <div class="mc-sim-actions-row">
        <template v-if="props.pool === 'diamond'">
          <button
            type="button"
            class="mc-bt-tab-btn"
            :class="{ active: diamondMode === 'diamond' }"
            :disabled="isDrawing"
            @click="setDiamondMode('diamond')"
          >
            鑽石模式（1 抽）
          </button>
          <button
            type="button"
            class="mc-bt-tab-btn"
            :class="{ active: diamondMode === 'block' }"
            :disabled="isDrawing"
            @click="setDiamondMode('block')"
          >
            鑽石方塊模式（9 連抽）
          </button>
        </template>

        <button
          type="button"
          class="mc-bt-tab-btn"
          :disabled="isDrawing"
          @click="runBatchDraws(10)"
        >
          快速 10 抽
        </button>

        <button
          type="button"
          class="mc-bt-tab-btn"
          :disabled="isDrawing"
          @click="runBatchDraws(100)"
        >
          快速 100 抽
        </button>
      </div>
    </template>

    <template #list-panel>
      <CatRealmRafflePrizes :pool="props.pool" />
    </template>

    <template #stats-grid>
      <template v-if="props.pool === 'diamond'">
        <div class="mc-sim-stat-item">
          <div class="mc-sim-stat-label">抽獎次數</div>
          <div class="mc-sim-stat-value">{{ stats.totalDraws.toLocaleString('en-US') }} 次</div>
          <div class="mc-sim-stat-sub">
            特獎 {{ stats.mythicCount }} · 傳說 {{ stats.legendaryCount }} · 稀有 {{ stats.rareCount }} · 一般 {{ stats.commonCount }}
          </div>
        </div>

        <div class="mc-sim-stat-item">
          <div class="mc-sim-stat-label">累計花費</div>
          <div class="mc-sim-stat-value">{{ totalDiamondSpent.toLocaleString('en-US') }} 鑽石</div>
          <div class="mc-sim-stat-sub">
            折合鑽石方塊 {{ formattedBlockEquivalent }} 個
          </div>
        </div>

        <div class="mc-sim-stat-item">
          <div class="mc-sim-stat-label">已抽到獎品種數</div>
          <div class="mc-sim-stat-value">
            {{ uniquePrizeCount }} / {{ totalPoolSize }} 種
          </div>
          <div class="mc-sim-stat-sub">
            玩偶圖鑑 {{ uniquePlushCount }} / 89 種
          </div>
        </div>
      </template>

      <template v-else>
        <div class="mc-sim-stat-item">
          <div class="mc-sim-stat-label">抽獎次數</div>
          <div class="mc-sim-stat-value">{{ stats.totalDraws.toLocaleString('en-US') }} 次</div>
          <div class="mc-sim-stat-sub">
            頭獎 {{ stats.jackpotCount }} · 極稀有 {{ stats.specialCount }} · 造型 {{ stats.styleCount }} · 頭飾 {{ stats.headgearCount }}
          </div>
        </div>

        <div class="mc-sim-stat-item">
          <div class="mc-sim-stat-label">累計花費</div>
          <div class="mc-sim-stat-value">
            {{ (stats.totalDraws * COIN_DRAW_COST).toLocaleString('en-US') }} 貓幣
          </div>
          <div class="mc-sim-stat-sub">
            每抽 {{ COIN_DRAW_COST }} 貓幣
          </div>
        </div>

        <div class="mc-sim-stat-item">
          <div class="mc-sim-stat-label">保底券</div>
          <div class="mc-sim-stat-value">累計 {{ pityTickets }} 張</div>
          <div class="mc-sim-stat-sub">
            再 {{ remainingForPity }} 抽送 1 張
          </div>
        </div>

        <div class="mc-sim-stat-item">
          <div class="mc-sim-stat-label">已抽到獎品種數</div>
          <div class="mc-sim-stat-value">
            {{ uniquePrizeCount }} / {{ totalPoolSize }} 種
          </div>
          <div class="mc-sim-stat-sub">
            飾品圖鑑 {{ uniqueAccessoryCount }} / 98 種
          </div>
        </div>
      </template>
    </template>

    <template #stats-list>
      <div v-if="filteredPrizeStats.length > 0" class="mc-draw-island-list">
        <div
          v-for="entry in filteredPrizeStats"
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
              <span class="mc-raffle-tier-badge" :class="`tier-${entry.tier}`">
                {{ TIER_LABELS[entry.tier] }}
              </span>
            </div>
            <div
              v-if="getItemSubtitle(entry.item)"
              class="mc-draw-island-size-line"
            >
              {{ getItemSubtitle(entry.item) }}
            </div>
          </div>
          <div class="mc-draw-island-metrics">
            <div class="mc-draw-island-count">
              ×{{ entry.count }}
              <span class="mc-draw-island-pct">({{ formatSharePercent(entry.count) }}%)</span>
            </div>
            <div class="mc-draw-island-theory">理論 {{ entry.item.rate }}</div>
          </div>
        </div>
      </div>
      <div v-else class="mc-draw-island-empty">
        此分類目前尚未抽到任何獎品
      </div>
    </template>
  </McReelSimulatorShell>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, reactive, ref, watch } from 'vue'
import { withBase } from 'vitepress'
import type { RafflePoolId, RafflePrizeItem } from '../data/raffleData'
import { REEL_DRAW_SOUND_PATHS } from '../utils/mcAudio'
import { useMcAudio } from '../utils/useMcAudio'
import { useReelPlayback } from '../utils/useReelPlayback'
import {
  AUTO_LOOP_DELAY_MS,
  AUTO_LOOP_SKIP_DELAY_MS,
  COIN_DRAW_COST,
  COIN_PITY_THRESHOLD,
  DIAMOND_BLOCK_COST,
  DIAMOND_BLOCK_DRAW_COUNT,
  DIAMOND_DRAW_COST,
  TIER_LABELS,
  buildRaffleSpinPlan,
  getIdleReelItems,
  getItemSubtitle,
  getPoolEntries,
  pickHeadlineOutcome,
  rollRaffleOutcome,
  type DiamondDrawMode,
  type RafflePoolEntry,
  type RaffleSpinPlan,
  type RaffleTier
} from '../utils/raffleSimulator'
import type { InlineEmojiEntry } from '../utils/minecraftText'
import McReelSimulatorShell, {
  type ReelBottomButton,
  type ReelDisplaySlot,
  type ReelFilterTab
} from './McReelSimulatorShell.vue'

interface ReelSlotView extends ReelDisplaySlot {
  item: RafflePrizeItem | null
}

type ResultBannerRecord =
  | {
      kind: 'single'
      id: number
      headline: RafflePoolEntry
      pityEarned: number
    }
  | {
      kind: 'multi9'
      id: number
      headline: RafflePoolEntry
      outcomes: RafflePoolEntry[]
    }
  | {
      kind: 'batch'
      id: number
      count: number
      headline: RafflePoolEntry
      summaryText: string
      pityEarned: number
    }

interface PrizeStatRecord {
  item: RafflePrizeItem
  tier: RaffleTier
  tierRank: number
  count: number
  lastOrder: number
}

type PrizeFilterId =
  | 'all'
  | 'mythic'
  | 'legendary'
  | 'rare'
  | 'common'
  | 'coin-rare'
  | 'style'
  | 'headgear'

const props = defineProps<{
  pool: RafflePoolId
}>()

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
  multiClaimIndex,
  playSpinPlan,
  skipCurrent: skipCurrentDraw,
  resetPlayback
} = useReelPlayback<RaffleSpinPlan>(audioPlayer)

const autoLoop = ref(false)
const skipAnimation = ref(false)
const diamondMode = ref<DiamondDrawMode>('diamond')
const showPrizesPanel = ref(false)
const selectedSlotKey = ref<string | null>(null)
const prizeFilter = ref<PrizeFilterId>('all')

const activePlan = ref<RaffleSpinPlan | null>(null)
const batchReelItems = ref<(RafflePrizeItem | null)[] | null>(null)
const lastResult = ref<ResultBannerRecord | null>(null)

const pityProgress = ref(0)
const pityTickets = ref(0)

let drawSeq = 0
let autoLoopTimer: number | null = null
let audioPreloaded = false
const preloadedPools = new Set<RafflePoolId>()

const stats = reactive({
  totalDraws: 0,
  mythicCount: 0,
  legendaryCount: 0,
  rareCount: 0,
  commonCount: 0,
  jackpotCount: 0,
  specialCount: 0,
  styleCount: 0,
  headgearCount: 0
})

const prizeStatsMap = ref<Record<string, PrizeStatRecord>>({})

const inlineEmojiMap: Record<string, InlineEmojiEntry> = {
  click: { src: withBase('/textures/emoji/click.png'), alt: '點擊' },
  close: { src: withBase('/textures/emoji/close.png'), alt: '無' },
  check: { src: withBase('/textures/emoji/check.png'), alt: '已選擇' },
  on: { src: withBase('/textures/emoji/on.png'), alt: '開啟' },
  off: { src: withBase('/textures/emoji/off.png'), alt: '關閉' },
  currency: { src: withBase('/textures/emoji/currency.png'), alt: '貓幣', className: 'mc-inline-emoji-coin' },
  diamond: { src: withBase('/textures/emoji/diamond.png'), alt: '鑽石', className: 'mc-inline-emoji-coin' },
  diamond_block: {
    src: withBase('/textures/emoji/diamond_block.png'),
    alt: '鑽石方塊',
    className: 'mc-inline-emoji-coin'
  }
}

const remainingForPity = computed(() => COIN_PITY_THRESHOLD - pityProgress.value)
const totalPoolSize = computed(() => getPoolEntries(props.pool).length)
const isBlockMode = computed(() => props.pool === 'diamond' && diamondMode.value === 'block')

const primaryDrawLabel = computed(() => {
  if (isBlockMode.value) return '連抽 9 次'
  return '開始抽獎'
})

const drawingStatusTitle = computed(() => {
  if (props.pool === 'diamond') {
    return isBlockMode.value ? '鑽石方塊 9 連抽中…' : '鑽石抽獎中…'
  }
  return '貓幣抽獎中…'
})

const totalDiamondSpent = computed(() => stats.totalDraws * DIAMOND_DRAW_COST)
const formattedBlockEquivalent = computed(() => {
  const blocks = totalDiamondSpent.value / 9
  return Number.isInteger(blocks) ? blocks.toLocaleString('en-US') : blocks.toFixed(1)
})

watch(skipAnimation, (shouldSkip) => {
  if (shouldSkip && isDrawing.value) {
    skipCurrentDraw()
  }
})

watch(
  () => props.pool,
  () => {
    resetStats()
    showPrizesPanel.value = false
    preloadAssets(props.pool)
  }
)

function clearAutoLoopTimer(): void {
  if (autoLoopTimer !== null && typeof window !== 'undefined') {
    window.clearTimeout(autoLoopTimer)
  }
  autoLoopTimer = null
}

function preloadAssets(pool: RafflePoolId): void {
  if (typeof window === 'undefined' || typeof Image === 'undefined') return
  if (preloadedPools.has(pool)) return
  preloadedPools.add(pool)

  const seen = new Set<string>()
  const paths = [
    ...getPoolEntries(pool).map((entry) => entry.item.icon),
    '/textures/item/menu/ticket_off.png',
    '/textures/item/menu/ticket_on.png',
    '/textures/item/menu/list_on.png',
    '/textures/item/menu/raffle/auto_loop_on.png',
    '/textures/item/menu/raffle/auto_loop_off.png',
    '/textures/item/menu/raffle/diamond_mode.png'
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
  preloadAssets(props.pool)
})

onBeforeUnmount(() => {
  clearAutoLoopTimer()
})

const reelSlots = computed<ReelSlotView[]>(() => {
  if (batchReelItems.value) {
    return batchReelItems.value.map((item, col) => ({
      col,
      key: `slot-${col}`,
      item
    }))
  }

  const plan = activePlan.value
  if (!plan || plan.pool !== props.pool) {
    return getIdleReelItems(props.pool).map((item, col) => ({
      col,
      key: `slot-${col}`,
      item
    }))
  }

  if (plan.outcomes.length > 1 && multiClaimIndex.value !== null) {
    const claimIdx = multiClaimIndex.value
    return Array.from({ length: 9 }, (_, col) => ({
      col,
      key: `slot-${col}`,
      item: col < 4 ? null : (plan.strip[plan.finalHeadIndex + claimIdx + col] ?? null)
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

const claimingProgressOutcomes = computed<RafflePoolEntry[]>(() => {
  if (!isDrawing.value || multiClaimIndex.value === null) return []
  const plan = activePlan.value
  if (!plan || plan.outcomes.length <= 1) return []
  return plan.outcomes.slice(0, multiClaimIndex.value + 1)
})

function buildSlotTooltip(slot: ReelDisplaySlot): { title: string; lore: string } | null {
  if (!slot.item) return null
  const prizeItem = slot.item as RafflePrizeItem
  if (!isDrawing.value && lastResult.value) {
    const result = lastResult.value
    if (result.kind === 'multi9') {
      if (slot.col === 4) {
        return {
          title: prizeItem.name,
          lore: `&a本次 9 連抽第 9 抽\n\n${prizeItem.lore}`
        }
      }
      return {
        title: prizeItem.name,
        lore: prizeItem.lore
      }
    }
    if (slot.col === 4 && result.headline.item.id === prizeItem.id) {
      const prefix = result.kind === 'batch' ? '&a本次快速連抽最佳' : '&a本次抽中'
      return {
        title: prizeItem.name,
        lore: `${prefix}\n\n${prizeItem.lore}`
      }
    }
  }
  return {
    title: prizeItem.name,
    lore: prizeItem.lore
  }
}

function getAutoLoopTooltipContent(): { title: string; lore: string } {
  return {
    title: autoLoop.value ? '[on] &a自動循環' : '[off] &c自動循環',
    lore: '[click] &f切換自動循環開關'
  }
}

function getDiamondModeTooltipContent(): { title: string; lore: string } {
  return {
    title: '&f抽獎模式',
    lore: isBlockMode.value
      ? '    &7鑽石模式（&#2cbaa864 [diamond] &7抽 1 次）\n' +
        '[check] &f鑽石方塊模式（&#2cbaa864 [diamond_block] &f連抽 9 次）\n\n' +
        '[click] &f切換模式'
      : '[check] &f鑽石模式（&#2cbaa864 [diamond] &f抽 1 次）\n' +
        '    &7鑽石方塊模式（&#2cbaa864 [diamond_block] &7連抽 9 次）\n\n' +
        '[click] &f切換模式'
  }
}

function getTicketTooltipContent(): { title: string; lore: string } {
  if (isDrawing.value) {
    return {
      title: '&#787878抽獎進行中...',
      lore: ''
    }
  }
  if (props.pool === 'diamond') {
    return {
      title: isBlockMode.value ? '[click] &f連抽 9 次' : '[click] &f抽一次',
      lore: isBlockMode.value
        ? '&#2cbaa864 [diamond_block] &f/ 連抽 9 次\n\n[close] &c不會累積保底券'
        : '&#2cbaa864 [diamond] &f/ 每次\n\n[close] &c不會累積保底券'
    }
  }
  const pityLine =
    pityTickets.value > 0 ? `\n&a目前持有保底券 ${pityTickets.value} 張` : ''
  return {
    title: '[click] &f抽一次',
    lore: `&6${COIN_DRAW_COST} [currency] &f/ 每次\n&f再 ${remainingForPity.value} 抽獲得一張保底券${pityLine}`
  }
}

const bottomButtons = computed<ReelBottomButton[]>(() => {
  const autoLoopContent = getAutoLoopTooltipContent()
  const ticketContent = getTicketTooltipContent()

  const buttons: ReelBottomButton[] = [
    {
      key: 'auto-loop',
      x: 7,
      icon: autoLoop.value
        ? '/textures/item/menu/raffle/auto_loop_on.png'
        : '/textures/item/menu/raffle/auto_loop_off.png',
      alt: autoLoop.value ? '自動循環（開啟）' : '自動循環（關閉）',
      ariaLabel: autoLoop.value ? '自動循環（開啟）' : '自動循環（關閉）',
      ariaPressed: autoLoop.value,
      tooltipTitle: autoLoopContent.title,
      tooltipLore: autoLoopContent.lore,
      refreshTooltipOnClick: true,
      onClick: () => toggleAutoLoopState(),
      mobileActionLabel: autoLoop.value ? '關閉自動循環' : '開啟自動循環',
      onMobileAction: () => toggleAutoLoopState()
    }
  ]

  if (props.pool === 'diamond') {
    const modeContent = getDiamondModeTooltipContent()
    buttons.push({
      key: 'diamond-mode',
      x: 25,
      icon: '/textures/item/menu/raffle/diamond_mode.png',
      alt: '抽獎模式',
      ariaLabel: '抽獎模式',
      disabled: isDrawing.value,
      tooltipTitle: modeContent.title,
      tooltipLore: modeContent.lore,
      refreshTooltipOnClick: true,
      onClick: () => setDiamondMode(isBlockMode.value ? 'diamond' : 'block'),
      mobileActionLabel: isBlockMode.value ? '切換為鑽石模式（1 抽）' : '切換為鑽石方塊模式（9 連抽）',
      onMobileAction: () => setDiamondMode(isBlockMode.value ? 'diamond' : 'block')
    })
  }

  buttons.push(
    {
      key: 'ticket',
      x: 79,
      icon: isDrawing.value ? '/textures/item/menu/ticket_off.png' : '/textures/item/menu/ticket_on.png',
      alt: isDrawing.value ? '抽獎進行中' : primaryDrawLabel.value,
      ariaLabel: isDrawing.value ? '抽獎進行中' : primaryDrawLabel.value,
      disabled: isDrawing.value,
      tooltipTitle: ticketContent.title,
      tooltipLore: ticketContent.lore,
      onClick: () => startDraw(),
      mobileActionLabel: `${primaryDrawLabel.value} →`,
      onMobileAction: () => startDraw()
    },
    {
      key: 'prizes',
      x: 151,
      icon: '/textures/item/menu/list_on.png',
      alt: '獎品清單',
      ariaLabel: '展開或收合獎品清單',
      ariaExpanded: showPrizesPanel.value,
      tooltipTitle: '[click] &f獎品清單',
      tooltipLore: `&7點擊展開／收合全部 ${totalPoolSize.value} 項獎品清單`,
      onClick: () => {
        showPrizesPanel.value = !showPrizesPanel.value
      },
      mobileActionLabel: showPrizesPanel.value ? '收合獎品清單' : '展開獎品清單 ↓',
      onMobileAction: () => {
        showPrizesPanel.value = !showPrizesPanel.value
      }
    }
  )

  return buttons
})

function ensureAudioPreloaded(): void {
  if (!audioPreloaded) {
    audioPreloaded = true
    audioPlayer.preload()
  }
}

function addOutcomeToStats(entry: RafflePoolEntry): number {
  drawSeq += 1

  let pityEarned = 0
  stats.totalDraws += 1
  if (entry.tier === 'mythic') stats.mythicCount += 1
  else if (entry.tier === 'legendary') stats.legendaryCount += 1
  else if (entry.tier === 'rare') stats.rareCount += 1
  else if (entry.tier === 'common') stats.commonCount += 1
  else if (entry.tier === 'jackpot') stats.jackpotCount += 1
  else if (entry.tier === 'special') stats.specialCount += 1
  else if (entry.tier === 'style') stats.styleCount += 1
  else if (entry.tier === 'headgear') stats.headgearCount += 1

  if (props.pool === 'coin') {
    const nextProgress = pityProgress.value + 1
    if (nextProgress >= COIN_PITY_THRESHOLD) {
      pityProgress.value = nextProgress - COIN_PITY_THRESHOLD
      pityTickets.value += 1
      pityEarned = 1
    } else {
      pityProgress.value = nextProgress
    }
  }

  const nextMap = { ...prizeStatsMap.value }
  const existing = nextMap[entry.item.id]
  if (existing) {
    nextMap[entry.item.id] = {
      ...existing,
      count: existing.count + 1,
      lastOrder: drawSeq
    }
  } else {
    nextMap[entry.item.id] = {
      item: entry.item,
      tier: entry.tier,
      tierRank: entry.tierRank,
      count: 1,
      lastOrder: drawSeq
    }
  }
  prizeStatsMap.value = nextMap

  return pityEarned
}

function scheduleNextAutoLoop(): void {
  clearAutoLoopTimer()
  if (!autoLoop.value || typeof window === 'undefined') return
  const delay = skipAnimation.value ? AUTO_LOOP_SKIP_DELAY_MS : AUTO_LOOP_DELAY_MS
  autoLoopTimer = window.setTimeout(() => {
    autoLoopTimer = null
    if (!autoLoop.value || isDrawing.value) return
    startDraw(true)
  }, delay)
}

function finalizeDraw(plan: RaffleSpinPlan): void {
  batchReelItems.value = null

  let pityEarned = 0
  for (const entry of plan.outcomes) {
    pityEarned += addOutcomeToStats(entry)
  }

  drawSeq += 1
  if (plan.outcomes.length > 1) {
    lastResult.value = {
      kind: 'multi9',
      id: drawSeq,
      headline: plan.headlineOutcome,
      outcomes: plan.outcomes
    }
  } else {
    lastResult.value = {
      kind: 'single',
      id: drawSeq,
      headline: plan.headlineOutcome,
      pityEarned
    }
  }

  audioPlayer.play('result', 1.0)

  if (autoLoop.value) {
    scheduleNextAutoLoop()
  }
}

function startDraw(fromAutoLoop = false): void {
  if (isDrawing.value) return
  if (!fromAutoLoop) {
    clearAutoLoopTimer()
  }
  selectedSlotKey.value = null
  batchReelItems.value = null
  shellRef.value?.hideTooltip()
  ensureAudioPreloaded()

  const drawCount: 1 | 9 = isBlockMode.value ? DIAMOND_BLOCK_DRAW_COUNT : 1
  const plan = buildRaffleSpinPlan(props.pool, drawCount)
  activePlan.value = plan
  playSpinPlan(plan, skipAnimation.value, finalizeDraw)
}

function stopAutoLoop(): void {
  autoLoop.value = false
  clearAutoLoopTimer()
}

function toggleAutoLoopState(): void {
  autoLoop.value = !autoLoop.value
  if (autoLoop.value) {
    if (!isDrawing.value) {
      startDraw()
    }
  } else {
    clearAutoLoopTimer()
  }
}

function setDiamondMode(mode: DiamondDrawMode): void {
  if (isDrawing.value || props.pool !== 'diamond') return
  diamondMode.value = mode
}

function buildBatchSummaryText(outcomes: readonly RafflePoolEntry[]): string {
  const counts: Record<RaffleTier, number> = {
    mythic: 0,
    legendary: 0,
    rare: 0,
    common: 0,
    jackpot: 0,
    special: 0,
    style: 0,
    headgear: 0
  }
  for (const entry of outcomes) {
    counts[entry.tier] += 1
  }
  if (props.pool === 'diamond') {
    return `共抽 ${outcomes.length} 次（花費 ${(outcomes.length * DIAMOND_DRAW_COST).toLocaleString('en-US')} 鑽石）：特獎 ${counts.mythic} · 傳說 ${counts.legendary} · 稀有 ${counts.rare} · 一般 ${counts.common}`
  }
  return `共抽 ${outcomes.length} 次（花費 ${(outcomes.length * COIN_DRAW_COST).toLocaleString('en-US')} 貓幣）：頭獎 ${counts.jackpot} · 極稀有 ${counts.special} · 造型 ${counts.style} · 頭飾 ${counts.headgear}`
}

function runBatchDraws(count: 10 | 100): void {
  if (isDrawing.value) return
  stopAutoLoop()
  resetPlayback()
  selectedSlotKey.value = null
  shellRef.value?.hideTooltip()
  ensureAudioPreloaded()

  const outcomes: RafflePoolEntry[] = []
  let pityEarned = 0
  for (let i = 0; i < count; i += 1) {
    const entry = rollRaffleOutcome(props.pool)
    outcomes.push(entry)
    pityEarned += addOutcomeToStats(entry)
  }

  const headline = pickHeadlineOutcome(outcomes)
  const idleTemplate = getIdleReelItems(props.pool)
  idleTemplate[4] = headline.item
  activePlan.value = null
  batchReelItems.value = idleTemplate

  drawSeq += 1
  lastResult.value = {
    kind: 'batch',
    id: drawSeq,
    count,
    headline,
    summaryText: buildBatchSummaryText(outcomes),
    pityEarned
  }

  audioPlayer.play('result', 1.0)
}

function resetStats(): void {
  if (isDrawing.value) return
  stopAutoLoop()
  resetPlayback()
  activePlan.value = null
  batchReelItems.value = null
  lastResult.value = null
  selectedSlotKey.value = null
  prizeFilter.value = 'all'
  pityProgress.value = 0
  pityTickets.value = 0
  stats.totalDraws = 0
  stats.mythicCount = 0
  stats.legendaryCount = 0
  stats.rareCount = 0
  stats.commonCount = 0
  stats.jackpotCount = 0
  stats.specialCount = 0
  stats.styleCount = 0
  stats.headgearCount = 0
  prizeStatsMap.value = {}
}

const sortedPrizeStats = computed<PrizeStatRecord[]>(() =>
  Object.values(prizeStatsMap.value).sort((a, b) => {
    if (a.tierRank !== b.tierRank) return a.tierRank - b.tierRank
    if (b.count !== a.count) return b.count - a.count
    return b.lastOrder - a.lastOrder
  })
)

const uniquePrizeCount = computed(() => sortedPrizeStats.value.length)
const uniquePlushCount = computed(
  () => sortedPrizeStats.value.filter((entry) => entry.item.id.startsWith('plush_')).length
)
const uniqueAccessoryCount = computed(
  () => sortedPrizeStats.value.filter((entry) => entry.tier !== 'headgear').length
)

const filterTabs = computed<ReelFilterTab[]>(() => {
  const all = sortedPrizeStats.value
  if (props.pool === 'diamond') {
    return [
      { id: 'all', label: '全部', count: all.length },
      {
        id: 'mythic',
        label: '特獎',
        count: all.filter((e) => e.tier === 'mythic').length
      },
      {
        id: 'legendary',
        label: '傳說',
        count: all.filter((e) => e.tier === 'legendary').length
      },
      {
        id: 'rare',
        label: '稀有',
        count: all.filter((e) => e.tier === 'rare').length
      },
      {
        id: 'common',
        label: '一般',
        count: all.filter((e) => e.tier === 'common').length
      }
    ]
  }
  return [
    { id: 'all', label: '全部', count: all.length },
    {
      id: 'coin-rare',
      label: '頭獎與稀有',
      count: all.filter((e) => e.tier === 'jackpot' || e.tier === 'special').length
    },
    {
      id: 'style',
      label: '自訂造型',
      count: all.filter((e) => e.tier === 'style').length
    },
    {
      id: 'headgear',
      label: '仿系列頭飾',
      count: all.filter((e) => e.tier === 'headgear').length
    }
  ]
})

const filteredPrizeStats = computed<PrizeStatRecord[]>(() => {
  if (prizeFilter.value === 'all') return sortedPrizeStats.value
  if (prizeFilter.value === 'coin-rare') {
    return sortedPrizeStats.value.filter(
      (entry) => entry.tier === 'jackpot' || entry.tier === 'special'
    )
  }
  return sortedPrizeStats.value.filter((entry) => entry.tier === prizeFilter.value)
})

function formatSharePercent(count: number): string {
  if (stats.totalDraws <= 0) return '0.0'
  return ((count / stats.totalDraws) * 100).toFixed(1)
}
</script>

<style scoped>
.mc-sim-outcome.is-result.tier-mythic,
.mc-sim-outcome.is-result.tier-jackpot {
  border-color: #ec4899;
  background: rgba(236, 72, 153, 0.12);
}

.mc-sim-outcome.is-result.tier-legendary,
.mc-sim-outcome.is-result.tier-special {
  border-color: #06b6d4;
  background: rgba(6, 182, 212, 0.11);
}

.mc-sim-outcome.is-result.tier-rare,
.mc-sim-outcome.is-result.tier-style {
  border-color: #eab308;
  background: rgba(234, 179, 8, 0.11);
}

.mc-sim-outcome.is-result.tier-common,
.mc-sim-outcome.is-result.tier-headgear {
  border-color: var(--vp-c-green-1, #18a058);
  background: var(--vp-c-green-soft, rgba(24, 160, 88, 0.1));
}

.mc-raffle-pity-banner {
  margin-top: 5px;
  font-size: 12.5px;
  font-weight: 600;
  color: #ec4899;
}

.mc-raffle-tier-badge {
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

.mc-raffle-tier-badge.tier-mythic,
.mc-raffle-tier-badge.tier-jackpot {
  border-color: rgba(236, 72, 153, 0.5);
  color: #ec4899;
}

.mc-raffle-tier-badge.tier-legendary,
.mc-raffle-tier-badge.tier-special {
  border-color: rgba(6, 182, 212, 0.5);
  color: #0891b2;
}

.mc-raffle-tier-badge.tier-rare,
.mc-raffle-tier-badge.tier-style {
  border-color: rgba(234, 179, 8, 0.55);
  color: #ca8a04;
}

.mc-raffle-tier-badge.tier-common,
.mc-raffle-tier-badge.tier-headgear {
  border-color: rgba(24, 160, 88, 0.45);
  color: var(--vp-c-green-1, #18a058);
}

.mc-raffle-sub-tag {
  font-size: 11.5px;
  font-weight: 500;
  color: var(--vp-c-text-2);
}

/* 9 連抽結果網格 */
.mc-raffle-multi-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 6px;
  margin-top: 10px;
}

@media (max-width: 480px) {
  .mc-raffle-multi-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.mc-raffle-multi-cell {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 5px 7px;
  border-radius: 6px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
  min-width: 0;
}

.mc-raffle-multi-cell.tier-mythic {
  border-color: rgba(236, 72, 153, 0.55);
}

.mc-raffle-multi-cell.tier-legendary {
  border-color: rgba(6, 182, 212, 0.55);
}

.mc-raffle-multi-cell.tier-rare {
  border-color: rgba(234, 179, 8, 0.55);
}

.mc-raffle-multi-icon {
  width: 22px;
  height: 22px;
  flex-shrink: 0;
  object-fit: contain;
  image-rendering: pixelated;
  image-rendering: crisp-edges;
}

.mc-raffle-multi-name {
  font-size: 12px;
  font-weight: 500;
  color: var(--vp-c-text-1);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.mc-sim-autoloop-stop {
  border-color: #e05a47;
  color: #e05a47;
  background: rgba(224, 90, 71, 0.1);
  font-weight: 600;
}

:deep(.mc-sim-stats-grid.is-coin-grid) {
  grid-template-columns: repeat(2, minmax(0, 1fr));
}

@media (max-width: 480px) {
  :deep(.mc-sim-stats-grid.is-coin-grid) {
    grid-template-columns: 1fr;
  }
}
</style>
