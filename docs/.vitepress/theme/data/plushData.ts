import type { FieldGuideItem } from './types'

type PlushSeed = readonly [key: string, mobName: string]

const PLUSH_SOURCE = '鑽石抽獎'
const PLUSH_LORE = `&f戴在頭上或放進物品展示框當裝飾\n&7取得：${PLUSH_SOURCE}`

function createPlushItem([key, mobName]: PlushSeed): FieldGuideItem {
  const rawName = `${mobName}玩偶`
  return {
    id: `plush_${key}`,
    name: `&f${rawName}`,
    rawName,
    lore: PLUSH_LORE,
    icon: `/textures/item/plush/${key}.png`,
    category: 'plush',
    source: PLUSH_SOURCE
  }
}

const plushPage1Seeds: PlushSeed[] = [
  ['system_cat', '系統貓'],
  ['elder_guardian', '遠古深海守衛'],
  ['ender_dragon', '終界龍'],
  ['warden', '伏守者'],
  ['wither', '凋零怪'],
  ['allay', '悅靈'],
  ['breeze', '旋風使者'],
  ['copper_golem', '銅魔像'],
  ['creaking', '嘎枝'],
  ['endermite', '終界蟎'],
  ['evoker', '喚魔者'],
  ['happy_ghast', '快樂幽靈'],
  ['mooshroom', '哞菇'],
  ['panda', '貓熊'],
  ['piglin_brute', '豬布林蠻兵'],
  ['ravager', '劫毀獸'],
  ['shulker', '界伏蚌'],
  ['skeleton_horse', '骷髏馬'],
  ['sniffer', '嗅探獸'],
  ['wandering_trader', '流浪商人'],
  ['zombie_nautilus', '殭屍鸚鵡螺'],
  ['armadillo', '犰狳'],
  ['axolotl', '六角恐龍'],
  ['bat', '蝙蝠'],
  ['bee', '蜜蜂'],
  ['blaze', '烈焰使者'],
  ['bogged', '沼骸'],
  ['camel', '駱駝'],
  ['camel_husk', '駱駝屍殼'],
  ['cat', '貓'],
  ['cave_spider', '洞穴蜘蛛'],
  ['chicken', '雞'],
  ['cod', '鱈魚'],
  ['cow', '牛'],
  ['creeper', '苦力怕'],
  ['dolphin', '海豚'],
  ['donkey', '驢子'],
  ['drowned', '沉屍'],
  ['enderman', '終界使者'],
  ['fox', '狐狸'],
  ['frog', '青蛙'],
  ['frostbite', '凍屍'],
  ['ghast', '地獄幽靈'],
  ['glow_squid', '螢光魷魚'],
  ['goat', '山羊']
]

const plushPage2Seeds: PlushSeed[] = [
  ['guardian', '深海守衛'],
  ['hoglin', '豬布獸'],
  ['horse', '馬'],
  ['husk', '屍殼'],
  ['iron_golem', '鐵魔像'],
  ['llama', '駱馬'],
  ['magma_cube', '岩漿立方怪'],
  ['mule', '騾子'],
  ['nautilus', '鸚鵡螺'],
  ['ocelot', '山貓'],
  ['parched', '枯骸'],
  ['parrot', '鸚鵡'],
  ['phantom', '夜魅'],
  ['pig', '豬'],
  ['piglin', '豬布林'],
  ['pillager', '掠奪者'],
  ['polar_bear', '北極熊'],
  ['pufferfish', '河豚'],
  ['rabbit', '兔子'],
  ['salmon', '鮭魚'],
  ['sheep', '綿羊'],
  ['silverfish', '蠹魚'],
  ['skeleton', '骷髏'],
  ['slime', '史萊姆'],
  ['snow_golem', '雪人'],
  ['spider', '蜘蛛'],
  ['squid', '魷魚'],
  ['stray', '流髑'],
  ['strider', '熾足獸'],
  ['sulfur_cube', '硫磺立方怪'],
  ['tadpole', '蝌蚪'],
  ['trader_llama', '商駝'],
  ['tropical_fish', '熱帶魚'],
  ['turtle', '海龜'],
  ['vex', '惱鬼'],
  ['villager', '村民'],
  ['vindicator', '衛道士'],
  ['witch', '女巫'],
  ['wither_skeleton', '凋零骷髏'],
  ['wolf', '狼'],
  ['zoglin', '豬屍獸'],
  ['zombie', '殭屍'],
  ['zombie_horse', '殭屍馬'],
  ['zombie_villager', '殭屍村民'],
  ['zombified_piglin', '殭屍化豬布林']
]

export const plushPage1: FieldGuideItem[] = plushPage1Seeds.map(createPlushItem)
export const plushPage2: FieldGuideItem[] = plushPage2Seeds.map(createPlushItem)
export const plushPages = [plushPage1, plushPage2]
