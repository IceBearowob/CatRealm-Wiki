import type { FieldGuideItem } from './types'

type CreatureCategory = 'vanilla' | 'nekodragon' | 'fishing'
type CreatureSeed = readonly [category: CreatureCategory, key: string, rawName: string]

const NEKODRAGON_SOURCE = '龍蛋孵化機'
const FISHING_SOURCE = '悠閒釣魚'
const FISHING_LORE = `&f抓到後可以放進有權限的領地養，或烤來吃\n&7出沒：${FISHING_SOURCE}`

function createCreatureItem([category, key, rawName]: CreatureSeed): FieldGuideItem {
  if (category === 'vanilla') {
    return {
      id: key,
      name: `&f${rawName}`,
      rawName,
      lore: '',
      icon: `/textures/item/${key}_spawn_egg.png`,
      category
    }
  }
  if (category === 'nekodragon') {
    return {
      id: `nekodragon_${key}`,
      name: `&f${rawName}`,
      rawName,
      lore: `&7取得：${NEKODRAGON_SOURCE}`,
      icon: `/textures/item/custom/nekodragon/spawn_egg_${key}.png`,
      category,
      source: NEKODRAGON_SOURCE
    }
  }
  return {
    id: `fishing_${key}`,
    name: `&f${rawName}`,
    rawName,
    lore: FISHING_LORE,
    icon: `/textures/item/custom/leisure_fishing/${key}.png`,
    category,
    source: FISHING_SOURCE
  }
}

const creaturePage1Seeds: CreatureSeed[] = [
  ['vanilla', 'chicken', '雞'],
  ['vanilla', 'cow', '牛'],
  ['vanilla', 'pig', '豬'],
  ['vanilla', 'sheep', '綿羊'],
  ['vanilla', 'camel', '駱駝'],
  ['vanilla', 'donkey', '驢子'],
  ['vanilla', 'horse', '馬'],
  ['vanilla', 'mule', '騾子'],
  ['vanilla', 'cat', '貓'],
  ['vanilla', 'parrot', '鸚鵡'],
  ['vanilla', 'wolf', '狼'],
  ['vanilla', 'armadillo', '犰狳'],
  ['vanilla', 'bat', '蝙蝠'],
  ['vanilla', 'bee', '蜜蜂'],
  ['vanilla', 'fox', '狐狸'],
  ['vanilla', 'goat', '山羊'],
  ['vanilla', 'llama', '駱馬'],
  ['vanilla', 'ocelot', '山貓'],
  ['vanilla', 'panda', '貓熊'],
  ['vanilla', 'polar_bear', '北極熊'],
  ['vanilla', 'rabbit', '兔子'],
  ['vanilla', 'axolotl', '六角恐龍'],
  ['vanilla', 'cod', '鱈魚'],
  ['vanilla', 'dolphin', '海豚'],
  ['vanilla', 'frog', '青蛙'],
  ['vanilla', 'glow_squid', '螢光魷魚'],
  ['vanilla', 'nautilus', '鸚鵡螺'],
  ['vanilla', 'pufferfish', '河豚'],
  ['vanilla', 'salmon', '鮭魚'],
  ['vanilla', 'squid', '魷魚'],
  ['vanilla', 'tadpole', '蝌蚪'],
  ['vanilla', 'tropical_fish', '熱帶魚'],
  ['vanilla', 'turtle', '海龜'],
  ['vanilla', 'allay', '悅靈'],
  ['vanilla', 'mooshroom', '哞菇'],
  ['vanilla', 'sniffer', '嗅探獸'],
  ['vanilla', 'sulfur_cube', '硫磺立方怪'],
  ['vanilla', 'copper_golem', '銅魔像'],
  ['vanilla', 'iron_golem', '鐵魔像'],
  ['vanilla', 'snow_golem', '雪人'],
  ['vanilla', 'trader_llama', '商駝'],
  ['vanilla', 'villager', '村民'],
  ['vanilla', 'wandering_trader', '流浪商人'],
  ['vanilla', 'bogged', '沼骸'],
  ['vanilla', 'camel_husk', '駱駝屍殼']
]

const creaturePage2Seeds: CreatureSeed[] = [
  ['vanilla', 'drowned', '沉屍'],
  ['vanilla', 'husk', '屍殼'],
  ['vanilla', 'parched', '枯骸'],
  ['vanilla', 'skeleton', '骷髏'],
  ['vanilla', 'skeleton_horse', '骷髏馬'],
  ['vanilla', 'stray', '流髑'],
  ['vanilla', 'zombie', '殭屍'],
  ['vanilla', 'zombie_horse', '殭屍馬'],
  ['vanilla', 'zombie_nautilus', '殭屍鸚鵡螺'],
  ['vanilla', 'zombie_villager', '殭屍村民'],
  ['vanilla', 'cave_spider', '洞穴蜘蛛'],
  ['vanilla', 'spider', '蜘蛛'],
  ['vanilla', 'breeze', '旋風使者'],
  ['vanilla', 'creaking', '嘎枝'],
  ['vanilla', 'creeper', '苦力怕'],
  ['vanilla', 'elder_guardian', '遠古深海守衛'],
  ['vanilla', 'guardian', '深海守衛'],
  ['vanilla', 'phantom', '夜魅'],
  ['vanilla', 'silverfish', '蠹魚'],
  ['vanilla', 'slime', '史萊姆'],
  ['vanilla', 'warden', '伏守者'],
  ['vanilla', 'witch', '女巫'],
  ['vanilla', 'evoker', '喚魔者'],
  ['vanilla', 'pillager', '掠奪者'],
  ['vanilla', 'ravager', '劫毀獸'],
  ['vanilla', 'vex', '惱鬼'],
  ['vanilla', 'vindicator', '衛道士'],
  ['vanilla', 'blaze', '烈焰使者'],
  ['vanilla', 'ghast', '地獄幽靈'],
  ['vanilla', 'happy_ghast', '快樂幽靈'],
  ['vanilla', 'hoglin', '豬布獸'],
  ['vanilla', 'magma_cube', '岩漿立方怪'],
  ['vanilla', 'piglin', '豬布林'],
  ['vanilla', 'piglin_brute', '豬布林蠻兵'],
  ['vanilla', 'strider', '熾足獸'],
  ['vanilla', 'wither_skeleton', '凋零骷髏'],
  ['vanilla', 'zoglin', '豬屍獸'],
  ['vanilla', 'zombified_piglin', '殭屍化豬布林'],
  ['vanilla', 'enderman', '終界使者'],
  ['vanilla', 'endermite', '終界蟎'],
  ['vanilla', 'shulker', '界伏蚌'],
  ['nekodragon', 'fire', '火焰龍'],
  ['nekodragon', 'ice', '冰凍龍'],
  ['nekodragon', 'storm', '風暴龍'],
  ['nekodragon', 'thunder', '雷暴龍']
]

const creaturePage3Seeds: CreatureSeed[] = [
  ['nekodragon', 'earth', '土石龍'],
  ['nekodragon', 'void', '虛空龍'],
  ['fishing', 'clam', '蛤蜊'],
  ['fishing', 'starfish', '海星'],
  ['fishing', 'crab', '螃蟹'],
  ['fishing', 'hermit_crab', '寄居蟹'],
  ['fishing', 'lobster', '龍蝦'],
  ['fishing', 'shrimp', '蝦'],
  ['fishing', 'seahorse', '海馬'],
  ['fishing', 'jellyfish', '水母'],
  ['fishing', 'squid', '魷魚'],
  ['fishing', 'octopus', '章魚'],
  ['fishing', 'shark', '鯊魚'],
  ['fishing', 'sea_urchin', '海膽'],
  ['fishing', 'sea_cucumber', '海參'],
  ['fishing', 'sea_hare', '海兔'],
  ['fishing', 'sea_anemone', '海葵'],
  ['fishing', 'barnacle', '藤壺'],
  ['fishing', 'cowrie', '寶螺'],
  ['fishing', 'sand_dollar', '沙錢'],
  ['fishing', 'horseshoe_crab', '鱟'],
  ['fishing', 'mudskipper', '彈塗魚'],
  ['fishing', 'brittle_star', '陽燧足'],
  ['fishing', 'pistol_shrimp', '槍蝦'],
  ['fishing', 'coconut_crab', '椰子蟹'],
  ['fishing', 'cuttlefish', '花枝'],
  ['fishing', 'mantis_shrimp', '蝦蛄'],
  ['fishing', 'boxfish', '箱魨'],
  ['fishing', 'grouper', '石斑魚'],
  ['fishing', 'lionfish', '獅子魚'],
  ['fishing', 'stonefish', '石頭魚'],
  ['fishing', 'moray_eel', '海鱔'],
  ['fishing', 'garden_eel', '花園鰻'],
  ['fishing', 'stingray', '魟魚'],
  ['fishing', 'flounder', '比目魚'],
  ['fishing', 'nudibranch', '海蛞蝓'],
  ['fishing', 'sea_krait', '青斑海蛇'],
  ['fishing', 'milkfish', '虱目魚'],
  ['fishing', 'scallop', '扇貝'],
  ['fishing', 'mahi_mahi', '鬼頭刀'],
  ['fishing', 'tuna', '鮪魚'],
  ['fishing', 'sailfish', '旗魚'],
  ['fishing', 'flying_fish', '飛魚'],
  ['fishing', 'sunfish', '翻車魚'],
  ['fishing', 'manta_ray', '鬼蝠魟']
]

const creaturePage4Seeds: CreatureSeed[] = [
  ['fishing', 'sardine', '沙丁魚'],
  ['fishing', 'whale_shark', '鯨鯊'],
  ['fishing', 'hairtail', '白帶魚'],
  ['fishing', 'man_o_war', '僧帽水母'],
  ['fishing', 'blue_dragon', '藍龍海蛞蝓'],
  ['fishing', 'anglerfish', '鮟鱇魚'],
  ['fishing', 'oarfish', '皇帶魚'],
  ['fishing', 'giant_isopod', '大王具足蟲'],
  ['fishing', 'spider_crab', '高腳蟹'],
  ['fishing', 'king_crab', '帝王蟹'],
  ['fishing', 'dumbo_octopus', '小飛象章魚'],
  ['fishing', 'vampire_squid', '吸血鬼魷魚'],
  ['fishing', 'coelacanth', '腔棘魚'],
  ['fishing', 'lanternfish', '燈籠魚'],
  ['fishing', 'tube_worm', '管蟲'],
  ['fishing', 'comb_jelly', '櫛水母'],
  ['fishing', 'viperfish', '蝰魚'],
  ['fishing', 'barreleye', '桶眼魚']
]

export const creaturePage1: FieldGuideItem[] = creaturePage1Seeds.map(createCreatureItem)
export const creaturePage2: FieldGuideItem[] = creaturePage2Seeds.map(createCreatureItem)
export const creaturePage3: FieldGuideItem[] = creaturePage3Seeds.map(createCreatureItem)
export const creaturePage4: FieldGuideItem[] = creaturePage4Seeds.map(createCreatureItem)
export const creaturePages = [creaturePage1, creaturePage2, creaturePage3, creaturePage4]
