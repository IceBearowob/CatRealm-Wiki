# 貓幣

<img :src="withBase('/textures/emoji/currency.png')" width="18" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **貓幣**是貓域伺服器的主要交易貨幣，可用於購買月卡、抽獎、商店道具、競標家具與擴充各項容量。玩家可於主選單「更多」第一排的 <img :src="withBase('/textures/item/menu/root/wallet.png')" width="18" alt="錢包" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **[錢包](/mechanics/wallet)** 查看餘額、儲值紀錄與滿額進度。

## 餘額與扣款規則

貓幣總餘額包含**付費餘額**（透過購買獲得的貓幣）。花費貓幣時，系統會**優先扣除付費餘額**，不足部分才扣除一般免費貓幣。

## 免費取得途徑

| 途徑 | 可獲得貓幣 | 備註 |
| :--- | :--- | :--- |
| **[常態簽到](/mechanics/sign)** | 一輪 **330** 貓幣 | 共 45 格（一般 **5**、第 9/18/27/36 格 **20**、第 45 格 **50**） |
| **[新手衝刺簽到](/mechanics/sign)** | 合計 **370** 貓幣 | 共 18 格，領完不重置（另含朋友／信標容量） |
| **[每日任務](/mechanics/task)** | 每個 **5～30** 貓幣 | 每日 2 個（持有 **[月卡](/mechanics/pass/)** 為 3 個） |
| **[鑽泉](/mechanics/diamond-pool)** | 依庫存動態計價 | 將原版鑽石賣入全服交易池（收取 **3%** 手續費） |
| **[陪玩](/mechanics/companion)** | **500** 貓幣／位 | 帶過的新人達標並綁定 Discord（同一對僅計一次） |
| **[邀請新人](/mechanics/rank-live/rank)** | 最高 **1,000** 貓幣／位 | 受邀者首次達鐵／金／綠／鑽／大師各 **100**、王者 **500** |
| **[賽季王者結算](/mechanics/rank-live/rank)** | **200** 貓幣／季 | 每月換季結算時牌位達王者（3,000 點以上） |
| **[緊急任務](/mechanics/mode/emergency-task)** | 依傷害比例分配 | 獎池為「參加人數 × **20**」貓幣 |
| **[小遊戲場](/mechanics/mode/mini-games)** | 每次抽獎 **98%** 為 **5** 貓幣 | 依 3 局總名次獲得 1～4 次抽獎（另有 2% 限定帽） |
| **[天魔滅世](/mechanics/mode/armageddon)** | 依隊伍名次分配 | 獎池為「隊伍數 × **100** ＋ 玩家數 × **50**」貓幣（王者以上） |
| **[周年快樂](/mechanics/mode/happy-anniversary)** | 金幣 **1:1** 兌換 | 周年慶當週每日 21:15 舉行（須達鐵牌） |
| **[聖誕快樂](/mechanics/mode/merry-christmas)** | 依積分比例分配 | 聖誕當週每日 21:15 舉行，獎池每人 **+100** 貓幣（須達鐵牌） |
| **[跨年快樂](/mechanics/mode/happy-new-year)** | **50** 貓幣／次 | 12/31 00:00～1/1 23:59 開放，倒數歸零時在場自動發放（每次跨年限領一次） |
| **[直播整點抽獎](/mechanics/rank-live/live#twitch-整點抽獎)** | **100** 貓幣／次 | 台北時間整點於 Twitch 聊天室輸入「抽」參加（須連結帳號，信件寄送） |
| **禮品代碼** | 依活動代碼為準 | 輸入 `/code <代碼>` 兌換，須達 **鐵牌（500 點）** 以上 |
| **Discord 商店販售** | 依自訂價格 | 月卡玩家於 Discord 使用 `/sale amount:<價格>` 出售物品 |

## 主要消耗與價格

| 項目 | 貓幣消耗 | 備註 |
| :--- | :--- | :--- |
| **[月卡](/mechanics/pass/)** | **3,000** 貓幣／30 天 | 重複購買可疊加天數 |
| **[貓幣抽獎](/mechanics/raffle/coin)** | **50** 貓幣／次 | 月卡每日免費 1 次（不累積 400 抽保底券） |
| **[生成新隨機領地](/mechanics/land/)** | **1,000** 貓幣／塊 | 每位玩家最多 200 塊領地 |
| **[購買牌位點數](/mechanics/rank-live/rank)** | **10** 貓幣／點 | 單次 1～10,000 點；`/rank buy <點數>` 會立即扣款 |
| **[擴充朋友容量](/mechanics/friend)** | **100** 貓幣／格 | 預設 4 格，最高 500 格 |
| **[擴充信標容量](/mechanics/beacon)** | **100** 貓幣／格 | 預設 2 格，最高 1,000 格 |
| **[擴充屏蔽容量](/mechanics/shield)** | **20** 貓幣／格 | 預設 9 格，最高 1,000 格 |
| **[商店零售](/mechanics/shop/retail)** | **1～700** 貓幣／件 | 共 23 項特殊道具與盔甲座靈魂 |
| **[商店競標](/mechanics/shop/auction)** | 底價每格 **100** 貓幣 | 每週日 20:30 截標暗標（第 1、2 件為鑽石出價） |

## 購買管道

貓幣購買管道（包含台灣超商繳費方案、Tebex 商店入口與相關說明）請參閱 **[錢包・貓幣購買管道](/mechanics/wallet#貓幣購買管道)**。

## 交易注意事項

伺服器沒有系統玩家商店或擺攤，不保障玩家間交易結果，且**嚴禁現金／外部貨幣交易、代儲與帳號買賣**（詳見 **[規則](/mechanics/rules)**）。進行玩家間貓幣與物品交易時，建議使用 **[信件](/mechanics/mail)** 或月卡 Discord `/sale` 快速販售；點擊他人「指令代理器」付款前，務必確認視窗上的收件人與金額。更多細節請參閱 **[錢包](/mechanics/wallet)**。

<script setup>
import { withBase } from 'vitepress'
</script>
