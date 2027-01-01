---
aside: false
pageClass: commands-page
---

# /companion

開啟陪玩選單：找老玩家陪你玩，或去陪剛來的新玩家。

> [!NOTE] 部分子指令限測試服使用
> 此指令的主要功能開放一般玩家使用，但下方標示為「測試服限定（一般玩家無法執行）」的子指令僅限測試伺服器使用，一般玩家無法執行。

<div class="cmd-top-toc">
  <div class="cmd-top-toc-title">本頁目錄</div>
  <div class="cmd-top-toc-links">
    <a href="#sec-1">基本資訊</a>
    <a href="#sec-2">指令用法</a>
    <a href="#sec-3">子指令參數選項</a>
  </div>
</div>

## 基本資訊 {#sec-1}

| 項目 | 內容 |
| :--- | :--- |
| **權限** | 一般玩家（含測試服限定子指令） |
| **所屬插件** | `gamingcompanion` |
| **完整／別名指令** | `/gamingcompanion:companion` |
| **相關頁面** | [**陪玩**](/mechanics/companion) |

## 指令用法 {#sec-2}

| 語法 | 說明 | 權限 |
| :--- | :--- | :--- |
| `/companion` | 開啟陪玩主選單 | 一般玩家 |
| `/companion request [<description>]` | 發起陪玩徵求 | 一般玩家 |
| `/companion list [<頁數>]` | 查看陪玩徵求清單（支援頁數 `1～9`） | 一般玩家 |
| `/companion cancel` | 取消陪玩徵求 | 一般玩家 |
| `/companion apply [<request>]` | 回應並承接陪玩（我來陪） | 一般玩家 |
| `/companion withdraw [<request>]` | 撤回陪玩回應 | 一般玩家 |
| `/companion choose [<acceptor>]` | 選擇陪你的人 | 一般玩家 |
| `/companion agree <request\|apply>` | 同意遵守陪玩守則（確定發起／確定承接） | 一般玩家 |
| `/companion go` | 傳送到徵求者身邊 | 一般玩家 |
| `/companion stay` | 留在這裡 | 一般玩家 |
| `/companion end <busy\|demanding\|finished\|no_response>` | 結束陪玩並選擇原因 | 一般玩家 |
| `/companion rate <good\|bad>` | 評價這次的陪玩（好評／負評） | 一般玩家 |
| `/companion guide` | 查看引路人獎盃進度 | 一般玩家 |
| `/companion rules` | 查看陪玩守則 | 一般玩家 |
| `/companion staff end <player>` | 強制結束指定玩家的陪玩 | 測試服限定（一般玩家無法執行） |

## 子指令參數選項 {#sec-3}

### 同意陪玩守則（`/companion agree`）

| 語法 | 說明 |
| :--- | :--- |
| `/companion agree apply` | 確定承接 |
| `/companion agree request` | 確定發起 |

### 結束陪玩原因（`/companion end`）

| 語法 | 說明 |
| :--- | :--- |
| `/companion end busy` | 有事 |
| `/companion end demanding` | 對方索求 |
| `/companion end finished` | 已經完成 |
| `/companion end no_response` | 對方不回應 |

### 評價陪玩（`/companion rate`）

| 語法 | 說明 |
| :--- | :--- |
| `/companion rate good` | 好評 |
| `/companion rate bad` | 負評 |
