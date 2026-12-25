import { defineConfigWithTheme, type DefaultTheme } from 'vitepress'

interface CatRealmThemeConfig extends DefaultTheme.Config {
  dataVersion: string
}

const base = process.env.BASE_PATH || '/CatRealm-Wiki/'
const FAVICON_PATH = '/images/favicon.png'
const faviconHref = (base.endsWith('/') ? base : `${base}/`) + FAVICON_PATH.slice(1)

// https://vitepress.dev/reference/site-config
export default defineConfigWithTheme<CatRealmThemeConfig>({
  base,
  head: [['link', { rel: 'icon', type: 'image/png', href: faviconHref }]],
  title: "貓域 Wiki",
  description: "貓域伺服器 (CatRealm) 非官方百科",
  lang: "zh-TW",
  // 尚未完成的頁面暫時排除建置與搜尋（完成後移除此處並取消側邊欄註解）
  srcExclude: [
    'items/capture-bottle.md',
    'items/furniture.md',
    'items/headgear.md',
    'items/labyrinth-chests.md',
    'items/labyrinth-keys.md',
    'items/labyrinth-relics.md',
    'items/lucky-clover.md',
    'items/mimicry-card.md',
    'items/nekodragon-feed.md',
    'items/nekodragon-incubator.md',
    'items/nekodragon-whistle.md',
    'items/plush.md',
    'items/style-gear.md',
    'items/systemcat-cannon.md',
    'creatures/labyrinth/**',
    'creatures/nekodragon.md',
    'commands/**',
    'mechanics/magic.md',
    'tools/cumulative-furniture-history.md',
    'tools/monthly-furniture-history.md'
  ],
  markdown: {
    languageAlias: {
      gradle: 'groovy'
    }
  },
  themeConfig: {
    // 全站統一顯示的資料版本（由 CatRealmPageVersion.vue 顯示於各頁頂部）
    dataVersion: '26.12.55',

    // 左側側邊欄
    sidebar: [
      {
        text: '⚙️ 機制與系統',
        link: '/mechanics/',
        collapsed: true,
        items: [
          // 尚未完成的頁面仍由 srcExclude 排除，完成後移除 srcExclude 對應項目並取消註解：
          {
            text: '玩家與社交',
            collapsed: true,
            items: [
              { text: '玩家狀態', link: '/mechanics/player-status' },
              { text: '新手初始化', link: '/mechanics/newbie-starter' },
              { text: '朋友', link: '/mechanics/friend' },
              { text: '屏蔽', link: '/mechanics/shield' },
              { text: '信件', link: '/mechanics/mail' },
              { text: '公共傳點', link: '/mechanics/public-warp' },
              { text: '陪玩', link: '/mechanics/companion' },
              { text: '頻道', link: '/mechanics/channel' },
              { text: '規則', link: '/mechanics/rules' },
              { text: '綁定', link: '/mechanics/binding' },
              { text: 'Discord 社群功能', link: '/mechanics/discord' }
            ]
          },
          {
            text: '玩法與收集',
            collapsed: true,
            items: [
              {
                text: '圖鑑',
                link: '/guide/',
                collapsed: true,
                items: [
                  { text: '生物圖鑑', link: '/guide/creature' },
                  { text: '素材圖鑑', link: '/guide/material' },
                  { text: '食譜圖鑑', link: '/guide/recipe' },
                  { text: '突破圖鑑', link: '/guide/enchant' },
                  { text: '飾品圖鑑', link: '/guide/accessory' },
                  { text: '玩偶圖鑑', link: '/guide/plush' },
                  { text: '空島圖鑑', link: '/guide/island' }
                ]
              },
              {
                text: '模式',
                link: '/mechanics/mode/',
                collapsed: true,
                items: [
                  { text: '首領試煉', link: '/mechanics/mode/boss-trial' },
                  { text: '迷宮遠征', link: '/mechanics/mode/infinite-labyrinth' },
                  { text: '小遊戲場', link: '/mechanics/mode/mini-games' },
                  { text: '對戰訓練', link: '/mechanics/mode/pvp-training' },
                  { text: '日本麻將', link: '/mechanics/mode/japanese-mahjong' },
                  { text: '緊急任務', link: '/mechanics/mode/emergency-task' },
                  { text: '悠閒釣魚', link: '/mechanics/mode/leisure-fishing' },
                  { text: '休閒跑酷', link: '/mechanics/mode/leisure-parkour' },
                  { text: '天魔滅世（測試中）', link: '/mechanics/mode/armageddon-trial' },
                  { text: '天魔滅世', link: '/mechanics/mode/armageddon' },
                  { text: '周年快樂', link: '/mechanics/mode/happy-anniversary' },
                  { text: '聖誕快樂', link: '/mechanics/mode/merry-christmas' }
                ]
              },
              // { text: '魔法', link: '/mechanics/magic' },
              { text: '突破', link: '/mechanics/breakthrough' },
              { text: '特殊附魔', link: '/mechanics/special-enchants' },
              { text: '進度', link: '/mechanics/advancements' }
            ]
          },
          {
            text: '系統',
            collapsed: true,
            items: [
              { text: '輔助', link: '/mechanics/buff' },
              { text: '設定', link: '/mechanics/config' },
              {
                text: '領地',
                link: '/mechanics/land/',
                collapsed: true,
                items: [
                  { text: '一格空島', link: '/mechanics/land/one-block-island' },
                  { text: '領地設定', link: '/mechanics/land/config' },
                  { text: '領地綁定', link: '/mechanics/land/bind' },
                  { text: '區塊解鎖', link: '/mechanics/land/chunk-unlock' },
                  { text: '領地飛行', link: '/mechanics/land/flight' },
                  { text: '足跡', link: '/mechanics/land/trail' },
                  { text: '生物分離', link: '/mechanics/land/detached' },
                  { text: '領地抽選', link: '/mechanics/land/odds' },
                  { text: '特殊空島', link: '/mechanics/land/special-islands' }
                ]
              },
              { text: '簽到', link: '/mechanics/sign' },
              { text: '任務', link: '/mechanics/task' },
              { text: '信標', link: '/mechanics/beacon' },
              { text: '紀錄', link: '/mechanics/log' },
              {
                text: '牌位與直播',
                link: '/mechanics/rank-live/',
                collapsed: true,
                items: [
                  { text: '牌位', link: '/mechanics/rank-live/rank' },
                  { text: '直播', link: '/mechanics/rank-live/live' }
                ]
              },
              { text: '知識指導', link: '/mechanics/knowledge' }
            ]
          },
          {
            text: '交易',
            collapsed: true,
            items: [
              { text: '鑽泉', link: '/mechanics/diamond-pool' },
              {
                text: '商店',
                link: '/mechanics/shop/',
                collapsed: true,
                items: [
                  { text: '競標', link: '/mechanics/shop/auction' },
                  { text: '零售', link: '/mechanics/shop/retail' }
                ]
              },
              { text: '錢包', link: '/mechanics/wallet' },
              {
                text: '抽獎',
                link: '/mechanics/raffle/',
                collapsed: true,
                items: [
                  { text: '鑽石抽獎', link: '/mechanics/raffle/diamond' },
                  { text: '貓幣抽獎', link: '/mechanics/raffle/coin' }
                ]
              },
              { text: '月卡', link: '/mechanics/pass/' },
              { text: '貓幣', link: '/mechanics/cat-coin' }
            ]
          }
        ]
      },
      {
        text: '📦 物品與方塊',
        link: '/items/',
        collapsed: true,
        items: [
          // 尚未完成的頁面仍由 srcExclude 排除，完成後移除 srcExclude 對應項目並取消註解：
          // { text: '龍蛋孵化機', link: '/items/nekodragon-incubator' },
          // { text: '貓龍成長餐', link: '/items/nekodragon-feed' },
          // { text: '龍哨子', link: '/items/nekodragon-whistle' },
          { text: '魔法武器', link: '/items/magic-weapons' },
          { text: '魔力水晶', link: '/items/mana-orb' },
          { text: '魔力瓶', link: '/items/mana-bottle' },
          { text: '魔力塊', link: '/items/mana-block' },
          // { text: '造型武器裝備', link: '/items/style-gear' },
          // { text: '頭飾', link: '/items/headgear' },
          // { text: '遺物', link: '/items/labyrinth-relics' },
          // { text: '玩偶', link: '/items/plush' },
          // { text: '捕捉瓶', link: '/items/capture-bottle' },
          // { text: '能力卡', link: '/items/mimicry-card' },
          // { text: '家具', link: '/items/furniture' },
          // { text: '幸運草', link: '/items/lucky-clover' },
          // { text: '系統貓炮', link: '/items/systemcat-cannon' },
          { text: '附魔突破台', link: '/items/enchant-breakthrough-table' },
          { text: '精煉板', link: '/items/refining-plates' },
          { text: '附魔石', link: '/items/enchant-stones' },
          { text: '首領試煉結算寶箱', link: '/items/boss-trial-chest' },
          // { text: '迷宮鑰匙', link: '/items/labyrinth-keys' },
          // { text: '迷宮寶箱', link: '/items/labyrinth-chests' },
        ]
      },
      {
        text: '🐾 實體',
        link: '/creatures/',
        collapsed: true,
        items: [
          // 尚未完成的頁面仍由 srcExclude 排除，完成後移除 srcExclude 對應項目並取消註解：
          {
            text: '首領試煉 Boss',
            link: '/creatures/boss-trial-bosses/',
            collapsed: true,
            items: [
              { text: '三相術士', link: '/creatures/boss-trial-bosses/tri-mage' },
              { text: '戰旗統領', link: '/creatures/boss-trial-bosses/banner-warlord' },
              { text: '晶簇巨像', link: '/creatures/boss-trial-bosses/crystal-colossus' }
            ]
          },
          { text: '悠閒釣魚生物', link: '/creatures/leisure-fishing-creatures' },
          { text: '魔力球', link: '/creatures/mana-ball' }
          // {
          //   text: '迷宮遠征生物',
          //   link: '/creatures/labyrinth/',
          //   collapsed: true,
          //   items: [
          //     { text: '奇幻生物', link: '/creatures/labyrinth/fantasy' },
          //     { text: '敵對生物', link: '/creatures/labyrinth/hostile' },
          //     { text: 'Boss 生物', link: '/creatures/labyrinth/bosses' }
          //   ]
          // },
          // { text: '貓龍', link: '/creatures/nekodragon' }
        ]
      },
      // {
      //   text: '⌨️ 指令',
      //   link: '/commands/',
      //   collapsed: true,
      //   items: []
      // },
      {
        text: '🛠️ 小工具',
        link: '/tools/',
        collapsed: true,
        items: [
          { text: '突破模擬器', link: '/tools/breakthrough-simulator' },
          { text: '領地抽選模擬器', link: '/tools/land-draw-simulator' },
          { text: '鑽石抽獎模擬器', link: '/tools/diamond-raffle-simulator' },
          { text: '貓幣抽獎模擬器', link: '/tools/coin-raffle-simulator' },
          { text: '歷史競標紀錄', link: '/tools/auction-history' },
          // 以下頁面尚未完成，完成後移除 srcExclude 對應項目並取消註解：
          // { text: '歷史累儲家具紀錄', link: '/tools/cumulative-furniture-history' },
          // { text: '歷史每月家具紀錄', link: '/tools/monthly-furniture-history' },
          { text: '公傳點列表', link: '/tools/public-warps' }
        ]
      },
      {
        text: '🔌 API 文件',
        link: '/api/',
        collapsed: true,
        items: [
          { text: '網頁 API', link: '/api/public-http' },
          {
            text: '模組 API（草案）',
            link: '/api/gateway/',
            collapsed: true,
            items: [
              { text: '資料型別與模式進度', link: '/api/gateway/types' },
              { text: '使用範例', link: '/api/gateway/examples' },
              { text: '底層通訊協定', link: '/api/gateway/protocol' }
            ]
          }
        ]
      },
      {
        text: '🔗 外部連結',
        collapsed: true,
        items: [
          { text: '官方 Discord 群組', link: 'https://discord.gg/XdGzTBvED7' },
          { text: '貓域官網', link: 'https://catrealm.net/' },
          { text: '貓草啟動器', link: 'https://catnip.live/' },
          { text: '公傳點網站', link: 'https://airdev.freedev.app/index.php' },
          { text: '貓域新手手冊', link: 'https://drive.google.com/file/d/1Eh_P6hJIwS0n8759GS3Q-n7Hd2ERRSDs/view?usp=sharing' }
        ]
      }
    ],

    // 本地全文搜尋
    search: {
      provider: 'local',
      options: {
        locales: {
          root: {
            translations: {
              button: {
                buttonText: '搜尋文件',
                buttonAriaLabel: '搜尋文件'
              },
              modal: {
                noResultsText: '找不到相關結果',
                resetButtonTitle: '清除查詢條件',
                footer: {
                  selectText: '選擇',
                  navigateText: '切換',
                  closeText: '關閉'
                }
              }
            }
          }
        }
      }
    },

    // 社交連結
    socialLinks: [
      { icon: 'github', link: 'https://github.com/IceBearowob/CatRealm-Wiki' }
    ],

    // 頁尾設定
    footer: {
      message: '這是貓域非官方Wiki',
      copyright: 'Copyright © 2026 CatRealm Wiki'
    },

    // 繁體中文本地化介面文字
    outline: {
      label: '本頁目錄'
    },
    docFooter: {
      prev: false,
      next: false
    },
    darkModeSwitchLabel: '外觀主題',
    lightModeSwitchTitle: '切換為淺色模式',
    darkModeSwitchTitle: '切換為深色模式',
    sidebarMenuLabel: '選單',
    returnToTopLabel: '返回頂部'
  }
})
