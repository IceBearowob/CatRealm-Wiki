# 屏蔽

輸入 `/shield` 或點擊主選單「更多」第一排的 <img :src="withBase('/textures/item/menu/root/shield.png')" width="18" alt="屏蔽" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **屏蔽**，可以開啟屏蔽介面

<CatRealmShieldGui />

## 屏蔽介面操作

- **加入屏蔽**：點擊左下角 <img :src="withBase('/textures/item/menu/add_on.png')" width="18" alt="加入屏蔽" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> 選擇目標玩家**加入屏蔽**，或開啟任意玩家的狀態頁（`/player show <玩家>`）點擊「**加入屏蔽**」。
- **選擇操作（管理已屏蔽玩家）**：點擊清單中的玩家頭像可開啟操作選單
    - **顯示玩家狀態**：顯示玩家資訊
    - **修改屏蔽備註**：為對方寫下個人備註
    - **移除屏蔽**：解除屏蔽
- **購買屏蔽容量**：點擊清單中的 <img :src="withBase('/textures/item/menu/locked.png')" width="18" alt="購買屏蔽容量" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **購買屏蔽容量**，每次花費 **20** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **貓幣**增加 **1 格**容量。
- **切換頁數**：屏蔽名單超過單頁時，可點擊右下角「**屏蔽上頁**」／「**屏蔽下頁**」翻頁檢視。

> [!TIP]
> 若只想暫時不看非好友聊天訊息，可改用 **[設定](/mechanics/config)** 的「暫時屏蔽非好友訊息」。

## 屏蔽效果

將玩家加入屏蔽名單後，會同時套用以下限制：

- 你在所有 **[頻道](/mechanics/channel)**（包含公開頻道與私人密語）皆不會看到對方的任何訊息。
- 對方寄給你的 **[信件](/mechanics/mail)**（包括裡面附帶的貓幣、物品與朋友申請）皆會**直接被銷毀**。
- 在 **[陪玩](/mechanics/companion)** 系統中，只要任一方屏蔽了對方，雙方就不會互相看到對方的徵求，也不會配對在一起。

> [!NOTE] 單方面機制說明
> - 屏蔽屬於**單方面生效**，對方不會收到任何通知，且你說的話對方依然看得到。
> - 已經成為 **[朋友](/mechanics/friend)** 的玩家加入屏蔽**不會**解除雙方的朋友關係。

## 容量與擴充

- **初始容量**：每位玩家一開始可屏蔽 **9 人**。
- **擴充容量**：可於屏蔽清單介面購買擴充，每次花費 **20** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **貓幣**增加 **1 格**，上限最多 **1,000 格**。

<script setup>
import { withBase } from 'vitepress'
</script>
