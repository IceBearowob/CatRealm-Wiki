---
aside: false
pageClass: commands-page
---

# /room config

本頁整理 [`/room`](/commands/room) 中 `config` 子指令的完整用法與下層參數，涵蓋一般玩家常見設定與全部 16 個模式的選項（[**迷宮遠征**](/commands/room-config-labyrinth) 的 31 個管理員子指令與 67 種生物／怪物代碼已獨立整理於專頁）。

> [!NOTE] 權限提醒
> 房主可透過 `/room config <模式>` 調整一般玩家可用的房間設定（例如難度、分流、桌型與跑酷場地）；標示為「管理員（OP）」的選項僅限具備 OP 權限者執行。

<div class="cmd-top-toc">
  <div class="cmd-top-toc-title">本頁目錄</div>
  <div class="cmd-top-toc-links">
    <a href="#common">常見子指令（一般玩家）</a>
    <a href="#boss-trial">首領試煉</a>
    <a href="#infinite-labyrinth">迷宮遠征</a>
    <a href="#japanese-mahjong">日本麻將</a>
    <a href="#mini-games">小遊戲場</a>
    <a href="#pvp-training">對戰訓練</a>
    <a href="#emergency-task">緊急任務</a>
    <a href="#leisure-fishing">悠閒釣魚</a>
    <a href="#leisure-parkour">休閒跑酷</a>
    <a href="#armageddon">天魔滅世</a>
    <a href="#happy-anniversary">周年快樂</a>
    <a href="#happy-new-year">跨年快樂</a>
    <a href="#merry-christmas">聖誕快樂</a>
    <a href="#lag-test">卡頓測試</a>
    <a href="#other-modes">無額外選項</a>
  </div>
</div>

## 基本語法 {#syntax}

```text
/room config <mode> <subcommand> [<args...>]
```

## 常見子指令說明（一般玩家） {#common}

以下為房主（一般玩家）可於各模式使用的常見設定子指令；管理員（OP）專用測試／開場子指令則分別列於下方各模式表格：

| 子指令 | 說明 | 適用模式／範例 |
| :--- | :--- | :--- |
| `channel` | 選擇房間的分流，與朋友選同一分流即可同場 | 緊急任務（`0～1`）、聖誕快樂（`0～2`）、周年快樂（`0～4`）、悠閒釣魚與對戰訓練（`1～5`） |
| `difficulty` | 設定副本難度（`easy` / `normal` / `hard`） | 首領試煉 |
| `setup` | 設定日本麻將桌型與對手類型 | 日本麻將，例：`/room config japanese_mahjong setup three human` |
| `terrain` | 選定指定場地進入模式 | 休閒跑酷（周年快樂、聖誕快樂的 `terrain` 為管理員專用） |

## 各模式設定選項 {#modes}

### 首領試煉（`boss_trial`） {#boss-trial}

對應模式：[**首領試煉**](/mechanics/mode/boss-trial)

| 語法 | 權限 | 參數選項與說明 |
| :--- | :--- | :--- |
| `/room config boss_trial difficulty <難度>` | 一般玩家 | `easy`（簡單）、`normal`（普通）、`hard`（困難） |
| `/room config boss_trial encounter <首領>` | 管理員（OP） | 指定首領立刻開場：`banner_warlord`（戰旗統領）、`crystal_colossus`（晶簇巨像）、`tri_mage`（三相術士）、`test_dummy`（測試首領） |
| `/room config boss_trial exit` | 管理員（OP） | 結束並離開目前這一場（**只能在模式內使用**） |
| `/room config boss_trial health <1～100>` | 管理員（OP） | 測試用，將主首領血量調到指定百分比（**只能在模式內使用**） |

### 迷宮遠征（`infinite_labyrinth`） {#infinite-labyrinth}

對應模式：[**迷宮遠征**](/mechanics/mode/infinite-labyrinth)

迷宮遠征共有 **31 個** 管理員（OP）專用子指令、**24 種**奇幻生物（`creature`）與 **43 種**迷宮怪物（`mob`）代碼，完整表格與遊戲內顯示名稱請見專屬頁面：[**迷宮遠征設置**](/commands/room-config-labyrinth)。

### 日本麻將（`japanese_mahjong`） {#japanese-mahjong}

對應模式：[**日本麻將**](/mechanics/mode/japanese-mahjong)

| 語法 | 權限 | 參數選項與說明 |
| :--- | :--- | :--- |
| `/room config japanese_mahjong setup <桌型> <對手>` | 一般玩家 | 桌型：`four`（四人桌）、`three`（三人桌）、`tutorial`（新手教學）；對手：`human`（真人對戰）、`easy`（簡單機器人）、`hard`（困難機器人）。例：`/room config japanese_mahjong setup three human` |

### 小遊戲場（`mini_games`） {#mini-games}

對應模式：[**小遊戲場**](/mechanics/mode/mini-games)

| 語法 | 權限 | 參數選項與說明 |
| :--- | :--- | :--- |
| `/room config mini_games execute` | 管理員（OP） | 讓所有正在列隊的玩家立刻進入模式 |
| `/room config mini_games game <遊戲代碼>` | 管理員（OP） | 指定遊戲類型立刻開一輪（全部 11 種代碼見下表） |
| `/room config mini_games test <BOT 數量> [<遊戲代碼>]` | 管理員（OP） | 測試用，帶指定數量的模擬玩家（`1～9`）立刻開場；可選填下方 11 種遊戲代碼 |

#### 小遊戲代碼（`game`）

| 遊戲代碼 | 遊戲內顯示名稱 | 遊戲代碼 | 遊戲內顯示名稱 |
| :--- | :--- | :--- | :--- |
| `anvil_rain` | 鐵砧雨 | `hot_potato` | 燙手 TNT |
| `block_party` | 方塊遊戲 | `red_light` | 一二三木頭人 |
| `chairs` | 搶椅子 | `spleef` | 掘落雪地 |
| `dig_race` | 往下挖競速 | `tnt_run` | TNT RUN |
| `dive` | 跳水挑戰 | `wall_rush` | 牆來了 |
| `fire_line` | 跳火線 | | |

### 對戰訓練（`pvp_training`） {#pvp-training}

對應模式：[**對戰訓練**](/mechanics/mode/pvp-training)

| 語法 | 權限 | 參數選項與說明 |
| :--- | :--- | :--- |
| `/room config pvp_training channel <1～5>` | 一般玩家 | 選擇房間的分流編號（`1～5`） |

### 緊急任務（`emergency_task`） {#emergency-task}

對應模式：[**緊急任務**](/mechanics/mode/emergency-task)

| 語法 | 權限 | 參數選項與說明 |
| :--- | :--- | :--- |
| `/room config emergency_task channel <0\|1>` | 一般玩家 | 選擇房間的分流編號（`0` 或 `1`） |
| `/room config emergency_task execute` | 管理員（OP） | 讓所有正在列隊的玩家立刻進入模式 |
| `/room config emergency_task exit` | 管理員（OP） | 結束並離開目前所在場次（**只能在模式內使用**） |
| `/room config emergency_task script <Boss 代碼>` | 管理員（OP） | 選定特定 Boss 立刻開場：`bouncer_0`（狂刃蹦魔）、`gorge_0`（噬界獄顎）、`strider_0`（萬瞳蹺魔） |
| `/room config emergency_task test <BOT 數量> [<Boss 代碼>]` | 管理員（OP） | 測試用，帶指定數量的模擬玩家（`1～9`）立刻開場；可選填 `bouncer_0`、`gorge_0`、`strider_0` |

### 悠閒釣魚（`leisure_fishing`） {#leisure-fishing}

對應模式：[**悠閒釣魚**](/mechanics/mode/leisure-fishing)

| 語法 | 權限 | 參數選項與說明 |
| :--- | :--- | :--- |
| `/room config leisure_fishing channel <1～5>` | 一般玩家 | 選擇房間的分流編號（`1～5`） |

### 休閒跑酷（`leisure_parkour`） {#leisure-parkour}

對應模式：[**休閒跑酷**](/mechanics/mode/leisure-parkour)

| 語法 | 權限 | 參數選項與說明 |
| :--- | :--- | :--- |
| `/room config leisure_parkour terrain <場地>` | 一般玩家 | 選定指定場地：`medium_dungeon`（中型地下城）、`sky_ruins`（天空遺跡）、`spaceship`（太空船）、`stone_pillars`（石柱簇）、`random`（隨機） |

### 天魔滅世（`armageddon_war`） {#armageddon}

對應模式：[**天魔滅世**](/mechanics/mode/armageddon)

| 語法 | 權限 | 參數選項與說明 |
| :--- | :--- | :--- |
| `/room config armageddon_war execute` | 管理員（OP） | 讓所有正在列隊的玩家立刻進入模式 |
| `/room config armageddon_war exit` | 管理員（OP） | 結束並離開目前所在場次（**只能在模式內使用**） |
| `/room config armageddon_war test <BOT 數量>` | 管理員（OP） | 測試用，帶指定數量的模擬玩家（`1～9`）立刻開場 |

### 周年快樂（`happy_anniversary`） {#happy-anniversary}

對應模式：[**周年快樂**](/mechanics/mode/happy-anniversary)

| 語法 | 權限 | 參數選項與說明 |
| :--- | :--- | :--- |
| `/room config happy_anniversary channel <0～4>` | 一般玩家 | 選擇房間的分流編號（`0～4`） |
| `/room config happy_anniversary execute` | 管理員（OP） | 讓所有正在列隊的玩家立刻進入模式 |
| `/room config happy_anniversary exit` | 管理員（OP） | 結束並離開目前所在場次（**只能在模式內使用**） |
| `/room config happy_anniversary terrain <場地>` | 管理員（OP） | 選定指定場地立刻開場：`castle_0`（城堡小鎮） |

### 跨年快樂（`happy_new_year`） {#happy-new-year}

對應模式：[**跨年快樂**](/mechanics/mode/happy-new-year)

| 語法 | 權限 | 參數選項與說明 |
| :--- | :--- | :--- |
| `/room config happy_new_year test` | 管理員（OP） | 測試跨年快樂活動 |

### 聖誕快樂（`merry_christmas`） {#merry-christmas}

對應模式：[**聖誕快樂**](/mechanics/mode/merry-christmas)

| 語法 | 權限 | 參數選項與說明 |
| :--- | :--- | :--- |
| `/room config merry_christmas channel <0～2>` | 一般玩家 | 選擇房間的分流編號（`0～2`） |
| `/room config merry_christmas execute` | 管理員（OP） | 讓所有正在列隊的玩家立刻進入模式 |
| `/room config merry_christmas exit` | 管理員（OP） | 結束並離開目前所在場次（**只能在模式內使用**） |
| `/room config merry_christmas terrain <場地>` | 管理員（OP） | 選定指定場地立刻開場：`christmas_town_0`（聖誕小鎮） |
| `/room config merry_christmas test <數量> [<設定>]` | 管理員（OP） | 測試用，指定模擬玩家數量（`0～9`）進入模式；可選填 `casual`、`mixed`、`normal`、`skilled` |

### 卡頓測試（`lag_test`） {#lag-test}

對應模式：[**卡頓測試**](/mechanics/mode/lag-test)

| 語法 | 權限 | 參數選項與說明 |
| :--- | :--- | :--- |
| `/room config lag_test stop` | 一般玩家 | 結束目前的卡頓測試 |

### 無額外選項之模式 {#other-modes}

以下模式在 `/room config` 下沒有額外子選項：

- `knowledge_guide`（[**知識指導**](/mechanics/knowledge)）
- `newbie_starter`（[**新手初始化**](/mechanics/newbie-starter)）
- `rule_description`（[**規則**](/mechanics/rules)）
