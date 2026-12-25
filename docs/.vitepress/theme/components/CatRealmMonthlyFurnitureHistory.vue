<template>
  <div class="monthly-furniture-history">
    <div class="monthly-furniture-controls">
      <input
        v-model.trim="searchQuery"
        type="search"
        class="monthly-furniture-search"
        :placeholder="searchPlaceholder"
        :aria-label="searchAriaLabel"
      />
      <div v-if="!props.source" class="monthly-furniture-filters" role="group" aria-label="來源篩選">
        <button
          v-for="opt in SOURCE_OPTIONS"
          :key="opt.id"
          type="button"
          class="monthly-filter-btn"
          :class="{ active: sourceFilter === opt.id }"
          @click="sourceFilter = opt.id"
        >
          {{ opt.label }}
        </button>
      </div>
      <button
        type="button"
        class="monthly-sort-btn"
        :aria-label="sortDesc ? '切換為由舊到新排序' : '切換為由新到舊排序'"
        @click="sortDesc = !sortDesc"
      >
        {{ sortDesc ? '月份：新 → 舊' : '月份：舊 → 新' }}
      </button>
    </div>

    <div v-if="filteredMonths.length === 0" class="monthly-furniture-empty">
      {{ emptyText }}
    </div>

    <div v-else class="monthly-furniture-list">
      <section v-for="month in filteredMonths" :key="month.monthId" class="monthly-card">
        <header class="monthly-card-header">
          <div class="monthly-title-group">
            <span class="monthly-title">{{ month.label }}</span>
            <span class="monthly-count">共 {{ month.items.length }} 件</span>
          </div>
          <span class="monthly-status-badge" :class="`is-${month.status}`">
            {{ STATUS_LABEL[month.status] }}
          </span>
        </header>

        <p
          v-if="month.note && (activeSource === 'all' || !month.noteSource || month.noteSource === activeSource)"
          class="monthly-card-note"
        >
          {{ month.note }}
        </p>

        <div class="monthly-table-wrap">
          <table class="monthly-table">
            <thead>
              <tr>
                <th class="col-icon">圖示</th>
                <th>家具名稱</th>
                <th v-if="!props.source" class="col-source">取得來源</th>
                <th>取得條件</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="item in month.items" :key="`${month.monthId}_${item.id}`">
                <td class="col-icon">
                  <img
                    :src="withBase(item.icon)"
                    :alt="item.name"
                    width="28"
                    height="28"
                    class="monthly-item-icon"
                  />
                </td>
                <td>
                  <span class="monthly-item-name">{{ item.name }}</span>
                </td>
                <td v-if="!props.source" class="col-source">
                  <span class="monthly-inline-badge" :class="`is-${item.source}`">
                    <img
                      :src="withBase(item.source === 'sign' ? '/textures/item/menu/root/sign.png' : '/textures/item/menu/root/wallet.png')"
                      :alt="SOURCE_LABEL[item.source]"
                      width="16"
                      height="16"
                      class="monthly-source-icon"
                    />
                    {{ SOURCE_LABEL[item.source] }}
                  </span>
                </td>
                <td>
                  <span v-if="item.source === 'recharge'" class="monthly-inline-currency">
                    當月儲值滿 {{ item.threshold.toLocaleString() }}
                    <img
                      :src="withBase('/textures/emoji/currency.png')"
                      alt="貓幣"
                      width="14"
                      height="14"
                      class="monthly-emoji-icon"
                    />
                    貓幣
                  </span>
                  <span v-else>{{ item.condition }}</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { withBase } from 'vitepress'
import {
  MONTHLY_FURNITURE_RECORDS,
  getMonthlyFurnitureStatus,
  type MonthlyFurnitureSource,
  type MonthlyFurnitureStatus
} from '../data/monthlyFurnitureData'

type SourceFilter = 'all' | MonthlyFurnitureSource

const props = defineProps<{
  source?: MonthlyFurnitureSource
}>()

const SOURCE_OPTIONS: readonly { id: SourceFilter; label: string }[] = [
  { id: 'all', label: '全部來源' },
  { id: 'sign', label: '月內簽到' },
  { id: 'recharge', label: '月內累儲' }
]

const SOURCE_LABEL: Record<MonthlyFurnitureSource, string> = {
  sign: '月內簽到',
  recharge: '月內累儲'
}

const STATUS_LABEL: Record<MonthlyFurnitureStatus, string> = {
  current: '本月',
  ended: '已結束'
}

const searchQuery = ref('')
const sourceFilter = ref<SourceFilter>('all')
const activeSource = computed<SourceFilter>(() => props.source ?? sourceFilter.value)
const sortDesc = ref(true)
const nowMs = ref<number | null>(null)

const searchPlaceholder = computed(() => {
  if (props.source === 'recharge') return '搜尋月份、家具名稱或儲值門檻…'
  if (props.source === 'sign') return '搜尋月份、家具名稱或簽到天數…'
  return '搜尋月份、家具名稱或取得條件…'
})

const searchAriaLabel = computed(() => {
  if (props.source === 'recharge') return '搜尋每月累儲家具'
  if (props.source === 'sign') return '搜尋每月簽到家具'
  return '搜尋歷史每月累儲與簽到家具'
})

const emptyText = computed(() => {
  if (props.source === 'recharge') return '找不到符合條件的每月累儲家具紀錄。'
  if (props.source === 'sign') return '找不到符合條件的每月簽到家具紀錄。'
  return '找不到符合條件的每月家具紀錄。'
})

let timerId: number | undefined

onMounted(() => {
  nowMs.value = Date.now()
  timerId = window.setInterval(() => {
    nowMs.value = Date.now()
  }, 60_000)
})

onUnmounted(() => {
  if (timerId !== undefined) {
    window.clearInterval(timerId)
  }
})

const filteredMonths = computed(() => {
  const q = searchQuery.value.toLowerCase()

  const mapped = MONTHLY_FURNITURE_RECORDS.map((month) => {
    const status =
      nowMs.value === null
        ? month.status
        : getMonthlyFurnitureStatus(month.monthId, nowMs.value)

    const monthMatch =
      !q ||
      month.monthId.toLowerCase().includes(q) ||
      month.label.toLowerCase().includes(q)

    const items = month.items.filter((item) => {
      if (activeSource.value !== 'all' && item.source !== activeSource.value) {
        return false
      }
      if (!q || monthMatch) return true
      return (
        item.name.toLowerCase().includes(q) ||
        item.condition.toLowerCase().includes(q) ||
        SOURCE_LABEL[item.source].toLowerCase().includes(q)
      )
    })

    return {
      ...month,
      status,
      items
    }
  }).filter((month) => month.items.length > 0)

  return sortDesc.value
    ? [...mapped].sort((a, b) => b.monthId.localeCompare(a.monthId))
    : [...mapped].sort((a, b) => a.monthId.localeCompare(b.monthId))
})
</script>

<style scoped>
.monthly-furniture-history {
  margin: 16px 0 24px;
}

.monthly-furniture-controls {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  align-items: center;
  margin-bottom: 16px;
}

.monthly-furniture-search {
  flex: 1 1 220px;
  min-width: 180px;
  padding: 7px 12px;
  border-radius: 8px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
  font-size: 14px;
}

.monthly-furniture-search:focus {
  outline: none;
  border-color: var(--vp-c-brand-1);
}

.monthly-furniture-filters {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.monthly-filter-btn,
.monthly-sort-btn {
  padding: 6px 12px;
  border-radius: 8px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-2);
  font-size: 13px;
  cursor: pointer;
  transition: border-color 0.15s ease, background-color 0.15s ease, color 0.15s ease;
}

.monthly-filter-btn:hover,
.monthly-sort-btn:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-text-1);
}

.monthly-filter-btn.active {
  border-color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
  font-weight: 600;
}

.monthly-furniture-empty {
  padding: 24px;
  text-align: center;
  border: 1px dashed var(--vp-c-divider);
  border-radius: 10px;
  color: var(--vp-c-text-2);
}

.monthly-furniture-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.monthly-card {
  border: 1px solid var(--vp-c-divider);
  border-radius: 10px;
  background: var(--vp-c-bg-soft);
  overflow: hidden;
}

.monthly-card-header {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 12px 16px;
  border-bottom: 1px solid var(--vp-c-divider);
}

.monthly-title-group {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 10px;
}

.monthly-title {
  font-weight: 700;
  color: var(--vp-c-text-1);
  font-variant-numeric: tabular-nums;
}

.monthly-count {
  font-size: 13px;
  color: var(--vp-c-text-2);
}

.monthly-card-note {
  margin: 0;
  padding: 8px 16px;
  font-size: 13px;
  color: var(--vp-c-text-2);
  border-bottom: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
}

.monthly-status-badge {
  padding: 2px 10px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 600;
  border: 1px solid var(--vp-c-divider);
  color: var(--vp-c-text-2);
  background: var(--vp-c-bg);
}

.monthly-status-badge.is-current {
  color: var(--vp-c-green-1, #18794e);
  border-color: var(--vp-c-green-2, #299764);
  background: var(--vp-c-green-soft, rgba(16, 185, 129, 0.14));
}

.monthly-table-wrap {
  overflow-x: auto;
}

.monthly-table {
  width: 100%;
  margin: 0;
  border-collapse: collapse;
  display: table;
  font-size: 14px;
}

.monthly-table thead tr {
  background: transparent;
}

.monthly-table th,
.monthly-table td {
  border: none;
  border-bottom: 1px solid var(--vp-c-divider);
  padding: 8px 12px;
  text-align: left;
  vertical-align: middle;
  white-space: nowrap;
}

.monthly-table tbody tr:last-child td {
  border-bottom: none;
}

.monthly-table th {
  font-size: 12px;
  font-weight: 600;
  color: var(--vp-c-text-2);
}

.monthly-table .col-icon {
  width: 52px;
  text-align: center;
}

.monthly-item-icon,
.monthly-source-icon,
.monthly-emoji-icon {
  image-rendering: pixelated;
  image-rendering: crisp-edges;
  display: inline-block;
  vertical-align: middle;
}

.monthly-item-name {
  font-weight: 600;
  color: var(--vp-c-text-1);
}

.monthly-inline-badge,
.monthly-inline-currency {
  display: inline-flex;
  align-items: center;
  gap: 5px;
}

.monthly-inline-badge {
  font-size: 13px;
  color: var(--vp-c-text-1);
}
</style>
