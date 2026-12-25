<template>
  <div class="cr-fish-wrap">
    <!-- 搜尋與篩選工具列 -->
    <div class="cr-fish-toolbar">
      <div class="cr-fish-top-row">
        <div class="cr-fish-search-box">
          <input
            v-model="searchQuery"
            type="text"
            class="cr-fish-search-input"
            placeholder="搜尋名稱、烤熟名稱或英文 ID…"
            aria-label="搜尋悠閒釣魚生物"
          />
          <button
            v-if="searchQuery"
            type="button"
            class="cr-fish-clear-btn"
            aria-label="清除搜尋"
            @click="searchQuery = ''"
          >
            ✕
          </button>
        </div>

        <div class="cr-fish-status">
          <span class="cr-fish-count">
            顯示 <strong>{{ filteredCreatures.length }}</strong> / {{ LEISURE_FISHING_CREATURES.length }} 種
          </span>
          <button
            v-if="hasActiveFilter"
            type="button"
            class="cr-fish-reset-btn"
            @click="resetFilters"
          >
            清除篩選
          </button>
        </div>
      </div>

      <div class="cr-fish-filter-rows">
        <div class="cr-fish-filter-row" role="group" aria-label="海域篩選">
          <span class="cr-fish-filter-label">海域</span>
          <button
            v-for="opt in ZONE_OPTIONS"
            :key="opt.value"
            type="button"
            class="cr-fish-pill"
            :class="{ 'is-active': activeZone === opt.value }"
            @click="activeZone = opt.value"
          >
            {{ opt.label }}
          </button>
        </div>

        <div class="cr-fish-filter-row" role="group" aria-label="捕獲方式篩選">
          <span class="cr-fish-filter-label">捕獲</span>
          <button
            v-for="opt in METHOD_OPTIONS"
            :key="opt.value"
            type="button"
            class="cr-fish-pill"
            :class="{ 'is-active': activeMethod === opt.value }"
            @click="activeMethod = opt.value"
          >
            {{ opt.label }}
          </button>
        </div>

        <div class="cr-fish-filter-row" role="group" aria-label="季節篩選">
          <span class="cr-fish-filter-label">季節</span>
          <button
            v-for="opt in SEASON_OPTIONS"
            :key="opt.value"
            type="button"
            class="cr-fish-pill"
            :class="{ 'is-active': activeSeason === opt.value }"
            @click="activeSeason = opt.value"
          >
            {{ opt.label }}
          </button>
        </div>

        <div class="cr-fish-filter-row" role="group" aria-label="特性篩選">
          <span class="cr-fish-filter-label">特性</span>
          <button
            v-for="opt in TRAIT_OPTIONS"
            :key="opt.value"
            type="button"
            class="cr-fish-pill"
            :class="{ 'is-active': activeTrait === opt.value }"
            @click="activeTrait = opt.value"
          >
            {{ opt.label }}
          </button>
        </div>
      </div>
    </div>

    <!-- 空結果 -->
    <div v-if="filteredCreatures.length === 0" class="cr-fish-empty">
      <div class="cr-fish-empty-title">找不到符合條件的海洋生物</div>
      <div class="cr-fish-empty-desc">請試著放寬篩選條件或變更關鍵字。</div>
      <button type="button" class="cr-fish-reset-btn" @click="resetFilters">清除篩選</button>
    </div>

    <!-- 3D 卡片網格 -->
    <div v-else class="cr-fish-grid">
      <button
        v-for="fish in filteredCreatures"
        :key="fish.key"
        type="button"
        class="cr-fish-card"
        @click="openModal(fish)"
      >
        <div class="cr-fish-card-badges">
          <span v-if="fish.season" class="cr-fish-badge" :class="`is-season-${seasonSlug(fish.season)}`">
            {{ fish.season }}
          </span>
          <span v-if="fish.rarity !== 'common'" class="cr-fish-badge" :class="`is-rarity-${fish.rarity}`">
            {{ RARITY_LABELS[fish.rarity] }}
          </span>
          <span v-if="fish.bite" class="cr-fish-badge is-danger">追咬</span>
          <span v-else-if="fish.touchPoison" class="cr-fish-badge is-poison">中毒</span>
          <span v-else-if="fish.electric" class="cr-fish-badge is-electric">觸電</span>
        </div>

        <div class="cr-fish-card-img-wrap">
          <img
            :src="withBase(fish.modelImage)"
            :alt="fish.name"
            loading="lazy"
            decoding="async"
          />
        </div>

        <div class="cr-fish-card-name">{{ fish.name }}</div>
        <div class="cr-fish-card-meta">{{ fish.zone }}・{{ METHOD_LABELS[fish.method] }}</div>
      </button>
    </div>

    <!-- 詳情彈窗（僅於點擊後開啟，避免 SSR Teleport mismatch） -->
    <Teleport v-if="selectedFish" to="body">
      <div
        class="cr-fish-modal-backdrop"
        role="dialog"
        aria-modal="true"
        :aria-label="selectedFish.name"
        @click.self="closeModal"
      >
        <div class="cr-fish-modal">
          <div class="cr-fish-modal-header">
            <div class="cr-fish-modal-header-text">
              <div class="cr-fish-modal-title">{{ selectedFish.name }}</div>
              <code class="cr-fish-modal-id">leisure_fishing.{{ selectedFish.key }}</code>
            </div>
            <button
              type="button"
              class="cr-fish-modal-close"
              aria-label="關閉視窗"
              @click="closeModal"
            >
              ✕
            </button>
          </div>

          <div ref="modalBodyRef" class="cr-fish-modal-body">
            <div class="cr-fish-modal-head">
              <div class="cr-fish-modal-showcase">
                <img :src="withBase(selectedFish.modelImage)" :alt="selectedFish.name" />
              </div>

              <div class="cr-fish-modal-title-group">
                <div class="cr-fish-modal-badges">
                  <span v-if="selectedFish.season" class="cr-fish-badge" :class="`is-season-${seasonSlug(selectedFish.season)}`">
                    {{ selectedFish.season }}季限定
                  </span>
                  <span v-else class="cr-fish-badge is-neutral">全季出現</span>

                  <span v-if="selectedFish.rarity !== 'common'" class="cr-fish-badge" :class="`is-rarity-${selectedFish.rarity}`">
                    {{ RARITY_LABELS[selectedFish.rarity] }}
                  </span>

                  <span v-if="selectedFish.bite" class="cr-fish-badge is-danger">主動追咬</span>
                  <span v-if="selectedFish.touchPoison" class="cr-fish-badge is-poison">觸碰中毒</span>
                  <span v-if="selectedFish.electric" class="cr-fish-badge is-electric">觸碰觸電</span>
                  <span v-if="selectedFish.stationary" class="cr-fish-badge is-neutral">不會移動</span>
                </div>

                <dl class="cr-fish-dl">
                  <div>
                    <dt>棲息分區</dt>
                    <dd>{{ selectedFish.zone }}</dd>
                  </div>
                  <div>
                    <dt>捕獲方式</dt>
                    <dd>{{ METHOD_LABELS[selectedFish.method] }}</dd>
                  </div>
                  <div>
                    <dt>出現季節</dt>
                    <dd>{{ selectedFish.season ? `${selectedFish.season}（限定）` : '全季' }}</dd>
                  </div>
                  <div>
                    <dt>稀有度</dt>
                    <dd>{{ RARITY_LABELS[selectedFish.rarity] }}</dd>
                  </div>
                  <div>
                    <dt>離水存活</dt>
                    <dd>{{ selectedFish.dryOut }}</dd>
                  </div>
                  <div class="cr-fish-dl-full">
                    <dt>行為與危險</dt>
                    <dd>{{ describeBehavior(selectedFish) }}</dd>
                  </div>
                </dl>
              </div>
            </div>

            <div class="cr-fish-drops-section">
              <div class="cr-fish-drops-title">捕獲與烹飪物品</div>
              <div class="cr-fish-drops-grid">
                <div class="cr-fish-drop-card">
                  <img
                    :src="withBase(selectedFish.rawIcon)"
                    :alt="selectedFish.name"
                    class="cr-fish-pixel-icon"
                  />
                  <div class="cr-fish-drop-info">
                    <div class="cr-fish-drop-name">{{ selectedFish.name }}</div>
                    <div class="cr-fish-drop-desc">
                      小／中／大體型・堆疊上限 16・可放回領地飼養或烹飪（生食不可吃）
                    </div>
                  </div>
                </div>

                <div class="cr-fish-drop-card">
                  <img
                    :src="withBase(selectedFish.cookedIcon)"
                    :alt="selectedFish.cookedName"
                    class="cr-fish-pixel-icon"
                  />
                  <div class="cr-fish-drop-info">
                    <div class="cr-fish-drop-name">{{ selectedFish.cookedName }}</div>
                    <div class="cr-fish-drop-desc">
                      熔爐 10 秒／煙燻爐 5 秒／營火 30 秒・0.35 經驗・堆疊上限 64
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="cr-fish-modal-nav">
            <button
              type="button"
              class="cr-fish-nav-btn"
              :disabled="filteredCreatures.length <= 1"
              @click="stepModal(-1)"
            >
              ← 上一隻
            </button>
            <span class="cr-fish-nav-index">
              {{ selectedIndex + 1 }} / {{ filteredCreatures.length }}
            </span>
            <button
              type="button"
              class="cr-fish-nav-btn"
              :disabled="filteredCreatures.length <= 1"
              @click="stepModal(1)"
            >
              下一隻 →
            </button>
          </div>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { withBase } from 'vitepress'
import {
  LEISURE_FISHING_CREATURES,
  type FishingCreature,
  type FishingMethod,
  type FishingRarity,
  type FishingSeason
} from '../data/leisureFishingData'

type ZoneFilter = 'all' | '小島陸地' | '潮間帶' | '淺海' | '外海' | '深海'
type MethodFilter = 'all' | FishingMethod
type SeasonFilter = 'all' | 'always' | FishingSeason
type TraitFilter = 'all' | 'rare' | 'ancient' | 'uncommon' | 'bite' | 'poison' | 'electric' | 'stationary'

const ZONE_OPTIONS: readonly { label: string; value: ZoneFilter }[] = [
  { label: '全部', value: 'all' },
  { label: '小島陸地', value: '小島陸地' },
  { label: '潮間帶', value: '潮間帶' },
  { label: '淺海', value: '淺海' },
  { label: '外海', value: '外海' },
  { label: '深海', value: '深海' }
]

const METHOD_OPTIONS: readonly { label: string; value: MethodFilter }[] = [
  { label: '全部', value: 'all' },
  { label: '空手抓取', value: 'hand' },
  { label: '網子撈捕', value: 'net' },
  { label: '釣竿垂釣', value: 'rod' }
]

const SEASON_OPTIONS: readonly { label: string; value: SeasonFilter }[] = [
  { label: '全部', value: 'all' },
  { label: '全季', value: 'always' },
  { label: '春', value: '春' },
  { label: '夏', value: '夏' },
  { label: '秋', value: '秋' },
  { label: '冬', value: '冬' }
]

const TRAIT_OPTIONS: readonly { label: string; value: TraitFilter }[] = [
  { label: '全部', value: 'all' },
  { label: '稀有（含遠古）', value: 'rare' },
  { label: '遠古', value: 'ancient' },
  { label: '少見', value: 'uncommon' },
  { label: '主動追咬', value: 'bite' },
  { label: '觸碰中毒', value: 'poison' },
  { label: '觸碰觸電', value: 'electric' },
  { label: '不會動', value: 'stationary' }
]

const METHOD_LABELS: Record<FishingMethod, string> = {
  hand: '空手',
  net: '網子',
  rod: '釣竿'
}

const RARITY_LABELS: Record<FishingRarity, string> = {
  common: '一般',
  uncommon: '少見',
  rare: '稀有',
  ancient: '遠古'
}

const searchQuery = ref('')
const activeZone = ref<ZoneFilter>('all')
const activeMethod = ref<MethodFilter>('all')
const activeSeason = ref<SeasonFilter>('all')
const activeTrait = ref<TraitFilter>('all')
const selectedKey = ref<string | null>(null)

const hasActiveFilter = computed(
  () =>
    searchQuery.value.trim() !== '' ||
    activeZone.value !== 'all' ||
    activeMethod.value !== 'all' ||
    activeSeason.value !== 'all' ||
    activeTrait.value !== 'all'
)

const filteredCreatures = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  return LEISURE_FISHING_CREATURES.filter((fish) => {
    if (activeZone.value !== 'all') {
      if (activeZone.value === '外海') {
        if (fish.zone !== '外海' && fish.zone !== '外海水面') return false
      } else if (fish.zone !== activeZone.value) {
        return false
      }
    }
    if (activeMethod.value !== 'all' && fish.method !== activeMethod.value) return false
    if (activeSeason.value === 'always' && fish.season) return false
    if (
      activeSeason.value !== 'all' &&
      activeSeason.value !== 'always' &&
      fish.season !== activeSeason.value
    ) {
      return false
    }
    if (activeTrait.value !== 'all') {
      if (activeTrait.value === 'rare' && fish.rarity !== 'rare' && fish.rarity !== 'ancient') return false
      if (activeTrait.value === 'ancient' && fish.rarity !== 'ancient') return false
      if (activeTrait.value === 'uncommon' && fish.rarity !== 'uncommon') return false
      if (activeTrait.value === 'bite' && !fish.bite) return false
      if (activeTrait.value === 'poison' && !fish.touchPoison) return false
      if (activeTrait.value === 'electric' && !fish.electric) return false
      if (activeTrait.value === 'stationary' && !fish.stationary) return false
    }
    if (q) {
      const hay = `${fish.name} ${fish.cookedName} ${fish.key}`.toLowerCase()
      if (!hay.includes(q)) return false
    }
    return true
  })
})

const selectedIndex = computed(() => {
  if (!selectedKey.value) return -1
  return filteredCreatures.value.findIndex((f) => f.key === selectedKey.value)
})

const selectedFish = computed<FishingCreature | null>(() => {
  if (selectedIndex.value < 0) return null
  return filteredCreatures.value[selectedIndex.value] ?? null
})

const modalBodyRef = ref<HTMLElement | null>(null)
const isModalOpen = computed(() => Boolean(selectedFish.value))

let previousBodyOverflow: string | null = null

function lockBodyScroll() {
  if (typeof document === 'undefined') return
  if (previousBodyOverflow === null) {
    previousBodyOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
  }
}

function unlockBodyScroll() {
  if (typeof document === 'undefined') return
  if (previousBodyOverflow !== null) {
    document.body.style.overflow = previousBodyOverflow
    previousBodyOverflow = null
  }
}

watch(isModalOpen, (open) => {
  if (open) lockBodyScroll()
  else unlockBodyScroll()
})

watch(selectedKey, () => {
  if (modalBodyRef.value) {
    modalBodyRef.value.scrollTop = 0
  }
})

function seasonSlug(season: FishingSeason): string {
  if (season === '春') return 'spring'
  if (season === '夏') return 'summer'
  if (season === '秋') return 'autumn'
  return 'winter'
}

function describeBehavior(fish: FishingCreature): string {
  const parts: string[] = []
  if (fish.bite) {
    const poisonSuffix = fish.bite.poison ? '，附帶中毒' : ''
    parts.push(`${fish.bite.range}主動追咬（攻擊力 ${fish.bite.multiplier} × 體型倍數${poisonSuffix}），上岸或坐船即放掉`)
  }
  if (fish.touchPoison) {
    parts.push('觸碰或空手抓取時會中毒')
  }
  if (fish.electric) {
    parts.push('觸碰受 2 點傷害並附帶緩慢 II（2 秒）')
  }
  if (fish.stationary) {
    parts.push('不會移動，不會被嚇跑')
  } else if (!fish.bite) {
    parts.push('玩家靠近 8 格內會受驚逃開（坐船時不會）')
  }
  return parts.join('；')
}

function resetFilters() {
  searchQuery.value = ''
  activeZone.value = 'all'
  activeMethod.value = 'all'
  activeSeason.value = 'all'
  activeTrait.value = 'all'
}

function openModal(fish: FishingCreature) {
  selectedKey.value = fish.key
}

function closeModal() {
  selectedKey.value = null
}

function stepModal(delta: number) {
  const list = filteredCreatures.value
  if (list.length <= 1 || selectedIndex.value < 0) return
  const nextIdx = (selectedIndex.value + delta + list.length) % list.length
  selectedKey.value = list[nextIdx].key
}

function handleKeydown(e: KeyboardEvent) {
  if (!selectedFish.value) return
  if (e.key === 'Escape') closeModal()
  else if (e.key === 'ArrowLeft') stepModal(-1)
  else if (e.key === 'ArrowRight') stepModal(1)
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleKeydown)
  unlockBodyScroll()
})
</script>

<style scoped>
.cr-fish-wrap {
  margin: 16px 0 24px;
}

.cr-fish-toolbar {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 14px 16px;
  border-radius: 10px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  margin-bottom: 16px;
}

.cr-fish-top-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.cr-fish-search-box {
  position: relative;
  flex: 1 1 240px;
  max-width: 380px;
}

.cr-fish-search-input {
  width: 100%;
  padding: 7px 30px 7px 12px;
  border-radius: 8px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  font-size: 0.9rem;
  outline: none;
  transition: border-color 0.15s;
}

.cr-fish-search-input:focus {
  border-color: var(--vp-c-brand-1);
}

.cr-fish-clear-btn {
  position: absolute;
  right: 8px;
  top: 50%;
  transform: translateY(-50%);
  border: none;
  background: transparent;
  color: var(--vp-c-text-2);
  cursor: pointer;
  font-size: 0.85rem;
  line-height: 1;
  padding: 2px 4px;
}

.cr-fish-status {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 0.88rem;
  color: var(--vp-c-text-2);
}

.cr-fish-count strong {
  color: var(--vp-c-text-1);
}

.cr-fish-reset-btn {
  padding: 4px 10px;
  border-radius: 6px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  font-size: 0.82rem;
  cursor: pointer;
  transition: border-color 0.15s, color 0.15s;
}

.cr-fish-reset-btn:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

.cr-fish-filter-rows {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.cr-fish-filter-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
}

.cr-fish-filter-label {
  width: 34px;
  flex-shrink: 0;
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--vp-c-text-2);
}

.cr-fish-pill {
  padding: 3px 10px;
  border-radius: 999px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-2);
  font-size: 0.8rem;
  line-height: 1.5;
  cursor: pointer;
  transition: all 0.15s;
}

.cr-fish-pill:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-text-1);
}

.cr-fish-pill.is-active {
  border-color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
  font-weight: 600;
}

.cr-fish-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 40px 20px;
  border-radius: 10px;
  border: 1px dashed var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  text-align: center;
}

.cr-fish-empty-title {
  font-size: 1rem;
  font-weight: 600;
  color: var(--vp-c-text-1);
}

.cr-fish-empty-desc {
  font-size: 0.88rem;
  color: var(--vp-c-text-2);
}

.cr-fish-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(146px, 1fr));
  gap: 10px;
}

.cr-fish-card {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 26px 10px 10px;
  border-radius: 8px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  color: inherit;
  text-align: center;
  cursor: pointer;
  transition: border-color 0.18s, transform 0.18s, box-shadow 0.18s;
}

.cr-fish-card:hover {
  border-color: var(--vp-c-brand-1);
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
}

.cr-fish-card-badges {
  position: absolute;
  top: 6px;
  left: 6px;
  right: 6px;
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  justify-content: flex-start;
  pointer-events: none;
}

.cr-fish-badge {
  display: inline-flex;
  align-items: center;
  padding: 1px 6px;
  border-radius: 4px;
  font-size: 0.7rem;
  font-weight: 600;
  line-height: 1.4;
  border: 1px solid transparent;
}

.cr-fish-badge.is-neutral {
  background: var(--vp-c-bg-elv);
  border-color: var(--vp-c-divider);
  color: var(--vp-c-text-2);
}

.cr-fish-badge.is-season-spring {
  background: rgba(244, 114, 182, 0.16);
  color: #db2777;
}
.cr-fish-badge.is-season-summer {
  background: rgba(245, 158, 11, 0.16);
  color: #d97706;
}
.cr-fish-badge.is-season-autumn {
  background: rgba(234, 88, 12, 0.16);
  color: #c2410c;
}
.cr-fish-badge.is-season-winter {
  background: rgba(56, 189, 248, 0.18);
  color: #0284c7;
}

.dark .cr-fish-badge.is-season-spring { color: #f9a8d4; }
.dark .cr-fish-badge.is-season-summer { color: #fcd34d; }
.dark .cr-fish-badge.is-season-autumn { color: #fdba74; }
.dark .cr-fish-badge.is-season-winter { color: #7dd3fc; }

.cr-fish-badge.is-rarity-uncommon {
  background: rgba(16, 185, 129, 0.14);
  color: #059669;
}
.cr-fish-badge.is-rarity-rare {
  background: rgba(168, 85, 247, 0.16);
  color: #7c3aed;
}
.cr-fish-badge.is-rarity-ancient {
  background: rgba(217, 119, 6, 0.18);
  color: #b45309;
}

.dark .cr-fish-badge.is-rarity-uncommon { color: #6ee7b7; }
.dark .cr-fish-badge.is-rarity-rare { color: #c4b5fd; }
.dark .cr-fish-badge.is-rarity-ancient { color: #fbbf24; }

.cr-fish-badge.is-danger {
  background: rgba(239, 68, 68, 0.16);
  color: #dc2626;
}
.cr-fish-badge.is-poison {
  background: rgba(132, 204, 22, 0.18);
  color: #4d7c0f;
}
.cr-fish-badge.is-electric {
  background: rgba(234, 179, 8, 0.2);
  color: #a16207;
}

.dark .cr-fish-badge.is-danger { color: #fca5a5; }
.dark .cr-fish-badge.is-poison { color: #bef264; }
.dark .cr-fish-badge.is-electric { color: #fde047; }

.cr-fish-card-img-wrap {
  width: 100%;
  height: 108px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 6px;
}

.cr-fish-card-img-wrap img {
  max-width: 100%;
  max-height: 100%;
  width: auto;
  height: auto;
  object-fit: contain;
  display: block;
}

.cr-fish-card-name {
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--vp-c-text-1);
  line-height: 1.3;
}

.cr-fish-card-meta {
  font-size: 0.74rem;
  color: var(--vp-c-text-2);
  margin-top: 2px;
}

/* 詳情彈窗 */
.cr-fish-modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: 200;
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  padding:
    max(16px, env(safe-area-inset-top))
    max(16px, env(safe-area-inset-right))
    max(16px, env(safe-area-inset-bottom))
    max(16px, env(safe-area-inset-left));
  background: rgba(0, 0, 0, 0.62);
  backdrop-filter: blur(2px);
  overscroll-behavior: contain;
}

.cr-fish-modal {
  position: relative;
  display: flex;
  flex-direction: column;
  width: min(680px, 100%);
  max-height: calc(100vh - 32px);
  max-height: min(100%, calc(100dvh - 32px));
  overflow: hidden;
  border-radius: 12px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
  box-shadow: 0 20px 48px rgba(0, 0, 0, 0.35);
}

.cr-fish-modal-header {
  flex-shrink: 0;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  padding: 14px 16px 12px 20px;
  border-bottom: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
}

.cr-fish-modal-header-text {
  min-width: 0;
  flex: 1 1 auto;
}

.cr-fish-modal-close {
  flex-shrink: 0;
  width: 36px;
  height: 36px;
  border-radius: 8px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-2);
  font-size: 1rem;
  line-height: 1;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  touch-action: manipulation;
}

.cr-fish-modal-close:hover {
  color: var(--vp-c-text-1);
  border-color: var(--vp-c-brand-1);
}

.cr-fish-modal-body {
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
  overscroll-behavior: contain;
  padding: 16px 20px;
}

.cr-fish-modal-head {
  display: flex;
  flex-wrap: wrap;
  gap: 18px;
  align-items: flex-start;
}

.cr-fish-modal-showcase {
  width: 220px;
  height: 220px;
  flex-shrink: 0;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 12px;
  border-radius: 10px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
}

.cr-fish-modal-showcase img {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
}

.cr-fish-modal-title-group {
  flex: 1 1 260px;
  min-width: 0;
}

.cr-fish-modal-title {
  font-size: 1.3rem;
  font-weight: 700;
  line-height: 1.3;
  color: var(--vp-c-text-1);
  word-break: break-word;
}

.cr-fish-modal-id {
  display: inline-block;
  max-width: 100%;
  margin-top: 4px;
  padding: 2px 6px;
  border-radius: 4px;
  font-size: 0.78rem;
  color: var(--vp-c-text-2);
  background: var(--vp-c-bg-soft);
  word-break: break-all;
}

.cr-fish-modal-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.cr-fish-dl {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px 14px;
  margin: 14px 0 0;
  padding: 0;
}

.cr-fish-dl > div {
  margin: 0;
}

.cr-fish-dl-full {
  grid-column: 1 / -1;
}

.cr-fish-dl dt {
  font-size: 0.74rem;
  color: var(--vp-c-text-2);
  margin: 0;
}

.cr-fish-dl dd {
  font-size: 0.88rem;
  font-weight: 500;
  color: var(--vp-c-text-1);
  margin: 2px 0 0;
}

.cr-fish-drops-section {
  margin-top: 18px;
  padding-top: 14px;
  border-top: 1px solid var(--vp-c-divider);
}

.cr-fish-drops-title {
  font-size: 0.88rem;
  font-weight: 700;
  color: var(--vp-c-text-1);
  margin-bottom: 10px;
}

.cr-fish-drops-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 10px;
}

.cr-fish-drop-card {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 12px;
  border-radius: 8px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
}

.cr-fish-pixel-icon {
  width: 40px;
  height: 40px;
  flex-shrink: 0;
  image-rendering: pixelated;
  object-fit: contain;
}

.cr-fish-drop-info {
  min-width: 0;
}

.cr-fish-drop-name {
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--vp-c-text-1);
}

.cr-fish-drop-desc {
  font-size: 0.75rem;
  line-height: 1.4;
  color: var(--vp-c-text-2);
  margin-top: 2px;
}

.cr-fish-modal-nav {
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 12px 20px;
  border-top: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
}

.cr-fish-nav-btn {
  min-height: 36px;
  padding: 6px 14px;
  border-radius: 8px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
  font-size: 0.84rem;
  font-weight: 500;
  cursor: pointer;
  touch-action: manipulation;
}

.cr-fish-nav-btn:hover:not(:disabled) {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

.cr-fish-nav-btn:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.cr-fish-nav-index {
  font-size: 0.82rem;
  color: var(--vp-c-text-2);
}

@media (max-width: 560px) {
  .cr-fish-grid {
    grid-template-columns: repeat(auto-fill, minmax(126px, 1fr));
  }
  .cr-fish-modal-backdrop {
    padding:
      max(10px, env(safe-area-inset-top))
      max(10px, env(safe-area-inset-right))
      max(10px, env(safe-area-inset-bottom))
      max(10px, env(safe-area-inset-left));
  }
  .cr-fish-modal {
    max-height: calc(100vh - 20px);
    max-height: min(100%, calc(100dvh - 20px));
  }
  .cr-fish-modal-header {
    padding: 12px 12px 10px 14px;
  }
  .cr-fish-modal-title {
    font-size: 1.15rem;
  }
  .cr-fish-modal-body {
    padding: 14px;
  }
  .cr-fish-modal-head {
    gap: 12px;
  }
  .cr-fish-modal-showcase {
    width: 160px;
    height: 160px;
  }
  .cr-fish-modal-nav {
    padding: 10px 14px;
  }
}
</style>
