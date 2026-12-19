# 屏蔽

點擊主選單「更多」第一排的 <img :src="withBase('/textures/item/menu/root/shield.png')" width="18" alt="屏蔽" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **屏蔽**，或在任意玩家的資訊頁點擊「**加入屏蔽**」，即可將特定玩家加入屏蔽名單。

## 屏蔽介面

<CatRealmShieldGui />

## 屏蔽效果

將玩家加入屏蔽名單後，會同時套用以下限制：

- **聊天與私人訊息**：你在所有 **[頻道](/mechanics/channel)**（包含公開頻道與私人密語）皆不會看到對方的任何訊息。
- **信件銷毀**：對方寄給你的 **[信件](/mechanics/mail)**（包括裡面附帶的貓幣、物品與朋友申請）皆會**直接被銷毀**。
- **陪玩隔離**：在 **[陪玩](/mechanics/companion)** 系統中，只要任一方屏蔽了對方，雙方就不會互相看到對方的徵求，也不會配對在一起。

> [!NOTE] 單方面機制說明
> - 屏蔽屬於**單方面生效**，對方不會收到任何通知，且你說的話對方依然看得到。
> - 將已經成為 **[朋友](/mechanics/friend)** 的玩家加入屏蔽**不會**解除雙方的朋友關係。

## 容量與管理

- **初始容量**：每位玩家一開始可屏蔽 **9 人**。
- **擴充容量**：可於屏蔽清單介面購買擴充，每次花費 **20** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **貓幣**增加 **1 格**，上限最多 **1,000 格**。
- **備註與解除**：可為已屏蔽的玩家填寫個人備註，或隨時從屏蔽清單解除屏蔽。

## 暫時屏蔽非好友訊息

若只是想暫時清靜、不想逐一將陌生玩家加入屏蔽名單，可以前往 **[設定](/mechanics/config)** 開啟「**暫時屏蔽非好友訊息**」，即可暫時不顯示非好友玩家的聊天內容（仍會收到部分系統訊息）。

<script setup>
import { withBase } from 'vitepress'
</script>
