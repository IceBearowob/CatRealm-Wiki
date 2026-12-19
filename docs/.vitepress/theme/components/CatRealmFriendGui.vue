<template>
  <McReelPreviewGui
    bg="/textures/gui/friend.png"
    label="朋友清單介面預覽"
    :width="176"
    :height="144"
    :slots="slots"
    mobile-hint="點擊上方圖示查看格子說明或切換偏好開關"
    :emoji-map="inlineEmojiMap"
  />
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { withBase } from 'vitepress'
import type { InlineEmojiEntry } from '../utils/minecraftText'
import type { McGuiPreviewSlot } from '../utils/mcReelGui'
import McReelPreviewGui from './McReelPreviewGui.vue'

const inlineEmojiMap: Record<string, InlineEmojiEntry> = {
  click: { src: withBase('/textures/emoji/click.png'), alt: '點擊' },
  currency: { src: withBase('/textures/emoji/currency.png'), alt: '貓幣', className: 'mc-inline-emoji-coin' },
  on: { src: withBase('/textures/emoji/on.png'), alt: '開啟' },
  off: { src: withBase('/textures/emoji/off.png'), alt: '關閉' }
}

const alertEnabled = ref(true)
const dndEnabled = ref(false)

const GRID_SLOTS: readonly McGuiPreviewSlot[] = Array.from({ length: 45 }, (_, idx) => {
  const row = Math.floor(idx / 9)
  const col = idx % 9
  const x = 7 + col * 18
  const y = 23 + row * 18

  if (idx < 4) {
    return {
      key: `friend_slot_${idx}`,
      x,
      y,
      alt: `已解鎖朋友欄位（${idx + 1}/4）`,
      title: '&a已解鎖朋友欄位',
      lore: '&7初始朋友容量共 &f4 &7格\n&7點擊清單內的朋友可傳送、追蹤、改備註或移除'
    }
  }

  return {
    key: `friend_locked_${idx}`,
    x,
    y,
    icon: '/textures/item/menu/locked.png',
    alt: '購買朋友容量',
    title: '&f購買朋友容量',
    lore: '&7花費 &e100 [currency] &7貓幣增加 &f1 &7格\n&7最高可擴充至 &f500 &7格（新手衝刺簽到另贈 9 格）'
  }
})

const slots = computed<McGuiPreviewSlot[]>(() => [
  ...GRID_SLOTS,
  {
    key: 'add_friend',
    x: 25,
    y: 119,
    icon: '/textures/item/menu/add_on.png',
    alt: '新增朋友',
    title: '[click] &f新增朋友',
    lore: '&7輸入玩家名稱送出朋友申請\n&7對方會收到附帶同意／拒絕指令的信件'
  },
  {
    key: 'online_alert',
    x: 61,
    y: 119,
    icon: alertEnabled.value
      ? '/textures/item/menu/friend/online_and_offline_alert_on.png'
      : '/textures/item/menu/friend/online_and_offline_alert_off.png',
    alt: `朋友上線和離線通知（${alertEnabled.value ? '開啟' : '關閉'}）`,
    title: `${alertEnabled.value ? '[on] &a' : '[off] &c'}朋友上線和離線通知`,
    lore: `${alertEnabled.value ? '&f朋友上線或離線時會顯示通知' : '&7不接收朋友上線與離線通知'}\n&8點擊預覽切換開關`,
    onToggle: () => {
      alertEnabled.value = !alertEnabled.value
    }
  },
  {
    key: 'dnd_mode',
    x: 79,
    y: 119,
    icon: dndEnabled.value
      ? '/textures/item/menu/friend/do_not_disturb_mode_on.png'
      : '/textures/item/menu/friend/do_not_disturb_mode_off.png',
    alt: `朋友勿打擾模式（${dndEnabled.value ? '開啟' : '關閉'}）`,
    title: `${dndEnabled.value ? '[on] &a' : '[off] &c'}朋友勿打擾模式`,
    lore: `${dndEnabled.value ? '&f其他朋友無法傳送過來或追蹤你的位置' : '&7允許朋友傳送到你身邊或追蹤你的位置'}\n&8點擊預覽切換開關`,
    onToggle: () => {
      dndEnabled.value = !dndEnabled.value
    }
  },
  {
    key: 'friend_prev_page',
    x: 115,
    y: 119,
    icon: '/textures/item/menu/last_page_off.png',
    alt: '朋友上頁',
    title: '&7朋友上頁',
    lore: '&8目前位於第 1 頁',
    disabled: true
  },
  {
    key: 'friend_next_page',
    x: 133,
    y: 119,
    icon: '/textures/item/menu/next_page_off.png',
    alt: '朋友下頁',
    title: '&7朋友下頁',
    lore: '&8沒有下一頁',
    disabled: true
  }
])
</script>
