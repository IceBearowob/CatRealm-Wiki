---
aside: false
pageClass: commands-page
---

# /room config infinite_labyrinth

本頁收錄 [`/room config`](/commands/room-config) 中 [**迷宮遠征**](/mechanics/mode/infinite-labyrinth)（`infinite_labyrinth`）的全部 **31 個** 管理員（OP）專用子指令，以及 `creature` 全部 **24 種奇幻生物** 與 `mob` 全部 **43 種迷宮怪物** 的代碼與遊戲內顯示名稱對照表。

> [!WARNING] 管理員專用指令
> `/room config infinite_labyrinth` 下全部子指令皆僅限管理員（OP）執行，一般玩家無法使用。資料仍會調整，遊戲內容有可能變動。

<div class="cmd-top-toc">
  <div class="cmd-top-toc-title">本頁目錄</div>
  <div class="cmd-top-toc-links">
    <a href="#subcommands">31 個管理員子指令</a>
    <a href="#creatures">奇幻生物代碼</a>
    <a href="#mobs">迷宮怪物代碼</a>
  </div>
</div>

## 31 個管理員子指令 {#subcommands}

| 語法 | 參數選項與說明 |
| :--- | :--- |
| `/room config infinite_labyrinth autoplay <模式> [<數字>]` | 自動遊玩測試：`beginner`、`mainstream`、`endgame`（可接數字參數），或 `stop` 停止 |
| `/room config infinite_labyrinth blocks give` | 取得迷宮方塊相關測試道具 |
| `/room config infinite_labyrinth bottle <數字>` | 取得捕捉瓶 |
| `/room config infinite_labyrinth clear` | 清除當前迷宮測試狀態或場上目標 |
| `/room config infinite_labyrinth creature <生物> [shiny]` | 生成或測試指定奇幻生物（全部 24 種見下方 [奇幻生物代碼](#creatures)，後方可加 `shiny` 指定異色） |
| `/room config infinite_labyrinth director` | 效果未知 |
| `/room config infinite_labyrinth elite` | 播放音效 |
| `/room config infinite_labyrinth exit` | 離開迷宮遠征（可用於強制其他玩家退出） |
| `/room config infinite_labyrinth extra <類型>` | 可以傳送到迷宮物件的位置：`cursed`、`fountain`（泉水）、`mimic`（寶箱怪）、`pot`（罐子）、`remains`（遺骸） |
| `/room config infinite_labyrinth goto <位置>` | 傳送至迷宮指定區域：`boss`、`chest`、`corridor`、`extraction`、`monster`、`shaft`、`start`、`trap` |
| `/room config infinite_labyrinth kill` | 擊殺當前場內目標／怪物 |
| `/room config infinite_labyrinth level <層數>` | 指定或切換迷宮樓層（接數字參數） |
| `/room config infinite_labyrinth loot` | 獲得一星餘燼短杖和火焰魔力水晶（100/100） |
| `/room config infinite_labyrinth magic` | 獲得三星餘燼短杖和火焰魔力水晶（20/100） |
| `/room config infinite_labyrinth mimic <稀有度>` | 生成或測試指定稀有度寶箱怪：`common`、`rare`、`legendary`、`mythic` |
| `/room config infinite_labyrinth mob <怪物> [<數量>]` | 生成指定迷宮怪物並可接數量（全部 43 種見下方 [迷宮怪物代碼](#mobs)） |
| `/room config infinite_labyrinth mobblocks` | 生成怪物會產生的方塊 |
| `/room config infinite_labyrinth open` | 效果未知 |
| `/room config infinite_labyrinth pack` | 效果未知 |
| `/room config infinite_labyrinth pad <home\|next>` | 傳送到傳送陣所在位置：`home`（撤離陣）、`next`（攀爬傳送陣） |
| `/room config infinite_labyrinth pit` | 效果未知 |
| `/room config infinite_labyrinth pool` | 生成熔岩池 |
| `/room config infinite_labyrinth showcase` | 一個包含迷宮大多道具的箱子 |
| `/room config infinite_labyrinth stage <層數>` | 指定或切換迷宮樓層（接數字參數） |
| `/room config infinite_labyrinth start` | 啟動迷宮流程 |
| `/room config infinite_labyrinth test <0～4>` | 測試用，指定模擬玩家數量進入模式（`0～4`） |
| `/room config infinite_labyrinth trap <類型>` | 測試指定陷阱類型：`arrows`、`darkness`、`flames`、`gas`、`laser`、`magma` |
| `/room config infinite_labyrinth trapcrack <0～9>` | 效果未知 |
| `/room config infinite_labyrinth trapstep` | 效果未知 |
| `/room config infinite_labyrinth walk <數字>` | 迷宮行走／路徑測試（接數字參數） |
| `/room config infinite_labyrinth wall` | 生成包圍自己的鵝卵石牆 |

## 奇幻生物代碼（`creature`） {#creatures}

後方皆可選填 `shiny` 指定異色版本（例：`/room config infinite_labyrinth creature crystal_cat shiny`）：

| 代碼 | 遊戲內顯示名稱 | 異色顯示名稱（加 `shiny`） | 出沒區域 |
| :--- | :--- | :--- | :--- |
| `ancient_snifflet` | 遠古小嗅探獸 | 異色遠古小嗅探獸 | 無光之境（第 31～35 層） |
| `ash_rabbit` | 灰燼兔 | 異色灰燼兔 | 藏書迷廊（第 1～5 層） |
| `copper_armadillo` | 銅鏽犰狳 | 異色銅鏽犰狳 | 齒輪機關（第 11～15 層） |
| `cozy_strider` | 暖爐熾足獸 | 異色暖爐熾足獸 | 熔爐深處（第 21～25 層） |
| `crystal_cat` | 水晶貓 | 異色水晶貓 | 藏書迷廊（第 1～5 層） |
| `dream_panda` | 夢遊貓熊 | 異色夢遊貓熊 | 無光之境（第 31～35 層） |
| `echo_bat` | 迴響蝠 | 異色迴響蝠 | 迴響墓穴（第 16～20 層） |
| `ember_rabbit` | 餘燼兔 | 異色餘燼兔 | 熔爐深處（第 21～25 層） |
| `flamewing_parrot` | 火羽鸚鵡 | 異色火羽鸚鵡 | 熔爐深處（第 21～25 層） |
| `gem_frog` | 寶石蛙 | 異色寶石蛙 | 齒輪機關（第 11～15 層） |
| `goldvein_rabbit` | 金脈兔 | 異色金脈兔 | 齒輪機關（第 11～15 層） |
| `hush_allay` | 靜默悅靈 | 異色靜默悅靈 | 迴響墓穴（第 16～20 層） |
| `lantern_bat` | 燈籠蝠 | 異色燈籠蝠 | 藏書迷廊（第 1～5 層） |
| `leafwing_parrot` | 葉羽鸚鵡 | 異色葉羽鸚鵡 | 根脈洞窟（第 6～10 層） |
| `lichen_fox` | 螢蘚狐 | 異色螢蘚狐 | 齒輪機關（第 11～15 層） |
| `moss_frog` | 苔光蛙 | 異色苔光蛙 | 根脈洞窟（第 6～10 層） |
| `mushling_calf` | 菇菇小牛 | 異色菇菇小牛 | 根脈洞窟（第 6～10 層） |
| `pebble_armadillo` | 碎石犰狳 | 異色碎石犰狳 | 藏書迷廊（第 1～5 層） |
| `ruin_cat` | 遺跡貓 | 異色遺跡貓 | 根脈洞窟（第 6～10 層） |
| `sculk_frog` | 伏聆蛙 | 異色伏聆蛙 | 迴響墓穴（第 16～20 層） |
| `shade_cat` | 影子貓 | 異色影子貓 | 無光之境（第 31～35 層） |
| `stardust_fox` | 星塵狐 | 異色星塵狐 | 星海迴廊（第 26～30 層） |
| `tiny_happy_ghast` | 迷你快樂幽靈 | 異色迷你快樂幽靈 | 星海迴廊（第 26～30 層） |
| `void_allay` | 虛空悅靈 | 異色虛空悅靈 | 星海迴廊（第 26～30 層） |

## 迷宮怪物代碼（`mob`） {#mobs}

後方可選填生成數量（例：`/room config infinite_labyrinth mob bookmite 3`）：

| 代碼 | 遊戲內顯示名稱 | 類型 | 出沒區域與樓層 |
| :--- | :--- | :--- | :--- |
| `anvilbeast` | 鐵砧獸 | 一般怪物 | 熔爐深處（第 21～24 層） |
| `bellhunter` | 骨鈴獵手 | 一般怪物 | 迴響墓穴（第 16～19 層） |
| `binder` | 裝訂匠 | 一般怪物 | 藏書迷廊（第 1～4 層） |
| `blindbeast` | 聽聲盲獸 | 一般怪物 | 迴響墓穴（第 16～19 層） |
| `bookmite` | 書蠹 | 一般怪物 | 藏書迷廊（第 1～4 層） |
| `chainbearer` | 鍊棺人 | 一般怪物 | 迴響墓穴（第 16～19 層） |
| `clockdriller` | 發條鑽頭工 | 一般怪物 | 齒輪機關（第 11～14 層） |
| `cryptpriest` | 墓穴主祭 | Boss | 迴響墓穴（第 20 層） |
| `curator` | 典藏館長 | Boss | 藏書迷廊（第 5 層） |
| `echowraith` | 迴聲幽魂 | 一般怪物 | 迴響墓穴（第 16～19 層） |
| `eclipseserpent` | 環蝕蛇 | 一般怪物 | 星海迴廊（第 26～29 層） |
| `emberacolyte` | 火種侍者 | 一般怪物 | 熔爐深處（第 21～24 層） |
| `faceless` | 無面者 | 一般怪物 | 無光之境（第 31～34 層） |
| `forgemaster` | 熔爐巨匠 | Boss | 熔爐深處（第 25 層） |
| `frostkeeper` | 霜骨守墓人 | 一般怪物 | 迴響墓穴（第 16～19 層） |
| `fusebeetle` | 引信甲蟲 | 一般怪物 | 齒輪機關（第 11～14 層） |
| `gearbow` | 齒輪弩手 | 一般怪物 | 齒輪機關（第 11～14 層） |
| `lamplighter` | 提燈館員 | 一般怪物 | 藏書迷廊（第 1～4 層） |
| `lightlessking` | 無光君主 | Boss | 無光之境（第 35 層） |
| `lightmoth` | 噬光蛾 | 一般怪物 | 無光之境（第 31～34 層） |
| `lurker` | 盲眼潛伏者 | 一般怪物 | 無光之境（第 31～34 層） |
| `mimic` | 寶箱怪 | 寶箱怪 | 全區出口（普通層出口（25% 機率）） |
| `mossbeetle` | 苔甲蟲 | 一般怪物 | 根脈洞窟（第 6～9 層） |
| `pagecrane` | 飛頁 | 一般怪物 | 藏書迷廊（第 1～4 層） |
| `repairbot` | 修繕機 | 一般怪物 | 齒輪機關（第 11～14 層） |
| `resonantpylon` | 共鳴晶柱 | 一般怪物 | 星海迴廊（第 26～29 層） |
| `rootcentipede` | 根蜈蚣 | 一般怪物 | 根脈洞窟（第 6～9 層） |
| `rootdigger` | 根鬚掘者 | 一般怪物 | 根脈洞窟（第 6～9 層） |
| `rootguardian` | 古根守衛 | Boss | 根脈洞窟（第 10 層） |
| `sentinel` | 巡邏哨兵 | 一般怪物 | 齒輪機關（第 11～14 層） |
| `shackler` | 影縛者 | 一般怪物 | 無光之境（第 31～34 層） |
| `shade` | 影行者 | 一般怪物 | 無光之境（第 31～34 層） |
| `shieldguard` | 鑄鐵盾衛 | 一般怪物 | 熔爐深處（第 21～24 層） |
| `skywarden` | 天穹守望者 | Boss | 星海迴廊（第 30 層） |
| `slageel` | 渣鰻 | 一般怪物 | 熔爐深處（第 21～24 層） |
| `slagimp` | 熔渣小鬼 | 一般怪物 | 熔爐深處（第 21～24 層） |
| `sporeling` | 孢子菇人 | 一般怪物 | 根脈洞窟（第 6～9 層） |
| `sporemother` | 孢蕈母 | 一般怪物 | 根脈洞窟（第 6～9 層） |
| `stardust` | 星屑精 | 一般怪物 | 星海迴廊（第 26～29 層） |
| `starseer` | 星位術士 | 一般怪物 | 星海迴廊（第 26～29 層） |
| `steamcolossus` | 蒸汽巨像 | Boss | 齒輪機關（第 15 層） |
| `voidweaver` | 虛空織者 | 一般怪物 | 星海迴廊（第 26～29 層） |
| `warden` | 守書傀儡 | 一般怪物 | 藏書迷廊（第 1～4 層） |
