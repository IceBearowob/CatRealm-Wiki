# 傳送陣與撤離陣

> [!WARNING] 資料變動提醒
> 資料仍會調整，遊戲內容有可能變動。

<div class="mc-item-overview">
<div class="mc-item-intro">

傳送陣與撤離陣是 [**迷宮遠征**](/mechanics/mode/infinite-labyrinth) 每層出口與精英大廳用來推進樓層或撤離帶回戰利品的地板機關，分為**未啟動（鎖定狀態）**、**攀爬傳送陣**與**撤離陣**三種狀態。

<div class="mc-block-showcase-group">
  <figure class="mc-block-showcase">
    <img :src="withBase('/textures/item/custom/infinite_labyrinth/pad_dormant.png')" width="96" height="96" alt="未啟動的傳送陣" />
    <figcaption>未啟動（鎖定狀態）</figcaption>
  </figure>
  <figure class="mc-block-showcase">
    <img :src="withBase('/textures/item/custom/infinite_labyrinth/pad_climb.png')" width="96" height="96" alt="攀爬傳送陣" />
    <figcaption>攀爬傳送陣</figcaption>
  </figure>
  <figure class="mc-block-showcase">
    <img :src="withBase('/textures/item/custom/infinite_labyrinth/pad_extract.png')" width="96" height="96" alt="撤離陣" />
    <figcaption>撤離陣</figcaption>
  </figure>
</div>

</div>
<div class="mc-item-infobox">

| 項目 | 資料 |
| :--- | :--- |
| 類型 | 場內機關方塊 |
| 可堆疊數量 | 1 |
| 是否可以挖（敲）掉 | 不可以（場地為冒險模式） |
| 正常遊玩是否可以獲得 | 不可以（場內自動生成） |

</div>
</div>

## 獲取方式

傳送陣與撤離陣為 [**迷宮遠征**](/mechanics/mode/infinite-labyrinth) 場內自動生成的地板機關，無法在生存模式挖掘或取得。

## 使用方法

### 種類與狀態切換

| 狀態／類型 | 出現位置與時機 | 觸發效果 |
| :--- | :--- | :--- |
| <img :src="withBase('/textures/item/custom/infinite_labyrinth/pad_dormant.png')" width="24" alt="未啟動的傳送陣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **未啟動（鎖定）** | 清完當層所有敵人之前 | 尚未解鎖，無法攀爬或撤離 |
| <img :src="withBase('/textures/item/custom/infinite_labyrinth/pad_climb.png')" width="24" alt="攀爬傳送陣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **攀爬傳送陣** | 第 1～34 層清完敵人後（出口／精英大廳） | 全隊存活者站上 **5 秒**後進入下一層 |
| <img :src="withBase('/textures/item/custom/infinite_labyrinth/pad_extract.png')" width="24" alt="撤離陣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **撤離陣** | 僅每區第 **5 層（精英層）** 打倒精英後出現 | 全隊存活者站上 **10 秒**後帶著本場戰利品回家 |

> [!NOTE] 第 35 層通關規則
> 第 5、10、15、20、25、30 層打倒精英後會同時出現**寶庫寶箱**、**撤離陣**與**攀爬傳送陣**；第 35 層打倒**無光君主**即算通關，該層**只會出現撤離陣**。

### 啟動與倒數規則

- **全員到齊**：須由**所有還活著的隊友**一起站上陣內才會開始倒數。一般斷線的隊友隨時可以回來，在對方重連前皆無法觸發攀爬或撤離（動作列會提示等待斷線隊友回來）；**若隊友被封鎖，則不會阻擋其餘隊友攀爬或撤離**。
- **等待人數提示**：站上陣時，動作列會顯示當前人數（單人遊玩時亦會顯示）：
  - 攀爬傳送陣：`已有 n / m 人正在等待攀爬`（開始讀秒時顯示「準備攀爬中...」）
  - 撤離陣：`已有 n / m 人正在等待撤離`（開始讀秒時顯示「準備撤離中...」）
- **中斷與重置**：倒數期間若有人走下陣，進度會**慢慢倒退**；若陣內有人**受傷**，倒數會**從頭計算**。

### 撤離結算

- 迷宮內取得的物品（說明最後一行標示「**必須成功撤離才帶得走**」），包含 [**魔法武器**](/items/magic-weapons)、[**魔力水晶**](/items/mana-orb)、[**魔力瓶**](/items/mana-bottle)、[**迷宮鑰匙**](/items/labyrinth-keys)、[**迷宮遺物**](/items/labyrinth-relics) 與裝有奇幻生物的 [**捕捉瓶**](/items/capture-bottle)，皆須透過**撤離陣**成功撤離才能帶回家。
- 成功撤離時，身上持有的迷宮**金幣**會以 **1:1 兌換成** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **貓幣**。

---

相關頁面：[**迷宮遠征**](/mechanics/mode/infinite-labyrinth)｜[**迷宮場內物件**](/items/labyrinth-props)｜[**迷宮寶箱**](/items/labyrinth-chests)｜[**迷宮鑰匙**](/items/labyrinth-keys)｜[**捕捉瓶**](/items/capture-bottle)

<script setup>
import { withBase } from 'vitepress'
</script>
