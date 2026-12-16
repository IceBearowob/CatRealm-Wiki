<template>
  <McReelPreviewGui
    bg="/textures/gui/buff.png"
    label="輔助功能預設狀態介面預覽"
    :width="176"
    :height="72"
    :slots="SLOTS"
    mobile-hint="點擊上方圖示查看預設狀態與說明"
    :emoji-map="inlineEmojiMap"
  />
</template>

<script setup lang="ts">
import { withBase } from 'vitepress'
import type { InlineEmojiEntry } from '../utils/minecraftText'
import type { McGuiPreviewSlot } from '../utils/mcReelGui'
import McReelPreviewGui from './McReelPreviewGui.vue'

const inlineEmojiMap: Record<string, InlineEmojiEntry> = {
  on: { src: withBase('/textures/emoji/on.png'), alt: '開啟' },
  off: { src: withBase('/textures/emoji/off.png'), alt: '關閉' },
  check: { src: withBase('/textures/emoji/check.png'), alt: '啟用' },
  close: { src: withBase('/textures/emoji/close.png'), alt: '停用' }
}

const ON_BG = '/textures/item/menu/background/toggle_on.png'
const OFF_BG = '/textures/item/menu/background/theme_light.png'

const SLOTS: readonly McGuiPreviewSlot[] = [
  {
    key: 'forever_night_vision',
    x: 7,
    y: 23,
    bgIcon: OFF_BG,
    icon: '/textures/item/menu/buff/forever_night_vision__off.png',
    alt: '永久夜視（預設關閉）',
    title: '[off] &c永久夜視',
    lore: '[close] &7&m獲得無限持續時間的夜視狀態效果。\n[check] &f去喝夜視藥水吧！'
  },
  {
    key: 'afk_protection',
    x: 25,
    y: 23,
    bgIcon: OFF_BG,
    icon: '/textures/item/menu/buff/afk_protection__off.png',
    alt: '掛機保護（預設關閉）',
    title: '[off] &c掛機保護',
    lore: '[close] &7&m未移動超過 10 分鐘時受到任何傷害將暫時踢出伺服器。\n[check] &f掛機時需注意周圍怪物。'
  },
  {
    key: 'display_health',
    x: 43,
    y: 23,
    bgIcon: ON_BG,
    icon: '/textures/item/menu/buff/display_health__on.png',
    alt: '顯示血量（預設開啟）',
    title: '[on] &a顯示血量',
    lore: '[check] &f生物頭頂浮現剩餘血量條。'
  },
  {
    key: 'record_death_location',
    x: 61,
    y: 23,
    bgIcon: ON_BG,
    icon: '/textures/item/menu/buff/record_death_location__on.png',
    alt: '紀錄死亡位置（預設開啟）',
    title: '[on] &a紀錄死亡位置',
    lore: '[check] &f死亡時在信標內留下一個死亡信標。\n[close] &7&m去拿回生羅盤吧！'
  },
  {
    key: 'auto_restock',
    x: 79,
    y: 23,
    bgIcon: OFF_BG,
    icon: '/textures/item/menu/buff/auto_restock__off.png',
    alt: '自動補貨（預設關閉）',
    title: '[off] &c自動補貨',
    lore: '[close] &7&m用盡時從背包內取出。\n[close] &7&m用盡時從背包內的界伏盒取出。'
  },
  {
    key: 'auto_fishing',
    x: 97,
    y: 23,
    bgIcon: ON_BG,
    icon: '/textures/item/menu/buff/auto_fishing__on.png',
    alt: '自動釣魚（預設開啟）',
    title: '[on] &a自動釣魚',
    lore: '[check] &f魚咬鈎時收竿。\n[check] &f收竿後再次拋竿。\n[check] &f重登遊戲再次拋竿。'
  },
  {
    key: 'auto_elytra',
    x: 115,
    y: 23,
    bgIcon: OFF_BG,
    icon: '/textures/item/menu/buff/auto_elytra__off.png',
    alt: '自動鞘翅（預設關閉）',
    title: '[off] &c自動鞘翅',
    lore: '[close] &7&m手持煙火穿著鞘翅。\n[close] &7&m手持非煙火穿著盔甲。\n[close] &7&m墜落時穿著鞘翅。'
  },
  {
    key: 'auto_tool',
    x: 133,
    y: 23,
    bgIcon: OFF_BG,
    icon: '/textures/item/menu/buff/auto_tool__off.png',
    alt: '自動工具（預設關閉）',
    title: '[off] &c自動工具',
    lore: '[close] &7&m攻擊生物使用最痛的武器。\n[close] &7&m挖掘方塊使用最快的工具。'
  },
  {
    key: 'auto_plant',
    x: 151,
    y: 23,
    bgIcon: OFF_BG,
    icon: '/textures/item/menu/buff/auto_plant__off.png',
    alt: '自動種植（預設關閉）',
    title: '[off] &c自動種植',
    lore: '[close] &7&m採收成熟農作物後種下種子。'
  },
  {
    key: 'organize_backpack',
    x: 7,
    y: 41,
    bgIcon: ON_BG,
    icon: '/textures/item/menu/buff/organize_backpack__on.png',
    alt: '整理背包（預設開啟）',
    title: '[on] &a整理背包',
    lore: '[check] &f容器內 Shift + 右鍵 排序所有物品。'
  },
  {
    key: 'preview_food_info',
    x: 25,
    y: 41,
    bgIcon: ON_BG,
    icon: '/textures/item/menu/buff/preview_food_info__on.png',
    alt: '預覽食物資訊（預設開啟）',
    title: '[on] &a預覽食物資訊',
    lore: '[check] &f提示食物補充飢餓值量。\n[check] &f提示食物飽食度。'
  },
  {
    key: 'preview_shulker_box',
    x: 43,
    y: 41,
    bgIcon: OFF_BG,
    icon: '/textures/item/menu/buff/preview_shulker_box__off.png',
    alt: '預覽界伏盒內容物（預設關閉）',
    title: '[off] &c預覽界伏盒內容物',
    lore: '[close] &7&m提示全部內容物。'
  },
  {
    key: 'handheld_light',
    x: 61,
    y: 41,
    bgIcon: ON_BG,
    icon: '/textures/item/menu/buff/handheld_light__on.png',
    alt: '手持光源（預設開啟）',
    title: '[on] &a手持光源',
    lore: '[check] &f發光物品照亮周圍。'
  },
  {
    key: 'entity_perspective',
    x: 79,
    y: 41,
    bgIcon: OFF_BG,
    icon: '/textures/item/menu/buff/entity_perspective__off.png',
    alt: '生物透視（預設關閉）',
    title: '[off] &c生物透視',
    lore: '[close] &7&m隔牆也能看到生物類型。'
  },
  {
    key: 'drop_perspective',
    x: 97,
    y: 41,
    bgIcon: OFF_BG,
    icon: '/textures/item/menu/buff/drop_perspective__off.png',
    alt: '掉落物透視（預設關閉）',
    title: '[off] &c掉落物透視',
    lore: '[close] &7&m隔牆也能看到掉落物材質。'
  },
  {
    key: 'soul_sighting',
    x: 115,
    y: 41,
    bgIcon: ON_BG,
    icon: '/textures/item/menu/buff/soul_sighting__on.png',
    alt: '靈魂出竅（預設開啟）',
    title: '[on] &a靈魂出竅',
    lore: '[check] &f遊戲中 F3 + N 或 /soul 開始觀察者。\n[check] &f遊戲中 F3 + N 或 /soul 結束觀察者。\n[check] &f觀察者可預覽容器。'
  },
  {
    key: 'do_insomnia',
    x: 133,
    y: 41,
    bgIcon: ON_BG,
    icon: '/textures/item/menu/buff/do_insomnia__on.png',
    alt: '生成夜魅（預設開啟）',
    title: '[on] &a生成夜魅',
    lore: '[check] &f夜晚允許生成夜魅在頭上。\n[close] &7&m夜晚禁止生成夜魅在頭上。'
  },
  {
    key: 'quit_and_join_notify',
    x: 151,
    y: 41,
    bgIcon: ON_BG,
    icon: '/textures/item/menu/buff/quit_and_join_notify__on.png',
    alt: '進出入通知（預設開啟）',
    title: '[on] &a進出入通知',
    lore: '[check] &f上下線時公告並通知朋友。'
  }
]
</script>
