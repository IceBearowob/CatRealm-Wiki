<template>
  <!-- 僅於開啟後掛載 Teleport，避免 SSR hydration mismatch -->
  <Teleport v-if="open" to="body">
    <div
      class="cr-cat-modal-backdrop"
      role="dialog"
      aria-modal="true"
      :aria-label="title"
      @click.self="emit('close')"
    >
      <div class="cr-cat-modal">
        <div class="cr-cat-modal-header">
          <div class="cr-cat-modal-header-text">
            <div class="cr-cat-modal-title">{{ title }}</div>
            <code class="cr-cat-modal-id">{{ idText }}</code>
          </div>
          <button
            type="button"
            class="cr-cat-modal-close"
            aria-label="關閉視窗"
            @click="emit('close')"
          >
            ✕
          </button>
        </div>

        <div ref="modalBodyRef" class="cr-cat-modal-body">
          <slot />
        </div>

        <div class="cr-cat-modal-nav">
          <button
            type="button"
            class="cr-cat-nav-btn"
            :disabled="total <= 1"
            @click="emit('step', -1)"
          >
            {{ prevLabel }}
          </button>
          <span class="cr-cat-nav-index">
            {{ currentIndex + 1 }} / {{ total }}
          </span>
          <button
            type="button"
            class="cr-cat-nav-btn"
            :disabled="total <= 1"
            @click="emit('step', 1)"
          >
            {{ nextLabel }}
          </button>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'

const props = withDefaults(
  defineProps<{
    open: boolean
    title: string
    idText: string
    currentIndex: number
    total: number
    resetScrollKey?: string | null
    prevLabel?: string
    nextLabel?: string
  }>(),
  {
    resetScrollKey: null,
    prevLabel: '← 上一隻',
    nextLabel: '下一隻 →'
  }
)

const emit = defineEmits<{
  close: []
  step: [delta: number]
}>()

const modalBodyRef = ref<HTMLElement | null>(null)
let previousBodyOverflow: string | null = null

function lockBodyScroll() {
  if (typeof document === 'undefined') return
  if (previousBodyOverflow === null) {
    previousBodyOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
  }
}

function unlockBodyScroll() {
  if (typeof document === 'undefined') return
  if (previousBodyOverflow !== null) {
    document.body.style.overflow = previousBodyOverflow
    previousBodyOverflow = null
  }
}

watch(
  () => props.open,
  (open) => {
    if (open) lockBodyScroll()
    else unlockBodyScroll()
  }
)

watch(
  () => props.resetScrollKey,
  () => {
    if (modalBodyRef.value) {
      modalBodyRef.value.scrollTop = 0
    }
  }
)

function handleKeydown(e: KeyboardEvent) {
  if (!props.open) return
  if (e.key === 'Escape') emit('close')
  else if (e.key === 'ArrowLeft') emit('step', -1)
  else if (e.key === 'ArrowRight') emit('step', 1)
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleKeydown)
  unlockBodyScroll()
})
</script>
