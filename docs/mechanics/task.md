# 任務

輸入 `/task` 或點擊主選單最底排資訊列或「更多」第一排中的 <img :src="withBase('/textures/item/menu/root/task.png')" width="18" alt="任務" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **任務**，即可查看今天的每日任務內容、目前進度與刷新倒數。

<CatRealmStaticGui preset="task" />

## 每日任務規則

- 每天隨機發放 **2 個**每日任務；持有 **[月卡](/mechanics/pass/)** 時提升至 **3 個**。
- 所有任務於 **當天 00:00 (UTC+8)** 到期並自動更換新的一輪；同一種任務可能重複抽到，進度會同步累計。
- 在完成新手初始化之前，系統不會開始累積每日任務進度。
- 當天完成至少 **2 個**每日任務後，即可簽到當天的 **[月內簽到](/mechanics/sign)**（持有月卡時 3 個任務完成其中 2 個即符合資格）。

## 每日任務內容與獎勵一覽

| 任務內容 | 需求條件 | 獎勵 |
| :--- | :--- | :---: |
| **線上累計時長** | 線上累計 **10** 或 **15 分鐘** | **5** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> + **20** <img :src="withBase('/textures/emoji/rank.png')" width="16" alt="牌位點數" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> |
| **公共頻道聊天** | 於 **[頻道](/mechanics/channel)** 的公共頻道（`@` 開頭）發言 **1 次** | **5** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> + **20** <img :src="withBase('/textures/emoji/rank.png')" width="16" alt="牌位點數" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> |
| **遊玩小遊戲場** | 遊玩 **[小遊戲場](/mechanics/mode/mini-games)** **1 場** | **10** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> + **40** <img :src="withBase('/textures/emoji/rank.png')" width="16" alt="牌位點數" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> |
| **遊玩首領試煉** | 遊玩 **[首領試煉](/mechanics/mode/boss-trial)** **1 場** | **10** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> + **40** <img :src="withBase('/textures/emoji/rank.png')" width="16" alt="牌位點數" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> |
| **遊玩小遊戲場並總存活超過 60 秒或贏得冠軍** | 於 **[小遊戲場](/mechanics/mode/mini-games)** 累計存活 **60 秒** 或贏得冠軍 | **20** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> + **80** <img :src="withBase('/textures/emoji/rank.png')" width="16" alt="牌位點數" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> |
| **遊玩首領試煉並擊敗 Boss** | 於 **[首領試煉](/mechanics/mode/boss-trial)** 擊敗 Boss **1 隻** | **20** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> + **80** <img :src="withBase('/textures/emoji/rank.png')" width="16" alt="牌位點數" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> |
| **完成休閒跑酷** | 完成 **[休閒跑酷](/mechanics/mode/leisure-parkour)** **1 場** | **20** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> + **80** <img :src="withBase('/textures/emoji/rank.png')" width="16" alt="牌位點數" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> |
| **在悠閒釣魚捕獲魚貨** | 於 **[悠閒釣魚](/mechanics/mode/leisure-fishing)** 捕獲 **5** 或 **10 隻** | **20** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> + **80** <img :src="withBase('/textures/emoji/rank.png')" width="16" alt="牌位點數" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> |
| **遊玩迷宮遠征並達到第五層** | 於 **[迷宮遠征](/mechanics/mode/infinite-labyrinth)** 抵達第 **5 層**（不用打贏那一層） | **30** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> + **120** <img :src="withBase('/textures/emoji/rank.png')" width="16" alt="牌位點數" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> |

## 任務認定細節

在「**遊玩首領試煉**」任務中，場地開啟時間須達 **1 分鐘以上**才計為完成 1 場遊玩；「**遊玩首領試煉並擊敗 Boss**」則必須在 Boss 被擊敗的那一刻**仍在場地內**才會計入。

「**在悠閒釣魚捕獲魚貨**」僅計算在「悠閒釣魚」模式的海域內以徒手、網子或釣竿捕獲的魚貨，於自己或他人領地內捕獲，或是將魚放回水裡後再抓起來的**不計入**任務進度。至於「**遊玩小遊戲場並總存活超過 60 秒或贏得冠軍**」，其中的 60 秒存活時間在當天內可以跨場次累計，贏得冠軍則直接完成。


<script setup>
import { withBase } from 'vitepress'
</script>
