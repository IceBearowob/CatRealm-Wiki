# 貓幣抽獎

**貓幣抽獎**使用貓幣抽取有造型的裝備、工具、武器與仿系列頭飾。其中前 98 項自訂造型物品可登錄至 **[飾品圖鑑](/guide/accessory)**，另有 80 種 16 色仿系列頭飾作為常駐獎池。
若想實際體驗轉輪動畫、400 抽保底券機制與統計抽到的造型，請前往 **[貓幣抽獎模擬器](/tools/coin-raffle-simulator)**。

## 貓幣抽獎介面

上方頁籤可預覽「**一般付費**」與「**月卡每日免費**」兩種狀態；也可點擊左下角切換**自動循環**，或點擊右下角**獎品清單**跳至下方查看完整機率：

<CatRealmRaffleGui view="coin" />

### 圖示與功能說明

| 圖示 | 介面項目 | 說明 |
| :---: | :--- | :--- |
| <img :src="withBase('/textures/item/menu/raffle/auto_loop_off.png')" width="22" alt="自動循環關閉" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> <img :src="withBase('/textures/item/menu/raffle/auto_loop_on.png')" width="22" alt="自動循環開啟" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **自動循環** | 切換是否於抽獎動畫結束後自動繼續抽取 |
| <img :src="withBase('/textures/item/menu/ticket_on.png')" width="22" alt="付費抽一次" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> <img :src="withBase('/textures/item/menu/raffle/ticket_free.png')" width="22" alt="免費抽一次" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **抽一次** | 消耗 **50 貓幣**抽獎一次（指令 `/raffle coin buy`）；持有月卡且尚有每日免費次數時顯示為「**本次免費！**」 |
| <img :src="withBase('/textures/item/menu/list_on.png')" width="22" alt="獎品清單" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **獎品清單** | 開啟全部 178 項獎品的出現機率清單，持有保底券時亦可於此點擊任意獎品兌換 |

## 消耗、免費抽獎與保底機制

- **抽獎花費**：每次消耗 **50** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **貓幣**，亦可直接輸入 `/raffle coin buy` 抽取。
- **月卡每日免費抽獎**：持有 **[月卡](/mechanics/pass/index)** 期間，每日可享有 **1 次**免費貓幣抽獎（介面按鈕顯示為「**本次免費！**」），免費抽獎**不會累積保底券**。
- **保底券累積與兌換**：
  - 每累積 **400 抽**（僅計入會累積保底券的抽獎）可獲得 **1 張保底券**。
  - 持有保底券時，打開貓幣抽獎的「**獎品清單**」，可點擊清單內的**任意獎品**消耗 **1 張保底券**直接兌換。

## 獎品清單 {#coin-raffle-prizes}

將滑鼠懸浮或手機點擊各槽位可查看獎品名稱與出現機率，點擊右下角箭頭可切換第 1～4 頁（共 **178** 項）：

<CatRealmRafflePrizes pool="coin" />

## 獎池分類與機率總覽

| 稀有度顏色 | 獎品分類 | 數量 | 單件出現機率 | 分類合計機率 |
| :---: | :--- | :---: | :---: | :---: |
| 粉紅 | **喵槌** | 1 項 | `0.01%` | **0.01%** |
| 粉紅 | **天使翅膀、惡魔翅膀** | 2 項 | `0.12%` | **0.49%**（三類合計，各類權重相同） |
| 粉紅 | **挖掘中的貓** | 4 項 | `0.03%` | ↑ |
| 青色 | **盾牌造型** | 6 項 | `0.02%` | ↑ |
| 粉紅 | **貓咪服裝、女僕裝、貓掌套、貓掌棒、貓砂鏟、罐裝貓糧、竹掃把、貓咪弩** | 85 項 | 依項目（如貓咪服裝 `0.04%`、貓掌棒 `0.03%`） | **3.50%** |
| 白色 | **仿天使環、仿貓耳、仿鹿角、仿惡魔角、仿兔耳**（各 16 色） | 80 項 | `1.20%` | **96.00%** |

<script setup>
import { withBase } from 'vitepress'
</script>
