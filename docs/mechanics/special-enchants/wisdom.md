# 智慧

最高可突破至 **V 級**。擊殺一般生物時提升掉落的經驗值。

## 附魔效果與機制

- **生效位置**：主手持有時生效。
- **經驗加成**：擊殺生物時，1～5 級掉落經驗值分別增加 **10%／20%／30%／40%／50%**（四捨五入）。
- **限制條件**：**終界龍與凋零怪**不適用。

## 各等級數值與突破消耗

以下為各等級的實際效果與在附魔突破台的單次突破消耗／成功率（鑽石倍率 `×1.9`、經驗等級倍率 `×1.6`）：

| 等級 | 掉落經驗值加成 | 鑽石消耗 | 經驗等級消耗 | 成功率 |
| :---: | :---: | :---: | :---: | :---: |
| **I** | +10% | 48 | 3 | 75% |
| **II** | +20% | 91 | 5 | 50% |
| **III** | +30% | 173 | 8 | 34% |
| **IV** | +40% | 329 | 12 | 22% |
| **V** | +50% | 626 | 20 | 15% |

## 可突破物品與對應精煉板

突破時須放入與目標裝備類型相符的 [**精煉板**](/items/refining-plates)（成功時消耗 ×1，失敗不扣除）：

| 可突破物品 | 對應精煉板 |
| :--- | :--- |
| 劍 | <img :src="withBase('/textures/item/custom/enchant_breakthrough/plate/sword.png')" width="22" alt="劍精煉板" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> 劍精煉板 |
| 矛 | <img :src="withBase('/textures/item/custom/enchant_breakthrough/plate/spear.png')" width="22" alt="矛精煉板" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> 矛精煉板 |

## 獲取方式

**智慧附魔石**（稀有度：**一般**，鐵框、黃色名稱）可透過以下管道取得：

- **[首領試煉](/mechanics/mode/boss-trial)**：通關後開啟 **[結算寶箱](/items/boss-trial-chest)** 依難度機率掉落。
- **[賽季獎勵](/mechanics/rank-live/rank)**：換季結算達 **王者（3,000 點以上）** 牌位時，系統會透過信件發放 **隨機附魔石 × 2**。

取得附魔石後，須於 [**附魔突破台**](/items/enchant-breakthrough-table) 進行突破才能將智慧附魔套用至裝備上。

## 衝突與注意事項

- **互斥附魔**：無互斥附魔。
- **鐵砧與砂輪限制**：特殊附魔無法使用鐵砧合併、升級或轉移，且使用 **砂輪會直接磨除** 特殊附魔。

---

相關頁面：[**特殊附魔**](/mechanics/special-enchants)｜[**突破**](/mechanics/breakthrough)｜[**突破模擬器**](/tools/breakthrough-simulator)｜[**附魔突破台**](/items/enchant-breakthrough-table)｜[**精煉板**](/items/refining-plates)｜[**附魔石**](/items/enchant-stones)

<script setup>
import { withBase } from 'vitepress'
</script>
