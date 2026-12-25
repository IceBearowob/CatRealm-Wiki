# 玩家狀態

玩家可透過指令 `/player show <玩家>`，或從 **[朋友](/mechanics/friend)**／**[屏蔽](/mechanics/shield)** 清單點擊玩家頭像並選擇「**顯示玩家狀態**」，開啟指定玩家的個人資訊頁，檢視基本狀態、牌位紀錄並進行社交互動；亦可輸入 `/player last <玩家>` 單獨查詢最後上線時間。

## 玩家狀態介面

<CatRealmStaticGui preset="player-status" />

## 查詢指令與快捷操作

| 方式 | 說明 |
| :--- | :--- |
| `/player show <玩家>` | 開啟該玩家的個人資訊頁 |
| `/player last <玩家>` | 查詢指定玩家的最後上線時間 |
| **朋友／屏蔽介面** | 點擊清單中玩家頭像後選擇「**顯示玩家狀態**」 |

### 資訊頁可執行的互動

於玩家資訊頁內，可直接進行以下操作：

- **申請成為朋友**（發送附帶同意指令的信件，詳見 **[朋友](/mechanics/friend)**）
- **加入屏蔽**（詳見 **[屏蔽](/mechanics/shield)**）
- **發送私人訊息**（同 `/msg <ID> <訊息>`，詳見 **[頻道](/mechanics/channel)**）
- **寄送信件**（詳見 **[信件](/mechanics/mail)**）
- **邀請至組隊房間**（詳見 **[模式](/mechanics/mode/)**）

## 玩家資料與顯示欄位

個人資訊頁與伺服器公開資料涵蓋以下狀態資訊（基岩版玩家名稱以 `.` 開頭，例如 `.Steve`）：

| 欄位類別 | 包含內容 |
| :--- | :--- |
| **基本身分** | UUID、遊戲名稱、暱稱與名稱顏色（依 Discord 顏色身分組決定） |
| **上線紀錄** | 首次加入時間、目前是否在線、最後上線時間 |
| **牌位紀錄** | 當前 **[牌位](/mechanics/rank-live/rank)**、上一季點數、歷史最高牌位與歷季牌位紀錄 |
| **帳號狀態** | **[月卡](/mechanics/pass/)** 有效狀態、Discord **[綁定](/mechanics/binding)** 狀態、OP 權限、封禁狀態與期限、朋友勿打擾模式（遭封禁時固定為關閉） |

### 名稱顏色身分組

玩家在遊戲內的名稱顏色會依其綁定帳號於 Discord 群組持有的顏色身分組同步顯示（完整色碼對照見 **[網頁 API](/api/public-http#color-values)**）：

| 身分組 | 說明 |
| :--- | :--- |
| `none` | 無顏色身分組 |
| `system` | 系統（`#7AC943` <span style="display:inline-block;width:12px;height:12px;border-radius:2px;background:#7AC943;vertical-align:middle;margin-left:4px;border:1px solid rgba(128,128,128,0.4)"></span>） |
| `admin` | 管理員（`#FF4848` <span style="display:inline-block;width:12px;height:12px;border-radius:2px;background:#FF4848;vertical-align:middle;margin-left:4px;border:1px solid rgba(128,128,128,0.4)"></span>） |
| `leader` | 領導（`#B986FF` <span style="display:inline-block;width:12px;height:12px;border-radius:2px;background:#B986FF;vertical-align:middle;margin-left:4px;border:1px solid rgba(128,128,128,0.4)"></span>） |
| `partner` | 合作夥伴（`#4CA3FF` <span style="display:inline-block;width:12px;height:12px;border-radius:2px;background:#4CA3FF;vertical-align:middle;margin-left:4px;border:1px solid rgba(128,128,128,0.4)"></span>） |
| `champion` | 冠軍（`#FFF67E` <span style="display:inline-block;width:12px;height:12px;border-radius:2px;background:#FFF67E;vertical-align:middle;margin-left:4px;border:1px solid rgba(128,128,128,0.4)"></span>） |
| `boost` | 加成（`#FF55FF` <span style="display:inline-block;width:12px;height:12px;border-radius:2px;background:#FF55FF;vertical-align:middle;margin-left:4px;border:1px solid rgba(128,128,128,0.4)"></span>） |
| `voice` | 正在 Discord 語音頻道（`#E3D4D1` <span style="display:inline-block;width:12px;height:12px;border-radius:2px;background:#E3D4D1;vertical-align:middle;margin-left:4px;border:1px solid rgba(128,128,128,0.4)"></span>） |
