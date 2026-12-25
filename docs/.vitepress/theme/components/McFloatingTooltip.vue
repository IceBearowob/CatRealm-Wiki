<template>
  <div
    ref="el"
    class="mc-floating-tooltip"
    :class="[
      extraClass,
      { visible: tooltip.visible, 'placement-bottom': tooltip.placement === 'bottom' }
    ]"
    :style="{ left: tooltip.x + 'px', top: tooltip.y + 'px' }"
  >
    <div class="tooltip-title" v-html="format(tooltip.title)"></div>
    <div v-if="tooltip.lore" class="tooltip-lore" v-html="format(tooltip.lore)"></div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import type { McTooltipState } from '../utils/useMcTooltip'

defineProps<{
  tooltip: McTooltipState
  format: (text: string) => string
  extraClass?: string | Record<string, boolean>
}>()

const el = ref<HTMLElement | null>(null)
defineExpose({ el })
</script>
