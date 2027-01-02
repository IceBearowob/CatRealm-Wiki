<template>
  <div class="cr-hist-wrap">
    <div class="cr-hist-controls">
      <input
        v-model.trim="searchQuery"
        type="search"
        class="cr-hist-search"
        :placeholder="searchPlaceholder"
        :aria-label="searchAriaLabel"
      />
      <div v-if="!props.source" class="cr-hist-filters" role="group" aria-label="來源篩選">
        <button
          v-for="opt in SOURCE_OPTIONS"
          :key="opt.id"
          type="button"
          class="cr-hist-filter-btn"
          :class="{ active: sourceFilter === opt.id }"
          :aria-pressed="sourceFilter === opt.id"
          @click="sourceFilter = opt.id"
        >
          {{ opt.label }}
        </button>
      </div>
      <button
        type="button"
        class="cr-hist-sort-btn"
        :aria-label="sortDesc ? '切換為由舊到新排序' : '切換為由新到舊排序'"
        @click="sortDesc = !sortDesc"
      >
        {{ sortDesc ? '月份：新 → 舊' : '月份：舊 → 新' }}
      </button>
    </div>

    <div v-if="filteredMonths.length === 0" class="cr-hist-empty">
      {{ emptyText }}
    </div>

    <div v-else class="cr-hist-list">
      <section v-for="month in filteredMonths" :key="month.monthId" class="cr-hist-card">
        <header class="cr-hist-card-header">
          <div class="cr-hist-title-group">
            <span class="cr-hist-title">{{ month.label }}</span>
            <span class="cr-hist-sub monthly-count">共 {{ month.items.length }} 件</span>
          </div>
          <span class="cr-hist-status-badge" :class="`is-${month.status}`">
            {{ STATUS_LABEL[month.status] }}
          </span>
        </header>

        <p
          v-if="month.note && (activeSource === 'all' || !month.noteSource || month.noteSource === activeSource)"
          class="cr-hist-card-note"
        >
          {{ month.note }}
        </p>

        <div class="cr-hist-table-wrap">
          <table class="cr-hist-table">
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
                    loading="lazy"
                    decoding="async"
                    class="cr-hist-icon"
                  />
                </td>
                <td>
                  <span class="cr-hist-item-name">{{ item.name }}</span>
                </td>
                <td v-if="!props.source" class="col-source">
                  <span class="cr-hist-inline monthly-inline-badge" :class="`is-${item.source}`">
                    <img
                      :src="withBase(item.source === 'sign' ? '/textures/item/menu/root/sign.png' : '/textures/item/menu/root/wallet.png')"
                      :alt="SOURCE_LABEL[item.source]"
                      width="16"
                      height="16"
                      class="cr-hist-icon"
                    />
                    {{ SOURCE_LABEL[item.source] }}
                  </span>
                </td>
                <td>
                  <span v-if="item.source === 'recharge'" class="cr-hist-inline">
                    當月儲值滿 {{ item.threshold.toLocaleString() }}
                    <img
                      :src="withBase('/textures/emoji/currency.png')"
                      alt="貓幣"
                      width="14"
                      height="14"
                      class="cr-hist-icon"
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
import { computed, ref } from 'vue'
import { withBase } from 'vitepress'
import {
  MONTHLY_FURNITURE_RECORDS,
  getMonthlyFurnitureStatus,
  type MonthlyFurnitureSource,
  type MonthlyFurnitureStatus
} from '../data/monthlyFurnitureData'
import { useNow } from '../utils/useHistoryTime'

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
const nowMs = useNow(60_000)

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
.monthly-count {
  font-size: 13px;
}

.monthly-inline-badge {
  font-size: 13px;
  color: var(--vp-c-text-1);
}
</style>
