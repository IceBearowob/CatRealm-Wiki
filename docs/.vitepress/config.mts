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
  srcExclude: [],
  markdown: {
    languageAlias: {
      gradle: 'groovy'
    }
  },
  themeConfig: {
    // 全站統一顯示的資料版本（由 CatRealmPageVersion.vue 顯示於各頁頂部）
    dataVersion: '26.12.45',

    // 左側側邊欄
    sidebar: [
      {
        text: '⚙️ 機制與系統',
        link: '/mechanics/',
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
          { text: '突破', link: '/mechanics/breakthrough' },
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
          {
            text: '月卡',
            link: '/mechanics/pass/',
            collapsed: true,
            items: [
              { text: '公共傳點', link: '/mechanics/pass/public-warp' }
            ]
          },
          { text: '頻道', link: '/mechanics/channel' },
          { text: '知識指導', link: '/mechanics/knowledge' },
          { text: '陪玩', link: '/mechanics/companion' },
          {
            text: '模式',
            link: '/mechanics/mode/',
            collapsed: true,
            items: [
              { text: '首領試煉', link: '/mechanics/mode/boss-trial' },
              { text: '迷宮遠征（測試中）', link: '/mechanics/mode/infinite-labyrinth' },
              { text: '小遊戲場', link: '/mechanics/mode/mini-games' },
              { text: '對戰訓練', link: '/mechanics/mode/pvp-training' },
              { text: '日本麻將', link: '/mechanics/mode/japanese-mahjong' },
              { text: '緊急任務', link: '/mechanics/mode/emergency-task' },
              { text: '悠閒釣魚', link: '/mechanics/mode/leisure-fishing' },
              { text: '休閒跑酷', link: '/mechanics/mode/leisure-parkour' },
              { text: '天魔滅世（實驗性）', link: '/mechanics/mode/armageddon-trial' },
              { text: '天魔滅世', link: '/mechanics/mode/armageddon' },
              { text: '周年快樂', link: '/mechanics/mode/happy-anniversary' },
              { text: '聖誕快樂', link: '/mechanics/mode/merry-christmas' }
            ]
          },
          {
            text: '抽獎',
            link: '/mechanics/raffle/',
            collapsed: true,
            items: [
              { text: '鑽石抽獎', link: '/mechanics/raffle/diamond' },
              { text: '貓幣抽獎', link: '/mechanics/raffle/coin' }
            ]
          },
          { text: '輔助', link: '/mechanics/buff' },
          { text: '賽季與牌位', link: '/mechanics/season-rank' },
          { text: '信標', link: '/mechanics/beacon' },
          {
            text: '商店',
            link: '/mechanics/shop/',
            collapsed: true,
            items: [
              { text: '競標', link: '/mechanics/shop/auction' },
              { text: '零售', link: '/mechanics/shop/retail' }
            ]
          },
          { text: '鑽泉', link: '/mechanics/diamond-pool' },
          { text: '錢包', link: '/mechanics/wallet' },
          { text: '設定', link: '/mechanics/config' },
          { text: '信件', link: '/mechanics/mail' },
          { text: '朋友', link: '/mechanics/friend' },
          { text: '任務', link: '/mechanics/task' },
          { text: '紀錄', link: '/mechanics/log' },
          { text: '簽到', link: '/mechanics/sign' },
          { text: '屏蔽', link: '/mechanics/shield' },
          { text: '進度', link: '/mechanics/advancements' }
        ]
      },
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
