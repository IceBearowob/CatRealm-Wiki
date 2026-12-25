---
aside: false
pageClass: commands-page
---

# /log

搜尋附近方塊的操作紀錄。

<div class="cmd-top-toc">
  <div class="cmd-top-toc-title">本頁目錄</div>
  <div class="cmd-top-toc-links">
    <a href="#sec-1">基本資訊</a>
    <a href="#sec-2">指令用法</a>
    <a href="#sec-3">篩選參數</a>
  </div>
</div>

## 基本資訊 {#sec-1}

| 項目 | 內容 |
| :--- | :--- |
| **權限** | 一般玩家 |
| **所屬插件** | `actionrecorder` |
| **完整／別名指令** | `/actionrecorder:log` |
| **相關頁面** | [**紀錄**](/mechanics/log) |

## 指令用法 {#sec-2}

| 語法 | 說明 |
| :--- | :--- |
| `/log [<搜尋半徑>] [<篩選參數>]` | 搜尋附近指定半徑內的方塊操作紀錄，後方可附加篩選條件 |

## 篩選參數 {#sec-3}

半徑後方可附加以下篩選參數，多個值以半形逗號 `,` 分隔：

| 參數 | 說明 |
| :--- | :--- |
| `-p <玩家>` | 指定玩家名稱 |
| `-t <類型>` | 指定行為類型（例如 `block_break`、`item_get`） |
| `-m <材質>` | 指定方塊或物品材質 |
| `-e <實體>` | 指定實體類型 |

完整紀錄類型代碼與查詢規則請見 [**紀錄**](/mechanics/log)。
