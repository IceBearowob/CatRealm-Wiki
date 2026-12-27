# 網子

<div class="mc-item-overview">
<div class="mc-item-intro">

網子是 [**悠閒釣魚**](/mechanics/mode/leisure-fishing) 中用來撈捕海底爬行類與小島陸地生物的專用工具，取得進背包後即可解鎖 [**素材圖鑑**](/guide/material) 對應條目。

<figure class="mc-block-showcase">
  <img :src="withBase('/textures/item/custom/leisure_fishing/net.png')" width="64" height="64" alt="網子" style="width:64px;height:64px" />
  <figcaption>網子</figcaption>
</figure>

</div>
<div class="mc-item-infobox">

| 項目 | 資料 |
| :--- | :--- |
| 類型 | 工具（悠閒釣魚） |
| 原版底材 | 剪刀 |
| 耐久度上限 | 64 |
| 可堆疊數量 | 1（不可堆疊） |
| 正常遊玩是否可以獲得 | 可以 |

</div>
</div>

## 獲取方式

在工作台使用以下材料合成（**木棒 2 + 線 2 + 鐵錠 1**）：

- <img :src="withBase('/textures/item/stick.png')" width="20" alt="木棒" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **木棒** × 2
- <img :src="withBase('/textures/item/string.png')" width="20" alt="線" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **線** × 2
- <img :src="withBase('/textures/item/iron_ingot.png')" width="20" alt="鐵錠" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **鐵錠** × 1

## 使用方法

- **操作方式**：主手拿著網子對準方向按**右鍵**，會撈起準星方向 **5 格內**的一隻目標生物（**不穿過方塊**，直接點擊該生物亦可），**一次一隻**。
- **適用對象**：共 **34 種**（詳見 [**海洋生物**](/creatures/leisure-fishing-creatures)），包含海底爬行類（螃蟹、寄居蟹、龍蝦等）以及小島陸地上的**椰子蟹、海鬣蜥、沙蟹**。
- **錯誤提示**：對不屬於網子撈捕的生物使用時，畫面下方會以紅字提示「`需要空手`」或「`需要釣竿`」。
- **領地權限**：在領地內撈捕生物須具備該領地的「**攻擊非敵對實體**」權限（見 [**領地設定**](/mechanics/land/config)）。

### 附魔

| 方式 | 規則 |
| :--- | :--- |
| **鐵砧** | 可附加「**耐久**」「**修補**」，並支援兩把網子合併（**不可**與原版剪刀在鐵砧或砂輪上混用） |
| **附魔突破** | 歸類為剪刀，使用「[**道具精煉板**](/items/refining-plates)」突破 |

## 其他

### 屬性與限制

| 項目 | 規格 |
| :--- | :--- |
| **遊戲內名稱** | 網子 |
| **原版底材** | 剪刀 |
| **耐久度上限** | **64** |
| **耐久消耗** | 每次成功撈到消耗 **1 點**；沒撈到、背包已滿或**創造模式**下不消耗 |
| **限制** | **不能**用來剪羊毛或拆鞍 |

## 物品 ID

<div class="mc-data-table">

| 物品 | 物品 ID |
| :--- | :--- |
| <img :src="withBase('/textures/item/custom/leisure_fishing/net.png')" width="24" alt="網子" /> **網子** | `leisure_fishing.net` |

</div>

---

相關頁面：[**悠閒釣魚**](/mechanics/mode/leisure-fishing)｜[**海洋生物**](/creatures/leisure-fishing-creatures)｜[**海洋生物(物品)**](/items/cooked-sea-creatures)｜[**素材圖鑑**](/guide/material)｜[**精煉板**](/items/refining-plates)

<script setup>
import { withBase } from 'vitepress'
</script>
