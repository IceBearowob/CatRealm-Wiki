# 逐光疾走

最高可突破至 **III 級**。穿著於靴子並處於明亮環境時，會漸進提升移動速度。

## 附魔效果與機制

- **生效位置**：靴子穿著時生效。
- **加速效果**：站在亮度 **≥ 10** 處時，1～3 級移動速度增加 **25%／32.5%／40%**；速度會在約 **1.7～2.7 秒**內漸進增加或消退。

## 各等級數值與突破消耗

以下為各等級的實際效果與在附魔突破台的單次突破消耗／成功率（鑽石倍率 `×2.0`、經驗等級倍率 `×1.6`）：

| 等級 | 移動速度加成（亮度 ≥ 10） | 鑽石消耗 | 經驗等級消耗 | 成功率 |
| :---: | :---: | :---: | :---: | :---: |
| **I** | +25% | 96 | 6 | 70% |
| **II** | +32.5% | 192 | 10 | 37% |
| **III** | +40% | 384 | 15 | 20% |

## 可突破物品與對應精煉板

突破時須放入與目標裝備類型相符的 [**精煉板**](/items/refining-plates)（成功時消耗 ×1，失敗不扣除）：

| 可突破物品 | 對應精煉板 |
| :--- | :--- |
| 靴子 | <img :src="withBase('/textures/item/custom/enchant_breakthrough/plate/boots.png')" width="22" alt="靴子精煉板" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> 靴子精煉板 |

## 獲取方式

**逐光疾走附魔石**（稀有度：**一般**，鐵框、黃色名稱）可透過以下管道取得：

- **[首領試煉](/mechanics/mode/boss-trial)**：通關後開啟 **[結算寶箱](/items/boss-trial-chest)** 依難度機率掉落。
- **[賽季獎勵](/mechanics/rank-live/rank)**：換季結算達 **王者（3,000 點以上）** 牌位時，系統會透過信件發放 **隨機附魔石 × 2**。

取得附魔石後，須於 [**附魔突破台**](/items/enchant-breakthrough-table) 進行突破才能將逐光疾走附魔套用至裝備上。

## 衝突與注意事項

- **互斥附魔**：與 **靈魂疾走** 互斥。若目標裝備已附有上述附魔，突破前會跳出覆蓋確認提示；**成功時移除原有互斥附魔**並覆蓋為逐光疾走，**失敗時則保留**。
- **鐵砧與砂輪限制**：特殊附魔無法使用鐵砧合併、升級或轉移，且使用 **砂輪會直接磨除** 特殊附魔。

---

相關頁面：[**特殊附魔**](/mechanics/special-enchants)｜[**突破**](/mechanics/breakthrough)｜[**突破模擬器**](/tools/breakthrough-simulator)｜[**附魔突破台**](/items/enchant-breakthrough-table)｜[**精煉板**](/items/refining-plates)｜[**附魔石**](/items/enchant-stones)

<script setup>
import { withBase } from 'vitepress'
</script>
