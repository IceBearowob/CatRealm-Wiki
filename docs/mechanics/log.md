# 紀錄

輸入 `/log` 或點擊主選單「更多」的 <img :src="withBase('/textures/item/menu/root/log.png')" width="18" alt="紀錄" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **紀錄**，可查詢伺服器記錄的方塊、容器與實體變動，確認誰拿取過箱子物品或破壞過建築。

<CatRealmStaticGui preset="log" />

## 紀錄介面操作

- 每頁最多顯示 **45 筆**（9×5），依時間**由新到舊**排列；滑鼠移至圖示上可檢視目標物品／方塊／實體名稱、行為類型、座標（`X / Y / Z`）、操作人、距今時間與精確時間戳記。
- 查詢結果超過單頁時，可點擊右下角 <img :src="withBase('/textures/item/menu/last_page_on.png')" width="18" alt="搜尋結果上頁" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **搜尋結果上頁**／<img :src="withBase('/textures/item/menu/next_page_on.png')" width="18" alt="搜尋結果下頁" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **搜尋結果下頁** 翻頁，或點擊 <img :src="withBase('/textures/item/menu/dot.png')" width="18" alt="搜尋結果跳頁" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **搜尋結果跳頁** 直接跳轉至指定頁數。

## 指令查詢與篩選參數

點擊主選單「更多」中的 **紀錄**，相當於查詢自身周圍半徑 **20 格**的變動紀錄（`/log 20`）。若準星對著 **4 格內**的方塊輸入 `/log`，即可查詢該格的紀錄（對著大箱子時會兩格一併查詢）；輸入 `/log <半徑>` 則可查詢以該位置為中心、半徑 **1～128 格**內的紀錄。

在半徑後方還可加上下列篩選條件，多個值以半形逗號 `,` 分隔（例如 `/log 10 -t block_break,item_get -p Steve`）：

| 參數 | 說明 |
| :--- | :--- |
| `-p <玩家>` | 指定玩家名稱 |
| `-t <類型>` | 指定行為類型（詳見下表） |
| `-m <物品材質>` | 指定方塊或物品材質 |
| `-e <實體類型>` | 指定實體類型 |

## 紀錄類型對照

| 分類 | 類型代碼 | 中文說明 |
| :--- | :--- | :--- |
| **方塊** | `block_break` | 方塊破壞 |
| **方塊** | `block_place` | 方塊放置 |
| **方塊** | `block_update` | 方塊更新 |
| **方塊** | `block_execute` | 方塊執行 |
| **方塊** | `sign_change` | 告示牌更動 |
| **物品與容器** | `item_put` | 物品放入 |
| **物品與容器** | `item_get` | 物品取出 |
| **物品與容器** | `item_pickup` | 物品撿起 |
| **物品與容器** | `item_drop` | 物品掉落 |
| **實體與事件** | `entity_damage` | 實體傷害 |
| **實體與事件** | `entity_spawn` | 實體生成 |
| **實體與事件** | `entity_trade` | 實體交易 |
| **實體與事件** | `entity_capture` | 實體捕捉 |
| **實體與事件** | `entity_change` | 實體更改 |
| **實體與事件** | `entity_drive` | 實體推動 |
| **實體與事件** | `entity_lead` | 實體拴住 |
| **實體與事件** | `entity_rename` | 實體改名 |
| **實體與事件** | `trigger_raid` | 觸發突襲 |
| **區塊** | `chunk_regen` | 區塊重新生成 |
| **區塊** | `chunk_override` | 區塊資料覆蓋 |
| **區塊** | `chunk_void` | 區塊恢復虛空 |

## 查詢上限與歸屬規則

- 查詢結果依**由新到舊**排列，單次最多回傳 **20,000 筆**紀錄，最早可追溯至 **2024 年 1 月 1 日**。
- 擺放與打掉家具都會被記錄下來，記錄座標為家具**最下面那一格**的方塊放置／方塊破壞；[**戰鬥假人**](/items/training-dummy) 的放下與回收同樣會記錄在 `/log`。
- 玩家在**鍋釜**裡滅火、用**玻璃瓶**取水或倒水、或**清洗物品**造成水位變化時，會記在該玩家名下，類型為 **`block_update`**（紀錄不顯示水位）。
- 由 **TNT**、**投擲物**或**貓龍**造成的變動，會記錄在**玩家**名下。
- 紀錄中的**魔法武器**會顯示星級（更新前未保存星級的舊紀錄僅會顯示名稱）。
- 在各模式的場地內查詢紀錄時，僅能查到該場次中的變動紀錄（例如在 **[迷宮遠征](/mechanics/mode/infinite-labyrinth)** 內輸入 `/log 20` 僅會查詢本場紀錄，不會混到同一地點的其他場次）。

<script setup>
import { withBase } from 'vitepress'
</script>
