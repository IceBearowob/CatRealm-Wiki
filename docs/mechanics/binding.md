# 綁定

在貓域伺服器中，「綁定」主要涵蓋 **Discord 帳號綁定**（連結遊戲與社群身分）以及新手初始化時的 **邀請人綁定**（邀請新人獎勵）；若想了解主世界與地獄／終界的傳送門互通，請前往 **[領地綁定](/mechanics/land/bind)**。

## Discord 帳號綁定

Java 版與基岩版玩家皆可將遊戲帳號與 Discord 帳號綁定，完成後會自動同步遊戲名稱、暱稱顏色、線上／離線身分組與牌位身分組。

### 綁定步驟

1. **加入群組並取得綁定碼**：加入 **[官方 Discord 群組](https://discord.gg/XdGzTBvED7)**，前往帳號綁定頻道點擊按鈕取得綁定碼。機器人會回覆一組僅自己可見的 **8 位數一次性驗證碼**（**10 分鐘內**有效）。
2. **遊戲內輸入指令**：登入貓域伺服器後，於聊天欄輸入機器人提供的指令：
   ```text
   /linkdiscord <8位數驗證碼>
   ```
   （大小寫、空格或連字號皆不影響判定。）
3. **完成綁定**：聊天欄顯示「已綁定 Discord 帳號」即代表綁定完成。

### 解除與變更綁定

- **自動解除**：離開貓域官方 Discord 群組時，系統會自動解除綁定。
- **切換帳號**：如需改綁其他 Discord 帳號，直接用新帳號取得驗證碼並於遊戲內重新輸入 `/linkdiscord <驗證碼>` 覆蓋即可。

### 綁定後的系統連動

完成 Discord 綁定會影響下列遊戲內與社群功能（更多細節請參閱 **[Discord 社群功能](/mechanics/discord)**）：

| 連動系統 | 說明 |
| :--- | :--- |
| **[頻道](/mechanics/channel)** | 使用 `#` 前綴的 **Discord 語音文字頻道**，僅限同一個語音頻道內已綁定帳號的玩家可見。 |
| **[月卡](/mechanics/pass/)** | 可同步遊戲暱稱與 Discord 暱稱，並可於 Discord 允許販售頻道使用 `/sale amount:<價格>` 快速販售物品（買賣雙方皆須已綁定）。 |
| **[陪玩](/mechanics/companion)** | 新人須於被陪伴後 **14 天內有 5 天上線**且**已綁定 Discord**，受理者才可獲得獎勵；雙方若綁定同一 Discord 則不計獎勵。 |
| **[領地](/mechanics/land/)** | 帳號超過 **350 天**未上線時，Discord 群組發出重置提醒並標記「已綁定 Discord、為其朋友且在該領地有管理員權限」的玩家。 |

## 邀請人綁定（新手初始化）

新玩家於 **[新手初始化](/mechanics/newbie-starter)** 完成規則同意與 **[知識指導](/mechanics/knowledge)** 後，系統會詢問「是否由其他人邀請而來」：

- 選擇「**是**」並輸入曾登入過貓域的玩家名稱（離線亦可，**不可填寫自己**），確認後即完成邀請人綁定。
- **新玩家獎勵**：完成綁定後立即獲得 **7 天** **[月卡](/mechanics/pass/)**。
- **邀請人獎勵**：受邀者日後每**首次**升上一個新牌位，邀請人會透過 **[信件](/mechanics/mail)** 收到 <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **貓幣**獎勵（鐵／金／綠／鑽／大師各 **100**、王者 **500**，同一位受邀者合計最多 **1,000 貓幣**；詳見 **[牌位](/mechanics/rank-live/rank)**）。

> [!WARNING] 不可修改
> 無論選擇「否」或已完成邀請人綁定，設定後皆**無法再修改或補綁**。

## 相關頁面

- **[領地綁定](/mechanics/land/bind)**：主世界與地獄／終界領地的跨維度綁定與傳送門對應規則。

<script setup>
import { withBase } from 'vitepress'
</script>
