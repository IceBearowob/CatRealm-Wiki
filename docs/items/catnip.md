# 貓薄荷

<div class="mc-item-overview">
<div class="mc-item-intro">

貓薄荷是 [**商店（零售）**](/mechanics/shop/retail) 販售的多用途消耗品，可供玩家食用，或用於與**貓**、[**擬人化盔甲座**](/items/humanoid-armor-stand) 與 [**貓龍**](/creatures/nekodragon) 互動。

<figure class="mc-block-showcase">
  <img :src="withBase('/textures/item/custom/catnip.png')" width="64" height="64" alt="貓薄荷" style="width:64px;height:64px" />
  <figcaption>貓薄荷</figcaption>
</figure>

</div>
<div class="mc-item-infobox">

| 項目 | 資料 |
| :--- | :--- |
| 類型 | 消耗品 |
| 可堆疊數量 | 64 |
| 正常遊玩是否可以獲得 | 可以 |

</div>
</div>

## 獲取方式

- [**商店（零售）**](/mechanics/shop/retail)（單價 **1** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> 貓幣，或 [`/shop catnip buy`](/commands/shop)）。

## 使用方法

| 使用對象 | 操作方式 | 效果 | 權限／限制 |
| :--- | :--- | :--- | :--- |
| **自己** | 長按右鍵食用（不餓也能吃） | 回復 **1 點飢餓值**，附加**噁心 5 秒**、**幸運約 39 秒**；站在地上吃會原地坐下（受傷或按蹲下即站起） | 無 |
| **貓** | 手持右鍵 | 使貓趴下 **40～60 秒** | 僅限**野生**或**自己養的貓**（別人養的不行）；須「**使用實體**」權限 |
| **擬人化盔甲座** | 手持右鍵 | 第 1 次使其**蹲下**、第 2 次使其**躺平**；裝有靈魂者會暫停活動 **20 秒**後起身繼續活動 | 須「**使用實體**」權限 |
| **貓龍** | 手持右鍵 | 讓對應的 [**貓龍**](/creatures/nekodragon#照顧、點心與好感度) 興奮玩耍（冷卻與無感機率見貓龍專頁） | 身上須持有該隻貓龍的 [**龍哨子**](/items/nekodragon-whistle)；不會推進成長進度 |

> [!TIP] 創造模式與消耗
> 對貓、擬人化盔甲座或貓龍使用時，每次消耗 **1 個**貓薄荷（**創造模式下不消耗**）。想讓貓龍推進成長進度，請改餵 [**貓龍成長餐**](/items/nekodragon-feed)。

## 物品 ID

<div class="mc-data-table">

| 物品 | 物品 ID |
| :--- | :--- |
| <img :src="withBase('/textures/item/custom/catnip.png')" width="24" alt="貓薄荷" /> **貓薄荷** | `catnip` |

</div>

---

相關頁面：[**商店（零售）**](/mechanics/shop/retail)｜[**擬人化盔甲座**](/items/humanoid-armor-stand)｜[**擬人化盔甲座靈魂**](/items/humanoid-armor-stand-spirit)｜[**貓龍**](/creatures/nekodragon)｜[**貓龍成長餐**](/items/nekodragon-feed)

<script setup>
import { withBase } from 'vitepress'
</script>
