---
aside: false
pageClass: commands-page
---

# /room

管理組隊房間：邀請成員、選擇模式與列隊。

> [!NOTE] 部分子指令限測試服使用
> 此指令的主要功能開放一般玩家使用，但下方標示為「測試服限定（一般玩家無法執行）」的子指令僅限測試伺服器使用，一般玩家無法執行。

<div class="cmd-top-toc">
  <div class="cmd-top-toc-title">本頁目錄</div>
  <div class="cmd-top-toc-links">
    <a href="#sec-1">基本資訊</a>
    <a href="#sec-2">指令用法</a>
    <a href="#sec-3">模式代碼與設定選項</a>
  </div>
</div>

## 基本資訊 {#sec-1}

| 項目 | 內容 |
| :--- | :--- |
| **權限** | 一般玩家（含測試服限定子指令） |
| **所屬插件** | `venuemanager` |
| **完整／別名指令** | `/venuemanager:room` |
| **相關頁面** | [**模式**](/mechanics/mode/) |

## 指令用法 {#sec-2}

| 語法 | 說明 | 權限 |
| :--- | :--- | :--- |
| `/room` | 開啟組隊房間介面 | 一般玩家 |
| `/room join <邀請碼>` | 以邀請碼加入房間 | 一般玩家 |
| `/room total` | 查看房間總數 | 一般玩家 |
| `/room capacity` | 查看房間容量 | 一般玩家 |
| `/room waiting` | 查看目前列隊人數 | 一般玩家 |
| `/room members` | 查看房間成員清單 | 一般玩家 |
| `/room invite <player>` | 邀請玩家加入房間 | 一般玩家 |
| `/room transfer <player>` | 將房主權限轉交給指定成員 | 一般玩家 |
| `/room kick <player>` | 將指定成員踢出房間 | 一般玩家 |
| `/room exit` | 退出目前房間 | 一般玩家 |
| `/room mode <mode>` | 切換房間模式（支援 13 種可列隊模式） | 一般玩家 |
| `/room help <mode>` | 查看指定模式的說明（支援 13 種模式） | 一般玩家 |
| `/room queue` | 開始列隊 | 一般玩家 |
| `/room stop` | 結束列隊 | 一般玩家 |
| `/room config <mode> [<選項...>]` | 設定模式選項（支援 16 種模式） | 一般玩家（部分選項限測試服，一般玩家無法執行） |

## 模式代碼與設定選項（`/room config`） {#sec-3}

各模式一般玩家與測試服限定（一般玩家無法執行）選項（含 [**迷宮遠征**](/mechanics/mode/infinite-labyrinth) 全部 10 個子指令），請見專屬頁面：[**`/room config`**](/commands/room-config)。

> [!TIP] 模式清單差異
> `/room mode` 與 `/room help` 僅列出可切換／遊玩的 **13 種** 模式；`knowledge_guide`、`newbie_starter` 與 `rule_description` 僅出現在 `/room config` 中（共 16 種）。

| 模式代碼 | 模式名稱 | 一般玩家選項 | 測試服限定（一般玩家無法執行） |
| :--- | :--- | :--- | :--- |
| `armageddon_war` | 天魔滅世 | — | `execute`、`exit`、`test` |
| `boss_trial` | 首領試煉 | `difficulty` | `encounter`、`exit`、`health` |
| `emergency_task` | 緊急任務 | `channel` | `execute`、`exit`、`script`、`test` |
| `happy_anniversary` | 周年快樂 | `channel` | `execute`、`exit`、`terrain` |
| `happy_new_year` | 跨年快樂 | — | `test` |
| `infinite_labyrinth` | 迷宮遠征 | — | 共 10 項選項 |
| `japanese_mahjong` | 日本麻將 | `setup` | — |
| `knowledge_guide` | 知識指導 | — | — |
| `lag_test` | 卡頓測試 | `stop` | — |
| `leisure_fishing` | 悠閒釣魚 | `channel` | — |
| `leisure_parkour` | 休閒跑酷 | `terrain` | — |
| `merry_christmas` | 聖誕快樂 | `channel` | `execute`、`exit`、`terrain`、`test` |
| `mini_games` | 小遊戲場 | — | `execute`、`game`、`test` |
| `newbie_starter` | 新手初始化 | — | — |
| `pvp_training` | 對戰訓練 | `channel` | — |
| `rule_description` | 規則說明 | — | — |
