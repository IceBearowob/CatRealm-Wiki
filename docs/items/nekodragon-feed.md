# 貓龍成長餐

貓龍成長餐是專門用來讓 [**貓龍**](/creatures/nekodragon) 成長的道具，最多可餵食 **50 份**。透過累積份數可依序解鎖**龍女**、**龍態**與**龍態大絕**，並持續強化龍態的體型、最大血量與屬性招式。

<figure class="mc-block-showcase">
  <img :src="withBase('/textures/item/custom/nekodragon/feed.png')" width="64" height="64" alt="貓龍成長餐" style="width:64px;height:64px" />
  <figcaption>貓龍成長餐</figcaption>
</figure>

## 取得方式

- [**鑽石抽獎**](/mechanics/raffle/diamond)：單項出現機率 **`0.50%`**（花費與模式詳見 [**鑽石抽獎**](/mechanics/raffle/diamond)，也可先使用 [**鑽石抽獎模擬器**](/tools/diamond-raffle-simulator) 體驗）。
- **測試服／管理員指令**：可透過 `/special item nekodragon_feed` 取得（見 [**`/special item`**](/commands/special-items#general)）。

## 餵食方式與規則

- **適用型態**：**小貓龍**、**龍女**與**龍態**三種型態皆可直接手持成長餐按**右鍵**餵食，每隻貓龍最多吃滿 **50 份**。
- **進度顯示**：主手持貓龍成長餐時，**16 格內**持有 [**龍哨子**](/items/nekodragon-whistle) 的貓龍旁會顯示目前進度（`已吃份數 / 50`）。
- **冷卻與不消耗條件**：進食動畫結束前無法連續餵食；貓龍處於**飛行中**、**被騎乘**或**倒下**狀態時不會收下，吃不下時**不會消耗**成長餐。
- **龍態額外效果**：每份成長餐皆會讓龍態體型變大、最大血量增加（**40～200**）並**補上新增的血量**，同時額外回復 **1/4** 血量。

> [!NOTE] 與點心、貓薄荷的差異
> 餵食一般點心（如魚類、餅乾、肉類）或 [**貓薄荷**](/items/catnip) 只會增加好感度與互動反應，**不會推進成長進度**；只有貓龍成長餐會計入 50 份成長門檻。

## 成長門檻一覽

| 累積份數 | 解鎖內容 |
| :---: | :--- |
| **0 份** | **小貓龍**（剛孵出） |
| **20 份** | **龍女**（類人型） |
| **40 份** | **龍**（龍態，可騎乘與參戰） |
| **50 份** | **龍態大絕** |

各型態能力、大絕觸發條件與冷卻細節請參閱 [**貓龍・三種型態與成長**](/creatures/nekodragon#三種型態與成長) 與 [**大絕發動條件與首領抗控**](/creatures/nekodragon#大絕發動條件與首領抗控)。

## 物品屬性與 ID

| 項目 | 內容 |
| :--- | :--- |
| **稀有度** | 史詩 |
| **最大堆疊數** | **64** |

<div class="mc-data-table">

| 物品 | 物品 ID |
| :--- | :--- |
| <img :src="withBase('/textures/item/custom/nekodragon/feed.png')" width="24" alt="貓龍成長餐" /> **貓龍成長餐** | `nekodragon_feed` |

</div>

---

相關頁面：[**貓龍**](/creatures/nekodragon)｜[**龍蛋孵化機**](/items/nekodragon-incubator)｜[**龍哨子**](/items/nekodragon-whistle)｜[**鑽石抽獎**](/mechanics/raffle/diamond)｜[**鑽石抽獎模擬器**](/tools/diamond-raffle-simulator)｜[**`/special item`**](/commands/special-items#general)

<script setup>
import { withBase } from 'vitepress'
</script>
