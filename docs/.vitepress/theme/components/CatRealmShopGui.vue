<template>
  <McReelPreviewGui
    :bg="currentView.bg"
    :label="currentView.label"
    :width="176"
    :height="currentView.height"
    :slots="currentView.slots"
    :mobile-hint="currentView.mobileHint"
    :emoji-map="inlineEmojiMap"
    :reset-key="props.view"
  />
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { pickMcEmojis } from '../utils/mcEmoji'
import { buildPageNavSlots, gridSlotPos, type McGuiPreviewSlot } from '../utils/mcReelGui'
import McReelPreviewGui from './McReelPreviewGui.vue'

type ShopGuiView = 'select' | 'retail'

const props = defineProps<{
  view: ShopGuiView
}>()

const inlineEmojiMap = pickMcEmojis(['click', 'currency', 'diamond', 'warning'], {
  mob_blaze: { src: '/textures/emoji/mob/blaze.png', alt: '烈焰使者', className: 'mc-inline-emoji-coin' },
  mob_cave_spider: { src: '/textures/emoji/mob/cave_spider.png', alt: '洞穴蜘蛛', className: 'mc-inline-emoji-coin' },
  mob_creeper: { src: '/textures/emoji/mob/creeper.png', alt: '苦力怕', className: 'mc-inline-emoji-coin' },
  mob_elder_guardian: { src: '/textures/emoji/mob/elder_guardian.png', alt: '遠古深海守衛', className: 'mc-inline-emoji-coin' },
  mob_guardian: { src: '/textures/emoji/mob/guardian.png', alt: '深海守衛', className: 'mc-inline-emoji-coin' },
  mob_magma_cube: { src: '/textures/emoji/mob/magma_cube.png', alt: '岩漿立方怪', className: 'mc-inline-emoji-coin' },
  mob_silverfish: { src: '/textures/emoji/mob/silverfish.png', alt: '蠹魚', className: 'mc-inline-emoji-coin' },
  mob_slime: { src: '/textures/emoji/mob/slime.png', alt: '史萊姆', className: 'mc-inline-emoji-coin' },
  mob_spider: { src: '/textures/emoji/mob/spider.png', alt: '蜘蛛', className: 'mc-inline-emoji-coin' },
  mob_breeze: { src: '/textures/emoji/mob/breeze.png', alt: '旋風使者', className: 'mc-inline-emoji-coin' },
  mob_enderman: { src: '/textures/emoji/mob/enderman.png', alt: '終界使者', className: 'mc-inline-emoji-coin' },
  mob_evoker: { src: '/textures/emoji/mob/evoker.png', alt: '喚魔者', className: 'mc-inline-emoji-coin' },
  mob_ghast: { src: '/textures/emoji/mob/ghast.png', alt: '地獄幽靈', className: 'mc-inline-emoji-coin' },
  mob_shulker: { src: '/textures/emoji/mob/shulker.png', alt: '界伏蚌', className: 'mc-inline-emoji-coin' },
  mob_wither_skeleton: { src: '/textures/emoji/mob/wither_skeleton.png', alt: '凋零骷髏', className: 'mc-inline-emoji-coin' },
  mob_enderdragon: { src: '/textures/emoji/mob/enderdragon.png', alt: '終界龍', className: 'mc-inline-emoji-coin' },
  mob_warden: { src: '/textures/emoji/mob/warden.png', alt: '伏守者', className: 'mc-inline-emoji-coin' },
  mob_wither: { src: '/textures/emoji/mob/wither.png', alt: '凋零怪', className: 'mc-inline-emoji-coin' }
})

const SELECT_SLOTS: readonly McGuiPreviewSlot[] = [
  {
    key: 'shop-select-auction',
    x: 26,
    y: 24,
    w: 52,
    h: 34,
    fullBleed: true,
    detailIcon: '/textures/emoji/diamond.png',
    alt: '競標',
    title: '&f競標',
    lore:
      '&f用 [diamond] [currency] 競標\n' +
      '[warning] &f錯過基本不再復刻\n\n' +
      '[click] &f開啟選單',
    link: '/mechanics/shop/auction',
    actionLabel: '前往 競標 →'
  },
  {
    key: 'shop-select-retail',
    x: 98,
    y: 24,
    w: 52,
    h: 34,
    fullBleed: true,
    detailIcon: '/textures/emoji/currency.png',
    alt: '零售',
    title: '&f零售',
    lore:
      '&f用 [currency] 直接買\n\n' +
      '[click] &f開啟選單',
    link: '/mechanics/shop/retail',
    actionLabel: '前往 零售 →'
  }
]

const RETAIL_ITEMS: readonly {
  id: string
  name: string
  rawName: string
  price: number
  maxStack: number
  icon: string
  extraLore?: string
}[] = [
  {
    id: 'catnip',
    name: '&e貓薄荷',
    rawName: '貓薄荷',
    price: 1,
    maxStack: 64,
    icon: '/textures/item/custom/catnip.png'
  },
  {
    id: 'mimicry_card_draw',
    name: '&d能力卡包',
    rawName: '能力卡包',
    price: 1000,
    maxStack: 1,
    icon: '/textures/item/custom/mimicry_card_draw.png',
    extraLore:
      '\n&e&l95%&r [mob_blaze][mob_cave_spider][mob_creeper][mob_elder_guardian][mob_guardian][mob_magma_cube][mob_silverfish][mob_slime][mob_spider]\n' +
      '&b&l4%&r [mob_breeze][mob_enderman][mob_evoker][mob_ghast][mob_shulker][mob_wither_skeleton]\n' +
      '&d&l1%&r [mob_enderdragon][mob_warden][mob_wither]'
  },
  {
    id: 'command_proxy',
    name: '&e指令代理器',
    rawName: '指令代理器',
    price: 100,
    maxStack: 64,
    icon: '/textures/block/custom/command_proxy__off.png'
  },
  {
    id: 'enderman_exile_core',
    name: '&e終界使者放逐核心',
    rawName: '終界使者放逐核心',
    price: 500,
    maxStack: 64,
    icon: '/textures/block/custom/enderman_exile_core__off.png'
  },
  {
    id: 'bat_exile_core',
    name: '&e蝙蝠放逐核心',
    rawName: '蝙蝠放逐核心',
    price: 300,
    maxStack: 64,
    icon: '/textures/block/custom/bat_exile_core__off.png'
  },
  {
    id: 'humanoid_armor_stand',
    name: '&e盔甲座擬人化',
    rawName: '盔甲座擬人化',
    price: 200,
    maxStack: 64,
    icon: '/textures/item/custom/humanoid_armor_stand.png'
  },
  {
    id: 'armor_stand_arms',
    name: '&e盔甲座手臂',
    rawName: '盔甲座手臂',
    price: 100,
    maxStack: 64,
    icon: '/textures/item/custom/armor_stand_arms.png'
  },
  {
    id: 'armor_stand_mini',
    name: '&e盔甲座迷你化',
    rawName: '盔甲座迷你化',
    price: 100,
    maxStack: 64,
    icon: '/textures/item/custom/armor_stand_miniaturize.png'
  },
  {
    id: 'item_frame_mask',
    name: '&e物品展示框透明遮罩',
    rawName: '物品展示框透明遮罩',
    price: 50,
    maxStack: 64,
    icon: '/textures/item/custom/item_frame_transparent_masking.png'
  },
  {
    id: 'map_uncopyable',
    name: '&f地圖不可複製化材料',
    rawName: '地圖不可複製化材料',
    price: 10,
    maxStack: 64,
    icon: '/textures/item/custom/map_uncopyable_ingredient.png'
  },
  {
    id: 'spirit_guardian',
    name: '&e擬人化盔甲座靈魂（守衛）',
    rawName: '擬人化盔甲座靈魂（守衛）',
    price: 700,
    maxStack: 64,
    icon: '/textures/item/custom/humanoid_armor_stand_spirit_guardian.png'
  },
  {
    id: 'spirit_hostile',
    name: '&e擬人化盔甲座靈魂（敵對）',
    rawName: '擬人化盔甲座靈魂（敵對）',
    price: 700,
    maxStack: 64,
    icon: '/textures/item/custom/humanoid_armor_stand_spirit_hostile.png'
  },
  {
    id: 'spirit_wandering',
    name: '&e擬人化盔甲座靈魂（閒逛）',
    rawName: '擬人化盔甲座靈魂（閒逛）',
    price: 300,
    maxStack: 64,
    icon: '/textures/item/custom/humanoid_armor_stand_spirit_wandering.png'
  },
  {
    id: 'spirit_mischievous',
    name: '&e擬人化盔甲座靈魂（調皮）',
    rawName: '擬人化盔甲座靈魂（調皮）',
    price: 300,
    maxStack: 64,
    icon: '/textures/item/custom/humanoid_armor_stand_spirit_mischievous.png'
  },
  {
    id: 'spirit_timid',
    name: '&e擬人化盔甲座靈魂（膽小）',
    rawName: '擬人化盔甲座靈魂（膽小）',
    price: 300,
    maxStack: 64,
    icon: '/textures/item/custom/humanoid_armor_stand_spirit_timid.png'
  },
  {
    id: 'spirit_enthusiastic',
    name: '&e擬人化盔甲座靈魂（熱情）',
    rawName: '擬人化盔甲座靈魂（熱情）',
    price: 300,
    maxStack: 64,
    icon: '/textures/item/custom/humanoid_armor_stand_spirit_enthusiastic.png'
  },
  {
    id: 'spirit_grumpy',
    name: '&e擬人化盔甲座靈魂（討厭）',
    rawName: '擬人化盔甲座靈魂（討厭）',
    price: 300,
    maxStack: 64,
    icon: '/textures/item/custom/humanoid_armor_stand_spirit_grumpy.png'
  },
  {
    id: 'spirit_watchful',
    name: '&e擬人化盔甲座靈魂（目視）',
    rawName: '擬人化盔甲座靈魂（目視）',
    price: 100,
    maxStack: 64,
    icon: '/textures/item/custom/humanoid_armor_stand_spirit_watchful.png'
  },
  {
    id: 'power_disable_alarm',
    name: '&e電源中斷警報器',
    rawName: '電源中斷警報器',
    price: 100,
    maxStack: 64,
    icon: '/textures/block/custom/power_disable_alarm__off.png'
  },
  {
    id: 'power_enable_alarm',
    name: '&e電源恢復警報器',
    rawName: '電源恢復警報器',
    price: 100,
    maxStack: 64,
    icon: '/textures/block/custom/power_enable_alarm__off.png'
  },
  {
    id: 'landmark',
    name: '&e地標',
    rawName: '地標',
    price: 300,
    maxStack: 64,
    icon: '/textures/block/custom/landmark__off.png'
  },
  {
    id: 'arrow_block',
    name: '&f箭頭方塊',
    rawName: '箭頭方塊',
    price: 5,
    maxStack: 64,
    icon: '/textures/block/custom/arrow_block__up__off.png'
  },
  {
    id: 'silent_mob_needle',
    name: '&e生物靜音針',
    rawName: '生物靜音針',
    price: 50,
    maxStack: 64,
    icon: '/textures/item/custom/silent_mob_needle.png'
  }
]

const RETAIL_SLOTS: readonly McGuiPreviewSlot[] = [
  ...RETAIL_ITEMS.map((item, idx) => {
    const { x, y } = gridSlotPos(idx)
    return {
      key: `retail_${item.id}`,
      x,
      y,
      icon: item.icon,
      alt: `${item.rawName}（${item.price} 貓幣）`,
      title: item.name,
      lore:
        `&f每個 &6${item.price} [currency]\n` +
        `&f最大堆疊 ${item.maxStack}\n\n` +
        `[click] &f選擇購買數量` +
        (item.extraLore ?? '')
    }
  }),
  ...buildPageNavSlots({
    keyPrefix: 'retail',
    y: 101,
    prevLabel: '商店清單上頁',
    nextLabel: '商店清單下頁',
    disabledColor: '&8'
  })
]

const currentView = computed(() => {
  if (props.view === 'select') {
    return {
      bg: '/textures/gui/shop_select.png',
      label: '商店模式選擇介面預覽',
      height: 72,
      mobileHint: '點擊左右商店卡片查看說明或進入對應子頁面',
      slots: SELECT_SLOTS
    }
  }

  return {
    bg: '/textures/gui/shop.png',
    label: '零售商店介面預覽',
    height: 126,
    mobileHint: '點擊上方道具圖示查看單價與堆疊資訊',
    slots: RETAIL_SLOTS
  }
})
</script>
