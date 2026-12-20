<template>
  <McReelPreviewGui
    :bg="currentView.bg"
    :label="currentView.label"
    :width="176"
    :height="144"
    :slots="currentView.slots"
    :tabs="props.view === 'detail' ? DETAIL_TABS : undefined"
    :active-tab="props.view === 'detail' ? activeDetailTab : undefined"
    tabs-label="寄信與收信介面切換"
    :reset-key="props.view === 'detail' ? activeDetailTab : 'inbox'"
    :mobile-hint="currentView.mobileHint"
    :emoji-map="inlineEmojiMap"
    @update:active-tab="onDetailTabChange"
  />
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { withBase } from 'vitepress'
import type { InlineEmojiEntry } from '../utils/minecraftText'
import type { McGuiPreviewSlot } from '../utils/mcReelGui'
import McReelPreviewGui from './McReelPreviewGui.vue'

type MailGuiView = 'inbox' | 'detail'
type MailDetailTab = 'compose' | 'read'

const props = withDefaults(
  defineProps<{
    view?: MailGuiView
  }>(),
  {
    view: 'inbox'
  }
)

const DETAIL_TABS = [
  { id: 'compose', label: '寄信' },
  { id: 'read', label: '收信' }
] as const

const activeDetailTab = ref<MailDetailTab>('compose')

function onDetailTabChange(id: string): void {
  activeDetailTab.value = id as MailDetailTab
}

const inlineEmojiMap: Record<string, InlineEmojiEntry> = {
  click: { src: withBase('/textures/emoji/click.png'), alt: '點擊' },
  paperclip: { src: withBase('/textures/emoji/paperclip.png'), alt: '附件' },
  steve: { src: withBase('/textures/emoji/mob/steve.png'), alt: '玩家' },
  copper_rank: { src: withBase('/textures/item/menu/rank/copper_rank.png'), alt: '銅牌' },
  online: { src: withBase('/textures/emoji/online.png'), alt: '在線上', className: 'mc-inline-emoji-coin' },
  currency: { src: withBase('/textures/emoji/currency.png'), alt: '貓幣', className: 'mc-inline-emoji-coin' },
  on: { src: withBase('/textures/emoji/on.png'), alt: '開啟' },
  check: { src: withBase('/textures/emoji/check.png'), alt: '啟用' },
  close: { src: withBase('/textures/emoji/close.png'), alt: '停用' },
  mail_unread: { src: withBase('/textures/item/menu/mail/entry_unread.png'), alt: '未讀' },
  mail_attach_read: { src: withBase('/textures/item/menu/mail/entry_attach_read.png'), alt: '已讀-有附件' },
  mail_attach_unread: { src: withBase('/textures/item/menu/mail/entry_attach_unread.png'), alt: '未讀-有附件' },
  mail_cmd_done: { src: withBase('/textures/item/menu/mail/entry_command_read_received.png'), alt: '已讀-指令已執行' }
}

const INBOX_SLOTS: readonly McGuiPreviewSlot[] = [
  {
    key: 'mail_sample_0',
    x: 7,
    y: 23,
    icon: '/textures/item/menu/mail/entry_unread.png',
    alt: '哈囉！',
    title: '&f哈囉！',
    lore: '&7有空一起玩嗎？\n\n[steve] &f寄件人 [copper_rank] &rSteve [online]\n[mail_unread] &f未讀\n\n[click] &f顯示郵件'
  },
  {
    key: 'mail_sample_1',
    x: 25,
    y: 23,
    icon: '/textures/item/menu/mail/entry_attach_unread.png',
    alt: '標題為空（含貓幣附件）',
    title: '&7&o標題為空',
    lore: '[steve] &f寄件人 [copper_rank] &rSteve [online]\n[mail_attach_unread] &f未讀-有附件\n [paperclip] &6100 [currency]\n\n[click] &f顯示郵件'
  },
  {
    key: 'mail_sample_2',
    x: 43,
    y: 23,
    icon: '/textures/item/menu/mail/entry_command_read_received.png',
    alt: '邀請你加入他的房間',
    title: '&f邀請你加入他的房間',
    lore: '&7如果你願意接受此邀請，請執行此郵件附帶的指令。\n\n[steve] &f寄件人 [copper_rank] &rSteve [online]\n[mail_cmd_done] &f已讀-指令已執行\n [paperclip] &6&m可執行指令\n\n[click] &f顯示郵件'
  },
  {
    key: 'mail_sample_3',
    x: 61,
    y: 23,
    icon: '/textures/item/menu/mail/entry_attach_unread.png',
    alt: '歡迎來到貓域！',
    title: '&f歡迎來到貓域！',
    lore: '[mail_attach_unread] &f未讀-有附件\n [paperclip] &7能力卡包#Steve x 1\n\n[click] &f顯示郵件'
  },
  {
    key: 'mail_new',
    x: 25,
    y: 119,
    icon: '/textures/item/menu/add_on.png',
    alt: '新郵件',
    title: '[click] &f新郵件'
  },
  {
    key: 'mail_alert',
    x: 61,
    y: 119,
    icon: '/textures/item/menu/mail/alert_on.png',
    alt: '郵件通知',
    title: '[on] &a郵件通知',
    lore: '[check] &f收到任何郵件播放通知音效。\n[close] &7&m只有收到系統郵件才會播放通知音效。\n\n[click] &f切換狀態'
  },
  {
    key: 'mail_more_actions',
    x: 79,
    y: 119,
    icon: '/textures/item/menu/option.png',
    alt: '更多郵件操作',
    title: '[click] &f更多郵件操作'
  },
  {
    key: 'mail_prev_page',
    x: 115,
    y: 119,
    icon: '/textures/item/menu/last_page_off.png',
    alt: '收件箱上頁',
    title: '&8收件箱上頁',
    disabled: true
  },
  {
    key: 'mail_next_page',
    x: 133,
    y: 119,
    icon: '/textures/item/menu/next_page_off.png',
    alt: '收件箱下頁',
    title: '&8收件箱下頁',
    disabled: true
  }
]

const COMPOSE_SLOTS: readonly McGuiPreviewSlot[] = [
  {
    key: 'mail_compose_content',
    x: 62,
    y: 24,
    w: 52,
    h: 34,
    fullBleed: true,
    detailIcon: '/textures/item/menu/root/mail.png',
    alt: '編輯標題與內文',
    title: '&7&o標題為空',
    lore: '&7&o內文為空\n\n[click] &f選擇操作'
  },
  {
    key: 'mail_compose_money',
    x: 43,
    y: 113,
    icon: '/textures/item/menu/mail/money_off.png',
    alt: '編輯要發送的金額',
    title: '&60 [currency]',
    lore: '&f可用餘額 &61,000 [currency]\n\n[click] &f編輯要發送的金額'
  },
  {
    key: 'mail_compose_send',
    x: 79,
    y: 113,
    icon: '/textures/item/menu/send_off.png',
    alt: '發送郵件',
    title: '&8發送郵件',
    disabled: true
  },
  {
    key: 'mail_compose_recipient',
    x: 115,
    y: 113,
    icon: '/textures/emoji/mob/steve.png',
    alt: '編輯收件人',
    title: '[click] &f編輯收件人'
  }
]

const READ_SLOTS: readonly McGuiPreviewSlot[] = [
  {
    key: 'mail_read_content',
    x: 62,
    y: 24,
    w: 52,
    h: 34,
    fullBleed: true,
    detailIcon: '/textures/item/menu/mail/entry_attach_read.png',
    alt: '郵件內容',
    title: '&7&o標題為空',
    lore: '&7&o內文為空\n\n[mail_attach_read] &f已讀-有附件'
  },
  {
    key: 'mail_read_attach_0',
    x: 7,
    y: 77,
    icon: '/textures/item/custom/enchant_breakthrough/plate/sword.png',
    alt: '取出附件 劍精煉板 x 1',
    title: '[click] &f取出附件 劍精煉板 x 1'
  },
  {
    key: 'mail_read_money',
    x: 43,
    y: 113,
    icon: '/textures/item/menu/mail/money_on.png',
    alt: '取出附件',
    title: '[click] &f取出附件 &6100 [currency]'
  },
  {
    key: 'mail_read_delete',
    x: 79,
    y: 113,
    icon: '/textures/item/menu/delete_on.png',
    alt: '刪除當前郵件',
    title: '[click] &f刪除當前郵件'
  },
  {
    key: 'mail_read_sender',
    x: 115,
    y: 113,
    icon: '/textures/emoji/mob/steve.png',
    alt: '寄件人 Steve',
    title: '[steve] &f寄件人 [copper_rank] &rSteve [online]',
    lore: '[click] &f回覆郵件'
  }
]

const currentView = computed(() => {
  if (props.view === 'detail') {
    return activeDetailTab.value === 'read'
      ? {
          bg: '/textures/gui/mail_show_attach.png',
          label: '收信介面預覽',
          slots: READ_SLOTS,
          mobileHint: '點擊上方欄位查看收信介面各項功能說明'
        }
      : {
          bg: '/textures/gui/mail_new.png',
          label: '撰寫新郵件介面預覽',
          slots: COMPOSE_SLOTS,
          mobileHint: '點擊上方欄位查看撰寫郵件各項功能說明'
        }
  }
  return {
    bg: '/textures/gui/mail.png',
    label: '信箱收件介面預覽',
    slots: INBOX_SLOTS,
    mobileHint: '點擊上方圖示查看信件範例與功能說明'
  }
})
</script>
