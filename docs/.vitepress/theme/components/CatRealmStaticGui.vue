<template>
  <McReelPreviewGui
    :bg="config.bg"
    :label="config.label"
    :width="config.width"
    :height="config.height"
    :slots="config.slots"
    :mobile-hint="config.mobileHint"
    :emoji-map="config.emojiMap"
  />
</template>

<script setup lang="ts">
import { computed } from 'vue'
import {
  STATIC_GUI_PRESETS,
  type StaticGuiPreset,
  type StaticGuiPresetKey
} from '../data/staticGuiPresets'
import McReelPreviewGui from './McReelPreviewGui.vue'

const props = defineProps<{
  preset: StaticGuiPresetKey
}>()

const config = computed<StaticGuiPreset>(() => STATIC_GUI_PRESETS[props.preset])
</script>
