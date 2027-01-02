<template>
  <div class="cr-hist-wrap">
    <section class="cr-hist-current-block" aria-label="當前賽季">
      <div class="cr-hist-section-head">
        <h2 class="cr-hist-section-title">當前賽季</h2>
        <span class="cr-hist-section-note">每月 1 日（UTC+8）結算並開啟下一賽季</span>
      </div>

      <article v-if="currentSeason" class="cr-hist-card is-current">
        <header class="cr-hist-card-header">
          <div class="cr-hist-title-group">
            <span class="cr-hist-title">{{ currentSeason.label }}</span>
            <span class="cr-hist-sub">{{ currentSeason.period }}</span>
          </div>
          <div class="cr-hist-card-meta">
            <span v-if="currentCountdown" class="cr-hist-countdown">{{ currentCountdown }}</span>
            <span class="cr-hist-status-badge is-current">{{ STATUS_LABEL.current }}</span>
          </div>
        </header>

        <div class="cr-hist-table-wrap">
          <table class="cr-hist-table season-table">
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
                    loading="lazy"
                    decoding="async"
                    class="cr-hist-icon"
                  />
                </td>
                <td><span class="cr-hist-item-name">{{ weapon.name }}</span></td>
                <td>賽季 {{ currentSeason.season }} 限定{{ weapon.note ? `・${weapon.note}` : '' }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </article>

      <div v-else class="cr-hist-empty">
        目前沒有進行中的賽季。
      </div>
    </section>

    <div class="cr-hist-section-head">
      <h2 class="cr-hist-section-title">所有賽季</h2>
    </div>

    <div class="cr-hist-controls">
      <input
        v-model.trim="searchQuery"
        type="search"
        class="cr-hist-search"
        placeholder="搜尋賽季、月份或武器名稱…"
        aria-label="搜尋歷史賽季武器"
      />
      <div class="cr-hist-filters" role="group" aria-label="狀態篩選">
        <button
          v-for="opt in STATUS_OPTIONS"
          :key="opt.id"
          type="button"
          class="cr-hist-filter-btn"
          :class="{ active: statusFilter === opt.id }"
          :aria-pressed="statusFilter === opt.id"
          @click="statusFilter = opt.id"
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
        {{ sortDesc ? '賽季：新 → 舊' : '賽季：舊 → 新' }}
      </button>
    </div>

    <div v-if="filteredSeasons.length === 0" class="cr-hist-empty">
      找不到符合條件的賽季武器紀錄。
    </div>

    <div v-else class="cr-hist-list">
      <section
        v-for="entry in filteredSeasons"
        :key="entry.season"
        class="cr-hist-card"
        :class="{ 'is-current': entry.status === 'current' }"
      >
        <header class="cr-hist-card-header">
          <div class="cr-hist-title-group">
            <span class="cr-hist-title">{{ entry.label }}</span>
            <span class="cr-hist-sub">{{ entry.period }}</span>
          </div>
          <span class="cr-hist-status-badge" :class="`is-${entry.status}`">
            {{ STATUS_LABEL[entry.status] }}
          </span>
        </header>

        <div class="cr-hist-table-wrap">
          <table class="cr-hist-table season-table">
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
                    loading="lazy"
                    decoding="async"
                    class="cr-hist-icon"
                  />
                </td>
                <td><span class="cr-hist-item-name">{{ weapon.name }}</span></td>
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
import { computed, ref } from 'vue'
import { withBase } from 'vitepress'
import { SEASON_AWARDS, type SeasonAwardStatus } from '../data/seasonAwardData'
import { formatCountdown, useNow } from '../utils/useHistoryTime'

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
const nowMs = useNow(30_000)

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
  return formatCountdown(diffMs, '距結算剩餘')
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
.season-table .col-icon {
  width: 68px;
}
</style>
