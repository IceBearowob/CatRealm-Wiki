---
outline: [2, 3]
---

# 網頁 API

貓域提供下列 HTTP API，無須登入或申請即可使用，適用於 Discord 機器人、網頁工具或統計圖表等用途。

## 基本資訊

- **基礎網址**：`https://api.catrealm.net`
- **請求方法與驗證**：所有端點皆為 `GET` 請求，不需要 token 或任何驗證。
- **編碼與壓縮**：JSON 回應一律採用 UTF-8 編碼；請求附帶 `Accept-Encoding: gzip` 時，超過 8 KB 的 JSON 回應將以 gzip 壓縮。
- **時間格式**：時間欄位一律為 Unix 時間戳記（毫秒），例如 `1792200000000`。
- **`{玩家}` 參數**：可填入 UUID（含連字號）、玩家名稱或暱稱，建議使用 UUID 以確保準確。基岩版玩家的名稱以 `.` 開頭，例如 `.Steve`。只查得到進入過貓域的玩家。

> [!NOTE] CORS 與快取規範
> - 瀏覽器中的 JavaScript **只有 `https://catrealm.net` 能跨網域讀取**；其他網站的網頁工具請由自己的伺服器發送請求。Discord 機器人等伺服器端程式不受影響。
> - 請自行快取查詢結果，並避免過於頻繁地發送請求。

## HTTP 狀態碼

| 狀態碼 | 說明 |
| :--- | :--- |
| `200` | 成功。 |
| `400` | 參數錯誤；使用 `GET` 以外的方法亦回傳 `400`（**[行政團隊](#administrative)** 端點回傳 `405`）。 |
| `404` | 查無玩家，或網址不存在。 |
| `503` | 伺服器尚在準備資料，請稍後再試。 |

錯誤回應不含內容。

## 端點總覽

| 方法與路徑 | 說明 |
| :--- | :--- |
| [`GET /discord/status`](#status) | 線上玩家與人數 |
| [`GET /discord/player/{玩家}`](#player) | 玩家資料 |
| [`GET /discord/face/{玩家}`](#face) | 玩家頭像（PNG） |
| [`GET /discord/online/{頁碼}`](#online) | 線上玩家頭像總覽圖（PNG） |
| [`GET /discord/administrative`](#administrative) | 行政團隊名單 |
| [`GET /publics`](#publics) | 公共傳送點 |

---

## 1. 線上狀態 {#status}

`GET /discord/status`

取得目前在線的玩家與人數。

### 參數

| 參數 | 必填 | 說明 |
| :--- | :--- | :--- |
| `history` | 選填 | 設為 `true` 時，另外回傳近期的人數紀錄。 |

### 範例

```text
https://api.catrealm.net/discord/status?history=true
```

```json
{
  "online": ["<UUID>", "<UUID>"],
  "minecraft": 2,
  "discord": 332,
  "history": {
    "last": 1792200000000,
    "online": [12, 15, 14],
    "discord": [330, 331, 332]
  }
}
```

### 欄位說明

| 欄位 | 說明 |
| :--- | :--- |
| `online` | 在線玩家的 UUID，依段位由高至低排序。 |
| `minecraft` | 在線人數。 |
| `discord` | Discord 群組成員數。 |
| `history` | 僅於 `history=true` 時回傳：<br>• 每 5 分鐘記錄一筆，最多保留 1440 筆（約 5 天），陣列依時間由舊至新排列。<br>• `last` 為最後一筆的記錄時間；第 `i` 筆的時間約為 `last - (陣列長度 - 1 - i) × 5 分鐘`。<br>• 伺服器關閉期間的遊戲人數記為 `0`。 |

---

## 2. 玩家資料 {#player}

`GET /discord/player/{玩家}`

取得指定玩家的基本資料；查無玩家時回傳 `404`。

### 參數

| 參數 | 必填 | 說明 |
| :--- | :--- | :--- |
| `detailed` | 選填 | 設為 `true` 時，另外回傳歷季段位、遊戲統計與封禁時間。 |

### 範例

```text
https://api.catrealm.net/discord/player/Steve
```

```json
{
  "uuid": "<UUID>",
  "name": "Steve",
  "nickname": "史蒂夫",
  "color": "none",
  "rank": "gold",
  "registry": 1790784000000,
  "offline": 1792200000000,
  "pass": true,
  "discord": "123456789012345678",
  "op": false,
  "banned": false
}
```

### 欄位說明

| 欄位 | 說明 |
| :--- | :--- |
| `uuid` | 玩家 UUID。 |
| `name` | 玩家名稱。 |
| `nickname` | 暱稱；未設定時為 `null`。 |
| `color` | 名稱顏色，由玩家在 Discord 群組的顏色身分組決定，見下方[名稱顏色表](#color-values)。 |
| `rank` | 目前段位，見下方[段位表](#rank-values)。 |
| `registry` | 首次進入伺服器的時間。 |
| `offline` | 最後上線時間；玩家目前在線時為 `null`。 |
| `pass` | 月卡是否有效。 |
| `discord` | 已綁定的 Discord 使用者 ID（字串）；未綁定或已不在 Discord 群組時為 `null`。 |
| `op` | 是否具有 OP 權限。 |
| `banned` | 是否遭到封禁。 |

### 名稱顏色（color） {#color-values}

色碼為遊戲內暱稱的顏色：

| 值 | 說明 | 色碼 |
| :--- | :--- | :--- |
| `none` | 沒有顏色身分組 | 無 |
| `system` | 系統 | <span style="display:inline-block;width:12px;height:12px;border-radius:2px;background:#7AC943;vertical-align:middle;margin-right:6px;border:1px solid rgba(128,128,128,0.4)"></span>`#7AC943` |
| `admin` | 管理員 | <span style="display:inline-block;width:12px;height:12px;border-radius:2px;background:#FF4848;vertical-align:middle;margin-right:6px;border:1px solid rgba(128,128,128,0.4)"></span>`#FF4848` |
| `leader` | 領導 | <span style="display:inline-block;width:12px;height:12px;border-radius:2px;background:#B986FF;vertical-align:middle;margin-right:6px;border:1px solid rgba(128,128,128,0.4)"></span>`#B986FF` |
| `partner` | 合作夥伴 | <span style="display:inline-block;width:12px;height:12px;border-radius:2px;background:#4CA3FF;vertical-align:middle;margin-right:6px;border:1px solid rgba(128,128,128,0.4)"></span>`#4CA3FF` |
| `champion` | 冠軍 | <span style="display:inline-block;width:12px;height:12px;border-radius:2px;background:#FFF67E;vertical-align:middle;margin-right:6px;border:1px solid rgba(128,128,128,0.4)"></span>`#FFF67E` |
| `boost` | 加成 | <span style="display:inline-block;width:12px;height:12px;border-radius:2px;background:#FF55FF;vertical-align:middle;margin-right:6px;border:1px solid rgba(128,128,128,0.4)"></span>`#FF55FF` |
| `voice` | 正在 Discord 語音頻道 | <span style="display:inline-block;width:12px;height:12px;border-radius:2px;background:#E3D4D1;vertical-align:middle;margin-right:6px;border:1px solid rgba(128,128,128,0.4)"></span>`#E3D4D1` |

### 段位（rank） {#rank-values}

由低至高依序排列，色碼為遊戲內段位的顏色。牌位門檻與賽季規則請參閱 **[賽季與牌位](/mechanics/season-rank)**：

| 值 | 段位 | 色碼 |
| :--- | :--- | :--- |
| `copper` | 銅牌 | <span style="display:inline-block;width:12px;height:12px;border-radius:2px;background:#B66448;vertical-align:middle;margin-right:6px;border:1px solid rgba(128,128,128,0.4)"></span>`#B66448` |
| `iron` | 鐵牌 | <span style="display:inline-block;width:12px;height:12px;border-radius:2px;background:#E0E0E0;vertical-align:middle;margin-right:6px;border:1px solid rgba(128,128,128,0.4)"></span>`#E0E0E0` |
| `gold` | 金牌 | <span style="display:inline-block;width:12px;height:12px;border-radius:2px;background:#F9E64C;vertical-align:middle;margin-right:6px;border:1px solid rgba(128,128,128,0.4)"></span>`#F9E64C` |
| `emerald` | 綠牌 | <span style="display:inline-block;width:12px;height:12px;border-radius:2px;background:#17D960;vertical-align:middle;margin-right:6px;border:1px solid rgba(128,128,128,0.4)"></span>`#17D960` |
| `diamond` | 鑽牌 | <span style="display:inline-block;width:12px;height:12px;border-radius:2px;background:#6EF6EB;vertical-align:middle;margin-right:6px;border:1px solid rgba(128,128,128,0.4)"></span>`#6EF6EB` |
| `master` | 大師 | <span style="display:inline-block;width:12px;height:12px;border-radius:2px;background:#DC3BFF;vertical-align:middle;margin-right:6px;border:1px solid rgba(128,128,128,0.4)"></span>`#DC3BFF` |
| `king` | 王者 | <span style="display:inline-block;width:12px;height:12px;border-radius:2px;background:#FF2727;vertical-align:middle;margin-right:6px;border:1px solid rgba(128,128,128,0.4)"></span>`#FF2727` |

### 詳細資料（`detailed=true`）

```text
https://api.catrealm.net/discord/player/Steve?detailed=true
```

```json
{
  "ranks": { "1": "iron", "2": "gold" },
  "stat": { "deaths": 12, "jump": 34567, "play_time": 7200000 },
  "detailed": {},
  "ban": null
}
```

| 額外欄位 | 說明 |
| :--- | :--- |
| `ranks` | 過往各賽季的段位，鍵為賽季編號（不含目前賽季）。每個月為一個賽季，第 1 賽季為 2026 年 10 月，因此第 1 賽季結束前為空物件。 |
| `stat` | Minecraft 原版統計，鍵為原版統計名稱，例如 `deaths`、`jump`、`play_time`；單位與原版相同（`play_time` 以遊戲刻計算，20 刻為 1 秒）。 |
| `ban` | 未遭封禁時為 `null`；遭封禁時為 `{"created": 封禁時間, "expiration": 到期時間}`，`expiration` 為 `null` 表示永久封禁。 |
| `detailed` | 目前固定為空物件，可忽略。 |

---

## 3. 玩家頭像 {#face}

`GET /discord/face/{玩家}`

回傳 64×64 的 PNG 頭像。

```text
https://api.catrealm.net/discord/face/Steve
```

- 回應附有 `ETag` 標頭，可用於判斷頭像是否已更新。
- 網址最後可多加一段任意文字，例如 `/discord/face/{玩家}/{版本}`，伺服器會忽略這一段；Discord 依網址快取圖片，換頭像後可改變這一段來取得新圖。
- 查無玩家或尚無頭像時回傳 `404`。

---

## 4. 線上玩家頭像總覽圖 {#online}

`GET /discord/online/{頁碼}`

將線上玩家的頭像合成為一張 824×484 的 PNG 圖片，每頁 12 欄 × 7 列，最多 84 人，依段位由高至低排列。

```text
https://api.catrealm.net/discord/online/0
```

- `{頁碼}`：`0`、`1`、`2`；省略時視為 `0`。
- 圖片為定期重新產生（伺服器啟動約 1 分鐘後第一次產生，之後約每 10 分鐘），並非即時畫面；回應附有 `ETag` 標頭。
- 與玩家頭像相同，網址最後可多加一段任意文字，例如 `/discord/online/0/{時間}`。
- 頁碼超出範圍時回傳 `400`；伺服器剛啟動、圖片尚未產生時每一頁都回傳 `400`。

---

## 5. 行政團隊 {#administrative}

`GET /discord/administrative`

列出伺服器的行政人員。

```text
https://api.catrealm.net/discord/administrative
```

```json
{
  "system": [
    {
      "minecraftId": "Steve",
      "uuid": "<UUID>",
      "discordName": "史蒂夫",
      "discordId": "123456789012345678",
      "discordAvatarSrc": "https://cdn.discordapp.com/..."
    }
  ],
  "admin": [],
  "leader": []
}
```

- 分為 `system`、`admin`、`leader` 三組；同一位成員僅會列於順序最前的組別。
- 各組依 `discordName` 排序（不分大小寫），不含機器人帳號。
- `discordName`、`discordAvatarSrc` 為該成員於群組內顯示的名稱與頭像。
- `discordId` 一律為字串；因數值超出一般數字型別的精確範圍，請勿轉換為數字。
- 未綁定 Minecraft 帳號時，`minecraftId` 與 `uuid` 皆為 `null`。
- 使用 `GET` 以外的方法會回傳 `405`。
- Discord 資料尚未就緒時回傳 `503`。

---

## 6. 公共傳送點 {#publics}

`GET /publics`

列出目前可透過 `/to by` 前往的公共傳送點（規則請參閱 **[月卡 — 公共傳點](/mechanics/pass/public-warp)**，亦可查看 Wiki 內的 **[公傳點列表](/tools/public-warps)**）。

```text
https://api.catrealm.net/publics
```

```json
{
  "publics": [
    { "uuid": "<UUID>", "name": "Steve" }
  ]
}
```

- 依玩家名稱排序（不分大小寫），不包含座標。
- 僅列出已設置位置、月卡有效且未遭封禁的玩家，離線玩家亦會列出。
- 伺服器剛啟動、名單尚在建立時回傳 `503`。
