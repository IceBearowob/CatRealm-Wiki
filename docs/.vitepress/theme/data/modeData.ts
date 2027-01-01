export type ModeCategoryId = 'pve' | 'pvp' | 'task' | 'limited' | 'festival' | 'plaza'

export interface ModeItemDefinition {
  id: string
  rawName: string
  title: string
  lore: string
  tile0: string
  tile1: string
  link?: string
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
    lore: '&f 挑戰怪物與關卡\n\n&7  首領試煉\n&7  迷宮遠征',
    icon: '/textures/item/menu/root/mode/category/pve.png',
    modes: [
      {
        id: 'boss_trial',
        rawName: '首領試煉',
        title: '&f首領試煉',
        lore:
          '&f打倒隨機一組首領，開啟全隊共享的寶箱！\n\n' +
          '[check] &f死亡時背包物品不會掉落\n' +
          '[warning] &f全隊每死一次，掉落率就會下降\n' +
          '[clock] &f進場後全隊冷卻 &l15&f 分\n' +
          '[steve] &f最多 &l4&f 人同時闖關\n' +
          '[warning] &f不死圖騰使用後有 &l30&f 秒冷卻\n' +
          '[close] &c普通、困難要全隊通關過前一難度',
        tile0: '/textures/item/menu/root/mode/boss_trial__tile_0.png',
        tile1: '/textures/item/menu/root/mode/boss_trial__tile_1.png',
        link: '/mechanics/mode/boss-trial',
        ready: true
      },
      {
        id: 'infinite_labyrinth',
        rawName: '迷宮遠征',
        title: '&f迷宮遠征',
        lore:
          '&f闖得越深，怪物越強、寶物也越好！\n\n' +
          '[check] &f自己帶來的東西，失敗也帶得回家\n' +
          '[warning] &f迷宮裡拿到的要成功撤離才帶得走\n' +
          '[warning] &f每 &l5&f 層打倒精英後才能撤離\n' +
          '[clock] &f進場後冷卻 &l2&f 時\n' +
          '[clock] &f不死圖騰觸發後冷卻 &l30&f 秒\n' +
          '[warning] &c倒下不能復活，全隊倒下就失敗',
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
        lore:
          '&f每 &l10&f 分鐘一輪 &l3&f 局，總分最高的人獲勝！\n\n' +
          '[check] &f入場後隨機挑選遊戲類型\n' +
          '[check] &a結束後恢復成參加前的狀態\n' +
          '[steve] &f最多 &l4&f 人一起進場，各自算名次\n' +
          '[warning] &f前三名抽獎 &l4、3、2&f 次，其他完賽 &l1&f 次\n' +
          '[close] &c禁止串通放水或聯手針對',
        tile0: '/textures/item/menu/root/mode/mini_games__tile_0.png',
        tile1: '/textures/item/menu/root/mode/mini_games__tile_1.png',
        link: '/mechanics/mode/mini-games',
        ready: true
      },
      {
        id: 'pvp_training',
        rawName: '對戰訓練',
        title: '&f對戰訓練',
        lore:
          '&f隨時進出練習對戰，規則由玩家投票決定！\n\n' +
          '[check] &a死亡時背包物品不會掉落\n' +
          '[check] &a武器、裝備不會消耗耐久度\n' +
          '[warning] &f消耗品會照常消耗\n' +
          '[steve] &f&l5&f 個分流，每個最多 &l24&f 人\n' +
          '[command] &f在場內輸入 [command] &l/pvp&f 投票或離開',
        tile0: '/textures/item/menu/root/mode/pvp_training__tile_0.png',
        tile1: '/textures/item/menu/root/mode/pvp_training__tile_1.png',
        link: '/mechanics/mode/pvp-training',
        ready: true
      },
      {
        id: 'japanese_mahjong',
        rawName: '日本麻將',
        title: '&f日本麻將',
        lore:
          '&f照立直麻將規則打東風戰，三人或四人都可以！\n\n' +
          '[check] &f可以和真人或機器人打，也有新手教學\n' +
          '[diamond] &f真人對戰入場 &b&l100&f [diamond]，終局照點數分回\n' +
          '[warning] &f真人對戰要單人列隊或湊滿一桌\n' +
          '[check] &f機器人桌不收 [diamond]，機器人只補空位',
        tile0: '/textures/item/menu/root/mode/japanese_mahjong__tile_0.png',
        tile1: '/textures/item/menu/root/mode/japanese_mahjong__tile_1.png',
        link: '/mechanics/mode/japanese-mahjong',
        ready: true
      }
    ]
  },
  {
    id: 'task',
    rawName: '任務',
    title: '&f&l任務',
    lore: '&f 完成各種任務與挑戰\n\n&7  緊急任務\n&7  悠閒釣魚\n&7  休閒跑酷',
    icon: '/textures/item/menu/root/mode/category/task.png',
    modes: [
      {
        id: 'emergency_task',
        rawName: '緊急任務',
        title: '&f緊急任務',
        lore:
          '&f每天一次全服討伐 Boss，傷害越高 [currency] 越多！\n\n' +
          '[check] &f只要參加就固定獲得 &c&l50&f [rank]\n' +
          '[check] &f死亡時背包物品不會掉落\n' +
          '[warning] &f不死圖騰使用後有 &l30&f 秒冷卻\n' +
          '[steve] &f最多 &l4&f 人同時闖關\n' +
          '[warning] &f只有列隊中才會在開始時進場',
        tile0: '/textures/item/menu/root/mode/emergency_task__tile_0.png',
        tile1: '/textures/item/menu/root/mode/emergency_task__tile_1.png',
        link: '/mechanics/mode/emergency-task',
        ready: true
      },
      {
        id: 'leisure_fishing',
        rawName: '悠閒釣魚',
        title: '&f悠閒釣魚',
        lore:
          '&f在大海上抓海洋生物，帶回家養或煮來吃！\n\n' +
          '[clock] &f清晨五點換季\n' +
          '[check] &a死亡時背包物品不會掉落\n' +
          '[warning] &f這裡不提供船，要划船請自己帶\n' +
          '[steve] &f&l5&f 個分流，每個最多 &l24&f 人\n' +
          '[command] &f在場內輸入 [command] &l/fishing quit&f 離開',
        tile0: '/textures/item/menu/root/mode/leisure_fishing__tile_0.png',
        tile1: '/textures/item/menu/root/mode/leisure_fishing__tile_1.png',
        link: '/mechanics/mode/leisure-fishing',
        ready: true
      },
      {
        id: 'leisure_parkour',
        rawName: '休閒跑酷',
        title: '&f休閒跑酷',
        lore:
          '&f躍過重重阻礙，任一成員到終點就全隊通關！\n\n' +
          '[check] &a結束後恢復成參加前的狀態\n' +
          '[steve] &f最多 &l4&f 人同時闖關',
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
    lore: '&f 定期舉辦的比賽\n\n&7  天魔滅世',
    icon: '/textures/item/menu/root/mode/category/limited.png',
    modes: [
      {
        id: 'armageddon_war',
        rawName: '天魔滅世',
        title: '&f天魔滅世',
        lore:
          '&f隊伍生存戰，活到最後的隊伍是冠軍！\n\n' +
          '[warning] &f只有王者牌位能參加\n' +
          '[check] &f不能直接攻擊，用法陣把對手推下島\n' +
          '[check] &f每人一條命，出局後可觀戰\n' +
          '[check] &f空島會逐漸崩落至虛空\n' +
          '[check] &f只帶場內法杖，背包不會帶進去\n' +
          '[steve] &f最多 &l4&f 人一隊\n' +
          '[check] &f冠軍房主獲得無限耐久附魔石',
        tile0: '/textures/item/menu/root/mode/armageddon_war__tile_0.png',
        tile1: '/textures/item/menu/root/mode/armageddon_war__tile_1.png',
        link: '/mechanics/mode/armageddon',
        ready: true
      }
    ]
  },
  {
    id: 'festival',
    rawName: '慶典',
    title: '&f&l慶典',
    lore: '&f 只在節慶那一週開放的活動\n\n&7  跨年快樂\n&7  周年快樂\n&7  聖誕快樂',
    icon: '/textures/item/menu/root/mode/category/festival.png',
    modes: [
      {
        id: 'happy_new_year',
        rawName: '跨年快樂',
        title: '&f跨年快樂',
        lore:
          '&f坐上看台一起倒數，迎接新的一年！\n\n' +
          '[currency] &6歸零時在場，每人 &l50&6 貓幣\n' +
          '[clock] &f&l12/31 00:00~1/1 23:59&f 開放\n' +
          '[check] &a隨時進出，結束後恢復原狀',
        tile0: '/textures/item/menu/root/mode/happy_new_year__tile_0.png',
        tile1: '/textures/item/menu/root/mode/happy_new_year__tile_1.png',
        link: '/mechanics/mode/happy-new-year',
        ready: true
      },
      {
        id: 'happy_anniversary',
        rawName: '周年快樂',
        title: '&f周年快樂',
        lore:
          '&f開驚喜盒蒐集金幣，結束時全部換成 [currency]！\n\n' +
          '[currency] &6只要參加就固定獲得月卡 &l1&6 天\n' +
          '[iron_rank] &f鐵牌 以上才能參加\n' +
          '[check] &a結束後恢復成參加前的狀態\n' +
          '[steve] &f最多 &l4&f 人同時參加\n' +
          '[clock] &f僅在 &l10 / 11&f 周年慶當週舉辦',
        tile0: '/textures/item/menu/root/mode/happy_anniversary__tile_0.png',
        tile1: '/textures/item/menu/root/mode/happy_anniversary__tile_1.png',
        link: '/mechanics/mode/happy-anniversary',
        ready: true
      },
      {
        id: 'merry_christmas',
        rawName: '聖誕快樂',
        title: '&f聖誕快樂',
        lore:
          '&f滾雪球吸收積雪，依積分比例瓜分 [currency]！\n\n' +
          '[currency] &6各分流雪球積分第一名獲得小雪人\n' +
          '[iron_rank] &f鐵牌 以上才能參加\n' +
          '[check] &a結束後恢復成參加前的狀態\n' +
          '[steve] &f最多 &l4&f 人同時參加\n' +
          '[clock] &f&l12/20~12/26&f 每天 &l21:15&f 開場',
        tile0: '/textures/item/menu/root/mode/merry_christmas__tile_0.png',
        tile1: '/textures/item/menu/root/mode/merry_christmas__tile_1.png',
        link: '/mechanics/mode/merry-christmas',
        ready: true
      }
    ]
  },
  {
    id: 'plaza',
    rawName: '廣場',
    title: '&f&l廣場',
    lore: '&f 隨時都能去逛逛的地方\n\n&7  卡頓測試',
    icon: '/textures/item/menu/root/mode/category/plaza.png',
    modes: [
      {
        id: 'lag_test',
        rawName: '卡頓測試',
        title: '&f卡頓測試',
        lore: '&f&l1~4&f 人，無獎勵、無冷卻。可隨時停止。房主可先選場地與測試項目。實際座標以入場後顯示為準。',
        tile0: '/textures/item/menu/root/mode/lag_test__tile_0.png',
        tile1: '/textures/item/menu/root/mode/lag_test__tile_1.png',
        link: '/mechanics/mode/lag-test',
        ready: true
      }
    ]
  }
]
