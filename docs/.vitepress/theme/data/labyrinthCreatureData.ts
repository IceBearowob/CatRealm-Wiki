export type LabyrinthZoneId =
  | 'lost_library'
  | 'root_caverns'
  | 'clockwork_works'
  | 'echo_catacombs'
  | 'forge_depths'
  | 'starsea_cloister'
  | 'lightless_expanse'

export type LabyrinthZoneName =
  | '藏書迷廊'
  | '根脈洞窟'
  | '齒輪機關'
  | '迴響墓穴'
  | '熔爐深處'
  | '星海迴廊'
  | '無光之境'

export type LabyrinthFriendlyTier = 'common' | 'rare' | 'legendary' | 'mythic'

export interface LabyrinthZoneInfo {
  id: LabyrinthZoneId
  name: LabyrinthZoneName
  floorRange: string
  mobFloors: string
  bossFloor: number
  bossKey: string
  bossName: string
}

export interface LabyrinthFriendlyCreature {
  key: string
  name: string
  shinyName: string
  zoneId: LabyrinthZoneId
  zone: LabyrinthZoneName
  floorRange: string
  tier: LabyrinthFriendlyTier
  canTeleport: boolean
  modelImage: string
  shinyModelImage: string
  bottleIcon: string
  shinyBottleIcon: string
}

export interface LabyrinthHostileMob {
  key: string
  name: string
  zoneId: LabyrinthZoneId | 'all'
  zone: LabyrinthZoneName | '全區出口'
  floors: string
  isMimic: boolean
  manaRestore: number
  modelImage: string
}

export interface LabyrinthBossCreature {
  key: string
  name: string
  zoneId: LabyrinthZoneId
  zone: LabyrinthZoneName
  floor: number
  isFinalBoss: boolean
  manaRestore: number
  specialNote?: string
  modelImage: string
}

export const LABYRINTH_ZONES: readonly LabyrinthZoneInfo[] = [
  {
    id: 'lost_library',
    name: '藏書迷廊',
    floorRange: '第 1～5 層',
    mobFloors: '第 1～4 層',
    bossFloor: 5,
    bossKey: 'curator',
    bossName: '典藏館長'
  },
  {
    id: 'root_caverns',
    name: '根脈洞窟',
    floorRange: '第 6～10 層',
    mobFloors: '第 6～9 層',
    bossFloor: 10,
    bossKey: 'rootguardian',
    bossName: '古根守衛'
  },
  {
    id: 'clockwork_works',
    name: '齒輪機關',
    floorRange: '第 11～15 層',
    mobFloors: '第 11～14 層',
    bossFloor: 15,
    bossKey: 'steamcolossus',
    bossName: '蒸汽巨像'
  },
  {
    id: 'echo_catacombs',
    name: '迴響墓穴',
    floorRange: '第 16～20 層',
    mobFloors: '第 16～19 層',
    bossFloor: 20,
    bossKey: 'cryptpriest',
    bossName: '墓穴主祭'
  },
  {
    id: 'forge_depths',
    name: '熔爐深處',
    floorRange: '第 21～25 層',
    mobFloors: '第 21～24 層',
    bossFloor: 25,
    bossKey: 'forgemaster',
    bossName: '熔爐巨匠'
  },
  {
    id: 'starsea_cloister',
    name: '星海迴廊',
    floorRange: '第 26～30 層',
    mobFloors: '第 26～29 層',
    bossFloor: 30,
    bossKey: 'skywarden',
    bossName: '天穹守望者'
  },
  {
    id: 'lightless_expanse',
    name: '無光之境',
    floorRange: '第 31～35 層',
    mobFloors: '第 31～34 層',
    bossFloor: 35,
    bossKey: 'lightlessking',
    bossName: '無光君主'
  }
]

const ZONE_BY_ID: Record<LabyrinthZoneId, LabyrinthZoneInfo> = Object.fromEntries(
  LABYRINTH_ZONES.map((z) => [z.id, z])
) as Record<LabyrinthZoneId, LabyrinthZoneInfo>

type FriendlySeed = readonly [
  key: string,
  name: string,
  zoneId: LabyrinthZoneId,
  tier: LabyrinthFriendlyTier
]

// 順序與 creatureData.ts 的迷宮奇幻生物保持完全一致
const FRIENDLY_SEEDS: readonly FriendlySeed[] = [
  // 藏書迷廊
  ['lantern_bat', '燈籠蝠', 'lost_library', 'common'],
  ['pebble_armadillo', '碎石犰狳', 'lost_library', 'common'],
  ['ash_rabbit', '灰燼兔', 'lost_library', 'common'],
  ['crystal_cat', '水晶貓', 'lost_library', 'rare'],
  // 根脈洞窟
  ['moss_frog', '苔光蛙', 'root_caverns', 'common'],
  ['leafwing_parrot', '葉羽鸚鵡', 'root_caverns', 'common'],
  ['mushling_calf', '菇菇小牛', 'root_caverns', 'rare'],
  ['ruin_cat', '遺跡貓', 'root_caverns', 'rare'],
  // 齒輪機關
  ['lichen_fox', '螢蘚狐', 'clockwork_works', 'common'],
  ['copper_armadillo', '銅鏽犰狳', 'clockwork_works', 'rare'],
  ['gem_frog', '寶石蛙', 'clockwork_works', 'rare'],
  ['goldvein_rabbit', '金脈兔', 'clockwork_works', 'legendary'],
  // 迴響墓穴
  ['sculk_frog', '伏聆蛙', 'echo_catacombs', 'rare'],
  ['echo_bat', '迴響蝠', 'echo_catacombs', 'rare'],
  ['hush_allay', '靜默悅靈', 'echo_catacombs', 'legendary'],
  // 熔爐深處
  ['ember_rabbit', '餘燼兔', 'forge_depths', 'rare'],
  ['cozy_strider', '暖爐熾足獸', 'forge_depths', 'legendary'],
  ['flamewing_parrot', '火羽鸚鵡', 'forge_depths', 'legendary'],
  // 星海迴廊
  ['void_allay', '虛空悅靈', 'starsea_cloister', 'legendary'],
  ['stardust_fox', '星塵狐', 'starsea_cloister', 'legendary'],
  ['tiny_happy_ghast', '迷你快樂幽靈', 'starsea_cloister', 'mythic'],
  // 無光之境
  ['shade_cat', '影子貓', 'lightless_expanse', 'legendary'],
  ['dream_panda', '夢遊貓熊', 'lightless_expanse', 'mythic'],
  ['ancient_snifflet', '遠古小嗅探獸', 'lightless_expanse', 'mythic']
]

export const LABYRINTH_FRIENDLY_CREATURES: readonly LabyrinthFriendlyCreature[] = FRIENDLY_SEEDS.map(
  ([key, name, zoneId, tier]) => {
    const zoneInfo = ZONE_BY_ID[zoneId]
    return {
      key,
      name,
      shinyName: `異色${name}`,
      zoneId,
      zone: zoneInfo.name,
      floorRange: zoneInfo.floorRange,
      tier,
      canTeleport: tier !== 'common',
      modelImage: `/images/creatures/labyrinth_creature_${key}.png`,
      shinyModelImage: `/images/creatures/labyrinth_creature_${key}_shiny.png`,
      bottleIcon: `/textures/item/custom/infinite_labyrinth/bottle/${key}.png`,
      shinyBottleIcon: `/textures/item/custom/infinite_labyrinth/bottle/${key}_shiny.png`
    }
  }
)

type HostileSeed = readonly [
  key: string,
  name: string,
  zoneId: LabyrinthZoneId | 'all'
]

const HOSTILE_SEEDS: readonly HostileSeed[] = [
  // 藏書迷廊
  ['bookmite', '書蠹', 'lost_library'],
  ['pagecrane', '飛頁', 'lost_library'],
  ['warden', '守書傀儡', 'lost_library'],
  ['lamplighter', '提燈館員', 'lost_library'],
  ['binder', '裝訂匠', 'lost_library'],
  // 根脈洞窟
  ['rootdigger', '根鬚掘者', 'root_caverns'],
  ['sporeling', '孢子菇人', 'root_caverns'],
  ['mossbeetle', '苔甲蟲', 'root_caverns'],
  ['rootcentipede', '根蜈蚣', 'root_caverns'],
  ['sporemother', '孢蕈母', 'root_caverns'],
  // 齒輪機關
  ['clockdriller', '發條鑽頭工', 'clockwork_works'],
  ['gearbow', '齒輪弩手', 'clockwork_works'],
  ['sentinel', '巡邏哨兵', 'clockwork_works'],
  ['fusebeetle', '引信甲蟲', 'clockwork_works'],
  ['repairbot', '修繕機', 'clockwork_works'],
  // 迴響墓穴
  ['frostkeeper', '霜骨守墓人', 'echo_catacombs'],
  ['echowraith', '迴聲幽魂', 'echo_catacombs'],
  ['blindbeast', '聽聲盲獸', 'echo_catacombs'],
  ['chainbearer', '鍊棺人', 'echo_catacombs'],
  ['bellhunter', '骨鈴獵手', 'echo_catacombs'],
  // 熔爐深處
  ['slagimp', '熔渣小鬼', 'forge_depths'],
  ['anvilbeast', '鐵砧獸', 'forge_depths'],
  ['slageel', '渣鰻', 'forge_depths'],
  ['shieldguard', '鑄鐵盾衛', 'forge_depths'],
  ['emberacolyte', '火種侍者', 'forge_depths'],
  // 星海迴廊
  ['stardust', '星屑精', 'starsea_cloister'],
  ['voidweaver', '虛空織者', 'starsea_cloister'],
  ['starseer', '星位術士', 'starsea_cloister'],
  ['resonantpylon', '共鳴晶柱', 'starsea_cloister'],
  ['eclipseserpent', '環蝕蛇', 'starsea_cloister'],
  // 無光之境
  ['shade', '影行者', 'lightless_expanse'],
  ['lurker', '盲眼潛伏者', 'lightless_expanse'],
  ['lightmoth', '噬光蛾', 'lightless_expanse'],
  ['shackler', '影縛者', 'lightless_expanse'],
  ['faceless', '無面者', 'lightless_expanse'],
  // 全區出口特殊敵人
  ['mimic', '寶箱怪', 'all']
]

export const LABYRINTH_HOSTILE_MOBS: readonly LabyrinthHostileMob[] = HOSTILE_SEEDS.map(
  ([key, name, zoneId]) => {
    const isMimic = key === 'mimic'
    if (zoneId === 'all') {
      return {
        key,
        name,
        zoneId: 'all',
        zone: '全區出口',
        floors: '普通層出口（25% 機率）',
        isMimic,
        manaRestore: 19.2,
        modelImage: `/images/creatures/labyrinth_${key}.png`
      }
    }
    const zoneInfo = ZONE_BY_ID[zoneId]
    return {
      key,
      name,
      zoneId,
      zone: zoneInfo.name,
      floors: zoneInfo.mobFloors,
      isMimic,
      manaRestore: 9.6,
      modelImage: `/images/creatures/labyrinth_${key}.png`
    }
  }
)

export const LABYRINTH_BOSS_CREATURES: readonly LabyrinthBossCreature[] = LABYRINTH_ZONES.map(
  (zoneInfo) => {
    const isFinalBoss = zoneInfo.bossKey === 'lightlessking'
    return {
      key: zoneInfo.bossKey,
      name: zoneInfo.bossName,
      zoneId: zoneInfo.id,
      zone: zoneInfo.name,
      floor: zoneInfo.bossFloor,
      isFinalBoss,
      manaRestore: isFinalBoss ? 80 : 19.2,
      specialNote: isFinalBoss
        ? '遇到站在高處、近身打不到的玩家時，會施放「暗影突刺」；須留意腳下的預警並及時走出範圍。打倒即算通關，本層僅會出現撤離陣。'
        : undefined,
      modelImage: `/images/creatures/labyrinth_${zoneInfo.bossKey}.png`
    }
  }
)
