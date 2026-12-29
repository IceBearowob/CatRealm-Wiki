# 噬界獄顎

<figure class="mc-creature-showcase">
  <img :src="withBase('/images/creatures/emergency_gorge.png')" alt="噬界獄顎" />
  <figcaption>噬界獄顎</figcaption>
</figure>

噬界獄顎是 **[緊急任務](/mechanics/mode/emergency-task)** 的三隻瘋魔 Boss 之一，外觀是一張長著兩條巨臂的大嘴。牠會不斷移動、連續衝撞、噴火並吐出熔岩團，也會突然跳咬距離最近的玩家。

| 項目 | 數值／說明 |
| :--- | :--- |
| **血量** | 每位參加者 `2,000` |
| **種族類型** | 不死生物（不死剋星照原版增傷） |
| **發狂轉折** | 剩餘 **40%** 血量 |
| **主要破綻** | 撞牆暈眩約 **2 秒**（受 **2 倍傷害**） |
| **管理員測試代碼** | `gorge_0` |

## 招式與機制

- **連續衝撞（大招）**：朝玩家連撞（**1/3 穿甲**）；可引向場地圓牆使其暈眩約 **2 秒**（受 **2 倍傷害**）。
- **噴火與熔岩團**：移動時噴火並吐出熔岩團，落地形成火地，站上去每 **0.5 秒**受到少量穿透傷害。
- **跳咬（大招）**：鎖定最近玩家跳咬，落點與嘴前皆有預警圈（**1/3 穿甲**），見圈立即拉開。
- **圍毆反制**：周圍玩家過多時會亂打一圈。

## 階段轉折（40% 血量發狂）

- 動作加速、**連續衝撞次數變多**。
- 衝撞途中會**邊衝邊吐熔岩團**，火地更密集。

## 生怪蛋物品 ID

僅創造模式物品欄可取得（領地開戰規則見 **[緊急任務 Boss](/creatures/emergency-task-bosses/)**）。

<div class="mc-data-table">

| 物品 | 物品 ID |
| :--- | :--- |
| <img :src="withBase('/textures/item/custom/emergency_task/spawn_egg_gorge.png')" width="24" alt="噬界獄顎生怪蛋" /> **噬界獄顎生怪蛋** | `emergency_task_spawn_egg_gorge` |

</div>

---

返回 **[緊急任務 Boss](/creatures/emergency-task-bosses/)**｜查看模式規則與獎勵：**[緊急任務](/mechanics/mode/emergency-task)**

<script setup>
import { withBase } from 'vitepress'
</script>
