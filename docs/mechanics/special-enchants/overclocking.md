# 超頻

最高可突破至 **V 級**。裝備於主手時可大幅提升挖掘工具的方塊破壞速度；突破至 [**魔法武器**](/items/magic-weapons) 時則可縮短招式的蓄力時間。

## 附魔效果與機制

- **生效位置**：主手持有時生效，**僅對玩家有效**。
- **挖掘工具**：方塊破壞速度每級增加 **20%**，1～5 級分別為 **+20%／+40%／+60%／+80%／+100%**。
- **魔法武器**：使用「[**道具精煉板**](/items/refining-plates)」即可突破超頻，每級縮短蓄力時間 **4%**（5 級共縮短 **20%**）。若想縮短技能冷卻時間，則須附原版附魔「效率」。

## 各等級數值與突破消耗

以下為各等級的實際效果與在附魔突破台的單次突破消耗／成功率（鑽石倍率 `×2.1`、經驗等級倍率 `×1.7`）：

| 等級 | 方塊破壞速度 | 魔法武器蓄力時間 | 鑽石消耗 | 經驗等級消耗 | 成功率 |
| :---: | :---: | :---: | :---: | :---: | :---: |
| **I** | +20% | -4% | 96 | 6 | 65% |
| **II** | +40% | -8% | 202 | 10 | 36% |
| **III** | +60% | -12% | 423 | 17 | 20% |
| **IV** | +80% | -16% | 889 | 29 | 11% |
| **V** | +100% | -20% | 1,867 | 50 | 6% |

## 可突破物品與對應精煉板

突破時須放入與目標裝備類型相符的 [**精煉板**](/items/refining-plates)（成功時消耗 ×1，失敗不扣除）：

| 可突破物品 | 對應精煉板 |
| :--- | :--- |
| 鎬 | <img :src="withBase('/textures/item/custom/enchant_breakthrough/plate/pickaxe.png')" width="22" alt="鎬精煉板" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> 鎬精煉板 |
| 斧 | <img :src="withBase('/textures/item/custom/enchant_breakthrough/plate/axe.png')" width="22" alt="斧精煉板" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> 斧精煉板 |
| 鏟 | <img :src="withBase('/textures/item/custom/enchant_breakthrough/plate/shovel.png')" width="22" alt="鏟精煉板" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> 鏟精煉板 |
| 鋤 | <img :src="withBase('/textures/item/custom/enchant_breakthrough/plate/hoe.png')" width="22" alt="鋤精煉板" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> 鋤精煉板 |
| 剪刀、網子、[魔法武器](/items/magic-weapons) | <img :src="withBase('/textures/item/custom/enchant_breakthrough/plate/tool.png')" width="22" alt="道具精煉板" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> 道具精煉板 |

## 獲取方式

**超頻附魔石**（稀有度：**稀有**，金框、青色名稱）可透過以下管道取得：

- **[首領試煉](/mechanics/mode/boss-trial)**：通關後開啟 **[結算寶箱](/items/boss-trial-chest)** 依難度機率掉落。
- **[賽季獎勵](/mechanics/rank-live/rank)**：換季結算達 **王者（3,000 點以上）** 牌位時，系統會透過信件發放 **隨機附魔石 × 2**。

取得附魔石後，須於 [**附魔突破台**](/items/enchant-breakthrough-table) 進行突破才能將超頻附魔套用至裝備上。

## 衝突與注意事項

- **互斥附魔**：與 **耐久**、**絲綢之觸**、**幸運** 互斥。若目標裝備已附有上述附魔，突破前會跳出覆蓋確認提示；**成功時移除原有互斥附魔**並覆蓋為超頻，**失敗時則保留**。
- **鐵砧與砂輪限制**：特殊附魔無法使用鐵砧合併、升級或轉移，且使用 **砂輪會直接磨除** 特殊附魔。

---

相關頁面：[**特殊附魔**](/mechanics/special-enchants)｜[**突破**](/mechanics/breakthrough)｜[**突破模擬器**](/tools/breakthrough-simulator)｜[**附魔突破台**](/items/enchant-breakthrough-table)｜[**精煉板**](/items/refining-plates)｜[**附魔石**](/items/enchant-stones)

<script setup>
import { withBase } from 'vitepress'
</script>
