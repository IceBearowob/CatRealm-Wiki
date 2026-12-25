---
aside: false
pageClass: commands-page
---

# /room

管理組隊房間：邀請成員、選擇模式與列隊。

> [!NOTE] 部分子指令限管理員使用
> 此指令的主要功能開放一般玩家使用，但下方標示為「管理員（OP）」的子指令僅限管理員執行。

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
| **權限** | 一般玩家（含管理員子指令） |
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
| `/room mode <mode>` | 切換房間模式（支援 12 種可列隊模式） | 一般玩家 |
| `/room help <mode>` | 查看指定模式的說明（支援 12 種模式） | 一般玩家 |
| `/room queue` | 開始列隊 | 一般玩家 |
| `/room stop` | 結束列隊 | 一般玩家 |
| `/room config <mode> [<選項...>]` | 設定模式選項（支援 15 種模式） | 一般玩家（部分選項限 OP） |

## 模式代碼與設定選項（`/room config`） {#sec-3}

各模式常見一般玩家設定（`channel`、`difficulty`、`setup`、`terrain`）與完整管理員（OP）選項（含 [**迷宮遠征**](/mechanics/mode/infinite-labyrinth) 全部 31 個子指令），請見專屬頁面：[**`/room config` 詳解**](/commands/room-config)。

> [!TIP] 模式清單差異
> `/room mode` 與 `/room help` 僅列出可切換／遊玩的 **12 種** 模式；`knowledge_guide`、`newbie_starter` 與 `rule_description` 僅出現在 `/room config` 中（共 15 種）。

| 模式代碼 | 模式名稱 | 一般玩家選項 | 管理員（OP）選項 |
| :--- | :--- | :--- | :--- |
| `armageddon_war` | 天魔滅世 | — | `execute`、`exit`、`test` |
| `armageddon_war_trial` | 天魔滅世（測試中） | — | `execute`、`exit`、`test` |
| `boss_trial` | 首領試煉 | `difficulty` | `encounter`、`exit`、`health` |
| `emergency_task` | 緊急任務 | `channel` | `execute`、`exit`、`script`、`test` |
| `happy_anniversary` | 周年快樂 | `channel` | `execute`、`exit`、`santa`、`terrain` |
| `infinite_labyrinth` | 迷宮遠征 | — | 共 31 項管理員選項 |
| `japanese_mahjong` | 日本麻將 | `setup` | — |
| `knowledge_guide` | 知識指導 | — | — |
| `leisure_fishing` | 悠閒釣魚 | `channel` | — |
| `leisure_parkour` | 休閒跑酷 | `terrain` | — |
| `merry_christmas` | 聖誕快樂 | `channel` | `execute`、`exit`、`santa`、`terrain`、`test` |
| `mini_games` | 小遊戲場 | — | `execute`、`game`、`test` |
| `newbie_starter` | 新手初始化 | — | — |
| `pvp_training` | 對戰訓練 | `channel` | — |
| `rule_description` | 規則說明 | — | — |
