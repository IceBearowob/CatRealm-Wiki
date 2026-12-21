# 鑽石抽獎

**鑽石抽獎**使用鑽石或鑽石方塊抽取玩偶、貓龍成長餐與迷宮鑰匙。  
抽到的玩偶可以戴在頭上或放進物品展示框當裝飾，並解鎖對應的 **[玩偶圖鑑](/guide/plush)** 條目；抽到的迷宮鑰匙可用於 **[迷宮遠征（測試中）](/mechanics/mode/infinite-labyrinth)** 且**可以交易**。   
若想實際體驗轉輪動畫、9 連抽與統計抽到的獎品，請前往 **[鑽石抽獎模擬器](/tools/diamond-raffle-simulator)**。

<CatRealmRaffleGui view="diamond" />

## 消耗與規則

- **花費與換算**（切換模式會記住上次選擇）：
  - **鑽石模式**：每次消耗 **64** <img :src="withBase('/textures/emoji/diamond.png')" width="16" alt="鑽石" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **鑽石**，抽 **1 次**（不足時自動拆鑽石方塊並找零，1 個 <img :src="withBase('/textures/emoji/diamond_block.png')" width="16" alt="鑽石方塊" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **鑽石方塊**換算為 **9 顆鑽石**）。
  - **鑽石方塊模式**：每次消耗 **64** <img :src="withBase('/textures/emoji/diamond_block.png')" width="16" alt="鑽石方塊" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **鑽石方塊**，連抽 **9 次**（先扣鑽石方塊，不夠的每個以 **9 顆鑽石**補且**不找零**；轉輪停下後再逐格前進 8 步各交出 1 個獎品，自動循環會等第 9 個獎品交出後才續抽）。
- **扣除來源**：鑽石與鑽石方塊會從**背包**與**副手**扣除，放在**界伏盒**與**束口袋**裡的也會計入。
- **無保底與無免費抽**：鑽石抽獎**不會累積保底券**，也不適用 **[月卡](/mechanics/pass/)** 每日免費抽獎。
- **生物玩偶規則**：89 種原版玩偶涵蓋所有具生怪蛋的原版生物（**巨人與幻術師除外**）。可按右鍵或放進頭盔欄戴在頭上（戴著被打不會壞），不可堆疊、不可於鐵砧或砂輪合併；第三人稱拿在左手或右手時，底部平貼手臂、臉朝下。

## 獎品清單 {#diamond-raffle-prizes}

將滑鼠懸浮或手機點擊各槽位可查看獎品名稱與出現機率，點擊右下角箭頭可切換第 1～3 頁（共 **93** 項）：

<CatRealmRafflePrizes pool="diamond" />

## 獎池分類與機率總覽

| 獎品項目 | 數量 | 單項出現機率 |
| :--- | :---: | :---: |
| **系統貓玩偶** | 1 項 | `0.01%` |
| **貓龍成長餐** | 1 項 | `0.50%` |
| **神話迷宮鑰匙** | 1 項 | `0.25%` |
| **傳說迷宮鑰匙** | 1 項 | `2.00%` |
| **傳說玩偶**（遠古深海守衛、終界龍、伏守者、凋零怪） | 4 項 | 每種 `0.25%` |
| **稀有玩偶**（悅靈～殭屍鸚鵡螺） | 16 項 | 每種約 `0.56%` |
| **一般玩偶**（犰狳～殭屍化豬布林） | 69 項 | 每種約 `1.26%` |

<script setup>
import { withBase } from 'vitepress'
</script>
