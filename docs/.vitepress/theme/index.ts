import { h } from 'vue'
import DefaultTheme from 'vitepress/theme'
import './mc-style.css'
import CatRealmPageVersion from './components/CatRealmPageVersion.vue'
import CatRealmMenu from './components/CatRealmMenu.vue'
import CatRealmFieldGuideMenu from './components/CatRealmFieldGuideMenu.vue'
import CatRealmFieldGuideGrid from './components/CatRealmFieldGuideGrid.vue'
import CatRealmBreakthroughGuide from './components/CatRealmBreakthroughGuide.vue'
import CatRealmBreakthroughTable from './components/CatRealmBreakthroughTable.vue'
import CatRealmIslandGuide from './components/CatRealmIslandGuide.vue'
import CatRealmCreatureGuide from './components/CatRealmCreatureGuide.vue'
import CatRealmMaterialGuide from './components/CatRealmMaterialGuide.vue'
import CatRealmRecipeGuide from './components/CatRealmRecipeGuide.vue'
import CatRealmAccessoryGuide from './components/CatRealmAccessoryGuide.vue'
import CatRealmPlushGuide from './components/CatRealmPlushGuide.vue'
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
    app.component('CatRealmMenu', CatRealmMenu)
    app.component('CatRealmFieldGuideMenu', CatRealmFieldGuideMenu)
    app.component('CatRealmFieldGuideGrid', CatRealmFieldGuideGrid)
    app.component('CatRealmBreakthroughGuide', CatRealmBreakthroughGuide)
    app.component('CatRealmBreakthroughTable', CatRealmBreakthroughTable)
    app.component('CatRealmIslandGuide', CatRealmIslandGuide)
    app.component('CatRealmCreatureGuide', CatRealmCreatureGuide)
    app.component('CatRealmMaterialGuide', CatRealmMaterialGuide)
    app.component('CatRealmRecipeGuide', CatRealmRecipeGuide)
    app.component('CatRealmAccessoryGuide', CatRealmAccessoryGuide)
    app.component('CatRealmPlushGuide', CatRealmPlushGuide)
  }
} satisfies Theme
