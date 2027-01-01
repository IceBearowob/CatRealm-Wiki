---
aside: false
pageClass: commands-page
---

# /provide

手動替玩家完成一筆貓幣交易、發放貓幣，或查看與調整累計儲值。

> [!WARNING] 測試服限定指令（一般玩家無法執行）
> 此指令僅限測試伺服器使用，一般玩家無法執行。

<div class="cmd-top-toc">
  <div class="cmd-top-toc-title">本頁目錄</div>
  <div class="cmd-top-toc-links">
    <a href="#sec-1">基本資訊</a>
    <a href="#sec-2">指令用法</a>
    <a href="#sec-3">可發放貓幣份量</a>
  </div>
</div>

## 基本資訊 {#sec-1}

| 項目 | 內容 |
| :--- | :--- |
| **權限** | 測試服限定（一般玩家無法執行） |
| **所屬插件** | `paidstore` |
| **完整／別名指令** | `/paidstore:provide` |
| **相關頁面** | [**錢包**](/mechanics/wallet)、[**貓幣**](/mechanics/cat-coin) |

## 指令用法 {#sec-2}

| 語法 | 說明 |
| :--- | :--- |
| `/provide <player> give <份量>` | 替指定玩家完成一筆交易並發放對應份量的貓幣 |
| `/provide <player> sponsor` | 查看指定玩家的累計儲值 |
| `/provide <player> sponsor add <金額>` | 手動加減指定玩家的累計儲值 |

## 可發放貓幣份量 {#sec-3}

`/provide <player> give <份量>` 支援以下四種份量代碼：

| 份量代碼 | 數量 |
| :--- | :--- |
| `coin_3000` | 3,000 貓幣 |
| `coin_6000` | 6,000 貓幣 |
| `coin_20000` | 20,000 貓幣 |
| `coin_40000` | 40,000 貓幣 |
