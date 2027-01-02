# 連跳

最高可突破至 **V 級**。穿著於靴子時可在空中進行連續跳躍，落地後重置次數。

## 附魔效果與機制

- **生效位置**：靴子穿著時生效，**僅對玩家有效**。
- **連跳機制**：空中可再跳躍 **1～5 次**（等同等級），落地後重置。每次力道約平常起跳 **2 倍**，按方向鍵會往該方向推進，受跳躍提升效果加成。
- **限制條件**：飛行或鞘翅滑翔中不可用。

## 各等級數值與突破消耗

以下為各等級的實際效果與在附魔突破台的單次突破消耗／成功率（鑽石倍率 `×2.1`、經驗等級倍率 `×1.6`；此附魔成功率為特例數值，不套用等比公式）：

| 等級 | 空中額外跳躍次數 | 鑽石消耗 | 經驗等級消耗 | 成功率 |
| :---: | :---: | :---: | :---: | :---: |
| **I** | 1 次 | 64 | 5 | 70% |
| **II** | 2 次 | 134 | 8 | 45% |
| **III** | 3 次 | 282 | 13 | 28% |
| **IV** | 4 次 | 593 | 20 | 17% |
| **V** | 5 次 | 1,245 | 33 | 10% |

## 可突破物品與對應精煉板

突破時須放入與目標裝備類型相符的 [**精煉板**](/items/refining-plates)（成功時消耗 ×1，失敗不扣除）：

| 可突破物品 | 對應精煉板 |
| :--- | :--- |
| 靴子 | <img :src="withBase('/textures/item/custom/enchant_breakthrough/plate/boots.png')" width="22" alt="靴子精煉板" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> 靴子精煉板 |

## 獲取方式

**連跳附魔石**（稀有度：**稀有**，金框、青色名稱）可透過以下管道取得：

- **[首領試煉](/mechanics/mode/boss-trial)**：通關後開啟 **[結算寶箱](/items/boss-trial-chest)** 依難度機率掉落。
- **[賽季獎勵](/mechanics/rank-live/rank)**：換季結算達 **王者（3,000 點以上）** 牌位時，系統會透過信件發放 **隨機附魔石 × 2**。

取得附魔石後，須於 [**附魔突破台**](/items/enchant-breakthrough-table) 進行突破才能將連跳附魔套用至裝備上。

## 衝突與注意事項

- **互斥附魔**：無互斥附魔。
- **鐵砧與砂輪限制**：特殊附魔無法使用鐵砧合併、升級或轉移，且使用 **砂輪會直接磨除** 特殊附魔。

---

相關頁面：[**特殊附魔**](/mechanics/special-enchants)｜[**突破**](/mechanics/breakthrough)｜[**突破模擬器**](/tools/breakthrough-simulator)｜[**附魔突破台**](/items/enchant-breakthrough-table)｜[**精煉板**](/items/refining-plates)｜[**附魔石**](/items/enchant-stones)

<script setup>
import { withBase } from 'vitepress'
</script>
