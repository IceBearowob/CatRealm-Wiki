---
aside: false
pageClass: commands-page
---

# /broadcast

設定或結束循環廣播。

> [!WARNING] 測試服限定指令（一般玩家無法執行）
> 此指令僅限測試伺服器使用，一般玩家無法執行。

<div class="cmd-top-toc">
  <div class="cmd-top-toc-title">本頁目錄</div>
  <div class="cmd-top-toc-links">
    <a href="#sec-1">基本資訊</a>
    <a href="#sec-2">指令用法</a>
    <a href="#sec-3">廣播頻率選項</a>
  </div>
</div>

## 基本資訊 {#sec-1}

| 項目 | 內容 |
| :--- | :--- |
| **權限** | 測試服限定（一般玩家無法執行） |
| **所屬插件** | `admincontrol` |
| **完整／別名指令** | `/admincontrol:broadcast` |

## 指令用法 {#sec-2}

| 語法 | 說明 |
| :--- | :--- |
| `/broadcast set <頻率> [<message>]` | 開始循環廣播，並指定廣播頻率與訊息內容 |
| `/broadcast clear` | 結束循環廣播 |

## 廣播頻率選項 {#sec-3}

`/broadcast set <頻率> [<message>]` 支援以下五種循環頻率：

| 頻率參數 | 說明 |
| :--- | :--- |
| `fastest` | 每 2 分鐘廣播一次 |
| `fast` | 每 5 分鐘廣播一次 |
| `normal` | 每 10 分鐘廣播一次 |
| `slow` | 每 20 分鐘廣播一次 |
| `slowest` | 每 30 分鐘廣播一次 |
