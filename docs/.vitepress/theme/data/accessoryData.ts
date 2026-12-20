import type { FieldGuideItem } from './types'

type AccessoryCategory = 'vanilla' | 'mini_games' | 'raffle' | 'labyrinth_relic'
type AccessorySeed = readonly [
  category: AccessoryCategory,
  path: string,
  rawName: string,
  zone?: string
]

const MINI_GAMES_SOURCE = '小遊戲場'
const RAFFLE_SOURCE = '貓幣抽獎'
const RELIC_USAGE = '放進物品展示框當擺飾'

function createAccessoryItem([category, path, rawName, zone]: AccessorySeed): FieldGuideItem {
  if (category === 'vanilla') {
    return {
      id: path,
      name: `&f${rawName}`,
      rawName,
      lore: '',
      icon: `/textures/item/${path}.png`,
      category
    }
  }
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
  const source = category === 'mini_games' ? MINI_GAMES_SOURCE : RAFFLE_SOURCE
  return {
    id: `style_${path.replace(/\//g, '_')}`,
    name: `&f${rawName}`,
    rawName,
    lore: `&7取得：${source}`,
    icon: `/textures/item/style/${path}.png`,
    category,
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

const accessoryPage1Seeds: AccessorySeed[] = [
  ['vanilla', 'leather_helmet', '皮革帽子'],
  ['vanilla', 'leather_chestplate', '皮革上衣'],
  ['vanilla', 'leather_leggings', '皮革褲子'],
  ['vanilla', 'leather_boots', '皮革靴子'],
  ['vanilla', 'copper_helmet', '銅製頭盔'],
  ['vanilla', 'copper_chestplate', '銅製胸甲'],
  ['vanilla', 'copper_leggings', '銅製護腿'],
  ['vanilla', 'copper_boots', '銅製靴子'],
  ['vanilla', 'chainmail_helmet', '鎖鏈頭盔'],
  ['vanilla', 'chainmail_chestplate', '鎖鏈胸甲'],
  ['vanilla', 'chainmail_leggings', '鎖鏈護腿'],
  ['vanilla', 'chainmail_boots', '鎖鏈靴子'],
  ['vanilla', 'iron_helmet', '鐵製頭盔'],
  ['vanilla', 'iron_chestplate', '鐵製胸甲'],
  ['vanilla', 'iron_leggings', '鐵製護腿'],
  ['vanilla', 'iron_boots', '鐵製靴子'],
  ['vanilla', 'golden_helmet', '黃金頭盔'],
  ['vanilla', 'golden_chestplate', '黃金胸甲'],
  ['vanilla', 'golden_leggings', '黃金護腿'],
  ['vanilla', 'golden_boots', '黃金靴子'],
  ['vanilla', 'diamond_helmet', '鑽石頭盔'],
  ['vanilla', 'diamond_chestplate', '鑽石胸甲'],
  ['vanilla', 'diamond_leggings', '鑽石護腿'],
  ['vanilla', 'diamond_boots', '鑽石靴子'],
  ['vanilla', 'netherite_helmet', '獄髓頭盔'],
  ['vanilla', 'netherite_chestplate', '獄髓胸甲'],
  ['vanilla', 'netherite_leggings', '獄髓護腿'],
  ['vanilla', 'netherite_boots', '獄髓靴子'],
  ['vanilla', 'turtle_helmet', '海龜殼'],
  ['vanilla', 'carved_pumpkin', '雕刻過的南瓜'],
  ['vanilla', 'skeleton_skull', '骷髏頭顱'],
  ['vanilla', 'wither_skeleton_skull', '凋零骷髏頭顱'],
  ['vanilla', 'zombie_head', '殭屍頭顱'],
  ['vanilla', 'creeper_head', '苦力怕頭顱'],
  ['vanilla', 'piglin_head', '豬布林頭顱'],
  ['vanilla', 'dragon_head', '龍首'],
  ['vanilla', 'elytra', '鞘翅'],
  ['mini_games', 'game_hats/tnt_cap', 'TNT 鴨舌帽'],
  ['mini_games', 'game_hats/headphones', 'DJ 耳機'],
  ['mini_games', 'game_hats/goggles', '跑者護目鏡'],
  ['mini_games', 'game_hats/victory_flag', '勝利旗'],
  ['mini_games', 'game_hats/propeller', '竹蜻蜓'],
  ['mini_games', 'game_hats/anvil', '迷你鐵砧'],
  ['mini_games', 'game_hats/alarm_clock', '倒數鬧鐘'],
  ['mini_games', 'game_hats/party_cake', '慶功蛋糕']
]

const accessoryPage2Seeds: AccessorySeed[] = [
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
  ['raffle', 'meow_mallet', '喵槌'],
  ['raffle', 'cat_digging/cherry', '挖掘中的貓（櫻桃）'],
  ['raffle', 'cat_digging/firecracker', '挖掘中的貓（爆竹）'],
  ['raffle', 'cat_digging/pudding', '挖掘中的貓（布丁）'],
  ['raffle', 'cat_digging/strawberry', '挖掘中的貓（草莓）'],
  ['raffle', 'shields/strawberry', '草莓盾'],
  ['raffle', 'shields/chocolate', '巧克力盾'],
  ['raffle', 'shields/narutomaki', '鳴門卷'],
  ['raffle', 'shields/no_entry', '禁止通行'],
  ['raffle', 'shields/large_flower', '大花朵'],
  ['raffle', 'shields/earth', '地球'],
  ['raffle', 'angel_wings', '天使翅膀'],
  ['raffle', 'demon_wings', '惡魔翅膀'],
  ['raffle', 'cat_costume/white/helmet', '貓咪頭套（白貓）'],
  ['raffle', 'cat_costume/white/chest', '貓咪身套（白貓）'],
  ['raffle', 'cat_costume/white/leggings', '貓咪腿套（白貓）'],
  ['raffle', 'cat_costume/white/boots', '貓咪腳套（白貓）'],
  ['raffle', 'cat_costume/all_black/helmet', '貓咪頭套（黑貓）'],
  ['raffle', 'cat_costume/all_black/chest', '貓咪身套（黑貓）'],
  ['raffle', 'cat_costume/all_black/leggings', '貓咪腿套（黑貓）'],
  ['raffle', 'cat_costume/all_black/boots', '貓咪腳套（黑貓）'],
  ['raffle', 'cat_costume/black/helmet', '貓咪頭套（西服貓）'],
  ['raffle', 'cat_costume/black/chest', '貓咪身套（西服貓）'],
  ['raffle', 'cat_costume/black/leggings', '貓咪腿套（西服貓）'],
  ['raffle', 'cat_costume/black/boots', '貓咪腳套（西服貓）'],
  ['raffle', 'cat_costume/british_shorthair/helmet', '貓咪頭套（英國短毛貓）'],
  ['raffle', 'cat_costume/british_shorthair/chest', '貓咪身套（英國短毛貓）'],
  ['raffle', 'cat_costume/british_shorthair/leggings', '貓咪腿套（英國短毛貓）'],
  ['raffle', 'cat_costume/british_shorthair/boots', '貓咪腳套（英國短毛貓）'],
  ['raffle', 'cat_costume/calico/helmet', '貓咪頭套（花貓）'],
  ['raffle', 'cat_costume/calico/chest', '貓咪身套（花貓）'],
  ['raffle', 'cat_costume/calico/leggings', '貓咪腿套（花貓）'],
  ['raffle', 'cat_costume/calico/boots', '貓咪腳套（花貓）'],
  ['raffle', 'cat_costume/jellie/helmet', '貓咪頭套（Jellie）']
]

const accessoryPage3Seeds: AccessorySeed[] = [
  ['raffle', 'cat_costume/jellie/chest', '貓咪身套（Jellie）'],
  ['raffle', 'cat_costume/jellie/leggings', '貓咪腿套（Jellie）'],
  ['raffle', 'cat_costume/jellie/boots', '貓咪腳套（Jellie）'],
  ['raffle', 'cat_costume/ocelot/helmet', '貓咪頭套（山貓）'],
  ['raffle', 'cat_costume/ocelot/chest', '貓咪身套（山貓）'],
  ['raffle', 'cat_costume/ocelot/leggings', '貓咪腿套（山貓）'],
  ['raffle', 'cat_costume/ocelot/boots', '貓咪腳套（山貓）'],
  ['raffle', 'cat_costume/persian/helmet', '貓咪頭套（波斯）'],
  ['raffle', 'cat_costume/persian/chest', '貓咪身套（波斯）'],
  ['raffle', 'cat_costume/persian/leggings', '貓咪腿套（波斯）'],
  ['raffle', 'cat_costume/persian/boots', '貓咪腳套（波斯）'],
  ['raffle', 'cat_costume/ragdoll/helmet', '貓咪頭套（布偶）'],
  ['raffle', 'cat_costume/ragdoll/chest', '貓咪身套（布偶）'],
  ['raffle', 'cat_costume/ragdoll/leggings', '貓咪腿套（布偶）'],
  ['raffle', 'cat_costume/ragdoll/boots', '貓咪腳套（布偶）'],
  ['raffle', 'cat_costume/red/helmet', '貓咪頭套（紅虎斑）'],
  ['raffle', 'cat_costume/red/chest', '貓咪身套（紅虎斑）'],
  ['raffle', 'cat_costume/red/leggings', '貓咪腿套（紅虎斑）'],
  ['raffle', 'cat_costume/red/boots', '貓咪腳套（紅虎斑）'],
  ['raffle', 'cat_costume/siamese/helmet', '貓咪頭套（暹羅）'],
  ['raffle', 'cat_costume/siamese/chest', '貓咪身套（暹羅）'],
  ['raffle', 'cat_costume/siamese/leggings', '貓咪腿套（暹羅）'],
  ['raffle', 'cat_costume/siamese/boots', '貓咪腳套（暹羅）'],
  ['raffle', 'cat_costume/tabby/helmet', '貓咪頭套（虎斑）'],
  ['raffle', 'cat_costume/tabby/chest', '貓咪身套（虎斑）'],
  ['raffle', 'cat_costume/tabby/leggings', '貓咪腿套（虎斑）'],
  ['raffle', 'cat_costume/tabby/boots', '貓咪腳套（虎斑）'],
  ['raffle', 'cat_palm_glove/white', '貓掌套（白色）'],
  ['raffle', 'cat_palm_glove/light_gray', '貓掌套（淺灰色）'],
  ['raffle', 'cat_palm_glove/gray', '貓掌套（灰色）'],
  ['raffle', 'cat_palm_glove/black', '貓掌套（黑色）'],
  ['raffle', 'cat_palm_glove/calico', '貓掌套（花貓）'],
  ['raffle', 'cat_palm_stick/white', '貓掌棒（白色）'],
  ['raffle', 'cat_palm_stick/light_gray', '貓掌棒（淺灰色）'],
  ['raffle', 'cat_palm_stick/gray', '貓掌棒（灰色）'],
  ['raffle', 'cat_palm_stick/black', '貓掌棒（黑色）'],
  ['raffle', 'cat_palm_stick/calico', '貓掌棒（花貓）'],
  ['raffle', 'litter_scoop/white', '貓砂鏟（白色）'],
  ['raffle', 'litter_scoop/light_gray', '貓砂鏟（淺灰色）'],
  ['raffle', 'litter_scoop/gray', '貓砂鏟（灰色）'],
  ['raffle', 'litter_scoop/black', '貓砂鏟（黑色）'],
  ['raffle', 'litter_scoop/calico', '貓砂鏟（花貓）'],
  ['raffle', 'tinned_cat_food/white', '罐裝貓糧（白色）'],
  ['raffle', 'tinned_cat_food/black', '罐裝貓糧（黑色）'],
  ['raffle', 'maid_outfit/cat_ears/helmet', '女僕頭套（貓耳）']
]

const accessoryPage4Seeds: AccessorySeed[] = [
  ['raffle', 'maid_outfit/cat_ears/chest', '女僕身套（貓耳）'],
  ['raffle', 'maid_outfit/cat_ears/leggings', '女僕腿套（貓耳）'],
  ['raffle', 'maid_outfit/cat_ears/boots', '女僕腳套（貓耳）'],
  ['raffle', 'maid_outfit/red_knot/helmet', '女僕頭套（緞帶）'],
  ['raffle', 'maid_outfit/red_knot/chest', '女僕身套（緞帶）'],
  ['raffle', 'maid_outfit/red_knot/leggings', '女僕腿套（緞帶）'],
  ['raffle', 'maid_outfit/red_knot/boots', '女僕腳套（緞帶）'],
  ['raffle', 'bamboo_broom', '竹掃把'],
  ['raffle', 'cat_crossbow/white', '貓咪弩（白貓）'],
  ['raffle', 'cat_crossbow/all_black', '貓咪弩（黑貓）'],
  ['raffle', 'cat_crossbow/black', '貓咪弩（西服貓）'],
  ['raffle', 'cat_crossbow/british_shorthair', '貓咪弩（英國短毛貓）'],
  ['raffle', 'cat_crossbow/calico', '貓咪弩（花貓）'],
  ['raffle', 'cat_crossbow/jellie', '貓咪弩（Jellie）'],
  ['raffle', 'cat_crossbow/persian', '貓咪弩（波斯）'],
  ['raffle', 'cat_crossbow/ragdoll', '貓咪弩（布偶）'],
  ['raffle', 'cat_crossbow/red', '貓咪弩（紅虎斑）'],
  ['raffle', 'cat_crossbow/siamese', '貓咪弩（暹羅）'],
  ['raffle', 'cat_crossbow/tabby', '貓咪弩（虎斑）'],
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

const allAccessoryItems: FieldGuideItem[] = [
  ...accessoryPage1Seeds,
  ...accessoryPage2Seeds,
  ...accessoryPage3Seeds,
  ...accessoryPage4Seeds
].map(createAccessoryItem)

export const accessoryPages = paginateItems(allAccessoryItems, 45)
export const [
  accessoryPage1,
  accessoryPage2,
  accessoryPage3,
  accessoryPage4,
  accessoryPage5
] = accessoryPages
