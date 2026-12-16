# 抽獎

玩家可透過主選單中的 <img :src="withBase('/textures/item/menu/root/raffle.png')" width="18" alt="抽獎" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **抽獎**，或輸入 `/raffle` 開啟抽獎選單，依照使用的貨幣與獎池選擇進入 **[鑽石抽獎](/mechanics/raffle/diamond)** 或 **[貓幣抽獎](/mechanics/raffle/coin)**。

若想直接體驗抽選動畫與模擬機率統計，可前往 **[鑽石抽獎模擬器](/tools/diamond-raffle-simulator)** 或 **[貓幣抽獎模擬器](/tools/coin-raffle-simulator)**。

## 抽獎選單介面

將滑鼠懸浮或手機點擊左右兩側橫幅可查看對應規則，點擊即可前往該抽獎子頁面：

<CatRealmRaffleGui view="select" />

## 抽獎類型一覽

| 類型 | 單次花費 | 主要獎品 | 保底券機制 | 月卡每日免費 |
| :--- | :--- | :--- | :--- | :---: |
| **[鑽石抽獎](/mechanics/raffle/diamond)** | **64** <img :src="withBase('/textures/emoji/diamond.png')" width="16" alt="鑽石" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> 鑽石（或 **64** <img :src="withBase('/textures/emoji/diamond_block.png')" width="16" alt="鑽石方塊" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> 鑽石方塊連抽 **9 次**） | 90 種生物與系統貓玩偶、貓龍成長餐（共 91 項） | 不會累積 | ✗ |
| **[貓幣抽獎](/mechanics/raffle/coin)** | **50** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> 貓幣 | 造型裝備／工具／武器、仿系列頭飾（共 178 項） | 每累積 **400 抽**贈送 **1 張** | ✓（每日 1 次） |

## 相關指令

- `/raffle`：開啟抽獎選單，選擇進入鑽石抽獎或貓幣抽獎。
- `/raffle coin buy`：進行一次貓幣抽獎。

<script setup>
import { withBase } from 'vitepress'
</script>
