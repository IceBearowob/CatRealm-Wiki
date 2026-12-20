<template>
  <McReelPreviewGui
    bg="/textures/gui/log.png"
    label="紀錄查詢介面預覽"
    :width="176"
    :height="144"
    :slots="SLOTS"
    mobile-hint="點擊上方圖示查看紀錄內容與按鈕說明"
    :emoji-map="inlineEmojiMap"
  />
</template>

<script setup lang="ts">
import { withBase } from 'vitepress'
import type { InlineEmojiEntry } from '../utils/minecraftText'
import type { McGuiPreviewSlot } from '../utils/mcReelGui'
import McReelPreviewGui from './McReelPreviewGui.vue'

const inlineEmojiMap: Record<string, InlineEmojiEntry> = {
  clock: { src: withBase('/textures/emoji/clock.png'), alt: '時間' },
  online: { src: withBase('/textures/emoji/online.png'), alt: '在線上', className: 'mc-inline-emoji-coin' },
  copper_rank: { src: withBase('/textures/item/menu/rank/copper_rank.png'), alt: '銅牌' }
}

const OPERATOR_LINE = '&f操作人 [copper_rank] &fSteve [online]'

const SLOTS: readonly McGuiPreviewSlot[] = [
  {
    key: 'log_slot_0',
    x: 7,
    y: 23,
    icon: '/textures/block/redstone_ore.png',
    alt: '紅石礦',
    title: '&e紅石礦',
    lore:
      `&b方塊更新\n` +
      `&7124 / 64 / -32\n` +
      `${OPERATOR_LINE}\n` +
      `[clock] &f12 分 之前\n` +
      `&82026-12-20 12:41:16`
  },
  {
    key: 'log_slot_1',
    x: 25,
    y: 23,
    icon: '/textures/item/lead.png',
    alt: '拴繩',
    title: '&e拴繩',
    lore:
      `&b物品撿起\n` +
      `&7125 / 65 / -31\n` +
      `${OPERATOR_LINE}\n` +
      `[clock] &f18 分 之前\n` +
      `&82026-12-20 12:35:33`
  },
  {
    key: 'log_slot_2',
    x: 43,
    y: 23,
    icon: '/textures/item/diamond.png',
    alt: '鑽石',
    title: '&e鑽石',
    lore:
      `&b物品取出\n` +
      `&7122 / 64 / -30\n` +
      `${OPERATOR_LINE}\n` +
      `[clock] &f35 分 之前\n` +
      `&82026-12-20 12:18:05`
  },
  {
    key: 'log_slot_3',
    x: 61,
    y: 23,
    icon: '/textures/item/emerald.png',
    alt: '綠寶石',
    title: '&e綠寶石',
    lore:
      `&b物品放入\n` +
      `&7122 / 64 / -30\n` +
      `${OPERATOR_LINE}\n` +
      `[clock] &f36 分 之前\n` +
      `&82026-12-20 12:17:42`
  },
  {
    key: 'log_slot_4',
    x: 79,
    y: 23,
    icon: '/textures/item/iron_pickaxe.png',
    alt: '鐵鎬',
    title: '&e鐵鎬',
    lore:
      `&b物品掉落\n` +
      `&7123 / 64 / -31\n` +
      `${OPERATOR_LINE}\n` +
      `[clock] &f48 分 之前\n` +
      `&82026-12-20 12:05:19`
  },
  {
    key: 'log_slot_5',
    x: 97,
    y: 23,
    icon: '/textures/block/stone_bricks.png',
    alt: '石磚',
    title: '&e石磚',
    lore:
      `&b方塊放置\n` +
      `&7120 / 65 / -34\n` +
      `${OPERATOR_LINE}\n` +
      `[clock] &f1 時 之前\n` +
      `&82026-12-20 11:52:10`
  },
  {
    key: 'log_slot_6',
    x: 115,
    y: 23,
    icon: '/textures/block/chest.png',
    alt: '儲物箱',
    title: '&e儲物箱',
    lore:
      `&b方塊破壞\n` +
      `&7121 / 64 / -30\n` +
      `${OPERATOR_LINE}\n` +
      `[clock] &f2 時 之前\n` +
      `&82026-12-20 10:44:28`
  },
  {
    key: 'log_slot_7',
    x: 133,
    y: 23,
    icon: '/textures/item/trader_llama_spawn_egg.png',
    alt: '商駝',
    title: '&f商駝',
    lore:
      `&b實體捕捉\n` +
      `&7123 / 65 / -33\n` +
      `${OPERATOR_LINE}\n` +
      `[clock] &f3 時 之前\n` +
      `&82026-12-20 09:40:49`
  },
  {
    key: 'log_slot_8',
    x: 151,
    y: 23,
    icon: '/textures/item/villager_spawn_egg.png',
    alt: '村民',
    title: '&f村民',
    lore:
      `&b實體交易\n` +
      `&7119 / 64 / -29\n` +
      `${OPERATOR_LINE}\n` +
      `[clock] &f5 時 之前\n` +
      `&82026-12-20 07:15:03`
  },
  {
    key: 'log_prev_page',
    x: 115,
    y: 119,
    icon: '/textures/item/menu/last_page_off.png',
    alt: '搜尋結果上頁',
    title: '&8搜尋結果上頁',
    disabled: true
  },
  {
    key: 'log_next_page',
    x: 133,
    y: 119,
    icon: '/textures/item/menu/next_page_off.png',
    alt: '搜尋結果下頁',
    title: '&8搜尋結果下頁',
    disabled: true
  },
  {
    key: 'log_jump_page',
    x: 151,
    y: 119,
    icon: '/textures/item/menu/dot_off.png',
    alt: '搜尋結果跳頁',
    title: '&8搜尋結果跳頁',
    disabled: true
  }
]
</script>
