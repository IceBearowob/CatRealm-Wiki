# 禮物盒與驚喜盒

<div class="mc-item-overview">
<div class="mc-item-intro">

本頁收錄貓域伺服器中四種盒狀自訂方塊：**禮物盒**、**拆開的禮物盒**、**驚喜盒**與**損壞的驚喜盒**的已知外觀與規則。

<div class="mc-block-showcase-group">
  <figure class="mc-block-showcase">
    <img :src="withBase('/textures/block/custom/gift_box.png')" width="64" height="64" alt="禮物盒" style="width:64px;height:64px" />
    <figcaption>禮物盒</figcaption>
  </figure>
  <figure class="mc-block-showcase">
    <img :src="withBase('/textures/block/custom/damaged_gift_box.png')" width="64" height="64" alt="拆開的禮物盒" style="width:64px;height:64px" />
    <figcaption>拆開的禮物盒</figcaption>
  </figure>
  <figure class="mc-block-showcase">
    <img :src="withBase('/textures/block/custom/surprise_box.png')" width="64" height="64" alt="驚喜盒" style="width:64px;height:64px" />
    <figcaption>驚喜盒</figcaption>
  </figure>
  <figure class="mc-block-showcase">
    <img :src="withBase('/textures/block/custom/damaged_surprise_box.png')" width="64" height="64" alt="損壞的驚喜盒" style="width:64px;height:64px" />
    <figcaption>損壞的驚喜盒</figcaption>
  </figure>
</div>

</div>
<div class="mc-item-infobox">

| 項目 | 資料 |
| :--- | :--- |
| 類型 | 自訂活動方塊 |
| 可堆疊數量 | 1 |
| 是否可以挖（敲）掉 | 驚喜盒不可（活動場地）；禮物盒待確認 |
| 正常遊玩是否可以獲得 | 驚喜盒不可（活動生成）；禮物盒待確認 |

</div>
</div>

## 獲取方式

- **驚喜盒／損壞的驚喜盒**：於 [**周年快樂**](/mechanics/mode/happy-anniversary) 活動場地內自動散布（打開後轉變為**損壞的驚喜盒**）。
- **禮物盒／拆開的禮物盒**：目前站內尚無正式活動取得方式紀錄，待遊戲內實測或官方公告後補齊。

<!-- TODO: 待遊戲內實測確認禮物盒與拆開的禮物盒的取得管道、開啟效果與互動規則 -->

## 使用方法

### 驚喜盒開啟規則

- **開啟方式**：在活動進行中，**不要潛行**，直接對著驚喜盒按右鍵即可打開；打開後會轉變為**損壞的驚喜盒**。
- **拾取歸屬**：開出的金幣與道具**只有打開該盒子的玩家撿得起來**。

> [!NOTE] 與同名家具的差異
> 家具清單中的 `furniture.anniversary_box`（驚喜盒）是獨立的擺飾家具，與本頁的活動方塊 `surprise_box` 不同（見 [**家具**](/items/furniture)）。

## 其他

### 驚喜盒內容物與機率

| 機率 | 內容 |
| :---: | :--- |
| **80%** | 掉落 **1～2 枚金幣**（活動結束時 1:1 兌換為 <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **貓幣**，無法帶出場） |
| **15%** | 掉落道具（**8 顆終界珍珠**、**16 個風彈**、**跳躍 II 飛濺藥水**或**迅捷 II 飛濺藥水**其中之一） |
| **5%** | 冒出點燃的 **TNT**，**2 秒後**爆炸（會炸傷附近玩家，**不會破壞地圖**） |

> [!INFO] 禮物盒資料待補
> 目前站內尚無**禮物盒**與**拆開的禮物盒**的正式活動取得方式與開啟機率紀錄，待遊戲內實測或官方公告後補齊。

## 物品 ID

| 圖示 | 物品名稱 | 物品 ID | 出現場合 |
| :---: | :--- | :--- | :--- |
| <img :src="withBase('/textures/block/custom/gift_box.png')" width="24" alt="禮物盒" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **禮物盒** | `gift_box` | 暫未公布 |
| <img :src="withBase('/textures/block/custom/damaged_gift_box.png')" width="24" alt="拆開的禮物盒" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **拆開的禮物盒** | `damaged_gift_box` | 暫未公布 |
| <img :src="withBase('/textures/block/custom/surprise_box.png')" width="24" alt="驚喜盒" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **驚喜盒** | `surprise_box` | [**周年快樂**](/mechanics/mode/happy-anniversary) |
| <img :src="withBase('/textures/block/custom/damaged_surprise_box.png')" width="24" alt="損壞的驚喜盒" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **損壞的驚喜盒** | `damaged_surprise_box` | [**周年快樂**](/mechanics/mode/happy-anniversary)（驚喜盒開啟後） |

---

相關頁面：[**周年快樂**](/mechanics/mode/happy-anniversary)｜[**家具**](/items/furniture)

<script setup>
import { withBase } from 'vitepress'
</script>
