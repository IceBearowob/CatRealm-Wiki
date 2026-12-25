import { h, nextTick } from 'vue'
import DefaultTheme from 'vitepress/theme'
import './mc-style.css'
import './mc-simulator.css'
import CatRealmPageVersion from './components/CatRealmPageVersion.vue'
import CatRealmFieldGuideMenu from './components/CatRealmFieldGuideMenu.vue'
import CatRealmFieldGuideGrid from './components/CatRealmFieldGuideGrid.vue'
import CatRealmFieldGuide from './components/CatRealmFieldGuide.vue'
import CatRealmBreakthroughTable from './components/CatRealmBreakthroughTable.vue'
import CatRealmBreakthroughSimulator from './components/CatRealmBreakthroughSimulator.vue'
import CatRealmLandGui from './components/CatRealmLandGui.vue'
import CatRealmLandOdds from './components/CatRealmLandOdds.vue'
import CatRealmLandDrawSimulator from './components/CatRealmLandDrawSimulator.vue'
import CatRealmPassGui from './components/CatRealmPassGui.vue'
import CatRealmBuffGui from './components/CatRealmBuffGui.vue'
import CatRealmPublicWarps from './components/CatRealmPublicWarps.vue'
import CatRealmCompanionGui from './components/CatRealmCompanionGui.vue'
import CatRealmModeGui from './components/CatRealmModeGui.vue'
import CatRealmRaffleGui from './components/CatRealmRaffleGui.vue'
import CatRealmRafflePrizes from './components/CatRealmRafflePrizes.vue'
import CatRealmRaffleSimulator from './components/CatRealmRaffleSimulator.vue'
import CatRealmAdvancementsGui from './components/CatRealmAdvancementsGui.vue'
import CatRealmAwardGui from './components/CatRealmAwardGui.vue'
import CatRealmRankLiveGui from './components/CatRealmRankLiveGui.vue'
import CatRealmFriendGui from './components/CatRealmFriendGui.vue'
import CatRealmShieldGui from './components/CatRealmShieldGui.vue'
import CatRealmBeaconGui from './components/CatRealmBeaconGui.vue'
import CatRealmShopGui from './components/CatRealmShopGui.vue'
import CatRealmAuctionGui from './components/CatRealmAuctionGui.vue'
import CatRealmAuctionHistory from './components/CatRealmAuctionHistory.vue'
import CatRealmDiamondPoolGui from './components/CatRealmDiamondPoolGui.vue'
import CatRealmWalletGui from './components/CatRealmWalletGui.vue'
import CatRealmSignGui from './components/CatRealmSignGui.vue'
import CatRealmLogGui from './components/CatRealmLogGui.vue'
import CatRealmTaskGui from './components/CatRealmTaskGui.vue'
import CatRealmMailGui from './components/CatRealmMailGui.vue'
import CatRealmPlayerStatusGui from './components/CatRealmPlayerStatusGui.vue'
import CatRealmFishingCreatures from './components/CatRealmFishingCreatures.vue'
import CatRealmLabyrinthCreatures from './components/CatRealmLabyrinthCreatures.vue'
import CatRealmMagicWeapons from './components/CatRealmMagicWeapons.vue'
import CatRealmManaOrbs from './components/CatRealmManaOrbs.vue'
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
    app.component('CatRealmFieldGuideMenu', CatRealmFieldGuideMenu)
    app.component('CatRealmFieldGuideGrid', CatRealmFieldGuideGrid)
    app.component('CatRealmFieldGuide', CatRealmFieldGuide)
    app.component('CatRealmBreakthroughTable', CatRealmBreakthroughTable)
    app.component('CatRealmBreakthroughSimulator', CatRealmBreakthroughSimulator)
    app.component('CatRealmLandGui', CatRealmLandGui)
    app.component('CatRealmLandOdds', CatRealmLandOdds)
    app.component('CatRealmLandDrawSimulator', CatRealmLandDrawSimulator)
    app.component('CatRealmPassGui', CatRealmPassGui)
    app.component('CatRealmBuffGui', CatRealmBuffGui)
    app.component('CatRealmPublicWarps', CatRealmPublicWarps)
    app.component('CatRealmCompanionGui', CatRealmCompanionGui)
    app.component('CatRealmModeGui', CatRealmModeGui)
    app.component('CatRealmRaffleGui', CatRealmRaffleGui)
    app.component('CatRealmRafflePrizes', CatRealmRafflePrizes)
    app.component('CatRealmRaffleSimulator', CatRealmRaffleSimulator)
    app.component('CatRealmAdvancementsGui', CatRealmAdvancementsGui)
    app.component('CatRealmAwardGui', CatRealmAwardGui)
    app.component('CatRealmRankLiveGui', CatRealmRankLiveGui)
    app.component('CatRealmFriendGui', CatRealmFriendGui)
    app.component('CatRealmShieldGui', CatRealmShieldGui)
    app.component('CatRealmBeaconGui', CatRealmBeaconGui)
    app.component('CatRealmShopGui', CatRealmShopGui)
    app.component('CatRealmAuctionGui', CatRealmAuctionGui)
    app.component('CatRealmAuctionHistory', CatRealmAuctionHistory)
    app.component('CatRealmDiamondPoolGui', CatRealmDiamondPoolGui)
    app.component('CatRealmWalletGui', CatRealmWalletGui)
    app.component('CatRealmSignGui', CatRealmSignGui)
    app.component('CatRealmLogGui', CatRealmLogGui)
    app.component('CatRealmTaskGui', CatRealmTaskGui)
    app.component('CatRealmMailGui', CatRealmMailGui)
    app.component('CatRealmPlayerStatusGui', CatRealmPlayerStatusGui)
    app.component('CatRealmFishingCreatures', CatRealmFishingCreatures)
    app.component('CatRealmLabyrinthCreatures', CatRealmLabyrinthCreatures)
    app.component('CatRealmMagicWeapons', CatRealmMagicWeapons)
    app.component('CatRealmManaOrbs', CatRealmManaOrbs)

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
