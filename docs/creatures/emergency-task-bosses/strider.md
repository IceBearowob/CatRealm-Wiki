# 萬瞳蹺魔

<figure class="mc-creature-showcase">
  <img :src="withBase('/images/creatures/emergency_strider.png')" alt="萬瞳蹺魔" />
  <figcaption>萬瞳蹺魔</figcaption>
</figure>

萬瞳蹺魔是 **[緊急任務](/mechanics/mode/emergency-task)** 的三隻瘋魔 Boss 之一，踩著三根高蹺高速移動，一邊向四周傾瀉眼球彈、一邊對最近玩家連發射擊，並會翻滾輾壓與跳砸周圍。

| 項目 | 數值／說明 |
| :--- | :--- |
| **血量** | 每位參加者 `2,000` |
| **種族類型** | 不死生物（不死剋星照原版增傷） |
| **發狂轉折** | 剩餘 **40%** 血量 |
| **主要破綻** | 撞牆暈眩約 **2 秒**（受 **2 倍傷害**） |
| **管理員測試代碼** | `strider_0` |

## 招式與機制

- **眼球彈與三連發**：快跑時向四周射出眼球彈，並朝最近玩家**三連發**射擊（照盔甲減傷）。
- **翻滾輾壓（大招）**：向前翻滾輾壓（**1/3 穿甲**）；撞牆暈眩約 **2 秒**（受 **2 倍傷害**）。
- **跳砸一圈（大招）**：跳起砸擊周圍一圈（**1/3 穿甲**），見預警圈及時跑開。
- **圍毆反制（骨腳戳地）**：身邊玩家過多時戳地反制，預警僅約 **0.35 秒**。

## 階段轉折（40% 血量發狂）

- 動作加速。
- 額外出現**兩道持續旋轉、長 34 格的眼光**，須順著轉向移動閃避。

## 生怪蛋物品 ID

僅創造模式物品欄可取得（領地開戰規則見 **[緊急任務 Boss](/creatures/emergency-task-bosses/)**）。

<div class="mc-data-table">

| 物品 | 物品 ID |
| :--- | :--- |
| <img :src="withBase('/textures/item/custom/emergency_task/spawn_egg_strider.png')" width="24" alt="萬瞳蹺魔生怪蛋" /> **萬瞳蹺魔生怪蛋** | `emergency_task_spawn_egg_strider` |

</div>

---

返回 **[緊急任務 Boss](/creatures/emergency-task-bosses/)**｜查看模式規則與獎勵：**[緊急任務](/mechanics/mode/emergency-task)**

<script setup>
import { withBase } from 'vitepress'
</script>
