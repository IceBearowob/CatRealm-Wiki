# 錢包

點擊主選單「更多」第一排的 <img :src="withBase('/textures/item/menu/root/wallet.png')" width="18" alt="錢包" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **錢包**，可檢視目前的 <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **貓幣** 總餘額與其中的**付費餘額**（花費貓幣時會優先扣除付費餘額），並可查看月內／累計滿額進度與歷史購買紀錄。

## 免費取得途徑與用途

貓幣可免費透過簽到、每日任務、禮品代碼、**[鑽泉](/mechanics/diamond-pool)** 賣鑽石、緊急任務、小遊戲場、周年快樂、聖誕快樂與 Discord 商店販售物品取得。主要用途涵蓋月卡、貓幣抽獎、商店、競標、生成新隨機領地、領地群組，以及擴充信標／朋友／屏蔽容量等。

## 錢包介面

<CatRealmWalletGui />

## 貓幣購買管道

### 台灣超商繳費（台灣地區限定）

支援 **7-11 ibon** 與 **全家 FamiPort** 付款，須填寫正確電子郵件接收電子發票，取得繳費代碼後於 **24 小時內**完成付款；付款後會自動入帳並寄送感謝信（兩次建立訂單須間隔 **20 秒**）。此結帳管道須由伺服器開放才能使用（預設為關閉），未開放時會顯示「結帳系統停用中」。

| 方案貓幣 | 新台幣價格 |
| :--- | :--- |
| **3,000** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> 貓幣 | **300 元** |
| **6,000** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> 貓幣 | **600 元** |
| **20,000** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> 貓幣 | **2,000 元** |
| **40,000** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> 貓幣 | **4,000 元** |

### Tebex 商店（不受地區限制）

可由官網 [catrealm.net](https://catrealm.net/) 的「貓幣」→「Tebex」輸入登入過貓域的 Minecraft ID 進入並自動登入，Java 版亦可從暫停選單的「伺服器連結...」點擊「Tebex 商店」。基岩版 ID 目前無法自動登入，且錢包右側格子僅為提示此入口，點擊不會直接開啟網頁。

## 儲值滿額好禮

儲值計算依照實際購買獲得的貓幣數累計，達標後皆直接寄送至 **[信件](/mechanics/mail)**（可於錢包內點擊查看月內／累計滿額進度）：

<CatRealmWalletGui view="welfare" />

| 方案類型 | 重置週期 | 門檻與贈禮 |
| :--- | :--- | :--- |
| **累計儲值滿額** | **不重置** | 累計滿 `3,000`、`9,000`、`30,000`、`60,000`、`100,000`、`200,000`、`400,000` 貓幣，依序各寄一件「**累儲系列**」家具（單品為「**貓掌寶箱 I**」～「**貓掌寶箱 VII**」，台座正面有刻上獲獎者名字的銘牌且誰都能擺；**IV～VII** 零件會轉動／浮動） |
| **月內儲值滿額** | **每月重置**（台北時間） | 當月儲值滿 `6,000`、`20,000` 貓幣，各寄一件當月主題家具（2027 年 1 月為**年年有餘魚缸**、**搖錢樹**；歷月紀錄請參閱 **[每月累儲家具](/tools/monthly-recharge-furniture)**） |

## 玩家間交易注意事項

伺服器**沒有系統玩家商店或擺攤**，不保障交易結果也不收購玩家物品，且**嚴禁現金／外部貨幣交易、代儲與帳號買賣**。常見的交易方式是透過 **[信件](/mechanics/mail)** 寄送貓幣或物品（最多 9 樣物品、離線可寄），或以月卡 Discord `/sale` 快速販售。

進行玩家間交易時請留意以下事項：

- 當面丟物品須有領地的「丟出物品」權限。
- 點擊他人的「指令代理器」付款按鈕前，務必看清確認視窗上的**收件人與金額**（會以你自己的身分執行且不退回）。
- 前往他人商店可用 `/go <朋友>` 或 `/to by <店主>`（須有「傳送到此處」權限，開箱或按按鈕亦須對應權限）。
- 交易生物須用拴繩牽引或騎乘，且兩邊領地皆關閉「隔離的空間」。
- 鑽石可直接於 **[鑽泉](/mechanics/diamond-pool)** 賣給交易池。

<script setup>
import { withBase } from 'vitepress'
</script>
