import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfigWithTheme, type DefaultTheme } from 'vitepress'
import { buildComponentSearchText, extractPageDescription } from './searchIndexHelper'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const DOCS_DIR = path.resolve(__dirname, '..')

interface CatRealmThemeConfig extends DefaultTheme.Config {
  dataVersion: string
}

const base = process.env.BASE_PATH || '/CatRealm-Wiki/'
const normalizedBase = (base.startsWith('/') ? base : `/${base}`).replace(/\/?$/, '/')
const SITE_URL = (process.env.SITE_URL || 'https://icebearowob.github.io').replace(/\/$/, '')
const siteBaseUrl = `${SITE_URL}${normalizedBase}`
const FAVICON_PATH = '/images/favicon.png'
const OG_IMAGE_PATH = '/images/og-image.png'
const faviconHref = normalizedBase + FAVICON_PATH.slice(1)
const ogImageUrl = siteBaseUrl + OG_IMAGE_PATH.slice(1)
const SITE_TITLE = '貓域 Wiki'
const SITE_NAME = 'CatRealm Wiki'
const SITE_DESCRIPTION = '貓域伺服器 (CatRealm) 非官方百科'

// https://vitepress.dev/reference/site-config
export default defineConfigWithTheme<CatRealmThemeConfig>({
  base,
  head: [
    ['link', { rel: 'icon', type: 'image/png', href: faviconHref }],
    ['meta', { name: 'theme-color', content: '#10A876' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:site_name', content: SITE_NAME }],
    ['meta', { property: 'og:image', content: ogImageUrl }],
    ['meta', { property: 'og:image:type', content: 'image/png' }],
    ['meta', { property: 'og:image:width', content: '1200' }],
    ['meta', { property: 'og:image:height', content: '630' }],
    ['meta', { property: 'og:image:alt', content: `${SITE_NAME} | ${SITE_TITLE}` }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['meta', { name: 'twitter:image', content: ogImageUrl }],
    ['meta', { name: 'twitter:image:alt', content: `${SITE_NAME} | ${SITE_TITLE}` }]
  ],
  transformPageData(pageData) {
    if (!pageData.description && pageData.relativePath) {
      const autoDesc = extractPageDescription(path.join(DOCS_DIR, pageData.relativePath))
      if (autoDesc) {
        pageData.description = autoDesc
      }
    }
  },
  transformHead({ pageData }) {
    const pageTitle = pageData.title
      ? `${pageData.title} | ${SITE_TITLE}`
      : `${SITE_NAME} | ${SITE_TITLE}`
    const pageDescription = pageData.description || SITE_DESCRIPTION
    const routePath = pageData.relativePath
      .replace(/(^|\/)index\.md$/, '$1')
      .replace(/\.md$/, '.html')
    const pageUrl = `${siteBaseUrl}${routePath}`
    return [
      ['meta', { property: 'og:title', content: pageTitle }],
      ['meta', { property: 'og:description', content: pageDescription }],
      ['meta', { property: 'og:url', content: pageUrl }],
      ['meta', { name: 'twitter:title', content: pageTitle }],
      ['meta', { name: 'twitter:description', content: pageDescription }]
    ]
  },
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  lang: "zh-TW",
  markdown: {
    languageAlias: {
      gradle: 'groovy'
    }
  },
  themeConfig: {
    logo: '/images/favicon.png',
    siteTitle: 'CatRealm Wiki',

    // 全站統一顯示的資料版本（由 CatRealmPageVersion.vue 顯示於各頁頂部）
    dataVersion: '27.1.1',

    // 左側側邊欄
    sidebar: [
      {
        text: '⚙️ 機制與系統',
        collapsed: true,
        items: [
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
                  { text: '裝備圖鑑', link: '/guide/accessory' },
                  { text: '裝飾圖鑑', link: '/guide/plush' },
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
                  { text: '天魔滅世', link: '/mechanics/mode/armageddon' },
                  { text: '跨年快樂', link: '/mechanics/mode/happy-new-year' },
                  { text: '周年快樂', link: '/mechanics/mode/happy-anniversary' },
                  { text: '聖誕快樂', link: '/mechanics/mode/merry-christmas' },
                  { text: '卡頓測試', link: '/mechanics/mode/lag-test' }
                ]
              },
              { text: '魔法', link: '/mechanics/magic' },
              { text: '突破', link: '/mechanics/breakthrough' },
              {
                text: '特殊附魔',
                link: '/mechanics/special-enchants',
                collapsed: true,
                items: [
                  { text: '超頻', link: '/mechanics/special-enchants/overclocking' },
                  { text: '礦石熔煉', link: '/mechanics/special-enchants/ore_refining' },
                  { text: '爆擊可能', link: '/mechanics/special-enchants/critical_chance' },
                  { text: '吸血', link: '/mechanics/special-enchants/bloodsucking' },
                  { text: '智慧', link: '/mechanics/special-enchants/wisdom' },
                  { text: '冰凍', link: '/mechanics/special-enchants/frozen' },
                  { text: '迷你化', link: '/mechanics/special-enchants/miniaturize' },
                  { text: '巨大化', link: '/mechanics/special-enchants/giganticize' },
                  { text: '獻祭經驗', link: '/mechanics/special-enchants/sacrifice_experience' },
                  { text: '擊退保護', link: '/mechanics/special-enchants/knockback_resistance' },
                  { text: '美食', link: '/mechanics/special-enchants/delicacy' },
                  { text: '紲星燈', link: '/mechanics/special-enchants/action_sound_kizuna_akari' },
                  { text: '結月緣', link: '/mechanics/special-enchants/action_sound_yuzuki_yukari' },
                  { text: '琴葉茜', link: '/mechanics/special-enchants/action_sound_kotonoha_akane' },
                  { text: '琴葉葵', link: '/mechanics/special-enchants/action_sound_kotonoha_aoi' },
                  { text: '健康', link: '/mechanics/special-enchants/healthy' },
                  { text: '倔強', link: '/mechanics/special-enchants/stubborn' },
                  { text: '脆弱', link: '/mechanics/special-enchants/fragile' },
                  { text: '穩重潛行', link: '/mechanics/special-enchants/steady_sneak' },
                  { text: '逐光疾走', link: '/mechanics/special-enchants/light_speed' },
                  { text: '連跳', link: '/mechanics/special-enchants/multi_jump' },
                  { text: '靈巧', link: '/mechanics/special-enchants/nimble' },
                  { text: '疾風', link: '/mechanics/special-enchants/gale' },
                  { text: '風擊', link: '/mechanics/special-enchants/wind_blast' },
                  { text: '自動修補', link: '/mechanics/special-enchants/auto_repair' },
                  { text: '損毀救援', link: '/mechanics/special-enchants/break_recovery' },
                  { text: '不滅', link: '/mechanics/special-enchants/eternal' },
                  { text: '無限耐久', link: '/mechanics/special-enchants/infinite_durability' }
                ]
              },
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
              { text: '知識指導', link: '/mechanics/knowledge' },
              { text: '測試服', link: '/mechanics/test-server' }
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
        text: '📦 方塊、物品與實體',
        collapsed: true,
        items: [
          {
            text: '魔法',
            collapsed: true,
            items: [
              { text: '魔法武器', link: '/items/magic-weapons' },
              { text: '魔力水晶', link: '/items/mana-orb' },
              { text: '魔力瓶', link: '/items/mana-bottle' },
              { text: '魔力塊', link: '/items/mana-block' },
              { text: '魔力球', link: '/creatures/mana-ball' }
            ]
          },
          {
            text: '特殊附魔',
            collapsed: true,
            items: [
              { text: '附魔突破台', link: '/items/enchant-breakthrough-table' },
              { text: '精煉板', link: '/items/refining-plates' },
              { text: '附魔石', link: '/items/enchant-stones' }
            ]
          },
          {
            text: '首領試煉',
            collapsed: true,
            items: [
              { text: '結算寶箱', link: '/items/boss-trial-chest' },
              {
                text: '首領 Boss',
                link: '/creatures/boss-trial-bosses/',
                collapsed: true,
                items: [
                  { text: '三相術士', link: '/creatures/boss-trial-bosses/tri-mage' },
                  { text: '戰旗統領', link: '/creatures/boss-trial-bosses/banner-warlord' },
                  { text: '晶簇巨像', link: '/creatures/boss-trial-bosses/crystal-colossus' }
                ]
              }
            ]
          },
          {
            text: '緊急任務 Boss',
            link: '/creatures/emergency-task-bosses/',
            collapsed: true,
            items: [
              { text: '噬界獄顎', link: '/creatures/emergency-task-bosses/gorge' },
              { text: '狂刃蹦魔', link: '/creatures/emergency-task-bosses/bouncer' },
              { text: '萬瞳蹺魔', link: '/creatures/emergency-task-bosses/strider' }
            ]
          },
          {
            text: '迷宮遠征',
            collapsed: true,
            items: [
              { text: '迷宮遺物', link: '/items/labyrinth-relics' },
              { text: '迷宮鑰匙', link: '/items/labyrinth-keys' },
              { text: '捕捉瓶', link: '/items/capture-bottle' },
              { text: '迷宮寶箱', link: '/items/labyrinth-chests' },
              { text: '傳送陣與撤離陣', link: '/items/labyrinth-pads' },
              { text: '迷宮場內物件', link: '/items/labyrinth-props' },
              {
                text: '迷宮遠征生物',
                link: '/creatures/labyrinth/',
                collapsed: true,
                items: [
                  { text: '奇幻生物', link: '/creatures/labyrinth/fantasy' },
                  { text: '敵對生物', link: '/creatures/labyrinth/hostile' },
                  { text: 'Boss 生物', link: '/creatures/labyrinth/bosses' }
                ]
              }
            ]
          },
          {
            text: '天魔滅世',
            collapsed: true,
            items: [
              { text: '神晶', link: '/items/armageddon-crystal' },
              { text: '擊退法杖', link: '/items/armageddon-push-staff' },
              { text: '傳送法杖', link: '/items/armageddon-blink-staff' },
              { text: '超級擊退法杖', link: '/items/armageddon-super-staff' }
            ]
          },
          {
            text: '貓龍',
            collapsed: true,
            items: [
              { text: '貓龍', link: '/creatures/nekodragon' },
              { text: '龍哨子', link: '/items/nekodragon-whistle' },
              { text: '龍蛋孵化機', link: '/items/nekodragon-incubator' },
              { text: '貓龍成長餐', link: '/items/nekodragon-feed' }
            ]
          },
          {
            text: '悠閒釣魚',
            collapsed: true,
            items: [
              { text: '海洋生物', link: '/creatures/leisure-fishing-creatures' },
              { text: '網子', link: '/items/fishing-net' },
              { text: '海洋生物(物品)', link: '/items/cooked-sea-creatures' }
            ]
          },
          {
            text: '商店與實用道具',
            collapsed: true,
            items: [
              { text: '擬人化盔甲座', link: '/items/humanoid-armor-stand' },
              { text: '擬人化盔甲座靈魂', link: '/items/humanoid-armor-stand-spirit' },
              { text: '指令代理器', link: '/items/command-proxy' },
              { text: '放逐核心', link: '/items/exile-core' },
              { text: '電源警報器', link: '/items/power-alarm' },
              { text: '貓薄荷', link: '/items/catnip' },
              { text: '能力卡', link: '/items/mimicry-card' },
              { text: '其他', link: '/items/utility-items' }
            ]
          },
          { text: '選單書', link: '/items/menu-book' },
          { text: '賽季武器', link: '/items/season-weapons' },
          { text: '驚喜盒', link: '/items/surprise-box' },
          { text: '造型物品', link: '/items/style-gear' },
          { text: '頭飾', link: '/items/headgear' },
          { text: '玩偶', link: '/items/plush' },
          { text: '家具', link: '/items/furniture' },
          { text: '戰鬥假人', link: '/items/training-dummy' },
          { text: '幸運草', link: '/items/lucky-clover' },
          { text: '系統貓砲', link: '/items/systemcat-cannon' }
        ]
      },
      {
        text: '🛠️ 小工具',
        collapsed: true,
        items: [
          { text: '突破模擬器', link: '/tools/breakthrough-simulator' },
          { text: '領地抽選模擬器', link: '/tools/land-draw-simulator' },
          { text: '鑽石抽獎模擬器', link: '/tools/diamond-raffle-simulator' },
          { text: '貓幣抽獎模擬器', link: '/tools/coin-raffle-simulator' },
          { text: '歷史競標紀錄', link: '/tools/auction-history' },
          { text: '歷史賽季武器', link: '/tools/season-award-history' },
          {
            text: '歷史每月家具',
            collapsed: true,
            items: [
              { text: '累儲家具', link: '/tools/monthly-recharge-furniture' },
              { text: '簽到家具', link: '/tools/monthly-sign-furniture' }
            ]
          },
          { text: '公傳點列表', link: '/tools/public-warps' }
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
          { text: '貓域新手手冊', link: 'https://drive.google.com/file/d/1Eh_P6hJIwS0n8759GS3Q-n7Hd2ERRSDs/view?usp=sharing' },
          { text: 'MyCompass', link: 'https://discord.com/channels/1546426739369058354/1583146633623904346' },
          { text: 'MyCompass 迷宮圖鑑', link: 'https://twstarshine.github.io/mycompass-codex/' },
          { text: 'CatRealm-Tools', link: 'https://github.com/IceBearowob/CatRealm-Tools' }
        ]
      },
      {
        text: '⌨️ 指令',
        collapsed: true,
        items: [
          { text: '指令總覽', link: '/commands/' },
          { text: '/adless', link: '/commands/adless' },
          { text: '/advancements', link: '/commands/advancements' },
          { text: '/armageddon', link: '/commands/armageddon' },
          { text: '/auction', link: '/commands/auction' },
          { text: '/award', link: '/commands/award' },
          { text: '/beacon', link: '/commands/beacon' },
          { text: '/broadcast（測試服限定）', link: '/commands/broadcast' },
          { text: '/buff', link: '/commands/buff' },
          { text: '/code', link: '/commands/code' },
          { text: '/coin', link: '/commands/coin' },
          { text: '/companion', link: '/commands/companion' },
          { text: '/config', link: '/commands/config' },
          { text: '/detached', link: '/commands/detached' },
          { text: '/erase（測試服限定）', link: '/commands/erase' },
          { text: '/event', link: '/commands/event' },
          { text: '/fishing', link: '/commands/fishing' },
          { text: '/friend', link: '/commands/friend' },
          { text: '/global', link: '/commands/global' },
          { text: '/go', link: '/commands/go' },
          { text: '/guide', link: '/commands/guide' },
          { text: '/help', link: '/commands/help' },
          { text: '/img', link: '/commands/img' },
          { text: '/knowledge', link: '/commands/knowledge' },
          { text: '/land', link: '/commands/land' },
          { text: '/linkdiscord', link: '/commands/linkdiscord' },
          { text: '/live', link: '/commands/live' },
          { text: '/log', link: '/commands/log' },
          { text: '/lucky（測試服限定）', link: '/commands/lucky' },
          {
            text: '/magic（測試服限定）',
            link: '/commands/magic',
            collapsed: true,
            items: [
              { text: '參數代碼一覽', link: '/commands/magic-keys' }
            ]
          },
          { text: '/mahjong', link: '/commands/mahjong' },
          { text: '/mail', link: '/commands/mail' },
          { text: '/menu', link: '/commands/menu' },
          { text: '/mini', link: '/commands/mini' },
          { text: '/mode（測試服開放）', link: '/commands/mode' },
          { text: '/msg', link: '/commands/msg' },
          { text: '/parkour', link: '/commands/parkour' },
          { text: '/pass', link: '/commands/pass' },
          { text: '/player', link: '/commands/player' },
          { text: '/pool', link: '/commands/pool' },
          { text: '/provide（測試服限定）', link: '/commands/provide' },
          { text: '/pvp', link: '/commands/pvp' },
          {
            text: '/raffle',
            link: '/commands/raffle',
            collapsed: true,
            items: [
              { text: '保底兌換代碼一覽', link: '/commands/raffle-exchange' }
            ]
          },
          { text: '/randomisland（測試服限定）', link: '/commands/randomisland' },
          { text: '/rank', link: '/commands/rank' },
          { text: '/renewbie（測試服限定）', link: '/commands/renewbie' },
          { text: '/resave（測試服限定）', link: '/commands/resave' },
          {
            text: '/room',
            link: '/commands/room',
            collapsed: true,
            items: [
              {
                text: '/room config',
                link: '/commands/room-config',
                collapsed: true,
                items: [
                  { text: '迷宮遠征設置', link: '/commands/room-config-labyrinth' }
                ]
              }
            ]
          },
          { text: '/rule', link: '/commands/rule' },
          { text: '/shield', link: '/commands/shield' },
          { text: '/shop', link: '/commands/shop' },
          { text: '/sign', link: '/commands/sign' },
          { text: '/sn（測試服限定）', link: '/commands/sn' },
          { text: '/sort', link: '/commands/sort' },
          { text: '/soul', link: '/commands/soul' },
          {
            text: '/special（測試服開放）',
            link: '/commands/special',
            collapsed: true,
            items: [
              { text: '物品代碼一覽', link: '/commands/special-items' }
            ]
          },
          { text: '/syscat（測試服限定）', link: '/commands/syscat' },
          { text: '/task', link: '/commands/task' },
          { text: '/testland（測試服限定）', link: '/commands/testland' },
          { text: '/to', link: '/commands/to' },
          { text: '/trail', link: '/commands/trail' },
          { text: '/transferland（測試服限定）', link: '/commands/transferland' }
        ]
      },
      {
        text: '🔌 API 文件',
        collapsed: true,
        items: [
          { text: 'API 總覽', link: '/api/' },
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
      }
    ],

    // 本地全文搜尋（含 Vue 元件資料補注索引）
    search: {
      provider: 'local',
      options: {
        _render(src, env, md) {
          const html = md.render(src, env)
          if (env.frontmatter?.search === false) return ''
          return html + buildComponentSearchText(src)
        },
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
      message: '這是貓域非官方Wiki'
    },

    // 繁體中文本地化介面文字
    outline: {
      level: [2, 3],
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
