import { h, nextTick } from 'vue'
import DefaultTheme from 'vitepress/theme'
import './mc-style.css'
import './mc-simulator.css'
import './mc-catalog.css'
import CatRealmPageVersion from './components/CatRealmPageVersion.vue'
import CatRealmStaticGui from './components/CatRealmStaticGui.vue'
import CatRealmFieldGuide from './components/CatRealmFieldGuide.vue'
import CatRealmBreakthroughTable from './components/CatRealmBreakthroughTable.vue'
import CatRealmBreakthroughSimulator from './components/CatRealmBreakthroughSimulator.vue'
import CatRealmLandGui from './components/CatRealmLandGui.vue'
import CatRealmLandOdds from './components/CatRealmLandOdds.vue'
import CatRealmLandDrawSimulator from './components/CatRealmLandDrawSimulator.vue'
import CatRealmPublicWarps from './components/CatRealmPublicWarps.vue'
import CatRealmCompanionGui from './components/CatRealmCompanionGui.vue'
import CatRealmModeGui from './components/CatRealmModeGui.vue'
import CatRealmRaffleGui from './components/CatRealmRaffleGui.vue'
import CatRealmRafflePrizes from './components/CatRealmRafflePrizes.vue'
import CatRealmRaffleSimulator from './components/CatRealmRaffleSimulator.vue'
import CatRealmAdvancementsGui from './components/CatRealmAdvancementsGui.vue'
import CatRealmAwardGui from './components/CatRealmAwardGui.vue'
import CatRealmSeasonAwardHistory from './components/CatRealmSeasonAwardHistory.vue'
import CatRealmMonthlyFurnitureHistory from './components/CatRealmMonthlyFurnitureHistory.vue'
import CatRealmShopGui from './components/CatRealmShopGui.vue'
import CatRealmAuctionHistory from './components/CatRealmAuctionHistory.vue'
import CatRealmWalletGui from './components/CatRealmWalletGui.vue'
import CatRealmSignGui from './components/CatRealmSignGui.vue'
import CatRealmMailGui from './components/CatRealmMailGui.vue'
import CatRealmFishingCreatures from './components/CatRealmFishingCreatures.vue'
import CatRealmLabyrinthCreatures from './components/CatRealmLabyrinthCreatures.vue'
import CatRealmMagicWeapons from './components/CatRealmMagicWeapons.vue'
import CatRealmManaOrbs from './components/CatRealmManaOrbs.vue'
import CatRealmItemCatalog from './components/CatRealmItemCatalog.vue'
import CatRealmItemIds from './components/CatRealmItemIds.vue'
import CatRealmNekodragonGallery from './components/CatRealmNekodragonGallery.vue'
import CatRealmCraftingRecipe from './components/CatRealmCraftingRecipe.vue'
import { inBrowser, type Theme } from 'vitepress'

export default {
  extends: DefaultTheme,
  Layout() {
    return h(DefaultTheme.Layout, null, {
      'doc-before': () => h(CatRealmPageVersion)
    })
  },
  enhanceApp({ app, router }) {
    // 註冊全域 Minecraft 元件
    app.component('CatRealmStaticGui', CatRealmStaticGui)
    app.component('CatRealmFieldGuide', CatRealmFieldGuide)
    app.component('CatRealmBreakthroughTable', CatRealmBreakthroughTable)
    app.component('CatRealmBreakthroughSimulator', CatRealmBreakthroughSimulator)
    app.component('CatRealmLandGui', CatRealmLandGui)
    app.component('CatRealmLandOdds', CatRealmLandOdds)
    app.component('CatRealmLandDrawSimulator', CatRealmLandDrawSimulator)
    app.component('CatRealmPublicWarps', CatRealmPublicWarps)
    app.component('CatRealmCompanionGui', CatRealmCompanionGui)
    app.component('CatRealmModeGui', CatRealmModeGui)
    app.component('CatRealmRaffleGui', CatRealmRaffleGui)
    app.component('CatRealmRafflePrizes', CatRealmRafflePrizes)
    app.component('CatRealmRaffleSimulator', CatRealmRaffleSimulator)
    app.component('CatRealmAdvancementsGui', CatRealmAdvancementsGui)
    app.component('CatRealmAwardGui', CatRealmAwardGui)
    app.component('CatRealmSeasonAwardHistory', CatRealmSeasonAwardHistory)
    app.component('CatRealmMonthlyFurnitureHistory', CatRealmMonthlyFurnitureHistory)
    app.component('CatRealmShopGui', CatRealmShopGui)
    app.component('CatRealmAuctionHistory', CatRealmAuctionHistory)
    app.component('CatRealmWalletGui', CatRealmWalletGui)
    app.component('CatRealmSignGui', CatRealmSignGui)
    app.component('CatRealmMailGui', CatRealmMailGui)
    app.component('CatRealmFishingCreatures', CatRealmFishingCreatures)
    app.component('CatRealmLabyrinthCreatures', CatRealmLabyrinthCreatures)
    app.component('CatRealmMagicWeapons', CatRealmMagicWeapons)
    app.component('CatRealmManaOrbs', CatRealmManaOrbs)
    app.component('CatRealmItemCatalog', CatRealmItemCatalog)
    app.component('CatRealmItemIds', CatRealmItemIds)
    app.component('CatRealmNekodragonGallery', CatRealmNekodragonGallery)
    app.component('CatRealmCraftingRecipe', CatRealmCraftingRecipe)

    if (inBrowser) {
      const prevOnAfterRouteChange = router.onAfterRouteChange
      router.onAfterRouteChange = async (to) => {
        await prevOnAfterRouteChange?.(to)
        await nextTick()
        await nextTick()
        document
          .querySelectorAll<HTMLElement>(
            '#VPSidebarNav .VPSidebarItem.collapsible:not(.collapsed):not(.is-active):not(.has-active) > .item > .caret'
          )
          .forEach((caret) => caret.click())
      }
    }
  }
} satisfies Theme
