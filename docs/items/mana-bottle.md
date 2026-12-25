# 魔力瓶

魔力瓶是貓域伺服器用來隨身補充 [**魔力水晶**](/items/mana-orb) 的消耗性投擲道具，丟出碎裂後會掉出**魔力球**，方便在 **[迷宮遠征](/mechanics/mode/infinite-labyrinth)** 或外出戰鬥時快速補魔。

<figure class="mc-block-showcase">
  <img :src="withBase('/textures/item/custom/magic_system/mana_bottle.png')" width="64" height="64" alt="魔力瓶" style="width:64px;height:64px" />
  <figcaption>魔力瓶</figcaption>
</figure>

## 獲取方式

- **合成**：**1 個** [**魔力塊**](/items/mana-block) 可合成 **9 個魔力瓶**。
- **迷宮遠征**：可在 **[迷宮遠征](/mechanics/mode/infinite-labyrinth)** 的**寶箱**、**罐子**與**遺骸**中取得；迷宮內取得者須**成功撤離**才能帶回家。

## 用途與魔力球機制

使用魔力瓶丟出後，瓶身碎開會在落點掉出 [**魔力球**](/creatures/mana-ball)，並遵循全服統一的魔力球規則：

<div class="mc-block-showcase-group">
  <figure class="mc-block-showcase">
    <img :src="withBase('/textures/item/custom/magic_system/mana_ball/s.png')" width="48" height="48" alt="魔力球（小）" style="width:48px;height:48px" />
    <figcaption>魔力球（小）</figcaption>
  </figure>
  <figure class="mc-block-showcase">
    <img :src="withBase('/textures/item/custom/magic_system/mana_ball/m.png')" width="48" height="48" alt="魔力球（中）" style="width:48px;height:48px" />
    <figcaption>魔力球（中）</figcaption>
  </figure>
  <figure class="mc-block-showcase">
    <img :src="withBase('/textures/item/custom/magic_system/mana_ball/l.png')" width="48" height="48" alt="魔力球（大）" style="width:48px;height:48px" />
    <figcaption>魔力球（大）</figcaption>
  </figure>
</div>

- **吸附與補給**：**主手或副手**拿著 [**魔力水晶**](/items/mana-orb) 靠近魔力球即會吸附，且**只補充缺少的魔力**，剩餘的部分會留在地上（施放 [**魔法武器**](/items/magic-weapons) 時，魔力水晶仍須放在**副手**）。
- **合併與移動**：魔力球靠近時會**自動合併**，也會被**水流推動**。
- **存活時間**：掉落後超過 **5 分鐘**即會消失。

> [!TIP] 小提醒
> 魔力瓶非常適合搭配 **[魔力空島](/mechanics/land/special-islands#魔力空島)** 的魔力塊批次準備，攜帶進入迷宮遠征或高難度戰鬥前可先備足補給。

## 資料

以下列出魔力瓶對應的資源／語系鍵：

<div class="mc-data-table">

| 物品 | 語系鍵 |
| :--- | :--- |
| <img :src="withBase('/textures/item/custom/magic_system/mana_bottle.png')" width="24" alt="魔力瓶" /> **魔力瓶** | `items.magic_system.mana_bottle` |

</div>

---

相關頁面：[**魔力塊**](/items/mana-block)｜[**魔力球**](/creatures/mana-ball)｜[**魔力水晶**](/items/mana-orb)｜[**魔法武器**](/items/magic-weapons)｜[**迷宮遠征**](/mechanics/mode/infinite-labyrinth)

<script setup>
import { withBase } from 'vitepress'
</script>
