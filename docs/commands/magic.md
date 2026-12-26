---
aside: false
pageClass: commands-page
---

# /magic

魔法系統的測試指令（OP 測試用）。

> [!WARNING] 管理員專用測試指令
> 此指令僅限具備管理員（OP）權限者用於測試，一般玩家無法執行。資料仍會調整，遊戲內容有可能變動。

<div class="cmd-top-toc">
  <div class="cmd-top-toc-title">本頁目錄</div>
  <div class="cmd-top-toc-links">
    <a href="#sec-1">基本資訊</a>
    <a href="#sec-2">指令用法</a>
    <a href="#sec-3">參數清單</a>
  </div>
</div>

## 基本資訊 {#sec-1}

| 項目 | 內容 |
| :--- | :--- |
| **權限** | 管理員（OP 測試用） |
| **所屬插件** | `magicsystem` |
| **完整／別名指令** | `/magicsystem:magic` |
| **相關頁面** | [**魔法**](/mechanics/magic)、[**魔法武器**](/items/magic-weapons)、[**魔力水晶**](/items/mana-orb)、[**魔力瓶**](/items/mana-bottle)、[**魔力塊**](/items/mana-block) |

## 指令用法 {#sec-2}

| 語法 | 說明 |
| :--- | :--- |
| `/magic weapon <weapon> [<stars>]` | 拿一把魔法武器（後方可指定星數 `1～5`） |
| `/magic orb <elements> [<capacity>]` | 拿一顆魔力水晶（`<capacity>` 為每種屬性的容量） |
| `/magic all <elements>` | 拿某個屬性的全部武器與水晶 |
| `/magic refill` | 把背包裡的水晶補滿、武器修好 |
| `/magic cast <skill> [<stars>]` | 不用拿在手上，直接試放一個技能（後方可指定星數 `1～5`） |
| `/magic sky <look> [<scale>]` | 試放一發天上的對轟，落在準星對著的方塊上 |
| `/magic field <percent>` | 設定測試用的回魔速度（每秒百分比，`0` 是關掉） |

## 參數清單 {#sec-3}

全部 45 把魔法武器、100 招技能與 63 種魔力水晶屬性組合的完整代碼表，請見專屬頁面：[**`/magic` 參數代碼一覽**](/commands/magic-keys)。

- **魔力水晶屬性（`/magic orb <elements>`）**：支援 `all`、`earth`、`fire`、`ice`、`storm`、`thunder`、`void`（多屬性以底線連接，例如 `fire_ice`）。
- **全套取得屬性（`/magic all <elements>`）**：支援 `earth`、`fire`、`ice`、`storm`、`thunder`、`void` 與 `dual`（雙屬性武器），亦可輸入底線組合。
- **魔法武器（`/magic weapon <weapon> [<1～5>]`）**：支援全部 45 把魔法武器代碼（詳見 [參數代碼一覽](/commands/magic-keys#weapons)）。
- **技能施放（`/magic cast <skill> [<1～5>]`）**：支援全部 100 招技能代碼（詳見 [參數代碼一覽](/commands/magic-keys#skills)）。

### 天上對轟外觀（`/magic sky <look>`）

| 外觀代碼 | 外觀代碼 | 外觀代碼 | 外觀代碼 |
| :--- | :--- | :--- | :--- |
| `fire_meteor` | `frost_comet` | `hail` | `null_beam` |
| `sky_lance` | `star_rain` | `thunder_spear` | `void_orb` |
