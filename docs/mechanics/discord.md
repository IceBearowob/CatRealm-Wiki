# Discord 社群功能

貓域伺服器與 **[官方 Discord 群組](https://discord.gg/XdGzTBvED7)** 高度整合，涵蓋帳號綁定、身分組同步、雙向聊天頻道、月卡快速銷售、Discord 指令操作與長期未上線提醒。

## 帳號綁定與身分組同步

Java 版與基岩版玩家皆可透過 `/linkdiscord <8位數驗證碼>` 將遊戲帳號綁定至 Discord（詳細步驟請參閱 **[綁定](/mechanics/binding)**）。完成綁定後，Discord 群組會自動同步以下資料：

- 遊戲名稱與暱稱顏色
- 線上／離線狀態身分組
- 當前 **[牌位](/mechanics/rank-live/rank)** 身分組

### 名稱顏色身分組

Discord 群組的顏色身分組會反向同步至遊戲內玩家名稱顏色（色碼見 **[網頁 API](/api/public-http#color-values)**）：

| 身分組 | 說明 | 色碼 |
| :--- | :--- | :--- |
| `system` | 系統 | `#7AC943` <span style="display:inline-block;width:12px;height:12px;border-radius:2px;background:#7AC943;vertical-align:middle;margin-left:6px;border:1px solid rgba(128,128,128,0.4)"></span> |
| `admin` | 管理員 | `#FF4848` <span style="display:inline-block;width:12px;height:12px;border-radius:2px;background:#FF4848;vertical-align:middle;margin-left:6px;border:1px solid rgba(128,128,128,0.4)"></span> |
| `leader` | 領導 | `#B986FF` <span style="display:inline-block;width:12px;height:12px;border-radius:2px;background:#B986FF;vertical-align:middle;margin-left:6px;border:1px solid rgba(128,128,128,0.4)"></span> |
| `partner` | 合作夥伴 | `#4CA3FF` <span style="display:inline-block;width:12px;height:12px;border-radius:2px;background:#4CA3FF;vertical-align:middle;margin-left:6px;border:1px solid rgba(128,128,128,0.4)"></span> |
| `champion` | 冠軍 | `#FFF67E` <span style="display:inline-block;width:12px;height:12px;border-radius:2px;background:#FFF67E;vertical-align:middle;margin-left:6px;border:1px solid rgba(128,128,128,0.4)"></span> |
| `boost` | 加成 | `#FF55FF` <span style="display:inline-block;width:12px;height:12px;border-radius:2px;background:#FF55FF;vertical-align:middle;margin-left:6px;border:1px solid rgba(128,128,128,0.4)"></span> |
| `voice` | 正在 Discord 語音頻道 | `#E3D4D1` <span style="display:inline-block;width:12px;height:12px;border-radius:2px;background:#E3D4D1;vertical-align:middle;margin-left:6px;border:1px solid rgba(128,128,128,0.4)"></span> |

## 頻道雙向同步

遊戲內 **[頻道](/mechanics/channel)** 與 Discord 群組之間的互通規則如下：

| 圖示 | 遊戲前綴 | 頻道名稱 | Discord 互通說明 |
| :---: | :---: | :--- | :--- |
| <img :src="withBase('/textures/image/chat_manager/scope/global.png')" width="18" alt="公共頻道" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | `@` | **公共頻道** | 遊戲與 Discord 群組**雙向同步** |
| <img :src="withBase('/textures/image/chat_manager/scope/advertise.png')" width="18" alt="廣告頻道" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | `$` | **廣告頻道** | 遊戲與 Discord 群組**雙向同步**（遊戲端每小時上限 **3 則**） |
| <img :src="withBase('/textures/image/chat_manager/scope/discord.png')" width="18" alt="Discord 語音文字頻道" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | `#` | **Discord 語音文字頻道** | 僅限同一個 Discord 語音頻道內**已綁定帳號**的玩家可見 |

### 圖片與貼圖預覽

Discord 群組貼出的圖片與貼圖轉進遊戲時，與遊戲內聊天圖片採用相同預覽規則（僅限 `https://cdn.discordapp.com/`、`https://media.discordapp.net/`、`https://i.imgur.com/`）。基岩版玩家可於主選單「更多」→「頻道」查看最近收到的 **20 張**聊天圖片（離線後清空）。

## 月卡專屬 Discord 功能

持有 **[月卡](/mechanics/pass/)** 且已完成 Discord 綁定時，可享有以下兩項社群連動功能：

1. **遊戲暱稱同步**：遊戲內的顯示暱稱將與 Discord 暱稱保持同步。
2. **Discord 快速銷售（`/sale`）**：於 Discord 允許販售的頻道輸入 `/sale amount:<價格>`（價格須 `> 0`）建立商品卡片。

### `/sale` 快速銷售規則

- **賣家條件**：須持有月卡、綁定 Discord、人位於遊戲內且**不在模式場地內**。建立後會立即扣走慣用手整組物品，並產生含縮圖與購買按鈕的訊息。
- **買家條件**：須綁定 Discord 且人位於遊戲內；購買後物品直接進入背包（背包滿時掉落於腳邊）。
- **下架與通知**：賣家自行點擊購買按鈕即為**下架並退還物品**；物品售出時賣家會收到線上提示與音效（可於 **[設定](/mechanics/config)** 開關「**Discord 商品售出通知**」）。

## Discord 指令與右鍵選單

### `/sale` — 將手中的物品上架至此頻道

- **適用頻道（商場）**：[｜・店面・｜📦](https://discord.com/channels/1546426739369058354/1546455121070784563)、[｜・地繪・｜🎨](https://discord.com/channels/1546426739369058354/1546455314357026866)
- 完整使用條件、下架與通知規則見上方 **[/sale 快速銷售規則](#sale-快速銷售規則)**。

### `/here` — 提及追蹤此頻道的所有成員

- **適用頻道（聊天）**：[｜・討論・｜🚩](https://discord.com/channels/1546426739369058354/1546454440683507763)、[｜・場外・｜😀](https://discord.com/channels/1546426739369058354/1546454655322685511)
- **適用頻道（商場）**：[｜・店面・｜📦](https://discord.com/channels/1546426739369058354/1546455121070784563)、[｜・地繪・｜🎨](https://discord.com/channels/1546426739369058354/1546455314357026866)、[｜・勞工・｜🛎️](https://discord.com/channels/1546426739369058354/1546455486667432027)

### `/lock`．`/unlock` — 將此語音頻道上鎖．解鎖

禁止．允許新成員加入目前所在的語音頻道。

- **適用頻道**：頻道・**全部**（[｜建立語音｜🔥](https://discord.com/channels/1546426739369058354/1546455029571919903)）

### `/limit [1~99]`．`/unlimit` — 限制．不限制語音頻道人數

設定目前所在語音頻道的人數上限（`1`～`99` 人）或解除人數限制。

- **適用頻道**：頻道・**全部**（[｜建立語音｜🔥](https://discord.com/channels/1546426739369058354/1546455029571919903)）

### 對使用者頭像右鍵

對 Discord 使用者頭像點擊右鍵，選擇「**應用程式**」→「**CatRealm BOT**」，即可使用以下快捷功能：

- **玩家資料**
- **玩家統計**

<figure style="text-align:center;margin:20px 0;">
  <img :src="withBase('/images/discord/user_context_menu.png')" alt="Discord 對使用者頭像右鍵選單：CatRealm BOT 提供玩家資料與玩家統計" style="max-width:440px;width:100%;border-radius:8px;display:block;margin:0 auto;border:1px solid var(--vp-c-divider);" />
  <figcaption style="margin-top:8px;font-size:0.875rem;color:var(--vp-c-text-2);">對使用者頭像右鍵 → 應用程式 → CatRealm BOT</figcaption>
</figure>

## 其他系統連動

- **領地長期未上線預警**：玩家帳號超過 **350 天**未上線時，Discord 群組會發出領地即將重置（**365 天**清除）的提醒，並標記「已綁定 Discord、為其朋友且在該領地有管理員權限」的玩家（詳見 **[領地](/mechanics/land/)**）。
- **陪玩獎勵門檻**：在 **[陪玩](/mechanics/companion)** 系統中，新人須於被陪伴後 **14 天內有 5 天上線**並已**綁定 Discord**，受理者才能領取 **500** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> 貓幣獎勵；雙方若綁定同一 Discord 則不計獎勵。

<script setup>
import { withBase } from 'vitepress'
</script>
