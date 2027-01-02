import { defineAsyncComponent, h, nextTick, type AsyncComponentLoader } from 'vue'
import DefaultTheme from 'vitepress/theme'
import './mc-style.css'
import './mc-simulator.css'
import './mc-catalog.css'
import CatRealmPageVersion from './components/CatRealmPageVersion.vue'
import { inBrowser, type Theme } from 'vitepress'

const ASYNC_GLOBAL_COMPONENTS: Record<string, AsyncComponentLoader> = {
  CatRealmStaticGui: () => import('./components/CatRealmStaticGui.vue'),
  CatRealmFieldGuide: () => import('./components/CatRealmFieldGuide.vue'),
  CatRealmBreakthroughTable: () => import('./components/CatRealmBreakthroughTable.vue'),
  CatRealmBreakthroughSimulator: () => import('./components/CatRealmBreakthroughSimulator.vue'),
  CatRealmLandGui: () => import('./components/CatRealmLandGui.vue'),
  CatRealmLandOdds: () => import('./components/CatRealmLandOdds.vue'),
  CatRealmLandDrawSimulator: () => import('./components/CatRealmLandDrawSimulator.vue'),
  CatRealmPublicWarps: () => import('./components/CatRealmPublicWarps.vue'),
  CatRealmCompanionGui: () => import('./components/CatRealmCompanionGui.vue'),
  CatRealmModeGui: () => import('./components/CatRealmModeGui.vue'),
  CatRealmRaffleGui: () => import('./components/CatRealmRaffleGui.vue'),
  CatRealmRafflePrizes: () => import('./components/CatRealmRafflePrizes.vue'),
  CatRealmRaffleSimulator: () => import('./components/CatRealmRaffleSimulator.vue'),
  CatRealmAdvancementsGui: () => import('./components/CatRealmAdvancementsGui.vue'),
  CatRealmAwardGui: () => import('./components/CatRealmAwardGui.vue'),
  CatRealmSeasonAwardHistory: () => import('./components/CatRealmSeasonAwardHistory.vue'),
  CatRealmMonthlyFurnitureHistory: () => import('./components/CatRealmMonthlyFurnitureHistory.vue'),
  CatRealmShopGui: () => import('./components/CatRealmShopGui.vue'),
  CatRealmAuctionHistory: () => import('./components/CatRealmAuctionHistory.vue'),
  CatRealmWalletGui: () => import('./components/CatRealmWalletGui.vue'),
  CatRealmSignGui: () => import('./components/CatRealmSignGui.vue'),
  CatRealmMailGui: () => import('./components/CatRealmMailGui.vue'),
  CatRealmFishingCreatures: () => import('./components/CatRealmFishingCreatures.vue'),
  CatRealmLabyrinthCreatures: () => import('./components/CatRealmLabyrinthCreatures.vue'),
  CatRealmMagicWeapons: () => import('./components/CatRealmMagicWeapons.vue'),
  CatRealmManaOrbs: () => import('./components/CatRealmManaOrbs.vue'),
  CatRealmItemCatalog: () => import('./components/CatRealmItemCatalog.vue'),
  CatRealmItemIds: () => import('./components/CatRealmItemIds.vue'),
  CatRealmNekodragonGallery: () => import('./components/CatRealmNekodragonGallery.vue'),
  CatRealmCraftingRecipe: () => import('./components/CatRealmCraftingRecipe.vue')
}

export default {
  extends: DefaultTheme,
  Layout() {
    return h(DefaultTheme.Layout, null, {
      'doc-before': () => h(CatRealmPageVersion)
    })
  },
  enhanceApp({ app, router }) {
    // 非同步註冊全域 Minecraft 元件，讓 Vite 按路由自動拆包（大幅縮減輕量頁面初始載入）
    for (const [name, loader] of Object.entries(ASYNC_GLOBAL_COMPONENTS)) {
      app.component(name, defineAsyncComponent(loader))
    }

    if (inBrowser) {
      let routeCollapseSeq = 0
      const prevOnAfterRouteChange = router.onAfterRouteChange
      router.onAfterRouteChange = async (to) => {
        const seq = ++routeCollapseSeq
        await prevOnAfterRouteChange?.(to)
        await nextTick()
        window.requestAnimationFrame(() => {
          if (seq !== routeCollapseSeq) return
          // 依賴 VitePress 1.x 預設主題側欄 DOM 結構：收合非目前所在群組
          document
            .querySelectorAll<HTMLElement>(
              '#VPSidebarNav .VPSidebarItem.collapsible:not(.collapsed):not(.is-active):not(.has-active) > .item > .caret'
            )
            .forEach((caret) => caret.click())
        })
      }
    }
  }
} satisfies Theme
