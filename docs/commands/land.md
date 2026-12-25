---
aside: false
pageClass: commands-page
---

# /land

管理領地、配置與成員權限。

<div class="cmd-top-toc">
  <div class="cmd-top-toc-title">本頁目錄</div>
  <div class="cmd-top-toc-links">
    <a href="#sec-1">基本資訊</a>
    <a href="#sec-2">指令用法</a>
    <a href="#sec-3">領地配置與群組選項</a>
  </div>
</div>

## 基本資訊 {#sec-1}

| 項目 | 內容 |
| :--- | :--- |
| **權限** | 一般玩家 |
| **所屬插件** | `territorialdirector` |
| **完整／別名指令** | `/territorialdirector:land` |
| **相關頁面** | [**領地**](/mechanics/land/)、[**領地設定**](/mechanics/land/config)、[**領地綁定**](/mechanics/land/bind)、[**生物分離**](/mechanics/land/detached)、[**領地抽選**](/mechanics/land/odds) |

## 指令用法 {#sec-2}

| 語法 | 說明 |
| :--- | :--- |
| `/land` | 開啟領地清單介面 |
| `/land total` | 查看領地總數 |
| `/land page <頁數>` | 開啟指定頁的領地清單（支援頁數 `1～9`） |
| `/land create` | 生成新的隨機領地 |
| `/land odds [<頁數>]` | 查看領地抽選機率（支援頁數 `1～9`） |
| `/land go <pos>` | 傳送到指定領地（座標格式如 `normal,-10,18`） |
| `/land track <pos>` | 開始追蹤指定領地 |
| `/land untrack <pos>` | 結束追蹤指定領地 |
| `/land remove <pos>` | 刪除指定領地 |
| `/land regenerate <pos>` | 重新生成指定領地 |
| `/land note <pos>` | 修改領地備註 |
| `/land icon <pos> [<圖示代碼>]` | 修改領地圖示（支援 1,000 項圖示代碼） |
| `/land bind <pos>` | 綁定領地 |
| `/land unbind <pos>` | 解除綁定領地 |
| `/land detached <pos>` | 提高領地生物分離上限 |
| `/land group <pos> [<群組編號>]` | 切換領地所屬群組 |
| `/land groups <buy\|rename>` | 購買領地群組，或重新命名群組（`rename` 接 `<群組編號> <新名稱>`） |
| `/land config <群組編號或 ~> [<設定鍵>] [true\|false\|def]` | 修改領地配置（`~` 代表目前所在領地） |
| `/land license <群組編號或 ~> [@\|<player>] [@\|<權限鍵>] [true\|false]` | 修改領地權限（`~` 代表目前所在領地） |

## 領地配置與群組選項 {#sec-3}

### 領地群組管理

| 語法 | 說明 |
| :--- | :--- |
| `/land groups buy` | 購買領地群組 |
| `/land groups rename` | 重新命名領地群組 |

### 領地規則設定鍵（`/land config <群組或 ~>`）

完整語法：`/land config <群組編號或 ~> <設定鍵> <true|false|def>`（`~` 代表目前所在領地）：

| 設定鍵 | 遊戲內顯示名稱 | 說明 |
| :--- | :--- | :--- |
| `do_explodes` | 爆炸 | TNT／苦力怕允許破壞方塊及攻擊生物 |
| `do_insomnia` | 夜魅在夜晚生成 | 控制夜晚未入睡時是否自然生成夜魅 |
| `do_snowpack` | 自然積雪 | 控制下雪天氣時地表是否自然堆積雪層 |
| `fire_tick` | 火蔓延及自然熄滅 | 控制火焰蔓延、燒毀與自然熄滅 |
| `isolated` | 隔離的空間 | 傳送時不能把實體帶進或帶出此領地 |
| `mob_build` | 生物建造 | 村民種植農作物／雪人造雪／終界使者放置方塊 |
| `mob_destroy` | 生物破壞 | 村民採收農作物／凋零怪破壞方塊／終界使者拿取方塊 |
| `mob_spawning` | 生物生成 | 控制領地自然生物生成（不包含生怪磚／伏守者） |
| `trample_farmland` | 踩踏耕地 | 控制玩家或實體是否可踩踏耕地 |

### 領地權限設定（`/land license <群組或 ~>`）

完整語法：`/land license <群組編號或 ~> <@|<player>> <@|<權限鍵>> <true|false>`

- **對象**：`@`（所有人預設權限）或 `<player>`（指定要設定權限的玩家名稱）。
- **設定值**：`true`（給予這項權限）、`false`（撤銷這項權限）。

| 權限鍵 | 遊戲內顯示名稱 | 說明 |
| :--- | :--- | :--- |
| `@` | 全部權限 | 一次套用至該對象的全部權限 |
| `admin` | 管理員 | 編輯成員／更改權限／建立遊戲（**僅限個別玩家權限**，不包含在 `@` 所有人預設權限內） |
| `attack` | 攻擊非敵對實體 | 攻擊友善或中立生物、破壞盔甲座、水桶撈魚 |
| `build` | 建造方塊 | 於領地內放置方塊（含點火） |
| `container` | 改變容器 | 取出或放入物品、更改告示牌、設定原版信標效果 |
| `destroy` | 破壞方塊 | 於領地內挖掘與破壞方塊 |
| `drop` | 丟出物品 | 於領地內丟棄物品 |
| `fly` | 自由飛行 | 仿創造模式飛行（消耗領地飛行體力） |
| `interact` | 使用實體 | 與村民交易、剪羊毛等實體互動 |
| `pvp` | 玩家攻擊玩家 | 雙方都要有此權限才能互相攻擊 |
| `spawn` | 生成實體 | 使用生怪蛋、放置船隻／礦車、召喚貓龍等 |
| `teleport` | 傳送到此處 | 用傳送功能或死亡重生來到此領地（無此權限無法待在他人領地） |
| `use` | 使用方塊 | 開啟容器、按鈕、控制桿與功能方塊 |
| `waypoint` | 設置傳送點 | 設置床、重生錨、信標等傳送點 |
