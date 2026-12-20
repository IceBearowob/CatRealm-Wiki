# 陪玩

陪玩是讓老玩家帶新人熟悉伺服器的系統。玩家可點擊主選單中的 <img :src="withBase('/textures/item/menu/root/companion.png')" height="18" alt="陪玩" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **陪玩** 開啟陪玩選單。

## 陪玩介面

<CatRealmCompanionGui view="main" />

### 找人陪我 {#find-companion}

點擊介面左側「**找人陪我**」即可發起陪玩徵求並寫下想做的事，老玩家看到後就會前來陪伴你。

- **等待上限**：最多等待 **10 分鐘**。
- **自由遊玩**：等待配對期間可以照常遊玩，無須停留在選單中。

### 我來陪人 {#be-companion}

點擊介面右側「**我來陪人**」可查看目前待承接的徵求筆數並承接別人的徵求。

- **前往陪玩**：配對成功後，受理者可以傳送過去陪玩。
- **陪伴獎勵**：帶新玩家熟悉伺服器，只要你陪的新玩家之後留下來，就能獲得貓幣與獎盃進度獎勵。

## 資格與規則

- **發起與新人定義**：發起「找人陪我」**沒有 10 小時的時數上限**，只要沒有被禁言或暫停陪玩資格皆可發起；其中發起時**總遊玩時數未滿 10 小時**者會被認定為**新人**（僅新人發起的陪玩會發放獎勵）。
- **承接者資格**：
  - 總遊玩時數須達 **10 小時以上**。
  - 每次承接都必須**同意陪玩守則**（發起與承接**雙方**在每次發起或承接前皆須同意一次 **[陪玩守則](#companion-rules)**）。
  - 帳號**沒有禁言**，且**陪玩資格沒有被暫停**。
- **有效陪伴認定（「真的有陪」）**：配對成功後，兩人在 **48 格**內累積一起待滿 **10 分鐘**，而且**雙方各說 1 句以上**才算真的陪到。
- **預設隊伍頻道**：陪玩的兩人在同一個房間時，聊天預設會自動改成只有兩人看得到的**隊伍頻道**；若想在區域頻道說話，請在開頭加 `^`。當搭檔下線、離開房間或陪玩結束時，預設頻道會改回區域頻道。
- **離線自動結束**：陪玩期間任一方**離線 5 分鐘**即自動結束本次陪玩。

> [!WARNING] 提早取消懲罰
> 在開始前或開始後 **5 分鐘內**自行結束陪玩會計入提早取消（以「**對方不回應**」或「**對方索求**」為由結束者不計入）；**7 天內累計達 3 次**，將**暫停陪玩資格 3 天**。

## 陪玩守則 {#companion-rules}

每次發起或承接前都要勾選同意「**我同意遵守陪玩守則**」，具體守則內容如下：

1. 陪玩期間雙方的聊天、操作（傳送、給東西等）與在附近的時間，連同徵求的陳述與評價，會被記錄並交給貓草供行政查看。AI 只替行政整理摘要、標出疑慮，不會自動懲處。聊天依伺服器的設定保存，預設 30 天後刪除。
2. 行政處理檢舉、申訴或爭議時，可能為這場陪玩建立公開網址，拿到網址的人都能看到完整的對話與雙方的操作；網址存在期間，紀錄會一直保存。詳見《貓草隱私權政策》。
3. 不可以索求不合理的東西，對方拒絕了就不要再要。
4. 不可以言語攻擊或騷擾對方。
5. 不可以掛機不理對方，或藉陪玩宣傳其他東西。
6. 說要做的事和實際做的要一致，不要說的是 A 卻要做 B。
7. 違規會由行政通知，視情況直接懲處。

## 獎勵機制

- **貓幣獎勵**：只有**新人發起**的陪玩才會有獎勵；達成有效陪伴（「真的有陪」）且新人之後留下來時，系統會寄送 **500** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **貓幣**給承接者。
- **新人留下來認定條件**：該新人須於被陪伴後的 **14 天內有 5 天上線**，且已**綁定 Discord**。
- **不計獎勵條件**：以下情況不會發放獎勵，且**同一對玩家只計算一次**：
  - 雙方使用**同一個網路位址**。
  - 雙方綁定**同一個 Discord**。
  - 雙方在**配對前就已經是朋友**。

## 引路人獎盃 {#guide-trophy}

帶過的新人留下來滿 **1 / 3 / 10 位**時，系統各會贈送一座引路人獎盃；可點擊陪玩介面中央的獎盃圖示查看目前進度。

<CatRealmCompanionGui view="trophy" />

| 獎盃圖示 | 獎盃名稱 | 取得條件 |
| :---: | :--- | :--- |
| <img :src="withBase('/textures/item/menu/companion/guide_trophy_bronze.png')" height="34" alt="引路人銅獎盃" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **引路人銅獎盃** | 留下來的新人達 **1 位**的贈禮 |
| <img :src="withBase('/textures/item/menu/companion/guide_trophy_silver.png')" height="34" alt="引路人銀獎盃" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **引路人銀獎盃** | 留下來的新人達 **3 位**的贈禮 |
| <img :src="withBase('/textures/item/menu/companion/guide_trophy_gold.png')" height="34" alt="引路人金獎盃" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **引路人金獎盃** | 留下來的新人達 **10 位**的贈禮 |

<script setup>
import { withBase } from 'vitepress'
</script>
