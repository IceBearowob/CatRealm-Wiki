---
aside: false
pageClass: commands-page
---

# /pvp

對戰訓練的操作：進出分流、投票決定場地規則或切換觀察者。

<div class="cmd-top-toc">
  <div class="cmd-top-toc-title">本頁目錄</div>
  <div class="cmd-top-toc-links">
    <a href="#sec-1">基本資訊</a>
    <a href="#sec-2">指令用法</a>
    <a href="#sec-3">投票項目一覽</a>
  </div>
</div>

## 基本資訊 {#sec-1}

| 項目 | 內容 |
| :--- | :--- |
| **權限** | 一般玩家 |
| **所屬插件** | `pvptraining` |
| **完整／別名指令** | `/pvptraining:pvp` |
| **相關頁面** | [**對戰訓練**](/mechanics/mode/pvp-training) |

## 指令用法 {#sec-2}

| 語法 | 說明 |
| :--- | :--- |
| `/pvp channel` | 開啟對戰訓練分流清單 |
| `/pvp join <分流編號>` | 進入指定分流（支援 `1～5`；進場倒數時改選會重新倒數 5 秒） |
| `/pvp quit` | 離開對戰訓練 |
| `/pvp spectate` | 切換為觀察者模式 |
| `/pvp vote <項目> [<設定值>]` | 發起場地規則、地圖或重置投票 |
| `/pvp yes` | 對目前投票投下贊成 |
| `/pvp no` | 對目前投票投下反對 |

## 投票項目一覽 {#sec-3}

| 投票子指令 | 說明 | 可選值 |
| :--- | :--- | :--- |
| `/pvp vote assist` | 輔助功能 | `off`、`on` |
| `/pvp vote build` | 放置方塊 | `off`、`on` |
| `/pvp vote fall` | 摔落傷害 | `off`、`on` |
| `/pvp vote hunger` | 飢餓 | `off`、`on` |
| `/pvp vote map` | 切換地圖 | `backrooms`、`battlehorn`、`celestial_coliseum`、`elderfield`、`round_arena`、`tournament_grounds` |
| `/pvp vote regen` | 自然回復 | `off`、`on` |
| `/pvp vote reset` | 重置場地 | 無額外參數 |
| `/pvp vote respawn` | 死亡後重生 | `off`、`on` |
| `/pvp vote teams` | 隊伍 | `2`、`3`、`4`、`ffa` |

### 可選對戰地圖（`/pvp vote map`）

| 地圖代碼 | 地圖名稱 | 地圖代碼 | 地圖名稱 |
| :--- | :--- | :--- | :--- |
| `backrooms` | 後室 | `battlehorn` | 號角競技場 |
| `celestial_coliseum` | 天穹競技場 | `elderfield` | 長老原野 |
| `round_arena` | 圓形競技場 | `tournament_grounds` | 比武廣場 |
