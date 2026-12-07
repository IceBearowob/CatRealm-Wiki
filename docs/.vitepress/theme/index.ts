import { h } from 'vue'
import DefaultTheme from 'vitepress/theme'
import './mc-style.css'
import CatRealmPageVersion from './components/CatRealmPageVersion.vue'
import CatRealmFieldGuideMenu from './components/CatRealmFieldGuideMenu.vue'
import CatRealmFieldGuideGrid from './components/CatRealmFieldGuideGrid.vue'
import CatRealmFieldGuide from './components/CatRealmFieldGuide.vue'
import CatRealmBreakthroughTable from './components/CatRealmBreakthroughTable.vue'
import CatRealmBreakthroughSimulator from './components/CatRealmBreakthroughSimulator.vue'
import CatRealmLandGui from './components/CatRealmLandGui.vue'
import CatRealmLandOdds from './components/CatRealmLandOdds.vue'
import CatRealmLandDrawSimulator from './components/CatRealmLandDrawSimulator.vue'
import type { Theme } from 'vitepress'

export default {
  extends: DefaultTheme,
  Layout() {
    return h(DefaultTheme.Layout, null, {
      'doc-before': () => h(CatRealmPageVersion)
    })
  },
  enhanceApp({ app }) {
    // 註冊全域 Minecraft 元件
    app.component('CatRealmFieldGuideMenu', CatRealmFieldGuideMenu)
    app.component('CatRealmFieldGuideGrid', CatRealmFieldGuideGrid)
    app.component('CatRealmFieldGuide', CatRealmFieldGuide)
    app.component('CatRealmBreakthroughTable', CatRealmBreakthroughTable)
    app.component('CatRealmBreakthroughSimulator', CatRealmBreakthroughSimulator)
    app.component('CatRealmLandGui', CatRealmLandGui)
    app.component('CatRealmLandOdds', CatRealmLandOdds)
    app.component('CatRealmLandDrawSimulator', CatRealmLandDrawSimulator)
  }
} satisfies Theme
