# API 文件

本分類收錄貓域伺服器（CatRealm）開放給開發者串接的 HTTP API，以及客戶端模組介面 `CatrealmGateway` 與底層通訊協定說明。

## API 類型比較

| API 類型 | 適用對象 | 存取方式 | 狀態 |
| :--- | :--- | :--- | :--- |
| **[網頁 API](/api/public-http)** | Discord 機器人、網頁工具、統計圖表 | `GET https://api.catrealm.net`（無須驗證） | 正式可用 |
| **[模組 API](/api/gateway/)** | Minecraft Java 版 Fabric 客戶端模組（`CatrealmGateway`） | Fabric 模組 API 或 `catrealm:api` 通道 | **草案**（尚未發布） |

## 頁面導覽

| 頁面 | 說明 |
| :--- | :--- |
| **[網頁 API](/api/public-http)** | 基礎網址、狀態碼、CORS 與快取說明，以及線上狀態、玩家資料、頭像、線上總覽圖、行政團隊、公共傳送點 6 個端點規格 |
| **[模組 API](/api/gateway/)** | `CatrealmGateway` Fabric 模組專案加入方式、快速開始、基本規則與入口介面說明（草案） |
| **[資料型別與模式進度](/api/gateway/types)** | `CatrealmGateway` 的 18 種資料型別與列舉、13 種模式鍵，以及 `ModeProgress` 8 種進度結構（草案） |
| **[使用範例](/api/gateway/examples)** | 朋友上線提示、領地判斷、模式進度、自訂物品／方塊、查詢生物與觸發指令等 Java 範例（草案） |
| **[底層通訊協定](/api/gateway/protocol)** | `catrealm:api` 通道、封包格式、訊息生命週期、共同資料格式、12 個類別 JSON 欄位、請求與相容性規範（草案） |

> [!TIP] 實作參考與使用禮儀
> 本 Wiki 的 **[公傳點列表](/tools/public-warps)** 即為串接網頁 API（`GET /publics` 與 `GET /discord/face/{玩家}`）的實際範例。開發工具時請自行快取查詢結果、避免頻繁請求，並尊重玩家隱私，切勿在玩家不知情的情況下外傳其座標、備註或朋友名單。
