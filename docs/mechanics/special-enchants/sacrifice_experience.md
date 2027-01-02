# 獻祭經驗

最高可突破至 **I 級**。擁有經驗值時，穿著後能以扣除經驗點數為代價獲得額外減傷。

## 附魔效果與機制

- **生效位置**：穿著盔甲且身上有經驗值時生效，**僅對玩家有效**。
- **減傷比例**：每穿一件減少 **3%** 所受傷害（四件共 **12%**）。減傷在扣完盔甲與保護附魔後計算，不減摔落、溺水、飢餓、魔法等無視盔甲的傷害；與「[**穩重潛行**](/mechanics/special-enchants/steady_sneak)」同時穿著時兩者減傷相乘。
- **經驗消耗**：每次受傷扣除經驗點數為 `實際傷害 × 件數 × 1.6%`（無條件進位，通常 1 點），致命傷不扣；經驗耗盡時無效。

## 各等級數值與突破消耗

以下為在附魔突破台的單次突破消耗與成功率（單級附魔）：

| 等級 | 單件減傷 | 四件全套減傷 | 鑽石消耗 | 經驗等級消耗 | 成功率 |
| :---: | :---: | :---: | :---: | :---: | :---: |
| **I** | 3% | 12% | 64 | 5 | 80% |

## 可突破物品與對應精煉板

突破時須放入與目標裝備類型相符的 [**精煉板**](/items/refining-plates)（成功時消耗 ×1，失敗不扣除）：

| 可突破物品 | 對應精煉板 |
| :--- | :--- |
| 頭盔（含海龜殼） | <img :src="withBase('/textures/item/custom/enchant_breakthrough/plate/helmet.png')" width="22" alt="頭盔精煉板" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> 頭盔精煉板 |
| 胸甲 | <img :src="withBase('/textures/item/custom/enchant_breakthrough/plate/chestplate.png')" width="22" alt="胸甲精煉板" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> 胸甲精煉板 |
| 護腿 | <img :src="withBase('/textures/item/custom/enchant_breakthrough/plate/leggings.png')" width="22" alt="護腿精煉板" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> 護腿精煉板 |
| 靴子 | <img :src="withBase('/textures/item/custom/enchant_breakthrough/plate/boots.png')" width="22" alt="靴子精煉板" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> 靴子精煉板 |

## 獲取方式

**獻祭經驗附魔石**（稀有度：**一般**，鐵框、黃色名稱）可透過以下管道取得：

- **[首領試煉](/mechanics/mode/boss-trial)**：通關後開啟 **[結算寶箱](/items/boss-trial-chest)** 依難度機率掉落。
- **[賽季獎勵](/mechanics/rank-live/rank)**：換季結算達 **王者（3,000 點以上）** 牌位時，系統會透過信件發放 **隨機附魔石 × 2**。

取得附魔石後，須於 [**附魔突破台**](/items/enchant-breakthrough-table) 進行突破才能將獻祭經驗附魔套用至裝備上。

## 衝突與注意事項

- **互斥附魔**：與 **尖刺** 互斥。若目標裝備已附有上述附魔，突破前會跳出覆蓋確認提示；**成功時移除原有互斥附魔**並覆蓋為獻祭經驗，**失敗時則保留**。
- **鐵砧與砂輪限制**：特殊附魔無法使用鐵砧合併、升級或轉移，且使用 **砂輪會直接磨除** 特殊附魔。

---

相關頁面：[**特殊附魔**](/mechanics/special-enchants)｜[**突破**](/mechanics/breakthrough)｜[**突破模擬器**](/tools/breakthrough-simulator)｜[**附魔突破台**](/items/enchant-breakthrough-table)｜[**精煉板**](/items/refining-plates)｜[**附魔石**](/items/enchant-stones)

<script setup>
import { withBase } from 'vitepress'
</script>
