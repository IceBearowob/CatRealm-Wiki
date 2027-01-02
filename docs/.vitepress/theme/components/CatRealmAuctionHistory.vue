<template>
  <div class="cr-hist-wrap">
    <section class="cr-hist-current-block" aria-label="當前競標">
      <div class="cr-hist-section-head">
        <h2 class="cr-hist-section-title">當前競標</h2>
        <span class="cr-hist-section-note">每週日 20:30（UTC+8）截標並開啟下一輪</span>
      </div>

      <article v-if="currentRound" class="cr-hist-card is-current">
        <header class="cr-hist-card-header">
          <div class="cr-hist-title-group">
            <span class="cr-hist-title">{{ currentRound.dateRange }}</span>
            <span class="cr-hist-sub">{{ currentRound.theme }}</span>
          </div>
          <div class="cr-hist-card-meta">
            <span v-if="currentCountdown" class="cr-hist-countdown">{{ currentCountdown }}</span>
            <span class="cr-hist-status-badge is-active">{{ STATUS_LABEL.active }}</span>
          </div>
        </header>

        <div class="cr-hist-table-wrap">
          <table class="cr-hist-table">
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
              <tr v-for="lot in currentRound.lots" :key="`current_${currentRound.roundId}_${lot.id}`">
                <td class="col-icon">
                  <img
                    :src="withBase(lot.icon)"
                    :alt="lot.rawName"
                    width="28"
                    height="28"
                    loading="lazy"
                    decoding="async"
                    class="cr-hist-icon"
                  />
                </td>
                <td class="col-name">
                  <span class="cr-hist-item-name">{{ lot.rawName }}</span>
                </td>
                <td class="col-currency">
                  <span class="cr-hist-inline">
                    <img
                      :src="withBase(currencyIcon(lot.currency))"
                      :alt="currencyLabel(lot.currency)"
                      width="16"
                      height="16"
                      class="cr-hist-icon"
                    />
                    {{ currencyLabel(lot.currency) }}
                  </span>
                </td>
                <td class="col-slots">{{ lot.slots }} 名額</td>
                <td class="col-floor">
                  <span class="cr-hist-inline">
                    {{ formatFloorPrice(lot.currency, lot.floorPrice) }}
                    <img
                      :src="withBase(currencyIcon(lot.currency))"
                      :alt="currencyLabel(lot.currency)"
                      width="14"
                      height="14"
                      class="cr-hist-icon"
                    />
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </article>

      <div v-else class="cr-hist-empty">
        目前沒有開放中的競標輪次。
      </div>
    </section>

    <div class="cr-hist-section-head">
      <h2 class="cr-hist-section-title">所有競標輪次</h2>
    </div>

    <div class="cr-hist-controls">
      <input
        v-model.trim="searchQuery"
        type="search"
        class="cr-hist-search"
        placeholder="搜尋家具名稱、主題或日期…"
        aria-label="搜尋歷史競標紀錄"
      />
      <div class="cr-hist-filters" role="group" aria-label="貨幣篩選">
        <button
          v-for="opt in CURRENCY_OPTIONS"
          :key="opt.id"
          type="button"
          class="cr-hist-filter-btn"
          :class="{ active: currencyFilter === opt.id }"
          :aria-pressed="currencyFilter === opt.id"
          @click="currencyFilter = opt.id"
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
        {{ sortDesc ? '日期：新 → 舊' : '日期：舊 → 新' }}
      </button>
    </div>

    <div v-if="filteredRounds.length === 0" class="cr-hist-empty">
      找不到符合條件的競標紀錄。
    </div>

    <div v-else class="cr-hist-list">
      <section
        v-for="round in filteredRounds"
        :key="round.roundId"
        class="cr-hist-card"
        :class="{ 'is-current': round.status === 'active' }"
      >
        <header class="cr-hist-card-header">
          <div class="cr-hist-title-group">
            <span class="cr-hist-title">{{ round.dateRange }}</span>
            <span class="cr-hist-sub">{{ round.theme }}</span>
          </div>
          <span class="cr-hist-status-badge" :class="`is-${round.status}`">
            {{ STATUS_LABEL[round.status] }}
          </span>
        </header>

        <div class="cr-hist-table-wrap">
          <table class="cr-hist-table">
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
                    loading="lazy"
                    decoding="async"
                    class="cr-hist-icon"
                  />
                </td>
                <td class="col-name">
                  <span class="cr-hist-item-name">{{ lot.rawName }}</span>
                </td>
                <td class="col-currency">
                  <span class="cr-hist-inline">
                    <img
                      :src="withBase(currencyIcon(lot.currency))"
                      :alt="currencyLabel(lot.currency)"
                      width="16"
                      height="16"
                      class="cr-hist-icon"
                    />
                    {{ currencyLabel(lot.currency) }}
                  </span>
                </td>
                <td class="col-slots">{{ lot.slots }} 名額</td>
                <td class="col-floor">
                  <span class="cr-hist-inline">
                    {{ formatFloorPrice(lot.currency, lot.floorPrice) }}
                    <img
                      :src="withBase(currencyIcon(lot.currency))"
                      :alt="currencyLabel(lot.currency)"
                      width="14"
                      height="14"
                      class="cr-hist-icon"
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
import {
  AUCTION_ROUNDS,
  formatAuctionDateRange,
  getAuctionRoundStatus,
  getAuctionRoundTimestamps,
  type AuctionCurrency,
  type AuctionRoundStatus
} from '../data/auctionData'
import { formatCountdown, useNow } from '../utils/useHistoryTime'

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
const nowMs = useNow(30_000)

function currencyIcon(currency: AuctionCurrency): string {
  return currency === 'diamond' ? '/textures/emoji/diamond.png' : '/textures/emoji/currency.png'
}

function currencyLabel(currency: AuctionCurrency): string {
  return currency === 'diamond' ? '鑽石' : '貓幣'
}

function formatFloorPrice(currency: AuctionCurrency, floorPrice?: number): string {
  if (floorPrice !== undefined) return floorPrice.toLocaleString()
  return currency === 'diamond' ? '64／格' : '100／格'
}

const resolvedRounds = computed(() =>
  AUCTION_ROUNDS.map((round) => ({
    ...round,
    status: nowMs.value === null ? round.status : getAuctionRoundStatus(round, nowMs.value),
    dateRange: formatAuctionDateRange(round)
  }))
)

const currentRound = computed(
  () => resolvedRounds.value.find((round) => round.status === 'active') ?? null
)

const currentCountdown = computed(() => {
  if (nowMs.value === null || !currentRound.value) return ''
  const { endMs } = getAuctionRoundTimestamps(currentRound.value)
  return formatCountdown(endMs - nowMs.value, '距截標剩餘')
})

const filteredRounds = computed(() => {
  const q = searchQuery.value.toLowerCase()

  const mapped = resolvedRounds.value
    .map((round) => {
      const roundMatch =
        !q ||
        round.dateRange.toLowerCase().includes(q) ||
        round.startDate.toLowerCase().includes(q) ||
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
    })
    .filter((round) => round.lots.length > 0)

  return sortDesc.value
    ? [...mapped].sort((a, b) => b.endDate.localeCompare(a.endDate))
    : [...mapped].sort((a, b) => a.endDate.localeCompare(b.endDate))
})
</script>
