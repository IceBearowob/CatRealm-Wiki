<template>
  <div class="cr-cat-toolbar">
    <div class="cr-cat-top-row">
      <div class="cr-cat-search-box" :class="searchBoxClass">
        <input
          :value="modelValue"
          type="text"
          class="cr-cat-search-input"
          :placeholder="placeholder"
          :aria-label="ariaLabel || placeholder"
          @input="emit('update:modelValue', ($event.target as HTMLInputElement).value)"
        />
        <button
          v-if="modelValue"
          type="button"
          class="cr-cat-clear-btn"
          aria-label="清除搜尋"
          @click="emit('update:modelValue', '')"
        >
          ✕
        </button>
      </div>

      <div class="cr-cat-status">
        <slot name="status-prefix" />
        <span class="cr-cat-count">
          <slot name="count">
            顯示 <strong>{{ filteredCount }}</strong> / {{ totalCount }} {{ unitLabel }}
          </slot>
        </span>
        <button
          v-if="hasActiveFilter"
          type="button"
          class="cr-cat-reset-btn"
          @click="emit('reset')"
        >
          清除篩選
        </button>
      </div>
    </div>

    <div v-if="$slots.filters" class="cr-cat-filter-rows">
      <slot name="filters" />
    </div>
  </div>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    modelValue: string
    placeholder: string
    ariaLabel?: string
    searchBoxClass?: string
    filteredCount?: number
    totalCount?: number
    unitLabel?: string
    hasActiveFilter: boolean
  }>(),
  {
    ariaLabel: '',
    searchBoxClass: '',
    filteredCount: 0,
    totalCount: 0,
    unitLabel: '種'
  }
)

const emit = defineEmits<{
  'update:modelValue': [value: string]
  reset: []
}>()
</script>
