# 捕捉瓶

> [!WARNING] 資料變動提醒
> 資料仍會調整，遊戲內容有可能變動。

<div class="mc-item-overview">
<div class="mc-item-intro">

捕捉瓶是用來捕捉 [**迷宮遠征**](/mechanics/mode/infinite-labyrinth) 中 [**奇幻生物**](/creatures/labyrinth/fantasy) 的專屬道具，成功撤離後即可帶回領地放出飼養與互動。

<div class="mc-block-showcase-group">
  <figure class="mc-block-showcase">
    <img :src="withBase('/textures/item/custom/infinite_labyrinth/bottle.png')" width="64" height="64" alt="捕捉瓶（空）" style="width:64px;height:64px" />
    <figcaption>捕捉瓶（空）</figcaption>
  </figure>
  <figure class="mc-block-showcase">
    <img :src="withBase('/textures/item/custom/infinite_labyrinth/bottle_common.png')" width="64" height="64" alt="捕捉瓶（一般奇幻生物）" style="width:64px;height:64px" />
    <figcaption>捕捉瓶（一般奇幻生物）</figcaption>
  </figure>
  <figure class="mc-block-showcase">
    <img :src="withBase('/textures/item/custom/infinite_labyrinth/bottle_rare.png')" width="64" height="64" alt="捕捉瓶（稀有奇幻生物）" style="width:64px;height:64px" />
    <figcaption>捕捉瓶（稀有奇幻生物）</figcaption>
  </figure>
  <figure class="mc-block-showcase">
    <img :src="withBase('/textures/item/custom/infinite_labyrinth/bottle_legendary.png')" width="64" height="64" alt="捕捉瓶（傳說奇幻生物）" style="width:64px;height:64px" />
    <figcaption>捕捉瓶（傳說奇幻生物）</figcaption>
  </figure>
  <figure class="mc-block-showcase">
    <img :src="withBase('/textures/item/custom/infinite_labyrinth/bottle_mythic.png')" width="64" height="64" alt="捕捉瓶（神話奇幻生物）" style="width:64px;height:64px" />
    <figcaption>捕捉瓶（神話奇幻生物）</figcaption>
  </figure>
</div>

</div>
<div class="mc-item-infobox">

| 項目 | 資料 |
| :--- | :--- |
| 類型 | 捕捉道具 |
| 可堆疊數量 | 16 |
| 正常遊玩是否可以獲得 | 可以 |

</div>
</div>

## 獲取方式

捕捉瓶為 [**迷宮遠征**](/mechanics/mode/infinite-labyrinth) 專用道具，裝有奇幻生物的捕捉瓶須於精英層站上撤離陣**成功撤離**，才能帶回領地。

## 使用方法

### 捕捉與撤離規則

- **捕捉奇幻生物**：在 [**迷宮遠征**](/mechanics/mode/infinite-labyrinth) 中，持空的捕捉瓶對 [**奇幻生物**](/creatures/labyrinth/fantasy) 按使用鍵即可將牠裝入瓶中（奇幻生物靠近時會逃跑，部分種類還會瞬移）。
- **瓶身專屬圖示**：24 種奇幻生物（含一般與異色外觀，共 **48 款**）皆有專屬瓶裝圖示，從瓶身即可分辨裝入的種類與異色狀態，已解鎖的 [**生物圖鑑**](/guide/creature) 也會顯示對應圖案。
- **開啟容器防誤放**：主手或副手拿著裝有奇幻生物的捕捉瓶開箱子、木桶或熔爐時，不會誤放出生物，也不會消耗瓶子。
- **圖鑑解鎖**：[**生物圖鑑**](/guide/creature) 只需在迷宮中**遇見**奇幻生物即可解鎖（一般與異色外觀分開計算，**無須先抓進瓶子**）。
- **撤離限制**：裝有奇幻生物的捕捉瓶須於精英層站上撤離陣**成功撤離**，才能帶回領地。
- **自帶空瓶撤離失敗**：若空瓶是從家裡**自帶進場**的，捕捉奇幻生物後若撤離失敗，捕捉瓶會**變回空瓶**。

### 領地放出與互動

- **放出條件**：在具備「**生成實體**」權限的領地對地面按使用鍵，即可放出瓶中的奇幻生物。
- **數量上限**：每塊領地最多可放出 **12 隻** 奇幻生物。
- **互動與限制**：放出後可**摸摸**、**餵食**，也能用**命名牌**取名；奇幻生物**不會參與戰鬥或生產資源**。
- **收回瓶中**：主人**蹲下對牠按使用鍵**即可收回捕捉瓶，並**保留原本的名字**。

## 物品 ID

<div class="mc-data-table">

| 物品 | 物品 ID |
| :--- | :--- |
| <img :src="withBase('/textures/item/custom/infinite_labyrinth/bottle.png')" width="24" alt="捕捉瓶" /> **捕捉瓶** | `infinite_labyrinth.bottle` |

</div>

---

相關頁面：[**迷宮遠征**](/mechanics/mode/infinite-labyrinth)｜[**迷宮遠征奇幻生物**](/creatures/labyrinth/fantasy)｜[**迷宮遠征生物**](/creatures/labyrinth/)｜[**生物圖鑑**](/guide/creature)

<script setup>
import { withBase } from 'vitepress'
</script>
