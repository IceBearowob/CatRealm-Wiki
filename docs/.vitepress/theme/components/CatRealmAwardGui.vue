<template>
  <McReelPreviewGui
    bg="/textures/gui/award.png"
    label="積分賽季王者獎勵介面預覽"
    :width="176"
    :height="72"
    :slots="currentSlots"
    :tabs="SEASON_TABS"
    :active-tab="activeSeason"
    tabs-label="賽季切換"
    mobile-hint="點擊上方獎勵圖示查看說明，或切換不同賽季"
    :reset-key="activeSeason"
    @update:active-tab="activeSeason = $event as SeasonId"
  />
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import type { McGuiPreviewSlot } from '../utils/mcReelGui'
import McReelPreviewGui from './McReelPreviewGui.vue'

type SeasonId = 's1' | 's2' | 's3' | 's4'

const SEASON_ORDER: readonly SeasonId[] = ['s1', 's2', 's3', 's4']

const SEASON_TABS: readonly { id: SeasonId; label: string }[] = [
  { id: 's1', label: '第 1 賽季' },
  { id: 's2', label: '第 2 賽季' },
  { id: 's3', label: '第 3 賽季' },
  { id: 's4', label: '第 4 賽季（未公布）' }
]

const SEASON_WEAPONS: Record<'s1' | 's2' | 's3', readonly McGuiPreviewSlot[]> = {
  s1: [
    {
      key: 's1_axe',
      x: 97,
      y: 23,
      icon: '/textures/item/season/1/axe.png',
      alt: '無名的斧（賽季 1 限定）',
      title: '&6無名的斧',
      lore: '&7賽季 1 限定\n&7記有持有人名稱的賽季限定武器'
    },
    {
      key: 's1_sword',
      x: 115,
      y: 23,
      icon: '/textures/item/season/1/sword.png',
      alt: '無名的劍（賽季 1 限定）',
      title: '&6無名的劍',
      lore: '&7賽季 1 限定\n&7記有持有人名稱的賽季限定武器'
    }
  ],
  s2: [
    {
      key: 's2_pickaxe',
      x: 97,
      y: 23,
      icon: '/textures/item/season/2/pickaxe.png',
      alt: '無名的鎬（賽季 2 限定）',
      title: '&6無名的鎬',
      lore: '&7賽季 2 限定\n&7記有持有人名稱的賽季限定武器'
    },
    {
      key: 's2_sword',
      x: 115,
      y: 23,
      icon: '/textures/item/season/2/sword.png',
      alt: '無名的劍（賽季 2 限定）',
      title: '&6無名的劍',
      lore: '&7賽季 2 限定\n&7記有持有人名稱的賽季限定武器'
    }
  ],
  s3: [
    {
      key: 's3_spear',
      x: 97,
      y: 23,
      icon: '/textures/item/season/3/spear.png',
      alt: '無名的矛（賽季 3 限定）',
      title: '&6無名的矛',
      lore: '&7賽季 3 限定\n&7記有持有人名稱的賽季限定武器'
    },
    {
      key: 's3_sword',
      x: 115,
      y: 23,
      icon: '/textures/item/season/3/sword.png',
      alt: '無名的劍（賽季 3 限定）',
      title: '&6無名的劍',
      lore: '&7賽季 3 限定\n&7記有持有人名稱的賽季限定武器'
    }
  ]
}

const activeSeason = ref<SeasonId>('s1')

function stepSeason(delta: -1 | 1): void {
  const idx = SEASON_ORDER.indexOf(activeSeason.value)
  const next = SEASON_ORDER[idx + delta]
  if (next) {
    activeSeason.value = next
  }
}

const currentSlots = computed<McGuiPreviewSlot[]>(() => {
  const idx = SEASON_ORDER.indexOf(activeSeason.value)
  const hasPrev = idx > 0
  const hasNext = idx < SEASON_ORDER.length - 1

  const topSlots: McGuiPreviewSlot[] = [
    {
      key: 'award_coins',
      x: 7,
      y: 23,
      icon: '/textures/item/menu/currency.png',
      alt: '200 貓幣',
      title: '&6200 貓幣',
      lore: '&7積分賽季結算為王者時的基本獎勵\n&7將連同獎品一併寄送至信箱'
    }
  ]

  if (activeSeason.value === 's4') {
    topSlots.push({
      key: 'award_secrecy',
      x: 25,
      y: 23,
      icon: '/textures/item/menu/award/secrecy.png',
      alt: '秘密（未設定賽季獎勵）',
      title: '&7秘密',
      lore: '&7此賽季尚未定義限定武器與額外獎勵\n&7若結算時仍未定義，僅發放 200 貓幣'
    })
  } else {
    topSlots.push(
      {
        key: 'award_card_pack',
        x: 25,
        y: 23,
        icon: '/textures/item/custom/mimicry_card_draw.png',
        alt: '能力卡包 × 1',
        title: '&e能力卡包 × 1',
        lore: '&7綁定本人開啟的生物能力卡包'
      },
      {
        key: 'award_random_plate',
        x: 43,
        y: 23,
        icon: '/textures/item/menu/award/random_plate.png',
        alt: '隨機精煉板 × 1',
        title: '&f隨機精煉板 × 1',
        lore: '&7可用於附魔突破的精煉板'
      },
      {
        key: 'award_random_stone_1',
        x: 61,
        y: 23,
        icon: '/textures/item/menu/award/random_stone.png',
        alt: '隨機附魔石（1）',
        title: '&f隨機附魔石 × 1',
        lore: '&7隨機發放附魔石（不含無限耐久）'
      },
      {
        key: 'award_random_stone_2',
        x: 79,
        y: 23,
        icon: '/textures/item/menu/award/random_stone.png',
        alt: '隨機附魔石（2）',
        title: '&f隨機附魔石 × 1',
        lore: '&7隨機發放附魔石（不含無限耐久）'
      },
      ...SEASON_WEAPONS[activeSeason.value]
    )
  }

  const navSlots: McGuiPreviewSlot[] = [
    {
      key: 'prev_season',
      x: 115,
      y: 41,
      icon: hasPrev ? '/textures/item/menu/last_page_on.png' : '/textures/item/menu/last_page_off.png',
      alt: '上個賽季',
      title: hasPrev ? '&f上個賽季' : '&7上個賽季',
      lore: hasPrev ? '&7點擊查看前一賽季的王者獎勵' : '&8已經是第 1 賽季',
      disabled: !hasPrev,
      onToggle: hasPrev ? () => stepSeason(-1) : undefined
    },
    {
      key: 'next_season',
      x: 133,
      y: 41,
      icon: hasNext ? '/textures/item/menu/next_page_on.png' : '/textures/item/menu/next_page_off.png',
      alt: '下個賽季',
      title: hasNext ? '&f下個賽季' : '&7下個賽季',
      lore: hasNext ? '&7點擊查看下一賽季的王者獎勵' : '&8沒有更多賽季預覽',
      disabled: !hasNext,
      onToggle: hasNext ? () => stepSeason(1) : undefined
    }
  ]

  return [...topSlots, ...navSlots]
})
</script>
