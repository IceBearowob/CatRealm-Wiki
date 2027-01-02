# 礦石熔煉

最高可突破至 **I 級**。挖掘指定礦石時直接掉落熔煉後的成品，並保留幸運附魔的掉落加成。

## 附魔效果與機制

- **生效位置**：主手持有鎬挖掘時生效，僅作用於指定礦石方塊（數量不變，保留幸運加成）。
- **鐵礦、銅礦、金礦**（含深板岩變體）：直接掉落對應礦錠。
- **鐵／銅／金原礦方塊**：直接掉落鐵／銅／金方塊。
- **地獄金礦**：無論原本掉幾粒金粒，皆統一換成 **1 個金錠**。
- **遠古遺骸**：直接掉落獄髓碎片。其他方塊不受影響。

## 各等級數值與突破消耗

以下為在附魔突破台的單次突破消耗與成功率（單級附魔）：

| 等級 | 效果 | 鑽石消耗 | 經驗等級消耗 | 成功率 |
| :---: | :--- | :---: | :---: | :---: |
| **I** | 挖掘指定礦石直接掉落熔煉後成品（保留幸運加成） | 256 | 15 | 60% |

## 可突破物品與對應精煉板

突破時須放入與目標裝備類型相符的 [**精煉板**](/items/refining-plates)（成功時消耗 ×1，失敗不扣除）：

| 可突破物品 | 對應精煉板 |
| :--- | :--- |
| 鎬 | <img :src="withBase('/textures/item/custom/enchant_breakthrough/plate/pickaxe.png')" width="22" alt="鎬精煉板" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> 鎬精煉板 |

## 獲取方式

**礦石熔煉附魔石**（稀有度：**一般**，鐵框、黃色名稱）可透過以下管道取得：

- **[首領試煉](/mechanics/mode/boss-trial)**：通關後開啟 **[結算寶箱](/items/boss-trial-chest)** 依難度機率掉落。
- **[賽季獎勵](/mechanics/rank-live/rank)**：換季結算達 **王者（3,000 點以上）** 牌位時，系統會透過信件發放 **隨機附魔石 × 2**。

取得附魔石後，須於 [**附魔突破台**](/items/enchant-breakthrough-table) 進行突破才能將礦石熔煉附魔套用至裝備上。

## 衝突與注意事項

- **互斥附魔**：與 **絲綢之觸** 互斥。若目標裝備已附有上述附魔，突破前會跳出覆蓋確認提示；**成功時移除原有互斥附魔**並覆蓋為礦石熔煉，**失敗時則保留**。
- **鐵砧與砂輪限制**：特殊附魔無法使用鐵砧合併、升級或轉移，且使用 **砂輪會直接磨除** 特殊附魔。

---

相關頁面：[**特殊附魔**](/mechanics/special-enchants)｜[**突破**](/mechanics/breakthrough)｜[**突破模擬器**](/tools/breakthrough-simulator)｜[**附魔突破台**](/items/enchant-breakthrough-table)｜[**精煉板**](/items/refining-plates)｜[**附魔石**](/items/enchant-stones)

<script setup>
import { withBase } from 'vitepress'
</script>
