<template>
  <McPagedGridGui
    :bg="bg"
    :pages="pages"
    :items="items"
    :initial-page="initialPage"
    aria-label="圖鑑介面"
    prev-label="圖鑑上頁"
    next-label="圖鑑下頁"
    mobile-hint="點擊圖鑑格子查看詳細資訊"
    tooltip-lore-gap="compact"
    :page-buttons="fieldGuidePageButtons"
  />
</template>

<script setup lang="ts">
import type { FieldGuideItem } from '../data/types'
import McPagedGridGui, { type McPagedGridPageButtons } from './McPagedGridGui.vue'

withDefaults(
  defineProps<{
    bg?: string
    pages?: FieldGuideItem[][]
    items?: FieldGuideItem[]
    initialPage?: number
  }>(),
  {
    bg: '/textures/gui/field_guide/enchant.png',
    pages: undefined,
    items: () => [],
    initialPage: 1
  }
)

const fieldGuidePageButtons: McPagedGridPageButtons = {
  prevX: 118,
  nextX: 138,
  y: 119,
  size: 16,
  useHighlightBox: false
}
</script>
