---
outline: [2, 3]
---

# 底層通訊協定

> [!WARNING] 草案狀態
> 本文件內容為**草案**。介面與協定尚未發布，定案前都可能修改。

> [!TIP] 使用現成模組不需閱讀本頁
> 如果你透過 Fabric 模組使用 `CatrealmGateway`，不需要自行處理封包與協定，請直接參閱 **[模組 API](/api/gateway/)**。本頁僅供需要自行接收與解讀封包的開發者參考。

## 通道

- 通道名稱為 `catrealm:api`，只在遊玩階段使用。
- 客戶端要先用 Minecraft 標準的方式登記支援這個通道（`minecraft:register`，模組載入器會自動處理），伺服器才會開始送。沒有登記就什麼都不會收到。
- 伺服器主動推送。客戶端只能送[請求](#requests)列出的兩種，其他一律忽略。

## 封包格式

兩個方向都一樣，數字是大端序（Big-Endian）：

```text
byte    format    固定是 1
byte    flags     位元 0：內容以 gzip 壓縮；其他位元保留，忽略
int     message   訊息編號，同一則訊息的每一段相同
short   index     第幾段，從 0 開始
short   count     總共幾段，1～64
byte[]  body      這一段的內容，到封包結尾
```

- 把同一則訊息各段的 `body` 照 `index` 接起來，有壓縮就解開，得到 UTF-8 的 JSON 物件。
- 每一段的 `body` 最多 `262,144` 位元組；解開後的 JSON 最多 `16 MiB`。超過就丟掉整則訊息。
- 同一則訊息的分段連續送出，不會穿插別的訊息。上一則還沒收完就出現新的編號時，丟掉上一則。
- `format` 不是 `1` 時忽略整個封包。

## 訊息格式與生命週期

伺服器送來的 JSON 都有這些共同欄位：

| 欄位 | 型別 | 說明 |
| :--- | :--- | :--- |
| `seq` | 整數 | 這次連線的第幾則訊息，從 `1` 開始，每則加 `1` |
| `type` | 字串 | 訊息種類 |
| `section` | 字串 | 類別名稱，跟類別有關的訊息才有 |
| `id` | 整數 | 回應請求時才有，等於請求的 `id` |

訊息種類（`type`）：

| `type` | 其他欄位 | 意思 |
| :--- | :--- | :--- |
| `hello` | `data` | 第一則訊息，收到時清空所有資料 |
| `snapshot` | `section`、`data`、`capacity`（有容量的類別才有） | 整個類別的完整資料，取代原本的 |
| `ready` | 無 | 自動送的類別都送完了 |
| `added` | `section`、`data` | 清單多了一筆 |
| `updated` | `section`、`data`、`key`（清單才有） | 清單的一筆或單一資料換成新的內容；`key` 是變動前的鍵 |
| `removed` | `section`、`key` | 清單少了一筆 |
| `capacity` | `section`、`capacity` | 容量改變 |
| `mob` | `id`、`data` | 查詢生物的回應，見[請求](#requests) |

訊息的生命週期依序為 `hello` → 每個自動類別各一則 `snapshot` → `ready` → 之後的變動。在 `ready` 之前也可能出現已經送過的類別的變動。

`seq` 跳號代表有訊息沒有解讀成功：請用請求重新要已經載入的類別。離上次要不到 30 秒時，等滿了再要，不要放棄。

### `hello`

```json
{
  "seq": 1,
  "type": "hello",
  "data": {
    "protocol": 1,
    "server": "catrealm",
    "player": "0f3a6f0e-6a53-4d0e-9a51-2f6f7c1f2a10",
    "sections": ["friends", "shields", "lands", "land_groups", "beacons", "configs", "assists", "room", "venue"],
    "requestable": ["items", "blocks", "emojis"],
    "queries": ["mob"]
  }
}
```

| 欄位 | 說明 |
| :--- | :--- |
| `sections` | 會自動送來的類別。 |
| `requestable` | 要請求才會送的類別。請求過一次之後，這次連線裡內容有變動時會再送一則完整的 `snapshot`（沒有 `id`），不送 `added`、`updated`、`removed`。 |
| `queries` | 伺服器能回答的[請求](#requests)種類，現在只有 `mob`。沒有這個欄位時當成空的；沒有列出的查詢不要送。 |

`sections` 與 `requestable` 兩邊都沒有列出的類別，代表伺服器目前沒有提供。

### 變動

```json
{"seq": 12, "type": "added", "section": "friends", "data": {"uuid": "5d2c1b7e-0c1f-4b52-8f0a-90a3c1de7b44", "name": "Steve", "nick": null, "note": "", "tracking": false, "banned": false, "doNotDisturb": false, "online": true, "lastOnline": null, "since": 1797440400000}}
```

```json
{"seq": 13, "type": "removed", "section": "friends", "key": "5d2c1b7e-0c1f-4b52-8f0a-90a3c1de7b44"}
```

- 變動送的一定是完整的一筆，不是只有改變的欄位。
- 還沒收到某個類別的 `snapshot` 之前，忽略它的變動。
- `added` 的鍵已經存在時，當成更新；`updated` 的 `key` 不存在時，當成新增；`removed` 的 `key` 不存在時，忽略。
- `venue` 變化很快（例如首領血量），伺服器會合併，大約每 0.5 秒最多送一次；被延遲時（例如玩家正在傳送），兩則的間隔可能更短。倒數不會因為時間經過而重送。

## 共同資料格式

| 種類 | 格式 |
| :--- | :--- |
| 時間點 | 整數，Unix 時間的毫秒 |
| 相對時間 | `remaining`、`elapsed`、`queued`、`respawn` 為整數毫秒：送出當下還剩多久、已經過了多久。收到後用自己的時鐘換算 |
| UUID | 小寫、有連字號的字串 |
| 文字 | Minecraft 的文字元件 JSON（字串或物件），可能是翻譯鍵，由客戶端翻譯。伺服器自己的翻譯鍵在伺服器資源包裡，沒有套用資源包時會顯示鍵名 |
| 維度 | `minecraft:overworld`、`minecraft:the_nether`、`minecraft:the_end` |
| 圖示 | `{"item": "minecraft:clock", "model": "minecraft:menu/beacon/death"}`，`model` 可為 `null` |
| 物品 | Base64 字串。解開是未壓縮的 NBT（`NbtIo.read(DataInput)` 的格式），移除 `DataVersion` 後用 `ItemStack.CODEC` 解讀 |

「可為 null」的欄位沒有值時會明確寫 `null`，不會省略。某個欄位缺少或不合理時：清單裡略過那一筆；`room`、`venue` 裡可為 null 的欄位當成 `null`，`progress` 必填的欄位壞了就整個 `progress` 當成 `null`。不要因為一筆壞資料丟掉整個類別。收到不認得的欄位、類別、訊息種類或列舉名稱時忽略它，不要當成錯誤。

## 各類別 JSON 欄位

### `friends`（清單，鍵是 `uuid`，有容量）

| 欄位 | 型別 | 說明 |
| :--- | :--- | :--- |
| `uuid` | UUID | 玩家 |
| `name` | 字串 | 玩家名稱 |
| `nick` | 字串，可為 null | 生效中的暱稱 |
| `note` | 字串 | 備註 |
| `tracking` | 布林 | 追蹤中 |
| `banned` | 布林 | 已被伺服器封鎖 |
| `doNotDisturb` | 布林 | 開啟朋友勿打擾；`banned` 為 `true` 時固定是 `false` |
| `online` | 布林 | 是否在線上 |
| `lastOnline` | 時間點，可為 null | 最後上線；在線上時是 `null` |
| `since` | 時間點 | 成為朋友的時間 |

### `shields`（清單，鍵是 `uuid`，有容量）

| 欄位 | 型別 | 說明 |
| :--- | :--- | :--- |
| `uuid` | UUID | 玩家 |
| `name` | 字串 | 玩家名稱 |
| `nick` | 字串，可為 null | 生效中的暱稱 |
| `note` | 字串 | 備註 |
| `since` | 時間點 | 加入屏蔽的時間 |

### `lands`（清單，鍵是 `{"dimension", "x", "z"}`）

| 欄位 | 型別 | 說明 |
| :--- | :--- | :--- |
| `dimension` | 維度 | 維度 |
| `x`、`z` | 整數 | 領地座標，一塊 1024×1024 格 |
| `group` | 整數 | 領地群組編號，從 `1` 開始 |
| `icon` | 圖示 | 圖示 |
| `note` | 字串 | 備註 |
| `tracking` | 布林 | 追蹤中 |
| `ready` | 布林 | 準備完成，可以傳送；`false` 是準備中 |
| `bindings` | 物件陣列 | 已綁定的領地，每個是 `{"dimension", "x", "z"}`，每個維度最多一塊，順序沒有意義 |
| `mobLimit` | 整數 | 每個區塊的生物上限（分離上限）；沒有加購時是 `0` |
| `since` | 時間點 | 建立的時間 |

```json
{"seq": 20, "type": "removed", "section": "lands", "key": {"dimension": "minecraft:overworld", "x": -3, "z": 12}}
```

### `land_groups`（清單，鍵是 `index`）

| 欄位 | 型別 | 說明 |
| :--- | :--- | :--- |
| `index` | 整數 | 編號，`1`～`64` |
| `name` | 字串 | 自己取的名稱，最長 32 字；沒有命名時是空字串 |
| `configs` | 字串陣列 | 開著的配置：`isolated`、`fire_tick`、`do_insomnia`、`mob_spawning`、`mob_build`、`mob_destroy`、`do_explodes`、`trample_farmland`、`do_snowpack` |
| `everyone` | 字串陣列 | 所有人預設的權限，名稱同下 |
| `members` | 物件陣列 | 每位是 `{"uuid", "name", "nick", "licenses"}`，`licenses` 是權限的字串陣列。擁有者自己也在裡面 |

權限名稱：`admin`、`build`、`destroy`、`container`、`use`、`spawn`、`drop`、`attack`、`interact`、`pvp`、`fly`、`teleport`、`waypoint`。`everyone` 不會有 `admin`。

### `beacons`（清單，鍵是 `name`，有容量）

| 欄位 | 型別 | 說明 |
| :--- | :--- | :--- |
| `name` | 字串 | 名稱，最長 60 字 |
| `dimension` | 維度 | 維度 |
| `x`、`y`、`z` | 整數 | 方塊座標 |
| `icon` | 圖示 | 圖示 |
| `label` | 文字，可為 null | 系統附加的說明 |
| `note` | 字串 | 備註 |
| `tracking` | 布林 | 追蹤中 |
| `since` | 時間點 | 加入的時間 |

改名是一則 `updated`：`key` 是舊名稱，`data.name` 是新名稱。

### `configs`、`assists`（清單，鍵是 `key`）

| 欄位 | 型別 | 說明 |
| :--- | :--- | :--- |
| `key` | 字串 | 唯一的鍵，也是 `/config`、`/buff` 的參數 |
| `title` | 文字 | 顯示的名稱 |
| `enabled` | 布林 | 玩家自己的設定 |
| `defaultEnabled` | 布林 | 預設值 |
| `suppressed` | 布林 | 被目前的場地暫時停用，跟 `enabled` 無關：本來就關著時也可能是 `true`；`configs` 固定是 `false` |

### `room`（單一資料）

| 欄位 | 型別 | 說明 |
| :--- | :--- | :--- |
| `owner` | UUID | 房主 |
| `capacity` | 整數 | 人數上限 |
| `members` | 物件陣列 | 照加入的順序，每位是 `{"uuid", "name", "nick"}` |
| `mode` | 字串，可為 null | 目前選的模式的鍵（**[模式的鍵](/api/gateway/types#mode-keys)**）；沒有選時是 `null` |
| `option` | 文字，可為 null | 選好的難度、場地或分流 |
| `queued` | 整數，可為 null | 已經列隊多久（毫秒）；沒有在列隊時是 `null` |

```json
{
  "seq": 30,
  "type": "updated",
  "section": "room",
  "data": {
    "owner": "0f3a6f0e-6a53-4d0e-9a51-2f6f7c1f2a10",
    "capacity": 4,
    "members": [{"uuid": "0f3a6f0e-6a53-4d0e-9a51-2f6f7c1f2a10", "name": "Alex", "nick": null}],
    "mode": "boss_trial",
    "option": null,
    "queued": 1500
  }
}
```

### `venue`（單一資料，不在場地裡時 `data` 是 `null`）

| 欄位 | 型別 | 說明 |
| :--- | :--- | :--- |
| `mode` | 字串 | 正在玩的模式的鍵（**[模式的鍵](/api/gateway/types#mode-keys)**） |
| `started` | 布林 | `false` 是「場地等待啟動中」 |
| `progress` | 物件，可為 null | 模式進度，欄位依 `type` 不同 |

`progress.type` 與其他欄位：

| `progress.type` | 模式 | 其他欄位 |
| :--- | :--- | :--- |
| `trial` | `boss_trial` | `stage`、`remaining` 可為 null、`boss` 文字可為 null、`health` 與 `maxHealth` 小數可為 null、`dropRate` `0`～`1` 的小數、`cleared` 布林可為 null |
| `labyrinth` | `infinite_labyrinth` | `floor` 整數、`enemies` 與 `totalEnemies` 整數可為 null |
| `party` | `mini_games` | `stage`、`remaining` 可為 null、`round`（從 `1` 開始；入場公布這一輪時是 `0`）與 `rounds` 整數、`players` 整數可為 null、`eliminated` 布林 |
| `mahjong` | `japanese_mahjong` | `roundWind` 風位、`hand`（從 `1` 開始）、`honba`、`sticks`、`tilesLeft` 整數、`seats` 物件陣列（從自己開始，接著下家、對家、上家），每家是 `{"wind", "score", "riichi", "self", "uuid", "name"}`，電腦的 `uuid` 與 `name` 是 `null` |
| `emergency` | `emergency_task` | `stage`、`remaining` 可為 null、`health` 與 `maxHealth` 小數可為 null、`respawn` 還有多久復活（可為 null） |
| `festival` | `happy_anniversary`、`merry_christmas` | `stage`、`remaining` 可為 null |
| `run` | `leisure_parkour` | `elapsed` 可為 null、`master` UUID |
| `training` | `pvp_training` | `channel`、`players`、`capacity` 整數、`map` 與 `team` 文字可為 null、`spectating` 布林 |

其中 `stage` 欄位的值為 `prepare`、`running`、`final`、`break`、`ending`；風位欄位的值為 `east`、`south`、`west`、`north`。

```json
{"seq": 41, "type": "updated", "section": "venue", "data": {"mode": "infinite_labyrinth", "started": true, "progress": {"type": "labyrinth", "floor": 12, "enemies": 7, "totalEnemies": 20}}}
```

### `items`、`blocks`、`emojis` 共用規則（要請求）

- 這三個類別只會送出完整的 `snapshot`（回應請求時帶 `id`，之後內容改變時再送的沒有 `id`），收到時整個取代原本的資料。
- 清單可能很大（幾千筆，壓縮前幾 MiB），請不要在畫面執行緒解讀。
- 筆數上限為 `items`、`blocks` 各 `16,384` 筆，`emojis` `8,192` 筆，`variants` 每個物品 `64` 個，超過的部分略過。
- 壞掉的一筆（物品、方塊狀態、網址不合規範，或缺欄位）略過那一筆；`variants` 裡壞的一個只略過那一個。

### `items`（清單，鍵是 `key`，要請求）

| 欄位 | 型別 | 說明 |
| :--- | :--- | :--- |
| `key` | 字串 | 唯一的鍵 |
| `tab` | 字串 | 原版創造模式頁籤：`building_blocks`、`colored_blocks`、`natural_blocks`、`functional_blocks`、`redstone_blocks`、`tools_and_utilities`、`combat`、`food_and_drinks`、`ingredients`、`spawn_eggs`、`op_blocks` |
| `order` | 整數 | 頁籤裡的順序，小的在前 |
| `group` | 字串，可為 null | 貓域的分組：`season_weapons`、`decorations`、`relics`、`plushes`、`mode_items`、`mechanisms`、`furniture`、`magic`、`seafood` |
| `item` | 物品 | 物品 Base64 NBT |
| `variants` | 物品陣列 | 只在創造模式搜尋裡出現的款式；沒有時是空陣列 |

```json
{"seq": 50, "type": "snapshot", "section": "items", "id": 1, "data": [{"key": "plush_cat", "tab": "combat", "order": 10, "group": "plushes", "item": "CgAACgAKY29tcG9uZW50cwgAFG1pbmVjcmFmdDppdGVtX21vZGVsABJjYXRyZWFsbTpwbHVzaF9jYXQAAwAFY291bnQAAAABCAACaWQAD21pbmVjcmFmdDpwYXBlcgMAC0RhdGFWZXJzaW9uAAAUEAA=", "variants": ["CgAACgAKY29tcG9uZW50cwgAFG1pbmVjcmFmdDppdGVtX21vZGVsABZjYXRyZWFsbTpwbHVzaF9jYXRfYmlnAAMABWNvdW50AAAAAQgAAmlkAA9taW5lY3JhZnQ6cGFwZXIDAAtEYXRhVmVyc2lvbgAAFBAA"]}]}
```

### `blocks`（清單，鍵是 `key`，要請求）

| 欄位 | 型別 | 說明 |
| :--- | :--- | :--- |
| `key` | 字串 | 唯一的鍵 |
| `state` | 字串 | 客戶端看到的方塊狀態，例如 `minecraft:red_mushroom_block[down=false,east=false,north=false,south=false,up=false,west=false]` |
| `item` | 物品 | 代表它的物品 |

```json
{"seq": 51, "type": "snapshot", "section": "blocks", "data": [{"key": "lantern", "state": "minecraft:red_mushroom_block[down=false,east=false,north=false,south=false,up=false,west=false]", "item": "CgAACgAKY29tcG9uZW50cwgAFG1pbmVjcmFmdDppdGVtX21vZGVsABBjYXRyZWFsbTpsYW50ZXJuAAMABWNvdW50AAAAAQgAAmlkABxtaW5lY3JhZnQ6cmVkX211c2hyb29tX2Jsb2NrAwALRGF0YVZlcnNpb24AABQQAA=="}]}
```

`state` 使用 Minecraft 指令的方塊狀態語法（`BlockStateParser`），不能有標籤（`#`）或多餘的文字。

### `emojis`（清單，鍵是 `id`，要請求）

| 欄位 | 型別 | 說明 |
| :--- | :--- | :--- |
| `id` | 字串 | Discord 的編號。是字串，因為超過 JSON 數字的精確範圍 |
| `sticker` | 布林 | 是貼圖；`false` 是表情符號 |
| `name` | 字串 | 名稱 |
| `tags` | 字串 | 貼圖的相關表情，空白分隔；表情符號是空字串 |
| `message` | 字串 | 送進聊天室的網址，最多 256 字，不含空白 |
| `image` | 字串 | 靜態圖的網址，PNG 或 GIF |
| `animation` | 字串，可為 null | GIF 的網址 |

網址必須是 `https`，主機必須是 `cdn.discordapp.com` 或 `media.discordapp.net`，不能有帳號（`user@`）與埠（`:443`）。`message`、`image` 不符合時略過那一筆；`animation` 不符合時只有它當成 `null`。`id` 必須是 1～19 位數字、在 `long` 的範圍內；`name` 不能是空白。

```json
{"seq": 52, "type": "snapshot", "section": "emojis", "data": [{"id": "1344341008397107311", "sticker": false, "name": "cat_wave", "tags": "", "message": "https://cdn.discordapp.com/emojis/1344341008397107311.webp?size=48&name=cat_wave", "image": "https://cdn.discordapp.com/emojis/1344341008397107311.png", "animation": "https://cdn.discordapp.com/emojis/1344341008397107311.gif"}, {"id": "1372931209462255687", "sticker": true, "name": "貓咪敬禮", "tags": "😺 🫡", "message": "https://media.discordapp.net/stickers/1372931209462255687.png?size=160", "image": "https://media.discordapp.net/stickers/1372931209462255687.png", "animation": null}]}
```

## 請求 {#requests}

客戶端送給伺服器的 JSON，只有這兩種：

```json
{"id": 1, "type": "snapshot", "section": "items"}
```

```json
{"id": 2, "type": "mob", "entity": "c7d7c0a2-5c0b-4f5e-8a66-0c9f0d5b1c33"}
```

| `type` | 回應 | 上限 |
| :--- | :--- | :--- |
| `snapshot` | `hello` 的 `sections` 或 `requestable` 列出的類別都可以要。回應是那個類別的 `snapshot`，帶 `id` | 同一個類別每 30 秒 1 次，合計每分鐘 20 次 |
| `mob` | `mob`，`data` 是 `{"uuid", "name", "health", "maxHealth"}`，`name` 是文字，可為 `null`；不是自訂生物或自己看不到它時 `data` 是 `null` | 每秒 40 次 |

### `mob` 查詢補充說明

`mob` 只有 `hello` 的 `queries` 列出 `mob` 時才能送。`entity` 是客戶端上那個實體的 UUID；`data.uuid` 是生物的 UUID，查的是身體的一部分時是它所屬的整體。`health`、`maxHealth` 是 `0` 以上的小數，`maxHealth` 可能超過 `1024`。

```json
{"seq": 53, "type": "mob", "id": 2, "data": {"uuid": "c7d7c0a2-5c0b-4f5e-8a66-0c9f0d5b1c33", "name": {"text": "雪怪", "color": "aqua"}, "health": 12.5, "maxHealth": 2048.0}}
```

```json
{"seq": 54, "type": "mob", "id": 3, "data": null}
```

### 請求通用規則

- `id` 由客戶端自己編，`1`～`2,147,483,647`，同一次連線不重複。
- `CatrealmGateway` 模組對請求的處理方式為同一個實體半秒內只問一次，超過每秒 40 個的排隊等到有空檔再送；從呼叫時起 5 秒沒有回應算逾時（之後才到的回應忽略），回應的 `data` 不合規範時當成沒有收到。
- 封包只能有一段、不壓縮，JSON 最多 `1,024` 位元組。
- 超過上限、格式不對或不認得的請求，伺服器直接忽略，**不會回應**，也不會中斷連線。請自己設定等待的時限。
- 請求只能讀資料，沒有任何請求可以改變伺服器上的東西。

## 相容性

- 新的欄位、類別、訊息種類、模式的鍵、模式進度與列舉名稱可能隨時增加，這些不算不相容，不認得的忽略即可。
- 移除、改名或改變意思時，會換成新的通道名稱，舊的通道並行一段時間。`hello` 的 `protocol` 只供記錄。
