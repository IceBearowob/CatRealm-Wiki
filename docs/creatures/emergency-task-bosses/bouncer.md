# 狂刃蹦魔

<figure class="mc-creature-showcase">
  <img :src="withBase('/images/creatures/emergency_bouncer.png')" alt="狂刃蹦魔" />
  <figcaption>狂刃蹦魔</figcaption>
</figure>

狂刃蹦魔是 **[緊急任務](/mechanics/mode/emergency-task)** 的三隻瘋魔 Boss 之一，靠著單條腿不斷彈跳追擊玩家，並透過旋轉刀臂向四周甩出可反彈的鋸刃與發動高跳重砸。

| 項目 | 數值／說明 |
| :--- | :--- |
| **血量** | 每位參加者 `2,000` |
| **種族類型** | 不死生物（不死剋星照原版增傷） |
| **發狂轉折** | 剩餘 **40%** 血量 |
| **主要破綻** | 撞牆暈眩約 **2 秒**、重砸後踉蹌約 **1.2 秒**（皆受 **2 倍傷害**） |
| **管理員測試代碼** | `bouncer_0` |

## 招式與機制

- **單腿彈跳**：連續跳向玩家，壓迫走位。
- **反彈鋸刃**：旋轉刀臂甩出鋸刃，撞到障礙物會**反彈**，拉開距離時須留意背後彈道。
- **高跳重砸（正中為大招）**：跳起砸向玩家，外圈為震波、**正中央傷害最高（1/3 穿甲）**；落地後**踉蹌約 1.2 秒**（受 **2 倍傷害**）。
- **暴衝（大招）**：直線高速暴衝（**1/3 穿甲**）；撞牆暈眩約 **2 秒**（受 **2 倍傷害**）。
- **圍毆反制**：周圍玩家過多時會亂打一圈。

## 階段轉折（40% 血量發狂）

- 動作加速、**彈跳次數加倍**。
- 每次落地有 **50% 機率**甩出鋸刃，且鋸刃會**額外多反彈一次**。

## 生怪蛋物品 ID

僅創造模式物品欄可取得（領地開戰規則見 **[緊急任務 Boss](/creatures/emergency-task-bosses/)**）。

<div class="mc-data-table">

| 物品 | 物品 ID |
| :--- | :--- |
| <img :src="withBase('/textures/item/custom/emergency_task/spawn_egg_bouncer.png')" width="24" alt="狂刃蹦魔生怪蛋" /> **狂刃蹦魔生怪蛋** | `emergency_task_spawn_egg_bouncer` |

</div>

---

返回 **[緊急任務 Boss](/creatures/emergency-task-bosses/)**｜查看模式規則與獎勵：**[緊急任務](/mechanics/mode/emergency-task)**

<script setup>
import { withBase } from 'vitepress'
</script>
