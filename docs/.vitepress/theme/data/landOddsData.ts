export type LandOddsDimension = 'overworld' | 'nether' | 'end'
export type LandOddsKind = 'biome' | 'structure' | 'mana'

export interface LandOddsItem {
  id: string
  name: string
  rawName: string
  icon: string
  dimension: LandOddsDimension
  kind: LandOddsKind
  totalRate: string
  mediumRate?: string
  largeRate: string
  lore: string
}

export const LAND_ODDS_SUMMARY = {
  rawName: '抽選機率',
  title: '&f抽選機率',
  lore:
    '&f主世界 隨機空島 &691.50%\n' +
    '&7  生態域空島 45.75%\n' +
    '&7  結構空島 45.75%\n' +
    '&f地獄 隨機空島 &66.00%\n' +
    '&f終界 隨機空島 &62.00%\n' +
    '&f主世界 魔力空島 &60.50%'
}

const DIMENSION_LABELS: Record<LandOddsDimension, string> = {
  overworld: '主世界',
  nether: '地獄',
  end: '終界'
}

function buildOddsItem(
  id: string,
  rawName: string,
  icon: string,
  dimension: LandOddsDimension,
  kind: LandOddsKind,
  totalRate: string,
  largeRate: string,
  mediumRate?: string
): LandOddsItem {
  const sizeLine = mediumRate
    ? `&#888888中型 ${mediumRate}  大型 ${largeRate}`
    : `&#888888大型 ${largeRate}`

  const typeLabel =
    kind === 'mana' ? '主世界 魔力空島' : `${DIMENSION_LABELS[dimension]} 隨機空島`

  return {
    id,
    name: `&f${rawName}`,
    rawName,
    icon,
    dimension,
    kind,
    totalRate,
    mediumRate,
    largeRate,
    lore: `&7出現機率 ${totalRate}\n${sizeLine}\n\n&7${typeLabel}`
  }
}

export const LAND_ODDS_PAGE_1: LandOddsItem[] = [
  // 43 種主世界生態域空島（各 1.06%：中型 0.85% / 大型 0.21%）
  buildOddsItem('badlands', '惡地', '/textures/item/field_guide/island/badlands.png', 'overworld', 'biome', '1.06%', '0.21%', '0.85%'),
  buildOddsItem('bamboo_jungle', '竹林', '/textures/item/field_guide/island/bamboo_jungle.png', 'overworld', 'biome', '1.06%', '0.21%', '0.85%'),
  buildOddsItem('birch_forest', '樺木森林', '/textures/item/field_guide/island/birch_forest.png', 'overworld', 'biome', '1.06%', '0.21%', '0.85%'),
  buildOddsItem('cherry_grove', '櫻花樹林', '/textures/item/field_guide/island/cherry_grove.png', 'overworld', 'biome', '1.06%', '0.21%', '0.85%'),
  buildOddsItem('dappled_forest', '斑駁森林', '/textures/item/field_guide/island/dappled_forest.png', 'overworld', 'biome', '1.06%', '0.21%', '0.85%'),
  buildOddsItem('dark_forest', '黑森林', '/textures/item/field_guide/island/dark_forest.png', 'overworld', 'biome', '1.06%', '0.21%', '0.85%'),
  buildOddsItem('deep_dark', '深淵', '/textures/item/field_guide/island/deep_dark.png', 'overworld', 'biome', '1.06%', '0.21%', '0.85%'),
  buildOddsItem('desert', '沙漠', '/textures/item/field_guide/island/desert.png', 'overworld', 'biome', '1.06%', '0.21%', '0.85%'),
  buildOddsItem('dripstone_caves', '鐘乳石洞窟', '/textures/item/field_guide/island/dripstone_caves.png', 'overworld', 'biome', '1.06%', '0.21%', '0.85%'),
  buildOddsItem('eroded_badlands', '侵蝕惡地', '/textures/item/field_guide/island/eroded_badlands.png', 'overworld', 'biome', '1.06%', '0.21%', '0.85%'),
  buildOddsItem('flower_forest', '繁花森林', '/textures/item/field_guide/island/flower_forest.png', 'overworld', 'biome', '1.06%', '0.21%', '0.85%'),
  buildOddsItem('forest', '森林', '/textures/item/field_guide/island/forest.png', 'overworld', 'biome', '1.06%', '0.21%', '0.85%'),
  buildOddsItem('frozen_peaks', '霜凍山峰', '/textures/item/field_guide/island/frozen_peaks.png', 'overworld', 'biome', '1.06%', '0.21%', '0.85%'),
  buildOddsItem('grove', '雪林', '/textures/item/field_guide/island/grove.png', 'overworld', 'biome', '1.06%', '0.21%', '0.85%'),
  buildOddsItem('ice_caves', '寒冰洞窟', '/textures/item/field_guide/island/ice_caves.png', 'overworld', 'biome', '1.06%', '0.21%', '0.85%'),
  buildOddsItem('ice_spikes', '冰刺', '/textures/item/field_guide/island/ice_spikes.png', 'overworld', 'biome', '1.06%', '0.21%', '0.85%'),
  buildOddsItem('jagged_peaks', '尖峭山峰', '/textures/item/field_guide/island/jagged_peaks.png', 'overworld', 'biome', '1.06%', '0.21%', '0.85%'),
  buildOddsItem('jungle', '叢林', '/textures/item/field_guide/island/jungle.png', 'overworld', 'biome', '1.06%', '0.21%', '0.85%'),
  buildOddsItem('lush_caves', '蒼鬱洞窟', '/textures/item/field_guide/island/lush_caves.png', 'overworld', 'biome', '1.06%', '0.21%', '0.85%'),
  buildOddsItem('mangrove_swamp', '紅樹林沼澤', '/textures/item/field_guide/island/mangrove_swamp.png', 'overworld', 'biome', '1.06%', '0.21%', '0.85%'),
  buildOddsItem('meadow', '草甸', '/textures/item/field_guide/island/meadow.png', 'overworld', 'biome', '1.06%', '0.21%', '0.85%'),
  buildOddsItem('mushroom_fields', '蘑菇地', '/textures/item/field_guide/island/mushroom_fields.png', 'overworld', 'biome', '1.06%', '0.21%', '0.85%'),
  buildOddsItem('old_growth_birch_forest', '原生樺木森林', '/textures/item/field_guide/island/old_growth_birch_forest.png', 'overworld', 'biome', '1.06%', '0.21%', '0.85%'),
  buildOddsItem('old_growth_pine_taiga', '原生松木針葉林', '/textures/item/field_guide/island/old_growth_pine_taiga.png', 'overworld', 'biome', '1.06%', '0.21%', '0.85%'),
  buildOddsItem('old_growth_spruce_taiga', '原生杉木針葉林', '/textures/item/field_guide/island/old_growth_spruce_taiga.png', 'overworld', 'biome', '1.06%', '0.21%', '0.85%'),
  buildOddsItem('pale_garden', '蒼白之園', '/textures/item/field_guide/island/pale_garden.png', 'overworld', 'biome', '1.06%', '0.21%', '0.85%'),
  buildOddsItem('plains', '平原', '/textures/item/field_guide/island/plains.png', 'overworld', 'biome', '1.06%', '0.21%', '0.85%'),
  buildOddsItem('savanna', '莽原', '/textures/item/field_guide/island/savanna.png', 'overworld', 'biome', '1.06%', '0.21%', '0.85%'),
  buildOddsItem('savanna_plateau', '莽原高地', '/textures/item/field_guide/island/savanna_plateau.png', 'overworld', 'biome', '1.06%', '0.21%', '0.85%'),
  buildOddsItem('snowy_plains', '雪原', '/textures/item/field_guide/island/snowy_plains.png', 'overworld', 'biome', '1.06%', '0.21%', '0.85%'),
  buildOddsItem('snowy_slopes', '雪坡', '/textures/item/field_guide/island/snowy_slopes.png', 'overworld', 'biome', '1.06%', '0.21%', '0.85%'),
  buildOddsItem('snowy_taiga', '冰雪針葉林', '/textures/item/field_guide/island/snowy_taiga.png', 'overworld', 'biome', '1.06%', '0.21%', '0.85%'),
  buildOddsItem('sparse_jungle', '稀疏叢林', '/textures/item/field_guide/island/sparse_jungle.png', 'overworld', 'biome', '1.06%', '0.21%', '0.85%'),
  buildOddsItem('stony_peaks', '裸岩山峰', '/textures/item/field_guide/island/stony_peaks.png', 'overworld', 'biome', '1.06%', '0.21%', '0.85%'),
  buildOddsItem('sulfur_caves', '硫磺洞窟', '/textures/item/field_guide/island/sulfur_caves.png', 'overworld', 'biome', '1.06%', '0.21%', '0.85%'),
  buildOddsItem('sunflower_plains', '向日葵平原', '/textures/item/field_guide/island/sunflower_plains.png', 'overworld', 'biome', '1.06%', '0.21%', '0.85%'),
  buildOddsItem('swamp', '沼澤', '/textures/item/field_guide/island/swamp.png', 'overworld', 'biome', '1.06%', '0.21%', '0.85%'),
  buildOddsItem('taiga', '針葉林', '/textures/item/field_guide/island/taiga.png', 'overworld', 'biome', '1.06%', '0.21%', '0.85%'),
  buildOddsItem('windswept_forest', '風蝕森林', '/textures/item/field_guide/island/windswept_forest.png', 'overworld', 'biome', '1.06%', '0.21%', '0.85%'),
  buildOddsItem('windswept_gravelly_hills', '風蝕礫質丘陵', '/textures/item/field_guide/island/windswept_gravelly_hills.png', 'overworld', 'biome', '1.06%', '0.21%', '0.85%'),
  buildOddsItem('windswept_hills', '風蝕丘陵', '/textures/item/field_guide/island/windswept_hills.png', 'overworld', 'biome', '1.06%', '0.21%', '0.85%'),
  buildOddsItem('windswept_savanna', '風蝕莽原', '/textures/item/field_guide/island/windswept_savanna.png', 'overworld', 'biome', '1.06%', '0.21%', '0.85%'),
  buildOddsItem('wooded_badlands', '疏林惡地', '/textures/item/field_guide/island/wooded_badlands.png', 'overworld', 'biome', '1.06%', '0.21%', '0.85%'),
  // 前 2 個主世界結構空島
  buildOddsItem('village', '村莊', '/textures/item/random_island/structure/village.png', 'overworld', 'structure', '4.49%', '0.83%', '3.66%'),
  buildOddsItem('desert_pyramid', '沙漠神殿', '/textures/item/random_island/structure/desert_pyramid.png', 'overworld', 'structure', '4.49%', '0.83%', '3.66%')
]

export const LAND_ODDS_PAGE_2: LandOddsItem[] = [
  buildOddsItem('jungle_pyramid', '叢林神廟', '/textures/item/random_island/structure/jungle_pyramid.png', 'overworld', 'structure', '4.49%', '0.83%', '3.66%'),
  buildOddsItem('swamp_hut', '沼澤小屋', '/textures/item/random_island/structure/swamp_hut.png', 'overworld', 'structure', '4.49%', '0.83%', '3.66%'),
  buildOddsItem('pillager_outpost', '掠奪者前哨站', '/textures/item/random_island/structure/pillager_outpost.png', 'overworld', 'structure', '4.49%', '0.83%', '3.66%'),
  buildOddsItem('trail_ruins', '古蹟廢墟', '/textures/item/random_island/structure/trail_ruins.png', 'overworld', 'structure', '4.49%', '0.83%', '3.66%'),
  buildOddsItem('stronghold', '要塞', '/textures/item/random_island/structure/stronghold.png', 'overworld', 'structure', '4.49%', '0.83%', '3.66%'),
  buildOddsItem('trial_chambers', '試煉密室', '/textures/item/random_island/structure/trial_chambers.png', 'overworld', 'structure', '4.49%', '0.83%', '3.66%'),
  buildOddsItem('ancient_city', '遠古城市', '/textures/item/random_island/structure/ancient_city.png', 'overworld', 'structure', '4.49%', '0.83%', '3.66%'),
  buildOddsItem('mansion', '綠林府邸', '/textures/item/random_island/structure/mansion.png', 'overworld', 'structure', '0.83%', '0.83%'),
  buildOddsItem('monument', '海底神殿', '/textures/item/random_island/structure/monument.png', 'overworld', 'structure', '4.49%', '0.83%', '3.66%'),
  buildOddsItem('fortress', '地獄要塞', '/textures/item/random_island/structure/fortress.png', 'nether', 'structure', '3.00%', '0.60%', '2.40%'),
  buildOddsItem('bastion_remnant', '堡壘遺蹟', '/textures/item/random_island/structure/bastion_remnant.png', 'nether', 'structure', '3.00%', '0.60%', '2.40%'),
  buildOddsItem('end_city', '終界城', '/textures/item/random_island/structure/end_city.png', 'end', 'structure', '2.00%', '0.40%', '1.60%'),
  buildOddsItem('mana_island', '魔力空島', '/textures/item/field_guide/island/mana_island.png', 'overworld', 'mana', '0.50%', '0.10%', '0.40%')
]

export const LAND_ODDS_PAGES: LandOddsItem[][] = [LAND_ODDS_PAGE_1, LAND_ODDS_PAGE_2]
