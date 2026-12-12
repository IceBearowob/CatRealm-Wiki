<template>
  <McReelPreviewGui
    :bg="currentView.bg"
    :label="currentView.label"
    :width="currentView.width"
    :height="currentView.height"
    :slots="currentView.slots"
    :interactive="currentView.interactive"
    :mobile-hint="currentView.mobileHint"
    :tabs="props.view === 'license' ? LICENSE_TABS : undefined"
    :active-tab="licenseMode"
    tabs-label="領地權限類型切換"
    :emoji-map="inlineEmojiMap"
    default-anchor-label="跳至詳細說明 ↓"
    :reset-key="resolvedViewKey"
    @update:active-tab="setLicenseMode($event as LicenseMode)"
  />
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { withBase } from 'vitepress'
import type { InlineEmojiEntry } from '../utils/minecraftText'
import {
  DEFAULT_IDLE_REEL_IDS,
  LAND_DRAW_COST,
  LAND_ODDS_BY_ID
} from '../utils/landDrawSimulator'
import {
  buildReelPreviewSlots,
  type McGuiPreviewSlot,
  type McReelPreviewItem
} from '../utils/mcReelGui'
import McReelPreviewGui from './McReelPreviewGui.vue'

type LandGuiView = 'main' | 'config' | 'draw' | 'license' | 'license-everyone' | 'license-player'
type ResolvedLandGuiView = 'main' | 'config' | 'draw' | 'license-everyone' | 'license-player'
type LicenseMode = 'everyone' | 'player'

interface LandGuiViewConfig {
  width: number
  height: number
  bg: string
  label: string
  interactive: boolean
  mobileHint?: string
  slots: McGuiPreviewSlot[]
}

const LICENSE_TABS: readonly { id: LicenseMode; label: string }[] = [
  { id: 'everyone', label: '所有人預設權限' },
  { id: 'player', label: '特定玩家權限' }
]

const props = defineProps<{
  view: LandGuiView
}>()

const licenseMode = ref<LicenseMode>('everyone')

const inlineEmojiMap: Record<string, InlineEmojiEntry> = {
  on: { src: withBase('/textures/emoji/on.png'), alt: '開啟' },
  off: { src: withBase('/textures/emoji/off.png'), alt: '關閉' },
  check: { src: withBase('/textures/emoji/check.png'), alt: '允許' },
  close: { src: withBase('/textures/emoji/close.png'), alt: '關閉' },
  click: { src: withBase('/textures/emoji/click.png'), alt: '點擊' },
  currency: { src: withBase('/textures/emoji/currency.png'), alt: '貓幣', className: 'mc-inline-emoji-coin' },
  cfg_safe_bound: { src: withBase('/textures/item/menu/land/config/safe_bound_on.png'), alt: '隔離的空間：開啟', className: 'mc-inline-emoji-tight' },
  cfg_fire_tick: { src: withBase('/textures/item/menu/land/config/fire_tick_off.png'), alt: '火蔓延及自然熄滅：關閉', className: 'mc-inline-emoji-tight' },
  cfg_do_insomnia: { src: withBase('/textures/item/menu/land/config/do_insomnia_on.png'), alt: '夜魅在夜晚生成：開啟', className: 'mc-inline-emoji-tight' },
  cfg_mob_spawning: { src: withBase('/textures/item/menu/land/config/mob_spawning_on.png'), alt: '生物生成：開啟', className: 'mc-inline-emoji-tight' },
  cfg_mob_build: { src: withBase('/textures/item/menu/land/config/mob_build_on.png'), alt: '生物建造：開啟', className: 'mc-inline-emoji-tight' },
  cfg_mob_destroy: { src: withBase('/textures/item/menu/land/config/mob_destroy_on.png'), alt: '生物破壞：開啟', className: 'mc-inline-emoji-tight' },
  cfg_do_explodes: { src: withBase('/textures/item/menu/land/config/do_explodes_off.png'), alt: '爆炸：關閉', className: 'mc-inline-emoji-tight' },
  cfg_trample_farmland: { src: withBase('/textures/item/menu/land/config/trample_farmland_on.png'), alt: '踩踏耕地：開啟', className: 'mc-inline-emoji-tight' },
  cfg_do_snowpack: { src: withBase('/textures/item/menu/land/config/do_snowpack_on.png'), alt: '自然積雪：開啟', className: 'mc-inline-emoji-tight' }
}

const drawPreviewItems: McReelPreviewItem[] = DEFAULT_IDLE_REEL_IDS.flatMap((id) => {
  if (!id) return []
  const item = LAND_ODDS_BY_ID.get(id)
  return item ? [item] : []
})

const VIEW_MAP: Record<ResolvedLandGuiView, LandGuiViewConfig> = {
  main: {
    width: 176,
    height: 126,
    bg: '/textures/gui/land.png',
    label: '領地主介面預覽',
    interactive: true,
    mobileHint: '點擊上方圖示查看說明或前往對應區塊／頁面',
    slots: [
      {
        x: 7,
        y: 23,
        icon: '/textures/block/grass_block.png',
        alt: '主世界 / 1 / 1（領地操作）',
        title: '&f主世界 / 1 / 1',
        lore: '&f所屬群組 群組 1\n[click] 選擇操作',
        anchor: 'land-operations',
        actionLabel: '跳至領地操作 ↓'
      },
      {
        x: 25,
        y: 23,
        icon: '/textures/block/bedrock.png',
        alt: '主世界 / 0 / 0（一格空島）',
        title: '&f主世界 / 0 / 0',
        lore: '&f所屬群組 群組 1\n[click] 選擇操作',
        link: '/mechanics/land/one-block-island',
        actionLabel: '跳至一格空島 ↓'
      },
      {
        x: 25,
        y: 95,
        icon: '/textures/item/menu/add_on.png',
        alt: '生成新的隨機領地',
        title: '[click] &f生成新的隨機領地',
        lore: '',
        link: '/mechanics/land/odds',
        actionLabel: '前往領地抽選 →'
      },
      {
        x: 43,
        y: 95,
        icon: '/textures/item/menu/location_on.png',
        alt: 'LX 0 / LZ 0',
        title: '&fLX 0 / LZ 0',
        lore: '&f共賦予了 1 個玩家權限\n[cfg_safe_bound][cfg_fire_tick][cfg_do_insomnia][cfg_mob_spawning][cfg_mob_build][cfg_mob_destroy][cfg_do_explodes][cfg_trample_farmland][cfg_do_snowpack]\n[click] 選擇操作',
        link: '/mechanics/land/config',
        actionLabel: '前往領地設定 →'
      },
      {
        x: 61,
        y: 95,
        icon: '/textures/item/menu/option.png',
        alt: '領地群組',
        title: '[click] &f領地群組',
        lore: '',
        link: '/mechanics/land/config',
        actionLabel: '前往領地設定 →'
      },
      {
        x: 115,
        y: 95,
        icon: '/textures/item/menu/last_page_off.png',
        alt: '領地上頁',
        title: '&#787878領地上頁',
        lore: '',
        disabled: true
      },
      {
        x: 133,
        y: 95,
        icon: '/textures/item/menu/next_page_off.png',
        alt: '領地下頁',
        title: '&#787878領地下頁',
        lore: '',
        disabled: true
      }
    ]
  },
  draw: {
    width: 176,
    height: 72,
    bg: '/textures/gui/land_draw.png',
    label: '領地抽選介面預覽',
    interactive: true,
    mobileHint: '點擊上方圖示查看說明或前往抽選機率介面',
    slots: [
      ...buildReelPreviewSlots(drawPreviewItems),
      {
        x: 79,
        y: 41,
        icon: '/textures/item/menu/ticket_on.png',
        alt: '生成新的隨機領地',
        title: '[click] &f生成新的隨機領地',
        lore: `&6${LAND_DRAW_COST.toLocaleString('en-US')} [currency] &f/ 每次`
      },
      {
        x: 151,
        y: 41,
        icon: '/textures/item/menu/list_on.png',
        alt: '抽選機率',
        title: '[click] &f抽選機率',
        lore: '',
        anchor: 'land-odds-gui',
        actionLabel: '跳至抽選機率介面 ↓'
      }
    ]
  },
  config: {
    width: 176,
    height: 54,
    bg: '/textures/gui/land_config.png',
    label: '領地配置預設狀態介面預覽',
    interactive: true,
    mobileHint: '點擊上方圖示查看預設狀態與說明',
    slots: [
      {
        x: 7,
        y: 23,
        icon: '/textures/item/menu/land/config/safe_bound_on.png',
        alt: '隔離的空間（預設開啟）',
        title: '[on] &a隔離的空間',
        lore: '[check] &f傳送時不能把實體帶進或帶出此領地\n[check] &f兩邊領地都關閉時才能帶著寵物、坐騎、肩上的鸚鵡與拴繩牽著的生物'
      },
      {
        x: 25,
        y: 23,
        icon: '/textures/item/menu/land/config/fire_tick_off.png',
        alt: '火蔓延及自然熄滅（預設關閉）',
        title: '[off] &c火蔓延及自然熄滅',
        lore: '[close] &7&m領地內的火焰會蔓延及自然熄滅'
      },
      {
        x: 43,
        y: 23,
        icon: '/textures/item/menu/land/config/do_insomnia_on.png',
        alt: '夜魅在夜晚生成（預設開啟）',
        title: '[on] &a夜魅在夜晚生成',
        lore: '[check] &f夜晚未入睡時會在領地內自然生成夜魅'
      },
      {
        x: 61,
        y: 23,
        icon: '/textures/item/menu/land/config/mob_spawning_on.png',
        alt: '生物生成（預設開啟）',
        title: '[on] &a生物生成',
        lore: '[check] &f不包含生怪磚／伏守者'
      },
      {
        x: 79,
        y: 23,
        icon: '/textures/item/menu/land/config/mob_build_on.png',
        alt: '生物建造（預設開啟）',
        title: '[on] &a生物建造',
        lore: '[check] &f村民種植農作物／雪人造雪／終界使者放置方塊'
      },
      {
        x: 97,
        y: 23,
        icon: '/textures/item/menu/land/config/mob_destroy_on.png',
        alt: '生物破壞（預設開啟）',
        title: '[on] &a生物破壞',
        lore: '[check] &f村民採收農作物／凋零怪破壞方塊／終界使者拿取方塊\n[check] &f非玩家射出的箭矢破壞懸掛物'
      },
      {
        x: 115,
        y: 23,
        icon: '/textures/item/menu/land/config/do_explodes_off.png',
        alt: '爆炸（預設關閉）',
        title: '[off] &c爆炸',
        lore: '[close] &7&mTNT／苦力怕允許破壞方塊及攻擊生物'
      },
      {
        x: 133,
        y: 23,
        icon: '/textures/item/menu/land/config/trample_farmland_on.png',
        alt: '踩踏耕地（預設開啟）',
        title: '[on] &a踩踏耕地',
        lore: '[check] &f允許玩家或實體踩踏破壞耕地'
      },
      {
        x: 151,
        y: 23,
        icon: '/textures/item/menu/land/config/do_snowpack_on.png',
        alt: '自然積雪（預設開啟）',
        title: '[on] &a自然積雪',
        lore: '[check] &f下雪時地表會自然堆積雪層'
      }
    ]
  },
  'license-everyone': {
    width: 176,
    height: 90,
    bg: '/textures/gui/land_license_everyone.png',
    label: '所有人預設權限介面預覽',
    interactive: true,
    mobileHint: '點擊上方圖示查看預設狀態與說明',
    slots: [
      {
        x: 25,
        y: 41,
        icon: '/textures/item/menu/everyone_on.png',
        alt: '所有人預設權限',
        title: '&f所有人預設權限',
        lore: '&7未個別設定權限的玩家皆套用此預設規則\n&7（管理員權限僅提供於個別玩家權限介面）'
      },
      {
        x: 151,
        y: 41,
        icon: '/textures/item/menu/delete_on.png',
        alt: '撤銷所有人的全部權限',
        title: '[click] &f撤銷所有人的全部權限'
      },
      {
        x: 79,
        y: 23,
        icon: '/textures/item/menu/land/license/build_off.png',
        alt: '建造方塊（預設關閉）',
        title: '[off] &c建造方塊',
        lore: '[close] &7&m於領地內放置方塊'
      },
      {
        x: 97,
        y: 23,
        icon: '/textures/item/menu/land/license/use_off.png',
        alt: '使用方塊（預設關閉）',
        title: '[off] &c使用方塊',
        lore: '[close] &7&m開啟容器／按鈕／控制桿'
      },
      {
        x: 115,
        y: 23,
        icon: '/textures/item/menu/land/license/attack_off.png',
        alt: '攻擊非敵對實體（預設關閉）',
        title: '[off] &c攻擊非敵對實體',
        lore: '[close] &7&m破壞盔甲座／水桶撈魚'
      },
      {
        x: 133,
        y: 23,
        icon: '/textures/item/menu/land/license/teleport_on.png',
        alt: '傳送到此處（預設開啟）',
        title: '[on] &a傳送到此處',
        lore: '[check] &f用傳送功能或死亡重生來到此領地\n[check] &f沒有此權限時無法待在別人的領地'
      },
      {
        x: 79,
        y: 41,
        icon: '/textures/item/menu/land/license/destroy_off.png',
        alt: '破壞方塊（預設關閉）',
        title: '[off] &c破壞方塊',
        lore: '[close] &7&m挖掘與破壞方塊'
      },
      {
        x: 97,
        y: 41,
        icon: '/textures/item/menu/land/license/spawn_off.png',
        alt: '生成實體（預設關閉）',
        title: '[off] &c生成實體',
        lore: '[close] &7&m使用生怪蛋、船隻或礦車等生成實體'
      },
      {
        x: 115,
        y: 41,
        icon: '/textures/item/menu/land/license/interact_off.png',
        alt: '使用實體（預設關閉）',
        title: '[off] &c使用實體',
        lore: '[close] &7&m與村民交易／剪羊毛'
      },
      {
        x: 133,
        y: 41,
        icon: '/textures/item/menu/land/license/fly_on.png',
        alt: '自由飛行（預設開啟）',
        title: '[on] &a自由飛行',
        lore: '[check] &f仿創造模式飛行'
      },
      {
        x: 79,
        y: 59,
        icon: '/textures/item/menu/land/license/container_off.png',
        alt: '改變容器（預設關閉）',
        title: '[off] &c改變容器',
        lore: '[close] &7&m取出或放入物品／更改告示牌'
      },
      {
        x: 97,
        y: 59,
        icon: '/textures/item/menu/land/license/drop_off.png',
        alt: '丟出物品（預設關閉）',
        title: '[off] &c丟出物品',
        lore: '[close] &7&m於領地內丟棄物品'
      },
      {
        x: 115,
        y: 59,
        icon: '/textures/item/menu/land/license/pvp_off.png',
        alt: '玩家攻擊玩家（預設關閉）',
        title: '[off] &c玩家攻擊玩家',
        lore: '[close] &7&m雙方都要有此權限才能互相攻擊'
      },
      {
        x: 133,
        y: 59,
        icon: '/textures/item/menu/land/license/waypoint_off.png',
        alt: '設置傳送點（預設關閉）',
        title: '[off] &c設置傳送點',
        lore: '[close] &7&m床／重生錨／信標等傳送點'
      }
    ]
  },
  'license-player': {
    width: 176,
    height: 90,
    bg: '/textures/gui/land_license.png',
    label: '特定玩家權限介面預覽',
    interactive: true,
    mobileHint: '點擊上方圖示查看預設狀態與說明',
    slots: [
      {
        x: 18,
        y: 34,
        w: 32,
        h: 32,
        fullBleed: true,
        icon: '/textures/emoji/mob/steve.png',
        alt: '範例玩家',
        title: '&f範例玩家',
        lore: ''
      },
      {
        x: 61,
        y: 41,
        icon: '/textures/item/menu/land/license/admin_off.png',
        alt: '管理員（預設關閉）',
        title: '[off] &c管理員',
        lore: '[close] &7&m編輯成員／更改權限／建立遊戲'
      },
      {
        x: 151,
        y: 41,
        icon: '/textures/item/menu/delete_off.png',
        alt: '撤銷此玩家的全部權限',
        title: '&7撤銷此玩家的全部權限'
      },
      {
        x: 79,
        y: 23,
        icon: '/textures/item/menu/land/license/build_off.png',
        alt: '建造方塊（預設關閉）',
        title: '[off] &c建造方塊',
        lore: '[close] &7&m於領地內放置方塊'
      },
      {
        x: 97,
        y: 23,
        icon: '/textures/item/menu/land/license/use_off.png',
        alt: '使用方塊（預設關閉）',
        title: '[off] &c使用方塊',
        lore: '[close] &7&m開啟容器／按鈕／控制桿'
      },
      {
        x: 115,
        y: 23,
        icon: '/textures/item/menu/land/license/attack_off.png',
        alt: '攻擊非敵對實體（預設關閉）',
        title: '[off] &c攻擊非敵對實體',
        lore: '[close] &7&m破壞盔甲座／水桶撈魚'
      },
      {
        x: 133,
        y: 23,
        icon: '/textures/item/menu/land/license/teleport_off.png',
        alt: '傳送到此處（預設關閉）',
        title: '[off] &c傳送到此處',
        lore: '[close] &7&m用傳送功能或死亡重生來到此領地\n[close] &7&m沒有此權限時無法待在別人的領地'
      },
      {
        x: 79,
        y: 41,
        icon: '/textures/item/menu/land/license/destroy_off.png',
        alt: '破壞方塊（預設關閉）',
        title: '[off] &c破壞方塊',
        lore: '[close] &7&m挖掘與破壞方塊'
      },
      {
        x: 97,
        y: 41,
        icon: '/textures/item/menu/land/license/spawn_off.png',
        alt: '生成實體（預設關閉）',
        title: '[off] &c生成實體',
        lore: '[close] &7&m使用生怪蛋、船隻或礦車等生成實體'
      },
      {
        x: 115,
        y: 41,
        icon: '/textures/item/menu/land/license/interact_off.png',
        alt: '使用實體（預設關閉）',
        title: '[off] &c使用實體',
        lore: '[close] &7&m與村民交易／剪羊毛'
      },
      {
        x: 133,
        y: 41,
        icon: '/textures/item/menu/land/license/fly_off.png',
        alt: '自由飛行（預設關閉）',
        title: '[off] &c自由飛行',
        lore: '[close] &7&m仿創造模式飛行'
      },
      {
        x: 79,
        y: 59,
        icon: '/textures/item/menu/land/license/container_off.png',
        alt: '改變容器（預設關閉）',
        title: '[off] &c改變容器',
        lore: '[close] &7&m取出或放入物品／更改告示牌'
      },
      {
        x: 97,
        y: 59,
        icon: '/textures/item/menu/land/license/drop_off.png',
        alt: '丟出物品（預設關閉）',
        title: '[off] &c丟出物品',
        lore: '[close] &7&m於領地內丟棄物品'
      },
      {
        x: 115,
        y: 59,
        icon: '/textures/item/menu/land/license/pvp_off.png',
        alt: '玩家攻擊玩家（預設關閉）',
        title: '[off] &c玩家攻擊玩家',
        lore: '[close] &7&m雙方都要有此權限才能互相攻擊'
      },
      {
        x: 133,
        y: 59,
        icon: '/textures/item/menu/land/license/waypoint_off.png',
        alt: '設置傳送點（預設關閉）',
        title: '[off] &c設置傳送點',
        lore: '[close] &7&m床／重生錨／信標等傳送點'
      }
    ]
  }
}

const resolvedViewKey = computed<ResolvedLandGuiView>(() => {
  if (props.view === 'license') {
    return licenseMode.value === 'everyone' ? 'license-everyone' : 'license-player'
  }
  return props.view
})

const currentView = computed(() => VIEW_MAP[resolvedViewKey.value])

function setLicenseMode(mode: LicenseMode): void {
  licenseMode.value = mode
}
</script>
