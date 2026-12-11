<template>
  <div v-if="versionText" class="cr-page-version-bar">
    <span class="cr-page-version-badge">
      <span class="cr-page-version-label">資料版本</span>
      <code class="cr-page-version-value">{{ versionText }}</code>
    </span>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useData } from 'vitepress'

const { theme } = useData<{ dataVersion?: string }>()

const versionText = computed(() => {
  const raw = theme.value?.dataVersion
  if (raw === undefined || raw === null) return ''
  return String(raw).trim()
})
</script>

<style scoped>
.cr-page-version-bar {
  display: flex;
  align-items: center;
  margin-bottom: 12px;
}

.cr-page-version-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 3px 10px;
  border-radius: 999px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-2);
  font-size: 12px;
  line-height: 1.4;
}

.cr-page-version-label {
  font-weight: 500;
}

.cr-page-version-value {
  font-family: var(--vp-font-family-mono);
  font-weight: 600;
  color: var(--vp-c-brand-1);
  background: transparent;
  padding: 0;
}
</style>
