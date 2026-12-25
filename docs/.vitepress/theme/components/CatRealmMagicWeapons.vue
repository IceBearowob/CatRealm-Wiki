<template>
  <div class="cr-mw-wrap">
    <!-- 搜尋與篩選工具列 -->
    <div class="cr-mw-toolbar">
      <div class="cr-mw-top-row">
        <div class="cr-mw-search-box">
          <input
            v-model="searchQuery"
            type="text"
            class="cr-mw-search-input"
            placeholder="搜尋武器名稱、招式名稱、效果或英文 ID…"
            aria-label="搜尋魔法武器"
          />
          <button
            v-if="searchQuery"
            type="button"
            class="cr-mw-clear-btn"
            aria-label="清除搜尋"
            @click="searchQuery = ''"
          >
            ✕
          </button>
        </div>

        <div class="cr-mw-status">
          <span class="cr-mw-count">
            顯示 <strong>{{ filteredWeapons.length }}</strong> / {{ MAGIC_WEAPONS.length }} 把（<strong>{{ filteredSkillCount }}</strong> 招）
          </span>
          <button
            v-if="hasActiveFilter"
            type="button"
            class="cr-mw-reset-btn"
            @click="resetFilters"
          >
            清除篩選
          </button>
        </div>
      </div>

      <div class="cr-mw-filter-rows">
        <div class="cr-mw-filter-row" role="group" aria-label="屬性篩選">
          <span class="cr-mw-filter-label">屬性</span>
          <button
            type="button"
            class="cr-mw-pill"
            :class="{ 'is-active': activeGroup === 'all' }"
            @click="activeGroup = 'all'"
          >
            全部
          </button>
          <button
            v-for="el in MAGIC_ELEMENTS"
            :key="el.key"
            type="button"
            class="cr-mw-pill"
            :class="{ 'is-active': activeGroup === el.key }"
            @click="activeGroup = el.key"
          >
            <img :src="withBase(el.icon)" :alt="el.name" class="cr-mw-pill-icon" />
            <span>{{ el.name }}</span>
          </button>
          <button
            type="button"
            class="cr-mw-pill"
            :class="{ 'is-active': activeGroup === 'cross' }"
            @click="activeGroup = 'cross'"
          >
            跨屬性
          </button>
        </div>

        <div class="cr-mw-filter-row" role="group" aria-label="品階篩選">
          <span class="cr-mw-filter-label">品階</span>
          <button
            v-for="opt in RARITY_OPTIONS"
            :key="opt.value"
            type="button"
            class="cr-mw-pill"
            :class="{ 'is-active': activeRarity === opt.value }"
            @click="activeRarity = opt.value"
          >
            {{ opt.label }}
          </button>
        </div>
      </div>
    </div>

    <!-- 空結果 -->
    <div v-if="filteredWeapons.length === 0" class="cr-mw-empty">
      <div class="cr-mw-empty-title">找不到符合條件的魔法武器</div>
      <div class="cr-mw-empty-desc">請試著放寬篩選條件或變更關鍵字。</div>
      <button type="button" class="cr-mw-reset-btn" @click="resetFilters">清除篩選</button>
    </div>

    <!-- 武器卡片清單 -->
    <div v-else class="cr-mw-grid">
      <article
        v-for="weapon in filteredWeapons"
        :key="weapon.key"
        class="cr-mw-card"
        :class="`is-rarity-${weapon.rarity}`"
      >
        <header class="cr-mw-card-head">
          <div class="cr-mw-icon-box">
            <img :src="withBase(weapon.icon)" :alt="weapon.name" class="cr-mw-icon" />
          </div>
          <div class="cr-mw-head-main">
            <div class="cr-mw-title-row">
              <h4 class="cr-mw-name">{{ weapon.name }}</h4>
              <span class="cr-mw-rarity" :class="`is-rarity-${weapon.rarity}`">
                {{ MAGIC_RARITY_LABELS[weapon.rarity] }}
              </span>
            </div>
            <div class="cr-mw-meta-row">
              <code class="cr-mw-key">{{ weapon.key }}</code>
              <span class="cr-mw-elems">
                <span
                  v-for="elKey in weapon.elements"
                  :key="elKey"
                  class="cr-mw-elem-tag"
                >
                  <img
                    :src="withBase(MAGIC_ELEMENT_MAP[elKey].icon)"
                    :alt="MAGIC_ELEMENT_MAP[elKey].name"
                    class="cr-mw-elem-icon"
                  />
                  {{ MAGIC_ELEMENT_MAP[elKey].name }}
                </span>
              </span>
            </div>
          </div>
        </header>

        <ul class="cr-mw-skills">
          <li v-for="skill in weapon.skills" :key="skill.key" class="cr-mw-skill">
            <div class="cr-mw-skill-head">
              <span class="cr-mw-stage" :class="`is-stage-${skill.stage}`">
                {{ MAGIC_STAGE_LABELS[skill.stage] }}
              </span>
              <span class="cr-mw-skill-name">{{ skill.name }}</span>
              <span class="cr-mw-skill-stats">
                <span
                  v-for="(cost, elKey) in skill.costs"
                  :key="elKey"
                  class="cr-mw-cost"
                >
                  <img
                    :src="withBase(MAGIC_ELEMENT_MAP[elKey as MagicElementKey].icon)"
                    :alt="MAGIC_ELEMENT_MAP[elKey as MagicElementKey].name"
                    class="cr-mw-cost-icon"
                  />
                  <span>{{ cost }}</span>
                </span>
                <span class="cr-mw-cd">冷卻 {{ skill.cooldown }}s</span>
              </span>
            </div>
            <p class="cr-mw-skill-desc">{{ skill.description }}</p>
          </li>
        </ul>
      </article>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { withBase } from 'vitepress'
import {
  MAGIC_ELEMENTS,
  MAGIC_ELEMENT_MAP,
  MAGIC_RARITY_LABELS,
  MAGIC_STAGE_LABELS,
  MAGIC_WEAPONS,
  type MagicElementKey,
  type MagicWeaponGroup,
  type MagicWeaponRarity
} from '../data/magicSystemData'

type GroupFilter = 'all' | MagicWeaponGroup
type RarityFilter = 'all' | MagicWeaponRarity

const RARITY_OPTIONS: Array<{ value: RarityFilter; label: string }> = [
  { value: 'all', label: '全部' },
  { value: 'common', label: '一般（1 招）' },
  { value: 'rare', label: '稀有（2 招）' },
  { value: 'legendary', label: '傳說（3 招）' },
  { value: 'mythic', label: '神話（3 招）' }
]

const searchQuery = ref('')
const activeGroup = ref<GroupFilter>('all')
const activeRarity = ref<RarityFilter>('all')

const hasActiveFilter = computed(
  () =>
    searchQuery.value.trim() !== '' ||
    activeGroup.value !== 'all' ||
    activeRarity.value !== 'all'
)

const filteredWeapons = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  return MAGIC_WEAPONS.filter((w) => {
    if (activeGroup.value !== 'all' && w.group !== activeGroup.value) return false
    if (activeRarity.value !== 'all' && w.rarity !== activeRarity.value) return false
    if (!q) return true
    if (
      w.name.toLowerCase().includes(q) ||
      w.enName.toLowerCase().includes(q) ||
      w.key.toLowerCase().includes(q)
    ) {
      return true
    }
    return w.skills.some(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.key.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q)
    )
  })
})

const filteredSkillCount = computed(() =>
  filteredWeapons.value.reduce((sum, w) => sum + w.skills.length, 0)
)

function resetFilters() {
  searchQuery.value = ''
  activeGroup.value = 'all'
  activeRarity.value = 'all'
}
</script>

<style scoped>
.cr-mw-wrap {
  margin: 16px 0 24px;
}

.cr-mw-toolbar {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 14px 16px;
  border-radius: 10px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  margin-bottom: 16px;
}

.cr-mw-top-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.cr-mw-search-box {
  position: relative;
  flex: 1 1 260px;
  max-width: 420px;
}

.cr-mw-search-input {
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

.cr-mw-search-input:focus {
  border-color: var(--vp-c-brand-1);
}

.cr-mw-clear-btn {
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

.cr-mw-status {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 0.88rem;
  color: var(--vp-c-text-2);
}

.cr-mw-count strong {
  color: var(--vp-c-text-1);
}

.cr-mw-reset-btn {
  padding: 4px 10px;
  border-radius: 6px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  font-size: 0.82rem;
  cursor: pointer;
  transition: border-color 0.15s, color 0.15s;
}

.cr-mw-reset-btn:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

.cr-mw-filter-rows {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.cr-mw-filter-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
}

.cr-mw-filter-label {
  width: 34px;
  flex-shrink: 0;
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--vp-c-text-2);
}

.cr-mw-pill {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 3px 10px;
  border-radius: 999px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-2);
  font-size: 0.8rem;
  cursor: pointer;
  transition: border-color 0.15s, color 0.15s, background 0.15s;
}

.cr-mw-pill:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-text-1);
}

.cr-mw-pill.is-active {
  border-color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
  font-weight: 600;
}

.cr-mw-pill-icon {
  width: 14px;
  height: 14px;
  image-rendering: pixelated;
  image-rendering: crisp-edges;
}

.cr-mw-empty {
  padding: 32px 16px;
  text-align: center;
  border-radius: 10px;
  border: 1px dashed var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
}

.cr-mw-empty-title {
  font-weight: 600;
  color: var(--vp-c-text-1);
  margin-bottom: 4px;
}

.cr-mw-empty-desc {
  font-size: 0.86rem;
  color: var(--vp-c-text-2);
  margin-bottom: 12px;
}

.cr-mw-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(460px, 1fr));
  gap: 14px;
}

@media (max-width: 600px) {
  .cr-mw-grid {
    grid-template-columns: 1fr;
  }
}

.cr-mw-card {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 14px 16px;
  border-radius: 10px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  border-left-width: 4px;
}

.cr-mw-card.is-rarity-common {
  border-left-color: #94a3b8;
}

.cr-mw-card.is-rarity-rare {
  border-left-color: #38bdf8;
}

.cr-mw-card.is-rarity-legendary {
  border-left-color: #f59e0b;
}

.cr-mw-card.is-rarity-mythic {
  border-left-color: #c084fc;
}

.cr-mw-card-head {
  display: flex;
  align-items: center;
  gap: 12px;
}

.cr-mw-icon-box {
  width: 52px;
  height: 52px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
}

.cr-mw-icon {
  width: 40px;
  height: 40px;
  image-rendering: pixelated;
  image-rendering: crisp-edges;
}

.cr-mw-head-main {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.cr-mw-title-row {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.vp-doc .cr-mw-name {
  margin: 0;
  font-size: 1.04rem;
  font-weight: 700;
  line-height: 1.3;
  color: var(--vp-c-text-1);
}

.cr-mw-rarity {
  font-size: 0.72rem;
  font-weight: 700;
  padding: 1px 7px;
  border-radius: 999px;
  line-height: 1.5;
}

.cr-mw-rarity.is-rarity-common {
  background: rgba(148, 163, 184, 0.18);
  color: #475569;
}

.dark .cr-mw-rarity.is-rarity-common {
  color: #cbd5e1;
}

.cr-mw-rarity.is-rarity-rare {
  background: rgba(56, 189, 248, 0.18);
  color: #0284c7;
}

.dark .cr-mw-rarity.is-rarity-rare {
  color: #7dd3fc;
}

.cr-mw-rarity.is-rarity-legendary {
  background: rgba(245, 158, 11, 0.18);
  color: #b45309;
}

.dark .cr-mw-rarity.is-rarity-legendary {
  color: #fcd34d;
}

.cr-mw-rarity.is-rarity-mythic {
  background: rgba(192, 132, 252, 0.2);
  color: #7e22ce;
}

.dark .cr-mw-rarity.is-rarity-mythic {
  color: #d8b4fe;
}

.cr-mw-meta-row {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.cr-mw-key {
  font-size: 0.74rem;
  padding: 1px 5px;
  border-radius: 4px;
  background: var(--vp-c-bg);
  color: var(--vp-c-text-2);
}

.cr-mw-elems {
  display: inline-flex;
  flex-wrap: wrap;
  gap: 6px;
}

.cr-mw-elem-tag {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  font-size: 0.76rem;
  color: var(--vp-c-text-2);
}

.cr-mw-elem-icon,
.cr-mw-cost-icon {
  width: 14px;
  height: 14px;
  image-rendering: pixelated;
  image-rendering: crisp-edges;
}

.vp-doc .cr-mw-skills {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.cr-mw-skill {
  padding: 8px 10px;
  border-radius: 8px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
}

.cr-mw-skill-head {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 4px;
}

.cr-mw-stage {
  font-size: 0.7rem;
  font-weight: 700;
  padding: 1px 6px;
  border-radius: 4px;
  flex-shrink: 0;
}

.cr-mw-stage.is-stage-1 {
  background: rgba(16, 185, 129, 0.16);
  color: #047857;
}

.dark .cr-mw-stage.is-stage-1 {
  color: #6ee7b7;
}

.cr-mw-stage.is-stage-2 {
  background: rgba(59, 130, 246, 0.16);
  color: #1d4ed8;
}

.dark .cr-mw-stage.is-stage-2 {
  color: #93c5fd;
}

.cr-mw-stage.is-stage-3 {
  background: rgba(168, 85, 247, 0.16);
  color: #7e22ce;
}

.dark .cr-mw-stage.is-stage-3 {
  color: #d8b4fe;
}

.cr-mw-skill-name {
  font-weight: 700;
  font-size: 0.92rem;
  color: var(--vp-c-text-1);
}

.cr-mw-skill-stats {
  margin-left: auto;
  display: inline-flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
  font-size: 0.78rem;
}

.cr-mw-cost {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  font-weight: 600;
  color: var(--vp-c-text-1);
}

.cr-mw-cd {
  color: var(--vp-c-text-2);
  padding: 0 5px;
  border-radius: 4px;
  background: var(--vp-c-bg-soft);
}

.vp-doc .cr-mw-skill-desc {
  margin: 0;
  font-size: 0.84rem;
  line-height: 1.5;
  color: var(--vp-c-text-2);
}
</style>
