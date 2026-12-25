import { AUCTION_ROUNDS } from './auctionData'
import { FIELD_GUIDE_LIST } from './fieldGuides'
import { pickMcEmojis } from '../utils/mcEmoji'
import type { InlineEmojiEntry } from '../utils/minecraftText'
import {
  buildGridSlots,
  buildPageNavSlots,
  buildSamplePlayerSlot,
  type McGuiPreviewSlot
} from '../utils/mcReelGui'

export interface StaticGuiPreset {
  bg: string
  label: string
  width: number
  height: number
  slots: readonly McGuiPreviewSlot[]
  mobileHint?: string
  emojiMap?: Record<string, InlineEmojiEntry>
}

const BUFF_ON_BG = '/textures/item/menu/background/toggle_on.png'
const BUFF_OFF_BG = '/textures/item/menu/background/theme_light.png'
const LOG_OPERATOR_LINE = '&f操作人 [copper_rank] &fSteve [online]'

const AUCTION_SLOTS: readonly McGuiPreviewSlot[] = AUCTION_ROUNDS
  .filter((round) => round.status !== 'ended')
  .slice(0, 5)
  .flatMap((round, rowIdx) => {
    const isFirstRow = rowIdx === 0

    return round.lots.map((lot, colIdx) => {
      const floorLine =
        lot.floorPrice !== undefined
          ? lot.currency === 'diamond'
            ? `&f底價 &#2cbaa8${lot.floorPrice} [diamond]`
            : `&f底價 &6${lot.floorPrice} [currency]`
          : lot.currency === 'diamond'
            ? '&f底價 &#2cbaa864 [diamond] &7／格'
            : '&f底價 &6100 [currency] &7／格'

      const lore = isFirstRow
        ? `${floorLine}\n&7已有 0 人出價／${lot.slots} 名額\n\n[click] &f出價`
        : `${floorLine}\n&7${lot.slots} 名額`

      return {
        key: `auction_${round.roundId}_${lot.id}`,
        x: 7 + colIdx * 18,
        y: 23 + rowIdx * 18,
        icon: lot.icon,
        alt: lot.rawName,
        title: lot.name,
        lore
      }
    })
  })

export const STATIC_GUI_PRESETS = {
  auction: {
    bg: '/textures/gui/auction.png',
    label: '每週競標介面預覽',
    width: 176,
    height: 126,
    slots: AUCTION_SLOTS,
    mobileHint: '點擊上方家具查看底價與名額資訊',
    emojiMap: pickMcEmojis(['click', 'currency', 'diamond'])
  },
  beacon: {
    bg: '/textures/gui/beacon.png',
    label: '信標清單介面預覽',
    width: 176,
    height: 144,
    mobileHint: '點擊上方圖示查看欄位與功能說明',
    emojiMap: pickMcEmojis(['click']),
    slots: [
      {
        key: 'beacon_slot_0',
        x: 7,
        y: 23,
        icon: '/textures/item/apple.png',
        alt: '範例信標（家）',
        title: '&f家',
        lore: '&f主世界 / 100 / 64 / -200\n\n[click] &f選擇操作'
      },
      ...buildGridSlots(
        43,
        (idx, { x, y }) => ({
          key: `beacon_locked_${idx}`,
          x,
          y,
          icon: '/textures/item/menu/locked.png',
          alt: '購買信標容量',
          title: '[click] &f購買信標容量'
        }),
        2
      ),
      {
        key: 'add_beacon',
        x: 25,
        y: 119,
        icon: '/textures/item/menu/add_on.png',
        alt: '將當前位置加入信標',
        title: '[click] &f將當前位置加入信標'
      },
      ...buildPageNavSlots({
        keyPrefix: 'beacon',
        prevLabel: '信標上頁',
        nextLabel: '信標下頁'
      })
    ]
  },
  buff: {
    bg: '/textures/gui/buff.png',
    label: '輔助功能預設狀態介面預覽',
    width: 176,
    height: 72,
    mobileHint: '點擊上方圖示查看預設狀態與說明',
    emojiMap: pickMcEmojis(['on', 'off', 'check', 'close']),
    slots: [
      {
        key: 'forever_night_vision',
        x: 7,
        y: 23,
        bgIcon: BUFF_OFF_BG,
        icon: '/textures/item/menu/buff/forever_night_vision__off.png',
        alt: '永久夜視（預設關閉）',
        title: '[off] &c永久夜視',
        lore: '[close] &7&m獲得無限持續時間的夜視狀態效果。\n[check] &f去喝夜視藥水吧！'
      },
      {
        key: 'afk_protection',
        x: 25,
        y: 23,
        bgIcon: BUFF_OFF_BG,
        icon: '/textures/item/menu/buff/afk_protection__off.png',
        alt: '掛機保護（預設關閉）',
        title: '[off] &c掛機保護',
        lore: '[close] &7&m未移動超過 10 分鐘時受到任何傷害將暫時踢出伺服器。\n[check] &f掛機時需注意周圍怪物。'
      },
      {
        key: 'display_health',
        x: 43,
        y: 23,
        bgIcon: BUFF_ON_BG,
        icon: '/textures/item/menu/buff/display_health__on.png',
        alt: '顯示血量（預設開啟）',
        title: '[on] &a顯示血量',
        lore: '[check] &f生物頭頂浮現剩餘血量條。'
      },
      {
        key: 'record_death_location',
        x: 61,
        y: 23,
        bgIcon: BUFF_ON_BG,
        icon: '/textures/item/menu/buff/record_death_location__on.png',
        alt: '紀錄死亡位置（預設開啟）',
        title: '[on] &a紀錄死亡位置',
        lore: '[check] &f死亡時在信標內留下一個死亡信標。\n[close] &7&m去拿回生羅盤吧！'
      },
      {
        key: 'auto_restock',
        x: 79,
        y: 23,
        bgIcon: BUFF_OFF_BG,
        icon: '/textures/item/menu/buff/auto_restock__off.png',
        alt: '自動補貨（預設關閉）',
        title: '[off] &c自動補貨',
        lore: '[close] &7&m用盡時從背包內取出。\n[close] &7&m用盡時從背包內的界伏盒取出。'
      },
      {
        key: 'auto_fishing',
        x: 97,
        y: 23,
        bgIcon: BUFF_ON_BG,
        icon: '/textures/item/menu/buff/auto_fishing__on.png',
        alt: '自動釣魚（預設開啟）',
        title: '[on] &a自動釣魚',
        lore: '[check] &f魚咬鈎時收竿。\n[check] &f收竿後再次拋竿。\n[check] &f重登遊戲再次拋竿。'
      },
      {
        key: 'auto_elytra',
        x: 115,
        y: 23,
        bgIcon: BUFF_OFF_BG,
        icon: '/textures/item/menu/buff/auto_elytra__off.png',
        alt: '自動鞘翅（預設關閉）',
        title: '[off] &c自動鞘翅',
        lore: '[close] &7&m手持煙火穿著鞘翅。\n[close] &7&m手持非煙火穿著盔甲。\n[close] &7&m墜落時穿著鞘翅。'
      },
      {
        key: 'auto_tool',
        x: 133,
        y: 23,
        bgIcon: BUFF_OFF_BG,
        icon: '/textures/item/menu/buff/auto_tool__off.png',
        alt: '自動工具（預設關閉）',
        title: '[off] &c自動工具',
        lore: '[close] &7&m攻擊生物使用最痛的武器。\n[close] &7&m挖掘方塊使用最快的工具。'
      },
      {
        key: 'auto_plant',
        x: 151,
        y: 23,
        bgIcon: BUFF_OFF_BG,
        icon: '/textures/item/menu/buff/auto_plant__off.png',
        alt: '自動種植（預設關閉）',
        title: '[off] &c自動種植',
        lore: '[close] &7&m採收成熟農作物後種下種子。'
      },
      {
        key: 'organize_backpack',
        x: 7,
        y: 41,
        bgIcon: BUFF_ON_BG,
        icon: '/textures/item/menu/buff/organize_backpack__on.png',
        alt: '整理背包（預設開啟）',
        title: '[on] &a整理背包',
        lore: '[check] &f容器內 Shift + 右鍵 排序所有物品。'
      },
      {
        key: 'preview_food_info',
        x: 25,
        y: 41,
        bgIcon: BUFF_ON_BG,
        icon: '/textures/item/menu/buff/preview_food_info__on.png',
        alt: '預覽食物資訊（預設開啟）',
        title: '[on] &a預覽食物資訊',
        lore: '[check] &f提示食物補充飢餓值量。\n[check] &f提示食物飽食度。'
      },
      {
        key: 'preview_shulker_box',
        x: 43,
        y: 41,
        bgIcon: BUFF_OFF_BG,
        icon: '/textures/item/menu/buff/preview_shulker_box__off.png',
        alt: '預覽界伏盒內容物（預設關閉）',
        title: '[off] &c預覽界伏盒內容物',
        lore: '[close] &7&m提示全部內容物。'
      },
      {
        key: 'handheld_light',
        x: 61,
        y: 41,
        bgIcon: BUFF_ON_BG,
        icon: '/textures/item/menu/buff/handheld_light__on.png',
        alt: '手持光源（預設開啟）',
        title: '[on] &a手持光源',
        lore: '[check] &f發光物品照亮周圍。'
      },
      {
        key: 'entity_perspective',
        x: 79,
        y: 41,
        bgIcon: BUFF_OFF_BG,
        icon: '/textures/item/menu/buff/entity_perspective__off.png',
        alt: '生物透視（預設關閉）',
        title: '[off] &c生物透視',
        lore: '[close] &7&m隔牆也能看到生物類型。'
      },
      {
        key: 'drop_perspective',
        x: 97,
        y: 41,
        bgIcon: BUFF_OFF_BG,
        icon: '/textures/item/menu/buff/drop_perspective__off.png',
        alt: '掉落物透視（預設關閉）',
        title: '[off] &c掉落物透視',
        lore: '[close] &7&m隔牆也能看到掉落物材質。'
      },
      {
        key: 'soul_sighting',
        x: 115,
        y: 41,
        bgIcon: BUFF_ON_BG,
        icon: '/textures/item/menu/buff/soul_sighting__on.png',
        alt: '靈魂出竅（預設開啟）',
        title: '[on] &a靈魂出竅',
        lore: '[check] &f遊戲中 F3 + N 或 /soul 開始觀察者。\n[check] &f遊戲中 F3 + N 或 /soul 結束觀察者。\n[check] &f觀察者可預覽容器。'
      },
      {
        key: 'do_insomnia',
        x: 133,
        y: 41,
        bgIcon: BUFF_ON_BG,
        icon: '/textures/item/menu/buff/do_insomnia__on.png',
        alt: '生成夜魅（預設開啟）',
        title: '[on] &a生成夜魅',
        lore: '[check] &f夜晚允許生成夜魅在頭上。\n[close] &7&m夜晚禁止生成夜魅在頭上。'
      },
      {
        key: 'quit_and_join_notify',
        x: 151,
        y: 41,
        bgIcon: BUFF_ON_BG,
        icon: '/textures/item/menu/buff/quit_and_join_notify__on.png',
        alt: '進出入通知（預設開啟）',
        title: '[on] &a進出入通知',
        lore: '[check] &f上下線時公告並通知朋友。'
      }
    ]
  },
  'diamond-pool': {
    bg: '/textures/gui/diamond_pool.png',
    label: '鑽泉交易池介面預覽',
    width: 176,
    height: 72,
    mobileHint: '點擊上方按鈕查看鑽泉賣出／買入規則',
    emojiMap: pickMcEmojis(['click', 'currency', 'diamond', 'diamond_block', 'warning']),
    slots: [
      {
        key: 'pool-status',
        x: 26,
        y: 24,
        w: 34,
        h: 34,
        fullBleed: true,
        detailIcon: '/textures/item/menu/root/diamond_pool.png',
        alt: '鑽泉',
        title: '&f鑽泉',
        lore: [
          '&f用鑽石換貓幣，也能用貓幣買鑽石',
          '&f鑽泉裡現有 &#2cbaa8268,962 [diamond] &f與 &613,274 [currency]',
          '',
          '&f賣 &#2cbaa81 [diamond]&f，約可得 &60.05 [currency]',
          '&f買 &#2cbaa81 [diamond]&f，約要付 &60.05 [currency]',
          '',
          '[warning] &f有人賣出，價格就下跌；有人買入，價格就上漲',
          '[warning] &f一次買賣的數量越多，平均每顆越不划算',
          '[warning] &f每筆交易收 3% 手續費，上面的價格已經算進去',
          '[warning] &f輸入數量後會先顯示實際價格，確定了才會成交',
          '',
          '[click] &f查看你最近 200 筆交易'
        ].join('\n')
      },
      {
        key: 'pool-sell',
        x: 80,
        y: 24,
        w: 34,
        h: 34,
        fullBleed: true,
        detailIcon: '/textures/emoji/diamond.png',
        alt: '賣出鑽石',
        title: '&f賣出鑽石',
        lore: [
          '&f你有 &#2cbaa80 [diamond]&f（[diamond_block] &f算 &#2cbaa89 [diamond]&f）',
          '&f賣 &#2cbaa81 [diamond]&f，約可得 &60.05 [currency]',
          '&f至少要賣 &#2cbaa821 [diamond] &f才換得到 &61 [currency]',
          '',
          '[warning] &f會從背包、副手扣，界伏盒和束口袋裡的也算',
          '[warning] &f鑽石不夠時會拆鑽石方塊，多的鑽石會還你',
          '',
          '[click] &f輸入數量'
        ].join('\n')
      },
      {
        key: 'pool-buy-diamond',
        x: 116,
        y: 24,
        w: 34,
        h: 16,
        fullBleed: true,
        detailIcon: '/textures/emoji/diamond.png',
        alt: '買入鑽石',
        title: '&f買入鑽石',
        lore: [
          '&f你的餘額 &60 [currency]',
          '&f買 &#2cbaa81 [diamond]&f，約要付 &60.05 [currency]',
          '&f你現在最多能買 &#2cbaa00 [diamond]',
          '',
          '[warning] &f背包放不下的會掉在你腳下',
          '',
          '[click] &f輸入數量'
        ].join('\n')
      },
      {
        key: 'pool-buy-block',
        x: 116,
        y: 42,
        w: 34,
        h: 16,
        fullBleed: true,
        detailIcon: '/textures/emoji/diamond_block.png',
        alt: '買入鑽石方塊',
        title: '&f買入鑽石方塊',
        lore: [
          '&f你的餘額 &60 [currency]',
          '&f買 &#2cbaa81 [diamond_block]&f，約要付 &60.46 [currency]',
          '&f你現在最多能買 &#2cbaa80 [diamond_block]',
          '',
          '[warning] &f背包放不下的會掉在你腳下',
          '',
          '[click] &f輸入數量'
        ].join('\n')
      }
    ]
  },
  'field-guide-menu': {
    bg: '/textures/gui/field_guide.png',
    label: '圖鑑主選單介面預覽',
    width: 176,
    height: 54,
    mobileHint: '點擊上方圖示查看分類，或點按鈕前往對應圖鑑',
    slots: FIELD_GUIDE_LIST.map((tab, idx) => ({
      key: tab.id,
      x: 25 + idx * 18,
      y: 23,
      icon: tab.menuIcon,
      alt: tab.rawName,
      title: tab.name,
      link: tab.link,
      actionLabel: `進入 ${tab.rawName} →`
    }))
  },
  friend: {
    bg: '/textures/gui/friend.png',
    label: '朋友清單介面預覽',
    width: 176,
    height: 144,
    mobileHint: '點擊上方圖示查看欄位與功能說明',
    emojiMap: pickMcEmojis([
      'click',
      'online',
      'copper_rank',
      'on',
      'off',
      'check',
      'close',
      'command'
    ]),
    slots: [
      buildSamplePlayerSlot('friend_slot_0'),
      ...buildGridSlots(
        41,
        (idx, { x, y }) => ({
          key: `friend_locked_${idx}`,
          x,
          y,
          icon: '/textures/item/menu/locked.png',
          alt: '購買朋友容量',
          title: '[click] &f購買朋友容量'
        }),
        4
      ),
      {
        key: 'add_friend',
        x: 25,
        y: 119,
        icon: '/textures/item/menu/add_on.png',
        alt: '申請成為朋友',
        title: '[click] &f申請成為朋友'
      },
      {
        key: 'online_alert',
        x: 61,
        y: 119,
        icon: '/textures/item/menu/friend/online_and_offline_alert_on.png',
        alt: '朋友上線和離線通知（開啟）',
        title: '[on] &a朋友上線和離線通知',
        lore: '[check] &f朋友線上狀態改變時播放通知音效\n\n[click] &f切換狀態'
      },
      {
        key: 'dnd_mode',
        x: 79,
        y: 119,
        icon: '/textures/item/menu/friend/do_not_disturb_mode_off.png',
        alt: '朋友勿打擾模式（關閉）',
        title: '[off] &c朋友勿打擾模式',
        lore: '[close] &7&m朋友無法追蹤位置或 [command] /go 過來。\n[check] &f朋友可以追蹤位置或 [command] /go 過來。\n\n[click] &f切換狀態'
      },
      ...buildPageNavSlots({
        keyPrefix: 'friend',
        prevLabel: '朋友上頁',
        nextLabel: '朋友下頁'
      })
    ]
  },
  log: {
    bg: '/textures/gui/log.png',
    label: '紀錄查詢介面預覽',
    width: 176,
    height: 144,
    mobileHint: '點擊上方圖示查看紀錄內容與按鈕說明',
    emojiMap: pickMcEmojis(['clock', 'online', 'copper_rank']),
    slots: [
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
          `${LOG_OPERATOR_LINE}\n` +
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
          `${LOG_OPERATOR_LINE}\n` +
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
          `${LOG_OPERATOR_LINE}\n` +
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
          `${LOG_OPERATOR_LINE}\n` +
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
          `${LOG_OPERATOR_LINE}\n` +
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
          `${LOG_OPERATOR_LINE}\n` +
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
          `${LOG_OPERATOR_LINE}\n` +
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
          `${LOG_OPERATOR_LINE}\n` +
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
          `${LOG_OPERATOR_LINE}\n` +
          `[clock] &f5 時 之前\n` +
          `&82026-12-20 07:15:03`
      },
      ...buildPageNavSlots({
        keyPrefix: 'log',
        prevLabel: '搜尋結果上頁',
        nextLabel: '搜尋結果下頁'
      }),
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
  },
  pass: {
    bg: '/textures/gui/pass.png',
    label: '月卡介面預覽',
    width: 176,
    height: 72,
    mobileHint: '點擊上方圖示查看說明或前往公共傳點',
    emojiMap: pickMcEmojis(['check', 'click', 'command', 'currency'], {
      check: { alt: '包含' }
    }),
    slots: [
      {
        key: 'pass-info',
        x: 17,
        y: 24,
        w: 52,
        h: 34,
        fullBleed: true,
        alt: '購買月卡！（查看月卡福利與公共傳點操作）',
        detailIcon: '/textures/item/menu/root/pass.png',
        title: '&f購買月卡！',
        lore: [
          '&f每 30 天 &63,000 [currency]',
          '',
          '&f有效期間內可享受到：',
          '[check] &f無限的領地飛行體力',
          '[check] &f最遠視野距離從 6 提升至 18',
          '[check] &f活躍載入距離從 6 提升至 8',
          '[check] &f每日任務數量從 2 提升至 3',
          '[check] &f每日免費抽獎 1 次（不累積保底券）',
          '[check] &f遊戲暱稱與 Discord 暱稱同步',
          '[check] &f設定 [command] /to by 開放所有人傳送',
          '[check] &fDiscord 商店建立快速銷售',
          '',
          '[click] &f選擇操作'
        ].join('\n'),
        link: '/mechanics/public-warp',
        actionLabel: '前往公共傳點 →'
      },
      {
        key: 'pass-buy',
        x: 117,
        y: 25,
        w: 32,
        h: 32,
        fullBleed: true,
        alt: '購買月卡',
        detailIcon: '/textures/item/menu/root/pass.png',
        title: '[click] &f購買月卡',
        lore: ''
      }
    ]
  },
  'player-status': {
    bg: '/textures/gui/player_status.png',
    label: '玩家狀態介面預覽',
    width: 176,
    height: 82,
    mobileHint: '點擊上方圖示查看玩家狀態欄位與操作說明',
    emojiMap: pickMcEmojis(['click', 'close', 'copper_rank', 'offline']),
    slots: [
      {
        key: 'player_head',
        x: 20,
        y: 26,
        w: 30,
        h: 30,
        fullBleed: true,
        icon: '/textures/emoji/mob/steve.png',
        alt: 'Steve（玩家狀態）',
        title: '[copper_rank] &fSteve [offline]',
        lore: ['[offline] &f最後上線 44 天 之前', '', '[click] &f選擇操作'].join('\n')
      },
      {
        key: 'current_rank',
        x: 62,
        y: 32,
        icon: '/textures/item/menu/rank/copper_rank.png',
        alt: '當前牌位：銅牌',
        title: '&#B66448當前牌位 [copper_rank] &#B66448銅牌',
        link: '/mechanics/rank-live/rank',
        actionLabel: '前往 牌位 →'
      },
      {
        key: 'history_rank',
        x: 80,
        y: 32,
        icon: '/textures/item/menu/rank/copper_rank.png',
        alt: '歷史最高牌位：銅牌',
        title: '&#B66448歷史最高牌位 [copper_rank] &#B66448銅牌',
        link: '/mechanics/rank-live/rank',
        actionLabel: '前往 牌位 →'
      },
      {
        key: 'add_friend',
        x: 116,
        y: 14,
        icon: '/textures/item/menu/player_status/add_friend.png',
        alt: '申請成為朋友',
        title: '[click] &f申請成為朋友',
        link: '/mechanics/friend',
        actionLabel: '前往 朋友 →'
      },
      {
        key: 'add_shield',
        x: 134,
        y: 14,
        icon: '/textures/item/menu/player_status/shield.png',
        alt: '加入屏蔽',
        title: '[click] &f加入屏蔽',
        link: '/mechanics/shield',
        actionLabel: '前往 屏蔽 →'
      },
      {
        key: 'send_mail',
        x: 116,
        y: 32,
        icon: '/textures/item/menu/player_status/mail.png',
        alt: '發送郵件',
        title: '[click] &f發送郵件',
        link: '/mechanics/mail',
        actionLabel: '前往 信件 →'
      },
      {
        key: 'send_message',
        x: 134,
        y: 32,
        icon: '/textures/item/menu/player_status/message.png',
        alt: '發送私人訊息（沒有在線上）',
        title: '&7發送私人訊息',
        lore: '[close] &f沒有在線上',
        disabled: true
      },
      {
        key: 'discord_status',
        x: 152,
        y: 32,
        icon: '/textures/item/menu/player_status/discord.png',
        alt: '沒有綁定 Discord',
        title: '[close] &f沒有綁定 Discord',
        disabled: true
      },
      {
        key: 'teleport_friend',
        x: 116,
        y: 50,
        icon: '/textures/item/menu/player_status/teleport.png',
        alt: '傳送到朋友身邊（不是朋友）',
        title: '&7傳送到朋友身邊',
        lore: '[close] &f不是朋友',
        disabled: true
      }
    ]
  },
  'rank-live': {
    bg: '/textures/gui/root_live.png',
    label: '牌位與直播介面預覽',
    width: 176,
    height: 126,
    mobileHint: '點擊上方牌位或直播按鈕查看說明或前往對應子頁面',
    emojiMap: pickMcEmojis(['off', 'click'], {
      rank_copper: { src: '/textures/item/menu/rank/copper_rank.png', alt: '銅牌', className: 'mc-inline-emoji-coin' },
      rank_iron: { src: '/textures/item/menu/rank/iron_rank.png', alt: '鐵牌', className: 'mc-inline-emoji-coin' },
      rank_gold: { src: '/textures/item/menu/rank/gold_rank.png', alt: '金牌', className: 'mc-inline-emoji-coin' },
      rank_emerald: { src: '/textures/item/menu/rank/emerald_rank.png', alt: '綠牌', className: 'mc-inline-emoji-coin' },
      rank_diamond: { src: '/textures/item/menu/rank/diamond_rank.png', alt: '鑽牌', className: 'mc-inline-emoji-coin' },
      rank_master: { src: '/textures/item/menu/rank/master_rank.png', alt: '大師', className: 'mc-inline-emoji-coin' },
      rank_king: { src: '/textures/item/menu/rank/king_rank.png', alt: '王者', className: 'mc-inline-emoji-coin' }
    }),
    slots: [
      {
        key: 'rank-copper',
        x: 25,
        y: 41,
        w: 18,
        h: 18,
        icon: '/textures/item/menu/rank/copper_rank.png',
        alt: '銅牌',
        title: '&#B66448銅牌',
        lore: '[rank_copper] &#B66448銅牌 >= 0',
        link: '/mechanics/rank-live/rank',
        actionLabel: '前往 牌位 →'
      },
      {
        key: 'rank-iron',
        x: 43,
        y: 41,
        w: 18,
        h: 18,
        icon: '/textures/item/menu/rank/iron_rank.png',
        alt: '鐵牌',
        title: '&#E0E0E0鐵牌',
        lore: '[rank_iron] &#E0E0E0鐵牌 >= 500',
        link: '/mechanics/rank-live/rank',
        actionLabel: '前往 牌位 →'
      },
      {
        key: 'rank-gold',
        x: 61,
        y: 41,
        w: 18,
        h: 18,
        icon: '/textures/item/menu/rank/gold_rank.png',
        alt: '金牌',
        title: '&#F9E64C金牌',
        lore: '[rank_gold] &#F9E64C金牌 >= 1,000',
        link: '/mechanics/rank-live/rank',
        actionLabel: '前往 牌位 →'
      },
      {
        key: 'rank-emerald',
        x: 79,
        y: 41,
        w: 18,
        h: 18,
        icon: '/textures/item/menu/rank/emerald_rank.png',
        alt: '綠牌',
        title: '&#17D960綠牌',
        lore: '[rank_emerald] &#17D960綠牌 >= 1,500',
        link: '/mechanics/rank-live/rank',
        actionLabel: '前往 牌位 →'
      },
      {
        key: 'rank-diamond',
        x: 97,
        y: 41,
        w: 18,
        h: 18,
        icon: '/textures/item/menu/rank/diamond_rank.png',
        alt: '鑽牌',
        title: '&#6EF6EB鑽牌',
        lore: '[rank_diamond] &#6EF6EB鑽牌 >= 2,000',
        link: '/mechanics/rank-live/rank',
        actionLabel: '前往 牌位 →'
      },
      {
        key: 'rank-master',
        x: 115,
        y: 41,
        w: 18,
        h: 18,
        icon: '/textures/item/menu/rank/master_rank.png',
        alt: '大師',
        title: '&#DC3BFF大師',
        lore: '[rank_master] &#DC3BFF大師 >= 2,500',
        link: '/mechanics/rank-live/rank',
        actionLabel: '前往 牌位 →'
      },
      {
        key: 'rank-king',
        x: 133,
        y: 41,
        w: 18,
        h: 18,
        icon: '/textures/item/menu/rank/king_rank.png',
        alt: '王者',
        title: '&#FF2727王者',
        lore: '[rank_king] &#FF2727王者 >= 3,000',
        link: '/mechanics/rank-live/rank',
        actionLabel: '前往 牌位 →'
      },
      {
        key: 'live-allow-strip',
        x: 25,
        y: 77,
        w: 126,
        h: 18,
        fullBleed: true,
        icon: '/textures/item/menu/root/live/strip_off.png',
        detailIcon: '/textures/emoji/off.png',
        alt: '允許上鏡（預設關閉）',
        title: '[off] &c允許上鏡',
        lore: '&7打開後，你的畫面才可能出現在直播中\n\n[click] &f開啟允許上鏡',
        link: '/mechanics/rank-live/live',
        actionLabel: '前往 直播 →'
      },
      {
        key: 'live-bell',
        x: 61,
        y: 95,
        w: 54,
        h: 18,
        fullBleed: true,
        detailIcon: '/textures/image/chat_manager/scope/live.png',
        alt: '快看我！',
        title: '&f&l快看我！',
        lore: '&7現在沒有直播',
        link: '/mechanics/rank-live/live',
        actionLabel: '前往 直播 →'
      }
    ]
  },
  shield: {
    bg: '/textures/gui/shield.png',
    label: '屏蔽清單介面預覽',
    width: 176,
    height: 144,
    mobileHint: '點擊上方圖示查看欄位與功能說明',
    emojiMap: pickMcEmojis(['click', 'online', 'copper_rank']),
    slots: [
      buildSamplePlayerSlot('shield_slot_0'),
      ...buildGridSlots(
        36,
        (idx, { x, y }) => ({
          key: `shield_locked_${idx}`,
          x,
          y,
          icon: '/textures/item/menu/locked.png',
          alt: '購買屏蔽容量',
          title: '[click] &f購買屏蔽容量'
        }),
        9
      ),
      {
        key: 'add_shield',
        x: 25,
        y: 119,
        icon: '/textures/item/menu/add_on.png',
        alt: '加入屏蔽',
        title: '[click] &f加入屏蔽'
      },
      ...buildPageNavSlots({
        keyPrefix: 'shield',
        prevLabel: '屏蔽上頁',
        nextLabel: '屏蔽下頁'
      })
    ]
  },
  task: {
    bg: '/textures/gui/task.png',
    label: '每日任務介面預覽',
    width: 176,
    height: 72,
    mobileHint: '點擊上方圖示查看每日任務條件、進度與獎勵',
    emojiMap: pickMcEmojis(['currency', 'rank']),
    slots: [
      {
        key: 'task_slot_0',
        x: 43,
        y: 23,
        icon: '/textures/item/menu/task/entry_on.png',
        alt: '在悠閒釣魚捕獲魚貨',
        title: '&f在悠閒釣魚捕獲魚貨',
        lore: '&f徒手、網子與釣竿都算，放回去的再抓不算\n\n&f0 / 5 隻\n&f獎勵 &620 [currency]&f、&c80 [rank]'
      },
      {
        key: 'task_slot_1',
        x: 79,
        y: 23,
        icon: '/textures/item/menu/task/entry_on.png',
        alt: '完成休閒跑酷',
        title: '&f完成休閒跑酷',
        lore: '&f0 / 1 場\n&f獎勵 &620 [currency]&f、&c80 [rank]'
      },
      {
        key: 'task_slot_2',
        x: 115,
        y: 23,
        icon: '/textures/item/menu/task/entry_on.png',
        alt: '遊玩小遊戲場並總存活超過 60 秒或贏得冠軍',
        title: '&f遊玩小遊戲場並總存活超過 60 秒或贏得冠軍',
        lore: '&f存活時間在一天內的每場累計，贏得冠軍直接完成\n\n&f0 / 60 秒\n&f獎勵 &620 [currency]&f、&c80 [rank]'
      }
    ]
  }
} as const satisfies Record<string, StaticGuiPreset>

export type StaticGuiPresetKey = keyof typeof STATIC_GUI_PRESETS
