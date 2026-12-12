<template>
  <McPagedGridGui
    bg="/textures/gui/land_odds.png"
    :pages="LAND_ODDS_PAGES"
    :extra-slots="extraSlots"
    aria-label="領地抽選機率介面"
    prev-label="機率上頁"
    next-label="機率下頁"
    mobile-hint="點擊格子或下方「?」查看抽選機率資訊"
    tooltip-lore-gap="relaxed"
  />
</template>

<script setup lang="ts">
import { LAND_ODDS_PAGES, LAND_ODDS_SUMMARY } from '../data/landOddsData'
import McPagedGridGui, { type McPagedGridExtraSlot } from './McPagedGridGui.vue'

const extraSlots: McPagedGridExtraSlot[] = [
  {
    key: 'summary',
    x: 79,
    y: 118,
    icon: '/textures/item/menu/question.png',
    rawName: LAND_ODDS_SUMMARY.rawName,
    title: LAND_ODDS_SUMMARY.title,
    lore: LAND_ODDS_SUMMARY.lore,
    ariaLabel: '抽選機率總覽'
  }
]
</script>
