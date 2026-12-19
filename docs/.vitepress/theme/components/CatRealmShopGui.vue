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
import { withBase } from 'vitepress'
import type { InlineEmojiEntry } from '../utils/minecraftText'
import type { McGuiPreviewSlot } from '../utils/mcReelGui'
import McReelPreviewGui from './McReelPreviewGui.vue'

type ShopGuiView = 'select' | 'retail'

const props = defineProps<{
  view: ShopGuiView
}>()

const inlineEmojiMap: Record<string, InlineEmojiEntry> = {
  click: { src: withBase('/textures/emoji/click.png'), alt: '點擊' },
  currency: { src: withBase('/textures/emoji/currency.png'), alt: '貓幣', className: 'mc-inline-emoji-coin' },
  diamond: { src: withBase('/textures/emoji/diamond.png'), alt: '鑽石', className: 'mc-inline-emoji-coin' }
}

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
      '&f用 [diamond] 鑽石或 [currency] 貓幣參與暗標競標\n' +
      '&7每週日 20:30 截標並開標\n' +
      '&c錯過基本不再復刻\n\n' +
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
      '&f用 [currency] 貓幣直接購買特殊道具\n' +
      '&7收錄 15 項特殊道具與 8 種擬人化盔甲座靈魂\n\n' +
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
  icon: string
  summary: string
}[] = [
  {
    id: 'catnip',
    name: '&a貓薄荷',
    rawName: '貓薄荷',
    price: 1,
    icon: '/textures/item/custom/catnip.png',
    summary: '可食用；讓野生／自己的貓趴下，或讓擬人化盔甲座蹲下／躺平／暫停'
  },
  {
    id: 'arrow_block',
    name: '&f箭頭方塊',
    rawName: '箭頭方塊',
    price: 5,
    icon: '/textures/block/custom/arrow_block__up__off.png',
    summary: '依放置視線決定朝向的裝飾方塊；通電後發亮'
  },
  {
    id: 'map_uncopyable',
    name: '&f地圖不可複製化材料',
    rawName: '地圖不可複製化材料',
    price: 10,
    icon: '/textures/item/custom/map_uncopyable_ingredient.png',
    summary: '與地圖合成後加上「不可複製」標記'
  },
  {
    id: 'item_frame_mask',
    name: '&f物品展示框透明遮罩',
    rawName: '物品展示框透明遮罩',
    price: 50,
    icon: '/textures/item/custom/item_frame_transparent_masking.png',
    summary: '使已放物品的展示框變透明，並可直接右鍵開啟後方容器'
  },
  {
    id: 'silent_mob_needle',
    name: '&f生物靜音針',
    rawName: '生物靜音針',
    price: 50,
    icon: '/textures/item/custom/silent_mob_needle.png',
    summary: '插在生物身上使其靜音（死亡時掉落歸還）'
  },
  {
    id: 'command_proxy',
    name: '&f指令代理器',
    rawName: '指令代理器',
    price: 100,
    icon: '/textures/block/custom/command_proxy__off.png',
    summary: '鐵砧改名為指令後放置，右鍵彈窗確認並以點擊者身分執行'
  },
  {
    id: 'armor_stand_arms',
    name: '&f盔甲座手臂',
    rawName: '盔甲座手臂',
    price: 100,
    icon: '/textures/item/custom/armor_stand_arms.png',
    summary: '為盔甲座安裝手臂（擬人化前置道具）'
  },
  {
    id: 'armor_stand_mini',
    name: '&f盔甲座迷你化',
    rawName: '盔甲座迷你化',
    price: 100,
    icon: '/textures/item/custom/armor_stand_miniaturize.png',
    summary: '將一般大小盔甲座縮小為小盔甲座'
  },
  {
    id: 'power_disable_alarm',
    name: '&c電源中斷警報器',
    rawName: '電源中斷警報器',
    price: 100,
    icon: '/textures/block/custom/power_disable_alarm__off.png',
    summary: '伺服器重啟倒數剩 3 分鐘內時每 0.5 秒自動閃爍'
  },
  {
    id: 'power_enable_alarm',
    name: '&a電源恢復警報器',
    rawName: '電源恢復警報器',
    price: 100,
    icon: '/textures/block/custom/power_enable_alarm__off.png',
    summary: '伺服器開機超過 3 分鐘且無重啟倒數時持續閃爍'
  },
  {
    id: 'humanoid_armor_stand',
    name: '&e盔甲座擬人化',
    rawName: '盔甲座擬人化',
    price: 200,
    icon: '/textures/item/custom/humanoid_armor_stand.png',
    summary: '轉換為以自身皮膚呈現的擬人化盔甲座（15 點生命）'
  },
  {
    id: 'bat_exile_core',
    name: '&f蝙蝠放逐核心',
    rawName: '蝙蝠放逐核心',
    price: 300,
    icon: '/textures/block/custom/bat_exile_core__off.png',
    summary: '約每 5 秒移除 64 格內最近一隻未命名蝙蝠（全維度有效）'
  },
  {
    id: 'landmark',
    name: '&b地標',
    rawName: '地標',
    price: 300,
    icon: '/textures/block/custom/landmark__off.png',
    summary: '改名並通電後，64 格內隔牆顯示懸浮圖示與名稱'
  },
  {
    id: 'enderman_exile_core',
    name: '&5終界使者放逐核心',
    rawName: '終界使者放逐核心',
    price: 500,
    icon: '/textures/block/custom/enderman_exile_core__off.png',
    summary: '約每 5 秒移除 64 格內最近一隻未命名終界使者（終界外有效）'
  },
  {
    id: 'mimicry_card_draw',
    name: '&e能力卡包',
    rawName: '能力卡包',
    price: 1000,
    icon: '/textures/item/custom/mimicry_card_draw.png',
    summary: '右鍵抽出 18 種綁定本人的生物能力卡之一'
  },
  {
    id: 'spirit_watchful',
    name: '&f擬人化盔甲座靈魂（目視）',
    rawName: '擬人化盔甲座靈魂（目視）',
    price: 100,
    icon: '/textures/item/custom/humanoid_armor_stand_spirit_watchful.png',
    summary: '站在家中注視附近玩家（活動半徑 32 格）'
  },
  {
    id: 'spirit_wandering',
    name: '&f擬人化盔甲座靈魂（閒逛）',
    rawName: '擬人化盔甲座靈魂（閒逛）',
    price: 300,
    icon: '/textures/item/custom/humanoid_armor_stand_spirit_wandering.png',
    summary: '在家的附近四處走動、東張西望'
  },
  {
    id: 'spirit_mischievous',
    name: '&f擬人化盔甲座靈魂（調皮）',
    rawName: '擬人化盔甲座靈魂（調皮）',
    price: 300,
    icon: '/textures/item/custom/humanoid_armor_stand_spirit_mischievous.png',
    summary: '繞到未注視它的玩家背後偷襲一下後逃跑'
  },
  {
    id: 'spirit_timid',
    name: '&f擬人化盔甲座靈魂（膽小）',
    rawName: '擬人化盔甲座靈魂（膽小）',
    price: 300,
    icon: '/textures/item/custom/humanoid_armor_stand_spirit_timid.png',
    summary: '附近有玩家就逃跑，被逼到角落時會發抖'
  },
  {
    id: 'spirit_enthusiastic',
    name: '&f擬人化盔甲座靈魂（熱情）',
    rawName: '擬人化盔甲座靈魂（熱情）',
    price: 300,
    icon: '/textures/item/custom/humanoid_armor_stand_spirit_enthusiastic.png',
    summary: '跟隨最近玩家約 2 格處，被注視時會跳躍'
  },
  {
    id: 'spirit_grumpy',
    name: '&f擬人化盔甲座靈魂（討厭）',
    rawName: '擬人化盔甲座靈魂（討厭）',
    price: 300,
    icon: '/textures/item/custom/humanoid_armor_stand_spirit_grumpy.png',
    summary: '故意擋在玩家前進方向前方，被打會還手一下'
  },
  {
    id: 'spirit_guardian',
    name: '&f擬人化盔甲座靈魂（守衛）',
    rawName: '擬人化盔甲座靈魂（守衛）',
    price: 700,
    icon: '/textures/item/custom/humanoid_armor_stand_spirit_guardian.png',
    summary: '站守家中，主動攻擊範圍內敵對生物'
  },
  {
    id: 'spirit_hostile',
    name: '&f擬人化盔甲座靈魂（敵對）',
    rawName: '擬人化盔甲座靈魂（敵對）',
    price: 700,
    icon: '/textures/item/custom/humanoid_armor_stand_spirit_hostile.png',
    summary: '站守家中，主動攻擊範圍內的玩家'
  }
]

const RETAIL_SLOTS: readonly McGuiPreviewSlot[] = [
  ...RETAIL_ITEMS.map((item, idx) => {
    const row = Math.floor(idx / 9)
    const col = idx % 9
    return {
      key: `retail_${item.id}`,
      x: 7 + col * 18,
      y: 23 + row * 18,
      icon: item.icon,
      alt: `${item.rawName}（${item.price.toLocaleString()} 貓幣）`,
      title: item.name,
      lore: `&f每個 &6${item.price.toLocaleString()} [currency]\n&7${item.summary}\n[click] &f選擇購買數量`
    }
  }),
  {
    key: 'retail_prev_page',
    x: 115,
    y: 101,
    icon: '/textures/item/menu/last_page_off.png',
    alt: '商店清單上頁',
    title: '&7商店清單上頁',
    lore: '&8目前位於第 1 頁',
    disabled: true
  },
  {
    key: 'retail_next_page',
    x: 133,
    y: 101,
    icon: '/textures/item/menu/next_page_off.png',
    alt: '商店清單下頁',
    title: '&7商店清單下頁',
    lore: '&8沒有下一頁',
    disabled: true
  }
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
    mobileHint: '點擊上方道具圖示查看單價與用途',
    slots: RETAIL_SLOTS
  }
})
</script>
