<template>
  <div class="mc-mobile-detail-card">
    <div class="mc-detail-header">
      <slot name="icon">
        <img
          v-if="icon"
          :src="withBase(icon)"
          :alt="iconAlt ?? ''"
          class="mc-detail-icon"
          :class="{ 'is-enchanted': enchanted }"
        />
      </slot>
      <div class="mc-detail-title" v-html="format(title)"></div>
      <button
        type="button"
        class="mc-detail-close"
        aria-label="關閉詳情"
        @click="emit('close')"
      >✕</button>
    </div>
    <div v-if="lore" class="mc-detail-lore" v-html="format(lore)"></div>
    <div v-if="$slots.actions" class="mc-detail-actions">
      <slot name="actions" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { withBase } from 'vitepress'

defineProps<{
  icon?: string
  iconAlt?: string
  enchanted?: boolean
  title: string
  lore?: string
  format: (text: string) => string
}>()

const emit = defineEmits<{
  close: []
}>()
</script>
