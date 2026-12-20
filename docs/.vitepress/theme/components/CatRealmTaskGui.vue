<template>
  <McReelPreviewGui
    bg="/textures/gui/task.png"
    label="每日任務介面預覽"
    :width="176"
    :height="72"
    :slots="SLOTS"
    mobile-hint="點擊上方圖示查看每日任務條件、進度與獎勵"
    :emoji-map="inlineEmojiMap"
  />
</template>

<script setup lang="ts">
import { pickMcEmojis } from '../utils/mcEmoji'
import type { McGuiPreviewSlot } from '../utils/mcReelGui'
import McReelPreviewGui from './McReelPreviewGui.vue'

const inlineEmojiMap = pickMcEmojis(['currency', 'rank'])

const SLOTS: readonly McGuiPreviewSlot[] = [
  {
    key: 'task_slot_0',
    x: 43,
    y: 23,
    icon: '/textures/item/menu/task/entry_on.png',
    alt: '在悠閒釣魚捕獲魚貨',
    title: '&f在悠閒釣魚捕獲魚貨',
    lore: '&f徒手、網子與釣竿都算，放回去的再抓不算\n\n&f0 / 5 隻\n&f獎勵 &615 [currency]&f、&c60 [rank]'
  },
  {
    key: 'task_slot_1',
    x: 79,
    y: 23,
    icon: '/textures/item/menu/task/entry_on.png',
    alt: '完成休閒跑酷',
    title: '&f完成休閒跑酷',
    lore: '&f0 / 1 場\n&f獎勵 &620 [currency]&f、&c80 [rank]'
  },
  {
    key: 'task_slot_2',
    x: 115,
    y: 23,
    icon: '/textures/item/menu/task/entry_on.png',
    alt: '遊玩小遊戲場並總存活超過 60 秒或贏得冠軍',
    title: '&f遊玩小遊戲場並總存活超過 60 秒或贏得冠軍',
    lore: '&f存活時間在一天內的每場累計，贏得冠軍直接完成\n\n&f0 / 60 秒\n&f獎勵 &620 [currency]&f、&c80 [rank]'
  }
]
</script>
