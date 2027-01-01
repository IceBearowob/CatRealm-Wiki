export type AuctionCurrency = 'diamond' | 'coin'
export type AuctionRoundStatus = 'active' | 'upcoming' | 'ended'

export interface AuctionLot {
  id: string
  /** 含 Minecraft 顏色碼之顯示名稱 */
  name: string
  /** 純文字名稱 */
  rawName: string
  /** 相對 docs/public 的貼圖路徑（保留完整字面路徑供靜態檢查追蹤） */
  icon: string
  /** 出價貨幣（第 1、2 格為鑽石，其餘為貓幣） */
  currency: AuctionCurrency
  /** 得標名額（一般家具 10 個、劍座 2 個） */
  slots: number
  /** 選填：家具佔地格數 */
  footprint?: number
  /** 選填：具體底價（未填入者顯示每格 64 鑽石或 100 貓幣） */
  floorPrice?: number
  /** 選填：補充備註 */
  note?: string
}

export interface AuctionRound {
  roundId: string
  /** 開標日期（上一輪週日 20:30 開啟本輪） */
  startDate: string
  /** 截標日期（每週日 20:30 截標並開標） */
  endDate: string
  /** 本輪主題名稱 */
  theme: string
  /** 靜態預設狀態（SSR／靜態預覽用；前端元件會依目前時間動態判定） */
  status: AuctionRoundStatus
  lots: readonly AuctionLot[]
}

export const AUCTION_CUTOFF_TIME = '20:30'
export const AUCTION_UTC_OFFSET = '+08:00'

export function formatAuctionDate(isoDate: string): string {
  return isoDate.replace(/-/g, '/')
}

export function formatAuctionDateRange(
  round: Pick<AuctionRound, 'startDate' | 'endDate'>
): string {
  return `${formatAuctionDate(round.startDate)} ~ ${formatAuctionDate(round.endDate)}`
}

export function getAuctionRoundTimestamps(
  round: Pick<AuctionRound, 'startDate' | 'endDate'>
): { startMs: number; endMs: number } {
  return {
    startMs: Date.parse(`${round.startDate}T${AUCTION_CUTOFF_TIME}:00${AUCTION_UTC_OFFSET}`),
    endMs: Date.parse(`${round.endDate}T${AUCTION_CUTOFF_TIME}:00${AUCTION_UTC_OFFSET}`)
  }
}

export function getAuctionRoundStatus(
  round: Pick<AuctionRound, 'startDate' | 'endDate'>,
  nowMs: number
): AuctionRoundStatus {
  const { startMs, endMs } = getAuctionRoundTimestamps(round)
  if (nowMs >= endMs) return 'ended'
  if (nowMs >= startMs) return 'active'
  return 'upcoming'
}

/**
 * 每週競標輪次資料表（目前收錄 9 輪共 47 件家具拍品）。
 * 可直接於此處追加輪次或補齊底價資料，供競標 GUI 與「歷史競標紀錄」小工具共用。
 */
export const AUCTION_ROUNDS: readonly AuctionRound[] = [
  {
    roundId: '2026-12-06',
    startDate: '2026-11-29',
    endDate: '2026-12-06',
    theme: '海邊與霜誓・天穹',
    status: 'ended',
    lots: [
      {
        id: 'aquarium',
        name: '&b海洋魚缸',
        rawName: '海洋魚缸',
        icon: '/textures/item/custom/furniture/aquarium.png',
        currency: 'diamond',
        slots: 10
      },
      {
        id: 'sailfish_trophy',
        name: '&b旗魚標本',
        rawName: '旗魚標本',
        icon: '/textures/item/custom/furniture/sailfish_trophy.png',
        currency: 'diamond',
        slots: 10
      },
      {
        id: 'anchor',
        name: '&b船錨',
        rawName: '船錨',
        icon: '/textures/item/custom/furniture/anchor.png',
        currency: 'coin',
        slots: 10
      },
      {
        id: 'buoy_lamp',
        name: '&b浮標燈',
        rawName: '浮標燈',
        icon: '/textures/item/custom/furniture/buoy_lamp.png',
        currency: 'coin',
        slots: 10
      },
      {
        id: 'fishing_rack',
        name: '&b釣具架',
        rawName: '釣具架',
        icon: '/textures/item/custom/furniture/fishing_rack.png',
        currency: 'coin',
        slots: 10
      },
      {
        id: 'frostvow',
        name: '&d霜誓・天穹',
        rawName: '霜誓・天穹',
        icon: '/textures/item/custom/furniture/frostvow.png',
        currency: 'coin',
        slots: 2,
        floorPrice: 300
      }
    ]
  },
  {
    roundId: '2026-12-13',
    startDate: '2026-12-06',
    endDate: '2026-12-13',
    theme: '貓咪家居與焚天・獄心',
    status: 'ended',
    lots: [
      {
        id: 'catnip_pot',
        name: '&b貓草盆栽',
        rawName: '貓草盆栽',
        icon: '/textures/item/custom/furniture/catnip_pot.png',
        currency: 'diamond',
        slots: 10
      },
      {
        id: 'paw_lamp',
        name: '&b貓掌燈',
        rawName: '貓掌燈',
        icon: '/textures/item/custom/furniture/paw_lamp.png',
        currency: 'diamond',
        slots: 10
      },
      {
        id: 'cat_tree',
        name: '&b貓跳台',
        rawName: '貓跳台',
        icon: '/textures/item/custom/furniture/cat_tree.png',
        currency: 'coin',
        slots: 10
      },
      {
        id: 'cat_feeder',
        name: '&b貓耳碗架',
        rawName: '貓耳碗架',
        icon: '/textures/item/custom/furniture/cat_feeder.png',
        currency: 'coin',
        slots: 10
      },
      {
        id: 'cat_bed',
        name: '&b貓耳籃窩',
        rawName: '貓耳籃窩',
        icon: '/textures/item/custom/furniture/cat_bed.png',
        currency: 'coin',
        slots: 10
      },
      {
        id: 'pyreheart',
        name: '&d焚天・獄心',
        rawName: '焚天・獄心',
        icon: '/textures/item/custom/furniture/pyreheart.png',
        currency: 'coin',
        slots: 2,
        floorPrice: 300
      }
    ]
  },
  {
    roundId: '2026-12-20',
    startDate: '2026-12-13',
    endDate: '2026-12-20',
    theme: '冬日聖誕與噬淵・魂顎',
    status: 'ended',
    lots: [
      {
        id: 'christmas_tree',
        name: '&b聖誕樹',
        rawName: '聖誕樹',
        icon: '/textures/item/custom/furniture/christmas_tree.png',
        currency: 'diamond',
        slots: 10,
        floorPrice: 128
      },
      {
        id: 'brick_fireplace',
        name: '&b紅磚壁爐',
        rawName: '紅磚壁爐',
        icon: '/textures/item/custom/furniture/brick_fireplace.png',
        currency: 'diamond',
        slots: 10,
        floorPrice: 128
      },
      {
        id: 'gingerbread_house',
        name: '&b薑餅屋',
        rawName: '薑餅屋',
        icon: '/textures/item/custom/furniture/gingerbread_house.png',
        currency: 'coin',
        slots: 10,
        floorPrice: 200
      },
      {
        id: 'christmas_sleigh',
        name: '&b聖誕雪橇',
        rawName: '聖誕雪橇',
        icon: '/textures/item/custom/furniture/christmas_sleigh.png',
        currency: 'coin',
        slots: 10,
        floorPrice: 200
      },
      {
        id: 'voidmaw',
        name: '&d噬淵・魂顎',
        rawName: '噬淵・魂顎',
        icon: '/textures/item/custom/furniture/voidmaw.png',
        currency: 'coin',
        slots: 2,
        floorPrice: 300
      }
    ]
  },
  {
    roundId: '2026-12-27',
    startDate: '2026-12-20',
    endDate: '2026-12-27',
    theme: '海邊',
    status: 'ended',
    lots: [
      {
        id: 'beach_lounger',
        name: '&b海灘躺椅',
        rawName: '海灘躺椅',
        icon: '/textures/item/custom/furniture/beach_lounger.png',
        currency: 'diamond',
        slots: 10,
        floorPrice: 128
      },
      {
        id: 'ship_wheel',
        name: '&b船舵',
        rawName: '船舵',
        icon: '/textures/item/custom/furniture/ship_wheel.png',
        currency: 'diamond',
        slots: 10,
        floorPrice: 128
      },
      {
        id: 'ship_in_bottle',
        name: '&b瓶中船',
        rawName: '瓶中船',
        icon: '/textures/item/custom/furniture/ship_in_bottle.png',
        currency: 'coin',
        slots: 10,
        floorPrice: 100
      },
      {
        id: 'shell_lamp',
        name: '&b貝殼燈',
        rawName: '貝殼燈',
        icon: '/textures/item/custom/furniture/shell_lamp.png',
        currency: 'coin',
        slots: 10,
        floorPrice: 100
      },
      {
        id: 'lifebuoy_rack',
        name: '&b救生圈掛架',
        rawName: '救生圈掛架',
        icon: '/textures/item/custom/furniture/lifebuoy_rack.png',
        currency: 'coin',
        slots: 10,
        floorPrice: 200
      }
    ]
  },
  {
    roundId: '2027-01-03',
    startDate: '2026-12-27',
    endDate: '2027-01-03',
    theme: '模式紀念品',
    status: 'active',
    lots: [
      {
        id: 'anniversary_box',
        name: '&b驚喜盒',
        rawName: '驚喜盒',
        icon: '/textures/item/custom/furniture/anniversary_box.png',
        currency: 'diamond',
        slots: 10,
        floorPrice: 64
      },
      {
        id: 'training_dummy',
        name: '&b訓練假人',
        rawName: '訓練假人',
        icon: '/textures/item/custom/furniture/training_dummy.png',
        currency: 'diamond',
        slots: 10,
        floorPrice: 128
      },
      {
        id: 'gorge_skull',
        name: '&b獄顎頭骨',
        rawName: '獄顎頭骨',
        icon: '/textures/item/custom/furniture/gorge_skull.png',
        currency: 'coin',
        slots: 10,
        floorPrice: 200
      },
      {
        id: 'tnt_run_tiers',
        name: '&bTNT RUN 三層台',
        rawName: 'TNT RUN 三層台',
        icon: '/textures/item/custom/furniture/tnt_run_tiers.png',
        currency: 'coin',
        slots: 10,
        floorPrice: 200
      },
      {
        id: 'gacha_machine',
        name: '&b扭蛋機',
        rawName: '扭蛋機',
        icon: '/textures/item/custom/furniture/gacha_machine.png',
        currency: 'coin',
        slots: 10,
        floorPrice: 200
      }
    ]
  },
  {
    roundId: '2027-01-10',
    startDate: '2027-01-03',
    endDate: '2027-01-10',
    theme: '模式紀念品',
    status: 'upcoming',
    lots: [
      {
        id: 'labyrinth_chest',
        name: '&b迷宮寶箱',
        rawName: '迷宮寶箱',
        icon: '/textures/item/custom/furniture/labyrinth_chest.png',
        currency: 'diamond',
        slots: 10,
        floorPrice: 64
      },
      {
        id: 'one_block_island',
        name: '&b一格空島',
        rawName: '一格空島',
        icon: '/textures/item/custom/furniture/one_block_island.png',
        currency: 'diamond',
        slots: 10,
        floorPrice: 128
      },
      {
        id: 'boss_trophy',
        name: '&b首領獎盃',
        rawName: '首領獎盃',
        icon: '/textures/item/custom/furniture/boss_trophy.png',
        currency: 'coin',
        slots: 10,
        floorPrice: 200
      },
      {
        id: 'mahjong_table',
        name: '&b麻將桌',
        rawName: '麻將桌',
        icon: '/textures/item/custom/furniture/mahjong_table.png',
        currency: 'coin',
        slots: 10,
        floorPrice: 100
      },
      {
        id: 'mana_crystal_stand',
        name: '&b魔力水晶座',
        rawName: '魔力水晶座',
        icon: '/textures/item/custom/furniture/mana_crystal_stand.png',
        currency: 'coin',
        slots: 10,
        floorPrice: 200
      }
    ]
  },
  {
    roundId: '2027-01-17',
    startDate: '2027-01-10',
    endDate: '2027-01-17',
    theme: '街角咖啡館',
    status: 'upcoming',
    lots: [
      {
        id: 'brass_espresso',
        name: '&b復古義式咖啡機',
        rawName: '復古義式咖啡機',
        icon: '/textures/item/custom/furniture/brass_espresso.png',
        currency: 'diamond',
        slots: 10,
        floorPrice: 128
      },
      {
        id: 'rosetta_latte',
        name: '&b葉紋拉花拿鐵',
        rawName: '葉紋拉花拿鐵',
        icon: '/textures/item/custom/furniture/rosetta_latte.png',
        currency: 'diamond',
        slots: 10,
        floorPrice: 64
      },
      {
        id: 'berry_case',
        name: '&b草莓甜點櫃',
        rawName: '草莓甜點櫃',
        icon: '/textures/item/custom/furniture/berry_case.png',
        currency: 'coin',
        slots: 10,
        floorPrice: 200
      },
      {
        id: 'cafe_blackboard',
        name: '&b街角咖啡黑板',
        rawName: '街角咖啡黑板',
        icon: '/textures/item/custom/furniture/cafe_blackboard.png',
        currency: 'coin',
        slots: 10,
        floorPrice: 200
      },
      {
        id: 'croissant_table',
        name: '&b可頌早餐桌',
        rawName: '可頌早餐桌',
        icon: '/textures/item/custom/furniture/croissant_table.png',
        currency: 'coin',
        slots: 10,
        floorPrice: 200
      }
    ]
  },
  {
    roundId: '2027-01-24',
    startDate: '2027-01-17',
    endDate: '2027-01-24',
    theme: '深夜觀星台',
    status: 'upcoming',
    lots: [
      {
        id: 'brass_scope',
        name: '&b黃銅望遠鏡',
        rawName: '黃銅望遠鏡',
        icon: '/textures/item/custom/furniture/brass_scope.png',
        currency: 'diamond',
        slots: 10,
        floorPrice: 128
      },
      {
        id: 'pocket_orrery',
        name: '&b行星儀',
        rawName: '行星儀',
        icon: '/textures/item/custom/furniture/pocket_orrery.png',
        currency: 'diamond',
        slots: 10,
        floorPrice: 128
      },
      {
        id: 'crescent_lantern',
        name: '&b弦月星燈',
        rawName: '弦月星燈',
        icon: '/textures/item/custom/furniture/crescent_lantern.png',
        currency: 'coin',
        slots: 10,
        floorPrice: 200
      },
      {
        id: 'star_atlas',
        name: '&b星圖書桌',
        rawName: '星圖書桌',
        icon: '/textures/item/custom/furniture/star_atlas.png',
        currency: 'coin',
        slots: 10,
        floorPrice: 200
      },
      {
        id: 'astral_hourglass',
        name: '&b流星沙漏',
        rawName: '流星沙漏',
        icon: '/textures/item/custom/furniture/astral_hourglass.png',
        currency: 'coin',
        slots: 10,
        floorPrice: 200
      }
    ]
  },
  {
    roundId: '2027-01-31',
    startDate: '2027-01-24',
    endDate: '2027-01-31',
    theme: '山間湯屋',
    status: 'upcoming',
    lots: [
      {
        id: 'yuzu_bath',
        name: '&b柚香木浴桶',
        rawName: '柚香木浴桶',
        icon: '/textures/item/custom/furniture/yuzu_bath.png',
        currency: 'diamond',
        slots: 10,
        floorPrice: 64
      },
      {
        id: 'bamboo_basin',
        name: '&b竹筧水鉢',
        rawName: '竹筧水鉢',
        icon: '/textures/item/custom/furniture/bamboo_basin.png',
        currency: 'diamond',
        slots: 10,
        floorPrice: 128
      },
      {
        id: 'bath_linen',
        name: '&b湯屋毛巾櫃',
        rawName: '湯屋毛巾櫃',
        icon: '/textures/item/custom/furniture/bath_linen.png',
        currency: 'coin',
        slots: 10,
        floorPrice: 200
      },
      {
        id: 'paper_parasols',
        name: '&b和傘木屐架',
        rawName: '和傘木屐架',
        icon: '/textures/item/custom/furniture/paper_parasols.png',
        currency: 'coin',
        slots: 10,
        floorPrice: 200
      },
      {
        id: 'moss_lantern',
        name: '&b苔庭石燈籠',
        rawName: '苔庭石燈籠',
        icon: '/textures/item/custom/furniture/moss_lantern.png',
        currency: 'coin',
        slots: 10,
        floorPrice: 200
      }
    ]
  }
]
