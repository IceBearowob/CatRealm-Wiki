# 迷宮鑰匙

> [!WARNING] 資料變動提醒
> 資料仍會調整，遊戲內容有可能變動。

<div class="mc-item-overview">
<div class="mc-item-intro">

迷宮鑰匙是用來開啟 [**迷宮遠征**](/mechanics/mode/infinite-labyrinth) 中高階 [**迷宮寶箱**](/items/labyrinth-chests) 與精英層**寶庫寶箱**的消耗性道具，共分為 **稀有、傳說、神話** 三個品階。已移除一般迷宮鑰匙，一般寶箱可直接開啟。

<div class="mc-block-showcase-group">
  <figure class="mc-block-showcase">
    <img :src="withBase('/textures/item/custom/infinite_labyrinth/key_rare.png')" width="64" height="64" alt="稀有迷宮鑰匙" style="width:64px;height:64px" />
    <figcaption>稀有迷宮鑰匙</figcaption>
  </figure>
  <figure class="mc-block-showcase">
    <img :src="withBase('/textures/item/custom/infinite_labyrinth/key_legendary.png')" width="64" height="64" alt="傳說迷宮鑰匙" style="width:64px;height:64px" />
    <figcaption>傳說迷宮鑰匙</figcaption>
  </figure>
  <figure class="mc-block-showcase">
    <img :src="withBase('/textures/item/custom/infinite_labyrinth/key_mythic.png')" width="64" height="64" alt="神話迷宮鑰匙" style="width:64px;height:64px" />
    <figcaption>神話迷宮鑰匙</figcaption>
  </figure>
</div>

</div>
<div class="mc-item-infobox">

| 項目 | 資料 |
| :--- | :--- |
| 類型 | 消耗性道具 |
| 可堆疊數量 | 16 |
| 正常遊玩是否可以獲得 | 可以 |

</div>
</div>

## 獲取方式

| 鑰匙 | 取得來源 | 備註 |
| :--- | :--- | :--- |
| <img :src="withBase('/textures/item/custom/infinite_labyrinth/key_rare.png')" width="24" alt="稀有迷宮鑰匙" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **稀有迷宮鑰匙** | 迷宮內一般寶箱 **12%**、遺骸 **10%**、普通層最後一隻怪 **30%**、對應精英掉落 | 迷宮內拾取者須於精英層成功撤離才能帶回 |
| <img :src="withBase('/textures/item/custom/infinite_labyrinth/key_legendary.png')" width="24" alt="傳說迷宮鑰匙" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **傳說迷宮鑰匙** | [**鑽石抽獎**](/mechanics/raffle/diamond)（`2.00%`）、迷宮精英掉落（與守衛寶庫同級） | 鑽石抽獎取得者**可交易**；迷宮內掉落者須成功撤離 |
| <img :src="withBase('/textures/item/custom/infinite_labyrinth/key_mythic.png')" width="24" alt="神話迷宮鑰匙" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **神話迷宮鑰匙** | [**鑽石抽獎**](/mechanics/raffle/diamond)（`0.25%`）、迷宮精英掉落（與守衛寶庫同級） | 鑽石抽獎取得者**可交易**；迷宮內掉落者須成功撤離 |

> [!NOTE] 一般迷宮鑰匙已移除
> 一般寶箱無須消耗鑰匙即可直接右鍵開啟。精英層打倒精英後，該精英會掉落與其守護的寶庫寶箱同級的迷宮鑰匙。

## 使用方法

- **同階開啟**：持同稀有度的迷宮鑰匙右鍵開啟 [**迷宮寶箱**](/items/labyrinth-chests)，成功率 **100%**，每開一次消耗 1 把。
- **低階試開**：持較低階的鑰匙可試開一次——**低一階機率 10%**、**低兩階機率 1%**。點下去即消耗鑰匙，**失敗的話該寶箱所有人都打不開了**。
- **開鎖圖示**：準星對準寶箱時，動作列中央會以**整則置中**顯示開鎖提示與圖示，依序表示「**打得開／100%／10%／1%／打不開**」。

## 物品 ID

<div class="mc-data-table">

| 物品 | 物品 ID |
| :--- | :--- |
| <img :src="withBase('/textures/item/custom/infinite_labyrinth/key_rare.png')" width="24" alt="稀有迷宮鑰匙" /> **稀有迷宮鑰匙** | `infinite_labyrinth.key.rare` |
| <img :src="withBase('/textures/item/custom/infinite_labyrinth/key_legendary.png')" width="24" alt="傳說迷宮鑰匙" /> **傳說迷宮鑰匙** | `infinite_labyrinth.key.legendary` |
| <img :src="withBase('/textures/item/custom/infinite_labyrinth/key_mythic.png')" width="24" alt="神話迷宮鑰匙" /> **神話迷宮鑰匙** | `infinite_labyrinth.key.mythic` |

</div>

---

相關頁面：[**迷宮寶箱**](/items/labyrinth-chests)｜[**迷宮遠征**](/mechanics/mode/infinite-labyrinth)｜[**鑽石抽獎**](/mechanics/raffle/diamond)｜[**迷宮遠征 Boss 生物**](/creatures/labyrinth/bosses)

<script setup>
import { withBase } from 'vitepress'
</script>
