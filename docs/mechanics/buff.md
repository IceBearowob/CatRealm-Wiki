# 輔助

玩家可點擊主選單中的 <img :src="withBase('/textures/item/menu/root/buff.png')" width="18" alt="輔助" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **輔助**，或直接輸入 `/buff` 開啟輔助選單。無須安裝任何用戶端模組，也無須花費貓幣或購買月卡，即可直接在選單中點擊切換各項輔助功能的開關狀態。

## 輔助介面

圖示帶有金色外框代表**開啟**、灰色代表**關閉**。下圖為輔助選單的預設狀態：

<CatRealmBuffGui />

## 開啟方式與常用指令

- **開啟選單**：點擊主選單中的 **輔助** 圖示，或輸入 `/buff`。
- **直接切換狀態**：輸入 `/buff <功能鍵> <true|false|def>` 可直接設定指定功能的開關或恢復預設值（`<功能鍵>` 須輸入英文識別鍵，例如 `/buff forever_night_vision true`）。
- **整理容器／背包**：輸入 `/sort` 可整理準星面向的容器；若沒有面向容器，則會整理自身背包。
- **切換靈魂出竅**：輸入 `/soul` 可進入或離開觀察者模式（須先於 `/buff` 開啟「靈魂出竅」）。

> [!TIP]
> `/sort` 不是開關，而是直接執行的整理指令；對於沒有容器內 `Shift + 右鍵` 操作的基岩版玩家，可直接使用 `/sort` 進行整理。

## 輔助功能一覽

輔助選單目前共提供 **18 項**功能（預設開啟 **9 項**、預設關閉 **9 項**），依選單由左至右、由上至下排列如下：

| 圖示 | 功能名稱 | 功能鍵 | 預設狀態 | 功能說明 |
| :---: | :--- | :--- | :---: | :--- |
| <img :src="withBase('/textures/item/menu/buff/forever_night_vision__on.png')" width="22" alt="永久夜視" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **永久夜視** | `forever_night_vision` | **關閉** | 獲得無限持續時間的夜視狀態效果 |
| <img :src="withBase('/textures/item/menu/buff/afk_protection__on.png')" width="22" alt="掛機保護" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **掛機保護** | `afk_protection` | **關閉** | 未移動超過 10 分鐘時受到任何傷害將取消該次傷害並暫時踢出伺服器（特定飢餓扣血除外） |
| <img :src="withBase('/textures/item/menu/buff/display_health__on.png')" width="22" alt="顯示血量" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **顯示血量** | `display_health` | **開啟** | 生物頭頂浮現剩餘血量條 |
| <img :src="withBase('/textures/item/menu/buff/record_death_location__on.png')" width="22" alt="紀錄死亡位置" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **紀錄死亡位置** | `record_death_location` | **開啟** | 死亡時在信標內留下「`💀:x/y/z`」的死亡位置信標，可用 `/beacon` 傳送回去 |
| <img :src="withBase('/textures/item/menu/buff/auto_restock__on.png')" width="22" alt="自動補貨" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **自動補貨** | `auto_restock` | **關閉** | 用盡時自動從背包內或背包內的界伏盒取出補充 |
| <img :src="withBase('/textures/item/menu/buff/auto_fishing__on.png')" width="22" alt="自動釣魚" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **自動釣魚** | `auto_fishing` | **開啟** | 魚咬鈎時收竿、收竿後再次拋竿，重登遊戲時亦會再次拋竿 |
| <img :src="withBase('/textures/item/menu/buff/auto_elytra__on.png')" width="22" alt="自動鞘翅" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **自動鞘翅** | `auto_elytra` | **關閉** | 手持煙火或墜落時穿著鞘翅；手持非煙火時穿著盔甲 |
| <img :src="withBase('/textures/item/menu/buff/auto_tool__on.png')" width="22" alt="自動工具" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **自動工具** | `auto_tool` | **關閉** | 攻擊生物時切換最痛的武器；挖掘方塊時切換最快的工具 |
| <img :src="withBase('/textures/item/menu/buff/auto_plant__on.png')" width="22" alt="自動種植" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **自動種植** | `auto_plant` | **關閉** | 採收成熟農作物後自動種下種子 |
| <img :src="withBase('/textures/item/menu/buff/organize_backpack__on.png')" width="22" alt="整理背包" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **整理背包** | `organize_backpack` | **開啟** | 容器內按 `Shift + 右鍵`（Java 版）排序所有物品；或使用 `/sort` |
| <img :src="withBase('/textures/item/menu/buff/preview_food_info__on.png')" width="22" alt="預覽食物資訊" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **預覽食物資訊** | `preview_food_info` | **開啟** | 提示食物補充的飢餓值量與飽食度 |
| <img :src="withBase('/textures/item/menu/buff/preview_shulker_box__on.png')" width="22" alt="預覽界伏盒內容物" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **預覽界伏盒內容物** | `preview_shulker_box` | **關閉** | 提示界伏盒內的全部內容物 |
| <img :src="withBase('/textures/item/menu/buff/handheld_light__on.png')" width="22" alt="手持光源" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **手持光源** | `handheld_light` | **開啟** | 手持發光物品時照亮周圍 |
| <img :src="withBase('/textures/item/menu/buff/entity_perspective__on.png')" width="22" alt="生物透視" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **生物透視** | `entity_perspective` | **關閉** | 隔牆也能看到生物類型 |
| <img :src="withBase('/textures/item/menu/buff/drop_perspective__on.png')" width="22" alt="掉落物透視" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **掉落物透視** | `drop_perspective` | **關閉** | 隔牆也能看到掉落物材質 |
| <img :src="withBase('/textures/item/menu/buff/soul_sighting__on.png')" width="22" alt="靈魂出竅" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **靈魂出竅** | `soul_sighting` | **開啟** | 啟用 `/soul` 或快捷切換觀察者模式，觀察者可預覽容器 |
| <img :src="withBase('/textures/item/menu/buff/do_insomnia__on.png')" width="22" alt="生成夜魅" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **生成夜魅** | `do_insomnia` | **開啟** | 個人開關，控制夜晚是否允許因自身而生成夜魅 |
| <img :src="withBase('/textures/item/menu/buff/quit_and_join_notify__on.png')" width="22" alt="進出入通知" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **進出入通知** | `quit_and_join_notify` | **開啟** | 控制上下線時是否進行公告與通知朋友 |

<!-- TODO: 待遊戲內實測確認：自動釣魚（例如於悠閒釣魚模式是否生效）、自動種植（種子來源與適用作物範圍）、手持光源（支援的發光物品清單）、預覽界伏盒與食物資訊顯示格式之實機細節 -->

## 重點功能細節

### 靈魂出竅

- **進入與離開**：須先於 `/buff` 開啟「靈魂出竅」，再輸入 `/soul` 進入或離開。Java 版亦可按 `F3 + N` 切換；基岩版則透過設定的個人遊戲模式切換。
- **預覽容器**：靈魂出竅期間，對視距內的容器按右鍵可預覽內容物（僅能查看、不能拿取）。
- **互動限制**：
  - 尚未開啟過、戰利品尚未生成的箱子無法預覽。
  - 靈魂出竅期間無法使用整理功能（`/sort` 會提示無法整理）。
- **自動結束條件**：受到傷害、死亡、被傳送、切換世界或睡覺時皆會自動結束靈魂出竅。

### 整理背包

- **Java 版**：開啟容器介面時，按 `Shift + 右鍵` 即可排序所有物品；也可使用 `/sort`。
- **基岩版**：無容器內 `Shift + 右鍵` 操作，請使用 `/sort` 指令整理準星面向的容器或自身背包。

### 掛機保護

- 當角色超過 **10 分鐘**未移動時，只要受到任何傷害，系統便會**取消該次傷害**並暫時將玩家踢出伺服器。
- **例外情況**：血量還有 **4** 以上時的飢餓扣血不會觸發掛機保護。

### 自動裝備與補給

- **自動鞘翅**：手持煙火或角色往下墜落時，會自動將身上的胸甲換成背包內的鞘翅；手持非煙火物品時則換回盔甲。
- **自動補貨**：手中的物品或方塊用盡時，自動從背包內或背包內的界伏盒取出補充。
- **自動工具**：攻擊生物時自動切換為傷害最高的武器；挖掘方塊時自動切換為速度最快的工具。

### 紀錄死亡位置

- 開啟時，玩家死亡會自動在信標內新增一個名為「`💀:x/y/z`」的死亡位置信標，之後可用 `/beacon` 傳送回去。
- **不會記錄的情況**：
  - 信標容量已滿時無法儲存，系統會跳出提示。
  - 在模式場地內死亡，或於沒有「設置傳送點」權限的地點死亡時不會儲存。

### 生成夜魅與進出入通知

- **生成夜魅**：屬於**個人開關**，關閉後夜魅不會因為該玩家而生成；與 **[領地設定](/mechanics/land/config)** 中的「夜魅在夜晚生成」（由領地管理員針對整個領地群組調整）為各自獨立的設定。
- **進出入通知**：關閉後，玩家上下線時不會發出公告，也不會通知朋友。

## 場地限制與注意事項

> [!WARNING] 場地暫時停用
> 部分模式或場地會暫時停用特定輔助功能（遊戲內將提示「目前所在的場地暫時停用此功能」）。例如在 **[對戰訓練](/mechanics/mode/pvp-training)** 中，若場內規則關閉「輔助功能」，便會停用所有影響戰鬥的輔助功能（如自動工具、生物透視、靈魂出竅等）。

<!-- TODO: 待遊戲內實測確認：除對戰訓練外，其他模式或場地各自停用的輔助功能清單 -->

<script setup>
import { withBase } from 'vitepress'
</script>
