<template>
  <McReelPreviewGui
    bg="/textures/gui/field_guide.png"
    label="圖鑑主選單介面預覽"
    :width="176"
    :height="54"
    :slots="SLOTS"
    mobile-hint="點擊上方圖示查看分類，或點按鈕前往對應圖鑑"
  />
</template>

<script setup lang="ts">
import { FIELD_GUIDE_LIST } from '../data/fieldGuides'
import type { McGuiPreviewSlot } from '../utils/mcReelGui'
import McReelPreviewGui from './McReelPreviewGui.vue'

const SLOTS: readonly McGuiPreviewSlot[] = FIELD_GUIDE_LIST.map((tab, idx) => ({
  key: tab.id,
  x: 25 + idx * 18,
  y: 23,
  icon: tab.menuIcon,
  alt: tab.rawName,
  title: tab.name,
  link: tab.link,
  actionLabel: `進入 ${tab.rawName} →`
}))
</script>
