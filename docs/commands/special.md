---
aside: false
pageClass: commands-page
---

# /special

取得自訂物品或生成自訂實體。

> [!NOTE] 測試服限定指令（開放測試玩家）
> 此指令於測試伺服器開放玩家測試自訂物品與實體；正式服僅限管理員（OP）使用（詳見 [**測試服**](/mechanics/test-server)）。

<div class="cmd-top-toc">
  <div class="cmd-top-toc-title">本頁目錄</div>
  <div class="cmd-top-toc-links">
    <a href="#sec-1">基本資訊</a>
    <a href="#sec-2">指令用法</a>
    <a href="#sec-3">可生成項目</a>
  </div>
</div>

## 基本資訊 {#sec-1}

| 項目 | 內容 |
| :--- | :--- |
| **權限** | 測試服限定（開放測試玩家） |
| **所屬插件** | `creativitycore` |
| **完整／別名指令** | `/creativitycore:special` |

## 指令用法 {#sec-2}

| 語法 | 說明 |
| :--- | :--- |
| `/special item <key> [數量]` | 取得指定代碼的自訂物品（省略數量時給 1 個，一次最多領取一整疊；超過該物品堆疊上限時會提示上限且本次不發放） |
| `/special entity <key>` | 生成指定代碼的自訂實體 |

## 可生成項目 {#sec-3}

- **自訂物品（`/special item <key> [數量]`）**：共收錄 **944 項** 伺服器自訂物品代碼，完整清單請見專屬頁面：[**`/special item` 物品代碼一覽**](/commands/special-items)。
- **自訂實體（`/special entity <key>`）**：目前 Tab 補全收錄 `humanoid_armor_stand`（擬人化盔甲座）。

---

相關頁面：[**測試服**](/mechanics/test-server)｜[**`/special item` 物品代碼一覽**](/commands/special-items)
