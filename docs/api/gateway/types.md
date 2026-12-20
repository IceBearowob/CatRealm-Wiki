---
outline: [2, 3]
---

# 資料型別與模式進度

> [!WARNING] 草案狀態
> 本文件內容為**草案**。介面與協定尚未發布，定案前都可能修改。

以下型別皆位於 `cat.realm.gateway.api` 套件中，且皆為不可變的 Java `record` 或列舉（`enum`）。`record` 欄位以同名方法讀取（例如 `friend.name()`）；除非明確標註「可為 null」，否則皆不會是 `null`。

使用方式與入口介面請參閱 **[模組 API](/api/gateway/)**。

## 社交與屏蔽

### `Friend` {#friend}

| 欄位 | 型別 | 說明 |
| :--- | :--- | :--- |
| `uuid` | `UUID` | 玩家 UUID |
| `name` | `String` | 玩家名稱 |
| `nick` | `String`（可為 null） | 暱稱 |
| `note` | `String` | 備註，沒有時是空字串 |
| `tracking` | `boolean` | 追蹤中 |
| `banned` | `boolean` | 已被伺服器封鎖 |
| `doNotDisturb` | `boolean` | 朋友勿打擾；被封鎖時固定是 `false` |
| `online` | `boolean` | 是否在線上 |
| `lastOnline` | `Instant`（可為 null） | 最後上線時間；在線上時是 `null` |
| `since` | `Instant` | 成為朋友的時間 |

### `Shield` {#shield}

| 欄位 | 型別 | 說明 |
| :--- | :--- | :--- |
| `uuid` | `UUID` | 玩家 UUID |
| `name` | `String` | 玩家名稱 |
| `nick` | `String`（可為 null） | 暱稱 |
| `note` | `String` | 備註 |
| `since` | `Instant` | 加入屏蔽的時間 |

## 領地與權限

### `LandPos` {#landpos}

一塊領地為 **1024×1024 格**，高度不限；領地座標是方塊座標除以 `1024` 向下取整。

| 欄位 | 型別 | 說明 |
| :--- | :--- | :--- |
| `dimension` | `ResourceKey<Level>` | 維度 |
| `x` | `int` | 領地 X 座標 |
| `z` | `int` | 領地 Z 座標 |

輔助方法：

| 方法 | 說明 |
| :--- | :--- |
| `LandPos.of(dimension, blockPos)` | 由維度與方塊座標換算領地座標 |
| `minBlockX()` | 領地最小方塊 X 座標 |
| `minBlockZ()` | 領地最小方塊 Z 座標 |
| `maxBlockX()` | 領地最大方塊 X 座標 |
| `maxBlockZ()` | 領地最大方塊 Z 座標 |
| `contains(dimension, blockPos)` | 判斷指定維度與方塊座標是否位於此領地內 |

### `Land` {#land}

領地本身沒有名稱，名稱位於所屬的 [`LandGroup`](#landgroup) 上。

| 欄位 | 型別 | 說明 |
| :--- | :--- | :--- |
| `pos` | `LandPos` | 領地座標 |
| `group` | `int` | 領地群組編號 |
| `icon` | `Icon` | 圖示 |
| `note` | `String` | 備註 |
| `tracking` | `boolean` | 追蹤中 |
| `ready` | `boolean` | 準備完成，可以傳送 |
| `bindings` | `Map<ResourceKey<Level>, LandPos>` | 已綁定的領地，鍵是對方的維度 |
| `mobLimit` | `int` | 分離上限；沒有加購時是 `0` |
| `since` | `Instant` | 建立的時間 |

### `LandGroup` {#landgroup}

| 欄位 | 型別 | 說明 |
| :--- | :--- | :--- |
| `index` | `int` | 群組編號（`1`～`64`） |
| `name` | `String` | 自己取的名稱；沒有命名時是空字串，選單顯示「群組 編號」 |
| `configs` | `Set<LandConfig>` | 開著的配置 |
| `everyone` | `Set<LandLicense>` | 所有人預設的權限 |
| `members` | `List<LandMember>` | 成員清單（包含自己） |

### `LandMember` {#landmember}

| 欄位 | 型別 | 說明 |
| :--- | :--- | :--- |
| `uuid` | `UUID` | 玩家 UUID |
| `name` | `String` | 玩家名稱 |
| `nick` | `String`（可為 null） | 暱稱 |
| `licenses` | `Set<LandLicense>` | 該成員擁有的權限 |

### `LandConfig`（列舉） {#landconfig}

| 列舉值 | 說明 |
| :--- | :--- |
| `ISOLATED` | 隔離的空間 |
| `FIRE_TICK` | 火蔓延及自然熄滅 |
| `DO_INSOMNIA` | 夜魅在夜晚生成 |
| `MOB_SPAWNING` | 生物生成 |
| `MOB_BUILD` | 生物建造 |
| `MOB_DESTROY` | 生物破壞 |
| `DO_EXPLODES` | 爆炸 |
| `TRAMPLE_FARMLAND` | 踩踏耕地 |
| `DO_SNOWPACK` | 自然積雪 |

### `LandLicense`（列舉） {#landlicense}

| 列舉值 | 說明 |
| :--- | :--- |
| `ADMIN` | 管理員 |
| `BUILD` | 建造方塊 |
| `DESTROY` | 破壞方塊 |
| `CONTAINER` | 改變容器 |
| `USE` | 使用方塊 |
| `SPAWN` | 生成實體 |
| `DROP` | 丟出物品 |
| `ATTACK` | 攻擊非敵對實體 |
| `INTERACT` | 使用實體 |
| `PVP` | 玩家攻擊玩家 |
| `FLY` | 自由飛行 |
| `TELEPORT` | 傳送到此處 |
| `WAYPOINT` | 設置傳送點 |

## 信標、圖示與個人開關

### `Beacon` {#beacon}

| 欄位 | 型別 | 說明 |
| :--- | :--- | :--- |
| `name` | `String` | 名稱 |
| `dimension` | `ResourceKey<Level>` | 維度 |
| `pos` | `BlockPos` | 方塊座標 |
| `icon` | `Icon` | 圖示 |
| `label` | `Component`（可為 null） | 系統附加的說明，例如死亡位置 |
| `note` | `String` | 備註 |
| `tracking` | `boolean` | 追蹤中 |
| `since` | `Instant` | 加入的時間 |

### `Icon` {#icon}

| 欄位 | 型別 | 說明 |
| :--- | :--- | :--- |
| `item` | `Identifier` | 物品識別碼 |
| `model` | `Identifier`（可為 null） | 模型識別碼 |

輔助方法：`toStack()` 得到可以直接繪製的 `ItemStack`。

### `Toggle` {#toggle}

| 欄位 | 型別 | 說明 |
| :--- | :--- | :--- |
| `key` | `String` | 唯一的鍵 |
| `title` | `Component` | 顯示名稱 |
| `enabled` | `boolean` | 玩家自己的設定 |
| `defaultEnabled` | `boolean` | 預設值 |
| `suppressed` | `boolean` | 被目前的場地暫時停用，跟 `enabled` 無關 |

輔助方法：`active()` 為「開著而且沒被停用」。

## 房間與場地

### `Room` {#room}

| 欄位 | 型別 | 說明 |
| :--- | :--- | :--- |
| `owner` | `UUID` | 房主 |
| `capacity` | `int` | 人數上限 |
| `members` | `List<RoomMember>` | 成員清單 |
| `mode` | `String`（可為 null） | 沒有選模式時是 `null`；詳見[模式的鍵](#mode-keys) |
| `option` | `Component`（可為 null） | 選好的難度、場地或分流 |
| `queuedSince` | `Instant`（可為 null） | 開始列隊時間；沒有在列隊時是 `null` |

輔助方法：`isOwner(uuid)`、`isQueuing()`。

### `RoomMember` {#roommember}

| 欄位 | 型別 | 說明 |
| :--- | :--- | :--- |
| `uuid` | `UUID` | 玩家 UUID |
| `name` | `String` | 玩家名稱 |
| `nick` | `String`（可為 null） | 暱稱 |

### `Venue` {#venue}

| 欄位 | 型別 | 說明 |
| :--- | :--- | :--- |
| `mode` | `String` | 詳見[模式的鍵](#mode-keys) |
| `started` | `boolean` | `false` 是「場地等待啟動中」 |
| `progress` | `ModeProgress`（可為 null） | 還沒開始、這個模式沒有進度，或這個版本讀不懂；詳見[模式進度](#mode-progress) |

## 自訂內容與生物

### `CustomItem` {#customitem}

| 欄位 | 型別 | 說明 |
| :--- | :--- | :--- |
| `key` | `String` | 唯一的鍵 |
| `tab` | `String` | 原版創造模式頁籤 |
| `order` | `int` | 頁籤裡的順序 |
| `group` | `String`（可為 null） | 貓域的分組 |
| `stack` | `ItemStack` | 物品實例 |
| `variants` | `List<ItemStack>` | 只在創造模式搜尋裡出現的款式 |

### `CustomBlock` {#customblock}

| 欄位 | 型別 | 說明 |
| :--- | :--- | :--- |
| `key` | `String` | 唯一的鍵 |
| `state` | `BlockState` | 客戶端看到的原版方塊狀態 |
| `stack` | `ItemStack` | 代表該方塊的物品 |

> [!NOTE] `ItemStack` 複本與 `equals` 行為
> `ItemStack` 是可以修改的物件，因此 `stack()`、`variants()` 每次都回傳新的複本，建立時也存複本：修改拿到的物品不會影響其他人。`CustomItem`、`CustomBlock` 的 `equals` 比對的是內容（物品的種類、數量與元件）。

### `Emoji` {#emoji}

| 欄位 | 型別 | 說明 |
| :--- | :--- | :--- |
| `id` | `long` | Discord 編號 |
| `sticker` | `boolean` | 是否為貼圖（`false` 為表情符號） |
| `name` | `String` | 名稱 |
| `tags` | `String` | 相關表情標籤 |
| `message` | `URI` | 送進聊天室的網址 |
| `image` | `URI` | 靜態圖網址 |
| `animation` | `URI`（可為 null） | 動畫 GIF 網址 |

### `MobLook` {#moblook}

| 欄位 | 型別 | 說明 |
| :--- | :--- | :--- |
| `uuid` | `UUID` | 生物 UUID |
| `name` | `Component`（可為 null） | 生物名稱 |
| `health` | `float` | 目前血量 |
| `maxHealth` | `float` | 最大血量 |

## 模式的鍵 {#mode-keys}

`Room.mode()`、`Venue.mode()` 與底層協定的 `room.mode`、`venue.mode` 是下列其中一個鍵。之後會有新的模式，不認得的鍵請照字串處理，不要當成錯誤；需要顯示名稱的模組請自行照此表對照。

| 鍵 | 名稱 | 進度型別 |
| :--- | :--- | :--- |
| `boss_trial` | **[首領試煉](/mechanics/mode/boss-trial)** | `ModeProgress.Trial` |
| `infinite_labyrinth` | **[迷宮遠征](/mechanics/mode/infinite-labyrinth)** | `ModeProgress.Labyrinth` |
| `mini_games` | **[小遊戲場](/mechanics/mode/mini-games)** | `ModeProgress.Party` |
| `japanese_mahjong` | **[日本麻將](/mechanics/mode/japanese-mahjong)** | `ModeProgress.Mahjong` |
| `emergency_task` | **[緊急任務](/mechanics/mode/emergency-task)** | `ModeProgress.Emergency` |
| `happy_anniversary` | **[周年快樂](/mechanics/mode/happy-anniversary)** | `ModeProgress.Festival` |
| `merry_christmas` | **[聖誕快樂](/mechanics/mode/merry-christmas)** | `ModeProgress.Festival` |
| `leisure_parkour` | **[休閒跑酷](/mechanics/mode/leisure-parkour)** | `ModeProgress.Run` |
| `pvp_training` | **[對戰訓練](/mechanics/mode/pvp-training)** | `ModeProgress.Training` |
| `leisure_fishing` | **[悠閒釣魚](/mechanics/mode/leisure-fishing)** | 沒有 |
| `knowledge_guide` | **[知識指導](/mechanics/knowledge)** | 沒有 |
| `newbie_starter` | 新手初始化 | 沒有 |
| `rule_description` | 伺服器規則 | 沒有 |

## 模式進度（`ModeProgress`） {#mode-progress}

`Venue.progress()` 是下列其中一種型別；沒有列出的模式是 `null`。之後的版本可能增加種類，使用 `switch` 時請務必保留 `default`。

| 型別 | 對應模式 | 欄位 |
| :--- | :--- | :--- |
| `ModeProgress.Trial` | 首領試煉 `boss_trial` | `ModeStage stage`、`Instant endsAt`（可為 null）、`Component boss`、`Double health`、`Double maxHealth`（這三個不在戰鬥中時是 `null`）、`double dropRate`（`0`～`1`）、`Boolean cleared`（可為 null：還沒分出結果） |
| `ModeProgress.Labyrinth` | 迷宮遠征 `infinite_labyrinth` | `int floor` 第幾層、`Integer enemies` 剩餘敵人、`Integer totalEnemies` 敵人總數；後兩個在清完或換層時是 `null` |
| `ModeProgress.Party` | 小遊戲場 `mini_games` | `ModeStage stage`、`Instant endsAt`（可為 null）、`int round` 第幾局（從 `1` 開始；入場公布這一輪時是 `0`）、`int rounds`、`Integer players` 剩餘人數（可為 null：不在比賽中）、`boolean eliminated` 自己已出局 |
| `ModeProgress.Mahjong` | 日本麻將 `japanese_mahjong` | `Wind roundWind` 場風、`int hand` 第幾局（從 `1` 開始，畫面上「東 3 局」的 `3`）、`int honba` 本場、`int sticks` 供託、`int tilesLeft` 剩餘張數、`List<MahjongSeat> seats`（從自己開始，接著下家、對家、上家）。還沒開局時整個進度是 `null` |
| `ModeProgress.Emergency` | 緊急任務 `emergency_task` | `ModeStage stage`、`Instant endsAt`（可為 null）、`Double health`、`Double maxHealth`（還沒開始時是 `null`）、`Instant respawnAt`（可為 null：沒有在等待復活） |
| `ModeProgress.Festival` | 周年快樂 `happy_anniversary`、聖誕快樂 `merry_christmas` | `ModeStage stage`、`Instant endsAt`（可為 null） |
| `ModeProgress.Run` | 休閒跑酷 `leisure_parkour` | `Instant startedAt`（可為 null：還沒開始計時）、`UUID master` |
| `ModeProgress.Training` | 對戰訓練 `pvp_training` | `int channel`、`int players`、`int capacity`、`Component map`（可為 null）、`Component team`（可為 null）、`boolean spectating` |

### `ModeStage`（列舉）

| 列舉值 | 說明 |
| :--- | :--- |
| `PREPARE` | 開始前 |
| `RUNNING` | 進行中 |
| `FINAL` | 最後階段（例如驟死） |
| `BREAK` | 兩局之間 |
| `ENDING` | 等待解散 |

### `ModeProgress.MahjongSeat` 與 `Wind`

`ModeProgress.MahjongSeat` 欄位：

| 欄位 | 型別 | 說明 |
| :--- | :--- | :--- |
| `wind` | `Wind` | 風位（`EAST` 是莊家） |
| `score` | `int` | 分數 |
| `riichi` | `boolean` | 是否立直 |
| `self` | `boolean` | 是否為自己 |
| `uuid` | `UUID`（可為 null） | 玩家 UUID（電腦是 `null`） |
| `name` | `String`（可為 null） | 玩家名稱（電腦是 `null`） |

`Wind`（列舉）：`EAST`、`SOUTH`、`WEST`、`NORTH`。
