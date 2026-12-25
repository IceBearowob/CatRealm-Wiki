# 魔力球

魔力球是貓域伺服器用來補充 [**魔力水晶**](/items/mana-orb) 的場地實體，外觀依魔力多寡分為**小、中、大**三種尺寸。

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

## 產生來源

| 來源 | 說明 |
| :--- | :--- |
| **[迷宮遠征](/mechanics/mode/infinite-labyrinth)** | 打倒一般小怪掉落 **9.6 點**、寶箱怪或一般精英 **19.2 點**、最終關主（無光君主）**80 點**，清完一層額外 **48 點** |
| **[魔力瓶](/items/mana-bottle)** | 丟出碎開後會在落點掉出魔力球（1 個 [**魔力塊**](/items/mana-block) 可合成 9 個魔力瓶；迷宮遠征寶箱、罐子與遺骸也可取得） |
| **[魔力空島](/mechanics/land/special-islands#魔力空島)** | 站在魔力空島領地上（包含別人的）時，身邊每 **4 秒**冒出一顆 **40 點**的魔力球，附近最多 **5 顆**；以魔法打中目標後 **10 秒**內不會冒出新的 |

## 行為與規則

- **吸附與補給**：**主手或副手**拿著 [**魔力水晶**](/items/mana-orb) 靠近魔力球即會吸附，且**只補充缺少的魔力**，剩餘的部分會留在地上。施放 [**魔法武器**](/items/magic-weapons) 時，魔力水晶仍須放在**副手**。
- **合併與移動**：多顆魔力球靠近時會**自動合併**，也會被**水流推動**。
- **存活時間**：掉落後超過 **5 分鐘**即會消失。

## 資料

以下列出魔力球三種尺寸對應的模型貼圖路徑：

<div class="mc-data-table">

| 外觀 | 貼圖鍵 |
| :--- | :--- |
| <img :src="withBase('/textures/item/custom/magic_system/mana_ball/s.png')" width="24" alt="魔力球（小）" /> **魔力球（小）** | `item/custom/magic_system/mana_ball/s` |
| <img :src="withBase('/textures/item/custom/magic_system/mana_ball/m.png')" width="24" alt="魔力球（中）" /> **魔力球（中）** | `item/custom/magic_system/mana_ball/m` |
| <img :src="withBase('/textures/item/custom/magic_system/mana_ball/l.png')" width="24" alt="魔力球（大）" /> **魔力球（大）** | `item/custom/magic_system/mana_ball/l` |

</div>

---

相關頁面：[**魔力水晶**](/items/mana-orb)｜[**魔力瓶**](/items/mana-bottle)｜[**魔力塊**](/items/mana-block)｜[**魔法武器**](/items/magic-weapons)｜[**迷宮遠征**](/mechanics/mode/infinite-labyrinth)｜[**特殊空島・魔力空島**](/mechanics/land/special-islands#魔力空島)

<script setup>
import { withBase } from 'vitepress'
</script>
