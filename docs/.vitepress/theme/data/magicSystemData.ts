// 本檔案整理自貓域伺服器本地資源包（zh_tw.json / en_us.json）與知識資料（knowledge.json）
// 包含 6 種屬性、45 把魔法武器（100 招）與 63 種魔力水晶屬性組合。

export type MagicElementKey = 'fire' | 'ice' | 'storm' | 'thunder' | 'earth' | 'void'
export type MagicWeaponRarity = 'common' | 'rare' | 'legendary' | 'mythic'
export type MagicWeaponGroup = MagicElementKey | 'cross'

export interface MagicElementMeta {
  key: MagicElementKey
  name: string
  enName: string
  color: string
  icon: string
}

export interface MagicWeaponSkill {
  key: string
  name: string
  stage: 1 | 2 | 3
  costs: Partial<Record<MagicElementKey, number>>
  cooldown: number
  description: string
}

export interface MagicWeaponEntry {
  key: string
  name: string
  enName: string
  rarity: MagicWeaponRarity
  group: MagicWeaponGroup
  elements: MagicElementKey[]
  icon: string
  skills: MagicWeaponSkill[]
}

export interface ManaOrbEntry {
  key: string
  langKey: string
  name: string
  enName: string
  isNamed: boolean
  count: number
  elements: MagicElementKey[]
  icon: string
}

export const MAGIC_ELEMENTS: MagicElementMeta[] = [
  {
    "key": "fire",
    "name": "火焰",
    "enName": "Fire",
    "color": "#f97316",
    "icon": "/textures/image/magic_system/element/fire.png"
  },
  {
    "key": "ice",
    "name": "冰凍",
    "enName": "Ice",
    "color": "#38bdf8",
    "icon": "/textures/image/magic_system/element/ice.png"
  },
  {
    "key": "storm",
    "name": "風暴",
    "enName": "Storm",
    "color": "#34d399",
    "icon": "/textures/image/magic_system/element/storm.png"
  },
  {
    "key": "thunder",
    "name": "雷暴",
    "enName": "Thunder",
    "color": "#eab308",
    "icon": "/textures/image/magic_system/element/thunder.png"
  },
  {
    "key": "earth",
    "name": "土石",
    "enName": "Earth",
    "color": "#a16207",
    "icon": "/textures/image/magic_system/element/earth.png"
  },
  {
    "key": "void",
    "name": "虛空",
    "enName": "Void",
    "color": "#a855f7",
    "icon": "/textures/image/magic_system/element/void.png"
  }
]

export const MAGIC_ELEMENT_MAP: Record<MagicElementKey, MagicElementMeta> = Object.fromEntries(
  MAGIC_ELEMENTS.map((el) => [el.key, el])
) as Record<MagicElementKey, MagicElementMeta>

export const MAGIC_RARITY_LABELS: Record<MagicWeaponRarity, string> = {
  common: '一般',
  rare: '稀有',
  legendary: '傳說',
  mythic: '神話'
}

export const MAGIC_STAGE_LABELS: Record<1 | 2 | 3, string> = {
  1: '短按',
  2: '蓄力一段',
  3: '蓄力二段'
}

export const MAGIC_WEAPONS: MagicWeaponEntry[] = [
  {
    "key": "ember_wand",
    "name": "餘燼短杖",
    "enName": "Ember Wand",
    "rarity": "common",
    "group": "fire",
    "elements": [
      "fire"
    ],
    "icon": "/textures/item/custom/magic_system/weapon/ember_wand.png",
    "skills": [
      {
        "key": "ember_bolt",
        "name": "餘燼彈",
        "stage": 1,
        "costs": {
          "fire": 4
        },
        "cooldown": 0.8,
        "description": "射出一顆小火球，命中後點燃 3 秒。"
      }
    ]
  },
  {
    "key": "flame_serpent_whip",
    "name": "炎蛇鞭",
    "enName": "Flame Serpent Whip",
    "rarity": "common",
    "group": "fire",
    "elements": [
      "fire"
    ],
    "icon": "/textures/item/custom/magic_system/weapon/flame_serpent_whip.png",
    "skills": [
      {
        "key": "serpent_lash",
        "name": "炎蛇鞭掃",
        "stage": 1,
        "costs": {
          "fire": 6
        },
        "cooldown": 1,
        "description": "火鞭橫掃前方 5 格的扇形，掃到的全部點燃。"
      }
    ]
  },
  {
    "key": "firefeather_bow",
    "name": "燎羽魔弓",
    "enName": "Firefeather Bow",
    "rarity": "rare",
    "group": "fire",
    "elements": [
      "fire"
    ],
    "icon": "/textures/item/custom/magic_system/weapon/firefeather_bow.png",
    "skills": [
      {
        "key": "fire_volley",
        "name": "連珠火彈",
        "stage": 1,
        "costs": {
          "fire": 10
        },
        "cooldown": 1.5,
        "description": "一口氣連射 5 發小火彈。"
      },
      {
        "key": "firefeather_arrow",
        "name": "燎羽箭",
        "stage": 2,
        "costs": {
          "fire": 8
        },
        "cooldown": 1.5,
        "description": "射出火羽箭，命中後分裂成 3 道火羽，各自彈向附近的怪。"
      }
    ]
  },
  {
    "key": "cinderwing_staff",
    "name": "燼羽杖",
    "enName": "Cinderwing Staff",
    "rarity": "legendary",
    "group": "fire",
    "elements": [
      "fire"
    ],
    "icon": "/textures/item/custom/magic_system/weapon/cinderwing_staff.png",
    "skills": [
      {
        "key": "scorch_brand",
        "name": "灼痕烙印",
        "stage": 1,
        "costs": {
          "fire": 6
        },
        "cooldown": 1,
        "description": "命中的怪身上留下發亮的烙印；再打中有烙印的怪就引爆，波及周圍 3 格。"
      },
      {
        "key": "firebird",
        "name": "火飛鳥",
        "stage": 2,
        "costs": {
          "fire": 20
        },
        "cooldown": 5,
        "description": "召喚一隻火飛鳥在頭頂盤旋 20 秒，自動俯衝狙擊 16 格內的怪。"
      },
      {
        "key": "meteor",
        "name": "隕火",
        "stage": 3,
        "costs": {
          "fire": 30
        },
        "cooldown": 12,
        "description": "準星處出現預兆圈，1.5 秒後一顆燃燒的隕石砸下來，半徑 4 格。"
      }
    ]
  },
  {
    "key": "skyburn_scroll",
    "name": "焚天古卷",
    "enName": "Skyburn Scroll",
    "rarity": "mythic",
    "group": "fire",
    "elements": [
      "fire"
    ],
    "icon": "/textures/item/custom/magic_system/weapon/skyburn_scroll.png",
    "skills": [
      {
        "key": "blast_rune",
        "name": "爆炎符文",
        "stage": 1,
        "costs": {
          "fire": 10
        },
        "cooldown": 2,
        "description": "在地上安放火符文（同時最多 3 枚），怪踩到就爆炸。"
      },
      {
        "key": "wildfire_wave",
        "name": "燎原火浪",
        "stage": 2,
        "costs": {
          "fire": 14
        },
        "cooldown": 6,
        "description": "一道 3 格寬的火浪貼著地面往前推 12 格，經過的怪燃燒。"
      },
      {
        "key": "skyburn_sun",
        "name": "焚天烈日",
        "stage": 3,
        "costs": {
          "fire": 60
        },
        "cooldown": 40,
        "description": "頭頂升起一顆小太陽 8 秒，每秒 4 發火矢，射向 12 格內的每一隻怪。"
      }
    ]
  },
  {
    "key": "frostshard_wand",
    "name": "霜晶短杖",
    "enName": "Frostshard Wand",
    "rarity": "common",
    "group": "ice",
    "elements": [
      "ice"
    ],
    "icon": "/textures/item/custom/magic_system/weapon/frostshard_wand.png",
    "skills": [
      {
        "key": "frost_shard",
        "name": "霜晶錐",
        "stage": 1,
        "costs": {
          "ice": 4
        },
        "cooldown": 0.8,
        "description": "射出一根冰錐，命中後緩速 2 秒。"
      }
    ]
  },
  {
    "key": "snowflake_chakram",
    "name": "雪花輪刃",
    "enName": "Snowflake Chakram",
    "rarity": "common",
    "group": "ice",
    "elements": [
      "ice"
    ],
    "icon": "/textures/item/custom/magic_system/weapon/snowflake_chakram.png",
    "skills": [
      {
        "key": "snowflake_blade",
        "name": "雪花刃",
        "stage": 1,
        "costs": {
          "ice": 6
        },
        "cooldown": 1.5,
        "description": "擲出旋轉的雪花刃，飛 10 格後折返，去程回程各打一次。"
      }
    ]
  },
  {
    "key": "icefang_bow",
    "name": "冰牙魔弓",
    "enName": "Icefang Bow",
    "rarity": "rare",
    "group": "ice",
    "elements": [
      "ice"
    ],
    "icon": "/textures/item/custom/magic_system/weapon/icefang_bow.png",
    "skills": [
      {
        "key": "ice_scatter",
        "name": "碎冰散射",
        "stage": 1,
        "costs": {
          "ice": 7
        },
        "cooldown": 1.2,
        "description": "一次噴出 5 片冰刃成扇形，貼得越近中越多片。"
      },
      {
        "key": "icefang_arrow",
        "name": "冰牙箭",
        "stage": 2,
        "costs": {
          "ice": 9
        },
        "cooldown": 1.5,
        "description": "射出冰矢，貫穿一整排怪，被射中的凍住 1 秒。"
      }
    ]
  },
  {
    "key": "frostwing_staff",
    "name": "霜翼杖",
    "enName": "Frostwing Staff",
    "rarity": "rare",
    "group": "ice",
    "elements": [
      "ice"
    ],
    "icon": "/textures/item/custom/magic_system/weapon/frostwing_staff.png",
    "skills": [
      {
        "key": "icebreaker",
        "name": "裂冰彈",
        "stage": 1,
        "costs": {
          "ice": 8
        },
        "cooldown": 2,
        "description": "沉重的冰爆彈；打在被緩速或凍住的怪身上，傷害多五成。"
      },
      {
        "key": "snow_owl",
        "name": "雪鴞",
        "stage": 2,
        "costs": {
          "ice": 20
        },
        "cooldown": 5,
        "description": "召喚一隻雪鴞 20 秒，輪流俯衝附近的怪，被抓到的緩速（破綻結束前不可延長，到期後才可重開）。"
      }
    ]
  },
  {
    "key": "deepwinter_codex",
    "name": "凜冬法典",
    "enName": "Deepwinter Codex",
    "rarity": "legendary",
    "group": "ice",
    "elements": [
      "ice"
    ],
    "icon": "/textures/item/custom/magic_system/weapon/deepwinter_codex.png",
    "skills": [
      {
        "key": "aurora_refraction",
        "name": "極光折射",
        "stage": 1,
        "costs": {
          "ice": 10
        },
        "cooldown": 2.5,
        "description": "射出一道冰光，命中後折射到最近的下一隻怪，最多折 4 次。"
      },
      {
        "key": "ice_prison",
        "name": "冰牢",
        "stage": 2,
        "costs": {
          "ice": 10
        },
        "cooldown": 4,
        "description": "準星對著的怪腳下竄出冰柱，把牠釘在原地 1.5 秒。"
      },
      {
        "key": "blizzard",
        "name": "凜冬暴雪",
        "stage": 3,
        "costs": {
          "ice": 28
        },
        "cooldown": 14,
        "description": "準星處颳起暴風雪 6 秒（半徑 5 格），裡面的怪持續受傷、緩速（同一場暴雪對每個目標只開一次破綻）。"
      }
    ]
  },
  {
    "key": "absolute_zero_scroll",
    "name": "絕對零度古卷",
    "enName": "Absolute Zero Scroll",
    "rarity": "mythic",
    "group": "ice",
    "elements": [
      "ice"
    ],
    "icon": "/textures/item/custom/magic_system/weapon/absolute_zero_scroll.png",
    "skills": [
      {
        "key": "iceflower_slash",
        "name": "冰華斬",
        "stage": 1,
        "costs": {
          "ice": 8
        },
        "cooldown": 1.5,
        "description": "揮出冰刃波，飛過的地面長出一排冰刺，留 2 秒扎傷路過的怪。"
      },
      {
        "key": "frostfall",
        "name": "霜降",
        "stage": 2,
        "costs": {
          "ice": 18
        },
        "cooldown": 10,
        "description": "準星周圍半徑 4 格，3 秒內落下 12 根冰柱。"
      },
      {
        "key": "absolute_zero",
        "name": "絕對零度",
        "stage": 3,
        "costs": {
          "ice": 60
        },
        "cooldown": 40,
        "description": "以自己為中心 10 格瞬間結凍 2 秒，解凍時全部碎裂。"
      }
    ]
  },
  {
    "key": "gale_wand",
    "name": "疾風短杖",
    "enName": "Gale Wand",
    "rarity": "common",
    "group": "storm",
    "elements": [
      "storm"
    ],
    "icon": "/textures/item/custom/magic_system/weapon/gale_wand.png",
    "skills": [
      {
        "key": "gale_blade",
        "name": "疾風刃",
        "stage": 1,
        "costs": {
          "storm": 2
        },
        "cooldown": 0.4,
        "description": "射出一道風刃。傷害低，但冷卻最短。"
      }
    ]
  },
  {
    "key": "thousand_blade_fan",
    "name": "千刃風扇",
    "enName": "Thousand-Blade Fan",
    "rarity": "common",
    "group": "storm",
    "elements": [
      "storm"
    ],
    "icon": "/textures/item/custom/magic_system/weapon/thousand_blade_fan.png",
    "skills": [
      {
        "key": "thousand_blades",
        "name": "千刃",
        "stage": 1,
        "costs": {
          "storm": 7
        },
        "cooldown": 1.2,
        "description": "一揮放出 7 道小風刃成扇形。"
      }
    ]
  },
  {
    "key": "hurricane_bow",
    "name": "颶風魔弓",
    "enName": "Hurricane Bow",
    "rarity": "rare",
    "group": "storm",
    "elements": [
      "storm"
    ],
    "icon": "/textures/item/custom/magic_system/weapon/hurricane_bow.png",
    "skills": [
      {
        "key": "triple_gale",
        "name": "三連風矢",
        "stage": 1,
        "costs": {
          "storm": 7
        },
        "cooldown": 1,
        "description": "一次連射三支風矢。"
      },
      {
        "key": "gale_cannon",
        "name": "轟風砲",
        "stage": 2,
        "costs": {
          "storm": 12
        },
        "cooldown": 3,
        "description": "轟出一發空氣砲，命中點把周圍 3 格的怪炸開。"
      }
    ]
  },
  {
    "key": "echo_chime",
    "name": "回音風鈴",
    "enName": "Echo Wind Chime",
    "rarity": "rare",
    "group": "storm",
    "elements": [
      "storm"
    ],
    "icon": "/textures/item/custom/magic_system/weapon/echo_chime.png",
    "skills": [
      {
        "key": "echo_shot",
        "name": "回音彈",
        "stage": 1,
        "costs": {
          "storm": 5
        },
        "cooldown": 1.2,
        "description": "風彈碰到牆會反彈，最多 5 次，每彈一次更痛。在走廊裡特別好用。"
      },
      {
        "key": "headwind",
        "name": "逆風",
        "stage": 2,
        "costs": {
          "storm": 10
        },
        "cooldown": 5,
        "description": "一口氣把前方 6 格的怪全部吹退；實際撞上牆面時於撞擊點追加一次傷害。"
      }
    ]
  },
  {
    "key": "falcon_staff",
    "name": "翔隼之杖",
    "enName": "Soaring Falcon Staff",
    "rarity": "legendary",
    "group": "storm",
    "elements": [
      "storm"
    ],
    "icon": "/textures/item/custom/magic_system/weapon/falcon_staff.png",
    "skills": [
      {
        "key": "sylph_feathers",
        "name": "風精之羽",
        "stage": 1,
        "costs": {
          "storm": 8
        },
        "cooldown": 1.5,
        "description": "放出 3 根會拐彎的風羽，各自追蹤不同的怪。"
      },
      {
        "key": "falcon",
        "name": "風隼",
        "stage": 2,
        "costs": {
          "storm": 20
        },
        "cooldown": 5,
        "description": "召喚一隻風隼 20 秒，高速直線穿刺，一趟貫穿一排怪。"
      },
      {
        "key": "storm_eye",
        "name": "風暴之眼",
        "stage": 3,
        "costs": {
          "storm": 28
        },
        "cooldown": 14,
        "description": "準星處生成氣旋 4 秒，把 6 格內的怪往中心捲、持續切割。"
      }
    ]
  },
  {
    "key": "allwinds_scepter",
    "name": "萬風權杖",
    "enName": "Scepter of All Winds",
    "rarity": "mythic",
    "group": "storm",
    "elements": [
      "storm"
    ],
    "icon": "/textures/item/custom/magic_system/weapon/allwinds_scepter.png",
    "skills": [
      {
        "key": "windcutter",
        "name": "風切",
        "stage": 1,
        "costs": {
          "storm": 8
        },
        "cooldown": 1.5,
        "description": "橫向斬出 5 格寬的真空刃，飛 8 格、貫穿。"
      },
      {
        "key": "whirlwind",
        "name": "旋風",
        "stage": 2,
        "costs": {
          "storm": 16
        },
        "cooldown": 8,
        "description": "放出一道龍捲風自己往前走 10 格，捲到的怪被拋上半空、多段受傷。"
      },
      {
        "key": "all_winds",
        "name": "萬風",
        "stage": 3,
        "costs": {
          "storm": 60
        },
        "cooldown": 40,
        "description": "三道龍捲繞著自己外圈巡行 10 秒，靠近的怪被捲起絞碎。"
      }
    ]
  },
  {
    "key": "static_wand",
    "name": "靜電短杖",
    "enName": "Static Wand",
    "rarity": "common",
    "group": "thunder",
    "elements": [
      "thunder"
    ],
    "icon": "/textures/item/custom/magic_system/weapon/static_wand.png",
    "skills": [
      {
        "key": "static_arc",
        "name": "靜電弧",
        "stage": 1,
        "costs": {
          "thunder": 3
        },
        "cooldown": 0.8,
        "description": "瞬間命中的電弧，射程 12 格，沒有飛行時間。"
      }
    ]
  },
  {
    "key": "forked_lightning_staff",
    "name": "叉雷杖",
    "enName": "Forked Lightning Staff",
    "rarity": "common",
    "group": "thunder",
    "elements": [
      "thunder"
    ],
    "icon": "/textures/item/custom/magic_system/weapon/forked_lightning_staff.png",
    "skills": [
      {
        "key": "forked_lightning",
        "name": "叉雷",
        "stage": 1,
        "costs": {
          "thunder": 7
        },
        "cooldown": 1.2,
        "description": "依可用魔力鎖定前方最多 3 隻怪，1／2／3 隻各耗 4／6／7 點魔力；沒有目標時不扣魔力。"
      }
    ]
  },
  {
    "key": "thunderstring_bow",
    "name": "雷弦魔弓",
    "enName": "Thunderstring Bow",
    "rarity": "rare",
    "group": "thunder",
    "elements": [
      "thunder"
    ],
    "icon": "/textures/item/custom/magic_system/weapon/thunderstring_bow.png",
    "skills": [
      {
        "key": "overload",
        "name": "過載",
        "stage": 1,
        "costs": {
          "thunder": 4
        },
        "cooldown": 0.6,
        "description": "每次命中在怪身上疊一圈電弧，疊滿 5 圈自動引爆。"
      },
      {
        "key": "thunder_arrow",
        "name": "雷矢",
        "stage": 2,
        "costs": {
          "thunder": 9
        },
        "cooldown": 1.5,
        "description": "射出雷矢，命中時電爆 2 格並麻痺半秒。"
      }
    ]
  },
  {
    "key": "thunderflash_blade",
    "name": "霆光魔刃",
    "enName": "Thunderflash Blade",
    "rarity": "rare",
    "group": "thunder",
    "elements": [
      "thunder"
    ],
    "icon": "/textures/item/custom/magic_system/weapon/thunderflash_blade.png",
    "skills": [
      {
        "key": "thunderflash",
        "name": "霆光刺",
        "stage": 1,
        "costs": {
          "thunder": 7
        },
        "cooldown": 1,
        "description": "往前刺出 5 格長的電光，瞬發、貫穿。"
      },
      {
        "key": "thunderclap",
        "name": "雷鳴",
        "stage": 2,
        "costs": {
          "thunder": 12
        },
        "cooldown": 5,
        "description": "敲一下，雷鳴震波掃過周圍 6 格，被震到的怪麻痺半秒。"
      }
    ]
  },
  {
    "key": "thunder_marten_staff",
    "name": "雷貂之杖",
    "enName": "Thunder Marten Staff",
    "rarity": "legendary",
    "group": "thunder",
    "elements": [
      "thunder"
    ],
    "icon": "/textures/item/custom/magic_system/weapon/thunder_marten_staff.png",
    "skills": [
      {
        "key": "chain_lightning",
        "name": "連鎖閃電",
        "stage": 1,
        "costs": {
          "thunder": 10
        },
        "cooldown": 2.5,
        "description": "閃電命中後跳到 5 格內的下一隻怪，最多連 5 隻。"
      },
      {
        "key": "lightning_needle",
        "name": "引雷針",
        "stage": 2,
        "costs": {
          "thunder": 14
        },
        "cooldown": 6,
        "description": "把雷針插在地上 12 秒，自動電擊 5 格內的怪（同時最多 2 根）。"
      },
      {
        "key": "thunder_marten",
        "name": "雷貂",
        "stage": 3,
        "costs": {
          "thunder": 26
        },
        "cooldown": 12,
        "description": "召喚一隻雷貂 15 秒，在怪和怪之間閃電般跳來跳去撕咬。"
      }
    ]
  },
  {
    "key": "heavens_wrath_scroll",
    "name": "天罰古卷",
    "enName": "Heaven's Wrath Scroll",
    "rarity": "mythic",
    "group": "thunder",
    "elements": [
      "thunder"
    ],
    "icon": "/textures/item/custom/magic_system/weapon/heavens_wrath_scroll.png",
    "skills": [
      {
        "key": "thunderbolt",
        "name": "落雷",
        "stage": 1,
        "costs": {
          "thunder": 12
        },
        "cooldown": 4,
        "description": "準星處 0.8 秒預兆後落下一道雷，半徑 2 格。"
      },
      {
        "key": "storm_cloud",
        "name": "積雲",
        "stage": 2,
        "costs": {
          "thunder": 24
        },
        "cooldown": 12,
        "description": "在準星處召來一朵雷雲 10 秒，每 1.5 秒劈一次底下最近的怪。"
      },
      {
        "key": "heavens_wrath",
        "name": "天罰",
        "stage": 3,
        "costs": {
          "thunder": 60
        },
        "cooldown": 40,
        "description": "10 秒內，16 格內的每一隻怪輪流被落雷劈中（最多 20 道）；同一片雷雲連打同一位迷宮遠征關主自第 5 擊起傷害逐次降低，關主或精英出招時優先改打其他目標。"
      }
    ]
  },
  {
    "key": "pebble_wand",
    "name": "礫石短杖",
    "enName": "Pebble Wand",
    "rarity": "common",
    "group": "earth",
    "elements": [
      "earth"
    ],
    "icon": "/textures/item/custom/magic_system/weapon/pebble_wand.png",
    "skills": [
      {
        "key": "pebble_shot",
        "name": "礫石彈",
        "stage": 1,
        "costs": {
          "earth": 5
        },
        "cooldown": 1.2,
        "description": "射出一顆沉重的石彈。飛得慢、打得重，會把怪打退一步。"
      }
    ]
  },
  {
    "key": "boulder_javelin",
    "name": "磐石投矛",
    "enName": "Boulder Javelin",
    "rarity": "common",
    "group": "earth",
    "elements": [
      "earth"
    ],
    "icon": "/textures/item/custom/magic_system/weapon/boulder_javelin.png",
    "skills": [
      {
        "key": "boulder_spear",
        "name": "磐石矛",
        "stage": 1,
        "costs": {
          "earth": 5
        },
        "cooldown": 1.5,
        "description": "擲出石矛，貫穿第一隻怪並把牠頂退 3 格。"
      }
    ]
  },
  {
    "key": "rockcrystal_bow",
    "name": "岩晶魔弓",
    "enName": "Rock Crystal Bow",
    "rarity": "rare",
    "group": "earth",
    "elements": [
      "earth"
    ],
    "icon": "/textures/item/custom/magic_system/weapon/rockcrystal_bow.png",
    "skills": [
      {
        "key": "gravel_rain",
        "name": "礫雨",
        "stage": 1,
        "costs": {
          "earth": 9
        },
        "cooldown": 2,
        "description": "往上拋出一把碎石，像雨一樣落在前方 6～10 格。"
      },
      {
        "key": "crystal_arrow",
        "name": "岩晶矢",
        "stage": 2,
        "costs": {
          "earth": 10
        },
        "cooldown": 2,
        "description": "射出晶矢釘在怪身上長成晶簇，1.5 秒後爆開，碎片射向四周。"
      }
    ]
  },
  {
    "key": "landslide_hammer",
    "name": "山崩戰錘",
    "enName": "Landslide Warhammer",
    "rarity": "rare",
    "group": "earth",
    "elements": [
      "earth"
    ],
    "icon": "/textures/item/custom/magic_system/weapon/landslide_hammer.png",
    "skills": [
      {
        "key": "landslide",
        "name": "山崩",
        "stage": 1,
        "costs": {
          "earth": 10
        },
        "cooldown": 2.5,
        "description": "砸向地面，前方半圓 5 格的震波把怪震飛。"
      },
      {
        "key": "fissure",
        "name": "地裂",
        "stage": 2,
        "costs": {
          "earth": 12
        },
        "cooldown": 5,
        "description": "一道裂縫往前延伸 10 格，沿線一路冒出石刺。"
      }
    ]
  },
  {
    "key": "golem_staff",
    "name": "投石傀儡杖",
    "enName": "Stonethrower Golem Staff",
    "rarity": "legendary",
    "group": "earth",
    "elements": [
      "earth"
    ],
    "icon": "/textures/item/custom/magic_system/weapon/golem_staff.png",
    "skills": [
      {
        "key": "fossil_fang",
        "name": "化石之牙",
        "stage": 1,
        "costs": {
          "earth": 8
        },
        "cooldown": 1.5,
        "description": "放出鑽地的石牙，在地底追著目標跑，從牠腳下破土咬上去。"
      },
      {
        "key": "stone_golem",
        "name": "投石傀儡",
        "stage": 2,
        "costs": {
          "earth": 20
        },
        "cooldown": 8,
        "description": "在原地立起一尊小石像 15 秒，不停朝 12 格內的怪拋石頭。"
      },
      {
        "key": "giant_fist",
        "name": "巨人之拳",
        "stage": 3,
        "costs": {
          "earth": 28
        },
        "cooldown": 12,
        "description": "準星處的地面轟出一隻巨大石拳往上勾，把怪打上半空。"
      }
    ]
  },
  {
    "key": "mountain_scroll",
    "name": "山嶽古卷",
    "enName": "Mountain Scroll",
    "rarity": "mythic",
    "group": "earth",
    "elements": [
      "earth"
    ],
    "icon": "/textures/item/custom/magic_system/weapon/mountain_scroll.png",
    "skills": [
      {
        "key": "stalagmite_rune",
        "name": "石筍符文",
        "stage": 1,
        "costs": {
          "earth": 8
        },
        "cooldown": 2,
        "description": "在地上埋下符文（同時最多 3 枚），怪經過時石筍破土刺上來。"
      },
      {
        "key": "quicksand",
        "name": "流沙",
        "stage": 2,
        "costs": {
          "earth": 16
        },
        "cooldown": 10,
        "description": "準星處的地面化成流沙 6 秒（半徑 4 格），陷進去的怪寸步難行、持續受傷。"
      },
      {
        "key": "mountainfall",
        "name": "山嶽",
        "stage": 3,
        "costs": {
          "earth": 60
        },
        "cooldown": 40,
        "description": "3 秒預兆後，一整塊巨岩從天砸下，半徑 7 格，砸完留下滿地碎石。"
      }
    ]
  },
  {
    "key": "shade_wand",
    "name": "幽影短杖",
    "enName": "Shade Wand",
    "rarity": "common",
    "group": "void",
    "elements": [
      "void"
    ],
    "icon": "/textures/item/custom/magic_system/weapon/shade_wand.png",
    "skills": [
      {
        "key": "shade_bolt",
        "name": "幽影彈",
        "stage": 1,
        "costs": {
          "void": 3
        },
        "cooldown": 0.8,
        "description": "射出虛空彈，穿過每一隻怪繼續飛，一路打到底。"
      }
    ]
  },
  {
    "key": "afterecho_staff",
    "name": "殘響杖",
    "enName": "Afterecho Staff",
    "rarity": "common",
    "group": "void",
    "elements": [
      "void"
    ],
    "icon": "/textures/item/custom/magic_system/weapon/afterecho_staff.png",
    "skills": [
      {
        "key": "afterecho",
        "name": "殘響",
        "stage": 1,
        "costs": {
          "void": 6
        },
        "cooldown": 1.2,
        "description": "彈丸命中後在原地留下殘響，1 秒後同一點再爆一次。"
      }
    ]
  },
  {
    "key": "astral_compass",
    "name": "星界羅盤",
    "enName": "Astral Compass",
    "rarity": "rare",
    "group": "void",
    "elements": [
      "void"
    ],
    "icon": "/textures/item/custom/magic_system/weapon/astral_compass.png",
    "skills": [
      {
        "key": "stardust",
        "name": "星屑",
        "stage": 1,
        "costs": {
          "void": 9
        },
        "cooldown": 2,
        "description": "放出 5 顆星屑先四散，再同時轉向，一起砸向準星對著的怪。"
      },
      {
        "key": "starfall",
        "name": "墜星",
        "stage": 2,
        "costs": {
          "void": 18
        },
        "cooldown": 10,
        "description": "準星周圍半徑 6 格，隨機落下 10 顆暗星。"
      }
    ]
  },
  {
    "key": "abyss_jaw",
    "name": "深淵顎骨",
    "enName": "Abyss Jaw",
    "rarity": "rare",
    "group": "void",
    "elements": [
      "void"
    ],
    "icon": "/textures/item/custom/magic_system/weapon/abyss_jaw.png",
    "skills": [
      {
        "key": "abyss_maw",
        "name": "深淵之口",
        "stage": 1,
        "costs": {
          "void": 10
        },
        "cooldown": 3,
        "description": "準星對著的怪腳下張開一張虛空之口，1 秒後咬合。"
      },
      {
        "key": "umbral_sigil",
        "name": "蝕影咒印",
        "stage": 2,
        "costs": {
          "void": 12
        },
        "cooldown": 8,
        "description": "給一隻怪烙上咒印，5 秒後爆發；這 5 秒內牠受到的傷害，有一半會在爆發時再算一次（回聲傷害上限 60 點）。"
      }
    ]
  },
  {
    "key": "eclipse_star_staff",
    "name": "蝕星杖",
    "enName": "Eclipse Star Staff",
    "rarity": "legendary",
    "group": "void",
    "elements": [
      "void"
    ],
    "icon": "/textures/item/custom/magic_system/weapon/eclipse_star_staff.png",
    "skills": [
      {
        "key": "annihilation",
        "name": "湮滅",
        "stage": 1,
        "costs": {
          "void": 9
        },
        "cooldown": 2,
        "description": "湮滅彈；打在血量剩不到四分之一的怪身上是 3 倍傷害（首領不算）。"
      },
      {
        "key": "eclipse_star",
        "name": "蝕星",
        "stage": 2,
        "costs": {
          "void": 20
        },
        "cooldown": 5,
        "description": "召喚一顆暗星浮在頭頂 20 秒，每 2 秒朝血最多的怪射一發虛空矢。"
      },
      {
        "key": "singularity",
        "name": "奇點",
        "stage": 3,
        "costs": {
          "void": 30
        },
        "cooldown": 14,
        "description": "準星處生成奇點 4 秒，把 6 格內的怪吸過去，結束時內爆。"
      }
    ]
  },
  {
    "key": "finality_scroll",
    "name": "終焉古卷",
    "enName": "Scroll of Finality",
    "rarity": "mythic",
    "group": "void",
    "elements": [
      "void"
    ],
    "icon": "/textures/item/custom/magic_system/weapon/finality_scroll.png",
    "skills": [
      {
        "key": "rift",
        "name": "裂隙",
        "stage": 1,
        "costs": {
          "void": 9
        },
        "cooldown": 3,
        "description": "在面前斬開一道空間裂痕，停留 3 秒，碰到的怪持續受傷。"
      },
      {
        "key": "antimatter_orb",
        "name": "反物質球",
        "stage": 2,
        "costs": {
          "void": 24
        },
        "cooldown": 10,
        "description": "一顆飄得極慢的黑球，會穿牆，碰到的怪都受重創。"
      },
      {
        "key": "finality",
        "name": "終焉洪流",
        "stage": 3,
        "costs": {
          "void": 60
        },
        "cooldown": 40,
        "description": "放出 3 格寬、20 格長的虛空洪流 4 秒，跟著準星轉，連牆後面的怪也逃不掉。"
      }
    ]
  },
  {
    "key": "frostflame_twin_staff",
    "name": "霜燄雙生杖",
    "enName": "Frostflame Twin Staff",
    "rarity": "legendary",
    "group": "cross",
    "elements": [
      "fire",
      "ice"
    ],
    "icon": "/textures/item/custom/magic_system/weapon/frostflame_twin_staff.png",
    "skills": [
      {
        "key": "frostflame_twins",
        "name": "霜燄雙生",
        "stage": 1,
        "costs": {
          "fire": 2,
          "ice": 2
        },
        "cooldown": 0.8,
        "description": "火彈、冰彈輪流射；同一隻怪先後中了兩種就炸出蒸氣，波及周圍 3 格。"
      },
      {
        "key": "flame_burst",
        "name": "炎爆彈",
        "stage": 2,
        "costs": {
          "fire": 12
        },
        "cooldown": 3,
        "description": "射出炎爆彈，落點炸開半徑 3 格（不破壞方塊）。"
      },
      {
        "key": "frostguard_ring",
        "name": "霜衛晶環",
        "stage": 3,
        "costs": {
          "ice": 18
        },
        "cooldown": 20,
        "description": "四片冰晶繞身 15 秒，自動射向 6 格內靠近的怪。"
      }
    ]
  },
  {
    "key": "fire_tornado_codex",
    "name": "火龍捲法典",
    "enName": "Fire Tornado Codex",
    "rarity": "legendary",
    "group": "cross",
    "elements": [
      "fire",
      "storm"
    ],
    "icon": "/textures/item/custom/magic_system/weapon/fire_tornado_codex.png",
    "skills": [
      {
        "key": "crimson_slash",
        "name": "緋焰斬",
        "stage": 1,
        "costs": {
          "fire": 7
        },
        "cooldown": 1.2,
        "description": "揮出一道弧形焰刃，往前飛 7 格，貫穿沿途的怪並點燃。"
      },
      {
        "key": "downdraft",
        "name": "蒼穹墜流",
        "stage": 2,
        "costs": {
          "storm": 16
        },
        "cooldown": 8,
        "description": "準星處一股氣流從天灌下，把飛著、跳著的怪拍回地面，半徑 4.5 格。"
      },
      {
        "key": "fire_tornado",
        "name": "火龍捲",
        "stage": 3,
        "costs": {
          "fire": 10,
          "storm": 10
        },
        "cooldown": 10,
        "description": "燃燒的龍捲風往前走 12 格，捲起來的怪一邊被拋一邊燒。"
      }
    ]
  },
  {
    "key": "volcano_scepter",
    "name": "火山權杖",
    "enName": "Volcano Scepter",
    "rarity": "legendary",
    "group": "cross",
    "elements": [
      "fire",
      "earth"
    ],
    "icon": "/textures/item/custom/magic_system/weapon/volcano_scepter.png",
    "skills": [
      {
        "key": "lava_pool",
        "name": "熔岩池",
        "stage": 1,
        "costs": {
          "fire": 16
        },
        "cooldown": 8,
        "description": "在準星落點燒出一灘熔岩池（半徑 3 格、6 秒），踩在上面的怪持續受傷。"
      },
      {
        "key": "rolling_boulder",
        "name": "滾岩",
        "stage": 2,
        "costs": {
          "earth": 18
        },
        "cooldown": 8,
        "description": "召出一顆大石球往前滾 15 格，輾過的怪全部受傷，撞牆碎裂時再炸一次。"
      },
      {
        "key": "eruption",
        "name": "火山噴發",
        "stage": 3,
        "costs": {
          "fire": 14,
          "earth": 14
        },
        "cooldown": 12,
        "description": "準星處的地面連續三次噴發岩漿柱，一次比一次大。"
      }
    ]
  },
  {
    "key": "darkflame_blade",
    "name": "冥火魔刃",
    "enName": "Darkflame Blade",
    "rarity": "legendary",
    "group": "cross",
    "elements": [
      "fire",
      "void"
    ],
    "icon": "/textures/item/custom/magic_system/weapon/darkflame_blade.png",
    "skills": [
      {
        "key": "darkflame",
        "name": "冥火",
        "stage": 1,
        "costs": {
          "fire": 6,
          "void": 6
        },
        "cooldown": 2,
        "description": "斬出黑焰；黑焰 10 秒內撲不滅，還會傳給 2 格內的其他怪。"
      },
      {
        "key": "nihil_arrow",
        "name": "虛無箭",
        "stage": 2,
        "costs": {
          "void": 12
        },
        "cooldown": 2,
        "description": "箭矢不受重力影響，還能穿過 2 格厚的牆，打到牆後面的怪。"
      },
      {
        "key": "dragon_breath",
        "name": "龍息",
        "stage": 3,
        "costs": {
          "fire": 24
        },
        "cooldown": 7,
        "description": "往前噴出 6 格長的火舌 3 秒，跟著準星轉。"
      }
    ]
  },
  {
    "key": "snowgale_horn",
    "name": "雪嵐號角",
    "enName": "Snowgale Horn",
    "rarity": "legendary",
    "group": "cross",
    "elements": [
      "ice",
      "storm"
    ],
    "icon": "/textures/item/custom/magic_system/weapon/snowgale_horn.png",
    "skills": [
      {
        "key": "hawkeye_shot",
        "name": "鷹眼風彈",
        "stage": 1,
        "costs": {
          "storm": 10
        },
        "cooldown": 3,
        "description": "48 格直線的高壓氣彈，貫穿；離得越遠打得越痛。"
      },
      {
        "key": "cold_breath",
        "name": "寒息",
        "stage": 2,
        "costs": {
          "ice": 24
        },
        "cooldown": 7,
        "description": "噴出 6 格寒氣 3 秒，被噴越久越慢，滿 2 秒直接凍住。"
      },
      {
        "key": "snowgale",
        "name": "雪嵐",
        "stage": 3,
        "costs": {
          "ice": 15,
          "storm": 15
        },
        "cooldown": 8,
        "description": "吹出夾著冰錐的暴風雪 3 秒，8 格長的大扇形，又吹退又結冰。"
      }
    ]
  },
  {
    "key": "superconductor_lance",
    "name": "超導長槍",
    "enName": "Superconductor Lance",
    "rarity": "legendary",
    "group": "cross",
    "elements": [
      "ice",
      "thunder"
    ],
    "icon": "/textures/item/custom/magic_system/weapon/superconductor_lance.png",
    "skills": [
      {
        "key": "superconductor",
        "name": "超導",
        "stage": 1,
        "costs": {
          "ice": 6,
          "thunder": 6
        },
        "cooldown": 2.5,
        "description": "貫穿的冰雷槍；打到被凍住或緩速的怪，電流一定會跳到附近每一隻。"
      },
      {
        "key": "glacier_lance",
        "name": "冰川槍",
        "stage": 2,
        "costs": {
          "ice": 12
        },
        "cooldown": 4,
        "description": "擲出冰槍釘在怪身上，1 秒後碎裂，冰屑炸傷周圍 3 格。"
      },
      {
        "key": "judgment_lance",
        "name": "審判雷槍",
        "stage": 3,
        "costs": {
          "thunder": 26
        },
        "cooldown": 10,
        "description": "一道 24 格的貫穿雷光，瞬發，沿線的怪全部命中。"
      }
    ]
  },
  {
    "key": "thundergale_codex",
    "name": "雷嵐法典",
    "enName": "Thundergale Codex",
    "rarity": "legendary",
    "group": "cross",
    "elements": [
      "storm",
      "thunder"
    ],
    "icon": "/textures/item/custom/magic_system/weapon/thundergale_codex.png",
    "skills": [
      {
        "key": "windsong",
        "name": "風語音刃",
        "stage": 1,
        "costs": {
          "storm": 24
        },
        "cooldown": 7,
        "description": "吹奏 3 秒，每半秒自動朝最近的 3 隻怪各飛出一道音刃。"
      },
      {
        "key": "static_net",
        "name": "靜電網",
        "stage": 2,
        "costs": {
          "thunder": 16
        },
        "cooldown": 8,
        "description": "在準星處張開一片 5×5 的電網 6 秒，穿過的怪受傷、短暫麻痺。"
      },
      {
        "key": "thundergale",
        "name": "雷嵐",
        "stage": 3,
        "costs": {
          "storm": 14,
          "thunder": 14
        },
        "cooldown": 16,
        "description": "一團雷暴雲跟著準星移動 12 秒，每秒一道落雷，底下的怪還被亂風吹得站不穩。"
      }
    ]
  },
  {
    "key": "lodestone_ballista",
    "name": "天磁弩砲",
    "enName": "Lodestone Ballista",
    "rarity": "legendary",
    "group": "cross",
    "elements": [
      "thunder",
      "earth"
    ],
    "icon": "/textures/item/custom/magic_system/weapon/lodestone_ballista.png",
    "skills": [
      {
        "key": "meteor_flail",
        "name": "流星錘",
        "stage": 1,
        "costs": {
          "earth": 18
        },
        "cooldown": 7,
        "description": "甩動流星錘繞身旋轉 3 秒，近身 3 格持續受傷；最後擲出去重擊一點。"
      },
      {
        "key": "lodestone_shot",
        "name": "天磁轟擊",
        "stage": 2,
        "costs": {
          "thunder": 14,
          "earth": 10
        },
        "cooldown": 8,
        "description": "用雷把一塊磁石轟出去：瞬間貫穿 32 格，連牆一起穿。"
      },
      {
        "key": "ball_lightning",
        "name": "球狀閃電",
        "stage": 3,
        "costs": {
          "thunder": 22
        },
        "cooldown": 10,
        "description": "放出一顆慢慢飄的雷球，飛 15 格，沿途不停電擊 3 格內的怪。"
      }
    ]
  },
  {
    "key": "gravity_device",
    "name": "星隕重力儀",
    "enName": "Starfall Gravity Device",
    "rarity": "legendary",
    "group": "cross",
    "elements": [
      "earth",
      "void"
    ],
    "icon": "/textures/item/custom/magic_system/weapon/gravity_device.png",
    "skills": [
      {
        "key": "leyline_tremor",
        "name": "地脈震波",
        "stage": 1,
        "costs": {
          "earth": 26
        },
        "cooldown": 12,
        "description": "連續三道越來越大的震波：3 格、5 格、7 格。"
      },
      {
        "key": "obsidian_prism",
        "name": "黑曜稜柱",
        "stage": 2,
        "costs": {
          "void": 22
        },
        "cooldown": 12,
        "description": "先後放下兩根稜柱，中間連成一道切割光線 8 秒，穿過的怪被割傷，每 0.3 秒造成 4 點基礎傷害。"
      },
      {
        "key": "gravity_well",
        "name": "重力場",
        "stage": 3,
        "costs": {
          "earth": 14,
          "void": 14
        },
        "cooldown": 14,
        "description": "準星周圍半徑 5 格重力暴增 4 秒：怪被壓在地上動不了、持續受傷，飛的直接摔下來。"
      }
    ]
  },
  {
    "key": "omni_codex",
    "name": "萬象法典",
    "enName": "Codex of All Things",
    "rarity": "mythic",
    "group": "cross",
    "elements": [
      "fire",
      "ice",
      "storm",
      "thunder",
      "earth",
      "void"
    ],
    "icon": "/textures/item/custom/magic_system/weapon/omni_codex.png",
    "skills": [
      {
        "key": "gaze",
        "name": "凝視",
        "stage": 1,
        "costs": {
          "void": 18
        },
        "cooldown": 5,
        "description": "盯著一隻怪 3 秒，牠就持續受傷，盯越久越痛。沒有彈道，不會打偏。"
      },
      {
        "key": "three_embers",
        "name": "三燼環繞",
        "stage": 2,
        "costs": {
          "fire": 18
        },
        "cooldown": 20,
        "description": "三顆火球繞著自己轉 15 秒，碰到怪就炸開，2 秒後重新凝聚。"
      },
      {
        "key": "all_things",
        "name": "萬象",
        "stage": 3,
        "costs": {
          "fire": 15,
          "ice": 15,
          "storm": 15,
          "thunder": 15,
          "earth": 15,
          "void": 15
        },
        "cooldown": 60,
        "description": "六種魔力一起燒，六色魔彈像暴雨一樣灑向 16 格內所有的怪，持續 6 秒。只有全能魔力水晶供得起。"
      }
    ]
  }
]

export const MANA_ORBS: ManaOrbEntry[] = [
  {
    "key": "fire",
    "langKey": "fire",
    "name": "火焰魔力水晶",
    "enName": "Fire Mana Crystal",
    "isNamed": true,
    "count": 1,
    "elements": [
      "fire"
    ],
    "icon": "/textures/item/custom/magic_system/orb/fire.png"
  },
  {
    "key": "ice",
    "langKey": "ice",
    "name": "冰凍魔力水晶",
    "enName": "Ice Mana Crystal",
    "isNamed": true,
    "count": 1,
    "elements": [
      "ice"
    ],
    "icon": "/textures/item/custom/magic_system/orb/ice.png"
  },
  {
    "key": "storm",
    "langKey": "storm",
    "name": "風暴魔力水晶",
    "enName": "Storm Mana Crystal",
    "isNamed": true,
    "count": 1,
    "elements": [
      "storm"
    ],
    "icon": "/textures/item/custom/magic_system/orb/storm.png"
  },
  {
    "key": "thunder",
    "langKey": "thunder",
    "name": "雷暴魔力水晶",
    "enName": "Thunder Mana Crystal",
    "isNamed": true,
    "count": 1,
    "elements": [
      "thunder"
    ],
    "icon": "/textures/item/custom/magic_system/orb/thunder.png"
  },
  {
    "key": "earth",
    "langKey": "earth",
    "name": "土石魔力水晶",
    "enName": "Earth Mana Crystal",
    "isNamed": true,
    "count": 1,
    "elements": [
      "earth"
    ],
    "icon": "/textures/item/custom/magic_system/orb/earth.png"
  },
  {
    "key": "void",
    "langKey": "void",
    "name": "虛空魔力水晶",
    "enName": "Void Mana Crystal",
    "isNamed": true,
    "count": 1,
    "elements": [
      "void"
    ],
    "icon": "/textures/item/custom/magic_system/orb/void.png"
  },
  {
    "key": "fire_ice",
    "langKey": "fire_ice",
    "name": "霜燄魔力水晶",
    "enName": "Frostflame Mana Crystal",
    "isNamed": true,
    "count": 2,
    "elements": [
      "fire",
      "ice"
    ],
    "icon": "/textures/item/custom/magic_system/orb/fire_ice.png"
  },
  {
    "key": "fire_storm",
    "langKey": "fire_storm",
    "name": "燎風魔力水晶",
    "enName": "Blazewind Mana Crystal",
    "isNamed": true,
    "count": 2,
    "elements": [
      "fire",
      "storm"
    ],
    "icon": "/textures/item/custom/magic_system/orb/fire_storm.png"
  },
  {
    "key": "fire_thunder",
    "langKey": "fire_thunder",
    "name": "熾雷魔力水晶",
    "enName": "Blazebolt Mana Crystal",
    "isNamed": true,
    "count": 2,
    "elements": [
      "fire",
      "thunder"
    ],
    "icon": "/textures/item/custom/magic_system/orb/fire_thunder.png"
  },
  {
    "key": "fire_earth",
    "langKey": "fire_earth",
    "name": "熔岩魔力水晶",
    "enName": "Magma Mana Crystal",
    "isNamed": true,
    "count": 2,
    "elements": [
      "fire",
      "earth"
    ],
    "icon": "/textures/item/custom/magic_system/orb/fire_earth.png"
  },
  {
    "key": "fire_void",
    "langKey": "fire_void",
    "name": "冥火魔力水晶",
    "enName": "Darkflame Mana Crystal",
    "isNamed": true,
    "count": 2,
    "elements": [
      "fire",
      "void"
    ],
    "icon": "/textures/item/custom/magic_system/orb/fire_void.png"
  },
  {
    "key": "ice_storm",
    "langKey": "ice_storm",
    "name": "雪嵐魔力水晶",
    "enName": "Snowgale Mana Crystal",
    "isNamed": true,
    "count": 2,
    "elements": [
      "ice",
      "storm"
    ],
    "icon": "/textures/item/custom/magic_system/orb/ice_storm.png"
  },
  {
    "key": "ice_thunder",
    "langKey": "ice_thunder",
    "name": "霜雷魔力水晶",
    "enName": "Frostbolt Mana Crystal",
    "isNamed": true,
    "count": 2,
    "elements": [
      "ice",
      "thunder"
    ],
    "icon": "/textures/item/custom/magic_system/orb/ice_thunder.png"
  },
  {
    "key": "ice_earth",
    "langKey": "ice_earth",
    "name": "凍土魔力水晶",
    "enName": "Permafrost Mana Crystal",
    "isNamed": true,
    "count": 2,
    "elements": [
      "ice",
      "earth"
    ],
    "icon": "/textures/item/custom/magic_system/orb/ice_earth.png"
  },
  {
    "key": "ice_void",
    "langKey": "ice_void",
    "name": "寒淵魔力水晶",
    "enName": "Frostvoid Mana Crystal",
    "isNamed": true,
    "count": 2,
    "elements": [
      "ice",
      "void"
    ],
    "icon": "/textures/item/custom/magic_system/orb/ice_void.png"
  },
  {
    "key": "storm_thunder",
    "langKey": "storm_thunder",
    "name": "雷嵐魔力水晶",
    "enName": "Thundergale Mana Crystal",
    "isNamed": true,
    "count": 2,
    "elements": [
      "storm",
      "thunder"
    ],
    "icon": "/textures/item/custom/magic_system/orb/storm_thunder.png"
  },
  {
    "key": "storm_earth",
    "langKey": "storm_earth",
    "name": "砂塵魔力水晶",
    "enName": "Sandstorm Mana Crystal",
    "isNamed": true,
    "count": 2,
    "elements": [
      "storm",
      "earth"
    ],
    "icon": "/textures/item/custom/magic_system/orb/storm_earth.png"
  },
  {
    "key": "storm_void",
    "langKey": "storm_void",
    "name": "幽嵐魔力水晶",
    "enName": "Shadegale Mana Crystal",
    "isNamed": true,
    "count": 2,
    "elements": [
      "storm",
      "void"
    ],
    "icon": "/textures/item/custom/magic_system/orb/storm_void.png"
  },
  {
    "key": "thunder_earth",
    "langKey": "thunder_earth",
    "name": "磁石魔力水晶",
    "enName": "Lodestone Mana Crystal",
    "isNamed": true,
    "count": 2,
    "elements": [
      "thunder",
      "earth"
    ],
    "icon": "/textures/item/custom/magic_system/orb/thunder_earth.png"
  },
  {
    "key": "thunder_void",
    "langKey": "thunder_void",
    "name": "冥雷魔力水晶",
    "enName": "Darkbolt Mana Crystal",
    "isNamed": true,
    "count": 2,
    "elements": [
      "thunder",
      "void"
    ],
    "icon": "/textures/item/custom/magic_system/orb/thunder_void.png"
  },
  {
    "key": "earth_void",
    "langKey": "earth_void",
    "name": "星隕魔力水晶",
    "enName": "Starfall Mana Crystal",
    "isNamed": true,
    "count": 2,
    "elements": [
      "earth",
      "void"
    ],
    "icon": "/textures/item/custom/magic_system/orb/earth_void.png"
  },
  {
    "key": "fire_ice_storm",
    "langKey": "tri",
    "name": "三相魔力水晶",
    "enName": "Triune Mana Crystal",
    "isNamed": false,
    "count": 3,
    "elements": [
      "fire",
      "ice",
      "storm"
    ],
    "icon": "/textures/item/custom/magic_system/orb/fire_ice_storm.png"
  },
  {
    "key": "fire_ice_thunder",
    "langKey": "tri",
    "name": "三相魔力水晶",
    "enName": "Triune Mana Crystal",
    "isNamed": false,
    "count": 3,
    "elements": [
      "fire",
      "ice",
      "thunder"
    ],
    "icon": "/textures/item/custom/magic_system/orb/fire_ice_thunder.png"
  },
  {
    "key": "fire_ice_earth",
    "langKey": "tri",
    "name": "三相魔力水晶",
    "enName": "Triune Mana Crystal",
    "isNamed": false,
    "count": 3,
    "elements": [
      "fire",
      "ice",
      "earth"
    ],
    "icon": "/textures/item/custom/magic_system/orb/fire_ice_earth.png"
  },
  {
    "key": "fire_ice_void",
    "langKey": "tri",
    "name": "三相魔力水晶",
    "enName": "Triune Mana Crystal",
    "isNamed": false,
    "count": 3,
    "elements": [
      "fire",
      "ice",
      "void"
    ],
    "icon": "/textures/item/custom/magic_system/orb/fire_ice_void.png"
  },
  {
    "key": "fire_storm_thunder",
    "langKey": "tri",
    "name": "三相魔力水晶",
    "enName": "Triune Mana Crystal",
    "isNamed": false,
    "count": 3,
    "elements": [
      "fire",
      "storm",
      "thunder"
    ],
    "icon": "/textures/item/custom/magic_system/orb/fire_storm_thunder.png"
  },
  {
    "key": "fire_storm_earth",
    "langKey": "tri",
    "name": "三相魔力水晶",
    "enName": "Triune Mana Crystal",
    "isNamed": false,
    "count": 3,
    "elements": [
      "fire",
      "storm",
      "earth"
    ],
    "icon": "/textures/item/custom/magic_system/orb/fire_storm_earth.png"
  },
  {
    "key": "fire_storm_void",
    "langKey": "tri",
    "name": "三相魔力水晶",
    "enName": "Triune Mana Crystal",
    "isNamed": false,
    "count": 3,
    "elements": [
      "fire",
      "storm",
      "void"
    ],
    "icon": "/textures/item/custom/magic_system/orb/fire_storm_void.png"
  },
  {
    "key": "fire_thunder_earth",
    "langKey": "tri",
    "name": "三相魔力水晶",
    "enName": "Triune Mana Crystal",
    "isNamed": false,
    "count": 3,
    "elements": [
      "fire",
      "thunder",
      "earth"
    ],
    "icon": "/textures/item/custom/magic_system/orb/fire_thunder_earth.png"
  },
  {
    "key": "fire_thunder_void",
    "langKey": "tri",
    "name": "三相魔力水晶",
    "enName": "Triune Mana Crystal",
    "isNamed": false,
    "count": 3,
    "elements": [
      "fire",
      "thunder",
      "void"
    ],
    "icon": "/textures/item/custom/magic_system/orb/fire_thunder_void.png"
  },
  {
    "key": "fire_earth_void",
    "langKey": "tri",
    "name": "三相魔力水晶",
    "enName": "Triune Mana Crystal",
    "isNamed": false,
    "count": 3,
    "elements": [
      "fire",
      "earth",
      "void"
    ],
    "icon": "/textures/item/custom/magic_system/orb/fire_earth_void.png"
  },
  {
    "key": "ice_storm_thunder",
    "langKey": "tri",
    "name": "三相魔力水晶",
    "enName": "Triune Mana Crystal",
    "isNamed": false,
    "count": 3,
    "elements": [
      "ice",
      "storm",
      "thunder"
    ],
    "icon": "/textures/item/custom/magic_system/orb/ice_storm_thunder.png"
  },
  {
    "key": "ice_storm_earth",
    "langKey": "tri",
    "name": "三相魔力水晶",
    "enName": "Triune Mana Crystal",
    "isNamed": false,
    "count": 3,
    "elements": [
      "ice",
      "storm",
      "earth"
    ],
    "icon": "/textures/item/custom/magic_system/orb/ice_storm_earth.png"
  },
  {
    "key": "ice_storm_void",
    "langKey": "tri",
    "name": "三相魔力水晶",
    "enName": "Triune Mana Crystal",
    "isNamed": false,
    "count": 3,
    "elements": [
      "ice",
      "storm",
      "void"
    ],
    "icon": "/textures/item/custom/magic_system/orb/ice_storm_void.png"
  },
  {
    "key": "ice_thunder_earth",
    "langKey": "tri",
    "name": "三相魔力水晶",
    "enName": "Triune Mana Crystal",
    "isNamed": false,
    "count": 3,
    "elements": [
      "ice",
      "thunder",
      "earth"
    ],
    "icon": "/textures/item/custom/magic_system/orb/ice_thunder_earth.png"
  },
  {
    "key": "ice_thunder_void",
    "langKey": "tri",
    "name": "三相魔力水晶",
    "enName": "Triune Mana Crystal",
    "isNamed": false,
    "count": 3,
    "elements": [
      "ice",
      "thunder",
      "void"
    ],
    "icon": "/textures/item/custom/magic_system/orb/ice_thunder_void.png"
  },
  {
    "key": "ice_earth_void",
    "langKey": "tri",
    "name": "三相魔力水晶",
    "enName": "Triune Mana Crystal",
    "isNamed": false,
    "count": 3,
    "elements": [
      "ice",
      "earth",
      "void"
    ],
    "icon": "/textures/item/custom/magic_system/orb/ice_earth_void.png"
  },
  {
    "key": "storm_thunder_earth",
    "langKey": "tri",
    "name": "三相魔力水晶",
    "enName": "Triune Mana Crystal",
    "isNamed": false,
    "count": 3,
    "elements": [
      "storm",
      "thunder",
      "earth"
    ],
    "icon": "/textures/item/custom/magic_system/orb/storm_thunder_earth.png"
  },
  {
    "key": "storm_thunder_void",
    "langKey": "tri",
    "name": "三相魔力水晶",
    "enName": "Triune Mana Crystal",
    "isNamed": false,
    "count": 3,
    "elements": [
      "storm",
      "thunder",
      "void"
    ],
    "icon": "/textures/item/custom/magic_system/orb/storm_thunder_void.png"
  },
  {
    "key": "storm_earth_void",
    "langKey": "tri",
    "name": "三相魔力水晶",
    "enName": "Triune Mana Crystal",
    "isNamed": false,
    "count": 3,
    "elements": [
      "storm",
      "earth",
      "void"
    ],
    "icon": "/textures/item/custom/magic_system/orb/storm_earth_void.png"
  },
  {
    "key": "thunder_earth_void",
    "langKey": "tri",
    "name": "三相魔力水晶",
    "enName": "Triune Mana Crystal",
    "isNamed": false,
    "count": 3,
    "elements": [
      "thunder",
      "earth",
      "void"
    ],
    "icon": "/textures/item/custom/magic_system/orb/thunder_earth_void.png"
  },
  {
    "key": "fire_ice_storm_thunder",
    "langKey": "quad",
    "name": "四象魔力水晶",
    "enName": "Tetrad Mana Crystal",
    "isNamed": false,
    "count": 4,
    "elements": [
      "fire",
      "ice",
      "storm",
      "thunder"
    ],
    "icon": "/textures/item/custom/magic_system/orb/fire_ice_storm_thunder.png"
  },
  {
    "key": "fire_ice_storm_earth",
    "langKey": "quad",
    "name": "四象魔力水晶",
    "enName": "Tetrad Mana Crystal",
    "isNamed": false,
    "count": 4,
    "elements": [
      "fire",
      "ice",
      "storm",
      "earth"
    ],
    "icon": "/textures/item/custom/magic_system/orb/fire_ice_storm_earth.png"
  },
  {
    "key": "fire_ice_storm_void",
    "langKey": "quad",
    "name": "四象魔力水晶",
    "enName": "Tetrad Mana Crystal",
    "isNamed": false,
    "count": 4,
    "elements": [
      "fire",
      "ice",
      "storm",
      "void"
    ],
    "icon": "/textures/item/custom/magic_system/orb/fire_ice_storm_void.png"
  },
  {
    "key": "fire_ice_thunder_earth",
    "langKey": "quad",
    "name": "四象魔力水晶",
    "enName": "Tetrad Mana Crystal",
    "isNamed": false,
    "count": 4,
    "elements": [
      "fire",
      "ice",
      "thunder",
      "earth"
    ],
    "icon": "/textures/item/custom/magic_system/orb/fire_ice_thunder_earth.png"
  },
  {
    "key": "fire_ice_thunder_void",
    "langKey": "quad",
    "name": "四象魔力水晶",
    "enName": "Tetrad Mana Crystal",
    "isNamed": false,
    "count": 4,
    "elements": [
      "fire",
      "ice",
      "thunder",
      "void"
    ],
    "icon": "/textures/item/custom/magic_system/orb/fire_ice_thunder_void.png"
  },
  {
    "key": "fire_ice_earth_void",
    "langKey": "quad",
    "name": "四象魔力水晶",
    "enName": "Tetrad Mana Crystal",
    "isNamed": false,
    "count": 4,
    "elements": [
      "fire",
      "ice",
      "earth",
      "void"
    ],
    "icon": "/textures/item/custom/magic_system/orb/fire_ice_earth_void.png"
  },
  {
    "key": "fire_storm_thunder_earth",
    "langKey": "quad",
    "name": "四象魔力水晶",
    "enName": "Tetrad Mana Crystal",
    "isNamed": false,
    "count": 4,
    "elements": [
      "fire",
      "storm",
      "thunder",
      "earth"
    ],
    "icon": "/textures/item/custom/magic_system/orb/fire_storm_thunder_earth.png"
  },
  {
    "key": "fire_storm_thunder_void",
    "langKey": "quad",
    "name": "四象魔力水晶",
    "enName": "Tetrad Mana Crystal",
    "isNamed": false,
    "count": 4,
    "elements": [
      "fire",
      "storm",
      "thunder",
      "void"
    ],
    "icon": "/textures/item/custom/magic_system/orb/fire_storm_thunder_void.png"
  },
  {
    "key": "fire_storm_earth_void",
    "langKey": "quad",
    "name": "四象魔力水晶",
    "enName": "Tetrad Mana Crystal",
    "isNamed": false,
    "count": 4,
    "elements": [
      "fire",
      "storm",
      "earth",
      "void"
    ],
    "icon": "/textures/item/custom/magic_system/orb/fire_storm_earth_void.png"
  },
  {
    "key": "fire_thunder_earth_void",
    "langKey": "quad",
    "name": "四象魔力水晶",
    "enName": "Tetrad Mana Crystal",
    "isNamed": false,
    "count": 4,
    "elements": [
      "fire",
      "thunder",
      "earth",
      "void"
    ],
    "icon": "/textures/item/custom/magic_system/orb/fire_thunder_earth_void.png"
  },
  {
    "key": "ice_storm_thunder_earth",
    "langKey": "quad",
    "name": "四象魔力水晶",
    "enName": "Tetrad Mana Crystal",
    "isNamed": false,
    "count": 4,
    "elements": [
      "ice",
      "storm",
      "thunder",
      "earth"
    ],
    "icon": "/textures/item/custom/magic_system/orb/ice_storm_thunder_earth.png"
  },
  {
    "key": "ice_storm_thunder_void",
    "langKey": "quad",
    "name": "四象魔力水晶",
    "enName": "Tetrad Mana Crystal",
    "isNamed": false,
    "count": 4,
    "elements": [
      "ice",
      "storm",
      "thunder",
      "void"
    ],
    "icon": "/textures/item/custom/magic_system/orb/ice_storm_thunder_void.png"
  },
  {
    "key": "ice_storm_earth_void",
    "langKey": "quad",
    "name": "四象魔力水晶",
    "enName": "Tetrad Mana Crystal",
    "isNamed": false,
    "count": 4,
    "elements": [
      "ice",
      "storm",
      "earth",
      "void"
    ],
    "icon": "/textures/item/custom/magic_system/orb/ice_storm_earth_void.png"
  },
  {
    "key": "ice_thunder_earth_void",
    "langKey": "quad",
    "name": "四象魔力水晶",
    "enName": "Tetrad Mana Crystal",
    "isNamed": false,
    "count": 4,
    "elements": [
      "ice",
      "thunder",
      "earth",
      "void"
    ],
    "icon": "/textures/item/custom/magic_system/orb/ice_thunder_earth_void.png"
  },
  {
    "key": "storm_thunder_earth_void",
    "langKey": "quad",
    "name": "四象魔力水晶",
    "enName": "Tetrad Mana Crystal",
    "isNamed": false,
    "count": 4,
    "elements": [
      "storm",
      "thunder",
      "earth",
      "void"
    ],
    "icon": "/textures/item/custom/magic_system/orb/storm_thunder_earth_void.png"
  },
  {
    "key": "fire_ice_storm_thunder_earth",
    "langKey": "penta",
    "name": "五曜魔力水晶",
    "enName": "Pentad Mana Crystal",
    "isNamed": false,
    "count": 5,
    "elements": [
      "fire",
      "ice",
      "storm",
      "thunder",
      "earth"
    ],
    "icon": "/textures/item/custom/magic_system/orb/fire_ice_storm_thunder_earth.png"
  },
  {
    "key": "fire_ice_storm_thunder_void",
    "langKey": "penta",
    "name": "五曜魔力水晶",
    "enName": "Pentad Mana Crystal",
    "isNamed": false,
    "count": 5,
    "elements": [
      "fire",
      "ice",
      "storm",
      "thunder",
      "void"
    ],
    "icon": "/textures/item/custom/magic_system/orb/fire_ice_storm_thunder_void.png"
  },
  {
    "key": "fire_ice_storm_earth_void",
    "langKey": "penta",
    "name": "五曜魔力水晶",
    "enName": "Pentad Mana Crystal",
    "isNamed": false,
    "count": 5,
    "elements": [
      "fire",
      "ice",
      "storm",
      "earth",
      "void"
    ],
    "icon": "/textures/item/custom/magic_system/orb/fire_ice_storm_earth_void.png"
  },
  {
    "key": "fire_ice_thunder_earth_void",
    "langKey": "penta",
    "name": "五曜魔力水晶",
    "enName": "Pentad Mana Crystal",
    "isNamed": false,
    "count": 5,
    "elements": [
      "fire",
      "ice",
      "thunder",
      "earth",
      "void"
    ],
    "icon": "/textures/item/custom/magic_system/orb/fire_ice_thunder_earth_void.png"
  },
  {
    "key": "fire_storm_thunder_earth_void",
    "langKey": "penta",
    "name": "五曜魔力水晶",
    "enName": "Pentad Mana Crystal",
    "isNamed": false,
    "count": 5,
    "elements": [
      "fire",
      "storm",
      "thunder",
      "earth",
      "void"
    ],
    "icon": "/textures/item/custom/magic_system/orb/fire_storm_thunder_earth_void.png"
  },
  {
    "key": "ice_storm_thunder_earth_void",
    "langKey": "penta",
    "name": "五曜魔力水晶",
    "enName": "Pentad Mana Crystal",
    "isNamed": false,
    "count": 5,
    "elements": [
      "ice",
      "storm",
      "thunder",
      "earth",
      "void"
    ],
    "icon": "/textures/item/custom/magic_system/orb/ice_storm_thunder_earth_void.png"
  },
  {
    "key": "fire_ice_storm_thunder_earth_void",
    "langKey": "omni",
    "name": "全能魔力水晶",
    "enName": "Omni Mana Crystal",
    "isNamed": false,
    "count": 6,
    "elements": [
      "fire",
      "ice",
      "storm",
      "thunder",
      "earth",
      "void"
    ],
    "icon": "/textures/item/custom/magic_system/orb/fire_ice_storm_thunder_earth_void.png"
  }
]
