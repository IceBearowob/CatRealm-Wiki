<template>
  <div class="mc-sim-audio">
    <button
      type="button"
      class="mc-sim-audio-btn"
      :aria-label="isMuted || effectiveVolume === 0 ? unmuteLabel : muteLabel"
      :aria-pressed="isMuted || effectiveVolume === 0"
      @click="emit('toggleMute')"
    >
      {{ volumeIcon }}
    </button>
    <input
      type="range"
      min="0"
      max="100"
      step="5"
      class="mc-sim-audio-slider"
      :aria-label="sliderLabel"
      :value="effectiveVolume"
      @input="emit('volumeInput', $event)"
    />
    <span class="mc-sim-audio-value">{{ effectiveVolume }}%</span>
  </div>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    effectiveVolume: number
    isMuted: boolean
    volumeIcon: string
    muteLabel?: string
    unmuteLabel?: string
    sliderLabel?: string
  }>(),
  {
    muteLabel: '靜音音效',
    unmuteLabel: '開啟音效',
    sliderLabel: '音效音量'
  }
)

const emit = defineEmits<{
  toggleMute: []
  volumeInput: [event: Event]
}>()
</script>

<style scoped>
.mc-sim-audio {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  border-radius: 6px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  font-size: 13px;
  color: var(--vp-c-text-2);
}

.mc-sim-audio-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  width: 20px;
  height: 20px;
  border: none;
  background: transparent;
  font-size: 14px;
  line-height: 1;
  cursor: pointer;
  color: inherit;
}

.mc-sim-audio-slider {
  width: 76px;
  margin: 0;
  cursor: pointer;
  accent-color: var(--vp-c-brand-1);
}

.mc-sim-audio-value {
  min-width: 36px;
  text-align: right;
  font-size: 12px;
  font-variant-numeric: tabular-nums;
  color: var(--vp-c-text-2);
}
</style>
