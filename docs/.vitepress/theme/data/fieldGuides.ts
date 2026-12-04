import type { FieldGuideItem } from './types'
import { accessoryPages } from './accessoryData'
import { breakthroughPages } from './breakthroughData'
import { creaturePages } from './creatureData'
import { islandPages } from './islandData'
import { materialPages } from './materialData'
import { plushPages } from './plushData'
import { recipePages } from './recipeData'

export type FieldGuideCategory =
  | 'creature'
  | 'material'
  | 'recipe'
  | 'enchant'
  | 'accessory'
  | 'plush'
  | 'island'

export interface FieldGuideDefinition {
  id: FieldGuideCategory
  rawName: string
  name: string
  menuIcon: string
  bg: string
  link: string
  pages: FieldGuideItem[][]
}

export const FIELD_GUIDE_LIST: readonly FieldGuideDefinition[] = [
  {
    id: 'creature',
    rawName: '生物圖鑑',
    name: '&f生物圖鑑',
    menuIcon: '/textures/item/menu/field_guide/creature.png',
    bg: '/textures/gui/field_guide/creature.png',
    link: '/guide/creature',
    pages: creaturePages
  },
  {
    id: 'material',
    rawName: '素材圖鑑',
    name: '&f素材圖鑑',
    menuIcon: '/textures/item/menu/field_guide/material.png',
    bg: '/textures/gui/field_guide/material.png',
    link: '/guide/material',
    pages: materialPages
  },
  {
    id: 'recipe',
    rawName: '食譜圖鑑',
    name: '&f食譜圖鑑',
    menuIcon: '/textures/item/menu/field_guide/recipe.png',
    bg: '/textures/gui/field_guide/recipe.png',
    link: '/guide/recipe',
    pages: recipePages
  },
  {
    id: 'enchant',
    rawName: '突破圖鑑',
    name: '&f突破圖鑑',
    menuIcon: '/textures/item/menu/field_guide/enchant.png',
    bg: '/textures/gui/field_guide/enchant.png',
    link: '/guide/enchant',
    pages: breakthroughPages
  },
  {
    id: 'accessory',
    rawName: '飾品圖鑑',
    name: '&f飾品圖鑑',
    menuIcon: '/textures/item/menu/field_guide/accessory.png',
    bg: '/textures/gui/field_guide/accessory.png',
    link: '/guide/accessory',
    pages: accessoryPages
  },
  {
    id: 'plush',
    rawName: '玩偶圖鑑',
    name: '&f玩偶圖鑑',
    menuIcon: '/textures/item/menu/field_guide/plush.png',
    bg: '/textures/gui/field_guide/plush.png',
    link: '/guide/plush',
    pages: plushPages
  },
  {
    id: 'island',
    rawName: '空島圖鑑',
    name: '&f空島圖鑑',
    menuIcon: '/textures/item/menu/field_guide/island.png',
    bg: '/textures/gui/field_guide/island.png',
    link: '/guide/island',
    pages: islandPages
  }
]

export const FIELD_GUIDE_MAP = Object.fromEntries(
  FIELD_GUIDE_LIST.map((guide) => [guide.id, guide])
) as Record<FieldGuideCategory, FieldGuideDefinition>
