import type { McGuiPreviewSlot } from '../utils/mcReelGui'

export type SignSheetId = 'normal' | 'monthly' | 'king' | 'newbie'

export interface SignSheetDefinition {
  id: SignSheetId
  label: string
  bg: string
  tiles: readonly [string, string, string]
  selectTitle: string
  selectLore: string
  slots: McGuiPreviewSlot[]
}

function createStampSlot(sheetLabel: string): McGuiPreviewSlot {
  return {
    key: 'sign_do',
    x: 79,
    y: 119,
    icon: '/textures/item/menu/sign/do_on.png',
    alt: '進行簽到',
    title: `&f${sheetLabel}`,
    lore: '[click] &f進行簽到'
  }
}

const NORMAL_SLOTS: McGuiPreviewSlot[] = [
  ...Array.from({ length: 45 }, (_, idx): McGuiPreviewSlot => {
    const day = idx + 1
    const col = idx % 9
    const row = Math.floor(idx / 9)
    const isDay45 = day === 45
    const isMilestone = day % 9 === 0

    return {
      key: `normal_${day}`,
      x: 7 + col * 18,
      y: 23 + row * 18,
      icon: isMilestone
        ? '/textures/item/menu/sign/gift_big_on.png'
        : '/textures/item/menu/sign/gift_small_on.png',
      alt: `常態簽到 第 ${day} 天`,
      title: isDay45
        ? '&650 &f[currency] + &b月卡 3 天 &f+ &c20 &f[rank]'
        : isMilestone
          ? '&620 &f[currency] + &c20 &f[rank]'
          : '&65 &f[currency] + &c20 &f[rank]',
      lore: `&f常態簽到 第 ${day} 天`
    }
  }),
  createStampSlot('常態簽到')
]

const MONTHLY_SLOTS: McGuiPreviewSlot[] = [
  ...Array.from({ length: 24 }, (_, idx): McGuiPreviewSlot => {
    const day = idx + 1
    const col = idx % 9
    const row = Math.floor(idx / 9)
    const isGift = day % 6 === 0

    return {
      key: `monthly_${day}`,
      x: 7 + col * 18,
      y: 23 + row * 18,
      icon: isGift
        ? '/textures/item/menu/sign/gift_big_on.png'
        : '/textures/item/menu/sign/day_on.png',
      alt: `月內簽到 第 ${day} 天`,
      title: isGift ? '&f本月主題家具' : '&f簽到進度',
      lore: isGift
        ? `[mail] &7本月的主題家具\n\n&f月內簽到 第 ${day} 天`
        : '&7這一天沒有獎品'
    }
  }),
  createStampSlot('月內簽到')
]

const KING_SLOTS: McGuiPreviewSlot[] = [
  ...Array.from({ length: 27 }, (_, idx): McGuiPreviewSlot => {
    const day = idx + 1
    const col = idx % 9
    const row = Math.floor(idx / 9)

    const cost = Math.floor(200 + (300 * (day - 1)) / 26)

    return {
      key: `king_${day}`,
      x: 7 + col * 18,
      y: 23 + row * 18,
      icon: '/textures/item/menu/sign/gift_big_on.png',
      alt: `王者奉獻 第 ${day} 天`,
      title: `&f消耗 &c${cost} &f[rank] 兌換一次抽獎`,
      lore: `&f王者奉獻 第 ${day} 天`
    }
  }),
  createStampSlot('王者奉獻')
]

const NEWBIE_BIG_DAYS = new Set([1, 2, 4, 6, 8, 10, 18])

const NEWBIE_SLOTS: McGuiPreviewSlot[] = [
  ...Array.from({ length: 18 }, (_, idx): McGuiPreviewSlot => {
    const day = idx + 1
    const col = idx % 9
    const row = Math.floor(idx / 9)
    const isBig = NEWBIE_BIG_DAYS.has(day)

    let title = '&610 &f[currency]'
    if (day === 1) {
      title = '&6100 &f[currency] + 朋友容量增加 2 + 信標容量增加 1'
    } else if (day === 2) {
      title = '&620 &f[currency] + 朋友容量增加 2 + 信標容量增加 1'
    } else if (day === 4) {
      title = '&610 &f[currency] + 朋友容量增加 2 + 信標容量增加 1'
    } else if (day === 6 || day === 8 || day === 10) {
      title = '&610 &f[currency] + 朋友容量增加 1'
    } else if (day === 18) {
      title = '&6100 &f[currency]'
    }

    return {
      key: `newbie_${day}`,
      x: 7 + col * 18,
      y: 23 + row * 18,
      icon: isBig
        ? '/textures/item/menu/sign/gift_big_on.png'
        : '/textures/item/menu/sign/gift_small_on.png',
      alt: `新手衝刺 第 ${day} 天`,
      title,
      lore: `&f新手衝刺 第 ${day} 天`
    }
  }),
  createStampSlot('新手衝刺')
]

export const SIGN_SHEETS: readonly SignSheetDefinition[] = [
  {
    id: 'normal',
    label: '常態簽到',
    bg: '/textures/gui/sign/normal.png',
    tiles: [
      '/textures/item/menu/sign/sheet/normal_0.png',
      '/textures/item/menu/sign/sheet/normal_1.png',
      '/textures/item/menu/sign/sheet/normal_2.png'
    ],
    selectTitle: '&f常態簽到',
    selectLore:
      '&f每 45 天 &650 &f[currency] + &b月卡 3 天 &f| 每 9 天 &620 &f[currency] | 反之 &65 &f[currency]\n&f每天 &c20 &f[rank]\n\n[paperclip] &f領完後自動重置\n\n[click] &f進入簽到簿',
    slots: NORMAL_SLOTS
  },
  {
    id: 'monthly',
    label: '月內簽到',
    bg: '/textures/gui/sign/monthly.png',
    tiles: [
      '/textures/item/menu/sign/sheet/monthly_0.png',
      '/textures/item/menu/sign/sheet/monthly_1.png',
      '/textures/item/menu/sign/sheet/monthly_2.png'
    ],
    selectTitle: '&f月內簽到',
    selectLore:
      '&f累計 6 / 12 / 18 / 24 天各得一件本月家具\n&f當天完成 2 個每日任務才能簽到\n\n[paperclip] &f換月後自動重置\n\n[click] &f進入簽到簿',
    slots: MONTHLY_SLOTS
  },
  {
    id: 'king',
    label: '王者奉獻',
    bg: '/textures/gui/sign/king.png',
    tiles: [
      '/textures/item/menu/sign/sheet/king_0.png',
      '/textures/item/menu/sign/sheet/king_1.png',
      '/textures/item/menu/sign/sheet/king_2.png'
    ],
    selectTitle: '&f王者奉獻',
    selectLore:
      '&f當 [rank] 超過 &c3,500 &f[rank] 時\n&f多出的 [rank] 能兌換成抽獎（會累積保底券）\n\n[paperclip] &f換月後自動重置\n\n[click] &f進入簽到簿',
    slots: KING_SLOTS
  },
  {
    id: 'newbie',
    label: '新手衝刺',
    bg: '/textures/gui/sign/newbie.png',
    tiles: [
      '/textures/item/menu/sign/sheet/newbie_0.png',
      '/textures/item/menu/sign/sheet/newbie_1.png',
      '/textures/item/menu/sign/sheet/newbie_2.png'
    ],
    selectTitle: '&f新手衝刺',
    selectLore:
      '&f包含貓幣／信標容量／朋友容量等...\n\n[paperclip] &f領完後不會重置\n\n[click] &f進入簽到簿',
    slots: NEWBIE_SLOTS
  }
]

export const SIGN_SHEET_MAP: Readonly<Record<SignSheetId, SignSheetDefinition>> = {
  normal: SIGN_SHEETS[0],
  monthly: SIGN_SHEETS[1],
  king: SIGN_SHEETS[2],
  newbie: SIGN_SHEETS[3]
}
