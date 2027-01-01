# 戰鬥假人

<div class="mc-item-overview">
<div class="mc-item-intro">

戰鬥假人是貓域伺服器用來測試各式攻擊傷害的互動道具，支援**近戰、投射物、[魔法](/mechanics/magic) 與召喚物**傷害顯示，方便玩家檢視裝備、附魔與法術的實際輸出。

<figure class="mc-block-showcase">
  <img :src="withBase('/textures/item/custom/training_dummy.png')" width="64" height="64" alt="戰鬥假人" style="width:64px;height:64px;image-rendering:pixelated" />
  <figcaption>戰鬥假人</figcaption>
</figure>

</div>
<div class="mc-item-infobox">

| 項目 | 資料 |
| :--- | :--- |
| 類型 | 傷害測試道具 |
| 可堆疊數量 | 16 |
| 是否可以挖（敲）掉 | 可以（蹲下右鍵回收） |
| 正常遊玩是否可以獲得 | 可以 |

</div>
</div>

> [!NOTE] 與家具「訓練假人」的區別
> 本頁為可合成並測試傷害的「**戰鬥假人**」（`magic_system.training_dummy`）；競標推出的立體擺飾家具則為「**訓練假人**」（`furniture.training_dummy`，見 [**家具**](/items/furniture)），兩者為不同物品。

## 獲取方式

- **合成**：使用 **3 個乾草捆**、**1 個標靶**與 **1 個盔甲座**於工作台合成。

<CatRealmCraftingRecipe
  :slots="[
    null,
    { icon: '/textures/block/hay_block.png', name: '乾草捆' },
    null,
    { icon: '/textures/block/hay_block.png', name: '乾草捆' },
    { icon: '/textures/block/target.png', name: '標靶' },
    { icon: '/textures/block/hay_block.png', name: '乾草捆' },
    null,
    { icon: '/textures/item/armor_stand.png', name: '盔甲座' },
    null
  ]"
  :output="{ icon: '/textures/item/custom/training_dummy.png', name: '戰鬥假人', count: 1 }"
/>

## 使用方法

### 傷害顯示與累計

- 可測試**近戰、投射物、[魔法](/mechanics/magic) 與召喚物**的傷害。
- **多種屬性傷害**會分開顯示，假人頭上另會顯示**累計傷害**；超過 **10 秒**沒有被打中時，累計傷害會自動歸零。

### 擺放、回收與領地權限

- 對地面右鍵即可放置戰鬥假人；**蹲下對假人按右鍵**可將其回收，回收時會在原地變為**掉落物**（不再直接放進背包）。
- 在領地內操作戰鬥假人需具備以下 [**領地權限**](/mechanics/land/config#領地權限)：
  - **擺放**：須具備「**建造方塊**」與「**生成實體**」權限
  - **回收**：須具備「**使用實體**」與「**破壞方塊**」權限
  - **攻擊**：須具備「**攻擊非敵對實體**」權限

### 音效、字幕與紀錄

- 放下、回收與被打中時皆會發出乾草捆的音效（被打得越重越大聲），**Java 版**另提供對應字幕（`放置戰鬥假人`、`拆下戰鬥假人`、`戰鬥假人受擊`）。
- 戰鬥假人的**放下與回收**皆會記錄在 [**紀錄（`/log`）**](/mechanics/log)。

## 物品 ID

<div class="mc-data-table">

| 物品 | 物品 ID |
| :--- | :--- |
| <img :src="withBase('/textures/item/custom/training_dummy.png')" width="24" alt="戰鬥假人" style="image-rendering:pixelated" /> **戰鬥假人** | `magic_system.training_dummy` |

</div>

---

相關頁面：[**魔法**](/mechanics/magic)｜[**魔法武器**](/items/magic-weapons)｜[**紀錄**](/mechanics/log)｜[**領地設定**](/mechanics/land/config)

<script setup>
import { withBase } from 'vitepress'
</script>
