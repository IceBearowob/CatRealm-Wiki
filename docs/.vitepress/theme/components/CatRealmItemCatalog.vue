<template>
  <div class="cr-cat-wrap">
    <div class="cr-cat-toolbar">
      <div class="cr-cat-top-row">
        <div class="cr-cat-search-box">
          <input
            v-model="searchQuery"
            type="text"
            class="cr-cat-search-input"
            :placeholder="config.searchPlaceholder"
            :aria-label="config.searchPlaceholder"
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
            顯示 <strong>{{ filteredItems.length }}</strong> / {{ config.items.length }} {{ config.unitLabel }}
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
        <div class="cr-cat-filter-row" role="group" :aria-label="`${config.primaryFilterLabel}篩選`">
          <span class="cr-cat-filter-label">{{ config.primaryFilterLabel }}</span>
          <button
            v-for="opt in config.primaryFilters"
            :key="opt.value"
            type="button"
            class="cr-cat-pill"
            :class="{ 'is-active': activeGroup === opt.value }"
            @click="activeGroup = opt.value"
          >
            {{ opt.label }}
          </button>
        </div>

        <div
          v-if="config.secondaryFilters?.length"
          class="cr-cat-filter-row"
          role="group"
          :aria-label="`${config.secondaryFilterLabel ?? '篩選'}篩選`"
        >
          <span class="cr-cat-filter-label">{{ config.secondaryFilterLabel }}</span>
          <button
            v-for="opt in config.secondaryFilters"
            :key="opt.value"
            type="button"
            class="cr-cat-pill"
            :class="{ 'is-active': activeSubGroup === opt.value }"
            @click="activeSubGroup = opt.value"
          >
            {{ opt.label }}
          </button>
        </div>
      </div>
    </div>

    <div v-if="filteredItems.length === 0" class="cr-cat-empty">
      <div class="cr-cat-empty-title">找不到符合條件的項目</div>
      <div class="cr-cat-empty-desc">請試著放寬篩選條件或變更關鍵字。</div>
      <button type="button" class="cr-cat-reset-btn" @click="resetFilters">清除篩選</button>
    </div>

    <div v-else class="cr-ic-grid">
      <article
        v-for="item in filteredItems"
        :key="item.id"
        class="cr-ic-card"
        :class="`is-tone-${item.tone}`"
      >
        <div class="cr-ic-icon-box">
          <img :src="withBase(item.icon)" :alt="item.name" class="cr-ic-icon" loading="lazy" />
        </div>
        <div class="cr-ic-body">
          <div class="cr-ic-head">
            <span class="cr-ic-name">{{ item.name }}</span>
            <span class="cr-ic-badge" :class="`is-tone-${item.tone}`">{{ item.groupLabel }}</span>
          </div>
          <div v-if="item.meta" class="cr-ic-meta">{{ item.meta }}</div>
          <div v-if="item.note" class="cr-ic-note">{{ item.note }}</div>
        </div>
      </article>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { withBase } from 'vitepress'
import { ITEM_CATALOG_CONFIGS, type ItemCatalogKind } from '../data/itemCatalogData'

const props = defineProps<{
  kind: ItemCatalogKind
  defaultFilter?: string
}>()

const config = computed(() => ITEM_CATALOG_CONFIGS[props.kind])
const searchQuery = ref('')
const activeGroup = ref(props.defaultFilter ?? 'all')
const activeSubGroup = ref('all')

const hasActiveFilter = computed(
  () =>
    searchQuery.value.trim() !== '' ||
    activeGroup.value !== 'all' ||
    activeSubGroup.value !== 'all'
)

const filteredItems = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  return config.value.items.filter((item) => {
    if (activeGroup.value !== 'all' && item.group !== activeGroup.value) return false
    if (activeSubGroup.value !== 'all' && item.subGroup !== activeSubGroup.value) return false
    if (!q) return true
    return (
      item.name.toLowerCase().includes(q) ||
      item.id.toLowerCase().includes(q) ||
      item.groupLabel.toLowerCase().includes(q) ||
      (item.subGroupLabel?.toLowerCase().includes(q) ?? false) ||
      (item.meta?.toLowerCase().includes(q) ?? false) ||
      (item.note?.toLowerCase().includes(q) ?? false)
    )
  })
})

function resetFilters() {
  searchQuery.value = ''
  activeGroup.value = 'all'
  activeSubGroup.value = 'all'
}
</script>

<style scoped>
.cr-ic-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 10px;
}

@media (max-width: 560px) {
  .cr-ic-grid {
    grid-template-columns: 1fr;
  }
}

.cr-ic-card {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 10px 12px;
  border-radius: 10px;
  border: 1px solid var(--vp-c-divider);
  border-left-width: 3px;
  background: var(--vp-c-bg-soft);
}

.cr-ic-card.is-tone-neutral {
  border-left-color: var(--vp-c-divider);
}

.cr-ic-card.is-tone-common {
  border-left-color: #94a3b8;
}

.cr-ic-card.is-tone-rare {
  border-left-color: #38bdf8;
}

.cr-ic-card.is-tone-legendary {
  border-left-color: #f59e0b;
}

.cr-ic-card.is-tone-mythic {
  border-left-color: #c084fc;
}

.cr-ic-icon-box {
  width: 48px;
  height: 48px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
}

.cr-ic-icon {
  width: 40px;
  height: 40px;
  object-fit: contain;
  image-rendering: pixelated;
  image-rendering: crisp-edges;
}

.cr-ic-body {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.cr-ic-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  flex-wrap: wrap;
}

.cr-ic-name {
  font-size: 0.92rem;
  font-weight: 700;
  line-height: 1.3;
  color: var(--vp-c-text-1);
}

.cr-ic-badge {
  font-size: 0.68rem;
  font-weight: 700;
  padding: 1px 6px;
  border-radius: 999px;
  line-height: 1.45;
  flex-shrink: 0;
}

.cr-ic-badge.is-tone-neutral {
  background: var(--vp-c-bg);
  color: var(--vp-c-text-2);
  border: 1px solid var(--vp-c-divider);
}

.cr-ic-badge.is-tone-common {
  background: rgba(148, 163, 184, 0.18);
  color: #475569;
}

.dark .cr-ic-badge.is-tone-common {
  color: #cbd5e1;
}

.cr-ic-badge.is-tone-rare {
  background: rgba(56, 189, 248, 0.18);
  color: #0284c7;
}

.dark .cr-ic-badge.is-tone-rare {
  color: #7dd3fc;
}

.cr-ic-badge.is-tone-legendary {
  background: rgba(245, 158, 11, 0.18);
  color: #b45309;
}

.dark .cr-ic-badge.is-tone-legendary {
  color: #fcd34d;
}

.cr-ic-badge.is-tone-mythic {
  background: rgba(192, 132, 252, 0.2);
  color: #7e22ce;
}

.dark .cr-ic-badge.is-tone-mythic {
  color: #d8b4fe;
}

.cr-ic-meta {
  font-size: 0.76rem;
  line-height: 1.4;
  color: var(--vp-c-text-2);
}

.cr-ic-note {
  font-size: 0.73rem;
  line-height: 1.35;
  color: var(--vp-c-brand-1);
}
</style>
