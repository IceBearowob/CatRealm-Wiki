# 頻道

在貓域伺服器中，聊天訊息的**第一個字元**決定了發送的聊天頻道；若沒有手動填入前綴字元，則預設發送至**區域頻道**。玩家也可於主選單中的 <img :src="withBase('/textures/item/menu/root/channel.png')" width="18" alt="頻道" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **頻道**查看各頻道說明與目前屏蔽廣告狀態。

## 頻道一覽

| 圖示 | 觸發方式 | 頻道名稱 | 可見範圍與說明 |
| :---: | :---: | :--- | :--- |
| <img :src="withBase('/textures/image/chat_manager/scope/radius.png')" width="18" alt="區域頻道" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | `^`（預設） | **區域頻道** | 只有半徑 **1,024** 格內的玩家看得到；未手動填入頻道前綴時預設使用此頻道 |
| <img :src="withBase('/textures/image/chat_manager/scope/room.png')" width="18" alt="房間頻道" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | `!` | **房間頻道** | 只有同個房間的玩家看得到 |
| <img :src="withBase('/textures/image/chat_manager/scope/global.png')" width="18" alt="公共頻道" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | `@` | **公共頻道** | 沒輸入 `/global off` 的玩家都看得到 |
| <img :src="withBase('/textures/image/chat_manager/scope/discord.png')" width="18" alt="Discord 語音文字頻道" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | `#` | **Discord 語音文字頻道** | 任何加入語音的成員都能看到 |
| <img :src="withBase('/textures/image/chat_manager/scope/advertise.png')" width="18" alt="廣告頻道" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | `$` | **廣告頻道** | 沒輸入 `/adless extend` 的玩家都看得到 |
| <img :src="withBase('/textures/image/chat_manager/scope/private.png')" width="18" alt="私人頻道" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | `/msg <ID> <訊息>` | **私人頻道** | 只有你與對方看得到（須透過密語指令發送，訊息前顯示 `M` 圖示） |

> [!TIP] 預設頻道提醒
> 如果沒有在訊息開頭手動填入頻道前綴字元，系統會預設以**區域頻道**發送；若周圍半徑 1,024 格內沒有其他玩家，系統也會提示周圍沒有任何玩家收到此區域訊息。

## 使用範例

在聊天欄開頭加上對應字元即可切換當次發言的頻道：

- `安安` 或 `^安安`：發送至**區域頻道**（半徑 1,024 格內可見）。
- `!準備開始了嗎`：發送至**房間頻道**（同個房間的玩家可見）。
- `@大家好`：發送至**公共頻道**（未關閉公共頻道的玩家可見）。
- `#我在語音等你們`：發送至 **Discord 語音文字頻道**（加入語音的成員可見）。
- `$收購鑽石歡迎私訊`：發送至**廣告頻道**（未屏蔽廣告的玩家可見）。
- `/msg <ID> <訊息>`：透過**私人頻道**向指定玩家發送密語（僅雙方可見）。

## 相關指令

### 密語

- `/msg <ID> <訊息>`：傳送私人訊息給指定玩家（無法密語自己）。

### 公共頻道控制

- `/global on`：開啟公共頻道。
- `/global off`：關閉公共頻道。
- `/global status`：查看目前公共頻道開啟／關閉狀態。

### 廣告頻道屏蔽

- `/adless extend`：免費且無冷卻，每次延長屏蔽廣告時間 **4 小時**（最多可累積至從現在起 **12 小時**）。
- `/adless left`：查看目前屏蔽廣告剩餘時間（亦顯示於主選單「頻道」說明下方）。
- `/adless clear`：清除目前的屏蔽廣告時間。

## 其他說明

- **廣告頻道發送限制**：廣告頻道每小時只能發送 **3** 條訊息，超出上限時會暫時無法繼續發送廣告訊息。
- **主選單快捷操作**：除輸入指令外，亦可透過主選單直接切換公共頻道開關或確認延長屏蔽廣告時間。

<script setup>
import { withBase } from 'vitepress'
</script>
