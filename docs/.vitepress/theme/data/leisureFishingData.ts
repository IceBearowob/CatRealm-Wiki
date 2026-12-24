export type FishingMethod = 'hand' | 'net' | 'rod'
export type FishingZone = '小島陸地' | '潮間帶' | '淺海' | '外海水面' | '外海' | '深海'
export type FishingSeason = '春' | '夏' | '秋' | '冬'
export type FishingRarity = 'common' | 'uncommon' | 'rare' | 'ancient'

export interface FishingBite {
  range: string
  multiplier: number
  poison?: boolean
}

export interface FishingCreature {
  key: string
  name: string
  cookedName: string
  method: FishingMethod
  zone: FishingZone
  season?: FishingSeason
  rarity: FishingRarity
  bite?: FishingBite
  touchPoison: boolean
  electric: boolean
  stationary: boolean
  dryOut: '不會乾死' | '15 秒' | '1 分鐘'
  modelImage: string
  rawIcon: string
  cookedIcon: string
}

type FishingSeed = readonly [
  key: string,
  name: string,
  method: FishingMethod,
  zone: FishingZone,
  season?: FishingSeason
]

const LAND_NO_DRY_OUT = new Set(['coconut_crab', 'marine_iguana', 'ghost_crab'])

const ANCIENT_KEYS = new Set([
  'trilobite',
  'anomalocaris',
  'opabinia',
  'eurypterid',
  'orthocone',
  'dunkleosteus'
])

const RARE_KEYS = new Set([
  'sailfish',
  'sunfish',
  'manta_ray',
  'whale_shark',
  'oarfish',
  'king_crab',
  'dumbo_octopus',
  'coelacanth',
  'barreleye',
  'leafy_seadragon',
  'humphead_wrasse',
  'giant_clam',
  'sawfish',
  'opah',
  'goblin_shark',
  'lions_mane',
  'megamouth_shark',
  'giant_squid'
])

const UNCOMMON_KEYS = new Set([
  'shark',
  'hammerhead',
  'thresher_shark',
  'frilled_shark'
])

const BITE_MAP: Record<string, FishingBite> = {
  dunkleosteus: { range: '24 格內', multiplier: 4 },
  shark: { range: '24 格內', multiplier: 3 },
  goblin_shark: { range: '24 格內', multiplier: 3 },
  giant_squid: { range: '24 格內', multiplier: 3 },
  hammerhead: { range: '24 格內', multiplier: 3 },
  thresher_shark: { range: '24 格內', multiplier: 3 },
  moray_eel: { range: '12 格內', multiplier: 2 },
  barracuda: { range: '12 格內', multiplier: 2 },
  frilled_shark: { range: '12 格內', multiplier: 2 },
  sea_krait: { range: '12 格內', multiplier: 2, poison: true },
  eurypterid: { range: '海床近距', multiplier: 2 }
}

const TOUCH_POISON_KEYS = new Set([
  'stonefish',
  'man_o_war',
  'lionfish',
  'sea_urchin',
  'eel_catfish',
  'cone_snail',
  'chimaera',
  'blue_ringed_octopus',
  'crown_of_thorns',
  'lions_mane'
])

const ELECTRIC_KEYS = new Set(['electric_ray'])

const STATIONARY_KEYS = new Set([
  'clam',
  'sea_anemone',
  'barnacle',
  'garden_eel',
  'tube_worm',
  'oyster',
  'sea_squirt',
  'giant_clam',
  'sea_pen',
  'sea_lily',
  'goose_barnacle',
  'mussel',
  'christmas_tree_worm',
  'flytrap_anemone'
])

// 順序與 creatureData.ts 保持完全一致
const FISHING_SEEDS: readonly FishingSeed[] = [
  ['clam', '蛤蜊', 'hand', '潮間帶'],
  ['starfish', '海星', 'hand', '潮間帶'],
  ['crab', '螃蟹', 'net', '潮間帶'],
  ['hermit_crab', '寄居蟹', 'net', '潮間帶'],
  ['lobster', '龍蝦', 'net', '淺海'],
  ['shrimp', '蝦', 'rod', '淺海'],
  ['seahorse', '海馬', 'rod', '淺海'],
  ['jellyfish', '水母', 'rod', '淺海'],
  ['squid', '魷魚', 'rod', '外海'],
  ['octopus', '章魚', 'rod', '深海'],
  ['shark', '鯊魚', 'rod', '深海'],
  ['sea_urchin', '海膽', 'hand', '潮間帶'],
  ['sea_cucumber', '海參', 'hand', '潮間帶', '冬'],
  ['sea_hare', '海兔', 'hand', '潮間帶', '春'],
  ['sea_anemone', '海葵', 'hand', '潮間帶'],
  ['barnacle', '藤壺', 'hand', '潮間帶'],
  ['cowrie', '寶螺', 'hand', '潮間帶'],
  ['sand_dollar', '沙錢', 'hand', '潮間帶'],
  ['horseshoe_crab', '鱟', 'net', '潮間帶', '夏'],
  ['mudskipper', '彈塗魚', 'net', '潮間帶'],
  ['brittle_star', '陽燧足', 'net', '潮間帶'],
  ['pistol_shrimp', '槍蝦', 'net', '潮間帶'],
  ['coconut_crab', '椰子蟹', 'net', '小島陸地'],
  ['cuttlefish', '花枝', 'rod', '淺海', '春'],
  ['mantis_shrimp', '蝦蛄', 'net', '淺海', '秋'],
  ['boxfish', '箱魨', 'rod', '淺海'],
  ['grouper', '石斑魚', 'rod', '淺海'],
  ['lionfish', '獅子魚', 'rod', '淺海'],
  ['stonefish', '石頭魚', 'hand', '淺海'],
  ['moray_eel', '海鱔', 'rod', '淺海'],
  ['garden_eel', '花園鰻', 'net', '淺海'],
  ['stingray', '魟魚', 'rod', '淺海'],
  ['flounder', '比目魚', 'rod', '淺海', '秋'],
  ['nudibranch', '海蛞蝓', 'hand', '淺海', '春'],
  ['sea_krait', '青斑海蛇', 'rod', '淺海'],
  ['milkfish', '虱目魚', 'rod', '淺海', '夏'],
  ['scallop', '扇貝', 'net', '淺海', '秋'],
  ['mahi_mahi', '鬼頭刀', 'rod', '外海', '夏'],
  ['tuna', '鮪魚', 'rod', '外海'],
  ['sailfish', '旗魚', 'rod', '外海', '秋'],
  ['flying_fish', '飛魚', 'rod', '外海', '春'],
  ['sunfish', '翻車魚', 'rod', '外海', '春'],
  ['manta_ray', '鬼蝠魟', 'rod', '外海'],
  ['sardine', '沙丁魚', 'rod', '外海'],
  ['whale_shark', '鯨鯊', 'rod', '外海'],
  ['hairtail', '白帶魚', 'rod', '外海', '秋'],
  ['man_o_war', '僧帽水母', 'hand', '外海水面', '夏'],
  ['blue_dragon', '藍龍海蛞蝓', 'hand', '外海水面', '夏'],
  ['anglerfish', '鮟鱇魚', 'rod', '深海', '冬'],
  ['oarfish', '皇帶魚', 'rod', '深海', '冬'],
  ['giant_isopod', '大王具足蟲', 'net', '深海'],
  ['spider_crab', '高腳蟹', 'net', '深海', '冬'],
  ['king_crab', '帝王蟹', 'net', '深海', '冬'],
  ['dumbo_octopus', '小飛象章魚', 'rod', '深海'],
  ['vampire_squid', '吸血鬼魷魚', 'rod', '深海'],
  ['coelacanth', '腔棘魚', 'rod', '深海'],
  ['lanternfish', '燈籠魚', 'rod', '深海'],
  ['tube_worm', '管蟲', 'hand', '深海'],
  ['comb_jelly', '櫛水母', 'rod', '深海'],
  ['viperfish', '蝰魚', 'rod', '深海'],
  ['barreleye', '桶眼魚', 'rod', '深海'],
  ['oyster', '牡蠣', 'hand', '潮間帶'],
  ['abalone', '鮑魚', 'hand', '潮間帶'],
  ['chiton', '石鱉', 'hand', '潮間帶'],
  ['razor_clam', '竹蟶', 'hand', '潮間帶'],
  ['fiddler_crab', '招潮蟹', 'net', '潮間帶'],
  ['soldier_crab', '和尚蟹', 'net', '潮間帶'],
  ['sea_squirt', '海鞘', 'hand', '潮間帶'],
  ['marine_iguana', '海鬣蜥', 'net', '小島陸地'],
  ['leafy_seadragon', '葉海龍', 'rod', '淺海'],
  ['trumpetfish', '喇叭魚', 'rod', '淺海'],
  ['humphead_wrasse', '拿破崙魚', 'rod', '淺海'],
  ['barracuda', '梭魚', 'rod', '淺海'],
  ['eel_catfish', '鰻鯰', 'rod', '淺海'],
  ['giant_clam', '硨磲貝', 'hand', '淺海'],
  ['cone_snail', '芋螺', 'hand', '淺海'],
  ['triton', '法螺', 'hand', '淺海'],
  ['slipper_lobster', '蟬蝦', 'net', '淺海'],
  ['sawfish', '鋸鰩', 'rod', '淺海'],
  ['batfish', '紅唇蝙蝠魚', 'net', '淺海'],
  ['mullet', '烏魚', 'rod', '淺海'],
  ['electric_ray', '電鰩', 'rod', '淺海'],
  ['frog_crab', '旭蟹', 'net', '淺海'],
  ['sea_pen', '海鰓', 'hand', '淺海'],
  ['hammerhead', '雙髻鯊', 'rod', '外海'],
  ['thresher_shark', '長尾鯊', 'rod', '外海'],
  ['pomfret', '白鯧', 'rod', '外海'],
  ['saury', '秋刀魚', 'rod', '外海'],
  ['remora', '鮣魚', 'rod', '外海'],
  ['sea_angel', '海天使', 'rod', '外海'],
  ['velella', '帆水母', 'hand', '外海水面'],
  ['opah', '月魚', 'rod', '外海'],
  ['goblin_shark', '哥布林鯊', 'rod', '深海'],
  ['chimaera', '銀鮫', 'rod', '深海'],
  ['blobfish', '水滴魚', 'rod', '深海'],
  ['hatchetfish', '銀斧魚', 'rod', '深海'],
  ['gulper_eel', '寬咽魚', 'rod', '深海'],
  ['tripod_fish', '三腳架魚', 'net', '深海'],
  ['sea_lily', '海百合', 'hand', '深海'],
  ['yeti_crab', '雪人蟹', 'net', '深海'],
  ['scaly_foot_snail', '鱗角腹足蝸牛', 'hand', '深海'],
  ['sea_pig', '海豬', 'net', '深海'],
  ['alfonsino', '金目鯛', 'rod', '深海'],
  ['hagfish', '盲鰻', 'rod', '深海'],
  ['goose_barnacle', '鵝頸藤壺', 'hand', '潮間帶'],
  ['mussel', '淡菜', 'hand', '潮間帶'],
  ['box_crab', '饅頭蟹', 'net', '潮間帶'],
  ['swimming_crab', '梭子蟹', 'net', '潮間帶', '秋'],
  ['boxer_crab', '拳擊蟹', 'net', '潮間帶'],
  ['ghost_crab', '沙蟹', 'net', '小島陸地'],
  ['blue_ringed_octopus', '藍環章魚', 'rod', '淺海'],
  ['coconut_octopus', '椰子章魚', 'net', '淺海'],
  ['bobtail_squid', '短尾烏賊', 'rod', '淺海', '春'],
  ['harlequin_shrimp', '小丑蝦', 'net', '淺海'],
  ['crown_of_thorns', '棘冠海星', 'hand', '淺海'],
  ['sea_apple', '海蘋果', 'hand', '淺海'],
  ['christmas_tree_worm', '聖誕樹蟲', 'hand', '淺海'],
  ['leaf_sheep', '葉羊', 'hand', '淺海'],
  ['murex', '骨螺', 'hand', '淺海'],
  ['frogfish', '躄魚', 'net', '淺海'],
  ['mandarinfish', '麒麟魚', 'rod', '淺海'],
  ['sea_robin', '角魚', 'net', '淺海'],
  ['filefish', '剝皮魚', 'rod', '淺海', '秋'],
  ['eel', '鰻魚', 'rod', '淺海', '冬'],
  ['wobbegong', '鬚鯊', 'rod', '淺海'],
  ['fried_egg_jelly', '蛋黃水母', 'rod', '淺海', '夏'],
  ['lions_mane', '獅鬃水母', 'rod', '外海', '冬'],
  ['argonaut', '船蛸', 'rod', '外海'],
  ['violet_snail', '紫螺', 'hand', '外海', '夏'],
  ['sakura_shrimp', '櫻花蝦', 'rod', '外海', '春'],
  ['megamouth_shark', '巨口鯊', 'rod', '外海'],
  ['giant_squid', '大王魷魚', 'rod', '深海'],
  ['piglet_squid', '小豬魷魚', 'rod', '深海'],
  ['frilled_shark', '皺鰓鯊', 'rod', '深海'],
  ['fangtooth', '尖牙魚', 'rod', '深海'],
  ['sea_spider', '海蜘蛛', 'net', '深海'],
  ['flapjack_octopus', '煎餅章魚', 'rod', '深海'],
  ['flytrap_anemone', '捕蠅草海葵', 'hand', '深海'],
  ['trilobite', '三葉蟲', 'net', '深海'],
  ['anomalocaris', '奇蝦', 'rod', '深海'],
  ['opabinia', '歐巴賓海蠍', 'rod', '深海'],
  ['eurypterid', '板足鱟', 'net', '深海'],
  ['orthocone', '直角石', 'rod', '深海'],
  ['dunkleosteus', '鄧氏魚', 'rod', '深海']
]

function resolveRarity(key: string): FishingRarity {
  if (ANCIENT_KEYS.has(key)) return 'ancient'
  if (RARE_KEYS.has(key)) return 'rare'
  if (UNCOMMON_KEYS.has(key)) return 'uncommon'
  return 'common'
}

export const LEISURE_FISHING_CREATURES: readonly FishingCreature[] = FISHING_SEEDS.map(
  ([key, name, method, zone, season]) => ({
    key,
    name,
    cookedName: `烤${name}`,
    method,
    zone,
    season,
    rarity: resolveRarity(key),
    bite: BITE_MAP[key],
    touchPoison: TOUCH_POISON_KEYS.has(key),
    electric: ELECTRIC_KEYS.has(key),
    stationary: STATIONARY_KEYS.has(key),
    dryOut: LAND_NO_DRY_OUT.has(key) ? '不會乾死' : method === 'rod' ? '15 秒' : '1 分鐘',
    modelImage: `/images/creatures/leisure_fishing_${key}.png`,
    rawIcon: `/textures/item/custom/leisure_fishing/${key}.png`,
    cookedIcon: `/textures/item/custom/leisure_fishing/cooked_${key}.png`
  })
)
