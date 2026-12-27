# 幸運草

<div class="mc-item-overview">
<div class="mc-item-intro">

幸運草是一面**盾牌外觀**的奢侈品，可像盾牌一樣舉起格擋，物品說明上會印有指定玩家的紀念印記。

<figure class="mc-block-showcase">
  <img :src="withBase('/textures/item/custom/luxury_item/lucky_clover.png')" width="64" height="64" alt="幸運草" style="width:64px;height:64px" />
  <figcaption>幸運草</figcaption>
</figure>

</div>
<div class="mc-item-infobox">

| 項目 | 資料 |
| :--- | :--- |
| 類型 | 奢侈品（盾牌外觀） |
| 所屬插件 | `luxuryitem` |
| 可堆疊數量 | 1 |
| 正常遊玩是否可以獲得 | 不可以（僅管理員指令） |

</div>
</div>

## 獲取方式

- 管理員（OP）指令 [`/lucky <player>`](/commands/lucky)（完整指令：`/luxuryitem:lucky`），取得印有指定玩家印記的幸運草。

## 使用方法

- **格擋功能**：外觀為盾牌造型，手持時可如同原版盾牌一樣舉起來格擋攻擊。
- **玩家印記**：物品說明會顯示「`印記 <玩家名稱>`」；**印記僅作紀念用途，不限制誰能持有或使用**。

## 物品 ID

暫無公開物品 ID（透過 [`/lucky`](/commands/lucky) 生成）。

---

相關頁面：[**`/lucky`**](/commands/lucky)｜[**系統貓炮**](/items/systemcat-cannon)

<script setup>
import { withBase } from 'vitepress'
</script>
