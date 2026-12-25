---
aside: false
pageClass: commands-page
---

# /reboot

開始或取消伺服器的重啟、關閉與停電倒數。

> [!WARNING] 管理員專用指令
> 此指令僅限具備管理員（OP）權限者使用，一般玩家無法執行。

<div class="cmd-top-toc">
  <div class="cmd-top-toc-title">本頁目錄</div>
  <div class="cmd-top-toc-links">
    <a href="#sec-1">基本資訊</a>
    <a href="#sec-2">指令用法</a>
    <a href="#sec-3">倒數時間選項</a>
  </div>
</div>

## 基本資訊 {#sec-1}

| 項目 | 內容 |
| :--- | :--- |
| **權限** | 管理員（OP） |
| **所屬插件** | `admincontrol` |
| **完整／別名指令** | `/admincontrol:reboot` |

## 指令用法 {#sec-2}

| 語法 | 說明 |
| :--- | :--- |
| `/reboot enter [<速度>]` | 開始重啟倒數（不填速度預設為 `slow`，即 20 分鐘） |
| `/reboot shutdown [<速度>]` | 開始關閉倒數（不填速度預設為 `slow`，即 20 分鐘） |
| `/reboot power off` | 開始停電倒數 |
| `/reboot power on` | 結束停電倒數 |
| `/reboot cancel` | 結束重啟倒數 |

## 倒數時間選項 {#sec-3}

`/reboot enter` 與 `/reboot shutdown` 支援以下五種倒數速度：

| 速度參數 | 說明 |
| :--- | :--- |
| `fastest` | 倒數 2 分鐘 |
| `fast` | 倒數 5 分鐘 |
| `normal` | 倒數 10 分鐘 |
| `slow` | 倒數 20 分鐘（不寫時的預設） |
| `slowest` | 倒數 30 分鐘 |
