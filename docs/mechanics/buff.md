# 輔助

點擊主選單中的 <img :src="withBase('/textures/item/menu/root/buff.png')" width="18" alt="輔助" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **輔助** 開啟選單，點選圖示即可免費切換各項伺服器內建輔助功能（無須安裝模組或購買月卡）。

## 輔助介面

圖示帶有金色外框代表**開啟**、灰色代表**關閉**；下圖為預設狀態（共 18 項：預設開啟 9 項、預設關閉 9 項）：

<CatRealmBuffGui />

## 功能分類一覽

### 視覺與提示（7 項）

| 圖示 | 功能名稱 | 預設 | 說明 |
| :---: | :--- | :---: | :--- |
| <img :src="withBase('/textures/item/menu/buff/forever_night_vision__on.png')" width="22" alt="永久夜視" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **永久夜視** | 關閉 | 獲得無限持續時間的夜視效果 |
| <img :src="withBase('/textures/item/menu/buff/display_health__on.png')" width="22" alt="顯示血量" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **顯示血量** | 開啟 | 生物頭頂浮現剩餘血量條 |
| <img :src="withBase('/textures/item/menu/buff/handheld_light__on.png')" width="22" alt="手持光源" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **手持光源** | 開啟 | 手持發光物品（或配戴／手持仿天使環）時照亮周圍 |
| <img :src="withBase('/textures/item/menu/buff/preview_food_info__on.png')" width="22" alt="預覽食物資訊" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **預覽食物資訊** | 開啟 | 提示食物補充的飢餓值與飽食度 |
| <img :src="withBase('/textures/item/menu/buff/preview_shulker_box__on.png')" width="22" alt="預覽界伏盒內容物" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **預覽界伏盒內容物** | 關閉 | 提示界伏盒內的全部內容物 |
| <img :src="withBase('/textures/item/menu/buff/entity_perspective__on.png')" width="22" alt="生物透視" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **生物透視** | 關閉 | 隔牆也能看到生物類型 |
| <img :src="withBase('/textures/item/menu/buff/drop_perspective__on.png')" width="22" alt="掉落物透視" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **掉落物透視** | 關閉 | 隔牆也能看到掉落物材質 |

### 自動化輔助（5 項）

| 圖示 | 功能名稱 | 預設 | 說明 |
| :---: | :--- | :---: | :--- |
| <img :src="withBase('/textures/item/menu/buff/auto_restock__on.png')" width="22" alt="自動補貨" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **自動補貨** | 關閉 | 物品用盡時自動從背包或背包內的界伏盒取出補充 |
| <img :src="withBase('/textures/item/menu/buff/auto_fishing__on.png')" width="22" alt="自動釣魚" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **自動釣魚** | 開啟 | 魚咬鈎自動收竿並重拋，重登亦會重拋（**[悠閒釣魚](/mechanics/mode/leisure-fishing)** 同樣適用） |
| <img :src="withBase('/textures/item/menu/buff/auto_elytra__on.png')" width="22" alt="自動鞘翅" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **自動鞘翅** | 關閉 | 手持煙火或墜落時自動換上背包內的鞘翅，手持非煙火時換回胸甲 |
| <img :src="withBase('/textures/item/menu/buff/auto_tool__on.png')" width="22" alt="自動工具" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **自動工具** | 關閉 | 攻擊生物切換傷害最高武器；挖掘方塊切換速度最快工具 |
| <img :src="withBase('/textures/item/menu/buff/auto_plant__on.png')" width="22" alt="自動種植" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **自動種植** | 關閉 | 採收成熟農作物後自動種下種子 |

### 生存與整理（4 項）

| 圖示 | 功能名稱 | 預設 | 說明 |
| :---: | :--- | :---: | :--- |
| <img :src="withBase('/textures/item/menu/buff/afk_protection__on.png')" width="22" alt="掛機保護" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **掛機保護** | 關閉 | 超過 **10 分鐘**未移動時受傷會取消該次傷害並暫時踢出伺服器（血量 **4** 以上時的飢餓扣血除外） |
| <img :src="withBase('/textures/item/menu/buff/record_death_location__on.png')" width="22" alt="紀錄死亡位置" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **紀錄死亡位置** | 開啟 | 死亡時自動新增「`💀:x/y/z`」死亡信標（信標滿格、模式場地或無「設置傳送點」權限時不記錄） |
| <img :src="withBase('/textures/item/menu/buff/organize_backpack__on.png')" width="22" alt="整理背包" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **整理背包** | 開啟 | Java 版容器內按 `Shift + 右鍵` 排序；亦可直接使用 `/sort` |
| <img :src="withBase('/textures/item/menu/buff/soul_sighting__on.png')" width="22" alt="靈魂出竅" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **靈魂出竅** | 開啟 | 啟用快捷鍵切換觀察者模式並可預覽容器（亦可直接以 `/soul` 進出） |

### 個人偏好（2 項）

| 圖示 | 功能名稱 | 預設 | 說明 |
| :---: | :--- | :---: | :--- |
| <img :src="withBase('/textures/item/menu/buff/do_insomnia__on.png')" width="22" alt="生成夜魅" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **生成夜魅** | 開啟 | 個人開關，關閉後夜魅不會因自身而生成（與 **[領地設定](/mechanics/land/config)** 獨立） |
| <img :src="withBase('/textures/item/menu/buff/quit_and_join_notify__on.png')" width="22" alt="進出入通知" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **進出入通知** | 開啟 | 控制上下線時是否公告並通知朋友 |

<!-- TODO: 待遊戲內實測確認：自動種植（種子來源與適用作物範圍）、手持光源（支援的發光物品清單）、預覽界伏盒與食物資訊顯示格式之實機細節 -->

## 使用細節與場地限制

- **靈魂出竅（`/soul`）**：
  - **進出方式**：輸入 `/soul`、點擊主選單資訊列「靈魂出竅」或點擊留在原地的身體皆可直接進出（**不看**輔助開關）；Java 版按 `F3 + N`／`F3 + F4` 或基岩版設定的「個人遊戲模式」則須先開啟此項。
  - **容器預覽與限制**：可對視距內容器右鍵預覽（僅查看、不可拿取）；未開過的戰利品箱無法預覽，出竅中無法整理容器。
  - **自動結束**：身體受到傷害（血量 **4** 以上時的飢餓扣血除外）、死亡、被傳送、切換世界或睡覺時自動結束。
- **整理容器／背包（`/sort`）**：
  - Java 版於容器內按 `Shift + 右鍵` 排序（須開啟「整理背包」）；`/sort` **不看開關**，會整理準星面向的容器，未面向容器時則整理自身背包（不含快捷欄），基岩版請直接使用 `/sort`。
- **場地暫時停用**：
  - 部分模式或場地會暫時停用特定輔助（離開後恢復）。例如 **[緊急任務](/mechanics/mode/emergency-task)** 會停用顯示血量與透視；**[對戰訓練](/mechanics/mode/pvp-training)** 若投票關閉「輔助功能」，除進出入通知、預覽食物資訊、生成夜魅外其餘皆暫時停用。

<!-- TODO: 待遊戲內實測確認：除緊急任務與對戰訓練外，其他模式或場地各自停用的輔助功能清單 -->

<script setup>
import { withBase } from 'vitepress'
</script>
