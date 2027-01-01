export type MonthlyFurnitureSource = 'sign' | 'recharge'
export type MonthlyFurnitureStatus = 'current' | 'ended'

export interface MonthlyFurnitureEntry {
  id: string
  name: string
  /** 相對 docs/public 的貼圖路徑（保留完整字面路徑供靜態檢查追蹤） */
  icon: string
  source: MonthlyFurnitureSource
  /** 門檻數值（月內簽到天數或當月儲值貓幣數） */
  threshold: number
  /** 取得條件文字 */
  condition: string
}

export interface MonthlyFurnitureMonth {
  /** YYYY-MM 格式，供排序與依台北時間判定月份狀態 */
  monthId: string
  /** 顯示月份，例如 2026 年 12 月 */
  label: string
  /** 靜態預設狀態（SSR 用；前端元件會依目前台北時間動態更新） */
  status: MonthlyFurnitureStatus
  /** 選填：該月份特別規則備註 */
  note?: string
  /** 選填：備註適用的來源；未指定時於所有來源顯示 */
  noteSource?: MonthlyFurnitureSource
  items: readonly MonthlyFurnitureEntry[]
}

const TAIPEI_OFFSET_MS = 8 * 60 * 60 * 1000

export function getTaipeiYearMonth(nowMs: number): string {
  const taipei = new Date(nowMs + TAIPEI_OFFSET_MS)
  const year = taipei.getUTCFullYear()
  const month = String(taipei.getUTCMonth() + 1).padStart(2, '0')
  return `${year}-${month}`
}

export function getMonthlyFurnitureStatus(
  monthId: string,
  nowMs: number
): MonthlyFurnitureStatus {
  return monthId === getTaipeiYearMonth(nowMs) ? 'current' : 'ended'
}

/**
 * 歷史每月累儲／簽到主題家具資料表。
 * 每月皆包含月內簽到（第 6、12、18、24 天）與月內儲值滿額（6,000、20,000 貓幣）共 6 件主題家具。
 */
export const MONTHLY_FURNITURE_RECORDS: readonly MonthlyFurnitureMonth[] = [
  {
    monthId: '2026-12',
    label: '2026 年 12 月',
    status: 'ended',
    note: '本月月內簽到起始預設已簽 5 天；之後每月皆從 0 開始。',
    noteSource: 'sign',
    items: [
      {
        id: 'snowy_cocoa',
        name: '熱可可',
        icon: '/textures/item/custom/furniture/snowy_cocoa.png',
        source: 'sign',
        threshold: 6,
        condition: '累計簽到第 6 天'
      },
      {
        id: 'snowy_yarn',
        name: '毛線籃',
        icon: '/textures/item/custom/furniture/snowy_yarn.png',
        source: 'sign',
        threshold: 12,
        condition: '累計簽到第 12 天'
      },
      {
        id: 'snowy_stove',
        name: '小暖爐',
        icon: '/textures/item/custom/furniture/snowy_stove.png',
        source: 'sign',
        threshold: 18,
        condition: '累計簽到第 18 天'
      },
      {
        id: 'snowy_kotatsu',
        name: '暖桌',
        icon: '/textures/item/custom/furniture/snowy_kotatsu.png',
        source: 'sign',
        threshold: 24,
        condition: '累計簽到第 24 天'
      },
      {
        id: 'snowy_rocker',
        name: '毛毯搖椅',
        icon: '/textures/item/custom/furniture/snowy_rocker.png',
        source: 'recharge',
        threshold: 6000,
        condition: '當月儲值滿 6,000 貓幣'
      },
      {
        id: 'snowy_window',
        name: '雪夜窗台',
        icon: '/textures/item/custom/furniture/snowy_window.png',
        source: 'recharge',
        threshold: 20000,
        condition: '當月儲值滿 20,000 貓幣'
      }
    ]
  },
  {
    monthId: '2027-01',
    label: '2027 年 1 月',
    status: 'current',
    items: [
      {
        id: 'lunar_candy',
        name: '糖果盒',
        icon: '/textures/item/custom/furniture/lunar_candy.png',
        source: 'sign',
        threshold: 6,
        condition: '累計簽到第 6 天'
      },
      {
        id: 'lunar_lantern',
        name: '宮燈',
        icon: '/textures/item/custom/furniture/lunar_lantern.png',
        source: 'sign',
        threshold: 12,
        condition: '累計簽到第 12 天'
      },
      {
        id: 'lunar_firecrackers',
        name: '鞭炮串',
        icon: '/textures/item/custom/furniture/lunar_firecrackers.png',
        source: 'sign',
        threshold: 18,
        condition: '累計簽到第 18 天'
      },
      {
        id: 'lunar_drum',
        name: '新春大鼓',
        icon: '/textures/item/custom/furniture/lunar_drum.png',
        source: 'sign',
        threshold: 24,
        condition: '累計簽到第 24 天'
      },
      {
        id: 'lunar_koi',
        name: '年年有餘魚缸',
        icon: '/textures/item/custom/furniture/lunar_koi.png',
        source: 'recharge',
        threshold: 6000,
        condition: '當月儲值滿 6,000 貓幣'
      },
      {
        id: 'lunar_money_tree',
        name: '搖錢樹',
        icon: '/textures/item/custom/furniture/lunar_money_tree.png',
        source: 'recharge',
        threshold: 20000,
        condition: '當月儲值滿 20,000 貓幣'
      }
    ]
  }
]
