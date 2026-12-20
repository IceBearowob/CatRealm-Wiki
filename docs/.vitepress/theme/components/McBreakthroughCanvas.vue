<template>
  <div
    class="mc-bt-canvas"
    :style="{ backgroundImage: `url(${withBase('/textures/gui/enchant_breakthrough.png')})` }"
  >
    <div
      v-for="slot in slots"
      :key="slot.key"
      :data-slot="slot.key"
      :role="slot.interactive !== false ? 'button' : undefined"
      :tabindex="slot.interactive !== false ? 0 : undefined"
      :aria-label="slot.interactive !== false ? (slot.ariaLabel ?? slot.rawName) : undefined"
      :aria-expanded="slot.expanded"
      :aria-hidden="slot.interactive === false ? 'true' : undefined"
      class="mc-pos-item mc-bt-slot"
      :class="{
        'is-non-interactive': slot.interactive === false,
        'is-locked': !!slot.locked,
        selected: slot.interactive !== false && !!slot.selected
      }"
      :style="{
        left: (slot.x / 176) * 100 + '%',
        top: (slot.y / 90) * 100 + '%',
        width: (18 / 176) * 100 + '%',
        height: (18 / 90) * 100 + '%'
      }"
      @mouseenter="slot.interactive !== false && emit('slotHover', $event, slot)"
      @mouseleave="slot.interactive !== false && emit('slotLeave')"
      @focus="slot.interactive !== false && emit('slotHover', $event as unknown as MouseEvent, slot)"
      @blur="slot.interactive !== false && emit('slotLeave')"
      @click="slot.interactive !== false && emit('slotClick', slot)"
      @keydown.enter.prevent="slot.interactive !== false && emit('slotClick', slot)"
      @keydown.space.prevent="slot.interactive !== false && emit('slotClick', slot)"
    >
      <div v-if="slot.interactive !== false" class="mc-slot-highlight"></div>
      <img
        v-if="slot.icon"
        :src="withBase(slot.icon)"
        :alt="slot.rawName"
        class="mc-pixel-icon"
        :class="{ 'is-enchanted': slot.enchanted }"
      />
      <span
        v-if="slot.count"
        class="mc-item-count"
        :class="{ 'is-compact': slot.count.length >= 4 }"
        aria-hidden="true"
      >{{ slot.count }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { withBase } from 'vitepress'

export interface McBreakthroughSlot {
  key: string
  x: number
  y: number
  icon?: string
  rawName: string
  ariaLabel?: string
  title: string
  lore: string
  count?: string
  enchanted?: boolean
  interactive?: boolean
  locked?: boolean
  expanded?: boolean
  selected?: boolean
}

defineProps<{
  slots: readonly McBreakthroughSlot[]
}>()

const emit = defineEmits<{
  slotHover: [event: MouseEvent, slot: McBreakthroughSlot]
  slotLeave: []
  slotClick: [slot: McBreakthroughSlot]
}>()
</script>

<style scoped>
/* 核心畫布：176x90，3 倍像素比 (528x270) */
.mc-bt-canvas {
  position: relative;
  width: 100%;
  max-width: 528px;
  height: auto;
  aspect-ratio: 176 / 90;
  background-size: 100% 100%;
  background-repeat: no-repeat;
  image-rendering: pixelated;
  image-rendering: crisp-edges;
  filter: drop-shadow(0 10px 24px rgba(0, 0, 0, 0.45));
}

.mc-bt-slot {
  cursor: pointer;
}

.mc-bt-slot.is-non-interactive {
  cursor: default;
  pointer-events: none;
}

.mc-bt-slot.is-locked {
  cursor: wait;
}

.mc-bt-slot.selected .mc-slot-highlight {
  opacity: 1;
  background-color: rgba(255, 255, 255, 0.35);
  box-shadow: inset 0 0 0 2px #ffaa00;
}

@media (hover: hover) {
  .mc-bt-slot:not(.is-non-interactive):hover .mc-slot-highlight {
    opacity: 1;
  }
}

/* Minecraft 物品堆疊數量文字 */
.mc-item-count {
  position: absolute;
  right: calc(1 / 18 * 100%);
  bottom: 0;
  z-index: 3;
  pointer-events: none;
  white-space: nowrap;
  font-family: 'Minecraft', 'Noto Sans TC', 'Microsoft JhengHei', monospace;
  font-size: clamp(11px, 3.3vw, 17px);
  font-weight: 700;
  line-height: 1;
  color: #ffffff;
  text-shadow: 2px 2px 0 #3f3f3f;
}

.mc-item-count.is-compact {
  font-size: clamp(8px, 2.3vw, 12px);
}
</style>
