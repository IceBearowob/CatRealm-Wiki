import type { FieldGuideItem } from './types'

type RecipeCategory = 'vanilla' | 'fishing'
type RecipeSeed = readonly [category: RecipeCategory, key: string, rawName: string]

function createRecipeItem([category, key, rawName]: RecipeSeed): FieldGuideItem {
  if (category === 'fishing') {
    const cookedName = `烤${rawName}`
    const source = `把${rawName}放進熔爐、煙燻爐或營火烤`
    return {
      id: `cooked_${key}`,
      name: `&f${cookedName}`,
      rawName: cookedName,
      lore: `&f越大隻補得越多\n&7取得：${source}`,
      icon: `/textures/item/custom/leisure_fishing/cooked_${key}.png`,
      category,
      source
    }
  }
  return {
    id: key,
    name: `&f${rawName}`,
    rawName,
    lore: '',
    icon: `/textures/item/${key}.png`,
    category
  }
}

const recipePage1Seeds: RecipeSeed[] = [
  ['vanilla', 'apple', '蘋果'],
  ['vanilla', 'golden_apple', '金蘋果'],
  ['vanilla', 'enchanted_golden_apple', '附魔金蘋果'],
  ['vanilla', 'melon_slice', '西瓜片'],
  ['vanilla', 'sweet_berries', '甜莓'],
  ['vanilla', 'glow_berries', '螢光莓'],
  ['vanilla', 'chorus_fruit', '歌萊果'],
  ['vanilla', 'carrot', '胡蘿蔔'],
  ['vanilla', 'golden_carrot', '金胡蘿蔔'],
  ['vanilla', 'potato', '馬鈴薯'],
  ['vanilla', 'baked_potato', '烤馬鈴薯'],
  ['vanilla', 'poisonous_potato', '毒馬鈴薯'],
  ['vanilla', 'beetroot', '甜菜根'],
  ['vanilla', 'dried_kelp', '海帶乾'],
  ['vanilla', 'beef', '生牛肉'],
  ['vanilla', 'cooked_beef', '牛排'],
  ['vanilla', 'porkchop', '生豬肉'],
  ['vanilla', 'cooked_porkchop', '烤豬肉'],
  ['vanilla', 'mutton', '生羊肉'],
  ['vanilla', 'cooked_mutton', '烤羊肉'],
  ['vanilla', 'chicken', '生雞肉'],
  ['vanilla', 'cooked_chicken', '烤雞'],
  ['vanilla', 'rabbit', '生兔肉'],
  ['vanilla', 'cooked_rabbit', '烤兔肉'],
  ['vanilla', 'cod', '生鱈魚'],
  ['vanilla', 'cooked_cod', '烤鱈魚'],
  ['vanilla', 'salmon', '生鮭魚'],
  ['vanilla', 'cooked_salmon', '烤鮭魚'],
  ['vanilla', 'tropical_fish', '熱帶魚'],
  ['vanilla', 'pufferfish', '河豚'],
  ['vanilla', 'bread', '麵包'],
  ['vanilla', 'cookie', '餅乾'],
  ['vanilla', 'cake', '蛋糕'],
  ['vanilla', 'pumpkin_pie', '南瓜派'],
  ['vanilla', 'rotten_flesh', '腐肉'],
  ['vanilla', 'spider_eye', '蜘蛛眼'],
  ['vanilla', 'mushroom_stew', '蘑菇湯'],
  ['vanilla', 'beetroot_soup', '甜菜湯'],
  ['vanilla', 'rabbit_stew', '兔肉湯'],
  ['vanilla', 'suspicious_stew', '可疑的燉湯'],
  ['vanilla', 'milk_bucket', '鮮奶桶'],
  ['vanilla', 'honey_bottle', '蜂蜜瓶'],
  ['vanilla', 'ominous_bottle', '不祥之瓶'],
  ['vanilla', 'potion', '水瓶'],
  ['fishing', 'clam', '蛤蜊']
]

const recipePage2Seeds: RecipeSeed[] = [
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
  ['fishing', 'manta_ray', '鬼蝠魟'],
  ['fishing', 'sardine', '沙丁魚'],
  ['fishing', 'whale_shark', '鯨鯊'],
  ['fishing', 'hairtail', '白帶魚']
]

const recipePage3Seeds: RecipeSeed[] = [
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
  ['fishing', 'pomfret', '白鯧'],
  ['fishing', 'saury', '秋刀魚'],
  ['fishing', 'remora', '鮣魚'],
  ['fishing', 'sea_angel', '海天使'],
  ['fishing', 'velella', '帆水母']
]

const recipePage4Seeds: RecipeSeed[] = [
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
  ['fishing', 'hagfish', '盲鰻']
]

export const recipePage1: FieldGuideItem[] = recipePage1Seeds.map(createRecipeItem)
export const recipePage2: FieldGuideItem[] = recipePage2Seeds.map(createRecipeItem)
export const recipePage3: FieldGuideItem[] = recipePage3Seeds.map(createRecipeItem)
export const recipePage4: FieldGuideItem[] = recipePage4Seeds.map(createRecipeItem)
export const recipePages = [recipePage1, recipePage2, recipePage3, recipePage4]
