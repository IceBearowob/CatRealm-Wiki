import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  base: process.env.BASE_PATH || '/CatRealm-Wiki/',
  title: "貓域 Wiki",
  description: "貓域伺服器 (CatRealm) 非官方百科",
  lang: "zh-TW",
  themeConfig: {
    // 頂部導覽列（待更多分類就緒後啟用）
    // nav: [
    //   { text: '📖 圖鑑', link: '/guide/index' },
    //   { text: '⚙️ 機制', link: '/mechanics/breakthrough' }
    // ],

    // 左側側邊欄
    sidebar: [
      {
        text: '📖 圖鑑',
        collapsed: false,
        items: [
          { text: '圖鑑系統總覽', link: '/guide/index' },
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
        text: '⚙️ 機制',
        collapsed: false,
        items: [
          { text: '突破', link: '/mechanics/breakthrough' },
          {
            text: '領地',
            link: '/mechanics/land/index',
            collapsed: true,
            items: [
              { text: '領地設定', link: '/mechanics/land/config' },
              { text: '領地綁定', link: '/mechanics/land/bind' },
              { text: '區塊解鎖', link: '/mechanics/land/chunk-unlock' },
              { text: '領地飛行', link: '/mechanics/land/flight' },
              { text: '足跡', link: '/mechanics/land/trail' },
              { text: '生物分離', link: '/mechanics/land/detached' },
              { text: '領地抽選', link: '/mechanics/land/odds' },
              { text: '特殊空島', link: '/mechanics/land/special-islands' }
            ]
          }
        ]
      },
      {
        text: '🛠️ 小工具',
        collapsed: false,
        items: [
          { text: '突破模擬器', link: '/tools/breakthrough-simulator' }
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
