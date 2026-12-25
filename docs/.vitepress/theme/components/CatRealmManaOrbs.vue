<template>
  <div class="cr-orb-wrap">
    <!-- 篩選工具列 -->
    <div class="cr-orb-toolbar">
      <div class="cr-orb-top-row">
        <div class="cr-orb-search-box">
          <input
            v-model="searchQuery"
            type="text"
            class="cr-orb-search-input"
            placeholder="搜尋水晶名稱、屬性或組合鍵…"
            aria-label="搜尋魔力水晶"
          />
          <button
            v-if="searchQuery"
            type="button"
            class="cr-orb-clear-btn"
            aria-label="清除搜尋"
            @click="searchQuery = ''"
          >
            ✕
          </button>
        </div>

        <div class="cr-orb-status">
          <span class="cr-orb-count">
            顯示 <strong>{{ filteredOrbs.length }}</strong> / {{ MANA_ORBS.length }} 種
          </span>
          <button
            v-if="hasActiveFilter"
            type="button"
            class="cr-orb-reset-btn"
            @click="resetFilters"
          >
            清除篩選
          </button>
        </div>
      </div>

      <div class="cr-orb-filter-rows">
        <div class="cr-orb-filter-row" role="group" aria-label="屬性數量篩選">
          <span class="cr-orb-filter-label">階級</span>
          <button
            v-for="opt in COUNT_OPTIONS"
            :key="opt.value"
            type="button"
            class="cr-orb-pill"
            :class="{ 'is-active': activeCount === opt.value }"
            @click="activeCount = opt.value"
          >
            {{ opt.label }}
          </button>
        </div>

        <div class="cr-orb-filter-row" role="group" aria-label="包含屬性篩選">
          <span class="cr-orb-filter-label">包含</span>
          <button
            v-for="el in MAGIC_ELEMENTS"
            :key="el.key"
            type="button"
            class="cr-orb-pill"
            :class="{ 'is-active': requiredElements.includes(el.key) }"
            @click="toggleElement(el.key)"
          >
            <img :src="withBase(el.icon)" :alt="el.name" class="cr-orb-pill-icon" />
            <span>{{ el.name }}</span>
          </button>
        </div>
      </div>
    </div>

    <!-- 空結果 -->
    <div v-if="filteredOrbs.length === 0" class="cr-orb-empty">
      <div class="cr-orb-empty-title">找不到符合條件的魔力水晶</div>
      <div class="cr-orb-empty-desc">請試著放寬篩選條件或取消部分屬性勾選。</div>
      <button type="button" class="cr-orb-reset-btn" @click="resetFilters">清除篩選</button>
    </div>

    <!-- 卡片網格 -->
    <div v-else class="cr-orb-grid">
      <div
        v-for="orb in filteredOrbs"
        :key="orb.key"
        class="cr-orb-card"
      >
        <div class="cr-orb-icon-box">
          <img :src="withBase(orb.icon)" :alt="orb.name" class="cr-orb-icon" />
        </div>
        <div class="cr-orb-name">{{ orb.name }}</div>
        <div class="cr-orb-elems">
          <img
            v-for="elKey in orb.elements"
            :key="elKey"
            :src="withBase(MAGIC_ELEMENT_MAP[elKey].icon)"
            :alt="MAGIC_ELEMENT_MAP[elKey].name"
            :title="MAGIC_ELEMENT_MAP[elKey].name"
            class="cr-orb-elem-icon"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { withBase } from 'vitepress'
import {
  MAGIC_ELEMENTS,
  MAGIC_ELEMENT_MAP,
  MANA_ORBS,
  type MagicElementKey
} from '../data/magicSystemData'

type CountFilter = 0 | 1 | 2 | 3 | 4 | 5 | 6

const COUNT_OPTIONS: Array<{ value: CountFilter; label: string }> = [
  { value: 0, label: '全部（63）' },
  { value: 1, label: '單屬性（6）' },
  { value: 2, label: '雙屬性（15）' },
  { value: 3, label: '三相（20）' },
  { value: 4, label: '四象（15）' },
  { value: 5, label: '五曜（6）' },
  { value: 6, label: '全能（1）' }
]

const searchQuery = ref('')
const activeCount = ref<CountFilter>(0)
const requiredElements = ref<MagicElementKey[]>([])

const hasActiveFilter = computed(
  () =>
    searchQuery.value.trim() !== '' ||
    activeCount.value !== 0 ||
    requiredElements.value.length > 0
)

function toggleElement(el: MagicElementKey) {
  const idx = requiredElements.value.indexOf(el)
  if (idx >= 0) requiredElements.value.splice(idx, 1)
  else requiredElements.value.push(el)
}

const filteredOrbs = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  return MANA_ORBS.filter((orb) => {
    if (activeCount.value !== 0 && orb.count !== activeCount.value) return false
    if (requiredElements.value.length > 0) {
      for (const req of requiredElements.value) {
        if (!orb.elements.includes(req)) return false
      }
    }
    if (!q) return true
    if (
      orb.name.toLowerCase().includes(q) ||
      orb.enName.toLowerCase().includes(q) ||
      orb.key.toLowerCase().includes(q)
    ) {
      return true
    }
    return orb.elements.some((el) => MAGIC_ELEMENT_MAP[el].name.includes(q))
  })
})

function resetFilters() {
  searchQuery.value = ''
  activeCount.value = 0
  requiredElements.value = []
}
</script>

<style scoped>
.cr-orb-wrap {
  margin: 16px 0 24px;
}

.cr-orb-toolbar {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 14px 16px;
  border-radius: 10px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  margin-bottom: 16px;
}

.cr-orb-top-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.cr-orb-search-box {
  position: relative;
  flex: 1 1 240px;
  max-width: 380px;
}

.cr-orb-search-input {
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

.cr-orb-search-input:focus {
  border-color: var(--vp-c-brand-1);
}

.cr-orb-clear-btn {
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

.cr-orb-status {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 0.88rem;
  color: var(--vp-c-text-2);
}

.cr-orb-count strong {
  color: var(--vp-c-text-1);
}

.cr-orb-reset-btn {
  padding: 4px 10px;
  border-radius: 6px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  font-size: 0.82rem;
  cursor: pointer;
  transition: border-color 0.15s, color 0.15s;
}

.cr-orb-reset-btn:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

.cr-orb-filter-rows {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.cr-orb-filter-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
}

.cr-orb-filter-label {
  width: 34px;
  flex-shrink: 0;
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--vp-c-text-2);
}

.cr-orb-pill {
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

.cr-orb-pill:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-text-1);
}

.cr-orb-pill.is-active {
  border-color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
  font-weight: 600;
}

.cr-orb-pill-icon {
  width: 14px;
  height: 14px;
  image-rendering: pixelated;
  image-rendering: crisp-edges;
}

.cr-orb-empty {
  padding: 32px 16px;
  text-align: center;
  border-radius: 10px;
  border: 1px dashed var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
}

.cr-orb-empty-title {
  font-weight: 600;
  color: var(--vp-c-text-1);
  margin-bottom: 4px;
}

.cr-orb-empty-desc {
  font-size: 0.86rem;
  color: var(--vp-c-text-2);
  margin-bottom: 12px;
}

.cr-orb-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
  gap: 10px;
}

.cr-orb-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  padding: 12px 10px;
  border-radius: 8px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  text-align: center;
}

.cr-orb-icon-box {
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
}

.cr-orb-icon {
  width: 36px;
  height: 36px;
  image-rendering: pixelated;
  image-rendering: crisp-edges;
}

.cr-orb-name {
  font-size: 0.86rem;
  font-weight: 700;
  color: var(--vp-c-text-1);
  line-height: 1.25;
}

.cr-orb-elems {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 3px;
}

.cr-orb-elem-icon {
  width: 14px;
  height: 14px;
  image-rendering: pixelated;
  image-rendering: crisp-edges;
}
</style>
