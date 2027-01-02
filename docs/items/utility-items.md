# 其他

<div class="mc-item-overview">
<div class="mc-item-intro">

本頁收錄 [**商店（零售）**](/mechanics/shop/retail) 中未獨立成頁的自訂方塊與實用工具道具：**地標**、**箭頭方塊**、**物品展示框透明遮罩**、**地圖不可複製化材料**與**生物靜音針**。

<div class="mc-block-showcase-group">
  <figure class="mc-block-showcase">
    <img :src="withBase('/textures/block/custom/landmark__off.png')" width="64" height="64" alt="地標" style="width:64px;height:64px" />
    <figcaption>地標</figcaption>
  </figure>
  <figure class="mc-block-showcase">
    <img :src="withBase('/textures/block/custom/arrow_block__up__off.png')" width="64" height="64" alt="箭頭方塊" style="width:64px;height:64px" />
    <figcaption>箭頭方塊</figcaption>
  </figure>
  <figure class="mc-block-showcase">
    <img :src="withBase('/textures/item/custom/item_frame_transparent_masking.png')" width="64" height="64" alt="物品展示框透明遮罩" style="width:64px;height:64px" />
    <figcaption>物品展示框透明遮罩</figcaption>
  </figure>
  <figure class="mc-block-showcase">
    <img :src="withBase('/textures/item/custom/map_uncopyable_ingredient.png')" width="64" height="64" alt="地圖不可複製化材料" style="width:64px;height:64px" />
    <figcaption>地圖不可複製化材料</figcaption>
  </figure>
  <figure class="mc-block-showcase">
    <img :src="withBase('/textures/item/custom/silent_mob_needle.png')" width="64" height="64" alt="生物靜音針" style="width:64px;height:64px" />
    <figcaption>生物靜音針</figcaption>
  </figure>
</div>

</div>
<div class="mc-item-infobox">

| 項目 | 資料 |
| :--- | :--- |
| 類型 | 自訂方塊／實用道具 |
| 可堆疊數量 | 64 |
| 是否可以挖（敲）掉 | 方塊類（地標／箭頭方塊）可以 |
| 正常遊玩是否可以獲得 | 可以 |

</div>
</div>

## 獲取方式

- [**商店（零售）**](/mechanics/shop/retail) 使用貓幣購買（亦可使用 [`/shop`](/commands/shop) 指令購買；注意零售指令中箭頭方塊代碼為 `arrow`）。

## 使用方法

### 地標

- 放置前可於**鐵砧**改名作為顯示文字（未改名時顯示「地標」）；挖起後會保留名稱。
- 通上**紅石訊號**後啟動：**64 格內**玩家可**隔牆**看到方塊上方 **3 格**處上下跳動的圖示與水藍色名稱。
- **距離漸顯**：靠近至 **4 格內**不顯示，**4～8 格**之間會漸漸浮現。

### 箭頭方塊

- 畫著箭頭的裝飾方塊，通上**紅石訊號**時箭頭會發亮，斷電即恢復暗態。
- 放置時依玩家視線決定朝向：
  - **往下看**：朝上
  - **往上看**：朝下
  - **平視**：朝面向方向的**反方向**（例如面向北方放置會朝南）

### 物品展示框透明遮罩

- **使用方式**：對**已放入物品**的物品展示框（含發光展示框）按右鍵，使其變成透明、只顯示裡面的物品（須具備「**使用實體**」權限；創造模式不消耗）。
- **互動與容器開啟**：
  - 透明後**無法再轉動**展示物品。
  - **不蹲下右鍵**透明展示框，會直接開啟它貼附的後方容器（例如箱子），並套用原版開箱限制。
  - 在他人領地透過透明展示框開容器須具備「**使用方塊**」權限；要在容器內拿放物品才須具備「**改變容器**」權限。
- **返還規則**：打掉展示框內的物品時，展示框會恢復可見並**退回遮罩**（創造模式不掉）；打掉整個展示框時同樣會退回。

### 地圖不可複製化材料

- **使用方式**：在工作台將本材料與**已繪製的地圖**一同合成（不限格位）。
- **效果**：產出的同一張地圖會多出一行紅字「`不可複製`」，此後**無法在工作台、製圖台或合成器複製**，也**無法再次與本材料合成**；其餘地圖功能皆與原版相同。

<CatRealmCraftingRecipe
  shapeless
  :slots="[
    { icon: '/textures/item/custom/map_uncopyable_ingredient.png', name: '地圖不可複製化材料' },
    { icon: '/textures/item/map.png', name: '已繪製的地圖' },
    null,
    null,
    null,
    null,
    null,
    null,
    null
  ]"
  :output="{ icon: '/textures/item/map.png', name: '已繪製的地圖（不可複製）' }"
/>

### 生物靜音針

- **使用方式**：對生物按右鍵將針插在牠身上，使其不再發出任何聲音（須具備「**使用實體**」權限；創造模式不消耗）。
- **限制**：
  - 不可對**玩家**使用。
  - 不可對**已經靜音**的生物使用（會提示「`不能使用在已經靜音的生物`」）。
- **返還規則**：插上後**無法拔除**，僅在該生物**死亡時**掉落歸還。

## 其他

### 價格與用途總覽

| 圖示 | 名稱 | 零售價 | 用途摘要 |
| :---: | :--- | :---: | :--- |
| <img :src="withBase('/textures/block/custom/landmark__off.png')" width="24" alt="地標" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **地標** | **300** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | 通紅石後在上方顯示可隔牆看見的圖示與名稱 |
| <img :src="withBase('/textures/block/custom/arrow_block__up__off.png')" width="24" alt="箭頭方塊" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **箭頭方塊** | **5** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | 依視線決定朝向的裝飾方塊，通紅石時發亮 |
| <img :src="withBase('/textures/item/custom/item_frame_transparent_masking.png')" width="24" alt="物品展示框透明遮罩" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **物品展示框透明遮罩** | **50** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | 使已放入物品的展示框變透明，可直接穿透開啟後方容器 |
| <img :src="withBase('/textures/item/custom/map_uncopyable_ingredient.png')" width="24" alt="地圖不可複製化材料" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **地圖不可複製化材料** | **10** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | 與已繪製地圖合成，防止地圖被複製 |
| <img :src="withBase('/textures/item/custom/silent_mob_needle.png')" width="24" alt="生物靜音針" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **生物靜音針** | **50** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | 使生物不再發出聲音，死亡時掉落歸還 |

## 物品 ID

<div class="mc-data-table">

| 物品 | 物品 ID |
| :--- | :--- |
| <img :src="withBase('/textures/block/custom/landmark__off.png')" width="24" alt="地標" /> **地標** | `landmark` |
| <img :src="withBase('/textures/block/custom/arrow_block__up__off.png')" width="24" alt="箭頭方塊" /> **箭頭方塊** | `arrow_block` |
| <img :src="withBase('/textures/item/custom/item_frame_transparent_masking.png')" width="24" alt="物品展示框透明遮罩" /> **物品展示框透明遮罩** | `item_frame_transparent_masking` |
| <img :src="withBase('/textures/item/custom/map_uncopyable_ingredient.png')" width="24" alt="地圖不可複製化材料" /> **地圖不可複製化材料** | `map_uncopyable_ingredient` |
| <img :src="withBase('/textures/item/custom/silent_mob_needle.png')" width="24" alt="生物靜音針" /> **生物靜音針** | `silent_mob_needle` |

</div>

---

相關頁面：[**商店（零售）**](/mechanics/shop/retail)｜[**`/shop`**](/commands/shop)｜[**領地設定**](/mechanics/land/config)

<script setup>
import { withBase } from 'vitepress'
</script>
