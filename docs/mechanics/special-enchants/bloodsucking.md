# 吸血

最高可突破至 **IV 級**。近戰命中目標時，依造成傷害的一定比例回復自身生命值。

## 附魔效果與機制

- **生效位置**：近戰打中目標時生效（含矛的衝刺）。
- **回復比例**：1～4 級分別將造成傷害的 **4%／6%／8%／10%** 回復為生命值。
- **限制條件**：攻擊被擋下或取消時不回血，弓箭等遠程攻擊不算；**魔法武器的招式不會觸發**。

## 各等級數值與突破消耗

以下為各等級的實際效果與在附魔突破台的單次突破消耗／成功率（鑽石倍率 `×2.1`、經驗等級倍率 `×1.6`）：

| 等級 | 傷害回復生命比例 | 鑽石消耗 | 經驗等級消耗 | 成功率 |
| :---: | :---: | :---: | :---: | :---: |
| **I** | 4% | 48 | 5 | 70% |
| **II** | 6% | 101 | 8 | 42% |
| **III** | 8% | 212 | 13 | 25% |
| **IV** | 10% | 445 | 20 | 15% |

## 可突破物品與對應精煉板

突破時須放入與目標裝備類型相符的 [**精煉板**](/items/refining-plates)（成功時消耗 ×1，失敗不扣除）：

| 可突破物品 | 對應精煉板 |
| :--- | :--- |
| 劍 | <img :src="withBase('/textures/item/custom/enchant_breakthrough/plate/sword.png')" width="22" alt="劍精煉板" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> 劍精煉板 |
| 矛 | <img :src="withBase('/textures/item/custom/enchant_breakthrough/plate/spear.png')" width="22" alt="矛精煉板" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> 矛精煉板 |

## 獲取方式

**吸血附魔石**（稀有度：**一般**，鐵框、黃色名稱）可透過以下管道取得：

- **[首領試煉](/mechanics/mode/boss-trial)**：通關後開啟 **[結算寶箱](/items/boss-trial-chest)** 依難度機率掉落。
- **[賽季獎勵](/mechanics/rank-live/rank)**：換季結算達 **王者（3,000 點以上）** 牌位時，系統會透過信件發放 **隨機附魔石 × 2**。

取得附魔石後，須於 [**附魔突破台**](/items/enchant-breakthrough-table) 進行突破才能將吸血附魔套用至裝備上。

## 衝突與注意事項

- **互斥附魔**：與 **鋒利**、**節肢剋星**、**不死剋星** 互斥。若目標裝備已附有上述附魔，突破前會跳出覆蓋確認提示；**成功時移除原有互斥附魔**並覆蓋為吸血，**失敗時則保留**。
- **鐵砧與砂輪限制**：特殊附魔無法使用鐵砧合併、升級或轉移，且使用 **砂輪會直接磨除** 特殊附魔。

---

相關頁面：[**特殊附魔**](/mechanics/special-enchants)｜[**突破**](/mechanics/breakthrough)｜[**突破模擬器**](/tools/breakthrough-simulator)｜[**附魔突破台**](/items/enchant-breakthrough-table)｜[**精煉板**](/items/refining-plates)｜[**附魔石**](/items/enchant-stones)

<script setup>
import { withBase } from 'vitepress'
</script>
