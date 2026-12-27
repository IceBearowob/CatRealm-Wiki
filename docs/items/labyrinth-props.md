# 迷宮場內物件

> [!WARNING] 資料變動提醒
> 資料仍會調整，遊戲內容有可能變動。

<div class="mc-item-overview">
<div class="mc-item-intro">

迷宮場內物件是分布於 [**迷宮遠征**](/mechanics/mode/infinite-labyrinth) 各層走廊與房間中的可互動場景物件與機關，包含可打破的**罐子**、可搜尋的**遺骸**、可飲用的**泉水**，以及藏於地板下方的**地板陷阱**。

<div class="mc-block-showcase-group">
  <figure class="mc-block-showcase">
    <img :src="withBase('/textures/item/custom/infinite_labyrinth/prop/pot.png')" width="96" height="96" alt="迷宮罐子" />
    <figcaption>罐子</figcaption>
  </figure>
  <figure class="mc-block-showcase">
    <img :src="withBase('/textures/item/custom/infinite_labyrinth/prop/remains.png')" width="96" height="96" alt="迷宮遺骸" />
    <figcaption>遺骸</figcaption>
  </figure>
  <figure class="mc-block-showcase">
    <img :src="withBase('/textures/item/custom/infinite_labyrinth/prop/fountain.png')" width="96" height="96" alt="迷宮泉水" />
    <figcaption>泉水</figcaption>
  </figure>
  <figure class="mc-block-showcase">
    <img :src="withBase('/textures/item/custom/infinite_labyrinth/prop/fountain_dry.png')" width="96" height="96" alt="乾涸的迷宮泉水" />
    <figcaption>泉水（飲用後）</figcaption>
  </figure>
</div>

</div>
<div class="mc-item-infobox">

| 項目 | 資料 |
| :--- | :--- |
| 類型 | 場內互動物件（方塊實體） |
| 可堆疊數量 | 1 |
| 是否可以挖（敲）掉 | 不可以（罐子可打碎，其餘不可挖走） |
| 正常遊玩是否可以獲得 | 不可以（場內自動生成） |

</div>
</div>

> [!NOTE] 起點保護與撤離限制
> - 每層開戰後的**起點保護**期間（離開起點 **1.5 格**或主動出手前），無法撿取物品或與場內物件互動。
> - 從罐子與遺骸取得的物品及金幣，須在精英層站上 [**撤離陣**](/items/labyrinth-pads) 成功撤離才能帶回家（金幣 1:1 兌換為 <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **貓幣**）；場內倒下時該場戰利品會掉在原地（隊友可撿起）。

## 獲取方式

罐子、遺骸、泉水與地板陷阱皆為 [**迷宮遠征**](/mechanics/mode/infinite-labyrinth) 場內自動生成的場景物件與機關，無法在生存模式挖掘或取得。

## 使用方法

| 物件 | 互動方式 | 效果與掉落 |
| :--- | :--- | :--- |
| <img :src="withBase('/textures/item/custom/infinite_labyrinth/prop/pot.png')" width="24" alt="罐子" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **罐子** | 攻擊（左鍵）一打即碎 | 必定有掉落（不再出現空罐子），內含補給品與金幣（樓層越高越多，誰撿到歸誰），亦有機會找到 [**魔力瓶**](/items/mana-bottle) |
| <img :src="withBase('/textures/item/custom/infinite_labyrinth/prop/remains.png')" width="24" alt="遺骸" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **遺骸** | 左鍵或右鍵皆可搜尋 | 掉落補給品與金幣；另有 **10%** 機率開出稀有 [**迷宮鑰匙**](/items/labyrinth-keys)，亦有機會獲得當前區域限定的 [**迷宮遺物**](/items/labyrinth-relics) 或 [**魔力瓶**](/items/mana-bottle) |
| <img :src="withBase('/textures/item/custom/infinite_labyrinth/prop/fountain.png')" width="24" alt="泉水" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **泉水** | 右鍵飲用（每處限一次） | **回滿生命值**、**補滿副手** [**魔力水晶**](/items/mana-orb)，並獲得 **30 秒力量**效果；飲用後無法再次使用 |

> [!TIP] 泉水使用建議
> 每處泉水皆為一次性補給，建議在血量或魔力偏低，或是準備喚醒精英大廳的首領前再飲用。

## 其他

### 地板陷阱

迷宮各層的地板下方亦藏有環境陷阱：

- **辨識線索**：觸發點附近偶爾會冒出粒子提示；**Java 版**玩家在地板表面還能看見淡淡的裂痕。
- **觸發延遲**：踩到陷阱時會先發出「喀」一聲，有大約 **1 秒**的反應時間可供閃避，隨後才會發動效果（例如射箭）。
- **已知類型**：依管理員測試指令，系統收錄 **6 種**陷阱類型——`arrows`（箭矢）、`darkness`（黑暗）、`flames`（火焰）、`gas`（毒氣）、`laser`（雷射）、`magma`（岩漿），以及裂痕程度 `0～9`（詳見 [`/room config infinite_labyrinth`](/commands/room-config-labyrinth)）。

## 物品 ID

暫無公開方塊／物品 ID。

---

相關頁面：[**迷宮遠征**](/mechanics/mode/infinite-labyrinth)｜[**傳送陣與撤離陣**](/items/labyrinth-pads)｜[**迷宮寶箱**](/items/labyrinth-chests)｜[**迷宮鑰匙**](/items/labyrinth-keys)｜[**迷宮遺物**](/items/labyrinth-relics)｜[**魔力瓶**](/items/mana-bottle)｜[**魔力水晶**](/items/mana-orb)｜[**`/room config infinite_labyrinth`**](/commands/room-config-labyrinth)

<script setup>
import { withBase } from 'vitepress'
</script>
