# 放逐核心

<div class="mc-item-overview">
<div class="mc-item-intro">

放逐核心是 [**商店（零售）**](/mechanics/shop/retail) 販售的自動清除方塊，共有**終界使者放逐核心**與**蝙蝠放逐核心**兩種，免接紅石即可定期移除範圍內未命名的對應生物。

<div class="mc-block-showcase-group">
  <figure class="mc-block-showcase">
    <img :src="withBase('/textures/block/custom/enderman_exile_core__off.png')" width="64" height="64" alt="終界使者放逐核心" style="width:64px;height:64px" />
    <figcaption>終界使者放逐核心</figcaption>
  </figure>
  <figure class="mc-block-showcase">
    <img :src="withBase('/textures/block/custom/bat_exile_core__off.png')" width="64" height="64" alt="蝙蝠放逐核心" style="width:64px;height:64px" />
    <figcaption>蝙蝠放逐核心</figcaption>
  </figure>
</div>

</div>
<div class="mc-item-infobox">

| 項目 | 資料 |
| :--- | :--- |
| 類型 | 自訂功能方塊 |
| 可堆疊數量 | 64 |
| 是否可以挖（敲）掉 | 可以 |
| 正常遊玩是否可以獲得 | 可以 |

</div>
</div>

## 獲取方式

- [**商店（零售）**](/mechanics/shop/retail) 使用貓幣購買（亦可使用 [`/shop`](/commands/shop) 指令購買）。

## 使用方法

- **自動循環**：放置後免接紅石，會以**暗約 4 秒、亮約 1 秒**（約 **5 秒一輪**）循環運作。
- **清除效果**：每次亮起時，移除 **64 格內**最近 **1 隻未被命名牌命名的**目標生物（**無掉落物與經驗**），並從目標位置拉出一道粒子線回到核心。
- **命名保護**：使用命名牌取過名字的生物**不受影響**。

## 其他

### 種類與價格

| 圖示 | 名稱 | 零售價 | 粒子線與維度限制 |
| :---: | :--- | :---: | :--- |
| <img :src="withBase('/textures/block/custom/enderman_exile_core__off.png')" width="24" alt="終界使者放逐核心" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **終界使者放逐核心** | **500** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | 拉出靈魂火焰粒子線；**終界內不會作用** |
| <img :src="withBase('/textures/block/custom/bat_exile_core__off.png')" width="24" alt="蝙蝠放逐核心" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **蝙蝠放逐核心** | **300** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | 拉出粒子線；主世界、地獄、終界**全維度有效** |

## 物品 ID

<div class="mc-data-table">

| 物品 | 物品 ID |
| :--- | :--- |
| <img :src="withBase('/textures/block/custom/enderman_exile_core__off.png')" width="24" alt="終界使者放逐核心" /> **終界使者放逐核心** | `enderman_exile_core` |
| <img :src="withBase('/textures/block/custom/bat_exile_core__off.png')" width="24" alt="蝙蝠放逐核心" /> **蝙蝠放逐核心** | `bat_exile_core` |

</div>

---

相關頁面：[**商店（零售）**](/mechanics/shop/retail)｜[**`/shop`**](/commands/shop)

<script setup>
import { withBase } from 'vitepress'
</script>
