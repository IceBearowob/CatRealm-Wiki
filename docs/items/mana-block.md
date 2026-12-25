# 魔力塊

魔力塊是構成特殊空島 **[魔力空島](/mechanics/land/special-islands#魔力空島)** 的自訂動態發光方塊，可挖掘帶走作為發光建材，或用來合成隨身補魔的 [**魔力瓶**](/items/mana-bottle)。

<figure class="mc-block-showcase is-glowing">
  <img :src="withBase('/textures/block/custom/magic_system_mana_block.png')" width="96" height="96" alt="魔力塊" />
  <figcaption>魔力塊</figcaption>
</figure>

## 獲取方式

魔力塊僅能從 **[魔力空島](/mechanics/land/special-islands#魔力空島)** 挖掘取得：

- 整座魔力空島是一大簇水晶簇形狀，全部由會動的「**魔力塊**」組成（分為中型 `80%`、大型 `20%`，尺寸同隨機空島）。
- 在領地選單生成新的隨機領地（每次 **1,000 貓幣**）時，有 **0.50%** 機率抽到魔力空島（中型 `0.40%` ／ 大型 `0.10%`），詳見 **[領地抽選](/mechanics/land/odds)**。
- 島所在的區塊預設解鎖，其餘外圍區塊適用 **[區塊解鎖](/mechanics/land/chunk-unlock)** 規則；可刪除（不退費）且不可重新生成。

## 用途與性質

- **可挖掘與放置**：魔力塊可以挖下、會正常掉落，並可攜帶至其他地方擺放作為建材與裝飾。
- **跨平台發光差異**：**Java 版**魔力塊本身具有發光效果（模型 `light_emission: 15`，在暗處會自行發光）；**基岩版**則會依周圍亮度顯示。
- **合成魔力瓶**：**1 個魔力塊** 可合成 **9 個** [**魔力瓶**](/items/mana-bottle)（丟出去碎開後會掉出魔力球）。
- **不會隨方塊帶走回魔**：將魔力塊挖走放到**魔力空島以外**的地方時，僅作建材與合成材料，**不會自動回復魔力**。

## 魔力空島回魔效果

只有在 **[魔力空島](/mechanics/land/special-islands#魔力空島)** 的領地範圍內（包含別人的魔力空島也算），才會觸發自動產出魔力球的效果：

- 站在魔力空島領地上時，身邊每 **4 秒**會冒出一顆 **40 點**的 [**魔力球**](/creatures/mana-ball)，附近最多同時存在 **5 顆**（取代原本每秒直接回復 5 點魔力的舊機制）。
- **主手或副手**拿著 [**魔力水晶**](/items/mana-orb) 靠近即可吸附補給，只補缺少的魔力，剩下的會留在地上。
- 用魔法打中目標後，**10 秒**內不會冒出新的魔力球。
- 魔力球靠近時會自動合併、會被水流推動，超過 **5 分鐘**即會消失。

> [!NOTE] 圖鑑解鎖
> 第一次踏上任何一座魔力空島時，即可解鎖 **[空島圖鑑](/guide/island)** 中的「魔力空島」。

## 資料

以下列出魔力塊對應的資源／語系鍵：

<div class="mc-data-table">

| 方塊 | 語系鍵 |
| :--- | :--- |
| <img :src="withBase('/textures/block/custom/magic_system_mana_block.png')" width="24" alt="魔力塊" /> **魔力塊** | `items.magic_system.mana_block` |

</div>

---

相關頁面：[**魔力瓶**](/items/mana-bottle)｜[**魔力球**](/creatures/mana-ball)｜[**魔力水晶**](/items/mana-orb)｜[**魔法武器**](/items/magic-weapons)｜[**特殊空島・魔力空島**](/mechanics/land/special-islands#魔力空島)｜[**領地抽選**](/mechanics/land/odds)

<script setup>
import { withBase } from 'vitepress'
</script>
