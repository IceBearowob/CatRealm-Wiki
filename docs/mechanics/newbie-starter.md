# 新手初始化

玩家首次進入貓域伺服器時，會依序經過**閱讀並同意規則**、**[知識指導](/mechanics/knowledge)** 與**邀請人設定**三個初始化階段（對應模組 API 中的 `rule_description`、`knowledge_guide` 與 `newbie_starter` 模式階段），完成後便會傳送至個人的 **[一格空島](/mechanics/land/one-block-island)** 正式開始遊玩。

## 初始化流程

| 步驟 | 內容說明 |
| :---: | :--- |
| **1. 迎新信件** | 首次進入會收到「歡迎來到貓域！」**[信件](/mechanics/mail)**，附件為綁定本人的**能力卡包**（可用於抽取 18 種生物能力卡之一）。 |
| **2. 同意規則** | 閱讀並同意 **[規則](/mechanics/rules)**（`rule_description` 階段）後，才會進入下一步驟。 |
| **3. 知識指導** | 進入 `system_cat` 的個人問答房間（**[知識指導](/mechanics/knowledge)**），可直接在聊天欄提問或觀看示範。準備就緒後，走到後方紅色「**離開**」標示站滿 **10 秒**，或輸入 `/knowledge` 離開。 |
| **4. 填寫邀請人** | 系統詢問「**是否由其他人邀請而來**」，選擇「是」並輸入曾來過貓域的玩家名稱即可完成 **[邀請人綁定](/mechanics/binding#邀請人綁定-新手初始化)**（不可填寫自己，離線亦可；選擇「否」或完成綁定後皆**無法修改**）。 |
| **5. 抵達空島與領取選單書** | 傳送至個人的 **[一格空島](/mechanics/land/one-block-island)**，取得 [**選單書**](/items/menu-book)（左右鍵皆可開啟主選單，也可用書＋金粒合成）並自動彈出 **[簽到](/mechanics/sign)** 視窗。 |
| **6. 陪玩詢問** | 關閉簽到視窗後，系統會詢問**一次**是否找老玩家進行 **[陪玩](/mechanics/companion)**。 |

## 階段限制與中斷續行

- 在**同意規則、知識指導與填寫邀請人**三個階段期間，玩家皆處於**冒險模式**並使用**暫時背包**。
- 完成新手初始化之前，系統**不會累積每日 [任務](/mechanics/task) 進度**、**不會自動彈出 [簽到](/mechanics/sign) 簿**，也**不會廣播進出訊息**。
- 若中途離線，下次登入會自動從**中斷的步驟**接續進行。

## 新手起步獎勵與推薦去向

- **迎新能力卡包**：隨「歡迎來到貓域！」信件附贈，僅本人可開啟（詳見 **[能力卡](/items/mimicry-card)**）。
- **邀請人綁定獎勵**：若有綁定邀請人，新玩家可立即獲得 **7 天** **[月卡](/mechanics/pass/)**；受邀者日後首次升上各 **[牌位](/mechanics/rank-live/rank)** 時，邀請人也會獲得貓幣獎勵（合計最多 **1,000** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **貓幣**）。
- **[新手衝刺簽到](/mechanics/sign)**：共 18 格不重置，合計可領取 **370** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **貓幣**、**[朋友](/mechanics/friend)** 容量 **+9** 與 **[信標](/mechanics/beacon)** 容量 **+3**。
- **[陪玩](/mechanics/companion)**：總遊玩時數未滿 **10 小時**者發起「找人陪我」會被認定為新人，可由老玩家陪同熟悉伺服器操作。

> [!TIP]
> 剛加入時也可以搭配閱讀 **[貓域新手手冊](https://drive.google.com/file/d/1Eh_P6hJIwS0n8759GS3Q-n7Hd2ERRSDs/view?usp=sharing)** 快速上手各項功能。

<script setup>
import { withBase } from 'vitepress'
</script>
