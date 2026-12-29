# 魔力塊

> [!WARNING] 資料變動提醒
> 資料仍會調整，遊戲內容有可能變動。

<div class="mc-item-overview">
<div class="mc-item-intro">

魔力塊是構成特殊空島 **[魔力空島](/mechanics/land/special-islands#魔力空島)** 的自訂動態發光方塊，可挖掘帶走作為發光建材，或用來合成隨身補魔的 [**魔力瓶**](/items/mana-bottle)。

<figure class="mc-block-showcase is-glowing">
  <img :src="withBase('/textures/block/custom/magic_system_mana_block.png')" width="96" height="96" alt="魔力塊" />
  <figcaption>魔力塊</figcaption>
</figure>

</div>
<div class="mc-item-infobox">

| 項目 | 資料 |
| :--- | :--- |
| 類型 | 自訂方塊 |
| 可堆疊數量 | 64 |
| 是否可以挖（敲）掉 | 可以（會掉落方塊本身） |
| 正常遊玩是否可以獲得 | 可以 |

</div>
</div>

## 獲取方式

魔力塊僅能從 **[魔力空島](/mechanics/land/special-islands#魔力空島)** 挖掘取得：

- 整座魔力空島是一大簇水晶簇形狀，全部由會動的「**魔力塊**」組成（分為中型 `80%`、大型 `20%`，尺寸同隨機空島）。
- 在領地選單生成新的隨機領地（每次 **1,000 貓幣**）時，有 **0.50%** 機率抽到魔力空島（中型 `0.40%` ／ 大型 `0.10%`），詳見 **[領地抽選](/mechanics/land/odds)**。
- 島所在的區塊預設解鎖，其餘外圍區塊適用 **[區塊解鎖](/mechanics/land/chunk-unlock)** 規則；可刪除（不退費）且不可重新生成。

## 使用方法

- **可挖掘與放置**：魔力塊可以挖下、會正常掉落，並可攜帶至其他地方擺放作為建材與裝飾。
- **跨平台發光差異**：**Java 版**魔力塊本身具有發光效果（在暗處會自行發光）；**基岩版**則會依周圍亮度顯示。
- **合成魔力瓶**：**1 個魔力塊** 可合成 **9 個** [**魔力瓶**](/items/mana-bottle)（丟出去碎開後會掉出魔力球）。

<CatRealmCraftingRecipe
  shapeless
  :slots="[
    { icon: '/textures/block/custom/magic_system_mana_block.png', name: '魔力塊' },
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null
  ]"
  :output="{ icon: '/textures/item/custom/magic_system/mana_bottle.png', name: '魔力瓶', count: 9 }"
/>

- **不會隨方塊帶走回魔**：將魔力塊挖走放到**魔力空島以外**的地方時，僅作建材與合成材料，**不會自動回復魔力**。

## 其他

### 魔力空島回魔效果

回魔效果綁定於 **[魔力空島](/mechanics/land/special-islands#魔力空島)** 領地本身（包含別人的魔力空島），站在島上會定時在身邊冒出 [**魔力球**](/creatures/mana-ball) 供 [**魔力水晶**](/items/mana-orb) 吸附；詳細產出頻率、上限與冷卻規則請參閱 **[魔力空島](/mechanics/land/special-islands#魔力空島)** 與 **[魔力球](/creatures/mana-ball)**。

> [!NOTE] 圖鑑解鎖
> 第一次踏上任何一座魔力空島時，即可解鎖 **[空島圖鑑](/guide/island)** 中的「魔力空島」。

## 物品 ID

<div class="mc-data-table">

| 物品 | 物品 ID |
| :--- | :--- |
| <img :src="withBase('/textures/block/custom/magic_system_mana_block.png')" width="24" alt="魔力塊" /> **魔力塊** | `magic_system.mana_block` |

</div>

---

相關頁面：[**魔法**](/mechanics/magic)｜[**魔力瓶**](/items/mana-bottle)｜[**魔力球**](/creatures/mana-ball)｜[**魔力水晶**](/items/mana-orb)｜[**魔法武器**](/items/magic-weapons)｜[**特殊空島・魔力空島**](/mechanics/land/special-islands#魔力空島)｜[**領地抽選**](/mechanics/land/odds)

<script setup>
import { withBase } from 'vitepress'
</script>
