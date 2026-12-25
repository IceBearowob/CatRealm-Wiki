---
aside: false
pageClass: commands-page
---

# /mail

檢視、寄送與管理郵件。

## 基本資訊 {#sec-1}

| 項目 | 內容 |
| :--- | :--- |
| **權限** | 一般玩家 |
| **所屬插件** | `playerdatabase` |
| **完整／別名指令** | `/playerdatabase:mail` |
| **相關頁面** | [**信件**](/mechanics/mail) |

## 指令用法 {#sec-2}

| 語法 | 說明 |
| :--- | :--- |
| `/mail` | 開啟信箱介面 |
| `/mail total` | 查看郵件總數 |
| `/mail page <頁數>` | 開啟指定頁的收件匣（支援頁數 `1～9`） |
| `/mail log [<頁數>]` | 查看寄信紀錄（支援頁數 `1～9`） |
| `/mail show [<index_or_uuid>]` | 顯示指定郵件內容 |
| `/mail new <player>` | 撰寫新郵件給指定玩家 |
| `/mail msg <player>` | 向指定玩家發送私人訊息郵件 |
| `/mail pay <player> [<金額>]` | 寄送附帶貓幣金額的郵件 |
| `/mail senddraft` | 發送目前草稿 |
| `/mail attach <mail_uuid> <money\|command\|index>` | 領取郵件附件 |
| `/mail collect [<mail_uuids>]` | 快速取出附件 |
| `/mail read [<mail_uuids>]` | 標記郵件為已讀 |
| `/mail delete [<mail_uuids>]` | 刪除已選取的郵件 |
| `/mail clear [<unlock_key>]` | 清除全部郵件 |
