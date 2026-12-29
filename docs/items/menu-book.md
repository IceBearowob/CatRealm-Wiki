# 選單書

<div class="mc-item-overview">
<div class="mc-item-intro">

選單書（遊戲內顯示名稱「**選單**」）是開啟貓域伺服器主選單的隨身道具，完成 [**新手初始化**](/mechanics/newbie-starter) 時會自動獲得一本，也可自行合成。

<figure class="mc-block-showcase">
  <img :src="withBase('/textures/item/custom/primary_menu/menu_book.png')" width="64" height="64" alt="選單書" style="width:64px;height:64px" />
  <figcaption>選單</figcaption>
</figure>

</div>
<div class="mc-item-infobox">

| 項目 | 資料 |
| :--- | :--- |
| 類型 | 系統隨身道具 |
| 可堆疊數量 | 1 |
| 正常遊玩是否可以獲得 | 可以 |

</div>
</div>

## 獲取方式

- **新手發放**：完成 [**新手初始化**](/mechanics/newbie-starter) 並傳送至個人 [**一格空島**](/mechanics/land/one-block-island) 時會自動領取 **1 本**。
- **自行合成**：若不慎遺失，可使用 **書 × 1、金粒 × 1** 在工作台合成。

<CatRealmCraftingRecipe
  shapeless
  :slots="[
    { icon: '/textures/item/book.png', name: '書' },
    { icon: '/textures/item/gold_nugget.png', name: '金粒' },
    null,
    null,
    null,
    null,
    null,
    null,
    null
  ]"
  :output="{ icon: '/textures/item/custom/primary_menu/menu_book.png', name: '選單' }"
/>

## 使用方法

- 拿在手上按**左鍵**或**右鍵**即可開啟主選單（等同輸入 [`/menu`](/commands/menu)）。
- **未蹲下右鍵**點擊箱子、門等可互動方塊時，會優先執行原版方塊互動，不會誤開主選單。

> [!TIP] 其他開啟主選單的方式
> 不帶選單書也可隨時輸入 [`/menu`](/commands/menu) 開啟主選單；**Java 版**可蹲下按交換副手鍵（預設 `Shift + F`），**基岩版**可快速按兩下背包鍵。

## 物品 ID

<div class="mc-data-table">

| 物品 | 物品 ID |
| :--- | :--- |
| <img :src="withBase('/textures/item/custom/primary_menu/menu_book.png')" width="24" alt="選單書" /> **選單書** | `primary_menu.menu_book` |

</div>

---

相關頁面：[**新手初始化**](/mechanics/newbie-starter)｜[**`/menu`**](/commands/menu)

<script setup>
import { withBase } from 'vitepress'
</script>
