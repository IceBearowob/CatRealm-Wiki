# 簽到

點擊主選單最底排資訊列或「更多」第一排的 <img :src="withBase('/textures/item/menu/root/sign.png')" width="18" alt="簽到" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **簽到**，即可開啟簽到簿清單並點選對應簽到簿進行簽到。

## 簽到共通規則

- **每日次數**：每本簽到簿**每天**（依伺服器時間日期計算）可簽到 **1 次**。
- **進度推進**：簽到依累積次數一格一格往下推進，**漏簽不會歸零**。
- **自動提醒**：登入時（非模式場地內）會自動彈出當天尚可簽到的簽到簿；若不希望登入時跳出視窗，可至 **[設定](/mechanics/config)** 關閉「**登入時顯示簽到對話框**」。

## 簽到簿總覽（4 種）

| 簽到簿 | 格數與重置週期 | 簽到門檻 | 主要獎勵 |
| :--- | :--- | :--- | :--- |
| **常態簽到** | **45 格**（簽完自動從頭重置） | 無 | 每格 **20** 牌位點數 + 一輪共 **330** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> 貓幣 + **3 天** **[月卡](/mechanics/pass/)** |
| **月內簽到** | **24 格**（換月自動重置） | 當天完成 **2 個**每日 **[任務](/mechanics/task)** | 本月累計第 6、12、18、24 天各寄 **1 件**本月主題家具 |
| **新手衝刺** | **18 格**（僅此一輪，不重置） | 新手專屬 | 一輪共 **370** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> 貓幣 + **9 格**朋友容量 + **3 格**信標容量 |
| **王者奉獻** | **27 格**（換月自動重置） | 牌位點數達 **3,500 以上** | 消耗 **200～500** 牌位點數兌換 **1 次** **[貓幣抽獎](/mechanics/raffle/coin)** |

> [!NOTE]
> 2026 年 10 月限定開放的「開服慶典」簽到簿已經結束。

## 各簽到簿獎勵細節

### 常態簽到

<img :src="withBase('/textures/item/menu/sign/day_on.png')" width="20" alt="簽到" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> 一輪共有 **45 格**，領完後自動從頭開始：

- **固定牌位點數**：每一格固定獲得 **20** 牌位點數（見 **[賽季與牌位](/mechanics/season-rank)**）。
- **貓幣與月卡獎勵**：
  - 一般格：每格 **5** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> 貓幣。
  - <img :src="withBase('/textures/item/menu/sign/gift_small_on.png')" width="20" alt="小禮盒" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> 第 **9、18、27、36** 格：每格 **20** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> 貓幣。
  - <img :src="withBase('/textures/item/menu/sign/gift_big_on.png')" width="20" alt="大禮盒" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> 第 **45** 格：**50** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> 貓幣 ＋ **3 天** **[月卡](/mechanics/pass/)**。
  - 一輪合計可獲得 **330** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> 貓幣。
- **里程碑進度**：歷史累計簽到達 **5、30、100、300、1,000 次**皆有對應 **[進度](/mechanics/advancements)**。

### 月內簽到

- **簽到門檻與提醒**：須在當天**午夜前**完成 **2 個**每日 **[任務](/mechanics/task)**（持有月卡者 3 個任務完成其中 2 個亦可）才可簽到；完成當天第 2 個每日任務時系統會自動彈出月內簽到視窗（每天一次；於 **[設定](/mechanics/config)** 關閉「登入時顯示簽到對話框」者不彈出）。
- **獎勵內容**：每個月共 **24 格**、換月自動重置。累計簽到第 **6、12、18、24 天**時，各會寄送一件本月主題家具到你的 **[信件](/mechanics/mail)**（為一般物品、不綁定玩家），其餘格子沒有獎品但照常累計天數。
- **未公布補寄**：若當月主題家具尚未公布，仍可正常簽到累計天數，公布後系統會依照該月已簽天數補寄。
- **里程碑進度**：月內簽到累計 **5、30、100、300、1,000 次**同樣有對應 **[進度](/mechanics/advancements)**。

### 新手衝刺

- **僅有一輪**：共 **18 格**，領完不會重置。
- **獎勵明細**：第 1 格 **100** 貓幣、第 2 格 **20** 貓幣、第 3～17 格各 **10** 貓幣、第 18 格 **100** 貓幣，合計 **370** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **貓幣**；其中前 10 格裡有數格會額外增加 **[朋友](/mechanics/friend)** 容量（共 **+9**）與 **[信標](/mechanics/beacon)** 容量（共 **+3**）。

### 王者奉獻

- **資格與消耗**：當你本賽季的牌位點數達到 **3,500 以上**時可進行簽到；每一格會扣除一定牌位點數來兌換 **1 次** **[貓幣抽獎](/mechanics/raffle/coin)**（**會累積保底券**）。
- **消耗遞增與重置**：第 1 格扣除 **200 點**，逐格遞增至第 27 格扣除 **500 點**；一個月最多可簽 **27 格**，換月後自動重新開始。

<script setup>
import { withBase } from 'vitepress'
</script>
