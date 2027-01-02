# 穩重潛行

最高可突破至 **III 級**。穿著於護腿並在潛行時，以降低移動速度為代價獲得額外減傷。

## 附魔效果與機制

- **生效位置**：護腿穿著並潛行時生效。
- **減傷與減速**：1～3 級減傷 **10%／15%／20%** 並減少 **60%** 移動速度。減傷在扣完盔甲與保護附魔後計算，不減摔落、溺水、飢餓、魔法等無視盔甲的傷害；與「[**獻祭經驗**](/mechanics/special-enchants/sacrifice_experience)」同時穿著時兩者減傷相乘。
- **限制條件**：身上有 **虛弱** 效果時不會觸發。

## 各等級數值與突破消耗

以下為各等級的實際效果與在附魔突破台的單次突破消耗／成功率（鑽石倍率 `×1.8`、經驗等級倍率 `×1.5`）：

| 等級 | 潛行減傷 | 潛行移動速度 | 鑽石消耗 | 經驗等級消耗 | 成功率 |
| :---: | :---: | :---: | :---: | :---: | :---: |
| **I** | 10% | -60% | 32 | 3 | 80% |
| **II** | 15% | -60% | 58 | 5 | 53% |
| **III** | 20% | -60% | 104 | 7 | 35% |

## 可突破物品與對應精煉板

突破時須放入與目標裝備類型相符的 [**精煉板**](/items/refining-plates)（成功時消耗 ×1，失敗不扣除）：

| 可突破物品 | 對應精煉板 |
| :--- | :--- |
| 護腿 | <img :src="withBase('/textures/item/custom/enchant_breakthrough/plate/leggings.png')" width="22" alt="護腿精煉板" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> 護腿精煉板 |

## 獲取方式

**穩重潛行附魔石**（稀有度：**一般**，鐵框、黃色名稱）可透過以下管道取得：

- **[首領試煉](/mechanics/mode/boss-trial)**：通關後開啟 **[結算寶箱](/items/boss-trial-chest)** 依難度機率掉落。
- **[賽季獎勵](/mechanics/rank-live/rank)**：換季結算達 **王者（3,000 點以上）** 牌位時，系統會透過信件發放 **隨機附魔石 × 2**。

取得附魔石後，須於 [**附魔突破台**](/items/enchant-breakthrough-table) 進行突破才能將穩重潛行附魔套用至裝備上。

## 衝突與注意事項

- **互斥附魔**：與 **迅捷潛行** 互斥。若目標裝備已附有上述附魔，突破前會跳出覆蓋確認提示；**成功時移除原有互斥附魔**並覆蓋為穩重潛行，**失敗時則保留**。
- **鐵砧與砂輪限制**：特殊附魔無法使用鐵砧合併、升級或轉移，且使用 **砂輪會直接磨除** 特殊附魔。

---

相關頁面：[**特殊附魔**](/mechanics/special-enchants)｜[**突破**](/mechanics/breakthrough)｜[**突破模擬器**](/tools/breakthrough-simulator)｜[**附魔突破台**](/items/enchant-breakthrough-table)｜[**精煉板**](/items/refining-plates)｜[**附魔石**](/items/enchant-stones)

<script setup>
import { withBase } from 'vitepress'
</script>
