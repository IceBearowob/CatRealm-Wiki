<template>
  <div class="mc-gui-wrapper">
    <div class="mc-land-container">
      <!-- 領地權限介面切換分頁 -->
      <div v-if="props.view === 'license'" class="mc-land-tabs" role="tablist" aria-label="領地權限類型切換">
        <button
          v-for="tab in LICENSE_TABS"
          :key="tab.id"
          type="button"
          role="tab"
          :aria-selected="licenseMode === tab.id"
          class="mc-land-tab-btn"
          :class="{ active: licenseMode === tab.id }"
          @click="setLicenseMode(tab.id)"
        >
          {{ tab.label }}
        </button>
      </div>

      <div
        role="region"
        :aria-label="currentView.label"
        class="mc-land-canvas"
        :style="{
          aspectRatio: `${currentView.width} / ${currentView.height}`,
          backgroundImage: `url(${withBase(currentView.bg)})`
        }"
      >
        <div
          v-for="(slot, idx) in currentView.slots"
          :key="`${resolvedViewKey}-${idx}`"
          :role="currentView.interactive ? 'button' : undefined"
          :tabindex="currentView.interactive ? 0 : undefined"
          :aria-label="currentView.interactive ? slot.alt : undefined"
          :aria-disabled="slot.disabled ? 'true' : undefined"
          :aria-hidden="!currentView.interactive ? 'true' : undefined"
          class="mc-pos-item mc-land-slot"
          :class="{
            'is-interactive': currentView.interactive,
            'is-clickable': currentView.interactive && !slot.disabled && !!(slot.link || slot.anchor),
            'is-disabled': !!slot.disabled,
            'is-non-interactive': !currentView.interactive,
            'is-full-bleed': !!slot.fullBleed,
            selected: currentView.interactive && isMobileView && selectedIdx === idx
          }"
          :style="{
            left: (slot.x / currentView.width * 100) + '%',
            top: (slot.y / currentView.height * 100) + '%',
            width: ((slot.w ?? 18) / currentView.width * 100) + '%',
            height: ((slot.h ?? 18) / currentView.height * 100) + '%'
          }"
          @mouseenter="onSlotHover($event, slot)"
          @mouseleave="currentView.interactive && hideTooltip()"
          @focus="onSlotHover($event, slot)"
          @blur="currentView.interactive && hideTooltip()"
          @click="onSlotClick(idx)"
          @keydown.enter.prevent="onSlotClick(idx)"
          @keydown.space.prevent="onSlotClick(idx)"
        >
          <div v-if="currentView.interactive && !slot.disabled" class="mc-slot-highlight"></div>
          <img :src="withBase(slot.icon)" :alt="slot.alt" class="mc-pixel-icon" />
        </div>
      </div>

      <!-- 手機版點擊詳情卡 / 操作提示 -->
      <div v-if="currentView.interactive && isMobileView && selectedSlot" class="mc-mobile-detail-card">
        <div class="mc-detail-header">
          <img :src="withBase(selectedSlot.icon)" :alt="selectedSlot.alt" class="mc-detail-icon" />
          <div class="mc-detail-title" v-html="formatLandText(selectedSlot.title ?? selectedSlot.alt)"></div>
          <button
            type="button"
            class="mc-detail-close"
            aria-label="關閉詳情"
            @click="selectedIdx = null"
          >✕</button>
        </div>
        <div v-if="selectedSlot.lore" class="mc-detail-lore" v-html="formatLandText(selectedSlot.lore)"></div>
        <div v-if="selectedSlot.link || hasAnchorTarget(selectedSlot.anchor)" class="mc-detail-actions">
          <a
            v-if="selectedSlot.link"
            :href="withBase(selectedSlot.link)"
            class="mc-detail-action"
          >
            {{ selectedSlot.actionLabel ?? '前往頁面 →' }}
          </a>
          <button
            v-else-if="hasAnchorTarget(selectedSlot.anchor)"
            type="button"
            class="mc-detail-action"
            @click="scrollToAnchor(selectedSlot.anchor)"
          >
            {{ selectedSlot.actionLabel ?? '跳至詳細說明 ↓' }}
          </button>
        </div>
      </div>
      <div v-else-if="currentView.interactive && isMobileView" class="mc-mobile-hint">
        {{ currentView.mobileHint }}
      </div>
    </div>

    <!-- Minecraft 經典黑紫 Tooltip 懸浮窗 -->
    <div
      v-if="currentView.interactive"
      ref="tooltipRef"
      class="mc-floating-tooltip mc-land-tooltip"
      :class="{ visible: tooltip.visible, 'placement-bottom': tooltip.placement === 'bottom' }"
      :style="{ left: tooltip.x + 'px', top: tooltip.y + 'px' }"
    >
      <div class="tooltip-title" v-html="formatLandText(tooltip.title)"></div>
      <div v-if="tooltip.lore" class="tooltip-lore" v-html="formatLandText(tooltip.lore)"></div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRouter, withBase } from 'vitepress'
import { LAND_ODDS_PAGES } from '../data/landOddsData'
import { formatMinecraftText, type InlineEmojiEntry } from '../utils/minecraftText'
import { useMcTooltip } from '../utils/useMcTooltip'

type LandGuiView = 'main' | 'config' | 'draw' | 'license' | 'license-everyone' | 'license-player'
type ResolvedLandGuiView = 'main' | 'config' | 'draw' | 'license-everyone' | 'license-player'
type LicenseMode = 'everyone' | 'player'

interface LandGuiSlot {
  x: number
  y: number
  w?: number
  h?: number
  fullBleed?: boolean
  icon: string
  alt: string
  title?: string
  lore?: string
  link?: string
  anchor?: string
  actionLabel?: string
  disabled?: boolean
}

interface LandGuiViewConfig {
  width: number
  height: number
  bg: string
  label: string
  interactive: boolean
  mobileHint?: string
  slots: LandGuiSlot[]
}

const LICENSE_TABS: readonly { id: LicenseMode; label: string }[] = [
  { id: 'everyone', label: '所有人預設權限' },
  { id: 'player', label: '特定玩家權限' }
]

const props = defineProps<{
  view: LandGuiView
}>()

const router = useRouter()
const { tooltipRef, tooltip, isMobileView, showTooltip, hideTooltip } = useMcTooltip()
const selectedIdx = ref<number | null>(null)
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

function formatLandText(text: string): string {
  return formatMinecraftText(text, inlineEmojiMap)
}

const LAND_ODDS_LORE_BY_ID = new Map(
  LAND_ODDS_PAGES.flat().map((item) => [item.id, item.lore])
)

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
      { x: 7, y: 23, icon: '/textures/item/field_guide/island/ice_spikes.png', alt: '冰刺', title: '&f冰刺', lore: LAND_ODDS_LORE_BY_ID.get('ice_spikes') ?? '' },
      { x: 25, y: 23, icon: '/textures/item/random_island/structure/swamp_hut.png', alt: '沼澤小屋', title: '&f沼澤小屋', lore: LAND_ODDS_LORE_BY_ID.get('swamp_hut') ?? '' },
      { x: 43, y: 23, icon: '/textures/item/random_island/structure/ancient_city.png', alt: '遠古城市', title: '&f遠古城市', lore: LAND_ODDS_LORE_BY_ID.get('ancient_city') ?? '' },
      { x: 61, y: 23, icon: '/textures/item/random_island/structure/trail_ruins.png', alt: '古蹟廢墟', title: '&f古蹟廢墟', lore: LAND_ODDS_LORE_BY_ID.get('trail_ruins') ?? '' },
      { x: 97, y: 23, icon: '/textures/item/field_guide/island/deep_dark.png', alt: '深淵', title: '&f深淵', lore: LAND_ODDS_LORE_BY_ID.get('deep_dark') ?? '' },
      { x: 115, y: 23, icon: '/textures/item/field_guide/island/sunflower_plains.png', alt: '向日葵平原', title: '&f向日葵平原', lore: LAND_ODDS_LORE_BY_ID.get('sunflower_plains') ?? '' },
      { x: 133, y: 23, icon: '/textures/item/random_island/structure/monument.png', alt: '海底神殿', title: '&f海底神殿', lore: LAND_ODDS_LORE_BY_ID.get('monument') ?? '' },
      { x: 151, y: 23, icon: '/textures/item/random_island/structure/stronghold.png', alt: '要塞', title: '&f要塞', lore: LAND_ODDS_LORE_BY_ID.get('stronghold') ?? '' },
      {
        x: 79,
        y: 41,
        icon: '/textures/item/menu/ticket_on.png',
        alt: '生成新的隨機領地',
        title: '[click] &f生成新的隨機領地',
        lore: '&61,000 [currency] &f/ 每次'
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
const selectedSlot = computed<LandGuiSlot | null>(() => {
  if (!currentView.value.interactive || selectedIdx.value === null) return null
  return currentView.value.slots[selectedIdx.value] ?? null
})

function setLicenseMode(mode: LicenseMode) {
  licenseMode.value = mode
  selectedIdx.value = null
  hideTooltip()
}

watch(isMobileView, (mobile) => {
  if (!mobile) {
    selectedIdx.value = null
  }
})

watch(
  () => props.view,
  () => {
    selectedIdx.value = null
    hideTooltip()
  }
)

function hasAnchorTarget(anchor?: string): boolean {
  return Boolean(anchor && typeof document !== 'undefined' && document.getElementById(anchor))
}

function scrollToAnchor(anchor?: string) {
  if (!anchor || typeof document === 'undefined') return
  const el = document.getElementById(anchor)
  if (!el) return
  el.scrollIntoView({ behavior: 'smooth', block: 'center' })
  el.classList.remove('mc-highlight-target')
  void el.offsetWidth
  el.classList.add('mc-highlight-target')
  setTimeout(() => el.classList.remove('mc-highlight-target'), 2000)
}

function onSlotHover(event: MouseEvent | FocusEvent, slot: LandGuiSlot) {
  if (!currentView.value.interactive || isMobileView.value || !slot.title) return
  showTooltip(event as MouseEvent, slot.title, slot.lore ?? '')
}

function onSlotClick(idx: number) {
  const slot = currentView.value.slots[idx]
  if (!currentView.value.interactive || !slot) return

  if (isMobileView.value) {
    selectedIdx.value = selectedIdx.value === idx ? null : idx
    return
  }

  if (slot.disabled) return
  if (slot.link) {
    hideTooltip()
    router.go(withBase(slot.link))
    return
  }
  if (slot.anchor) {
    hideTooltip()
    scrollToAnchor(slot.anchor)
  }
}
</script>

<style scoped>
.mc-land-container {
  width: 100%;
  max-width: 528px;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.mc-land-tabs {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
  margin-bottom: 12px;
}

.mc-land-tab-btn {
  padding: 6px 14px;
  border-radius: 6px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-2);
  font-size: 13px;
  cursor: pointer;
  transition: border-color 0.15s ease, background-color 0.15s ease, color 0.15s ease;
}

.mc-land-tab-btn:hover {
  border-color: var(--vp-c-brand-1);
}

.mc-land-tab-btn.active {
  background: var(--vp-c-brand-soft);
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
  font-weight: 600;
}

.mc-land-canvas {
  position: relative;
  width: 100%;
  max-width: 528px;
  height: auto;
  background-size: 100% 100%;
  background-repeat: no-repeat;
  image-rendering: pixelated;
  image-rendering: crisp-edges;
  filter: drop-shadow(0 8px 20px rgba(0, 0, 0, 0.45));
}

.mc-land-slot.is-interactive {
  cursor: default;
}

.mc-land-slot.is-clickable {
  cursor: pointer;
}

.mc-land-slot.is-disabled {
  cursor: not-allowed;
}

.mc-land-slot.is-non-interactive {
  cursor: default;
  pointer-events: none;
}

.mc-land-slot.is-full-bleed .mc-pixel-icon {
  width: 100%;
  height: 100%;
}

.mc-land-slot.is-full-bleed .mc-slot-highlight {
  inset: 0;
}

.mc-land-slot.selected .mc-slot-highlight {
  opacity: 1;
  background-color: rgba(255, 255, 255, 0.35);
  box-shadow: inset 0 0 0 2px #ffaa00;
}

@media (hover: hover) {
  .mc-land-slot.is-interactive:not(.is-disabled):hover .mc-slot-highlight {
    opacity: 1;
  }
}

@media (max-width: 768px), (hover: none), (pointer: coarse) {
  .mc-land-slot.is-interactive {
    cursor: pointer;
  }
}

.mc-land-tooltip .tooltip-lore {
  margin-top: 10px;
}
</style>
