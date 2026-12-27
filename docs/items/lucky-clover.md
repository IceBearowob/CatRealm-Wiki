# 幸運草

幸運草是一面**盾牌外觀**的奢侈品，可像盾牌一樣舉起格擋，物品說明上會印有指定玩家的紀念印記。

<figure class="mc-block-showcase">
  <img :src="withBase('/textures/item/custom/luxury_item/lucky_clover.png')" width="64" height="64" alt="幸運草" style="width:64px;height:64px" />
  <figcaption>幸運草</figcaption>
</figure>

## 外觀與功能

- **格擋功能**：外觀為盾牌造型，手持時可如同原版盾牌一樣舉起來格擋攻擊。
- **玩家印記**：物品說明會顯示「`印記 <玩家名稱>`」；**印記僅作紀念用途，不限制誰能持有或使用**。

## 基本資訊

| 項目 | 內容 |
| :--- | :--- |
| **遊戲內名稱** | 幸運草 |
| **所屬插件** | `luxuryitem` |
| **物品類型** | 奢侈品（盾牌外觀，可舉盾格擋） |
| **取得方式** | 管理員（OP）指令 [`/lucky <player>`](/commands/lucky)（完整指令：`/luxuryitem:lucky`），取得印有指定玩家印記的幸運草 |

---

相關頁面：[**`/lucky`**](/commands/lucky)｜[**系統貓炮**](/items/systemcat-cannon)

<script setup>
import { withBase } from 'vitepress'
</script>
