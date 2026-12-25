<template>
  <McPagedGridGui
    :bg="guide.bg"
    :pages="guide.pages"
    aria-label="圖鑑介面"
    prev-label="圖鑑上頁"
    next-label="圖鑑下頁"
    mobile-hint="點擊圖鑑格子查看詳細資訊"
    tooltip-lore-gap="compact"
    :page-buttons="fieldGuidePageButtons"
  />
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { FIELD_GUIDE_MAP, type FieldGuideCategory } from '../data/fieldGuides'
import McPagedGridGui, { type McPagedGridPageButtons } from './McPagedGridGui.vue'

const props = defineProps<{
  category: FieldGuideCategory
}>()

const guide = computed(() => FIELD_GUIDE_MAP[props.category])

const fieldGuidePageButtons: McPagedGridPageButtons = {
  prevX: 118,
  nextX: 138,
  y: 119,
  size: 16,
  useHighlightBox: false
}
</script>
