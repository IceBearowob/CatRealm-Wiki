<template>
  <div class="mc-craft-wrap">
    <div class="mc-craft-panel" role="group" :aria-label="panelLabel">
      <div class="mc-craft-body">
        <div class="mc-craft-grid" aria-label="合成材料格">
          <div
            v-for="(slot, idx) in normalizedSlots"
            :key="idx"
            class="mc-craft-slot"
            :class="{
              'is-filled': Boolean(slot),
              selected: isMobileView && slot !== null && selectedSlot === slot
            }"
            :role="slot ? 'button' : undefined"
            :tabindex="slot ? 0 : undefined"
            :aria-label="slotLabel(slot) || '空格'"
            @mouseenter="slot && showTooltip($event, slotLabel(slot))"
            @mouseleave="hideTooltip"
            @focus="slot && onSlotFocus($event, slot)"
            @blur="hideTooltip"
            @click="slot && onSlotClick(slot)"
            @keydown.enter.prevent="slot && onSlotClick(slot)"
            @keydown.space.prevent="slot && onSlotClick(slot)"
          >
            <img
              v-if="slot"
              :src="withBase(slot.icon)"
              :alt="slot.name"
              width="32"
              height="32"
              draggable="false"
            />
            <span v-if="slot && slot.count && slot.count > 1" class="mc-craft-count">{{ slot.count }}</span>
          </div>
        </div>

        <div class="mc-craft-arrow-wrap">
          <svg class="mc-craft-arrow" viewBox="0 0 22 15" width="44" height="30" aria-hidden="true">
            <path d="M0 5H13V0L22 7.5L13 15V10H0Z" fill="#8b8b8b" />
          </svg>
          <span v-if="props.shapeless" class="mc-craft-shapeless" title="材料可放於工作台任意格位">無序</span>
        </div>

        <div
          class="mc-craft-slot mc-craft-output is-filled"
          :class="{ selected: isMobileView && selectedSlot === output }"
          role="button"
          tabindex="0"
          :aria-label="slotLabel(output)"
          @mouseenter="showTooltip($event, slotLabel(output))"
          @mouseleave="hideTooltip"
          @focus="onSlotFocus($event, output)"
          @blur="hideTooltip"
          @click="onSlotClick(output)"
          @keydown.enter.prevent="onSlotClick(output)"
          @keydown.space.prevent="onSlotClick(output)"
        >
          <img
            :src="withBase(output.icon)"
            :alt="output.name"
            width="36"
            height="36"
            draggable="false"
          />
          <span v-if="output.count && output.count > 1" class="mc-craft-count">{{ output.count }}</span>
        </div>
      </div>
    </div>

    <McMobileDetailCard
      v-if="isMobileView && selectedSlot"
      :icon="selectedSlot.icon"
      :icon-alt="selectedSlot.name"
      :title="slotLabel(selectedSlot)"
      :format="formatText"
      @close="selectedSlot = null"
    />

    <McFloatingTooltip
      ref="tooltipRef"
      :tooltip="tooltip"
      :format="formatText"
    />
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { withBase } from 'vitepress'
import { formatMinecraftText } from '../utils/minecraftText'
import { useMcTooltip } from '../utils/useMcTooltip'
import McFloatingTooltip from './McFloatingTooltip.vue'
import McMobileDetailCard from './McMobileDetailCard.vue'

export interface CraftingSlotItem {
  icon: string
  name: string
  count?: number
}

const props = withDefaults(
  defineProps<{
    slots: (CraftingSlotItem | null | undefined)[]
    output: CraftingSlotItem
    shapeless?: boolean
  }>(),
  {
    shapeless: false
  }
)

const normalizedSlots = computed(() =>
  Array.from({ length: 9 }, (_, i) => props.slots[i] ?? null)
)

const panelLabel = computed(() => {
  const mode = props.shapeless ? '（無序合成）' : ''
  return `合成配方${mode}：${props.output.name}`
})

const { tooltipRef, tooltip, isMobileView, showTooltip, hideTooltip } = useMcTooltip()
const selectedSlot = ref<CraftingSlotItem | null>(null)

watch(isMobileView, (mobile) => {
  if (!mobile) {
    selectedSlot.value = null
  }
})

function formatText(text: string): string {
  return formatMinecraftText(text)
}

function onSlotFocus(event: FocusEvent, slot: CraftingSlotItem) {
  if (isMobileView.value) return
  showTooltip(event as unknown as MouseEvent, slotLabel(slot))
}

function onSlotClick(slot: CraftingSlotItem) {
  if (!isMobileView.value) return
  selectedSlot.value = selectedSlot.value === slot ? null : slot
}

function slotLabel(slot: CraftingSlotItem | null): string {
  if (!slot) return ''
  return slot.count && slot.count > 1 ? `${slot.name} × ${slot.count}` : slot.name
}
</script>

<style scoped>
.mc-craft-wrap {
  margin: 12px 0 16px;
  overflow-x: auto;
}

.mc-craft-panel {
  display: inline-block;
  padding: 14px;
  background: #c6c6c6;
  border: 2px solid #000;
  border-radius: 2px;
  box-shadow:
    inset 2px 2px 0 #fff,
    inset -2px -2px 0 #555;
  user-select: none;
}

.mc-craft-body {
  display: flex;
  align-items: center;
  gap: 14px;
}

.mc-craft-grid {
  display: grid;
  grid-template-columns: repeat(3, 46px);
  grid-template-rows: repeat(3, 46px);
  gap: 0;
}

.mc-craft-slot {
  position: relative;
  width: 46px;
  height: 46px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #8b8b8b;
  box-shadow:
    inset 2px 2px 0 #373737,
    inset -2px -2px 0 #fff;
}

.mc-craft-slot.is-filled {
  cursor: pointer;
}

.mc-craft-slot.selected {
  box-shadow:
    inset 0 0 0 2px #ffaa00,
    inset 2px 2px 0 #373737,
    inset -2px -2px 0 #fff;
}

.mc-craft-arrow-wrap {
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
}

.mc-craft-shapeless {
  font-size: 11px;
  font-weight: 700;
  line-height: 1.2;
  color: #404040;
  background: rgba(255, 255, 255, 0.55);
  border: 1px solid #7a7a7a;
  border-radius: 2px;
  padding: 1px 5px;
}

.mc-craft-slot:hover::after {
  content: '';
  position: absolute;
  inset: 2px;
  background: rgba(255, 255, 255, 0.25);
  pointer-events: none;
}

.mc-craft-slot img {
  display: block;
  width: 32px;
  height: 32px;
  max-width: none;
  image-rendering: pixelated;
  image-rendering: crisp-edges;
}

.mc-craft-arrow {
  flex-shrink: 0;
  display: block;
  shape-rendering: crispEdges;
}

.mc-craft-output {
  width: 58px;
  height: 58px;
}

.mc-craft-output img {
  width: 36px;
  height: 36px;
}

.mc-craft-count {
  position: absolute;
  right: 4px;
  bottom: 2px;
  font-family: 'Minecraft', 'Noto Sans TC', 'Microsoft JhengHei', monospace;
  font-size: 0.92rem;
  font-weight: 700;
  line-height: 1;
  color: #fff;
  text-shadow: 2px 2px 0 #3f3f3f;
  pointer-events: none;
}

@media (max-width: 480px) {
  .mc-craft-panel {
    padding: 10px;
  }

  .mc-craft-body {
    gap: 10px;
  }

  .mc-craft-grid {
    grid-template-columns: repeat(3, 40px);
    grid-template-rows: repeat(3, 40px);
  }

  .mc-craft-slot {
    width: 40px;
    height: 40px;
  }

  .mc-craft-slot img {
    width: 28px;
    height: 28px;
  }

  .mc-craft-arrow {
    width: 34px;
    height: 24px;
  }

  .mc-craft-output {
    width: 50px;
    height: 50px;
  }

  .mc-craft-output img {
    width: 32px;
    height: 32px;
  }
}
</style>
