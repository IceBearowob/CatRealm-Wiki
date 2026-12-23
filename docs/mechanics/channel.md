# 頻道

在貓域伺服器中，聊天訊息的**第一個字元**決定了發送的聊天頻道；若沒有手動填入前綴字元，則預設發送至**區域頻道**。玩家也可於主選單「更多」第二排的 <img :src="withBase('/textures/item/menu/root/channel.png')" width="18" alt="頻道" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **頻道**查看各頻道說明、延長屏蔽廣告、開關公共頻道與查看最近聊天圖片。

## 頻道一覽

| 圖示 | 觸發方式 | 頻道名稱 | 可見範圍與說明 |
| :---: | :---: | :--- | :--- |
| <img :src="withBase('/textures/image/chat_manager/scope/radius.png')" width="18" alt="區域頻道" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | `^`（預設） | **區域頻道** | 只有**同一個世界**半徑 **1,024** 格內的玩家看得到；未手動填入頻道前綴時預設使用此頻道 |
| <img :src="withBase('/textures/image/chat_manager/scope/room.png')" width="18" alt="房間頻道" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | `!` | **房間頻道** | 只有同個房間的玩家看得到 |
| <img :src="withBase('/textures/image/chat_manager/scope/global.png')" width="18" alt="公共頻道" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | `@` | **公共頻道** | 沒輸入 `/global off` 的玩家都看得到，**並同步到 Discord 群組** |
| <img :src="withBase('/textures/image/chat_manager/scope/discord.png')" width="18" alt="Discord 語音文字頻道" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | `#` | **Discord 語音文字頻道** | 同一個 Discord 語音頻道裡**已綁定帳號**的玩家看得到 |
| <img :src="withBase('/textures/image/chat_manager/scope/advertise.png')" width="18" alt="廣告頻道" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | `$` | **廣告頻道** | 沒輸入 `/adless extend` 的玩家都看得到，**並同步到 Discord 群組** |
| <img :src="withBase('/textures/image/chat_manager/scope/private.png')" width="18" alt="私人頻道" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | `/msg <ID> <訊息>` | **私人頻道** | 只有你與對方看得到（須透過密語指令發送，訊息前顯示 `M` 圖示） |

> [!TIP] 預設頻道提醒
> 如果沒有在訊息開頭手動填入頻道前綴字元，系統會預設以**區域頻道**發送；若周圍半徑 1,024 格內沒有其他玩家，系統也會提示周圍沒有任何玩家收到此區域訊息。  
> **[陪玩](/mechanics/companion)** 雙方在同一個房間時，預設會自動改為只有兩人看得到的**隊伍頻道**（想發送到區域頻道請在開頭加 `^`）；搭檔下線、離開房間或陪玩結束時會改回區域頻道。

## 使用範例

在聊天欄開頭加上對應字元即可切換當次發言的頻道：

| 輸入範例 | 發送頻道與可見範圍 |
| :--- | :--- |
| `安安` 或 `^安安` | **區域頻道**（半徑 1,024 格內可見） |
| `!準備開始了嗎` | **房間頻道**（同個房間的玩家可見） |
| `@大家好` | **公共頻道**（未關閉公共頻道的玩家可見） |
| `#我在語音等你們` | **Discord 語音文字頻道**（加入語音的成員可見） |
| `$收購鑽石歡迎私訊` | **廣告頻道**（未屏蔽廣告的玩家可見） |
| `/msg <ID> <訊息>` | **私人頻道**（向指定玩家發送密語，僅雙方可見） |

## 頻道設定與限制

### 密語規則

使用 `/msg <ID> <訊息>` 即可發送私訊（`/tell`、`/tellraw` 同義，亦可於 `/player show <玩家>` 資訊頁發送；無法密語自己）。訊息在對方畫面顯示為 `<你> → <我>`，在自己畫面則顯示為 `<我> → <對方>`。密語須對方在線（**不會保留到下次上線**），提示音效則依對方設定。被對方屏蔽或對方開啟「暫時屏蔽非好友訊息」時對方看不到（**管理員的私訊例外**）；**被禁言時仍可私訊朋友**。

### 公共頻道與廣告頻道

可於主選單「頻道」直接切換公共頻道的開啟或關閉狀態；**關閉公共頻道時自己仍可在公共頻道發言**。

屏蔽廣告頻道亦可於主選單「頻道」查看剩餘時間並延長屏蔽，免費且無冷卻，每次延長 **4 小時**（最多累積至 **12 小時**）；若想提前取消可使用 `/adless clear`。發送限制方面，廣告頻道自該小時第一則起算每小時只能發送 **3 則**訊息，超出上限會提示「廣告訊息已超出速率上限」。

### 共通聊天規則

上線首次發言會列出各頻道說明（停用頻道打 `X`），預設頻道切換時會以金色字提示，管理員（OP）訊息則為紅色。進出與成就訊息全服可見，但**死亡訊息僅附近 1,024 格內可見**。

發給非好友的訊息會經過**言論審查**，違規將遭擋下、警告甚至禁言；被禁言時僅能 `/msg` 私訊朋友，畫面會顯示禁言期限與原因。

### 聊天圖片預覽

單獨貼出一張圖片網址（僅限 `https://cdn.discordapp.com/`、`https://media.discordapp.net/`、`https://i.imgur.com/`）會轉為圖片顯示，若連結過期或無法讀取則顯示原網址；Discord 群組圖片與貼圖轉進遊戲時亦採相同規則。基岩版玩家可於主選單「更多」→「頻道」查看最近收到的 **20 張**聊天圖片（離線清空）。

<script setup>
import { withBase } from 'vitepress'
</script>
