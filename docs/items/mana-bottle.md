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

丟出魔力瓶碎開後會在落點掉出 [**魔力球**](/creatures/mana-ball)，主手或副手持有 [**魔力水晶**](/items/mana-orb) 靠近即可吸附補魔；完整的吸附、合併、水流推動與消失規則請參閱 **[魔力球](/creatures/mana-ball)**。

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
