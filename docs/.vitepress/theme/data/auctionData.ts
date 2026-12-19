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
  /** 是否為劍座 */
  isSwordStand?: boolean
  /** 選填：家具佔地格數（供未來歷史競標工具計算精確底價） */
  footprint?: number
  /** 選填：精確底價（每格 64 鑽石或 100 貓幣） */
  floorPrice?: number
  /** 選填：預留未來歷史競標紀錄（結標最高或最低錄取價） */
  winningBid?: number
  /** 選填：預留未來歷史競標紀錄（出價人數） */
  bidders?: number
  /** 選填：補充備註 */
  note?: string
}

export interface AuctionRound {
  roundId: string
  /** 截標日期（每週日 20:30 截標並開標） */
  endDate: string
  /** 本輪主題名稱 */
  theme: string
  status: AuctionRoundStatus
  lots: readonly AuctionLot[]
}

/**
 * 每週競標輪次資料表（目前收錄截圖中 5 輪共 27 件家具拍品）。
 * 後續若有第 6 輪（如 2027-01-10 模式紀念品）或歷史結標紀錄（winningBid / bidders），
 * 可直接於此處追加輪次或填入結標欄位，供競標 GUI 與未來的「歷史競標紀錄」小工具共用。
 */
export const AUCTION_ROUNDS: readonly AuctionRound[] = [
  {
    roundId: '2026-12-06',
    endDate: '2026-12-06',
    theme: '海邊與霜誓・天穹',
    status: 'active',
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
        name: '&6船錨',
        rawName: '船錨',
        icon: '/textures/item/custom/furniture/anchor.png',
        currency: 'coin',
        slots: 10
      },
      {
        id: 'buoy_lamp',
        name: '&6浮標燈',
        rawName: '浮標燈',
        icon: '/textures/item/custom/furniture/buoy_lamp.png',
        currency: 'coin',
        slots: 10
      },
      {
        id: 'fishing_rack',
        name: '&6釣具架',
        rawName: '釣具架',
        icon: '/textures/item/custom/furniture/fishing_rack.png',
        currency: 'coin',
        slots: 10
      },
      {
        id: 'frostvow',
        name: '&b霜誓・天穹',
        rawName: '霜誓・天穹',
        icon: '/textures/item/custom/furniture/frostvow.png',
        currency: 'coin',
        slots: 2,
        isSwordStand: true
      }
    ]
  },
  {
    roundId: '2026-12-13',
    endDate: '2026-12-13',
    theme: '貓咪家居與焚天・獄心',
    status: 'upcoming',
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
        name: '&6貓跳台',
        rawName: '貓跳台',
        icon: '/textures/item/custom/furniture/cat_tree.png',
        currency: 'coin',
        slots: 10
      },
      {
        id: 'cat_feeder',
        name: '&6貓耳碗架',
        rawName: '貓耳碗架',
        icon: '/textures/item/custom/furniture/cat_feeder.png',
        currency: 'coin',
        slots: 10
      },
      {
        id: 'cat_bed',
        name: '&6貓耳籃窩',
        rawName: '貓耳籃窩',
        icon: '/textures/item/custom/furniture/cat_bed.png',
        currency: 'coin',
        slots: 10
      },
      {
        id: 'pyreheart',
        name: '&c焚天・獄心',
        rawName: '焚天・獄心',
        icon: '/textures/item/custom/furniture/pyreheart.png',
        currency: 'coin',
        slots: 2,
        isSwordStand: true
      }
    ]
  },
  {
    roundId: '2026-12-20',
    endDate: '2026-12-20',
    theme: '冬日聖誕與噬淵・魂顎',
    status: 'upcoming',
    lots: [
      {
        id: 'christmas_tree',
        name: '&b聖誕樹',
        rawName: '聖誕樹',
        icon: '/textures/item/custom/furniture/christmas_tree.png',
        currency: 'diamond',
        slots: 10
      },
      {
        id: 'brick_fireplace',
        name: '&b紅磚壁爐',
        rawName: '紅磚壁爐',
        icon: '/textures/item/custom/furniture/brick_fireplace.png',
        currency: 'diamond',
        slots: 10
      },
      {
        id: 'gingerbread_house',
        name: '&6薑餅屋',
        rawName: '薑餅屋',
        icon: '/textures/item/custom/furniture/gingerbread_house.png',
        currency: 'coin',
        slots: 10
      },
      {
        id: 'christmas_sleigh',
        name: '&6聖誕雪橇',
        rawName: '聖誕雪橇',
        icon: '/textures/item/custom/furniture/christmas_sleigh.png',
        currency: 'coin',
        slots: 10
      },
      {
        id: 'voidmaw',
        name: '&5噬淵・魂顎',
        rawName: '噬淵・魂顎',
        icon: '/textures/item/custom/furniture/voidmaw.png',
        currency: 'coin',
        slots: 2,
        isSwordStand: true
      }
    ]
  },
  {
    roundId: '2026-12-27',
    endDate: '2026-12-27',
    theme: '海邊',
    status: 'upcoming',
    lots: [
      {
        id: 'beach_lounger',
        name: '&b海灘躺椅',
        rawName: '海灘躺椅',
        icon: '/textures/item/custom/furniture/beach_lounger.png',
        currency: 'diamond',
        slots: 10
      },
      {
        id: 'ship_wheel',
        name: '&b船舵',
        rawName: '船舵',
        icon: '/textures/item/custom/furniture/ship_wheel.png',
        currency: 'diamond',
        slots: 10
      },
      {
        id: 'ship_in_bottle',
        name: '&6瓶中船',
        rawName: '瓶中船',
        icon: '/textures/item/custom/furniture/ship_in_bottle.png',
        currency: 'coin',
        slots: 10
      },
      {
        id: 'shell_lamp',
        name: '&6貝殼燈',
        rawName: '貝殼燈',
        icon: '/textures/item/custom/furniture/shell_lamp.png',
        currency: 'coin',
        slots: 10
      },
      {
        id: 'lifebuoy_rack',
        name: '&6救生圈掛架',
        rawName: '救生圈掛架',
        icon: '/textures/item/custom/furniture/lifebuoy_rack.png',
        currency: 'coin',
        slots: 10
      }
    ]
  },
  {
    roundId: '2027-01-03',
    endDate: '2027-01-03',
    theme: '模式紀念品',
    status: 'upcoming',
    lots: [
      {
        id: 'anniversary_box',
        name: '&b驚喜盒',
        rawName: '驚喜盒',
        icon: '/textures/item/custom/furniture/anniversary_box.png',
        currency: 'diamond',
        slots: 10
      },
      {
        id: 'training_dummy',
        name: '&b訓練假人',
        rawName: '訓練假人',
        icon: '/textures/item/custom/furniture/training_dummy.png',
        currency: 'diamond',
        slots: 10
      },
      {
        id: 'gorge_skull',
        name: '&6獄顎頭骨',
        rawName: '獄顎頭骨',
        icon: '/textures/item/custom/furniture/gorge_skull.png',
        currency: 'coin',
        slots: 10
      },
      {
        id: 'tnt_run_tiers',
        name: '&6TNT RUN 三層台',
        rawName: 'TNT RUN 三層台',
        icon: '/textures/item/custom/furniture/tnt_run_tiers.png',
        currency: 'coin',
        slots: 10
      },
      {
        id: 'gacha_machine',
        name: '&6扭蛋機',
        rawName: '扭蛋機',
        icon: '/textures/item/custom/furniture/gacha_machine.png',
        currency: 'coin',
        slots: 10
      }
    ]
  }
]
