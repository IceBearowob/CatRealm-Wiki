<template>
  <McReelPreviewGui
    v-if="resolvedView === 'trophy'"
    bg="/textures/gui/welfare/guide.png"
    label="引路人獎盃進度介面預覽"
    :width="176"
    :height="72"
    :slots="trophySlots"
    :tabs="WELFARE_STATE_TABS"
    :active-tab="trophyState"
    tabs-label="進度條狀態切換"
    :reset-key="trophyState"
    mobile-hint="點擊上方禮物盒或進度條查看各階段引路人獎盃條件"
    :emoji-map="trophyEmojiMap"
    @update:active-tab="onTrophyStateChange"
  />
  <McReelPreviewGui
    v-else
    bg="/textures/gui/companion.png"
    label="陪玩介面預覽"
    :width="176"
    :height="72"
    :slots="MAIN_SLOTS"
    mobile-hint="點擊上方圖示查看陪玩功能與獎盃說明"
    :emoji-map="inlineEmojiMap"
  />
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { pickMcEmojis } from '../utils/mcEmoji'
import type { McGuiPreviewSlot } from '../utils/mcReelGui'
import {
  WELFARE_STATE_TABS,
  buildWelfareProgressSlots,
  type WelfareBarTileKind,
  type WelfareGiftSpec,
  type WelfareProgressState
} from '../utils/welfareBar'
import McReelPreviewGui from './McReelPreviewGui.vue'

type CompanionGuiView = 'main' | 'trophy'

const props = withDefaults(
  defineProps<{
    view?: CompanionGuiView
  }>(),
  {
    view: 'main'
  }
)

const resolvedView = computed<CompanionGuiView>(() => (props.view === 'trophy' ? 'trophy' : 'main'))

const inlineEmojiMap = pickMcEmojis(['click'])
const trophyEmojiMap = pickMcEmojis(['check'], {
  check: { alt: '已寄出' }
})

const MAIN_SLOTS: readonly McGuiPreviewSlot[] = [
  {
    key: 'find-companion',
    x: 26,
    y: 24,
    w: 52,
    h: 34,
    fullBleed: true,
    detailIcon: '/textures/item/menu/root/companion.png',
    alt: '找人陪我',
    title: '&f找人陪我',
    lore: [
      '&f寫下想做的事，老玩家看到會來陪你。',
      '&f最多等 10 分鐘，等的時候可以照常玩。',
      '',
      '[click] &f發起陪玩'
    ].join('\n'),
    anchor: 'find-companion',
    actionLabel: '跳至找人陪我說明 ↓'
  },
  {
    key: 'guide-trophy',
    x: 79,
    y: 23,
    w: 18,
    h: 36,
    icon: '/textures/item/menu/companion/guide_trophy_none.png',
    detailIcon: '/textures/item/menu/companion/guide_trophy_none.png',
    alt: '引路人獎盃',
    title: '&f引路人獎盃',
    lore: [
      '&f帶過的新人留下來滿 1 / 3 / 10 位，各送一座獎盃',
      '&f留下來的新人 0 位',
      '',
      '[click] &f查看引路人獎盃進度'
    ].join('\n'),
    anchor: 'guide-trophy',
    actionLabel: '查看引路人獎盃進度 ↓'
  },
  {
    key: 'be-companion',
    x: 98,
    y: 24,
    w: 52,
    h: 34,
    fullBleed: true,
    detailIcon: '/textures/item/menu/root/companion.png',
    alt: '我來陪人',
    title: '&f我來陪人',
    lore: [
      '&f帶新玩家熟悉伺服器，你陪的新玩家留下來就有獎勵。',
      '&f目前有 &60 &f筆徵求'
    ].join('\n'),
    anchor: 'be-companion',
    actionLabel: '跳至我來陪人說明 ↓'
  }
]

const TROPHY_TILES: readonly WelfareBarTileKind[] = [
  'start', 'mid', 'tick', 'mid', 'mid', 'tick', 'mid', 'mid', 'end'
]

const TROPHY_GIFTS: readonly WelfareGiftSpec[] = [
  {
    col: 2,
    size: 'small',
    alt: '引路人銅獎盃',
    title: '&b引路人銅獎盃',
    thresholdLore: '&f留下來的新人 1 位的贈禮',
    detailIcon: '/textures/item/menu/companion/guide_trophy_bronze.png'
  },
  {
    col: 5,
    size: 'small',
    alt: '引路人銀獎盃',
    title: '&b引路人銀獎盃',
    thresholdLore: '&f留下來的新人 3 位的贈禮',
    detailIcon: '/textures/item/menu/companion/guide_trophy_silver.png'
  },
  {
    col: 8,
    size: 'big',
    alt: '引路人金獎盃',
    title: '&d引路人金獎盃',
    thresholdLore: '&f留下來的新人 10 位的贈禮',
    detailIcon: '/textures/item/menu/companion/guide_trophy_gold.png'
  }
]

const trophyState = ref<WelfareProgressState>('zero')

function onTrophyStateChange(id: string): void {
  trophyState.value = id as WelfareProgressState
}

const trophySlots = computed(() =>
  buildWelfareProgressSlots({
    state: trophyState.value,
    tiles: TROPHY_TILES,
    gifts: TROPHY_GIFTS,
    barTitle: trophyState.value === 'full' ? '&f留下來的新人 10 位' : '&f留下來的新人 0 位',
    barAlt: '引路人獎盃進度條',
    barDetailIcon:
      trophyState.value === 'full'
        ? '/textures/item/menu/companion/guide_trophy_gold.png'
        : '/textures/item/menu/companion/guide_trophy_none.png'
  })
)
</script>
