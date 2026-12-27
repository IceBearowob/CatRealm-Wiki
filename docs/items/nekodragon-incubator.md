# 龍蛋孵化機

龍蛋孵化機是用來孵化專屬跟隨寵物 [**貓龍**](/creatures/nekodragon) 的方塊裝置。伺服器內**直接放置原版龍蛋不會孵化**，必須透過龍蛋孵化機放置於符合條件的領地並等待孵化完成。

<div class="mc-block-showcase-group">
  <figure class="mc-block-showcase">
    <img :src="withBase('/textures/block/custom/nekodragon_incubator.png')" width="64" height="64" alt="龍蛋孵化機" style="width:64px;height:64px" />
    <figcaption>龍蛋孵化機</figcaption>
  </figure>
  <figure class="mc-block-showcase">
    <img :src="withBase('/textures/block/dragon_egg.png')" width="64" height="64" alt="龍蛋" style="width:64px;height:64px" />
    <figcaption>龍蛋（原版）</figcaption>
  </figure>
  <figure class="mc-block-showcase">
    <img :src="withBase('/textures/item/custom/nekodragon/egg_shell.png')" width="64" height="64" alt="龍蛋殼" style="width:64px;height:64px" />
    <figcaption>龍蛋殼（孵化後掉落）</figcaption>
  </figure>
</div>

## 取得方式

- **測試服／管理員指令**：可透過 `/special item nekodragon_incubator` 取得（見 [**`/special item`**](/commands/special-items#general)）。
- **原版龍蛋參考來源**：每座 [**迷你終界主島**](/mechanics/land/special-islands) 首次打倒迷你終界龍時，台座頂端會出現 **1 顆龍蛋**。

## 孵化流程與規則

1. **領地權限**：將龍蛋孵化機放置在具備「**建造方塊**」權限的領地上（見 [**領地設定**](/mechanics/land/config)）。
2. **區塊載入計時**：孵化時間為 **20 分鐘**，僅在該區塊有載入時才會計時；**看著孵化機即可顯示剩餘時間**。
3. **孵化完成**：時間一到會孵出一隻坐著的 **小貓龍**（幼態，0 份成長餐），同時掉出記著該隻貓龍的 **龍蛋殼**。
4. **合成龍哨子**：將掉落的 **龍蛋殼** 放入工作台，即可合成綁定該隻貓龍的 [**龍哨子**](/items/nekodragon-whistle)。

### 放置保護與例外處理

- **挖掉歸零**：挖掘會掉回龍蛋孵化機本身，但**孵化進度會歸零**。
- **方塊保護**：**活塞推不動**、**爆炸炸不掉**。
- **生成受阻**：若貓龍生成被擋下而無法孵出，會自動**退回最後 1 分鐘**再重新嘗試。

> [!TIP] 龍蛋殼掉落保護
> 掉落的**龍蛋殼**不會自然消失且免疫爆炸、火焰與岩漿，但**落入虛空會永久消失**；完整特性詳見 [**龍哨子・物品特性與掉落保護**](/items/nekodragon-whistle#物品特性與掉落保護)。

## 孵化屬性色系機率

物品說明標示各屬性孵化機率為**火焰、冰凍、風暴、雷暴、土石合計 95%**（各 **19%**）、**虛空 5%**；遇見各屬性貓龍即可解鎖 [**生物圖鑑**](/guide/creature) 對應條目。六種色系的招式、大絕與生怪蛋外觀請參閱 [**貓龍・六種屬性招式與大絕一覽**](/creatures/nekodragon#六種屬性招式與大絕一覽)。

## 物品屬性與 ID

| 項目 | 內容 |
| :--- | :--- |
| **稀有度** | 史詩 |
| **最大堆疊數** | **1**（不可堆疊） |

<div class="mc-data-table">

| 物品 | 物品 ID |
| :--- | :--- |
| <img :src="withBase('/textures/block/custom/nekodragon_incubator.png')" width="24" alt="龍蛋孵化機" /> **龍蛋孵化機** | `nekodragon_incubator` |

</div>

---

相關頁面：[**貓龍**](/creatures/nekodragon)｜[**龍哨子**](/items/nekodragon-whistle)｜[**貓龍成長餐**](/items/nekodragon-feed)｜[**生物圖鑑**](/guide/creature)｜[**特殊空島**](/mechanics/land/special-islands)｜[**領地設定**](/mechanics/land/config)｜[**`/special item`**](/commands/special-items#general)

<script setup>
import { withBase } from 'vitepress'
</script>
