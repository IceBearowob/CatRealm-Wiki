export type ModeCategoryId = 'pve' | 'pvp' | 'task' | 'limited' | 'festival'

export interface ModeItemDefinition {
  id: string
  rawName: string
  title: string
  tile0: string
  tile1: string
  link: string
  ready?: boolean
}

export interface ModeCategoryDefinition {
  id: ModeCategoryId
  rawName: string
  title: string
  lore: string
  icon: string
  modes: readonly ModeItemDefinition[]
}

export const MODE_CATEGORIES: readonly ModeCategoryDefinition[] = [
  {
    id: 'pve',
    rawName: 'PvE',
    title: '&f&lPvE',
    lore: '&f 挑戰怪物與關卡\n\n&7  首領試煉\n&7  迷宮遠征（測試中）',
    icon: '/textures/item/menu/root/mode/category/pve.png',
    modes: [
      {
        id: 'boss_trial',
        rawName: '首領試煉',
        title: '&f首領試煉',
        tile0: '/textures/item/menu/root/mode/boss_trial__tile_0.png',
        tile1: '/textures/item/menu/root/mode/boss_trial__tile_1.png',
        link: '/mechanics/mode/boss-trial',
        ready: true
      },
      {
        id: 'infinite_labyrinth',
        rawName: '迷宮遠征（測試中）',
        title: '&f迷宮遠征（測試中）',
        tile0: '/textures/item/menu/root/mode/infinite_labyrinth__tile_0.png',
        tile1: '/textures/item/menu/root/mode/infinite_labyrinth__tile_1.png',
        link: '/mechanics/mode/infinite-labyrinth',
        ready: true
      }
    ]
  },
  {
    id: 'pvp',
    rawName: 'PvP',
    title: '&f&lPvP',
    lore: '&f 和其他玩家一較高下\n\n&7  小遊戲場\n&7  對戰訓練\n&7  日本麻將',
    icon: '/textures/item/menu/root/mode/category/pvp.png',
    modes: [
      {
        id: 'mini_games',
        rawName: '小遊戲場',
        title: '&f小遊戲場',
        tile0: '/textures/item/menu/root/mode/mini_games__tile_0.png',
        tile1: '/textures/item/menu/root/mode/mini_games__tile_1.png',
        link: '/mechanics/mode/mini-games',
        ready: true
      },
      {
        id: 'pvp_training',
        rawName: '對戰訓練',
        title: '&f對戰訓練',
        tile0: '/textures/item/menu/root/mode/pvp_training__tile_0.png',
        tile1: '/textures/item/menu/root/mode/pvp_training__tile_1.png',
        link: '/mechanics/mode/pvp-training',
        ready: true
      },
      {
        id: 'japanese_mahjong',
        rawName: '日本麻將',
        title: '&f日本麻將',
        tile0: '/textures/item/menu/root/mode/japanese_mahjong__tile_0.png',
        tile1: '/textures/item/menu/root/mode/japanese_mahjong__tile_1.png',
        link: '/mechanics/mode/japanese-mahjong',
        ready: true
      }
    ]
  },
  {
    id: 'task',
    rawName: '任務與休閒',
    title: '&f&l任務與休閒',
    lore: '&f 任務挑戰與休閒遊玩\n\n&7  緊急任務\n&7  悠閒釣魚\n&7  休閒跑酷',
    icon: '/textures/item/menu/root/mode/category/task.png',
    modes: [
      {
        id: 'emergency_task',
        rawName: '緊急任務',
        title: '&f緊急任務',
        tile0: '/textures/item/menu/root/mode/emergency_task__tile_0.png',
        tile1: '/textures/item/menu/root/mode/emergency_task__tile_1.png',
        link: '/mechanics/mode/emergency-task',
        ready: true
      },
      {
        id: 'leisure_fishing',
        rawName: '悠閒釣魚',
        title: '&f悠閒釣魚',
        tile0: '/textures/item/menu/root/mode/leisure_fishing__tile_0.png',
        tile1: '/textures/item/menu/root/mode/leisure_fishing__tile_1.png',
        link: '/mechanics/mode/leisure-fishing',
        ready: true
      },
      {
        id: 'leisure_parkour',
        rawName: '休閒跑酷',
        title: '&f休閒跑酷',
        tile0: '/textures/item/menu/root/mode/leisure_parkour__tile_0.png',
        tile1: '/textures/item/menu/root/mode/leisure_parkour__tile_1.png',
        link: '/mechanics/mode/leisure-parkour',
        ready: true
      }
    ]
  },
  {
    id: 'limited',
    rawName: '活動',
    title: '&f&l活動',
    lore: '&f 定期舉辦的比賽\n\n&7  天魔滅世（實驗性）\n&7  天魔滅世',
    icon: '/textures/item/menu/root/mode/category/limited.png',
    modes: [
      {
        id: 'armageddon_war_trial',
        rawName: '天魔滅世（實驗性）',
        title: '&f天魔滅世（實驗性）',
        tile0: '/textures/item/menu/root/mode/armageddon_war_trial__tile_0.png',
        tile1: '/textures/item/menu/root/mode/armageddon_war_trial__tile_1.png',
        link: '/mechanics/mode/armageddon-trial',
        ready: true
      },
      {
        id: 'armageddon_war',
        rawName: '天魔滅世',
        title: '&f天魔滅世',
        tile0: '/textures/item/menu/root/mode/armageddon_war__tile_0.png',
        tile1: '/textures/item/menu/root/mode/armageddon_war__tile_1.png',
        link: '/mechanics/mode/armageddon',
        ready: true
      }
    ]
  },
  {
    id: 'festival',
    rawName: '節慶',
    title: '&f&l節慶',
    lore: '&f 季節限定活動模式\n\n&7  周年快樂\n&7  聖誕快樂',
    icon: '/textures/item/menu/root/mode/category/festival.png',
    modes: [
      {
        id: 'happy_anniversary',
        rawName: '周年快樂',
        title: '&f周年快樂',
        tile0: '/textures/item/menu/root/mode/happy_anniversary__tile_0.png',
        tile1: '/textures/item/menu/root/mode/happy_anniversary__tile_1.png',
        link: '/mechanics/mode/happy-anniversary',
        ready: true
      },
      {
        id: 'merry_christmas',
        rawName: '聖誕快樂',
        title: '&f聖誕快樂',
        tile0: '/textures/item/menu/root/mode/merry_christmas__tile_0.png',
        tile1: '/textures/item/menu/root/mode/merry_christmas__tile_1.png',
        link: '/mechanics/mode/merry-christmas',
        ready: true
      }
    ]
  }
]
