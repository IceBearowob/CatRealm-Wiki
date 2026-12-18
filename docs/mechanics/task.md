# 任務

點擊主選單最底排資訊列或「更多」第一排中的 <img :src="withBase('/textures/item/menu/root/task.png')" width="18" alt="任務" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **任務**，即可查看今天的每日任務內容、目前進度與刷新倒數。

## 每日任務規則

| 圖示 | 狀態 | 說明 |
| :---: | :--- | :--- |
| <img :src="withBase('/textures/item/menu/task/entry_off.png')" width="22" alt="進行中任務" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **進行中** | 尚未達成目標的每日任務，可查看目前累計進度 |
| <img :src="withBase('/textures/item/menu/task/entry_on.png')" width="22" alt="已完成任務" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **已完成** | 條件達成時立即**自動發放**貓幣與牌位點數獎勵，無須手動領取 |

- **任務數量**：每天隨機發放 **2 個**每日任務；持有 **[月卡](/mechanics/pass/)** 時提升至 **3 個**。
- **刷新時間**：所有任務於**當天午夜**到期並自動更換新的一輪；同一種任務可能重複抽到，進度會同步累計。
- **新手保護**：在完成新手初始化之前，系統不會開始累積每日任務進度。
- **簽到關聯**：當天完成至少 **2 個**每日任務後，即可簽到當天的 **[月內簽到](/mechanics/sign)**（持有月卡時 3 個任務完成其中 2 個即符合資格）。

## 每日任務內容與獎勵一覽（8 項）

| 任務內容 | 需求條件 | 貓幣獎勵 | 牌位點數 |
| :--- | :--- | :---: | :---: |
| **線上累計時長** | 線上累計 **10** 或 **15 分鐘** | **5** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **20** |
| **公共頻道聊天** | 於 **[頻道](/mechanics/channel)** 的公共頻道（`@` 開頭）發言 **1 次** | **5** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **20** |
| **遊玩小遊戲場** | 遊玩 **[小遊戲場](/mechanics/mode/mini-games)** **1 場** | **10** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **40** |
| **遊玩首領試煉** | 遊玩 **[首領試煉](/mechanics/mode/boss-trial)** **1 場** | **10** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **40** |
| **小遊戲場存活或奪冠** | 遊玩 **[小遊戲場](/mechanics/mode/mini-games)** 總存活超過 **60 秒**或贏得冠軍（存活秒數於同日每場累計，奪冠直接完成） | **20** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **80** |
| **擊敗首領試煉 Boss** | 遊玩 **[首領試煉](/mechanics/mode/boss-trial)** 並擊敗 Boss **1 隻** | **20** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **80** |
| **完成休閒跑酷** | 完成 **[休閒跑酷](/mechanics/mode/leisure-parkour)** **1 場** | **20** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **80** |
| **悠閒釣魚捕獲魚貨** | 在 **[悠閒釣魚](/mechanics/mode/leisure-fishing)** 捕獲魚貨 **5** 或 **10 隻** | **15** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **60** |

## 進度認定細節

- **首領試煉**：場地開啟時間須達 **1 分鐘以上**才計為完成 1 場遊玩；「擊敗 Boss」任務必須在 Boss 被擊敗的那一刻**仍在場地內**才會計入。
- **悠閒釣魚**：僅計算在「悠閒釣魚」模式的海域內以徒手、網子或釣竿捕獲的魚貨；於自己或他人領地內捕獲，或是將魚放回水裡後再抓起來的**不計入**任務進度。

<script setup>
import { withBase } from 'vitepress'
</script>
