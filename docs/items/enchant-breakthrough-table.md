# 附魔突破台

<div class="mc-item-overview">
<div class="mc-item-intro">

附魔突破台是貓域伺服器 **[突破](/mechanics/breakthrough)** 系統使用的自訂方塊，放置後可開啟突破選單，為武器、工具與防具附加或升級 **[特殊附魔](/mechanics/special-enchants)**。

<figure class="mc-block-showcase">
  <img :src="withBase('/textures/block/custom/enchant_breakthrough_table.png')" width="96" height="96" alt="附魔突破台" />
  <figcaption>附魔突破台</figcaption>
</figure>

</div>
<div class="mc-item-infobox">

| 項目 | 資料 |
| :--- | :--- |
| 類型 | 自訂功能方塊 |
| 可堆疊數量 | 64 |
| 是否可以挖（敲）掉 | 可以（任意工具，斧最快） |
| 正常遊玩是否可以獲得 | 可以 |

</div>
</div>

## 獲取方式

附魔突破台僅能從 **[首領試煉](/mechanics/mode/boss-trial)** 通關後的 [結算寶箱](/items/boss-trial-chest) 取得，單件掉落機率為簡單 **1%**／普通 **2%**／困難 **3%**。

其方塊底層為蘑菇方塊（紅色蘑菇方塊），**空手或任意工具皆可挖下**（使用**斧**挖掘速度最快）。僅玩家能依領地權限破壞，挖下後會直接掉落附魔突破台本身，**爆炸與活塞皆無法移動或破壞**。

## 使用方法

附魔突破台可重複使用且不會消耗，主要在進行 **[突破](/mechanics/breakthrough)** 時搭配對應[**精煉板**](/items/refining-plates)、[**附魔石**](/items/enchant-stones)、鑽石與經驗等級，為目標裝備突破上 **[特殊附魔](/mechanics/special-enchants)**。

放下後**不潛行右鍵**即可開啟突破選單（手持任意物品皆同），**潛行右鍵**則會照常放置方塊。開啟選單後須待在台子 **8 格內**且在 **10 分鐘內**才算使用中，走遠或逾時都必須重新右鍵開啟。

## 物品 ID

<div class="mc-data-table">

| 物品 | 物品 ID |
| :--- | :--- |
| <img :src="withBase('/textures/block/custom/enchant_breakthrough_table.png')" width="24" alt="附魔突破台" /> **附魔突破台** | `enchant_breakthrough.table` |

</div>

---

相關頁面：[**突破**](/mechanics/breakthrough)｜[**突破模擬器**](/tools/breakthrough-simulator)｜[**精煉板**](/items/refining-plates)｜[**附魔石**](/items/enchant-stones)｜[**結算寶箱**](/items/boss-trial-chest)

<script setup>
import { withBase } from 'vitepress'
</script>
