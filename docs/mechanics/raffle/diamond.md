# 鑽石抽獎

**鑽石抽獎**使用鑽石或鑽石方塊抽取**系統貓與生物玩偶**以及**貓龍成長餐**；抽到的玩偶可以戴在頭上或放進物品展示框當裝飾，並解鎖對應的 **[玩偶圖鑑](/guide/plush)** 條目。
若想實際體驗轉輪動畫、9 連抽與統計抽到的玩偶，請前往 **[鑽石抽獎模擬器](/tools/diamond-raffle-simulator)**。

## 鑽石抽獎介面

可點擊左下角的**自動循環**與**抽獎模式**切換預覽狀態，或點擊右下角的**獎品清單**跳至下方查看完整機率：

<CatRealmRaffleGui view="diamond" />

### 圖示與功能說明

| 圖示 | 介面項目 | 說明 |
| :---: | :--- | :--- |
| <img :src="withBase('/textures/item/menu/raffle/auto_loop_off.png')" width="22" alt="自動循環關閉" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> <img :src="withBase('/textures/item/menu/raffle/auto_loop_on.png')" width="22" alt="自動循環開啟" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **自動循環** | 切換是否於抽獎動畫結束後自動繼續抽取 |
| <img :src="withBase('/textures/item/menu/raffle/diamond_mode.png')" width="22" alt="抽獎模式" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **抽獎模式** | 切換 **鑽石模式**（64 鑽石抽 1 次）或 **鑽石方塊模式**（64 鑽石方塊連抽 9 次） |
| <img :src="withBase('/textures/item/menu/ticket_on.png')" width="22" alt="開始抽獎" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **抽獎按鈕** | 依目前選定的抽獎模式消耗對應鑽石或鑽石方塊進行抽獎（**不會累積保底券**） |
| <img :src="withBase('/textures/item/menu/list_on.png')" width="22" alt="獎品清單" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **獎品清單** | 開啟全部 90 項獎品的出現機率清單（見下方） |

## 消耗與規則

- **花費與換算**：
  - **鑽石模式**：每次消耗 **64** <img :src="withBase('/textures/emoji/diamond.png')" width="16" alt="鑽石" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **鑽石**，抽 **1 次**（1 個 <img :src="withBase('/textures/emoji/diamond_block.png')" width="16" alt="鑽石方塊" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **鑽石方塊**換算為 **9 顆鑽石**）。
  - **鑽石方塊模式**：每次消耗 **64** <img :src="withBase('/textures/emoji/diamond_block.png')" width="16" alt="鑽石方塊" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **鑽石方塊**，連抽 **9 次**。
- **扣除來源**：鑽石與鑽石方塊會從**背包**與**副手**扣除，放在**界伏盒**與**束口袋**裡的也會計入。
- **無保底與無免費抽**：鑽石抽獎**不會累積保底券**，也不適用 **[月卡](/mechanics/pass/index)** 每日免費抽獎。

## 獎品清單 {#diamond-raffle-prizes}

將滑鼠懸浮或手機點擊各槽位可查看獎品名稱與出現機率，點擊右下角箭頭可切換第 1～2 頁（共 **90** 項）：

<CatRealmRafflePrizes pool="diamond" />

## 稀有度與機率總覽

| 稀有度顏色 | 獎品項目 | 數量 | 單項出現機率 | 分類合計機率 |
| :---: | :--- | :---: | :---: | :---: |
| 粉紅 | **系統貓玩偶** | 1 項 | `0.01%` | **0.01%** |
| 粉紅 | **貓龍成長餐** | 1 項 | `0.50%` | **0.50%** |
| 青色 | **傳說玩偶**（遠古深海守衛、終界龍、伏守者、凋零怪） | 4 項 | 每種 `0.25%` | **1.00%** |
| 黃色 | **稀有玩偶**（悅靈～殭屍鸚鵡螺） | 16 項 | 每種約 `0.56%` | **9.00%** |
| 白色 | **一般玩偶**（犰狳～殭屍化豬布林） | 68 項 | 每種約 `1.32%` | **89.49%** |

<script setup>
import { withBase } from 'vitepress'
</script>
