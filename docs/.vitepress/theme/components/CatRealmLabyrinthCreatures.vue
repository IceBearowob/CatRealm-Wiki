<template>
  <div class="cr-lab-wrap">
    <!-- 搜尋與篩選工具列 -->
    <div class="cr-lab-toolbar">
      <div class="cr-lab-top-row">
        <div class="cr-lab-search-box">
          <input
            v-model="searchQuery"
            type="text"
            class="cr-lab-search-input"
            :placeholder="searchPlaceholder"
            :aria-label="searchAriaLabel"
          />
          <button
            v-if="searchQuery"
            type="button"
            class="cr-lab-clear-btn"
            aria-label="清除搜尋"
            @click="searchQuery = ''"
          >
            ✕
          </button>
        </div>

        <div class="cr-lab-status">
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

          <span class="cr-lab-count">
            顯示 <strong>{{ currentFilteredCount }}</strong> / {{ totalCount }} 種
          </span>
          <button
            v-if="hasActiveFilter"
            type="button"
            class="cr-lab-reset-btn"
            @click="resetFilters"
          >
            清除篩選
          </button>
        </div>
      </div>

      <div class="cr-lab-filter-rows">
        <div class="cr-lab-filter-row" role="group" aria-label="區域篩選">
          <span class="cr-lab-filter-label">區域</span>
          <button
            v-for="opt in zoneOptions"
            :key="opt.value"
            type="button"
            class="cr-lab-pill"
            :class="{ 'is-active': activeZone === opt.value }"
            @click="activeZone = opt.value"
          >
            <span>{{ opt.label }}</span>
            <span v-if="opt.sub" class="cr-lab-pill-sub">{{ opt.sub }}</span>
          </button>
        </div>

        <div v-if="kind === 'friendly'" class="cr-lab-filter-row" role="group" aria-label="稀有度篩選">
          <span class="cr-lab-filter-label">稀有</span>
          <button
            v-for="opt in TIER_OPTIONS"
            :key="opt.value"
            type="button"
            class="cr-lab-pill"
            :class="{ 'is-active': activeTier === opt.value }"
            @click="activeTier = opt.value"
          >
            {{ opt.label }}
          </button>
        </div>
      </div>
    </div>

    <!-- 空結果 -->
    <div v-if="currentFilteredCount === 0" class="cr-lab-empty">
      <div class="cr-lab-empty-title">找不到符合條件的生物</div>
      <div class="cr-lab-empty-desc">請試著放寬篩選條件或變更關鍵字。</div>
      <button type="button" class="cr-lab-reset-btn" @click="resetFilters">清除篩選</button>
    </div>

    <!-- 1. 友好生物（奇幻生物）卡片網格 -->
    <div v-else-if="kind === 'friendly'" class="cr-lab-grid">
      <button
        v-for="item in filteredFriendly"
        :key="item.key"
        type="button"
        class="cr-lab-card"
        :class="{ 'is-shiny-card': showShinyGrid }"
        @click="openFriendlyModal(item)"
      >
        <div class="cr-lab-card-badges">
          <span class="cr-lab-badge" :class="`is-tier-${item.tier}`">
            {{ TIER_LABELS[item.tier] }}
          </span>
          <span v-if="showShinyGrid" class="cr-lab-badge is-shiny">✦ 異色</span>
          <span v-else-if="item.canTeleport" class="cr-lab-badge is-neutral">會瞬移</span>
        </div>

        <div class="cr-lab-card-img-wrap">
          <img
            :src="withBase(showShinyGrid ? item.shinyModelImage : item.modelImage)"
            :alt="showShinyGrid ? item.shinyName : item.name"
            loading="lazy"
            decoding="async"
          />
        </div>

        <div class="cr-lab-card-name">{{ showShinyGrid ? item.shinyName : item.name }}</div>
        <div class="cr-lab-card-meta">{{ item.zone }}・{{ item.floorRange }}</div>
      </button>
    </div>

    <!-- 2. 敵對生物卡片網格 -->
    <div v-else-if="kind === 'hostile'" class="cr-lab-grid">
      <button
        v-for="mob in filteredHostile"
        :key="mob.key"
        type="button"
        class="cr-lab-card"
        :class="{ 'is-mimic-card': mob.isMimic }"
        @click="openKeyModal(mob.key)"
      >
        <div class="cr-lab-card-badges">
          <span v-if="mob.isMimic" class="cr-lab-badge is-special">特殊・出口 25%</span>
          <span v-else class="cr-lab-badge is-neutral">{{ mob.floors }}</span>
        </div>

        <div class="cr-lab-card-img-wrap">
          <img
            :src="withBase(mob.modelImage)"
            :alt="mob.name"
            loading="lazy"
            decoding="async"
          />
        </div>

        <div class="cr-lab-card-name">{{ mob.name }}</div>
        <div class="cr-lab-card-meta">{{ mob.zone }}</div>
      </button>
    </div>

    <!-- 3. Boss 生物（區域精英）卡片網格 -->
    <div v-else class="cr-lab-boss-grid">
      <button
        v-for="boss in filteredBosses"
        :key="boss.key"
        type="button"
        class="cr-lab-card cr-lab-boss-card"
        :class="{ 'is-final-boss': boss.isFinalBoss }"
        @click="openKeyModal(boss.key)"
      >
        <div class="cr-lab-card-badges">
          <span class="cr-lab-badge" :class="boss.isFinalBoss ? 'is-final' : 'is-boss'">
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

        <div class="cr-lab-card-name">{{ boss.name }}</div>
        <div class="cr-lab-card-meta">{{ boss.zone }}</div>
      </button>
    </div>

    <!-- 詳情彈窗：友好生物 -->
    <Teleport v-if="kind === 'friendly' && selectedFriendly" to="body">
      <div
        class="cr-lab-modal-backdrop"
        role="dialog"
        aria-modal="true"
        :aria-label="modalShowShiny ? selectedFriendly.shinyName : selectedFriendly.name"
        @click.self="closeModal"
      >
        <div class="cr-lab-modal">
          <div class="cr-lab-modal-header">
            <div class="cr-lab-modal-header-text">
              <div class="cr-lab-modal-title">
                {{ modalShowShiny ? selectedFriendly.shinyName : selectedFriendly.name }}
              </div>
              <code class="cr-lab-modal-id">creatures.infinite_labyrinth.{{ selectedFriendly.key }}</code>
            </div>
            <button type="button" class="cr-lab-modal-close" aria-label="關閉視窗" @click="closeModal">
              ✕
            </button>
          </div>

          <div ref="modalBodyRef" class="cr-lab-modal-body">
            <div class="cr-lab-modal-head">
              <div class="cr-lab-modal-showcase-col">
                <div class="cr-lab-modal-showcase" :class="{ 'is-shiny-box': modalShowShiny }">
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

              <div class="cr-lab-modal-title-group">
                <div class="cr-lab-modal-badges">
                  <span class="cr-lab-badge" :class="`is-tier-${selectedFriendly.tier}`">
                    {{ TIER_LABELS[selectedFriendly.tier] }}
                  </span>
                  <span v-if="modalShowShiny" class="cr-lab-badge is-shiny">✦ 異色外觀</span>
                  <span v-else class="cr-lab-badge is-neutral">一般外觀</span>
                  <span class="cr-lab-badge is-neutral">
                    {{ selectedFriendly.canTeleport ? '會逃跑・會瞬移' : '會逃跑' }}
                  </span>
                </div>

                <dl class="cr-lab-dl">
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
                  <div class="cr-lab-dl-full">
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

            <div class="cr-lab-drops-section">
              <div class="cr-lab-drops-title">對應捕捉瓶</div>
              <div class="cr-lab-drop-card">
                <img
                  :src="withBase(selectedFriendly.bottleIcon)"
                  :alt="`瓶裝${TIER_LABELS[selectedFriendly.tier]}奇幻生物`"
                  class="cr-lab-pixel-icon"
                />
                <div class="cr-lab-drop-info">
                  <div class="cr-lab-drop-name">
                    瓶裝{{ modalShowShiny ? selectedFriendly.shinyName : selectedFriendly.name }}
                  </div>
                  <div class="cr-lab-drop-desc">
                    持空捕捉瓶對牠按使用鍵裝入；若空瓶是自帶進場，捕捉後撤離失敗會變回空瓶。
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="cr-lab-modal-nav">
            <button
              type="button"
              class="cr-lab-nav-btn"
              :disabled="filteredFriendly.length <= 1"
              @click="stepModal(-1)"
            >
              ← 上一隻
            </button>
            <span class="cr-lab-nav-index">
              {{ selectedIndex + 1 }} / {{ filteredFriendly.length }}
            </span>
            <button
              type="button"
              class="cr-lab-nav-btn"
              :disabled="filteredFriendly.length <= 1"
              @click="stepModal(1)"
            >
              下一隻 →
            </button>
          </div>
        </div>
      </div>
    </Teleport>

    <!-- 詳情彈窗：敵對生物 -->
    <Teleport v-if="kind === 'hostile' && selectedHostile" to="body">
      <div
        class="cr-lab-modal-backdrop"
        role="dialog"
        aria-modal="true"
        :aria-label="selectedHostile.name"
        @click.self="closeModal"
      >
        <div class="cr-lab-modal">
          <div class="cr-lab-modal-header">
            <div class="cr-lab-modal-header-text">
              <div class="cr-lab-modal-title">{{ selectedHostile.name }}</div>
              <code class="cr-lab-modal-id">entities.infinite_labyrinth.{{ selectedHostile.key }}</code>
            </div>
            <button type="button" class="cr-lab-modal-close" aria-label="關閉視窗" @click="closeModal">
              ✕
            </button>
          </div>

          <div ref="modalBodyRef" class="cr-lab-modal-body">
            <div class="cr-lab-modal-head">
              <div class="cr-lab-modal-showcase">
                <img :src="withBase(selectedHostile.modelImage)" :alt="selectedHostile.name" />
              </div>

              <div class="cr-lab-modal-title-group">
                <div class="cr-lab-modal-badges">
                  <span v-if="selectedHostile.isMimic" class="cr-lab-badge is-special">特殊敵人</span>
                  <span v-else class="cr-lab-badge is-hostile">區域一般怪物</span>
                  <span class="cr-lab-badge is-neutral">回魔 {{ selectedHostile.manaRestore }} 點</span>
                </div>

                <dl class="cr-lab-dl">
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
                  <div class="cr-lab-dl-full">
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
          </div>

          <div class="cr-lab-modal-nav">
            <button
              type="button"
              class="cr-lab-nav-btn"
              :disabled="filteredHostile.length <= 1"
              @click="stepModal(-1)"
            >
              ← 上一隻
            </button>
            <span class="cr-lab-nav-index">
              {{ selectedIndex + 1 }} / {{ filteredHostile.length }}
            </span>
            <button
              type="button"
              class="cr-lab-nav-btn"
              :disabled="filteredHostile.length <= 1"
              @click="stepModal(1)"
            >
              下一隻 →
            </button>
          </div>
        </div>
      </div>
    </Teleport>

    <!-- 詳情彈窗：Boss 生物 -->
    <Teleport v-if="kind === 'boss' && selectedBoss" to="body">
      <div
        class="cr-lab-modal-backdrop"
        role="dialog"
        aria-modal="true"
        :aria-label="selectedBoss.name"
        @click.self="closeModal"
      >
        <div class="cr-lab-modal">
          <div class="cr-lab-modal-header">
            <div class="cr-lab-modal-header-text">
              <div class="cr-lab-modal-title">{{ selectedBoss.name }}</div>
              <code class="cr-lab-modal-id">entities.infinite_labyrinth.{{ selectedBoss.key }}</code>
            </div>
            <button type="button" class="cr-lab-modal-close" aria-label="關閉視窗" @click="closeModal">
              ✕
            </button>
          </div>

          <div ref="modalBodyRef" class="cr-lab-modal-body">
            <div class="cr-lab-modal-head">
              <div class="cr-lab-modal-showcase cr-lab-boss-showcase">
                <img :src="withBase(selectedBoss.modelImage)" :alt="selectedBoss.name" />
              </div>

              <div class="cr-lab-modal-title-group">
                <div class="cr-lab-modal-badges">
                  <span class="cr-lab-badge" :class="selectedBoss.isFinalBoss ? 'is-final' : 'is-boss'">
                    {{ selectedBoss.isFinalBoss ? '最終關主' : '區域精英' }}
                  </span>
                  <span class="cr-lab-badge is-neutral">第 {{ selectedBoss.floor }} 層</span>
                  <span class="cr-lab-badge is-neutral">回魔 {{ selectedBoss.manaRestore }} 點</span>
                </div>

                <dl class="cr-lab-dl">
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
                  <div class="cr-lab-dl-full">
                    <dt>喚醒與流程</dt>
                    <dd>
                      平時沉睡於精英層大廳中，被打、有人走近或聽到太大的聲響就會醒來（名稱會依遊戲語言顯示於身上與血條）。擊倒後出現寶庫寶箱與撤離陣{{
                        selectedBoss.isFinalBoss ? '（本層為最終層，僅出現撤離陣，打倒即通關）' : '、攀爬傳送陣'
                      }}。
                    </dd>
                  </div>
                  <div v-if="selectedBoss.specialNote" class="cr-lab-dl-full">
                    <dt>特殊招式提醒</dt>
                    <dd>{{ selectedBoss.specialNote }}</dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>

          <div class="cr-lab-modal-nav">
            <button
              type="button"
              class="cr-lab-nav-btn"
              :disabled="filteredBosses.length <= 1"
              @click="stepModal(-1)"
            >
              ← 上一位
            </button>
            <span class="cr-lab-nav-index">
              {{ selectedIndex + 1 }} / {{ filteredBosses.length }}
            </span>
            <button
              type="button"
              class="cr-lab-nav-btn"
              :disabled="filteredBosses.length <= 1"
              @click="stepModal(1)"
            >
              下一位 →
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

const modalBodyRef = ref<HTMLElement | null>(null)
const isModalOpen = computed(() =>
  Boolean(selectedFriendly.value || selectedHostile.value || selectedBoss.value)
)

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

function handleKeydown(e: KeyboardEvent) {
  if (!selectedKey.value) return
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
.cr-lab-wrap {
  margin: 16px 0 24px;
}

.cr-lab-toolbar {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 14px 16px;
  border-radius: 10px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  margin-bottom: 16px;
}

.cr-lab-top-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.cr-lab-search-box {
  position: relative;
  flex: 1 1 220px;
  max-width: 340px;
}

.cr-lab-search-input {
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

.cr-lab-search-input:focus {
  border-color: var(--vp-c-brand-1);
}

.cr-lab-clear-btn {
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

.cr-lab-status {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  font-size: 0.88rem;
  color: var(--vp-c-text-2);
}

.cr-lab-count strong {
  color: var(--vp-c-text-1);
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

.cr-lab-reset-btn {
  padding: 4px 10px;
  border-radius: 6px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  font-size: 0.82rem;
  cursor: pointer;
  transition: border-color 0.15s, color 0.15s;
}

.cr-lab-reset-btn:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

.cr-lab-filter-rows {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.cr-lab-filter-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
}

.cr-lab-filter-label {
  width: 34px;
  flex-shrink: 0;
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--vp-c-text-2);
}

.cr-lab-pill {
  display: inline-flex;
  align-items: baseline;
  gap: 5px;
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

.cr-lab-pill-sub {
  font-size: 0.72rem;
  opacity: 0.75;
}

.cr-lab-pill.is-active .cr-lab-pill-sub {
  opacity: 0.9;
}

.cr-lab-pill:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-text-1);
}

.cr-lab-pill.is-active {
  border-color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
  font-weight: 600;
}

.cr-lab-empty {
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

.cr-lab-empty-title {
  font-size: 1rem;
  font-weight: 600;
  color: var(--vp-c-text-1);
}

.cr-lab-empty-desc {
  font-size: 0.88rem;
  color: var(--vp-c-text-2);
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
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 28px 10px 12px;
  border-radius: 8px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  color: inherit;
  text-align: center;
  cursor: pointer;
  transition: border-color 0.18s, transform 0.18s, box-shadow 0.18s;
}

.cr-lab-card:hover {
  border-color: var(--vp-c-brand-1);
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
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

.cr-lab-card-badges {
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

.cr-lab-badge {
  display: inline-flex;
  align-items: center;
  padding: 1px 6px;
  border-radius: 4px;
  font-size: 0.7rem;
  font-weight: 600;
  line-height: 1.4;
  border: 1px solid transparent;
}

.cr-lab-badge.is-neutral {
  background: var(--vp-c-bg-elv);
  border-color: var(--vp-c-divider);
  color: var(--vp-c-text-2);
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

.cr-lab-card-img-wrap {
  width: 100%;
  height: 112px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 6px;
}

.cr-lab-boss-img-wrap {
  width: 100%;
  height: 164px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 8px;
}

.cr-lab-card-img-wrap img,
.cr-lab-boss-img-wrap img {
  max-width: 100%;
  max-height: 100%;
  width: auto;
  height: auto;
  object-fit: contain;
  display: block;
}

.cr-lab-card-name {
  font-size: 0.92rem;
  font-weight: 600;
  color: var(--vp-c-text-1);
  line-height: 1.3;
}

.cr-lab-card-meta {
  font-size: 0.75rem;
  color: var(--vp-c-text-2);
  margin-top: 2px;
}

/* 詳情彈窗 */
.cr-lab-modal-backdrop {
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

.cr-lab-modal {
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

.cr-lab-modal-header {
  flex-shrink: 0;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  padding: 14px 16px 12px 20px;
  border-bottom: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
}

.cr-lab-modal-header-text {
  min-width: 0;
  flex: 1 1 auto;
}

.cr-lab-modal-close {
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

.cr-lab-modal-close:hover {
  color: var(--vp-c-text-1);
  border-color: var(--vp-c-brand-1);
}

.cr-lab-modal-body {
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
  overscroll-behavior: contain;
  padding: 16px 20px;
}

.cr-lab-modal-head {
  display: flex;
  flex-wrap: wrap;
  gap: 18px;
  align-items: flex-start;
}

.cr-lab-modal-showcase-col {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin: 0 auto;
  flex-shrink: 0;
}

.cr-lab-modal-showcase {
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

.cr-lab-modal-showcase.is-shiny-box {
  border-color: rgba(245, 158, 11, 0.55);
}

.cr-lab-boss-showcase {
  width: 240px;
  height: 240px;
}

.cr-lab-modal-showcase img {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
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

.cr-lab-modal-title-group {
  flex: 1 1 260px;
  min-width: 0;
}

.cr-lab-modal-title {
  font-size: 1.3rem;
  font-weight: 700;
  line-height: 1.3;
  color: var(--vp-c-text-1);
  word-break: break-word;
}

.cr-lab-modal-id {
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

.cr-lab-modal-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.cr-lab-dl {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px 14px;
  margin: 14px 0 0;
  padding: 0;
}

.cr-lab-dl > div {
  margin: 0;
}

.cr-lab-dl-full {
  grid-column: 1 / -1;
}

.cr-lab-dl dt {
  font-size: 0.74rem;
  color: var(--vp-c-text-2);
  margin: 0;
}

.cr-lab-dl dd {
  font-size: 0.88rem;
  font-weight: 500;
  color: var(--vp-c-text-1);
  margin: 2px 0 0;
  line-height: 1.5;
}

.cr-lab-drops-section {
  margin-top: 18px;
  padding-top: 14px;
  border-top: 1px solid var(--vp-c-divider);
}

.cr-lab-drops-title {
  font-size: 0.88rem;
  font-weight: 700;
  color: var(--vp-c-text-1);
  margin-bottom: 10px;
}

.cr-lab-drop-card {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 12px;
  border-radius: 8px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
}

.cr-lab-pixel-icon {
  width: 40px;
  height: 40px;
  flex-shrink: 0;
  image-rendering: pixelated;
  object-fit: contain;
}

.cr-lab-drop-info {
  min-width: 0;
}

.cr-lab-drop-name {
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--vp-c-text-1);
}

.cr-lab-drop-desc {
  font-size: 0.76rem;
  line-height: 1.45;
  color: var(--vp-c-text-2);
  margin-top: 2px;
}

.cr-lab-modal-nav {
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 12px 20px;
  border-top: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
}

.cr-lab-nav-btn {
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

.cr-lab-nav-btn:hover:not(:disabled) {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

.cr-lab-nav-btn:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.cr-lab-nav-index {
  font-size: 0.82rem;
  color: var(--vp-c-text-2);
}

@media (max-width: 560px) {
  .cr-lab-grid {
    grid-template-columns: repeat(auto-fill, minmax(128px, 1fr));
  }
  .cr-lab-boss-grid {
    grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
  }
  .cr-lab-modal-backdrop {
    padding:
      max(10px, env(safe-area-inset-top))
      max(10px, env(safe-area-inset-right))
      max(10px, env(safe-area-inset-bottom))
      max(10px, env(safe-area-inset-left));
  }
  .cr-lab-modal {
    max-height: calc(100vh - 20px);
    max-height: min(100%, calc(100dvh - 20px));
  }
  .cr-lab-modal-header {
    padding: 12px 12px 10px 14px;
  }
  .cr-lab-modal-title {
    font-size: 1.15rem;
  }
  .cr-lab-modal-body {
    padding: 14px;
  }
  .cr-lab-modal-head {
    gap: 12px;
  }
  .cr-lab-modal-showcase,
  .cr-lab-boss-showcase {
    width: 160px;
    height: 160px;
  }
  .cr-lab-modal-variant-bar {
    width: 160px;
  }
  .cr-lab-modal-nav {
    padding: 10px 14px;
  }
}
</style>
