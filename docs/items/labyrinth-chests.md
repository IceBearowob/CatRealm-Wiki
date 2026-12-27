# 迷宮寶箱

> [!WARNING] 資料變動提醒
> 資料仍會調整，遊戲內容有可能變動。

<div class="mc-item-overview">
<div class="mc-item-intro">

迷宮寶箱是 [**迷宮遠征**](/mechanics/mode/infinite-labyrinth) 中取得金幣、魔法裝備、魔力水晶、魔力瓶、遺物與鑰匙的主要來源。每層清完敵人後出口會生成寶箱，精英層擊倒精英後大廳則會出現**寶庫寶箱**。

<div class="mc-block-showcase-group">
  <figure class="mc-block-showcase">
    <img :src="withBase('/textures/block/custom/infinite_labyrinth_chest_common.png')" width="96" height="96" alt="一般迷宮寶箱" />
    <figcaption>一般迷宮寶箱</figcaption>
  </figure>
  <figure class="mc-block-showcase">
    <img :src="withBase('/textures/block/custom/infinite_labyrinth_chest_rare.png')" width="96" height="96" alt="稀有迷宮寶箱" />
    <figcaption>稀有迷宮寶箱</figcaption>
  </figure>
  <figure class="mc-block-showcase">
    <img :src="withBase('/textures/block/custom/infinite_labyrinth_chest_legendary.png')" width="96" height="96" alt="傳說迷宮寶箱" />
    <figcaption>傳說迷宮寶箱</figcaption>
  </figure>
  <figure class="mc-block-showcase">
    <img :src="withBase('/textures/block/custom/infinite_labyrinth_chest_mythic.png')" width="96" height="96" alt="神話迷宮寶箱" />
    <figcaption>神話迷宮寶箱</figcaption>
  </figure>
  <figure class="mc-block-showcase">
    <img :src="withBase('/textures/block/custom/infinite_labyrinth_chest_opened.png')" width="96" height="96" alt="已開啟的迷宮寶箱" />
    <figcaption>已開啟的迷宮寶箱</figcaption>
  </figure>
</div>

</div>
<div class="mc-item-infobox">

| 項目 | 資料 |
| :--- | :--- |
| 類型 | 自訂戰利品方塊 |
| 可堆疊數量 | 1 |
| 是否可以挖（敲）掉 | 不可以（場地為冒險模式） |
| 正常遊玩是否可以獲得 | 不可以（場內自動生成） |

</div>
</div>

> [!NOTE] 起點保護與撤離限制
> - 每層開戰後的**起點保護**期間（離開起點 **1.5 格**或主動出手前）無法開啟迷宮寶箱。
> - 迷宮寶箱開出的物品皆須於精英層站上撤離陣**成功撤離**才能帶回家；倒下時該場戰利品會掉在原地（隊友可撿起）。

## 獲取方式

無法在生存模式取得方塊物品；僅於 [**迷宮遠征**](/mechanics/mode/infinite-labyrinth) 每層清完敵人後在出口自動生成（精英層打倒精英後生成**寶庫寶箱**）。

## 使用方法

| 寶箱類型 | 開啟條件 | 說明 |
| :--- | :--- | :--- |
| <img :src="withBase('/textures/block/custom/infinite_labyrinth_chest_common.png')" width="24" alt="一般迷宮寶箱" style="display:inline;vertical-align:middle" /> **一般寶箱** | **可直接開啟** | 已移除一般迷宮鑰匙，無須鑰匙即可開啟；有 **12%** 機率掉落稀有迷宮鑰匙 |
| <img :src="withBase('/textures/block/custom/infinite_labyrinth_chest_rare.png')" width="24" alt="稀有迷宮寶箱" style="display:inline;vertical-align:middle" /> **稀有寶箱** | 稀有 [**迷宮鑰匙**](/items/labyrinth-keys)（或低階試開） | 每開一次消耗 1 把 |
| <img :src="withBase('/textures/block/custom/infinite_labyrinth_chest_legendary.png')" width="24" alt="傳說迷宮寶箱" style="display:inline;vertical-align:middle" /> **傳說寶箱** | 傳說 [**迷宮鑰匙**](/items/labyrinth-keys)（或低階試開） | 每開一次消耗 1 把 |
| <img :src="withBase('/textures/block/custom/infinite_labyrinth_chest_mythic.png')" width="24" alt="神話迷宮寶箱" style="display:inline;vertical-align:middle" /> **神話寶箱** | 神話 [**迷宮鑰匙**](/items/labyrinth-keys)（或低階試開） | 每開一次消耗 1 把 |
| **寶庫寶箱** | 對應等級 [**迷宮鑰匙**](/items/labyrinth-keys) | 精英層打倒精英後出現，至少為稀有；開出內容與同稀有度寶箱相同，鑰匙由該層精英掉落 |

> [!TIP] 鑰匙取得與低階試開
> 稀有／傳說／神話鑰匙的取得機率、同階開啟、低階試開（低一階 10%、低兩階 1%，失敗後全隊無法開啟）與準星開鎖圖示，請參閱 **[迷宮鑰匙](/items/labyrinth-keys)**。

## 其他

### 寶箱怪

普通層清完怪物後，出口生成的**第二個寶箱**有 **25%** 機率是 [**寶箱怪**](/creatures/labyrinth/hostile)。打倒寶箱怪後會噴出 **2 倍金幣與 5 倍經驗**，並掉落回復副手 [**魔力水晶**](/items/mana-orb) **19.2 點**的 [**魔力球**](/creatures/mana-ball)。

### 已知掉落與機率

- **金幣**：隨層數增加，成功撤離後身上的金幣會以 **1:1 換成** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **貓幣**。
- **遺物**：只會抽到所在區域的 [**迷宮遺物**](/items/labyrinth-relics)（帶回家後解鎖 [**裝飾圖鑑**](/guide/plush)；區域清單詳見 [**迷宮遺物**](/items/labyrinth-relics)）。
- **魔法武器與魔力水晶**：越稀有的寶箱越容易開出。抽選時會先決定是否抽到魔法裝備，再決定星數；不論哪種寶箱皆為**星級越高越少見**（4 星與 5 星機率不變；原本最常見的 3 星減少，1 星與 2 星增加）。
- **魔力瓶與稀有鑰匙**：迷宮寶箱亦有機會開出 [**魔力瓶**](/items/mana-bottle)；**一般寶箱**另有 **12%** 機率掉落稀有迷宮鑰匙。

| 寶箱品階 | 遺物機率 | 5 星魔法裝備（若抽到裝備） |
| :--- | :---: | :---: |
| **一般寶箱** | **15%** | 依品階遞減（未公布固定值） |
| **稀有寶箱** | **30%** | 依品階遞減（未公布固定值） |
| **傳說寶箱** | **50%** | **0.5%** |
| **神話寶箱** | **100%** | **2%** |

> [!NOTE]
> 寶庫寶箱的遺物與掉落規則與同稀有度的迷宮寶箱相同。

## 物品 ID

暫無公開方塊／物品 ID。

---

相關頁面：[**迷宮遠征**](/mechanics/mode/infinite-labyrinth)｜[**迷宮鑰匙**](/items/labyrinth-keys)｜[**傳送陣與撤離陣**](/items/labyrinth-pads)｜[**迷宮場內物件**](/items/labyrinth-props)｜[**迷宮遺物**](/items/labyrinth-relics)｜[**魔法武器**](/items/magic-weapons)｜[**魔力水晶**](/items/mana-orb)｜[**魔力瓶**](/items/mana-bottle)｜[**迷宮遠征敵對生物**](/creatures/labyrinth/hostile)｜[**裝飾圖鑑**](/guide/plush)

<script setup>
import { withBase } from 'vitepress'
</script>
