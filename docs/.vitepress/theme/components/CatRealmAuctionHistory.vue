<template>
  <div class="auction-history">
    <div class="auction-history-controls">
      <input
        v-model.trim="searchQuery"
        type="search"
        class="auction-history-search"
        placeholder="搜尋家具名稱、主題或截標日期…"
        aria-label="搜尋歷史競標紀錄"
      />
      <div class="auction-history-filters" role="group" aria-label="貨幣篩選">
        <button
          v-for="opt in CURRENCY_OPTIONS"
          :key="opt.id"
          type="button"
          class="auction-filter-btn"
          :class="{ active: currencyFilter === opt.id }"
          @click="currencyFilter = opt.id"
        >
          {{ opt.label }}
        </button>
      </div>
      <button
        type="button"
        class="auction-sort-btn"
        :aria-label="sortDesc ? '切換為由舊到新排序' : '切換為由新到舊排序'"
        @click="sortDesc = !sortDesc"
      >
        {{ sortDesc ? '日期：新 → 舊' : '日期：舊 → 新' }}
      </button>
    </div>

    <div v-if="filteredRounds.length === 0" class="auction-history-empty">
      找不到符合條件的競標紀錄。
    </div>

    <div v-else class="auction-rounds-list">
      <section v-for="round in filteredRounds" :key="round.roundId" class="auction-round-card">
        <header class="auction-round-header">
          <div class="auction-round-title-group">
            <span class="auction-round-date">{{ round.endDate }} 20:30</span>
            <span class="auction-round-theme">{{ round.theme }}</span>
          </div>
          <span class="auction-status-badge" :class="`is-${round.status}`">
            {{ STATUS_LABEL[round.status] }}
          </span>
        </header>

        <div class="auction-table-wrap">
          <table class="auction-table">
            <thead>
              <tr>
                <th class="col-icon">圖示</th>
                <th>品項</th>
                <th class="col-currency">貨幣</th>
                <th class="col-slots">名額</th>
                <th class="col-floor">底價</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="lot in round.lots" :key="`${round.roundId}_${lot.id}`">
                <td class="col-icon">
                  <img
                    :src="withBase(lot.icon)"
                    :alt="lot.rawName"
                    width="28"
                    height="28"
                    class="auction-lot-icon"
                  />
                </td>
                <td class="col-name">
                  <span class="auction-lot-name">{{ lot.rawName }}</span>
                </td>
                <td class="col-currency">
                  <span class="auction-inline-currency">
                    <img
                      :src="withBase(lot.currency === 'diamond' ? '/textures/emoji/diamond.png' : '/textures/emoji/currency.png')"
                      :alt="lot.currency === 'diamond' ? '鑽石' : '貓幣'"
                      width="16"
                      height="16"
                      class="auction-emoji-icon"
                    />
                    {{ lot.currency === 'diamond' ? '鑽石' : '貓幣' }}
                  </span>
                </td>
                <td class="col-slots">{{ lot.slots }} 名額</td>
                <td class="col-floor">
                  <span class="auction-inline-currency">
                    {{ lot.floorPrice !== undefined ? lot.floorPrice.toLocaleString() : (lot.currency === 'diamond' ? '64／格' : '100／格') }}
                    <img
                      :src="withBase(lot.currency === 'diamond' ? '/textures/emoji/diamond.png' : '/textures/emoji/currency.png')"
                      :alt="lot.currency === 'diamond' ? '鑽石' : '貓幣'"
                      width="14"
                      height="14"
                      class="auction-emoji-icon"
                    />
                  </span>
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
import { AUCTION_ROUNDS, type AuctionCurrency, type AuctionRoundStatus } from '../data/auctionData'

type CurrencyFilter = 'all' | AuctionCurrency

const CURRENCY_OPTIONS: readonly { id: CurrencyFilter; label: string }[] = [
  { id: 'all', label: '全部貨幣' },
  { id: 'diamond', label: '鑽石' },
  { id: 'coin', label: '貓幣' }
]

const STATUS_LABEL: Record<AuctionRoundStatus, string> = {
  ended: '已結標',
  active: '開放中',
  upcoming: '預告'
}

const searchQuery = ref('')
const currencyFilter = ref<CurrencyFilter>('all')
const sortDesc = ref(true)

const filteredRounds = computed(() => {
  const q = searchQuery.value.toLowerCase()

  const mapped = AUCTION_ROUNDS.map((round) => {
    const roundMatch =
      !q ||
      round.endDate.toLowerCase().includes(q) ||
      round.theme.toLowerCase().includes(q)

    const lots = round.lots.filter((lot) => {
      if (currencyFilter.value !== 'all' && lot.currency !== currencyFilter.value) {
        return false
      }
      if (!q || roundMatch) return true
      return lot.rawName.toLowerCase().includes(q)
    })

    return {
      ...round,
      lots
    }
  }).filter((round) => round.lots.length > 0)

  return sortDesc.value
    ? [...mapped].sort((a, b) => b.endDate.localeCompare(a.endDate))
    : [...mapped].sort((a, b) => a.endDate.localeCompare(b.endDate))
})
</script>

<style scoped>
.auction-history {
  margin: 16px 0 24px;
}

.auction-history-controls {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  align-items: center;
  margin-bottom: 16px;
}

.auction-history-search {
  flex: 1 1 220px;
  min-width: 180px;
  padding: 7px 12px;
  border-radius: 8px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
  font-size: 14px;
}

.auction-history-search:focus {
  outline: none;
  border-color: var(--vp-c-brand-1);
}

.auction-history-filters {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.auction-filter-btn,
.auction-sort-btn {
  padding: 6px 12px;
  border-radius: 8px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-2);
  font-size: 13px;
  cursor: pointer;
  transition: border-color 0.15s ease, background-color 0.15s ease, color 0.15s ease;
}

.auction-filter-btn:hover,
.auction-sort-btn:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-text-1);
}

.auction-filter-btn.active {
  border-color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
  font-weight: 600;
}

.auction-history-empty {
  padding: 24px;
  text-align: center;
  border: 1px dashed var(--vp-c-divider);
  border-radius: 10px;
  color: var(--vp-c-text-2);
}

.auction-rounds-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.auction-round-card {
  border: 1px solid var(--vp-c-divider);
  border-radius: 10px;
  background: var(--vp-c-bg-soft);
  overflow: hidden;
}

.auction-round-header {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 12px 16px;
  border-bottom: 1px solid var(--vp-c-divider);
}

.auction-round-title-group {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 10px;
}

.auction-round-date {
  font-weight: 700;
  color: var(--vp-c-text-1);
  font-variant-numeric: tabular-nums;
}

.auction-round-theme {
  font-size: 14px;
  color: var(--vp-c-text-2);
}

.auction-status-badge {
  padding: 2px 10px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 600;
  border: 1px solid var(--vp-c-divider);
  color: var(--vp-c-text-2);
  background: var(--vp-c-bg);
}

.auction-status-badge.is-active {
  color: var(--vp-c-green-1, #18794e);
  border-color: var(--vp-c-green-2, #299764);
  background: var(--vp-c-green-soft, rgba(16, 185, 129, 0.14));
}

.auction-status-badge.is-upcoming {
  color: var(--vp-c-brand-1);
  border-color: var(--vp-c-brand-2);
  background: var(--vp-c-brand-soft);
}

.auction-table-wrap {
  overflow-x: auto;
}

.auction-table {
  width: 100%;
  margin: 0;
  border-collapse: collapse;
  display: table;
  font-size: 14px;
}

.auction-table thead tr {
  background: transparent;
}

.auction-table th,
.auction-table td {
  border: none;
  border-bottom: 1px solid var(--vp-c-divider);
  padding: 8px 12px;
  text-align: left;
  vertical-align: middle;
  white-space: nowrap;
}

.auction-table tbody tr:last-child td {
  border-bottom: none;
}

.auction-table th {
  font-size: 12px;
  font-weight: 600;
  color: var(--vp-c-text-2);
}

.auction-table .col-icon {
  width: 52px;
  text-align: center;
}

.auction-lot-icon,
.auction-emoji-icon {
  image-rendering: pixelated;
  image-rendering: crisp-edges;
  display: inline-block;
  vertical-align: middle;
}

.auction-lot-name {
  font-weight: 600;
  color: var(--vp-c-text-1);
}

.auction-inline-currency {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}
</style>
