---
aside: false
pageClass: commands-page
---

# /raffle

開啟鑽石抽獎或貓幣抽獎：抽獎、查看獎品清單，或用保底券兌換獎品。

<div class="cmd-top-toc">
  <div class="cmd-top-toc-title">本頁目錄</div>
  <div class="cmd-top-toc-links">
    <a href="#sec-1">基本資訊</a>
    <a href="#sec-2">指令用法</a>
    <a href="#sec-3">子指令細節</a>
  </div>
</div>

## 基本資訊 {#sec-1}

| 項目 | 內容 |
| :--- | :--- |
| **權限** | 一般玩家 |
| **所屬插件** | `paidstore` |
| **完整／別名指令** | `/paidstore:raffle` |
| **相關頁面** | [**抽獎**](/mechanics/raffle/)、[**鑽石抽獎**](/mechanics/raffle/diamond)、[**貓幣抽獎**](/mechanics/raffle/coin) |

## 指令用法 {#sec-2}

| 語法 | 說明 |
| :--- | :--- |
| `/raffle` | 開啟抽獎主介面 |
| `/raffle coin <buy\|total\|prizes\|loop\|guaranteed\|exchange>` | 執行貓幣抽獎相關操作 |
| `/raffle diamond <buy\|total\|prizes\|loop\|mode>` | 執行鑽石抽獎相關操作 |

## 子指令細節 {#sec-3}

### 貓幣抽獎（`/raffle coin`）

| 語法 | 說明 |
| :--- | :--- |
| `/raffle coin buy` | 抽一次 |
| `/raffle coin exchange <物品代碼>` | 消耗保底券交換指定造型物品（共 178 項，見下方連結） |
| `/raffle coin guaranteed` | 查看保底券數量 |
| `/raffle coin loop <on|off>` | 開啟或關閉自動循環抽獎 |
| `/raffle coin prizes` | 查看獎品清單 |
| `/raffle coin total` | 查看抽獎總數 |

`exchange` 支援的全部 **178 項** 可兌換造型物品代碼，請見專屬頁面：[**`/raffle coin exchange` 兌換代碼一覽**](/commands/raffle-exchange)。

### 鑽石抽獎（`/raffle diamond`）

| 語法 | 說明 |
| :--- | :--- |
| `/raffle diamond buy [block]` | 抽一次；加上 `block` 則用鑽石方塊連抽 9 次 |
| `/raffle diamond loop <on|off>` | 開啟或關閉自動循環抽獎 |
| `/raffle diamond mode <diamond|block>` | 切換鑽石模式（單抽 1 次）或鑽石方塊模式（連抽 9 次） |
| `/raffle diamond prizes [<頁數>]` | 查看獎品清單（可指定頁數） |
| `/raffle diamond total` | 查看抽獎總數 |
