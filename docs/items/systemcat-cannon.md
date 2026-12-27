# 系統貓炮

<div class="mc-item-overview">
<div class="mc-item-intro">

系統貓炮（遊戲內名稱「**系統貓砲！**」）是一把奢侈品大砲，物品說明上會刻有一行指定文字。主手右鍵可消耗原版魚類，從眼前發射會追擊敵人的縮小版**砲彈系統貓**。

<div class="mc-block-showcase-group">
  <figure class="mc-block-showcase">
    <img :src="withBase('/textures/item/custom/luxury_item/systemcat_cannon.png')" width="64" height="64" alt="系統貓砲！" style="width:64px;height:64px" />
    <figcaption>系統貓砲！</figcaption>
  </figure>
  <figure class="mc-block-showcase">
    <img :src="withBase('/textures/emoji/mob/cannon_system_cat.png')" width="64" height="64" alt="砲彈系統貓" style="width:64px;height:64px" />
    <figcaption>砲彈系統貓</figcaption>
  </figure>
</div>

</div>
<div class="mc-item-infobox">

| 項目 | 資料 |
| :--- | :--- |
| 類型 | 奢侈品武器 |
| 所屬插件 | `luxuryitem` |
| 耐久度上限 | 2,000 |
| 可堆疊數量 | 1 |
| 正常遊玩是否可以獲得 | 不可以（僅管理員指令） |

</div>
</div>

## 獲取方式

- 管理員（OP）指令 [`/syscat [<內文>]`](/commands/syscat)（完整指令：`/luxuryitem:syscat`），取得刻上指定文字的系統貓砲。

## 使用方法

主手拿著系統貓砲！按**右鍵**，會從眼前射出一隻縮小的**砲彈系統貓**並喊出「**去吧！系統貓！**」：

| 項目 | 規格 |
| :--- | :--- |
| **彈藥消耗** | 每發消耗 **1 條魚**（原版任一種魚皆可，**優先扣除副手**，其次為背包；創造模式免消耗） |
| **發射間隔** | **0.25 秒** |
| **耐久度上限** | **2,000** |
| **單發耐久消耗** | **5 點** |
| **發射權限** | 須位於具備「**生成實體**」權限的區域（見 [**領地設定**](/mechanics/land/config)） |

### 失敗提示訊息

| 提示訊息 | 觸發條件 |
| :--- | :--- |
| `缺少魚` | 副手與背包中皆沒有可用的原版魚 |
| `空間不足` | 眼前發射空間不足，無法生成砲彈系統貓 |

## 其他

### 砲彈系統貓行為

- **飛行與存留**：沿拋物線射出，撞到生物或方塊後落地，落地 **10 秒**後消失。
- **生命值**：**12 點**（6 顆心）。
- **攻擊能力**：撞到的生物會被牠追著打，**每秒 1 下、每下 6 點傷害**（計為**投射物傷害**；攻擊玩家須該區域允許 PVP）。
- **協作索敵**：沒有目標時會在附近亂跑，並會自動接手 **8 格內**同一個人射出的其他砲彈系統貓的目標。

## 物品 ID

暫無公開物品 ID（透過 [`/syscat`](/commands/syscat) 生成）。

---

相關頁面：[**`/syscat`**](/commands/syscat)｜[**幸運草**](/items/lucky-clover)｜[**領地設定**](/mechanics/land/config)

<script setup>
import { withBase } from 'vitepress'
</script>
