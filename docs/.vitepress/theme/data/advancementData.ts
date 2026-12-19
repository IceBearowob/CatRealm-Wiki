export type AdvancementTabId =
  | 'story'
  | 'nether'
  | 'end'
  | 'adventure'
  | 'husbandry'
  | 'catrealm'

export type LineDir = 'up' | 'down' | 'left' | 'right'
export type FrameType = 'task' | 'goal' | 'challenge'

export interface AdvancementNode {
  id: string
  alt: string
  title: string
  description: string
  frame: FrameType
  icon: string
}

export interface TreeCell {
  key: string
  row: number
  col: number
  lines: readonly LineDir[]
  node?: AdvancementNode
}

export interface AdvancementTabMeta {
  id: AdvancementTabId
  label: string
  slotX: number
  icon: string
  bg: string
  title: string
  subtitle: string
}

export interface AdvancementTreeData {
  cells: readonly TreeCell[]
  nodeMap: ReadonlyMap<string, AdvancementNode>
  minRow: number
  maxRow: number
  totalRows: number
  minScrollRow: number
  maxScrollRow: number
  count: number
}

interface AdvancementTreeSpec {
  id: string
  title: string
  description: string
  frame: FrameType
  icon: string
  children?: readonly AdvancementTreeSpec[]
}

export const ADVANCEMENT_VIEWPORT_COLS = 9
export const ADVANCEMENT_VIEWPORT_ROWS = 6

export const ADVANCEMENT_TABS: readonly AdvancementTabMeta[] = [
  {
    id: 'story',
    label: 'Minecraft',
    slotX: 25,
    icon: '/textures/block/grass_block.png',
    bg: '/textures/gui/advancement_tree/stone.png',
    title: '&fMinecraft',
    subtitle: '遊戲的核心與故事'
  },
  {
    id: 'nether',
    label: '地獄',
    slotX: 43,
    icon: '/textures/block/nether_bricks.png',
    bg: '/textures/gui/advancement_tree/nether.png',
    title: '&f地獄',
    subtitle: '攜帶夏季服飾'
  },
  {
    id: 'end',
    label: '終界',
    slotX: 61,
    icon: '/textures/block/end_stone.png',
    bg: '/textures/gui/advancement_tree/end.png',
    title: '&f終界',
    subtitle: '或是新的開始？'
  },
  {
    id: 'adventure',
    label: '冒險',
    slotX: 97,
    icon: '/textures/item/buried_treasure_map.png',
    bg: '/textures/gui/advancement_tree/adventure.png',
    title: '&f冒險',
    subtitle: '冒險、探索和戰鬥'
  },
  {
    id: 'husbandry',
    label: '農牧',
    slotX: 115,
    icon: '/textures/block/hay_block.png',
    bg: '/textures/gui/advancement_tree/husbandry.png',
    title: '&f農牧',
    subtitle: '這個世界充滿朋友與食物'
  },
  {
    id: 'catrealm',
    label: '貓域',
    slotX: 133,
    icon: '/textures/item/menu/advancement/root.png',
    bg: '/textures/gui/advancement_tree/white_wool.png',
    title: '&f貓域',
    subtitle: 'catrealm.net 的專屬任務！'
  }
]

function buildTreeData(rootSpec: AdvancementTreeSpec): AdvancementTreeData {
  interface PlacedNode {
    spec: AdvancementTreeSpec
    col: number
    row: number
    children: PlacedNode[]
  }

  let nextLeafRow = 0

  function place(spec: AdvancementTreeSpec, col: number): PlacedNode {
    if (!spec.children || spec.children.length === 0) {
      const node: PlacedNode = { spec, col, row: nextLeafRow, children: [] }
      nextLeafRow++
      return node
    }
    const children = spec.children.map((child) => place(child, col + 1))
    const firstRow = children[0].row
    const lastRow = children[children.length - 1].row
    return {
      spec,
      col,
      row: Math.floor((firstRow + lastRow) / 2),
      children
    }
  }

  const root = place(rootSpec, 0)
  // Align every tree's root node to row 2, col 0 (matching in-game GUI)
  const rowOffset = 2 - root.row

  const lineSets = new Map<string, Set<LineDir>>()
  const nodeMap = new Map<string, AdvancementNode>()
  let minRow = Infinity
  let maxRow = -Infinity

  function addLine(row: number, col: number, dir: LineDir): void {
    const key = `${row},${col}`
    let set = lineSets.get(key)
    if (!set) {
      set = new Set<LineDir>()
      lineSets.set(key, set)
    }
    set.add(dir)
  }

  function commit(placed: PlacedNode): void {
    const row = placed.row + rowOffset
    const col = placed.col
    if (row < minRow) minRow = row
    if (row > maxRow) maxRow = row

    nodeMap.set(`${row},${col}`, {
      id: placed.spec.id,
      alt: placed.spec.title,
      title: `&f${placed.spec.title}`,
      description: placed.spec.description,
      frame: placed.spec.frame,
      icon: placed.spec.icon
    })

    if (placed.children.length > 0) {
      const childRows = placed.children.map((c) => c.row + rowOffset)
      const topR = Math.min(row, ...childRows)
      const botR = Math.max(row, ...childRows)
      for (let r = topR; r <= botR; r++) {
        if (r > topR) addLine(r, col, 'up')
        if (r < botR) addLine(r, col, 'down')
      }
      for (const cr of childRows) {
        addLine(cr, col, 'right')
        addLine(cr, col + 1, 'left')
      }
      for (const child of placed.children) {
        commit(child)
      }
    }
  }

  commit(root)

  const totalRows = maxRow - minRow + 1
  const minScrollRow = Math.min(0, minRow)
  const maxScrollRow = Math.max(0, maxRow - (ADVANCEMENT_VIEWPORT_ROWS - 1))
  const trackStartRow = Math.min(0, minRow)
  const trackEndRow = Math.max(ADVANCEMENT_VIEWPORT_ROWS - 1, maxRow)

  const cells: TreeCell[] = []
  for (let row = trackStartRow; row <= trackEndRow; row++) {
    for (let col = 0; col < ADVANCEMENT_VIEWPORT_COLS; col++) {
      const key = `${row},${col}`
      const node = nodeMap.get(key)
      const lines = lineSets.get(key)
      cells.push({
        key,
        row,
        col,
        lines: lines ? [...lines] : [],
        node
      })
    }
  }

  return {
    cells,
    nodeMap,
    minRow,
    maxRow,
    totalRows,
    minScrollRow,
    maxScrollRow,
    count: nodeMap.size
  }
}

const STORY_TREE: AdvancementTreeSpec = {
  id: 'story/root',
  title: 'Minecraft',
  description: '遊戲的核心與故事',
  frame: 'task',
  icon: '/textures/block/grass_block.png',
  children: [
    {
      id: 'story/mine_stone',
      title: '石器時代',
      description: '用你的新鎬子挖掘石頭',
      frame: 'task',
      icon: '/textures/item/wooden_pickaxe.png',
      children: [
        {
          id: 'story/upgrade_tools',
          title: '獲取升級',
          description: '製作一把更好的鎬',
          frame: 'task',
          icon: '/textures/item/stone_pickaxe.png',
          children: [
            {
              id: 'story/smelt_iron',
              title: '來硬的',
              description: '冶煉出鐵錠',
              frame: 'task',
              icon: '/textures/item/iron_ingot.png',
              children: [
                {
                  id: 'story/iron_tools',
                  title: '莫非這是鐵鎬？',
                  description: '升級你的鎬',
                  frame: 'task',
                  icon: '/textures/item/iron_pickaxe.png',
                  children: [
                    {
                      id: 'story/mine_diamond',
                      title: '鑽石！',
                      description: '獲得鑽石',
                      frame: 'task',
                      icon: '/textures/item/diamond.png',
                      children: [
                        {
                          id: 'story/enchant_item',
                          title: '附魔師',
                          description: '使用附魔台附魔一件物品',
                          frame: 'task',
                          icon: '/textures/item/enchanted_book.png'
                        },
                        {
                          id: 'story/shiny_gear',
                          title: '用鑽石包覆我',
                          description: '鑽石盔甲救人一命',
                          frame: 'task',
                          icon: '/textures/item/diamond_chestplate.png'
                        }
                      ]
                    }
                  ]
                },
                {
                  id: 'story/obtain_armor',
                  title: '整裝待發',
                  description: '使用鐵製盔甲保護自己',
                  frame: 'task',
                  icon: '/textures/item/iron_chestplate.png',
                  children: [
                    {
                      id: 'story/deflect_arrow',
                      title: '抱歉，今天不行',
                      description: '使用盾牌反彈投射物',
                      frame: 'task',
                      icon: '/textures/item/shield.png'
                    }
                  ]
                },
                {
                  id: 'story/lava_bucket',
                  title: '火熱的東西',
                  description: '把熔岩裝進鐵桶',
                  frame: 'task',
                  icon: '/textures/item/lava_bucket.png',
                  children: [
                    {
                      id: 'story/form_obsidian',
                      title: '冰桶挑戰',
                      description: '取得一塊黑曜石',
                      frame: 'task',
                      icon: '/textures/block/obsidian.png',
                      children: [
                        {
                          id: 'story/enter_the_nether',
                          title: '我們必須更深入一點',
                          description: '建造、點燃並進入地獄傳送門',
                          frame: 'task',
                          icon: '/textures/item/flint_and_steel.png',
                          children: [
                            {
                              id: 'story/cure_zombie_villager',
                              title: '殭屍醫生',
                              description: '弱化並治好一位殭屍村民',
                              frame: 'goal',
                              icon: '/textures/item/golden_apple.png'
                            },
                            {
                              id: 'story/follow_ender_eye',
                              title: '隔牆有眼',
                              description: '跟隨終界之眼',
                              frame: 'task',
                              icon: '/textures/item/ender_eye.png',
                              children: [
                                {
                                  id: 'story/enter_the_end',
                                  title: '結束了？',
                                  description: '進入終界傳送門',
                                  frame: 'task',
                                  icon: '/textures/block/end_stone.png'
                                }
                              ]
                            }
                          ]
                        }
                      ]
                    }
                  ]
                }
              ]
            }
          ]
        }
      ]
    }
  ]
}

const NETHER_TREE: AdvancementTreeSpec = {
  id: 'nether/root',
  title: '地獄',
  description: '攜帶夏季服飾',
  frame: 'task',
  icon: '/textures/block/red_nether_bricks.png',
  children: [
    {
      id: 'nether/return_to_sender',
      title: '以牙還牙',
      description: '使用火球殺死地獄幽靈',
      frame: 'challenge',
      icon: '/textures/item/fire_charge.png',
      children: [
        {
          id: 'nether/uneasy_alliance',
          title: '不安的同盟',
          description: '將地獄幽靈從地獄安全的救回主世界 ... 然後讓它解脫',
          frame: 'challenge',
          icon: '/textures/item/ghast_tear.png'
        }
      ]
    },
    {
      id: 'nether/fast_travel',
      title: '子空間氣泡',
      description: '利用地獄在主世界旅行至七公里外',
      frame: 'challenge',
      icon: '/textures/item/map.png'
    },
    {
      id: 'nether/obtain_crying_obsidian',
      title: '是誰在切洋蔥？',
      description: '取得哭泣的黑曜石',
      frame: 'task',
      icon: '/textures/block/crying_obsidian.png',
      children: [
        {
          id: 'nether/charge_respawn_anchor',
          title: '非言「九」命',
          description: '將重生錨充滿能量',
          frame: 'task',
          icon: '/textures/block/respawn_anchor.png'
        }
      ]
    },
    {
      id: 'nether/ride_strider',
      title: '行舟',
      description: '利用扭曲蕈菇釣竿騎乘熾足獸',
      frame: 'task',
      icon: '/textures/item/warped_fungus_on_a_stick.png',
      children: [
        {
          id: 'nether/ride_strider_in_overworld_lava',
          title: '溫暖如家',
          description: '在主世界的熔岩湖上和熾足獸來一段長～～途旅行',
          frame: 'task',
          icon: '/textures/item/warped_fungus_on_a_stick.png'
        },
        {
          id: 'nether/explore_nether',
          title: '熱門景點',
          description: '探索地獄所有的生態域',
          frame: 'challenge',
          icon: '/textures/item/netherite_boots.png'
        }
      ]
    },
    {
      id: 'nether/find_fortress',
      title: '可怕的要塞',
      description: '用自己的方式進入地獄要塞',
      frame: 'task',
      icon: '/textures/block/nether_bricks.png',
      children: [
        {
          id: 'nether/obtain_blaze_rod',
          title: '與火共舞',
          description: '讓烈焰使者從烈焰桿中解脫',
          frame: 'task',
          icon: '/textures/item/blaze_rod.png',
          children: [
            {
              id: 'nether/brew_potion',
              title: '道地的釀造坊',
              description: '釀造一瓶藥水',
              frame: 'task',
              icon: '/textures/item/potion.png',
              children: [
                {
                  id: 'nether/all_potions',
                  title: '猛烈的雞尾酒',
                  description: '同時擁有所有藥水的效果',
                  frame: 'challenge',
                  icon: '/textures/item/milk_bucket.png',
                  children: [
                    {
                      id: 'nether/all_effects',
                      title: '我們是如何走到這地步的？',
                      description: '同時擁有所有狀態效果',
                      frame: 'challenge',
                      icon: '/textures/item/bucket.png'
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          id: 'nether/get_wither_skull',
          title: '詭異又恐怖的骷髏',
          description: '取得凋零骷髏的頭顱',
          frame: 'task',
          icon: '/textures/item/wither_skeleton_skull.png',
          children: [
            {
              id: 'nether/summon_wither',
              title: '凋零山莊',
              description: '召喚凋零怪',
              frame: 'task',
              icon: '/textures/item/nether_star.png',
              children: [
                {
                  id: 'nether/create_beacon',
                  title: '為家庭帶來光明',
                  description: '建造及放置烽火台',
                  frame: 'task',
                  icon: '/textures/block/beacon.png',
                  children: [
                    {
                      id: 'nether/create_full_beacon',
                      title: '引導者',
                      description: '令烽火台全力運作',
                      frame: 'goal',
                      icon: '/textures/block/beacon.png'
                    }
                  ]
                }
              ]
            }
          ]
        }
      ]
    },
    {
      id: 'nether/find_bastion',
      title: '今非昔比',
      description: '進入堡壘遺蹟',
      frame: 'task',
      icon: '/textures/block/polished_blackstone_bricks.png',
      children: [
        {
          id: 'nether/loot_bastion',
          title: '戰豬',
          description: '掠奪一個堡壘遺蹟裡的儲物箱',
          frame: 'task',
          icon: '/textures/block/chest.png'
        }
      ]
    },
    {
      id: 'nether/obtain_ancient_debris',
      title: '深藏不露',
      description: '取得遠古遺骸',
      frame: 'task',
      icon: '/textures/item/ancient_debris.png',
      children: [
        {
          id: 'nether/netherite_armor',
          title: '以瓦礫為壁壘',
          description: '取得全套獄髓盔甲',
          frame: 'challenge',
          icon: '/textures/item/netherite_chestplate.png'
        }
      ]
    },
    {
      id: 'nether/distract_piglin',
      title: '金光閃閃！',
      description: '用黃金使豬布林分心',
      frame: 'task',
      icon: '/textures/item/gold_ingot.png'
    }
  ]
}

const END_TREE: AdvancementTreeSpec = {
  id: 'end/root',
  title: '終界',
  description: '或是新的開始？',
  frame: 'task',
  icon: '/textures/block/end_stone.png',
  children: [
    {
      id: 'end/kill_dragon',
      title: '解放終界',
      description: '祝你好運',
      frame: 'task',
      icon: '/textures/item/dragon_head.png',
      children: [
        {
          id: 'end/dragon_breath',
          title: '你需要降火氣',
          description: '使用玻璃瓶取得龍之吐息',
          frame: 'goal',
          icon: '/textures/item/dragon_breath.png'
        },
        {
          id: 'end/dragon_egg',
          title: '銀河飛龍',
          description: '取得龍蛋',
          frame: 'goal',
          icon: '/textures/block/dragon_egg.png'
        },
        {
          id: 'end/enter_end_gateway',
          title: '逃向遠方',
          description: '逃離這座島',
          frame: 'task',
          icon: '/textures/item/ender_pearl.png',
          children: [
            {
              id: 'end/find_end_city',
              title: '終末都市',
              description: '進去吧，還能發生什麼事？',
              frame: 'task',
              icon: '/textures/block/purpur_block.png',
              children: [
                {
                  id: 'end/levitate',
                  title: '上面的風景真好',
                  description: '利用界伏蚌的攻擊向上飄浮50格',
                  frame: 'challenge',
                  icon: '/textures/item/shulker_shell.png'
                },
                {
                  id: 'end/elytra',
                  title: '天下無難事',
                  description: '找到鞘翅',
                  frame: 'goal',
                  icon: '/textures/item/elytra.png'
                }
              ]
            }
          ]
        },
        {
          id: 'end/respawn_dragon',
          title: '終界... 再臨...',
          description: '重生終界龍',
          frame: 'goal',
          icon: '/textures/item/end_crystal.png'
        }
      ]
    }
  ]
}

const ADVENTURE_TREE: AdvancementTreeSpec = {
  id: 'adventure/root',
  title: '冒險',
  description: '冒險、探索和戰鬥',
  frame: 'task',
  icon: '/textures/item/buried_treasure_map.png',
  children: [
    {
      id: 'adventure/voluntary_exile',
      title: '自我放逐',
      description: '殺死突襲隊長。\n或許該考慮暫時離村莊遠一點...',
      frame: 'task',
      icon: '/textures/item/white_banner.png',
      children: [
        {
          id: 'adventure/hero_of_the_village',
          title: '村莊英雄',
          description: '成功在突襲中守住村莊',
          frame: 'challenge',
          icon: '/textures/item/white_banner.png'
        }
      ]
    },
    {
      id: 'adventure/sleep_in_bed',
      title: '甜美的夢',
      description: '在床上睡覺以變更您的重生點',
      frame: 'task',
      icon: '/textures/block/red_bed.png',
      children: [
        {
          id: 'adventure/adventuring_time',
          title: '探險時光',
          description: '發現每個生態域',
          frame: 'challenge',
          icon: '/textures/item/diamond_boots.png'
        },
        {
          id: 'adventure/play_jukebox_in_meadows',
          title: '真善美',
          description: '用唱片機的音樂為草甸注入生命力',
          frame: 'task',
          icon: '/textures/block/jukebox.png'
        },
        {
          id: 'adventure/walk_on_powder_snow_with_leather_boots',
          title: '輕功雪上飄',
          description: '在粉雪上行走... 並且不陷下去',
          frame: 'task',
          icon: '/textures/item/leather_boots.png'
        }
      ]
    },
    {
      id: 'adventure/trade',
      title: '成交！',
      description: '成功與村民進行交易',
      frame: 'task',
      icon: '/textures/item/emerald.png',
      children: [
        {
          id: 'adventure/trade_at_world_height',
          title: '星際貿易',
          description: '在建築高度上限與村民交易',
          frame: 'task',
          icon: '/textures/item/emerald.png'
        },
        {
          id: 'adventure/summon_iron_golem',
          title: '招兵買馬',
          description: '生成一隻鐵魔像以協助保衛村莊',
          frame: 'goal',
          icon: '/textures/item/carved_pumpkin.png'
        }
      ]
    },
    {
      id: 'adventure/ol_betsy',
      title: '扣下扳機',
      description: '用弩發射箭矢',
      frame: 'task',
      icon: '/textures/item/crossbow.png',
      children: [
        {
          id: 'adventure/whos_the_pillager_now',
          title: '現在誰才是掠奪者？',
          description: '讓掠奪者自食其果',
          frame: 'task',
          icon: '/textures/item/crossbow.png'
        },
        {
          id: 'adventure/two_birds_one_arrow',
          title: '一箭雙鵰',
          description: '使用貫穿箭矢一次殺死兩隻夜魅',
          frame: 'challenge',
          icon: '/textures/item/crossbow.png'
        },
        {
          id: 'adventure/arbalistic',
          title: '重弩手',
          description: '用弩一擊射殺五種生物',
          frame: 'challenge',
          icon: '/textures/item/crossbow.png'
        }
      ]
    },
    {
      id: 'adventure/honey_block_slide',
      title: '陷入膠著',
      description: '跳向蜂蜜塊安全滑落地面',
      frame: 'task',
      icon: '/textures/block/honey_block.png'
    },
    {
      id: 'adventure/fall_from_world_height',
      title: '洞穴與山崖',
      description: '從世界的最高處（建築高度限制）落至底部並存活',
      frame: 'task',
      icon: '/textures/item/water_bucket.png'
    },
    {
      id: 'adventure/kill_a_mob',
      title: '魔物獵人',
      description: '殺死任何敵對怪物',
      frame: 'task',
      icon: '/textures/item/iron_sword.png',
      children: [
        {
          id: 'adventure/throw_trident',
          title: '免洗笑話',
          description: '將三叉戟擲向任何物品。\n注意：拋棄你僅有的武器並不是個好主意。',
          frame: 'task',
          icon: '/textures/item/trident.png',
          children: [
            {
              id: 'adventure/very_very_frightening',
              title: '非常驚世駭俗',
              description: '以閃電制裁村民',
              frame: 'task',
              icon: '/textures/item/trident.png'
            }
          ]
        },
        {
          id: 'adventure/kill_mob_near_sculk_catalyst',
          title: '它蔓延了',
          description: '在伏聆觸媒旁殺死生物',
          frame: 'challenge',
          icon: '/textures/block/sculk_catalyst.png'
        },
        {
          id: 'adventure/what_goes_around_comes_around',
          title: '冰戎相見',
          description: '使用冰球殺死凍屍',
          frame: 'task',
          icon: '/textures/item/ice_ball.png'
        },
        {
          id: 'adventure/shoot_arrow',
          title: '瞄準',
          description: '使用箭矢射擊任何東西',
          frame: 'task',
          icon: '/textures/item/bow.png',
          children: [
            {
              id: 'adventure/bullseye',
              title: '正中紅心',
              description: '從至少30公尺外擊中標靶的靶心',
              frame: 'challenge',
              icon: '/textures/block/target.png'
            },
            {
              id: 'adventure/sniper_duel',
              title: '狙擊手對決',
              description: '在距50公尺遠外的地方射殺一隻骷髏',
              frame: 'challenge',
              icon: '/textures/item/arrow.png'
            }
          ]
        },
        {
          id: 'adventure/kill_all_mobs',
          title: '獵取怪物',
          description: '殺死每種敵對怪物各一隻',
          frame: 'challenge',
          icon: '/textures/item/diamond_sword.png'
        },
        {
          id: 'adventure/spear_many_mobs',
          title: '生物串燒',
          description: '用矛在一次衝鋒攻擊內命中五隻生物',
          frame: 'goal',
          icon: '/textures/item/iron_spear.png'
        },
        {
          id: 'adventure/totem_of_undying',
          title: '超越生死',
          description: '使用不死圖騰來逃避死亡',
          frame: 'goal',
          icon: '/textures/item/totem_of_undying.png'
        }
      ]
    },
    {
      id: 'adventure/trim_with_any_armor_pattern',
      title: '鍛然一新',
      description: '使用鍛造台合成帶有紋樣的盔甲',
      frame: 'task',
      icon: '/textures/item/dune_armor_trim_smithing_template.png',
      children: [
        {
          id: 'adventure/trim_with_all_exclusive_armor_patterns',
          title: '匠心獨具',
          description: '將下列鍛造模板都至少使用一次：旋塔、豬鼻、肋骨、伏守、寂靜、惱鬼、潮汐、嚮導',
          frame: 'challenge',
          icon: '/textures/item/silence_armor_trim_smithing_template.png'
        }
      ]
    },
    {
      id: 'adventure/minecraft_trials_edition',
      title: 'Minecraft: 試煉版',
      description: '踏入試煉密室',
      frame: 'task',
      icon: '/textures/block/chiseled_tuff.png',
      children: [
        {
          id: 'adventure/under_lock_and_key',
          title: '妥善保管',
          description: '用試煉鑰匙解鎖寶庫',
          frame: 'task',
          icon: '/textures/item/trial_key.png',
          children: [
            {
              id: 'adventure/revaulting',
              title: '逢凶化吉',
              description: '用不祥試煉鑰匙解鎖不祥寶庫',
              frame: 'goal',
              icon: '/textures/item/ominous_trial_key.png'
            }
          ]
        },
        {
          id: 'adventure/lighten_up',
          title: '銅光煥發',
          description: '用斧頭為銅燈除鏽使其更加明亮',
          frame: 'task',
          icon: '/textures/block/copper_bulb.png'
        },
        {
          id: 'adventure/blowback',
          title: '逆風翻盤',
          description: '反彈旋風使者的風彈來擊殺它',
          frame: 'challenge',
          icon: '/textures/item/wind_charge.png'
        },
        {
          id: 'adventure/who_needs_rockets',
          title: '誰還需要火箭？',
          description: '使用風彈將自己向上彈射 8 格',
          frame: 'task',
          icon: '/textures/item/wind_charge.png'
        },
        {
          id: 'adventure/overoverkill',
          title: '天賜良擊',
          description: '使用重錘一擊造成50顆心的傷害',
          frame: 'challenge',
          icon: '/textures/item/mace.png'
        }
      ]
    },
    {
      id: 'adventure/salvage_sherd',
      title: '探古尋源',
      description: '刷拭可疑的方塊以取得陶器碎片',
      frame: 'task',
      icon: '/textures/item/brush.png',
      children: [
        {
          id: 'adventure/craft_decorated_pot_using_only_sherds',
          title: '精修細補',
          description: '將四塊陶器碎片組成飾紋陶罐',
          frame: 'task',
          icon: '/textures/block/decorated_pot.png'
        }
      ]
    },
    {
      id: 'adventure/spyglass_at_parrot',
      title: '那是鳥嗎？',
      description: '使用望遠鏡觀察鸚鵡',
      frame: 'task',
      icon: '/textures/item/spyglass.png',
      children: [
        {
          id: 'adventure/spyglass_at_ghast',
          title: '那是氣球嗎？',
          description: '使用望遠鏡觀察地獄幽靈',
          frame: 'task',
          icon: '/textures/item/spyglass.png',
          children: [
            {
              id: 'adventure/spyglass_at_dragon',
              title: '那是飛機嗎？',
              description: '使用望遠鏡觀察終界龍',
              frame: 'task',
              icon: '/textures/item/spyglass.png'
            }
          ]
        }
      ]
    },
    {
      id: 'adventure/avoid_vibration',
      title: '潛行力 100',
      description: '在伏聆振測器或伏守者附近潛行以避免被偵測',
      frame: 'task',
      icon: '/textures/block/sculk_sensor.png'
    },
    {
      id: 'adventure/brush_armadillo',
      title: '莫非這是鱗甲？',
      description: '使用刷子從犰狳身上取得犰狳鱗甲',
      frame: 'task',
      icon: '/textures/item/armadillo_scute.png'
    },
    {
      id: 'adventure/crafters_crafting_crafters',
      title: '合成器合成合成器',
      description: '靠近一台正在合成合成器的合成器',
      frame: 'task',
      icon: '/textures/block/crafter.png'
    },
    {
      id: 'adventure/heart_transplanter',
      title: '移心接木',
      description: '將嘎枝之心以正確方向放置在兩個蒼白橡木原木之間',
      frame: 'task',
      icon: '/textures/block/creaking_heart.png'
    },
    {
      id: 'adventure/lightning_rod_with_villager_no_fire',
      title: '突波保護器',
      description: '保護村民不受雷擊的飛來橫禍，以免發生火災',
      frame: 'task',
      icon: '/textures/block/lightning_rod.png'
    },
    {
      id: 'adventure/read_power_of_chiseled_bookshelf',
      title: '知書就是力量',
      description: '使用紅石比較器讀取浮雕書櫃的紅石訊號',
      frame: 'task',
      icon: '/textures/block/chiseled_bookshelf.png'
    },
    {
      id: 'adventure/use_lodestone',
      title: '天涯共此石',
      description: '對磁石使用羅盤',
      frame: 'task',
      icon: '/textures/block/lodestone.png'
    }
  ]
}

const HUSBANDRY_TREE: AdvancementTreeSpec = {
  id: 'husbandry/root',
  title: '農牧',
  description: '這個世界充滿朋友與食物',
  frame: 'task',
  icon: '/textures/block/hay_block.png',
  children: [
    {
      id: 'husbandry/breed_an_animal',
      title: '送子鳥的禮物',
      description: '促使動物繁殖',
      frame: 'task',
      icon: '/textures/item/wheat.png',
      children: [
        {
          id: 'husbandry/bred_all_animals',
          title: '成雙成對',
          description: '繁殖所有種類的動物！',
          frame: 'challenge',
          icon: '/textures/item/golden_carrot.png'
        }
      ]
    },
    {
      id: 'husbandry/plant_seed',
      title: '汗滴禾下土',
      description: '種下一個種子並見證它的成長',
      frame: 'task',
      icon: '/textures/item/wheat.png',
      children: [
        {
          id: 'husbandry/balanced_diet',
          title: '均衡飲食',
          description: '吃遍所有可以食用的東西，即使它們對你的身體有害',
          frame: 'challenge',
          icon: '/textures/item/apple.png'
        },
        {
          id: 'husbandry/obtain_netherite_hoe',
          title: '敬業樂業',
          description: '使用獄髓錠升級一把鋤頭，然後重新衡量你的人生抉擇',
          frame: 'challenge',
          icon: '/textures/item/netherite_hoe.png'
        }
      ]
    },
    {
      id: 'husbandry/fishy_business',
      title: '關漁生意',
      description: '捕獲一條魚',
      frame: 'task',
      icon: '/textures/item/fishing_rod.png',
      children: [
        {
          id: 'husbandry/tactical_fishing',
          title: '戰術性捕魚',
          description: '釣魚... 不用釣竿！',
          frame: 'task',
          icon: '/textures/item/pufferfish_bucket.png',
          children: [
            {
              id: 'husbandry/axolotl_in_a_bucket',
              title: '最可愛的捕食者',
              description: '用鐵桶捕捉一隻六角恐龍',
              frame: 'task',
              icon: '/textures/item/axolotl_bucket.png',
              children: [
                {
                  id: 'husbandry/kill_axolotl_target',
                  title: '療癒力滿點的友情！',
                  description: '和六角恐龍結盟並贏得一場戰鬥',
                  frame: 'task',
                  icon: '/textures/item/tropical_fish_bucket.png'
                }
              ]
            }
          ]
        }
      ]
    },
    {
      id: 'husbandry/tadpole_in_a_bucket',
      title: '通通進桶',
      description: '用鐵桶捕捉一隻蝌蚪',
      frame: 'task',
      icon: '/textures/item/tadpole_bucket.png',
      children: [
        {
          id: 'husbandry/leash_all_frog_variants',
          title: '蛙軍壓境',
          description: '用拴繩牽著所有種類的青蛙',
          frame: 'task',
          icon: '/textures/item/lead.png',
          children: [
            {
              id: 'husbandry/froglights',
              title: '同心協力！',
              description: '在你的物品欄中集齊所有種類的蛙光體',
              frame: 'challenge',
              icon: '/textures/block/verdant_froglight.png'
            }
          ]
        }
      ]
    },
    {
      id: 'husbandry/silk_touch_nest',
      title: '蜂裝物流',
      description: '使用絲綢之觸來移動裡面有3隻蜜蜂的蜂窩或蜂箱',
      frame: 'task',
      icon: '/textures/block/bee_nest.png'
    },
    {
      id: 'husbandry/safely_harvest_honey',
      title: '待客蜂範',
      description: '使用營火以在不激怒蜜蜂的情況下用玻璃瓶從蜂窩中取得蜂蜜',
      frame: 'task',
      icon: '/textures/item/honey_bottle.png',
      children: [
        {
          id: 'husbandry/wax_on',
          title: '上蠟',
          description: '為銅方塊塗上蜂蠟！',
          frame: 'task',
          icon: '/textures/item/honeycomb.png',
          children: [
            {
              id: 'husbandry/wax_off',
              title: '除蠟',
              description: '刮除銅方塊上的蠟！',
              frame: 'task',
              icon: '/textures/item/stone_axe.png'
            }
          ]
        }
      ]
    },
    {
      id: 'husbandry/allay_deliver_item_to_player',
      title: '我是你好朋友',
      description: '讓悅靈遞送物品給你',
      frame: 'task',
      icon: '/textures/item/cookie.png',
      children: [
        {
          id: 'husbandry/allay_deliver_cake_to_note_block',
          title: '生日快樂歌',
          description: '讓悅靈朝音階盒投出一個蛋糕',
          frame: 'task',
          icon: '/textures/block/note_block.png'
        }
      ]
    },
    {
      id: 'husbandry/uh_oh',
      title: '不妙',
      description: '讓硫磺立方怪吸收 TNT 方塊',
      frame: 'task',
      icon: '/textures/block/tnt.png'
    },
    {
      id: 'husbandry/tame_an_animal',
      title: '永遠的好搭檔',
      description: '馴服一隻動物',
      frame: 'task',
      icon: '/textures/item/lead.png',
      children: [
        {
          id: 'husbandry/whole_pack',
          title: '琳狼滿目',
          description: '馴服所有種類的狼',
          frame: 'challenge',
          icon: '/textures/item/bone.png'
        },
        {
          id: 'husbandry/repair_wolf_armor',
          title: '復舊如新',
          description: '使用犰狳鱗甲完全修復耗損的狼鎧',
          frame: 'task',
          icon: '/textures/item/wolf_armor.png'
        },
        {
          id: 'husbandry/complete_catalogue',
          title: '貓科全書',
          description: '馴服所有種類的貓！',
          frame: 'challenge',
          icon: '/textures/item/cod.png'
        },
        {
          id: 'husbandry/remove_wolf_armor',
          title: '剪潔俐落',
          description: '使用剪刀移除狼身上的狼鎧',
          frame: 'task',
          icon: '/textures/item/shears.png'
        }
      ]
    },
    {
      id: 'husbandry/obtain_sniffer_egg',
      title: '逸聞趣事',
      description: '取得嗅探獸蛋',
      frame: 'task',
      icon: '/textures/item/sniffer_egg.png',
      children: [
        {
          id: 'husbandry/feed_snifflet',
          title: '小小嗅探獸',
          description: '餵食一隻幼年嗅探獸',
          frame: 'task',
          icon: '/textures/item/torchflower_seeds.png',
          children: [
            {
              id: 'husbandry/plant_any_sniffer_seed',
              title: '種種往事',
              description: '種植任意嗅探獸種子',
              frame: 'task',
              icon: '/textures/item/pitcher_pod.png'
            }
          ]
        }
      ]
    },
    {
      id: 'husbandry/make_a_sign_glow',
      title: '光輝奪目！',
      description: '使任意種類告示牌上的文字發光',
      frame: 'task',
      icon: '/textures/item/glow_ink_sac.png'
    },
    {
      id: 'husbandry/ride_a_boat_with_a_goat',
      title: '飄羊過海！',
      description: '與山羊一起乘船航行',
      frame: 'task',
      icon: '/textures/item/oak_boat.png'
    },
    {
      id: 'husbandry/place_dried_ghast_in_water',
      title: '補水保濕！',
      description: '將乾癟幽靈放入水中',
      frame: 'task',
      icon: '/textures/block/dried_ghast.png'
    }
  ]
}

const CATREALM_TREE: AdvancementTreeSpec = {
  id: 'creativity_core/root',
  title: '貓域',
  description: 'catrealm.net 的專屬任務！',
  frame: 'task',
  icon: '/textures/item/menu/advancement/root.png',
  children: [
    {
      id: 'leisure_parkour/perfect_parkours',
      title: '矯若游龍',
      description: '完全沒有使用傳送功能通關「休閒跑酷」的所有地圖',
      frame: 'challenge',
      icon: '/textures/item/menu/advancement/perfect_parkours.png',
      children: [
        {
          id: 'leisure_parkour/perfect_sky_ruins',
          title: '完美的「天空遺跡」跑酷',
          description: '完全沒有使用傳送功能通關「休閒跑酷」的「天空遺跡」地圖',
          frame: 'goal',
          icon: '/textures/block/stone_bricks.png'
        },
        {
          id: 'leisure_parkour/perfect_stone_pillars',
          title: '完美的「石柱簇」跑酷',
          description: '完全沒有使用傳送功能通關「休閒跑酷」的「石柱簇」地圖',
          frame: 'goal',
          icon: '/textures/block/stone.png'
        },
        {
          id: 'leisure_parkour/perfect_spaceship',
          title: '完美的「太空船」跑酷',
          description: '完全沒有使用傳送功能通關「休閒跑酷」的「太空船」地圖',
          frame: 'goal',
          icon: '/textures/block/sculk.png'
        },
        {
          id: 'leisure_parkour/perfect_medium_dungeon',
          title: '完美的「中型地下城」跑酷',
          description: '完全沒有使用傳送功能通關「休閒跑酷」的「中型地下城」地圖',
          frame: 'goal',
          icon: '/textures/block/mossy_cobblestone.png'
        }
      ]
    },
    {
      id: 'task_distribution/check_in_5d',
      title: '日復一日',
      description: '「常態簽到」累計 5 次',
      frame: 'task',
      icon: '/textures/item/menu/advancement/check_in_5d.png',
      children: [
        {
          id: 'task_distribution/check_in_30d',
          title: '日積月累',
          description: '「常態簽到」累計 30 次',
          frame: 'task',
          icon: '/textures/item/menu/advancement/check_in_30d.png',
          children: [
            {
              id: 'task_distribution/check_in_100d',
              title: '經年累月',
              description: '「常態簽到」累計 100 次',
              frame: 'goal',
              icon: '/textures/item/menu/advancement/check_in_100d.png',
              children: [
                {
                  id: 'task_distribution/check_in_300d',
                  title: '初心不忘',
                  description: '「常態簽到」累計 300 次',
                  frame: 'challenge',
                  icon: '/textures/item/menu/advancement/check_in_300d.png',
                  children: [
                    {
                      id: 'task_distribution/check_in_1000d',
                      title: '歷久彌堅',
                      description: '「常態簽到」累計 1000 次',
                      frame: 'challenge',
                      icon: '/textures/item/menu/advancement/check_in_1000d.png'
                    }
                  ]
                }
              ]
            }
          ]
        }
      ]
    },
    {
      id: 'gaming_companion/companioned',
      title: '結伴同行',
      description: '第一次有人真的陪你玩',
      frame: 'task',
      icon: '/textures/item/menu/advancement/companioned.png'
    },
    {
      id: 'gaming_companion/accompany_1',
      title: '伸出援手',
      description: '第一次真的陪到一位玩家（一起待滿 10 分鐘、彼此都有說話）',
      frame: 'task',
      icon: '/textures/item/menu/advancement/accompany_1.png',
      children: [
        {
          id: 'gaming_companion/accompany_5',
          title: '熱心嚮導',
          description: '真的陪過 5 位不同的玩家',
          frame: 'challenge',
          icon: '/textures/item/menu/advancement/accompany_5.png',
          children: [
            {
              id: 'gaming_companion/accompany_20',
              title: '識途老貓',
              description: '真的陪過 20 位不同的玩家',
              frame: 'challenge',
              icon: '/textures/item/menu/advancement/accompany_20.png',
              children: [
                {
                  id: 'gaming_companion/accompany_50',
                  title: '良師益友',
                  description: '真的陪過 50 位不同的玩家',
                  frame: 'challenge',
                  icon: '/textures/item/menu/advancement/accompany_50.png',
                  children: [
                    {
                      id: 'gaming_companion/accompany_100',
                      title: '貓域引路人',
                      description: '真的陪過 100 位不同的玩家',
                      frame: 'challenge',
                      icon: '/textures/item/menu/advancement/accompany_100.png'
                    }
                  ]
                }
              ]
            }
          ]
        }
      ]
    }
  ]
}

export const ADVANCEMENT_TREES: Readonly<Record<AdvancementTabId, AdvancementTreeData>> = {
  story: buildTreeData(STORY_TREE),
  nether: buildTreeData(NETHER_TREE),
  end: buildTreeData(END_TREE),
  adventure: buildTreeData(ADVENTURE_TREE),
  husbandry: buildTreeData(HUSBANDRY_TREE),
  catrealm: buildTreeData(CATREALM_TREE)
}
