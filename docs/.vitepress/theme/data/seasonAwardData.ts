export type SeasonAwardStatus = 'ended' | 'current' | 'upcoming'

export interface SeasonWeaponEntry {
  key: string
  name: string
  icon: string
  note?: string
}

export interface SeasonAwardRecord {
  season: number
  label: string
  period: string
  status: SeasonAwardStatus
  coins: number
  weapons: readonly SeasonWeaponEntry[]
}

export const CURRENT_SEASON_NUMBER = 3

export const SEASON_AWARDS: readonly SeasonAwardRecord[] = [
  {
    season: 1,
    label: '第 1 賽季',
    period: '2026 年 10 月',
    status: 'ended',
    coins: 200,
    weapons: [
      { key: 's1_axe', name: '無名的斧', icon: '/textures/item/season/1/axe.png' },
      { key: 's1_sword', name: '無名的劍', icon: '/textures/item/season/1/sword.png' }
    ]
  },
  {
    season: 2,
    label: '第 2 賽季',
    period: '2026 年 11 月',
    status: 'ended',
    coins: 200,
    weapons: [
      { key: 's2_pickaxe', name: '無名的鎬', icon: '/textures/item/season/2/pickaxe.png' },
      { key: 's2_sword', name: '無名的劍', icon: '/textures/item/season/2/sword.png' }
    ]
  },
  {
    season: 3,
    label: '第 3 賽季',
    period: '2026 年 12 月',
    status: 'current',
    coins: 200,
    weapons: [
      { key: 's3_spear', name: '無名的矛', icon: '/textures/item/season/3/spear.png' },
      { key: 's3_sword', name: '無名的劍', icon: '/textures/item/season/3/sword.png' }
    ]
  },
  {
    season: 4,
    label: '第 4 賽季',
    period: '2027 年 1 月',
    status: 'upcoming',
    coins: 200,
    weapons: [
      { key: 's4_axe', name: '無名的斧', icon: '/textures/item/season/4/axe.png' },
      { key: 's4_sword', name: '無名的劍', icon: '/textures/item/season/4/sword.png' }
    ]
  },
  {
    season: 5,
    label: '第 5 賽季',
    period: '2027 年 2 月',
    status: 'upcoming',
    coins: 200,
    weapons: [
      { key: 's5_hoe', name: '無名的鋤', icon: '/textures/item/season/5/hoe.png', note: '鐮刀造型' },
      { key: 's5_sword', name: '無名的劍', icon: '/textures/item/season/5/sword.png' }
    ]
  },
  {
    season: 6,
    label: '第 6 賽季',
    period: '2027 年 3 月',
    status: 'upcoming',
    coins: 200,
    weapons: [
      { key: 's6_pickaxe', name: '無名的鎬', icon: '/textures/item/season/6/pickaxe.png' },
      { key: 's6_sword', name: '無名的劍', icon: '/textures/item/season/6/sword.png' }
    ]
  },
  {
    season: 7,
    label: '第 7 賽季',
    period: '2027 年 4 月',
    status: 'upcoming',
    coins: 200,
    weapons: [
      { key: 's7_spear', name: '無名的矛', icon: '/textures/item/season/7/spear.png' },
      { key: 's7_sword', name: '無名的劍', icon: '/textures/item/season/7/sword.png' }
    ]
  }
]

export const CURRENT_SEASON_AWARD: SeasonAwardRecord =
  SEASON_AWARDS.find((item) => item.season === CURRENT_SEASON_NUMBER) ?? SEASON_AWARDS[0]
