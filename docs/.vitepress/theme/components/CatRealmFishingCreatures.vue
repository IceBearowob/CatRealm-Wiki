<template>
  <div class="cr-cat-wrap">
    <!-- 搜尋與篩選工具列 -->
    <div class="cr-cat-toolbar">
      <div class="cr-cat-top-row">
        <div class="cr-cat-search-box">
          <input
            v-model="searchQuery"
            type="text"
            class="cr-cat-search-input"
            placeholder="搜尋名稱、烤熟名稱或英文 ID…"
            aria-label="搜尋悠閒釣魚生物"
          />
          <button
            v-if="searchQuery"
            type="button"
            class="cr-cat-clear-btn"
            aria-label="清除搜尋"
            @click="searchQuery = ''"
          >
            ✕
          </button>
        </div>

        <div class="cr-cat-status">
          <span class="cr-cat-count">
            顯示 <strong>{{ filteredCreatures.length }}</strong> / {{ LEISURE_FISHING_CREATURES.length }} 種
          </span>
          <button
            v-if="hasActiveFilter"
            type="button"
            class="cr-cat-reset-btn"
            @click="resetFilters"
          >
            清除篩選
          </button>
        </div>
      </div>

      <div class="cr-cat-filter-rows">
        <div class="cr-cat-filter-row" role="group" aria-label="海域篩選">
          <span class="cr-cat-filter-label">海域</span>
          <button
            v-for="opt in ZONE_OPTIONS"
            :key="opt.value"
            type="button"
            class="cr-cat-pill"
            :class="{ 'is-active': activeZone === opt.value }"
            @click="activeZone = opt.value"
          >
            {{ opt.label }}
          </button>
        </div>

        <div class="cr-cat-filter-row" role="group" aria-label="捕獲方式篩選">
          <span class="cr-cat-filter-label">捕獲</span>
          <button
            v-for="opt in METHOD_OPTIONS"
            :key="opt.value"
            type="button"
            class="cr-cat-pill"
            :class="{ 'is-active': activeMethod === opt.value }"
            @click="activeMethod = opt.value"
          >
            {{ opt.label }}
          </button>
        </div>

        <div class="cr-cat-filter-row" role="group" aria-label="季節篩選">
          <span class="cr-cat-filter-label">季節</span>
          <button
            v-for="opt in SEASON_OPTIONS"
            :key="opt.value"
            type="button"
            class="cr-cat-pill"
            :class="{ 'is-active': activeSeason === opt.value }"
            @click="activeSeason = opt.value"
          >
            {{ opt.label }}
          </button>
        </div>

        <div class="cr-cat-filter-row" role="group" aria-label="特性篩選">
          <span class="cr-cat-filter-label">特性</span>
          <button
            v-for="opt in TRAIT_OPTIONS"
            :key="opt.value"
            type="button"
            class="cr-cat-pill"
            :class="{ 'is-active': activeTrait === opt.value }"
            @click="activeTrait = opt.value"
          >
            {{ opt.label }}
          </button>
        </div>
      </div>
    </div>

    <!-- 空結果 -->
    <div v-if="filteredCreatures.length === 0" class="cr-cat-empty">
      <div class="cr-cat-empty-title">找不到符合條件的海洋生物</div>
      <div class="cr-cat-empty-desc">請試著放寬篩選條件或變更關鍵字。</div>
      <button type="button" class="cr-cat-reset-btn" @click="resetFilters">清除篩選</button>
    </div>

    <!-- 3D 卡片網格 -->
    <div v-else class="cr-fish-grid">
      <button
        v-for="fish in filteredCreatures"
        :key="fish.key"
        type="button"
        class="cr-cat-card"
        @click="openModal(fish)"
      >
        <div class="cr-cat-card-badges">
          <span v-if="fish.season" class="cr-cat-badge cr-fish-badge" :class="`is-season-${seasonSlug(fish.season)}`">
            {{ fish.season }}
          </span>
          <span v-if="fish.rarity !== 'common'" class="cr-cat-badge cr-fish-badge" :class="`is-rarity-${fish.rarity}`">
            {{ RARITY_LABELS[fish.rarity] }}
          </span>
          <span v-if="fish.bite" class="cr-cat-badge cr-fish-badge is-danger">追咬</span>
          <span v-else-if="fish.touchPoison" class="cr-cat-badge cr-fish-badge is-poison">中毒</span>
          <span v-else-if="fish.electric" class="cr-cat-badge cr-fish-badge is-electric">觸電</span>
        </div>

        <div class="cr-cat-card-img-wrap">
          <img
            :src="withBase(fish.modelImage)"
            :alt="fish.name"
            loading="lazy"
            decoding="async"
          />
        </div>

        <div class="cr-cat-card-name">{{ fish.name }}</div>
        <div class="cr-cat-card-meta">{{ fish.zone }}・{{ METHOD_LABELS[fish.method] }}</div>
      </button>
    </div>

    <!-- 詳情彈窗 -->
    <McCatalogModal
      :open="Boolean(selectedFish)"
      :title="selectedFish?.name ?? ''"
      :id-text="selectedFish ? `leisure_fishing.${selectedFish.key}` : ''"
      :current-index="selectedIndex"
      :total="filteredCreatures.length"
      :reset-scroll-key="selectedKey"
      @close="closeModal"
      @step="stepModal"
    >
      <template v-if="selectedFish">
        <div class="cr-cat-modal-head">
          <div class="cr-cat-modal-showcase">
            <img :src="withBase(selectedFish.modelImage)" :alt="selectedFish.name" />
          </div>

          <div class="cr-cat-modal-title-group">
            <div class="cr-cat-modal-badges">
              <span v-if="selectedFish.season" class="cr-cat-badge cr-fish-badge" :class="`is-season-${seasonSlug(selectedFish.season)}`">
                {{ selectedFish.season }}季限定
              </span>
              <span v-else class="cr-cat-badge is-neutral">全季出現</span>

              <span v-if="selectedFish.rarity !== 'common'" class="cr-cat-badge cr-fish-badge" :class="`is-rarity-${selectedFish.rarity}`">
                {{ RARITY_LABELS[selectedFish.rarity] }}
              </span>

              <span v-if="selectedFish.bite" class="cr-cat-badge cr-fish-badge is-danger">主動追咬</span>
              <span v-if="selectedFish.touchPoison" class="cr-cat-badge cr-fish-badge is-poison">觸碰中毒</span>
              <span v-if="selectedFish.electric" class="cr-cat-badge cr-fish-badge is-electric">觸碰觸電</span>
              <span v-if="selectedFish.stationary" class="cr-cat-badge is-neutral">不會移動</span>
            </div>

            <dl class="cr-cat-dl">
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
              <div class="cr-cat-dl-full">
                <dt>行為與危險</dt>
                <dd>{{ describeBehavior(selectedFish) }}</dd>
              </div>
            </dl>
          </div>
        </div>

        <div class="cr-cat-drops-section">
          <div class="cr-cat-drops-title">捕獲與烹飪物品</div>
          <div class="cr-fish-drops-grid">
            <div class="cr-cat-drop-card">
              <img
                :src="withBase(selectedFish.rawIcon)"
                :alt="selectedFish.name"
                class="cr-cat-pixel-icon"
              />
              <div class="cr-cat-drop-info">
                <div class="cr-cat-drop-name">{{ selectedFish.name }}</div>
                <div class="cr-cat-drop-desc">
                  小／中／大體型・堆疊上限 16・可放回領地飼養或烹飪（生食不可吃）
                </div>
              </div>
            </div>

            <div class="cr-cat-drop-card">
              <img
                :src="withBase(selectedFish.cookedIcon)"
                :alt="selectedFish.cookedName"
                class="cr-cat-pixel-icon"
              />
              <div class="cr-cat-drop-info">
                <div class="cr-cat-drop-name">{{ selectedFish.cookedName }}</div>
                <div class="cr-cat-drop-desc">
                  熔爐 10 秒／煙燻爐 5 秒／營火 30 秒・0.35 經驗・堆疊上限 64
                </div>
              </div>
            </div>
          </div>
        </div>
      </template>
    </McCatalogModal>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { withBase } from 'vitepress'
import McCatalogModal from './McCatalogModal.vue'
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
</script>

<style scoped>
.cr-fish-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(146px, 1fr));
  gap: 10px;
}

.cr-fish-drops-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 10px;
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

@media (max-width: 560px) {
  .cr-fish-grid {
    grid-template-columns: repeat(auto-fill, minmax(126px, 1fr));
  }
}
</style>
