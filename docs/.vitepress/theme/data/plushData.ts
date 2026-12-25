import type { FieldGuideItem } from './types'

type PlushSeed = readonly [key: string, mobName: string]
type DecorationSeed = readonly [
  category: 'mini_games' | 'labyrinth_relic',
  path: string,
  rawName: string,
  zone?: string
]

const PLUSH_SOURCE = '鑽石抽獎'
const PLUSH_LORE = `&f戴在頭上或放進物品展示框當裝飾\n&7取得：${PLUSH_SOURCE}`
const MINI_GAMES_SOURCE = '小遊戲場'
const RELIC_USAGE = '放進物品展示框當擺飾'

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

function createDecorationItem([category, path, rawName, zone]: DecorationSeed): FieldGuideItem {
  if (category === 'labyrinth_relic') {
    const source = `迷宮遠征的${zone ?? ''}`
    return {
      id: `relic_${path.replace(/\//g, '_')}`,
      name: `&f${rawName}`,
      rawName,
      lore: `&f${RELIC_USAGE}\n&7取得：${source}，成功撤離才帶得走`,
      icon: `/textures/item/custom/infinite_labyrinth/relic/${path}.png`,
      category,
      source
    }
  }
  return {
    id: `style_${path.replace(/\//g, '_')}`,
    name: `&f${rawName}`,
    rawName,
    lore: `&7取得：${MINI_GAMES_SOURCE}`,
    icon: `/textures/item/style/${path}.png`,
    category,
    source: MINI_GAMES_SOURCE
  }
}

function paginateItems<T>(items: T[], pageSize = 45): T[][] {
  const pages: T[][] = []
  for (let i = 0; i < items.length; i += pageSize) {
    pages.push(items.slice(i, i + pageSize))
  }
  return pages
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

const decorationExtraSeeds: DecorationSeed[] = [
  // 小遊戲限定帽子（19 種）
  ['mini_games', 'game_hats/tnt_cap', 'TNT 鴨舌帽'],
  ['mini_games', 'game_hats/headphones', 'DJ 耳機'],
  ['mini_games', 'game_hats/goggles', '跑者護目鏡'],
  ['mini_games', 'game_hats/victory_flag', '勝利旗'],
  ['mini_games', 'game_hats/propeller', '竹蜻蜓'],
  ['mini_games', 'game_hats/anvil', '迷你鐵砧'],
  ['mini_games', 'game_hats/alarm_clock', '倒數鬧鐘'],
  ['mini_games', 'game_hats/party_cake', '慶功蛋糕'],
  ['mini_games', 'game_hats/hourglass', '計時沙漏'],
  ['mini_games', 'game_hats/balloon', '派對氣球'],
  ['mini_games', 'game_hats/color_cube', '彩色方塊'],
  ['mini_games', 'game_hats/mini_island', '迷你空島'],
  ['mini_games', 'game_hats/fish_bone', '魚骨頭'],
  ['mini_games', 'game_hats/bird_nest', '鳥巢'],
  ['mini_games', 'game_hats/windup_key', '發條鑰匙'],
  ['mini_games', 'game_hats/lantern_lure', '鮟鱇燈籠'],
  ['mini_games', 'game_hats/apple_arrow', '射中的蘋果'],
  ['mini_games', 'game_hats/open_book', '頭頂書本'],
  ['mini_games', 'game_hats/firework', '煙火火箭'],
  // 迷宮遠征遺物：藏書迷廊（15 件）
  ['labyrinth_relic', 'library/inkwell', '鵝毛筆墨水瓶', '藏書迷廊'],
  ['labyrinth_relic', 'library/wax_seal', '封蠟印章', '藏書迷廊'],
  ['labyrinth_relic', 'library/hand_bell', '館員的搖鈴', '藏書迷廊'],
  ['labyrinth_relic', 'library/thread_spool', '金線線軸', '藏書迷廊'],
  ['labyrinth_relic', 'library/bitten_book', '蛀蝕的典籍', '藏書迷廊'],
  ['labyrinth_relic', 'library/card_drawer', '索引卡抽屜', '藏書迷廊'],
  ['labyrinth_relic', 'library/scroll_pile', '古卷堆', '藏書迷廊'],
  ['labyrinth_relic', 'library/book_press', '裝訂壓書架', '藏書迷廊'],
  ['labyrinth_relic', 'library/cat_bookends', '黑貓書擋', '藏書迷廊'],
  ['labyrinth_relic', 'library/hollow_helm', '守書傀儡的空盔', '藏書迷廊'],
  ['labyrinth_relic', 'library/candelabra', '四臂燭台', '藏書迷廊'],
  ['labyrinth_relic', 'library/chained_grimoire', '鎖鏈禁書', '藏書迷廊'],
  ['labyrinth_relic', 'library/curator_halo', '典藏書環', '藏書迷廊'],
  ['labyrinth_relic', 'library/grand_tome', '館長的巨典', '藏書迷廊'],
  ['labyrinth_relic', 'library/mini_library', '迷廊縮影', '藏書迷廊'],
  // 迷宮遠征遺物：根脈洞窟（13 件）
  ['labyrinth_relic', 'roots/sap_lantern', '樹液燈籠', '根脈洞窟'],
  ['labyrinth_relic', 'roots/lichen_stone', '螢光地衣石', '根脈洞窟'],
  ['labyrinth_relic', 'roots/spore_sac', '孢子囊', '根脈洞窟'],
  ['labyrinth_relic', 'roots/mushroom_trio', '林間菇叢', '根脈洞窟'],
  ['labyrinth_relic', 'roots/stalactite_horn', '鐘乳石尖角', '根脈洞窟'],
  ['labyrinth_relic', 'roots/root_claw', '根鬚掘者的根爪', '根脈洞窟'],
  ['labyrinth_relic', 'roots/beetle_specimen', '苔甲蟲標本', '根脈洞窟'],
  ['labyrinth_relic', 'roots/rune_tablet', '古根符文石碑', '根脈洞窟'],
  ['labyrinth_relic', 'roots/morel_lamp', '網紗菇燈', '根脈洞窟'],
  ['labyrinth_relic', 'roots/guardian_mask', '古根守衛的石面具', '根脈洞窟'],
  ['labyrinth_relic', 'roots/cave_diorama', '洞窟縮影', '根脈洞窟'],
  ['labyrinth_relic', 'roots/sap_heart', '樹液之心', '根脈洞窟'],
  ['labyrinth_relic', 'roots/root_sapling', '世界根苗', '根脈洞窟']
]

export const plushPage1: FieldGuideItem[] = plushPage1Seeds.map(createPlushItem)
export const plushPage2: FieldGuideItem[] = plushPage2Seeds.map(createPlushItem)

const decorationExtraItems: FieldGuideItem[] = decorationExtraSeeds.map(createDecorationItem)

export const plushPages = paginateItems(
  [...plushPage1, ...plushPage2, ...decorationExtraItems],
  45
)
