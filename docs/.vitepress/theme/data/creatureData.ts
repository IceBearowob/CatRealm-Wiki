import type { FieldGuideItem } from './types'

type CreatureCategory = 'vanilla' | 'labyrinth' | 'nekodragon' | 'fishing'
type FishingSeason = '春' | '夏' | '秋' | '冬'
type LabyrinthTier = 'common' | 'rare' | 'legendary' | 'mythic'
type CreatureSeed =
  | readonly [category: 'vanilla', key: string, rawName: string]
  | readonly [category: 'nekodragon', key: string, rawName: string]
  | readonly [category: 'fishing', key: string, rawName: string, season?: FishingSeason]
  | readonly [category: 'labyrinth', key: string, rawName: string, zone: string, tier: LabyrinthTier, shiny?: boolean]

const LABYRINTH_USAGE = '用捕捉瓶裝起來、成功撤離後，可以放在自己的領地當裝飾'
const LABYRINTH_SHINY_NOTE = '異色版比一般的少見得多'
const NEKODRAGON_SOURCE = '龍蛋孵化機'
const FISHING_SOURCE = '悠閒釣魚'
const FISHING_USAGE = '抓到後可以放進有權限的領地養，或烤來吃'

function createCreatureItem(seed: CreatureSeed): FieldGuideItem {
  if (seed[0] === 'vanilla') {
    const [, key, rawName] = seed
    return {
      id: key,
      name: `&f${rawName}`,
      rawName,
      lore: '',
      icon: `/textures/item/${key}_spawn_egg.png`,
      category: 'vanilla'
    }
  }
  if (seed[0] === 'labyrinth') {
    const [, key, baseName, zone, tier, shiny] = seed
    const rawName = shiny ? `異色${baseName}` : baseName
    const source = `迷宮遠征的${zone}`
    const lore = shiny
      ? `&f${LABYRINTH_USAGE}\n&7出沒：${source}\n&7${LABYRINTH_SHINY_NOTE}`
      : `&f${LABYRINTH_USAGE}\n&7出沒：${source}`
    return {
      id: shiny ? `labyrinth_${key}_shiny` : `labyrinth_${key}`,
      name: `&f${rawName}`,
      rawName,
      lore,
      icon: `/textures/item/custom/infinite_labyrinth/bottle/${key}${shiny ? '_shiny' : ''}.png`,
      category: 'labyrinth',
      source
    }
  }
  if (seed[0] === 'nekodragon') {
    const [, key, rawName] = seed
    return {
      id: `nekodragon_${key}`,
      name: `&f${rawName}`,
      rawName,
      lore: `&7取得：${NEKODRAGON_SOURCE}`,
      icon: `/textures/item/custom/nekodragon/spawn_egg_${key}.png`,
      category: 'nekodragon',
      source: NEKODRAGON_SOURCE
    }
  }
  const [, key, rawName, season] = seed
  const source = season ? `${FISHING_SOURCE}・${season}` : FISHING_SOURCE
  return {
    id: `fishing_${key}`,
    name: `&f${rawName}`,
    rawName,
    lore: `&f${FISHING_USAGE}\n&7出沒：${source}`,
    icon: `/textures/item/custom/leisure_fishing/${key}.png`,
    category: 'fishing',
    source
  }
}

function paginateItems<T>(items: T[], pageSize = 45): T[][] {
  const pages: T[][] = []
  for (let i = 0; i < items.length; i += pageSize) {
    pages.push(items.slice(i, i + pageSize))
  }
  return pages
}

type LabyrinthSpeciesSeed = readonly [key: string, rawName: string, zone: string, tier: LabyrinthTier]

const LABYRINTH_SPECIES_SEEDS: readonly LabyrinthSpeciesSeed[] = [
  // 藏書迷廊
  ['lantern_bat', '燈籠蝠', '藏書迷廊', 'common'],
  ['pebble_armadillo', '碎石犰狳', '藏書迷廊', 'common'],
  ['ash_rabbit', '灰燼兔', '藏書迷廊', 'common'],
  ['crystal_cat', '水晶貓', '藏書迷廊', 'rare'],
  // 根脈洞窟
  ['moss_frog', '苔光蛙', '根脈洞窟', 'common'],
  ['leafwing_parrot', '葉羽鸚鵡', '根脈洞窟', 'common'],
  ['mushling_calf', '菇菇小牛', '根脈洞窟', 'rare'],
  ['ruin_cat', '遺跡貓', '根脈洞窟', 'rare'],
  // 齒輪機關
  ['lichen_fox', '螢蘚狐', '齒輪機關', 'common'],
  ['copper_armadillo', '銅鏽犰狳', '齒輪機關', 'rare'],
  ['gem_frog', '寶石蛙', '齒輪機關', 'rare'],
  ['goldvein_rabbit', '金脈兔', '齒輪機關', 'legendary'],
  // 迴響墓穴
  ['sculk_frog', '伏聆蛙', '迴響墓穴', 'rare'],
  ['echo_bat', '迴響蝠', '迴響墓穴', 'rare'],
  ['hush_allay', '靜默悅靈', '迴響墓穴', 'legendary'],
  // 熔爐深處
  ['ember_rabbit', '餘燼兔', '熔爐深處', 'rare'],
  ['cozy_strider', '暖爐熾足獸', '熔爐深處', 'legendary'],
  ['flamewing_parrot', '火羽鸚鵡', '熔爐深處', 'legendary'],
  // 星海迴廊
  ['void_allay', '虛空悅靈', '星海迴廊', 'legendary'],
  ['stardust_fox', '星塵狐', '星海迴廊', 'legendary'],
  ['tiny_happy_ghast', '迷你快樂幽靈', '星海迴廊', 'mythic'],
  // 無光之境
  ['shade_cat', '影子貓', '無光之境', 'legendary'],
  ['dream_panda', '夢遊貓熊', '無光之境', 'mythic'],
  ['ancient_snifflet', '遠古小嗅探獸', '無光之境', 'mythic']
]

const labyrinthCreatureSeeds: CreatureSeed[] = LABYRINTH_SPECIES_SEEDS.flatMap(
  ([key, rawName, zone, tier]) => [
    ['labyrinth', key, rawName, zone, tier, false] as const,
    ['labyrinth', key, rawName, zone, tier, true] as const
  ]
)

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
  ['vanilla', 'frostbite', '凍屍'],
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
  ...labyrinthCreatureSeeds,
  ['nekodragon', 'fire', '火焰龍'],
  ['nekodragon', 'ice', '冰凍龍'],
  ['nekodragon', 'storm', '風暴龍']
]

const creaturePage3Seeds: CreatureSeed[] = [
  ['nekodragon', 'thunder', '雷暴龍'],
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
  ['fishing', 'sea_cucumber', '海參', '冬'],
  ['fishing', 'sea_hare', '海兔', '春'],
  ['fishing', 'sea_anemone', '海葵'],
  ['fishing', 'barnacle', '藤壺'],
  ['fishing', 'cowrie', '寶螺'],
  ['fishing', 'sand_dollar', '沙錢'],
  ['fishing', 'horseshoe_crab', '鱟', '夏'],
  ['fishing', 'mudskipper', '彈塗魚'],
  ['fishing', 'brittle_star', '陽燧足'],
  ['fishing', 'pistol_shrimp', '槍蝦'],
  ['fishing', 'coconut_crab', '椰子蟹'],
  ['fishing', 'cuttlefish', '花枝', '春'],
  ['fishing', 'mantis_shrimp', '蝦蛄', '秋'],
  ['fishing', 'boxfish', '箱魨'],
  ['fishing', 'grouper', '石斑魚'],
  ['fishing', 'lionfish', '獅子魚'],
  ['fishing', 'stonefish', '石頭魚'],
  ['fishing', 'moray_eel', '海鱔'],
  ['fishing', 'garden_eel', '花園鰻'],
  ['fishing', 'stingray', '魟魚'],
  ['fishing', 'flounder', '比目魚', '秋'],
  ['fishing', 'nudibranch', '海蛞蝓', '春'],
  ['fishing', 'sea_krait', '青斑海蛇'],
  ['fishing', 'milkfish', '虱目魚', '夏'],
  ['fishing', 'scallop', '扇貝', '秋'],
  ['fishing', 'mahi_mahi', '鬼頭刀', '夏'],
  ['fishing', 'tuna', '鮪魚'],
  ['fishing', 'sailfish', '旗魚', '秋'],
  ['fishing', 'flying_fish', '飛魚', '春'],
  ['fishing', 'sunfish', '翻車魚', '春']
]

const creaturePage4Seeds: CreatureSeed[] = [
  ['fishing', 'manta_ray', '鬼蝠魟'],
  ['fishing', 'sardine', '沙丁魚'],
  ['fishing', 'whale_shark', '鯨鯊'],
  ['fishing', 'hairtail', '白帶魚', '秋'],
  ['fishing', 'man_o_war', '僧帽水母', '夏'],
  ['fishing', 'blue_dragon', '藍龍海蛞蝓', '夏'],
  ['fishing', 'anglerfish', '鮟鱇魚', '冬'],
  ['fishing', 'oarfish', '皇帶魚', '冬'],
  ['fishing', 'giant_isopod', '大王具足蟲'],
  ['fishing', 'spider_crab', '高腳蟹', '冬'],
  ['fishing', 'king_crab', '帝王蟹', '冬'],
  ['fishing', 'dumbo_octopus', '小飛象章魚'],
  ['fishing', 'vampire_squid', '吸血鬼魷魚'],
  ['fishing', 'coelacanth', '腔棘魚'],
  ['fishing', 'lanternfish', '燈籠魚'],
  ['fishing', 'tube_worm', '管蟲'],
  ['fishing', 'comb_jelly', '櫛水母'],
  ['fishing', 'viperfish', '蝰魚'],
  ['fishing', 'barreleye', '桶眼魚'],
  ['fishing', 'oyster', '牡蠣'],
  ['fishing', 'abalone', '鮑魚'],
  ['fishing', 'chiton', '石鱉'],
  ['fishing', 'razor_clam', '竹蟶'],
  ['fishing', 'fiddler_crab', '招潮蟹'],
  ['fishing', 'soldier_crab', '和尚蟹'],
  ['fishing', 'sea_squirt', '海鞘'],
  ['fishing', 'marine_iguana', '海鬣蜥'],
  ['fishing', 'leafy_seadragon', '葉海龍'],
  ['fishing', 'trumpetfish', '喇叭魚'],
  ['fishing', 'humphead_wrasse', '拿破崙魚'],
  ['fishing', 'barracuda', '梭魚'],
  ['fishing', 'eel_catfish', '鰻鯰'],
  ['fishing', 'giant_clam', '硨磲貝'],
  ['fishing', 'cone_snail', '芋螺'],
  ['fishing', 'triton', '法螺'],
  ['fishing', 'slipper_lobster', '蟬蝦'],
  ['fishing', 'sawfish', '鋸鰩'],
  ['fishing', 'batfish', '紅唇蝙蝠魚'],
  ['fishing', 'mullet', '烏魚'],
  ['fishing', 'electric_ray', '電鰩'],
  ['fishing', 'frog_crab', '旭蟹'],
  ['fishing', 'sea_pen', '海鰓'],
  ['fishing', 'hammerhead', '雙髻鯊'],
  ['fishing', 'thresher_shark', '長尾鯊'],
  ['fishing', 'pomfret', '白鯧']
]

const creaturePage5Seeds: CreatureSeed[] = [
  ['fishing', 'saury', '秋刀魚'],
  ['fishing', 'remora', '鮣魚'],
  ['fishing', 'sea_angel', '海天使'],
  ['fishing', 'velella', '帆水母'],
  ['fishing', 'opah', '月魚'],
  ['fishing', 'goblin_shark', '哥布林鯊'],
  ['fishing', 'chimaera', '銀鮫'],
  ['fishing', 'blobfish', '水滴魚'],
  ['fishing', 'hatchetfish', '銀斧魚'],
  ['fishing', 'gulper_eel', '寬咽魚'],
  ['fishing', 'tripod_fish', '三腳架魚'],
  ['fishing', 'sea_lily', '海百合'],
  ['fishing', 'yeti_crab', '雪人蟹'],
  ['fishing', 'scaly_foot_snail', '鱗角腹足蝸牛'],
  ['fishing', 'sea_pig', '海豬'],
  ['fishing', 'alfonsino', '金目鯛'],
  ['fishing', 'hagfish', '盲鰻'],
  ['fishing', 'goose_barnacle', '鵝頸藤壺'],
  ['fishing', 'mussel', '淡菜'],
  ['fishing', 'box_crab', '饅頭蟹'],
  ['fishing', 'swimming_crab', '梭子蟹', '秋'],
  ['fishing', 'boxer_crab', '拳擊蟹'],
  ['fishing', 'ghost_crab', '沙蟹'],
  ['fishing', 'blue_ringed_octopus', '藍環章魚'],
  ['fishing', 'coconut_octopus', '椰子章魚'],
  ['fishing', 'bobtail_squid', '短尾烏賊', '春'],
  ['fishing', 'harlequin_shrimp', '小丑蝦'],
  ['fishing', 'crown_of_thorns', '棘冠海星'],
  ['fishing', 'sea_apple', '海蘋果'],
  ['fishing', 'christmas_tree_worm', '聖誕樹蟲'],
  ['fishing', 'leaf_sheep', '葉羊'],
  ['fishing', 'murex', '骨螺'],
  ['fishing', 'frogfish', '躄魚'],
  ['fishing', 'mandarinfish', '麒麟魚'],
  ['fishing', 'sea_robin', '角魚'],
  ['fishing', 'filefish', '剝皮魚', '秋'],
  ['fishing', 'eel', '鰻魚', '冬'],
  ['fishing', 'wobbegong', '鬚鯊'],
  ['fishing', 'fried_egg_jelly', '蛋黃水母', '夏'],
  ['fishing', 'lions_mane', '獅鬃水母', '冬'],
  ['fishing', 'argonaut', '船蛸'],
  ['fishing', 'violet_snail', '紫螺', '夏'],
  ['fishing', 'sakura_shrimp', '櫻花蝦', '春'],
  ['fishing', 'megamouth_shark', '巨口鯊'],
  ['fishing', 'giant_squid', '大王魷魚'],
  ['fishing', 'piglet_squid', '小豬魷魚'],
  ['fishing', 'frilled_shark', '皺鰓鯊'],
  ['fishing', 'fangtooth', '尖牙魚'],
  ['fishing', 'sea_spider', '海蜘蛛'],
  ['fishing', 'flapjack_octopus', '煎餅章魚'],
  ['fishing', 'flytrap_anemone', '捕蠅草海葵'],
  ['fishing', 'trilobite', '三葉蟲'],
  ['fishing', 'anomalocaris', '奇蝦'],
  ['fishing', 'opabinia', '歐巴賓海蠍'],
  ['fishing', 'eurypterid', '板足鱟'],
  ['fishing', 'orthocone', '直角石'],
  ['fishing', 'dunkleosteus', '鄧氏魚']
]

const allCreatureItems: FieldGuideItem[] = [
  ...creaturePage1Seeds,
  ...creaturePage2Seeds,
  ...creaturePage3Seeds,
  ...creaturePage4Seeds,
  ...creaturePage5Seeds
].map(createCreatureItem)

export const creaturePages = paginateItems(allCreatureItems, 45)
export const [
  creaturePage1,
  creaturePage2,
  creaturePage3,
  creaturePage4,
  creaturePage5,
  creaturePage6,
  creaturePage7
] = creaturePages
