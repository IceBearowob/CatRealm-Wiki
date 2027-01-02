# 冰凍

最高可突破至 **III 級**。近戰命中目標時使敵人立即進入結冰狀態，等級越高持續時間越長。

## 附魔效果與機制

- **生效位置**：近戰打中目標時生效（含重錘的下墜重擊）。
- **結冰效果**：命中一下即凍滿（如同陷在粉雪裡會變慢，凍滿時持續受傷）。1～3 級每下延長結冰時間約 **5／6.25／7.5 秒**，可累加至最多約 **23.5 秒**。
- **限制條件**：弓箭及被擋下或取消的攻擊不算；**魔法武器的招式不會觸發**。

## 各等級數值與突破消耗

以下為各等級的實際效果與在附魔突破台的單次突破消耗／成功率（鑽石倍率 `×1.9`、經驗等級倍率 `×1.5`）：

| 等級 | 每下延長結冰時間 | 累計上限 | 鑽石消耗 | 經驗等級消耗 | 成功率 |
| :---: | :---: | :---: | :---: | :---: | :---: |
| **I** | 約 5 秒 | 約 23.5 秒 | 48 | 4 | 75% |
| **II** | 約 6.25 秒 | 約 23.5 秒 | 91 | 6 | 47% |
| **III** | 約 7.5 秒 | 約 23.5 秒 | 173 | 9 | 30% |

## 可突破物品與對應精煉板

突破時須放入與目標裝備類型相符的 [**精煉板**](/items/refining-plates)（成功時消耗 ×1，失敗不扣除）：

| 可突破物品 | 對應精煉板 |
| :--- | :--- |
| 劍 | <img :src="withBase('/textures/item/custom/enchant_breakthrough/plate/sword.png')" width="22" alt="劍精煉板" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> 劍精煉板 |
| 矛 | <img :src="withBase('/textures/item/custom/enchant_breakthrough/plate/spear.png')" width="22" alt="矛精煉板" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> 矛精煉板 |
| 重錘 | <img :src="withBase('/textures/item/custom/enchant_breakthrough/plate/mace.png')" width="22" alt="重錘精煉板" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> 重錘精煉板 |

## 獲取方式

**冰凍附魔石**（稀有度：**一般**，鐵框、黃色名稱）可透過以下管道取得：

- **[首領試煉](/mechanics/mode/boss-trial)**：通關後開啟 **[結算寶箱](/items/boss-trial-chest)** 依難度機率掉落。
- **[賽季獎勵](/mechanics/rank-live/rank)**：換季結算達 **王者（3,000 點以上）** 牌位時，系統會透過信件發放 **隨機附魔石 × 2**。

取得附魔石後，須於 [**附魔突破台**](/items/enchant-breakthrough-table) 進行突破才能將冰凍附魔套用至裝備上。

## 衝突與注意事項

- **互斥附魔**：與 **燃燒** 互斥。若目標裝備已附有上述附魔，突破前會跳出覆蓋確認提示；**成功時移除原有互斥附魔**並覆蓋為冰凍，**失敗時則保留**。
- **鐵砧與砂輪限制**：特殊附魔無法使用鐵砧合併、升級或轉移，且使用 **砂輪會直接磨除** 特殊附魔。

---

相關頁面：[**特殊附魔**](/mechanics/special-enchants)｜[**突破**](/mechanics/breakthrough)｜[**突破模擬器**](/tools/breakthrough-simulator)｜[**附魔突破台**](/items/enchant-breakthrough-table)｜[**精煉板**](/items/refining-plates)｜[**附魔石**](/items/enchant-stones)

<script setup>
import { withBase } from 'vitepress'
</script>
