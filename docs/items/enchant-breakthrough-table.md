# 附魔突破台

附魔突破台是貓域伺服器 **[突破](/mechanics/breakthrough)** 系統使用的自訂方塊，放置後可開啟突破選單，為武器、工具與防具附加或升級 **[特殊附魔](/mechanics/special-enchants)**。

<figure class="mc-block-showcase">
  <img :src="withBase('/textures/block/custom/enchant_breakthrough_table.png')" width="96" height="96" alt="附魔突破台" />
  <figcaption>附魔突破台（可堆疊至 <strong>64</strong>，可重複使用不消耗）</figcaption>
</figure>

## 獲取方式

- **掉落來源**：僅從 **[首領試煉](/mechanics/mode/boss-trial)** 通關後的結算寶箱掉落，單件掉落機率為簡單 **1%**／普通 **2%**／困難 **3%**。
- **挖掘方法**：方塊底層為蘑菇方塊（紅色蘑菇方塊），**空手或任意工具皆可挖下**（使用**斧**挖掘速度最快）；僅玩家能依領地權限破壞，挖下後會直接掉落附魔突破台本身，**爆炸與活塞皆無法移動或破壞**。

## 用途

- 在進行 **[突破](/mechanics/breakthrough)** 時使用，搭配對應[**精煉板**](/items/refining-plates)、[**附魔石**](/items/enchant-stones)、鑽石與經驗等級，為目標裝備突破上 **[特殊附魔](/mechanics/special-enchants)**。
- **操作與使用規則**：
  - 放下後**不潛行右鍵**開啟突破選單（手持任意物品皆同）；**潛行右鍵**照常放置方塊。
  - 開啟後須待在台子 **8 格內**且 **10 分鐘內**算使用中，走遠或逾時須重新右鍵開啟。
  - 可重複使用、不會消耗。

## 資料

以下列出附魔突破台在遊戲內對應的 `UniqueKey`（物品 ID）：

<div class="mc-data-table">

| 物品 | 物品 ID |
| :--- | :--- |
| <img :src="withBase('/textures/block/custom/enchant_breakthrough_table.png')" width="24" alt="附魔突破台" /> **附魔突破台** | `enchant_breakthrough.table` |

</div>

<script setup>
import { withBase } from 'vitepress'
</script>
