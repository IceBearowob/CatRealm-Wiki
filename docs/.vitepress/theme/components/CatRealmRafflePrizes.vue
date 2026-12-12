<template>
  <McPagedGridGui
    :bg="bgPath"
    :pages="pages"
    :aria-label="poolLabel"
    :reset-page-key="props.pool"
    prev-label="獎品清單上頁"
    next-label="獎品清單下頁"
    mobile-hint="點擊上方獎品查看出現機率，點擊右下角箭頭切換頁數"
    tooltip-lore-gap="relaxed"
  />
</template>

<script setup lang="ts">
import { computed } from 'vue'
import {
  COIN_RAFFLE_PAGES,
  DIAMOND_RAFFLE_PAGES,
  type RafflePoolId
} from '../data/raffleData'
import McPagedGridGui from './McPagedGridGui.vue'

const props = defineProps<{
  pool: RafflePoolId
}>()

const pages = computed(() =>
  props.pool === 'diamond' ? DIAMOND_RAFFLE_PAGES : COIN_RAFFLE_PAGES
)

const bgPath = computed(() =>
  props.pool === 'diamond'
    ? '/textures/gui/raffle_diamond_prizes.png'
    : '/textures/gui/raffle_prizes.png'
)

const poolLabel = computed(() =>
  props.pool === 'diamond' ? '鑽石抽獎獎品清單介面' : '貓幣抽獎獎品清單介面'
)
</script>
