<template>
  <div class="mc-award-gui">
    <McReelPreviewGui
      bg="/textures/gui/award.png"
      :label="`第 ${CURRENT_SEASON_AWARD.season} 賽季王者獎勵介面預覽`"
      :width="176"
      :height="72"
      :slots="currentSlots"
      mobile-hint="點擊上方獎勵圖示查看當季王者獎勵說明"
    />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { CURRENT_SEASON_AWARD } from '../data/seasonAwardData'
import { type McGuiPreviewSlot } from '../utils/mcReelGui'
import McReelPreviewGui from './McReelPreviewGui.vue'

const currentSlots = computed<McGuiPreviewSlot[]>(() => {
  const season = CURRENT_SEASON_AWARD
  const weaponSlots: McGuiPreviewSlot[] = season.weapons.map((weapon, idx) => ({
    key: weapon.key,
    x: 97 + idx * 18,
    y: 23,
    icon: weapon.icon,
    iconScale: 3.5,
    alt: `${weapon.name}（賽季 ${season.season} 限定）`,
    title: `&6${weapon.name}`,
    lore: `&7賽季 ${season.season} 限定${weapon.note ? `・${weapon.note}` : ''}\n&7記有持有人名稱的賽季限定武器`
  }))

  return [
    {
      key: 'award_coins',
      x: 7,
      y: 23,
      icon: '/textures/item/menu/currency.png',
      alt: `${season.coins} 貓幣`,
      title: `&6${season.coins} 貓幣`,
      lore: '&7積分賽季結算為王者時的基本獎勵\n&7將連同獎品一併寄送至信箱'
    },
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
    ...weaponSlots
  ]
})
</script>

<style scoped>
/* 預留賽季武器放大後向上溢出畫布的空間 */
.mc-award-gui :deep(.mc-gui-wrapper) {
  padding-top: 48px;
}
</style>
