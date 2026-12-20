# 錢包

點擊主選單「更多」第一排的 <img :src="withBase('/textures/item/menu/root/wallet.png')" width="18" alt="錢包" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **錢包**，可檢視目前的 <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **貓幣** 總餘額與其中的**付費餘額**（花費貓幣時會優先扣除付費餘額），並可查看月內／累計滿額進度與歷史購買紀錄。

## 錢包介面

<CatRealmWalletGui />

## 貓幣購買管道

### 台灣超商繳費（台灣地區限定）

- **付款方式**：支援 **7-11 ibon** 與 **全家 FamiPort**，須填寫正確電子郵件接收電子發票，取得繳費代碼後於 **24 小時內**完成付款；付款後自動入帳並寄送感謝信（兩次建立訂單須間隔 **20 秒**）。
- **開放狀態**：此結帳管道須由伺服器開放才能使用（預設為關閉），未開放時會顯示「結帳系統停用中」。

| 方案貓幣 | 新台幣價格 |
| :--- | :--- |
| **3,000** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> 貓幣 | **300 元** |
| **6,000** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> 貓幣 | **600 元** |
| **20,000** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> 貓幣 | **2,000 元** |
| **40,000** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> 貓幣 | **4,000 元** |

### Tebex 商店（不受地區限制）

- 可由官網 `https://catrealm.net` 的「貓幣」→「Tebex」輸入登入過貓域的 Minecraft ID 進入並自動登入（Java 版亦可從暫停選單的「伺服器連結...」點擊「Tebex 商店」）。
- **基岩版備註**：基岩版 ID 目前無法自動登入。錢包右側格子僅為提示此入口，點擊不會直接開啟網頁。

## 儲值滿額好禮

儲值計算依照實際購買獲得的貓幣數累計，達標後皆直接寄送至 **[信件](/mechanics/mail)**（可於錢包內點擊查看月內／累計滿額進度）：

<CatRealmWalletGui view="welfare" />

| 方案類型 | 重置週期 | 門檻與贈禮 |
| :--- | :--- | :--- |
| **累計儲值滿額** | **不重置** | 累計滿 `3,000`、`9,000`、`30,000`、`60,000`、`100,000`、`200,000`、`400,000` 貓幣，依序各寄一件「**貓掌寶箱 I**」～「**貓掌寶箱 VII**」 |
| **月內儲值滿額** | **每月重置**（台北時間） | 當月儲值滿 `6,000`、`20,000` 貓幣，各寄一件當月主題家具（例如 **2026 年 12 月**為**毛毯搖椅**、**雪夜窗台**） |

## 免費取得貓幣途徑

不花錢也能透過以下遊戲內管道賺取貓幣：

- 常態／新手衝刺 **[簽到](/mechanics/sign)**、每日 **[任務](/mechanics/task)**、禮品代碼（`/code`）。
- 在 **[鑽泉](/mechanics/diamond-pool)** 賣出鑽石。
- 參加 **[緊急任務](/mechanics/mode/emergency-task)**、**[小遊戲場](/mechanics/mode/mini-games)**、**[周年快樂](/mechanics/mode/happy-anniversary)**、**[聖誕快樂](/mechanics/mode/merry-christmas)** 的獎勵，以及 **[賽季與牌位](/mechanics/season-rank)** 的王者獎勵與邀請新人回饋。
- 在 Discord 商店販售物品（須持有 **[月卡](/mechanics/pass/)**）。

## 玩家交易注意事項

> [!WARNING]
> 貓域沒有系統性的玩家擺攤商店，且**嚴禁**使用現實金錢／外部貨幣交易、代儲或買賣帳號。

- **交易與轉帳方式**：玩家之間的買賣需由雙方自行談好條件，透過 **[信件](/mechanics/mail)** 寄送貓幣或最多 9 樣物品（無法寄給自己），或由持有 **[月卡](/mechanics/pass/)** 的玩家於 Discord 群組允許販售的頻道以 `/sale` 上架手持物品；當面交貨時須於該領地擁有「丟出物品」權限。
- **指令代理器核對**：若點擊其他玩家使用 **[零售](/mechanics/shop/retail)** 的「指令代理器」製作的付款按鈕，彈出的確認視窗會顯示將以**你自己的身分**執行的指令；寄出去的貓幣不會自動退回，確認前請務必看清楚收款人與金額。
- **前往他人商店**：在線朋友可使用 **[朋友](/mechanics/friend)** 傳送，有設定公共傳送點者可透過 **[公共傳點](/mechanics/pass/public-warp)** 前往（須有目的地領地「傳送到此處」等對應權限；生物無直接轉送功能，須以拴繩牽引或騎乘並關閉兩邊領地的「隔離的空間」）。

<script setup>
import { withBase } from 'vitepress'
</script>
