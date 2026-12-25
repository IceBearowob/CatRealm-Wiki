<template>
  <div class="season-award-history">
    <div class="season-award-controls">
      <input
        v-model.trim="searchQuery"
        type="search"
        class="season-award-search"
        placeholder="搜尋賽季、月份或武器名稱…"
        aria-label="搜尋歷史賽季結算獎勵"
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
      找不到符合條件的賽季獎勵紀錄。
    </div>

    <div v-else class="season-list">
      <section v-for="entry in filteredSeasons" :key="entry.season" class="season-card">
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
                <th>獎勵項目</th>
                <th>備註</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td class="col-icon">
                  <img
                    :src="withBase('/textures/item/menu/currency.png')"
                    alt="貓幣"
                    width="24"
                    height="24"
                    class="season-item-icon"
                  />
                </td>
                <td><span class="season-item-name">{{ entry.coins }} 貓幣</span></td>
                <td>積分賽季結算為王者時的基本獎勵</td>
              </tr>
              <tr>
                <td class="col-icon">
                  <img
                    :src="withBase('/textures/item/custom/mimicry_card_draw.png')"
                    alt="能力卡包"
                    width="24"
                    height="24"
                    class="season-item-icon"
                  />
                </td>
                <td><span class="season-item-name">能力卡包 × 1</span></td>
                <td>綁定本人開啟的生物能力卡包</td>
              </tr>
              <tr>
                <td class="col-icon">
                  <img
                    :src="withBase('/textures/item/menu/award/random_plate.png')"
                    alt="隨機精煉板"
                    width="24"
                    height="24"
                    class="season-item-icon"
                  />
                </td>
                <td><span class="season-item-name">隨機精煉板 × 1</span></td>
                <td>可用於附魔突破的精煉板</td>
              </tr>
              <tr>
                <td class="col-icon">
                  <img
                    :src="withBase('/textures/item/menu/award/random_stone.png')"
                    alt="隨機附魔石"
                    width="24"
                    height="24"
                    class="season-item-icon"
                  />
                </td>
                <td><span class="season-item-name">隨機附魔石 × 2</span></td>
                <td>隨機發放（不包含「無限耐久」）</td>
              </tr>
              <tr v-for="weapon in entry.weapons" :key="weapon.key">
                <td class="col-icon">
                  <img
                    :src="withBase(weapon.icon)"
                    :alt="`${weapon.name}（賽季 ${entry.season} 限定）`"
                    width="28"
                    height="28"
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
import { computed, ref } from 'vue'
import { withBase } from 'vitepress'
import { SEASON_AWARDS, type SeasonAwardStatus } from '../data/seasonAwardData'

type StatusFilter = 'all' | SeasonAwardStatus

const STATUS_OPTIONS: readonly { id: StatusFilter; label: string }[] = [
  { id: 'all', label: '全部賽季' },
  { id: 'ended', label: '已結束' },
  { id: 'current', label: '目前賽季' },
  { id: 'upcoming', label: '預告' }
]

const STATUS_LABEL: Record<SeasonAwardStatus, string> = {
  ended: '已結束',
  current: '目前賽季',
  upcoming: '預告'
}

const searchQuery = ref('')
const statusFilter = ref<StatusFilter>('all')
const sortDesc = ref(true)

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
  width: 52px;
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
