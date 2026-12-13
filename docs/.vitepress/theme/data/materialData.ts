import type { FieldGuideItem } from './types'

type MaterialCategory = 'vanilla' | 'fishing'
type MaterialSeed = readonly [
  category: MaterialCategory,
  key: string,
  title: string,
  subtitle?: string
]

const NET_SOURCE = '工作台合成'
const NET_LORE = `&f對準 5 格內在海底爬的生物按右鍵撈起來\n&7取得：${NET_SOURCE}`

function createMaterialItem([category, key, title, subtitle]: MaterialSeed): FieldGuideItem {
  if (category === 'fishing') {
    return {
      id: `fishing_${key}`,
      name: `&f${title}`,
      rawName: title,
      lore: NET_LORE,
      icon: `/textures/item/custom/leisure_fishing/${key}.png`,
      category,
      source: NET_SOURCE
    }
  }
  return {
    id: key,
    name: `&f${title}`,
    rawName: subtitle ? `${title}（${subtitle}）` : title,
    lore: subtitle ? `&7${subtitle}` : '',
    icon: `/textures/item/${key}.png`,
    category
  }
}

const materialPage1Seeds: MaterialSeed[] = [
  ['vanilla', 'coal', '煤炭'],
  ['vanilla', 'charcoal', '木炭'],
  ['vanilla', 'emerald', '綠寶石'],
  ['vanilla', 'lapis_lazuli', '青金石'],
  ['vanilla', 'amethyst_shard', '紫水晶碎片'],
  ['vanilla', 'quartz', '地獄石英'],
  ['vanilla', 'raw_copper', '銅原礦'],
  ['vanilla', 'raw_iron', '鐵原礦'],
  ['vanilla', 'raw_gold', '金原礦'],
  ['vanilla', 'diamond', '鑽石'],
  ['vanilla', 'ancient_debris', '遠古遺骸'],
  ['vanilla', 'copper_nugget', '銅粒'],
  ['vanilla', 'iron_nugget', '鐵粒'],
  ['vanilla', 'gold_nugget', '金粒'],
  ['vanilla', 'copper_ingot', '銅錠'],
  ['vanilla', 'iron_ingot', '鐵錠'],
  ['vanilla', 'gold_ingot', '金錠'],
  ['vanilla', 'netherite_scrap', '獄髓碎片'],
  ['vanilla', 'netherite_ingot', '獄髓錠'],
  ['vanilla', 'stick', '木棒'],
  ['vanilla', 'flint', '燧石'],
  ['vanilla', 'wheat', '小麥'],
  ['vanilla', 'bone', '骨頭'],
  ['vanilla', 'bone_meal', '骨粉'],
  ['vanilla', 'string', '線'],
  ['vanilla', 'feather', '羽毛'],
  ['vanilla', 'snowball', '雪球'],
  ['vanilla', 'ice_ball', '冰球'],
  ['vanilla', 'egg', '雞蛋'],
  ['vanilla', 'brown_egg', '棕色雞蛋'],
  ['vanilla', 'blue_egg', '藍色雞蛋'],
  ['vanilla', 'leather', '皮革'],
  ['vanilla', 'rabbit_hide', '兔子皮'],
  ['vanilla', 'honeycomb', '蜂巢'],
  ['vanilla', 'resin_clump', '樹脂團'],
  ['vanilla', 'ink_sac', '墨囊'],
  ['vanilla', 'glow_ink_sac', '螢光墨囊'],
  ['vanilla', 'turtle_scute', '海龜鱗甲'],
  ['vanilla', 'armadillo_scute', '犰狳鱗甲'],
  ['vanilla', 'slime_ball', '史萊姆球'],
  ['vanilla', 'clay_ball', '黏土球'],
  ['vanilla', 'prismarine_shard', '海磷碎片'],
  ['vanilla', 'prismarine_crystals', '海磷晶體'],
  ['vanilla', 'nautilus_shell', '鸚鵡螺殼'],
  ['vanilla', 'heart_of_the_sea', '海洋之心']
]

const materialPage2Seeds: MaterialSeed[] = [
  ['vanilla', 'fire_charge', '火焰彈'],
  ['vanilla', 'blaze_rod', '烈焰桿'],
  ['vanilla', 'breeze_rod', '旋風桿'],
  ['vanilla', 'heavy_core', '沉重核心'],
  ['vanilla', 'nether_star', '地獄之星'],
  ['vanilla', 'ender_pearl', '終界珍珠'],
  ['vanilla', 'ender_eye', '終界之眼'],
  ['vanilla', 'shulker_shell', '界伏殼'],
  ['vanilla', 'popped_chorus_fruit', '爆開的歌萊果'],
  ['vanilla', 'echo_shard', '回聲碎片'],
  ['vanilla', 'disc_fragment_5', '唱片碎片', '唱片 - 5'],
  ['vanilla', 'white_dye', '白色染料'],
  ['vanilla', 'orange_dye', '橙色染料'],
  ['vanilla', 'magenta_dye', '洋紅色染料'],
  ['vanilla', 'light_blue_dye', '淺藍色染料'],
  ['vanilla', 'yellow_dye', '黃色染料'],
  ['vanilla', 'lime_dye', '淺綠色染料'],
  ['vanilla', 'pink_dye', '粉紅色染料'],
  ['vanilla', 'gray_dye', '灰色染料'],
  ['vanilla', 'light_gray_dye', '淺灰色染料'],
  ['vanilla', 'cyan_dye', '青色染料'],
  ['vanilla', 'purple_dye', '紫色染料'],
  ['vanilla', 'blue_dye', '藍色染料'],
  ['vanilla', 'brown_dye', '棕色染料'],
  ['vanilla', 'green_dye', '綠色染料'],
  ['vanilla', 'red_dye', '紅色染料'],
  ['vanilla', 'black_dye', '黑色染料'],
  ['vanilla', 'bowl', '碗'],
  ['vanilla', 'brick', '紅磚頭'],
  ['vanilla', 'nether_brick', '地獄磚頭'],
  ['vanilla', 'resin_brick', '樹脂磚頭'],
  ['vanilla', 'paper', '紙'],
  ['vanilla', 'book', '書'],
  ['vanilla', 'firework_star', '火藥球'],
  ['vanilla', 'glass_bottle', '玻璃瓶'],
  ['vanilla', 'nether_wart', '地獄疙瘩'],
  ['vanilla', 'redstone', '紅石粉'],
  ['vanilla', 'glowstone_dust', '螢石粉'],
  ['vanilla', 'gunpowder', '火藥'],
  ['vanilla', 'dragon_breath', '龍之吐息'],
  ['vanilla', 'fermented_spider_eye', '發酵蜘蛛眼'],
  ['vanilla', 'blaze_powder', '烈焰粉'],
  ['vanilla', 'sugar', '糖'],
  ['vanilla', 'rabbit_foot', '兔子腳'],
  ['vanilla', 'glistering_melon_slice', '鑲金西瓜片']
]

const materialPage3Seeds: MaterialSeed[] = [
  ['vanilla', 'spider_eye', '蜘蛛眼'],
  ['vanilla', 'pufferfish', '河豚'],
  ['vanilla', 'magma_cream', '岩漿球'],
  ['vanilla', 'golden_carrot', '金胡蘿蔔'],
  ['vanilla', 'ghast_tear', '幽靈之淚'],
  ['vanilla', 'turtle_helmet', '海龜殼'],
  ['vanilla', 'phantom_membrane', '夜魅皮膜'],
  ['vanilla', 'field_masoned_banner_pattern', '磚牆花紋旗幟圖案'],
  ['vanilla', 'bordure_indented_banner_pattern', '鋸齒框邊旗幟圖案'],
  ['vanilla', 'flower_banner_pattern', '旗幟圖案', '花朵圖紋'],
  ['vanilla', 'creeper_banner_pattern', '旗幟圖案', '苦力怕圖紋'],
  ['vanilla', 'skull_banner_pattern', '旗幟圖案', '骷髏圖紋'],
  ['vanilla', 'mojang_banner_pattern', '旗幟圖案', 'Mojang 圖紋'],
  ['vanilla', 'globe_banner_pattern', '旗幟圖案', '地球'],
  ['vanilla', 'piglin_banner_pattern', '旗幟圖案', '豬鼻'],
  ['vanilla', 'flow_banner_pattern', '旗幟圖案', '渦流'],
  ['vanilla', 'guster_banner_pattern', '旗幟圖案', '狂風'],
  ['vanilla', 'angler_pottery_sherd', '垂釣陶器碎片'],
  ['vanilla', 'archer_pottery_sherd', '弓箭陶器碎片'],
  ['vanilla', 'arms_up_pottery_sherd', '人形陶器碎片'],
  ['vanilla', 'blade_pottery_sherd', '利刃陶器碎片'],
  ['vanilla', 'brewer_pottery_sherd', '釀造陶器碎片'],
  ['vanilla', 'burn_pottery_sherd', '烈焰陶器碎片'],
  ['vanilla', 'danger_pottery_sherd', '危機陶器碎片'],
  ['vanilla', 'explorer_pottery_sherd', '探險陶器碎片'],
  ['vanilla', 'flow_pottery_sherd', '渦流陶器碎片'],
  ['vanilla', 'friend_pottery_sherd', '摯友陶器碎片'],
  ['vanilla', 'guster_pottery_sherd', '狂風陶器碎片'],
  ['vanilla', 'heart_pottery_sherd', '愛心陶器碎片'],
  ['vanilla', 'heartbreak_pottery_sherd', '心碎陶器碎片'],
  ['vanilla', 'howl_pottery_sherd', '狼嚎陶器碎片'],
  ['vanilla', 'miner_pottery_sherd', '礦工陶器碎片'],
  ['vanilla', 'mourner_pottery_sherd', '悼惜陶器碎片'],
  ['vanilla', 'plenty_pottery_sherd', '富饒陶器碎片'],
  ['vanilla', 'prize_pottery_sherd', '珍寶陶器碎片'],
  ['vanilla', 'scrape_pottery_sherd', '刮削陶器碎片'],
  ['vanilla', 'sheaf_pottery_sherd', '麥捆陶器碎片'],
  ['vanilla', 'shelter_pottery_sherd', '樹蔭陶器碎片'],
  ['vanilla', 'skull_pottery_sherd', '頭顱陶器碎片'],
  ['vanilla', 'snort_pottery_sherd', '嗅探陶器碎片'],
  ['vanilla', 'netherite_upgrade_smithing_template', '鍛造模板', '獄髓升級'],
  ['vanilla', 'sentry_armor_trim_smithing_template', '鍛造模板', '哨兵盔甲紋樣'],
  ['vanilla', 'vex_armor_trim_smithing_template', '鍛造模板', '惱鬼盔甲紋樣'],
  ['vanilla', 'wild_armor_trim_smithing_template', '鍛造模板', '荒野盔甲紋樣'],
  ['vanilla', 'coast_armor_trim_smithing_template', '鍛造模板', '海岸盔甲紋樣']
]

const materialPage4Seeds: MaterialSeed[] = [
  ['vanilla', 'dune_armor_trim_smithing_template', '鍛造模板', '沙丘盔甲紋樣'],
  ['vanilla', 'wayfinder_armor_trim_smithing_template', '鍛造模板', '嚮導盔甲紋樣'],
  ['vanilla', 'raiser_armor_trim_smithing_template', '鍛造模板', '牧者盔甲紋樣'],
  ['vanilla', 'shaper_armor_trim_smithing_template', '鍛造模板', '工匠盔甲紋樣'],
  ['vanilla', 'host_armor_trim_smithing_template', '鍛造模板', '主人盔甲紋樣'],
  ['vanilla', 'ward_armor_trim_smithing_template', '鍛造模板', '伏守盔甲紋樣'],
  ['vanilla', 'silence_armor_trim_smithing_template', '鍛造模板', '寂靜盔甲紋樣'],
  ['vanilla', 'tide_armor_trim_smithing_template', '鍛造模板', '潮汐盔甲紋樣'],
  ['vanilla', 'snout_armor_trim_smithing_template', '鍛造模板', '豬鼻盔甲紋樣'],
  ['vanilla', 'rib_armor_trim_smithing_template', '鍛造模板', '肋骨盔甲紋樣'],
  ['vanilla', 'eye_armor_trim_smithing_template', '鍛造模板', '眼眸盔甲紋樣'],
  ['vanilla', 'spire_armor_trim_smithing_template', '鍛造模板', '旋塔盔甲紋樣'],
  ['vanilla', 'flow_armor_trim_smithing_template', '鍛造模板', '渦流盔甲紋樣'],
  ['vanilla', 'bolt_armor_trim_smithing_template', '鍛造模板', '鑲鉚盔甲紋樣'],
  ['vanilla', 'experience_bottle', '經驗瓶'],
  ['vanilla', 'trial_key', '試煉鑰匙'],
  ['vanilla', 'ominous_trial_key', '不祥試煉鑰匙'],
  ['vanilla', 'enchanted_book', '附魔書'],
  ['fishing', 'net', '網子']
]

export const materialPage1: FieldGuideItem[] = materialPage1Seeds.map(createMaterialItem)
export const materialPage2: FieldGuideItem[] = materialPage2Seeds.map(createMaterialItem)
export const materialPage3: FieldGuideItem[] = materialPage3Seeds.map(createMaterialItem)
export const materialPage4: FieldGuideItem[] = materialPage4Seeds.map(createMaterialItem)
export const materialPages = [materialPage1, materialPage2, materialPage3, materialPage4]
