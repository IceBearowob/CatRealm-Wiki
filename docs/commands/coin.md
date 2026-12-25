---
aside: false
pageClass: commands-page
---

# /coin

購買貓幣、查看購買紀錄與滿額進度。

<div class="cmd-top-toc">
  <div class="cmd-top-toc-title">本頁目錄</div>
  <div class="cmd-top-toc-links">
    <a href="#sec-1">基本資訊</a>
    <a href="#sec-2">指令用法</a>
    <a href="#sec-3">購買份量與付款方式</a>
  </div>
</div>

## 基本資訊 {#sec-1}

| 項目 | 內容 |
| :--- | :--- |
| **權限** | 一般玩家 |
| **所屬插件** | `paidstore` |
| **完整／別名指令** | `/paidstore:coin` |
| **相關頁面** | [**錢包**](/mechanics/wallet)、[**貓幣**](/mechanics/cat-coin) |

## 指令用法 {#sec-2}

| 語法 | 說明 |
| :--- | :--- |
| `/coin` | 開啟貓幣購買與紀錄介面 |
| `/coin buy <份量> [<付款方式>] [<電子郵件地址>]` | 購買指定份量貓幣，並可指定超商付款管道與接收通知的電子郵件地址 |
| `/coin log` | 閱覽購買紀錄 |
| `/coin month` | 查看月內滿額進度 |
| `/coin total` | 查看累計滿額進度 |

## 購買份量與付款方式 {#sec-3}

`/coin buy <份量> [<付款方式>] [<電子郵件地址>]` 支援以下參數組合：

### 貓幣份量

| 參數 | 數量 |
| :--- | :--- |
| `coin_3000` | 3,000 貓幣 |
| `coin_6000` | 6,000 貓幣 |
| `coin_20000` | 20,000 貓幣 |
| `coin_40000` | 40,000 貓幣 |

### 超商付款管道

| 參數 | 付款通路 |
| :--- | :--- |
| `fami_port` | FamiPort |
| `vii_xi_ibon` | 7-11 ibon |
