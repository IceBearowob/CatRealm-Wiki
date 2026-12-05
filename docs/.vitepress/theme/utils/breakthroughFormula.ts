import type { BtSimStone } from '../data/breakthroughSimulatorData'

export const ROMAN = ['I', 'II', 'III', 'IV', 'V']

// 先消除浮點誤差（例如 1.05 * 100），再四捨五入
const roundCost = (v: number) => Math.round(Math.round(v * 1e6) / 1e6)

/** 第 lv 級所需鑽石 = round(起始鑽石 × 鑽石倍率^(lv-1)) */
export function getDiamondCost(s: BtSimStone, lv: number): number {
  return s.diamondMult ? roundCost(s.baseDiamonds * s.diamondMult ** (lv - 1)) : s.baseDiamonds
}

/** 第 lv 級所需經驗等級 = round(起始等級 × 等級倍率^(lv-1)) */
export function getLevelCost(s: BtSimStone, lv: number): number {
  return s.levelMult ? roundCost(s.baseLevels * s.levelMult ** (lv - 1)) : s.baseLevels
}

/** 第 lv 級突破成功率（若有特例表則優先採用，否則為 round(P1 × (PN / P1)^((lv - 1) / (N - 1)))） */
export function getSuccessChance(s: BtSimStone, lv: number): number {
  const idx = Math.min(Math.max(1, lv), s.maxLevel) - 1
  if (s.chanceOverrides && s.chanceOverrides[idx] !== undefined) {
    return s.chanceOverrides[idx]
  }
  if (s.maxLevel <= 1 || lv <= 1) return s.baseChance
  if (lv >= s.maxLevel) return s.finalChance
  return roundCost(s.baseChance * (s.finalChance / s.baseChance) ** ((lv - 1) / (s.maxLevel - 1)))
}

const CHANCE_ICONS = [
  '/textures/item/menu/enchant_breakthrough/chance/1.png',
  '/textures/item/menu/enchant_breakthrough/chance/2.png',
  '/textures/item/menu/enchant_breakthrough/chance/3.png',
  '/textures/item/menu/enchant_breakthrough/chance/4.png',
  '/textures/item/menu/enchant_breakthrough/chance/5.png',
  '/textures/item/menu/enchant_breakthrough/chance/6.png',
  '/textures/item/menu/enchant_breakthrough/chance/7.png'
]

export function getChanceIcon(chance: number): string {
  return CHANCE_ICONS[Math.min(7, Math.max(1, Math.round(chance / 12.5))) - 1]
}
