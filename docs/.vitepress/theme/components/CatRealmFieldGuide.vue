<template>
  <CatRealmFieldGuideGrid
    :bg="guide.bg"
    :pages="guide.pages"
  />
</template>

<script setup lang="ts">
import { computed } from 'vue'
import CatRealmFieldGuideGrid from './CatRealmFieldGuideGrid.vue'
import { FIELD_GUIDE_MAP, type FieldGuideCategory } from '../data/fieldGuides'

const props = defineProps<{
  category: FieldGuideCategory
}>()

const guide = computed(() => FIELD_GUIDE_MAP[props.category])
</script>
