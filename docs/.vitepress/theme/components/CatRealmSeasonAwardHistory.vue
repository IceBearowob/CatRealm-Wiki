<template>
  <div class="season-award-history">
    <section class="season-current-block" aria-label="當前賽季">
      <div class="season-section-head">
        <h2 class="season-section-title">當前賽季</h2>
        <span class="season-section-note">每月 1 日（UTC+8）結算並開啟下一賽季</span>
      </div>

      <article v-if="currentSeason" class="season-card is-current">
        <header class="season-card-header">
          <div class="season-title-group">
            <span class="season-title">{{ currentSeason.label }}</span>
            <span class="season-period">{{ currentSeason.period }}</span>
          </div>
          <div class="season-card-meta">
            <span v-if="currentCountdown" class="season-countdown">{{ currentCountdown }}</span>
            <span class="season-status-badge is-current">{{ STATUS_LABEL.current }}</span>
          </div>
        </header>

        <div class="season-table-wrap">
          <table class="season-table">
            <thead>
              <tr>
                <th class="col-icon">圖示</th>
                <th>賽季武器</th>
                <th>備註</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="weapon in currentSeason.weapons" :key="`current_${weapon.key}`">
                <td class="col-icon">
                  <img
                    :src="withBase(weapon.icon)"
                    :alt="`${weapon.name}（賽季 ${currentSeason.season} 限定）`"
                    width="48"
                    height="48"
                    class="season-item-icon"
                  />
                </td>
                <td><span class="season-item-name">{{ weapon.name }}</span></td>
                <td>賽季 {{ currentSeason.season }} 限定{{ weapon.note ? `・${weapon.note}` : '' }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </article>

      <div v-else class="season-award-empty">
        目前沒有進行中的賽季。
      </div>
    </section>

    <div class="season-section-head">
      <h2 class="season-section-title">所有賽季</h2>
    </div>

    <div class="season-award-controls">
      <input
        v-model.trim="searchQuery"
        type="search"
        class="season-award-search"
        placeholder="搜尋賽季、月份或武器名稱…"
        aria-label="搜尋歷史賽季武器"
      />
      <div class="season-award-filters" role="group" aria-label="狀態篩選">
        <button
          v-for="opt in STATUS_OPTIONS"
          :key="opt.id"
          type="button"
          class="season-filter-btn"
          :class="{ active: statusFilter === opt.id }"
          @click="statusFilter = opt.id"
        >
          {{ opt.label }}
        </button>
      </div>
      <button
        type="button"
        class="season-sort-btn"
        :aria-label="sortDesc ? '切換為由舊到新排序' : '切換為由新到舊排序'"
        @click="sortDesc = !sortDesc"
      >
        {{ sortDesc ? '賽季：新 → 舊' : '賽季：舊 → 新' }}
      </button>
    </div>

    <div v-if="filteredSeasons.length === 0" class="season-award-empty">
      找不到符合條件的賽季武器紀錄。
    </div>

    <div v-else class="season-list">
      <section
        v-for="entry in filteredSeasons"
        :key="entry.season"
        class="season-card"
        :class="{ 'is-current': entry.status === 'current' }"
      >
        <header class="season-card-header">
          <div class="season-title-group">
            <span class="season-title">{{ entry.label }}</span>
            <span class="season-period">{{ entry.period }}</span>
          </div>
          <span class="season-status-badge" :class="`is-${entry.status}`">
            {{ STATUS_LABEL[entry.status] }}
          </span>
        </header>

        <div class="season-table-wrap">
          <table class="season-table">
            <thead>
              <tr>
                <th class="col-icon">圖示</th>
                <th>賽季武器</th>
                <th>備註</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="weapon in entry.weapons" :key="weapon.key">
                <td class="col-icon">
                  <img
                    :src="withBase(weapon.icon)"
                    :alt="`${weapon.name}（賽季 ${entry.season} 限定）`"
                    width="48"
                    height="48"
                    class="season-item-icon"
                  />
                </td>
                <td><span class="season-item-name">{{ weapon.name }}</span></td>
                <td>賽季 {{ entry.season }} 限定{{ weapon.note ? `・${weapon.note}` : '' }}</td>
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
import { SEASON_AWARDS, type SeasonAwardStatus } from '../data/seasonAwardData'

type StatusFilter = 'all' | Exclude<SeasonAwardStatus, 'upcoming'>

const TAIPEI_OFFSET_MS = 8 * 60 * 60 * 1000

const STATUS_OPTIONS: readonly { id: StatusFilter; label: string }[] = [
  { id: 'all', label: '全部賽季' },
  { id: 'ended', label: '已結束' },
  { id: 'current', label: '目前賽季' }
]

const STATUS_LABEL: Record<SeasonAwardStatus, string> = {
  ended: '已結束',
  current: '目前賽季',
  upcoming: '預告'
}

const searchQuery = ref('')
const statusFilter = ref<StatusFilter>('all')
const sortDesc = ref(true)
const nowMs = ref<number | null>(null)

let timerId: number | undefined

onMounted(() => {
  nowMs.value = Date.now()
  timerId = window.setInterval(() => {
    nowMs.value = Date.now()
  }, 30_000)
})

onUnmounted(() => {
  if (timerId !== undefined) {
    window.clearInterval(timerId)
  }
})

const currentSeason = computed(
  () => SEASON_AWARDS.find((entry) => entry.status === 'current') ?? null
)

const currentCountdown = computed(() => {
  if (nowMs.value === null || !currentSeason.value) return ''
  const match = currentSeason.value.period.match(/(\d+)\s*年\s*(\d+)\s*月/)
  if (!match) return ''
  const endMs = Date.UTC(Number(match[1]), Number(match[2]), 1) - TAIPEI_OFFSET_MS
  const diffMs = endMs - nowMs.value
  if (diffMs <= 0) return ''
  const totalMinutes = Math.floor(diffMs / 60_000)
  const days = Math.floor(totalMinutes / (60 * 24))
  const hours = Math.floor((totalMinutes % (60 * 24)) / 60)
  const minutes = totalMinutes % 60
  if (days > 0) return `距結算剩餘 ${days} 天 ${hours} 小時`
  if (hours > 0) return `距結算剩餘 ${hours} 小時 ${minutes} 分`
  return `距結算剩餘 ${minutes} 分`
})

const filteredSeasons = computed(() => {
  const q = searchQuery.value.toLowerCase()

  const list = SEASON_AWARDS.filter((entry) => {
    if (statusFilter.value !== 'all' && entry.status !== statusFilter.value) {
      return false
    }
    if (!q) return true
    return (
      entry.label.toLowerCase().includes(q) ||
      entry.period.toLowerCase().includes(q) ||
      entry.weapons.some(
        (w) =>
          w.name.toLowerCase().includes(q) ||
          (w.note?.toLowerCase().includes(q) ?? false)
      )
    )
  })

  return sortDesc.value
    ? [...list].sort((a, b) => b.season - a.season)
    : [...list].sort((a, b) => a.season - b.season)
})
</script>

<style scoped>
.season-award-history {
  margin: 16px 0 24px;
}

.season-current-block {
  margin-bottom: 24px;
}

.season-section-head {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 12px;
}

.season-section-title {
  margin: 0;
  padding: 0;
  border: none;
  font-size: 18px;
  font-weight: 700;
  line-height: 1.4;
  color: var(--vp-c-text-1);
}

.season-section-note {
  font-size: 13px;
  color: var(--vp-c-text-2);
}

.season-award-controls {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  align-items: center;
  margin-bottom: 16px;
}

.season-award-search {
  flex: 1 1 220px;
  min-width: 180px;
  padding: 7px 12px;
  border-radius: 8px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
  font-size: 14px;
}

.season-award-search:focus {
  outline: none;
  border-color: var(--vp-c-brand-1);
}

.season-award-filters {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.season-filter-btn,
.season-sort-btn {
  padding: 6px 12px;
  border-radius: 8px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-2);
  font-size: 13px;
  cursor: pointer;
  transition: border-color 0.15s ease, background-color 0.15s ease, color 0.15s ease;
}

.season-filter-btn:hover,
.season-sort-btn:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-text-1);
}

.season-filter-btn.active {
  border-color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
  font-weight: 600;
}

.season-award-empty {
  padding: 24px;
  text-align: center;
  border: 1px dashed var(--vp-c-divider);
  border-radius: 10px;
  color: var(--vp-c-text-2);
}

.season-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.season-card {
  border: 1px solid var(--vp-c-divider);
  border-radius: 10px;
  background: var(--vp-c-bg-soft);
  overflow: hidden;
}

.season-card.is-current {
  border-color: var(--vp-c-green-2, #299764);
}

.season-card-header {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 12px 16px;
  border-bottom: 1px solid var(--vp-c-divider);
}

.season-title-group {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 10px;
}

.season-card-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

.season-countdown {
  font-size: 12px;
  color: var(--vp-c-green-1, #18794e);
  font-variant-numeric: tabular-nums;
}

.season-title {
  font-weight: 700;
  color: var(--vp-c-text-1);
}

.season-period {
  font-size: 14px;
  color: var(--vp-c-text-2);
  font-variant-numeric: tabular-nums;
}

.season-status-badge {
  padding: 2px 10px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 600;
  border: 1px solid var(--vp-c-divider);
  color: var(--vp-c-text-2);
  background: var(--vp-c-bg);
}

.season-status-badge.is-current {
  color: var(--vp-c-green-1, #18794e);
  border-color: var(--vp-c-green-2, #299764);
  background: var(--vp-c-green-soft, rgba(16, 185, 129, 0.14));
}

.season-status-badge.is-upcoming {
  color: var(--vp-c-brand-1);
  border-color: var(--vp-c-brand-2);
  background: var(--vp-c-brand-soft);
}

.season-table-wrap {
  overflow-x: auto;
}

.season-table {
  width: 100%;
  margin: 0;
  border-collapse: collapse;
  display: table;
  font-size: 14px;
}

.season-table thead tr {
  background: transparent;
}

.season-table th,
.season-table td {
  border: none;
  border-bottom: 1px solid var(--vp-c-divider);
  padding: 8px 12px;
  text-align: left;
  vertical-align: middle;
  white-space: nowrap;
}

.season-table tbody tr:last-child td {
  border-bottom: none;
}

.season-table th {
  font-size: 12px;
  font-weight: 600;
  color: var(--vp-c-text-2);
}

.season-table .col-icon {
  width: 68px;
  text-align: center;
}

.season-item-icon {
  image-rendering: pixelated;
  image-rendering: crisp-edges;
  display: inline-block;
  vertical-align: middle;
}

.season-item-name {
  font-weight: 600;
  color: var(--vp-c-text-1);
}
</style>
