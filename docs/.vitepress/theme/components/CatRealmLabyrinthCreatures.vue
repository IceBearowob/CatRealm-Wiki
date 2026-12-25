<template>
  <div class="cr-cat-wrap">
    <!-- 搜尋與篩選工具列 -->
    <div class="cr-cat-toolbar">
      <div class="cr-cat-top-row">
        <div class="cr-cat-search-box cr-lab-search-box">
          <input
            v-model="searchQuery"
            type="text"
            class="cr-cat-search-input"
            :placeholder="searchPlaceholder"
            :aria-label="searchAriaLabel"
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
          <div v-if="kind === 'friendly'" class="cr-lab-variant-toggle" role="group" aria-label="外觀切換">
            <button
              type="button"
              class="cr-lab-toggle-btn"
              :class="{ 'is-active': !showShinyGrid }"
              @click="showShinyGrid = false"
            >
              一般外觀
            </button>
            <button
              type="button"
              class="cr-lab-toggle-btn is-shiny"
              :class="{ 'is-active': showShinyGrid }"
              @click="showShinyGrid = true"
            >
              ✦ 異色外觀
            </button>
          </div>

          <span class="cr-cat-count">
            顯示 <strong>{{ currentFilteredCount }}</strong> / {{ totalCount }} 種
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
        <div class="cr-cat-filter-row" role="group" aria-label="區域篩選">
          <span class="cr-cat-filter-label">區域</span>
          <button
            v-for="opt in zoneOptions"
            :key="opt.value"
            type="button"
            class="cr-cat-pill cr-lab-pill"
            :class="{ 'is-active': activeZone === opt.value }"
            @click="activeZone = opt.value"
          >
            <span>{{ opt.label }}</span>
            <span v-if="opt.sub" class="cr-lab-pill-sub">{{ opt.sub }}</span>
          </button>
        </div>

        <div v-if="kind === 'friendly'" class="cr-cat-filter-row" role="group" aria-label="稀有度篩選">
          <span class="cr-cat-filter-label">稀有</span>
          <button
            v-for="opt in TIER_OPTIONS"
            :key="opt.value"
            type="button"
            class="cr-cat-pill"
            :class="{ 'is-active': activeTier === opt.value }"
            @click="activeTier = opt.value"
          >
            {{ opt.label }}
          </button>
        </div>
      </div>
    </div>

    <!-- 空結果 -->
    <div v-if="currentFilteredCount === 0" class="cr-cat-empty">
      <div class="cr-cat-empty-title">找不到符合條件的生物</div>
      <div class="cr-cat-empty-desc">請試著放寬篩選條件或變更關鍵字。</div>
      <button type="button" class="cr-cat-reset-btn" @click="resetFilters">清除篩選</button>
    </div>

    <!-- 1. 友好生物（奇幻生物）卡片網格 -->
    <div v-else-if="kind === 'friendly'" class="cr-lab-grid">
      <button
        v-for="item in filteredFriendly"
        :key="item.key"
        type="button"
        class="cr-cat-card cr-lab-card"
        :class="{ 'is-shiny-card': showShinyGrid }"
        @click="openFriendlyModal(item)"
      >
        <div class="cr-cat-card-badges">
          <span class="cr-cat-badge cr-lab-badge" :class="`is-tier-${item.tier}`">
            {{ TIER_LABELS[item.tier] }}
          </span>
          <span v-if="showShinyGrid" class="cr-cat-badge cr-lab-badge is-shiny">✦ 異色</span>
          <span v-else-if="item.canTeleport" class="cr-cat-badge is-neutral">會瞬移</span>
        </div>

        <div class="cr-cat-card-img-wrap">
          <img
            :src="withBase(showShinyGrid ? item.shinyModelImage : item.modelImage)"
            :alt="showShinyGrid ? item.shinyName : item.name"
            loading="lazy"
            decoding="async"
          />
        </div>

        <div class="cr-cat-card-name">{{ showShinyGrid ? item.shinyName : item.name }}</div>
        <div class="cr-cat-card-meta">{{ item.zone }}・{{ item.floorRange }}</div>
      </button>
    </div>

    <!-- 2. 敵對生物卡片網格 -->
    <div v-else-if="kind === 'hostile'" class="cr-lab-grid">
      <button
        v-for="mob in filteredHostile"
        :key="mob.key"
        type="button"
        class="cr-cat-card cr-lab-card"
        :class="{ 'is-mimic-card': mob.isMimic }"
        @click="openKeyModal(mob.key)"
      >
        <div class="cr-cat-card-badges">
          <span v-if="mob.isMimic" class="cr-cat-badge cr-lab-badge is-special">特殊・出口 25%</span>
          <span v-else class="cr-cat-badge is-neutral">{{ mob.floors }}</span>
        </div>

        <div class="cr-cat-card-img-wrap">
          <img
            :src="withBase(mob.modelImage)"
            :alt="mob.name"
            loading="lazy"
            decoding="async"
          />
        </div>

        <div class="cr-cat-card-name">{{ mob.name }}</div>
        <div class="cr-cat-card-meta">{{ mob.zone }}</div>
      </button>
    </div>

    <!-- 3. Boss 生物（區域精英）卡片網格 -->
    <div v-else class="cr-lab-boss-grid">
      <button
        v-for="boss in filteredBosses"
        :key="boss.key"
        type="button"
        class="cr-cat-card cr-lab-card cr-lab-boss-card"
        :class="{ 'is-final-boss': boss.isFinalBoss }"
        @click="openKeyModal(boss.key)"
      >
        <div class="cr-cat-card-badges">
          <span class="cr-cat-badge cr-lab-badge" :class="boss.isFinalBoss ? 'is-final' : 'is-boss'">
            第 {{ boss.floor }} 層{{ boss.isFinalBoss ? '・最終關主' : '・精英層' }}
          </span>
        </div>

        <div class="cr-lab-boss-img-wrap">
          <img
            :src="withBase(boss.modelImage)"
            :alt="boss.name"
            loading="lazy"
            decoding="async"
          />
        </div>

        <div class="cr-cat-card-name">{{ boss.name }}</div>
        <div class="cr-cat-card-meta">{{ boss.zone }}</div>
      </button>
    </div>

    <!-- 共用詳情彈窗（友好／敵對／Boss） -->
    <McCatalogModal
      :open="Boolean(activeModal)"
      :title="activeModal?.title ?? ''"
      :id-text="activeModal?.idText ?? ''"
      :current-index="selectedIndex"
      :total="activeModal?.total ?? 0"
      :reset-scroll-key="selectedKey"
      :prev-label="activeModal?.prevLabel"
      :next-label="activeModal?.nextLabel"
      @close="closeModal"
      @step="stepModal"
    >
      <!-- 友好生物詳情 -->
      <template v-if="kind === 'friendly' && selectedFriendly">
        <div class="cr-cat-modal-head">
          <div class="cr-lab-modal-showcase-col">
            <div class="cr-cat-modal-showcase" :class="{ 'is-shiny-box': modalShowShiny }">
              <img
                :src="withBase(modalShowShiny ? selectedFriendly.shinyModelImage : selectedFriendly.modelImage)"
                :alt="modalShowShiny ? selectedFriendly.shinyName : selectedFriendly.name"
              />
            </div>

            <div class="cr-lab-modal-variant-bar" role="group" aria-label="切換一般或異色外觀">
              <button
                type="button"
                class="cr-lab-variant-thumb"
                :class="{ 'is-active': !modalShowShiny }"
                @click="modalShowShiny = false"
              >
                <img :src="withBase(selectedFriendly.modelImage)" :alt="selectedFriendly.name" />
                <span>一般</span>
              </button>
              <button
                type="button"
                class="cr-lab-variant-thumb is-shiny"
                :class="{ 'is-active': modalShowShiny }"
                @click="modalShowShiny = true"
              >
                <img :src="withBase(selectedFriendly.shinyModelImage)" :alt="selectedFriendly.shinyName" />
                <span>✦ 異色</span>
              </button>
            </div>
          </div>

          <div class="cr-cat-modal-title-group">
            <div class="cr-cat-modal-badges">
              <span class="cr-cat-badge cr-lab-badge" :class="`is-tier-${selectedFriendly.tier}`">
                {{ TIER_LABELS[selectedFriendly.tier] }}
              </span>
              <span v-if="modalShowShiny" class="cr-cat-badge cr-lab-badge is-shiny">✦ 異色外觀</span>
              <span v-else class="cr-cat-badge is-neutral">一般外觀</span>
              <span class="cr-cat-badge is-neutral">
                {{ selectedFriendly.canTeleport ? '會逃跑・會瞬移' : '會逃跑' }}
              </span>
            </div>

            <dl class="cr-cat-dl">
              <div>
                <dt>出沒區域</dt>
                <dd>{{ selectedFriendly.zone }}</dd>
              </div>
              <div>
                <dt>樓層範圍</dt>
                <dd>{{ selectedFriendly.floorRange }}</dd>
              </div>
              <div>
                <dt>圖鑑解鎖</dt>
                <dd>遇見即可解鎖（一般與異色分開計算）</dd>
              </div>
              <div>
                <dt>迷宮定位</dt>
                <dd>奇幻生物（不算敵人）</dd>
              </div>
              <div class="cr-cat-dl-full">
                <dt>行為與互動</dt>
                <dd>
                  {{
                    selectedFriendly.canTeleport
                      ? '靠近時會逃跑並瞬移躲避。'
                      : '靠近時會逃跑躲避。'
                  }}使用捕捉瓶裝起並成功撤離後，可在有「生成實體」權限的領地放出（每塊領地最多 12 隻），可摸摸、餵食、用命名牌取名；主人蹲下對牠按使用鍵可收回並保留名字。
                </dd>
              </div>
            </dl>
          </div>
        </div>

        <div class="cr-cat-drops-section">
          <div class="cr-cat-drops-title">對應捕捉瓶</div>
          <div class="cr-cat-drop-card">
            <img
              :src="withBase(selectedFriendly.bottleIcon)"
              :alt="`瓶裝${TIER_LABELS[selectedFriendly.tier]}奇幻生物`"
              class="cr-cat-pixel-icon"
            />
            <div class="cr-cat-drop-info">
              <div class="cr-cat-drop-name">
                瓶裝{{ modalShowShiny ? selectedFriendly.shinyName : selectedFriendly.name }}
              </div>
              <div class="cr-cat-drop-desc">
                持空捕捉瓶對牠按使用鍵裝入；若空瓶是自帶進場，捕捉後撤離失敗會變回空瓶。
              </div>
            </div>
          </div>
        </div>
      </template>

      <!-- 敵對生物詳情 -->
      <template v-else-if="kind === 'hostile' && selectedHostile">
        <div class="cr-cat-modal-head">
          <div class="cr-cat-modal-showcase">
            <img :src="withBase(selectedHostile.modelImage)" :alt="selectedHostile.name" />
          </div>

          <div class="cr-cat-modal-title-group">
            <div class="cr-cat-modal-badges">
              <span v-if="selectedHostile.isMimic" class="cr-cat-badge cr-lab-badge is-special">特殊敵人</span>
              <span v-else class="cr-cat-badge cr-lab-badge is-hostile">區域一般怪物</span>
              <span class="cr-cat-badge is-neutral">回魔 {{ selectedHostile.manaRestore }} 點</span>
            </div>

            <dl class="cr-cat-dl">
              <div>
                <dt>出沒區域</dt>
                <dd>{{ selectedHostile.zone }}</dd>
              </div>
              <div>
                <dt>出沒樓層</dt>
                <dd>{{ selectedHostile.floors }}</dd>
              </div>
              <div>
                <dt>副手魔力水晶回復</dt>
                <dd>{{ selectedHostile.manaRestore }} 點（魔力球）</dd>
              </div>
              <div>
                <dt>戰利品掉落</dt>
                <dd>{{ selectedHostile.isMimic ? '2 倍金幣與 5 倍經驗' : '金幣與經驗' }}</dd>
              </div>
              <div class="cr-cat-dl-full">
                <dt>機制說明</dt>
                <dd v-if="selectedHostile.isMimic">
                  普通層清完怪物後，出口生成的第二個寶箱有 25% 機率是寶箱怪。打倒後會噴出 2 倍金幣與 5 倍經驗，並回復副手魔力水晶 19.2 點。
                </dd>
                <dd v-else>
                  須全數擊倒當層敵人，出口與攀爬傳送陣才會開啟；該層剩餘 3 隻以內時會發紅光標示，打倒後會倒在原地直到換層。普通層最後一隻怪有 30% 機率掉落稀有迷宮鑰匙。
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </template>

      <!-- Boss 生物詳情 -->
      <template v-else-if="kind === 'boss' && selectedBoss">
        <div class="cr-cat-modal-head">
          <div class="cr-cat-modal-showcase cr-lab-boss-showcase">
            <img :src="withBase(selectedBoss.modelImage)" :alt="selectedBoss.name" />
          </div>

          <div class="cr-cat-modal-title-group">
            <div class="cr-cat-modal-badges">
              <span class="cr-cat-badge cr-lab-badge" :class="selectedBoss.isFinalBoss ? 'is-final' : 'is-boss'">
                {{ selectedBoss.isFinalBoss ? '最終關主' : '區域精英' }}
              </span>
              <span class="cr-cat-badge is-neutral">第 {{ selectedBoss.floor }} 層</span>
              <span class="cr-cat-badge is-neutral">回魔 {{ selectedBoss.manaRestore }} 點</span>
            </div>

            <dl class="cr-cat-dl">
              <div>
                <dt>鎮守區域</dt>
                <dd>{{ selectedBoss.zone }}</dd>
              </div>
              <div>
                <dt>鎮守樓層</dt>
                <dd>第 {{ selectedBoss.floor }} 層（精英層）</dd>
              </div>
              <div>
                <dt>副手魔力水晶回復</dt>
                <dd>{{ selectedBoss.manaRestore }} 點（魔力球）</dd>
              </div>
              <div>
                <dt>擊倒獎勵</dt>
                <dd>同級迷宮鑰匙＋傳說品質魔法裝備 1 件</dd>
              </div>
              <div class="cr-cat-dl-full">
                <dt>喚醒與流程</dt>
                <dd>
                  平時沉睡於精英層大廳中，被打、有人走近或聽到太大的聲響就會醒來（名稱會依遊戲語言顯示於身上與血條）。擊倒後出現寶庫寶箱與撤離陣{{
                    selectedBoss.isFinalBoss ? '（本層為最終層，僅出現撤離陣，打倒即通關）' : '、攀爬傳送陣'
                  }}。
                </dd>
              </div>
              <div v-if="selectedBoss.specialNote" class="cr-cat-dl-full">
                <dt>特殊招式提醒</dt>
                <dd>{{ selectedBoss.specialNote }}</dd>
              </div>
            </dl>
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
  LABYRINTH_BOSS_CREATURES,
  LABYRINTH_FRIENDLY_CREATURES,
  LABYRINTH_HOSTILE_MOBS,
  LABYRINTH_ZONES,
  type LabyrinthBossCreature,
  type LabyrinthFriendlyCreature,
  type LabyrinthFriendlyTier,
  type LabyrinthHostileMob,
  type LabyrinthZoneId
} from '../data/labyrinthCreatureData'

const props = defineProps<{
  kind: 'friendly' | 'hostile' | 'boss'
}>()

type ZoneFilter = 'all' | LabyrinthZoneId | 'mimic'
type TierFilter = 'all' | LabyrinthFriendlyTier

const TIER_OPTIONS: readonly { label: string; value: TierFilter }[] = [
  { label: '全部', value: 'all' },
  { label: '一般', value: 'common' },
  { label: '稀有', value: 'rare' },
  { label: '傳說', value: 'legendary' },
  { label: '神話', value: 'mythic' }
]

const TIER_LABELS: Record<LabyrinthFriendlyTier, string> = {
  common: '一般',
  rare: '稀有',
  legendary: '傳說',
  mythic: '神話'
}

const searchQuery = ref('')
const activeZone = ref<ZoneFilter>('all')
const activeTier = ref<TierFilter>('all')
const showShinyGrid = ref(false)
const selectedKey = ref<string | null>(null)
const modalShowShiny = ref(false)

const zoneOptions = computed(() => {
  const base: { label: string; sub?: string; value: ZoneFilter }[] = [
    { label: '全部', value: 'all' },
    ...LABYRINTH_ZONES.map((z) => ({
      label: z.name,
      sub: z.floorRange.replace(/^第\s*/, ''),
      value: z.id as ZoneFilter
    }))
  ]
  if (props.kind === 'hostile') {
    base.push({ label: '全區出口', sub: '寶箱怪', value: 'mimic' })
  }
  return base
})

const searchPlaceholder = computed(() => {
  if (props.kind === 'friendly') return '搜尋奇幻生物名稱或英文 ID…'
  if (props.kind === 'hostile') return '搜尋敵對生物名稱或英文 ID…'
  return '搜尋精英名稱、區域或英文 ID…'
})

const searchAriaLabel = computed(() => {
  if (props.kind === 'friendly') return '搜尋迷宮遠征奇幻生物'
  if (props.kind === 'hostile') return '搜尋迷宮遠征敵對生物'
  return '搜尋迷宮遠征 Boss 生物'
})

const totalCount = computed(() => {
  if (props.kind === 'friendly') return LABYRINTH_FRIENDLY_CREATURES.length
  if (props.kind === 'hostile') return LABYRINTH_HOSTILE_MOBS.length
  return LABYRINTH_BOSS_CREATURES.length
})

const hasActiveFilter = computed(
  () =>
    searchQuery.value.trim() !== '' ||
    activeZone.value !== 'all' ||
    (props.kind === 'friendly' && activeTier.value !== 'all')
)

const filteredFriendly = computed(() => {
  if (props.kind !== 'friendly') return []
  const q = searchQuery.value.trim().toLowerCase()
  return LABYRINTH_FRIENDLY_CREATURES.filter((item) => {
    if (activeZone.value !== 'all' && item.zoneId !== activeZone.value) return false
    if (activeTier.value !== 'all' && item.tier !== activeTier.value) return false
    if (q) {
      const hay = `${item.name} ${item.shinyName} ${item.zone} ${item.key}`.toLowerCase()
      if (!hay.includes(q)) return false
    }
    return true
  })
})

const filteredHostile = computed(() => {
  if (props.kind !== 'hostile') return []
  const q = searchQuery.value.trim().toLowerCase()
  return LABYRINTH_HOSTILE_MOBS.filter((mob) => {
    if (activeZone.value === 'mimic') {
      if (!mob.isMimic) return false
    } else if (activeZone.value !== 'all' && mob.zoneId !== activeZone.value) {
      return false
    }
    if (q) {
      const hay = `${mob.name} ${mob.zone} ${mob.key}`.toLowerCase()
      if (!hay.includes(q)) return false
    }
    return true
  })
})

const filteredBosses = computed(() => {
  if (props.kind !== 'boss') return []
  const q = searchQuery.value.trim().toLowerCase()
  return LABYRINTH_BOSS_CREATURES.filter((boss) => {
    if (activeZone.value !== 'all' && boss.zoneId !== activeZone.value) return false
    if (q) {
      const hay = `${boss.name} ${boss.zone} 第${boss.floor}層 ${boss.key}`.toLowerCase()
      if (!hay.includes(q)) return false
    }
    return true
  })
})

const currentKeys = computed<string[]>(() => {
  if (props.kind === 'friendly') return filteredFriendly.value.map((i) => i.key)
  if (props.kind === 'hostile') return filteredHostile.value.map((i) => i.key)
  return filteredBosses.value.map((i) => i.key)
})

const currentFilteredCount = computed(() => currentKeys.value.length)

const selectedIndex = computed(() => {
  if (!selectedKey.value) return -1
  return currentKeys.value.indexOf(selectedKey.value)
})

const selectedFriendly = computed<LabyrinthFriendlyCreature | null>(() => {
  if (props.kind !== 'friendly' || selectedIndex.value < 0) return null
  return filteredFriendly.value[selectedIndex.value] ?? null
})

const selectedHostile = computed<LabyrinthHostileMob | null>(() => {
  if (props.kind !== 'hostile' || selectedIndex.value < 0) return null
  return filteredHostile.value[selectedIndex.value] ?? null
})

const selectedBoss = computed<LabyrinthBossCreature | null>(() => {
  if (props.kind !== 'boss' || selectedIndex.value < 0) return null
  return filteredBosses.value[selectedIndex.value] ?? null
})

const activeModal = computed(() => {
  if (props.kind === 'friendly' && selectedFriendly.value) {
    return {
      title: modalShowShiny.value ? selectedFriendly.value.shinyName : selectedFriendly.value.name,
      idText: `creatures.infinite_labyrinth.${selectedFriendly.value.key}`,
      total: filteredFriendly.value.length,
      prevLabel: '← 上一隻',
      nextLabel: '下一隻 →'
    }
  }
  if (props.kind === 'hostile' && selectedHostile.value) {
    return {
      title: selectedHostile.value.name,
      idText: `entities.infinite_labyrinth.${selectedHostile.value.key}`,
      total: filteredHostile.value.length,
      prevLabel: '← 上一隻',
      nextLabel: '下一隻 →'
    }
  }
  if (props.kind === 'boss' && selectedBoss.value) {
    return {
      title: selectedBoss.value.name,
      idText: `entities.infinite_labyrinth.${selectedBoss.value.key}`,
      total: filteredBosses.value.length,
      prevLabel: '← 上一位',
      nextLabel: '下一位 →'
    }
  }
  return null
})

function resetFilters() {
  searchQuery.value = ''
  activeZone.value = 'all'
  activeTier.value = 'all'
}

function openFriendlyModal(item: LabyrinthFriendlyCreature) {
  selectedKey.value = item.key
  modalShowShiny.value = showShinyGrid.value
}

function openKeyModal(key: string) {
  selectedKey.value = key
}

function closeModal() {
  selectedKey.value = null
}

function stepModal(delta: number) {
  const keys = currentKeys.value
  if (keys.length <= 1 || selectedIndex.value < 0) return
  const nextIdx = (selectedIndex.value + delta + keys.length) % keys.length
  selectedKey.value = keys[nextIdx]
}
</script>

<style scoped>
.cr-lab-search-box {
  flex: 1 1 220px;
  max-width: 340px;
}

.cr-lab-variant-toggle {
  display: inline-flex;
  padding: 2px;
  border-radius: 8px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
}

.cr-lab-toggle-btn {
  padding: 3px 10px;
  border: none;
  border-radius: 6px;
  background: transparent;
  color: var(--vp-c-text-2);
  font-size: 0.8rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.15s;
}

.cr-lab-toggle-btn.is-active {
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
  font-weight: 600;
}

.cr-lab-toggle-btn.is-shiny.is-active {
  background: rgba(245, 158, 11, 0.18);
  color: #b45309;
}

.dark .cr-lab-toggle-btn.is-shiny.is-active {
  color: #fcd34d;
}

.cr-lab-pill {
  align-items: baseline;
  gap: 5px;
}

.cr-lab-pill-sub {
  font-size: 0.72rem;
  opacity: 0.75;
}

.cr-lab-pill.is-active .cr-lab-pill-sub {
  opacity: 0.9;
}

.cr-lab-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
  gap: 10px;
}

.cr-lab-boss-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(210px, 1fr));
  gap: 14px;
}

.cr-lab-card {
  padding: 28px 10px 12px;
}

.cr-lab-card.is-shiny-card {
  border-color: rgba(245, 158, 11, 0.45);
}

.cr-lab-card.is-mimic-card {
  border-color: rgba(234, 88, 12, 0.45);
}

.cr-lab-card.is-final-boss {
  border-color: rgba(168, 85, 247, 0.55);
}

.cr-lab-boss-card {
  padding: 32px 14px 14px;
}

.cr-lab-badge.is-tier-common {
  background: rgba(100, 116, 139, 0.14);
  color: #475569;
}
.cr-lab-badge.is-tier-rare {
  background: rgba(59, 130, 246, 0.16);
  color: #2563eb;
}
.cr-lab-badge.is-tier-legendary {
  background: rgba(168, 85, 247, 0.16);
  color: #7c3aed;
}
.cr-lab-badge.is-tier-mythic {
  background: rgba(217, 119, 6, 0.2);
  color: #b45309;
}

.dark .cr-lab-badge.is-tier-common { color: #cbd5e1; }
.dark .cr-lab-badge.is-tier-rare { color: #93c5fd; }
.dark .cr-lab-badge.is-tier-legendary { color: #c4b5fd; }
.dark .cr-lab-badge.is-tier-mythic { color: #fbbf24; }

.cr-lab-badge.is-shiny {
  background: rgba(245, 158, 11, 0.18);
  color: #b45309;
}
.dark .cr-lab-badge.is-shiny { color: #fcd34d; }

.cr-lab-badge.is-hostile {
  background: rgba(239, 68, 68, 0.15);
  color: #dc2626;
}
.dark .cr-lab-badge.is-hostile { color: #fca5a5; }

.cr-lab-badge.is-special {
  background: rgba(234, 88, 12, 0.16);
  color: #c2410c;
}
.dark .cr-lab-badge.is-special { color: #fdba74; }

.cr-lab-badge.is-boss {
  background: rgba(220, 38, 38, 0.16);
  color: #b91c1c;
}
.dark .cr-lab-badge.is-boss { color: #fca5a5; }

.cr-lab-badge.is-final {
  background: rgba(147, 51, 234, 0.18);
  color: #7e22ce;
}
.dark .cr-lab-badge.is-final { color: #d8b4fe; }

.cr-lab-boss-img-wrap {
  width: 100%;
  height: 164px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 8px;
}

.cr-lab-boss-img-wrap img {
  max-width: 100%;
  max-height: 100%;
  width: auto;
  height: auto;
  object-fit: contain;
  display: block;
}

.cr-lab-modal-showcase-col {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin: 0 auto;
  flex-shrink: 0;
}

.cr-cat-modal-showcase.is-shiny-box {
  border-color: rgba(245, 158, 11, 0.55);
}

.cr-lab-boss-showcase {
  width: 240px;
  height: 240px;
}

.cr-lab-modal-variant-bar {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 8px;
  width: 220px;
}

.cr-lab-variant-thumb {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 5px 8px;
  border-radius: 8px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-2);
  font-size: 0.78rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.15s;
}

.cr-lab-variant-thumb img {
  width: 28px;
  height: 28px;
  object-fit: contain;
}

.cr-lab-variant-thumb.is-active {
  border-color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
  font-weight: 600;
}

.cr-lab-variant-thumb.is-shiny.is-active {
  border-color: #d97706;
  background: rgba(245, 158, 11, 0.16);
  color: #b45309;
}

.dark .cr-lab-variant-thumb.is-shiny.is-active {
  color: #fcd34d;
}

@media (max-width: 560px) {
  .cr-lab-grid {
    grid-template-columns: repeat(auto-fill, minmax(128px, 1fr));
  }
  .cr-lab-boss-grid {
    grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
  }
  .cr-lab-boss-showcase {
    width: 160px;
    height: 160px;
  }
  .cr-lab-modal-variant-bar {
    width: 160px;
  }
}
</style>
