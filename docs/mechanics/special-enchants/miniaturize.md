# 迷你化

最高可突破至 **I 級**。穿著後會縮小體型，四件全套可縮小至原本的 60%。

## 附魔效果與機制

- **生效位置**：穿著盔甲時生效。
- **體型縮小**：每穿一件縮小 **10%** 體型，四件全套共縮小 **40%**。
- **適用對象**：盔甲座、玩家模型與撿了裝備的怪物穿上皆有效。

## 各等級數值與突破消耗

以下為在附魔突破台的單次突破消耗與成功率（單級附魔）：

| 等級 | 單件縮小 | 四件全套縮小 | 鑽石消耗 | 經驗等級消耗 | 成功率 |
| :---: | :---: | :---: | :---: | :---: | :---: |
| **I** | -10% | -40% | 96 | 6 | 75% |

## 可突破物品與對應精煉板

突破時須放入與目標裝備類型相符的 [**精煉板**](/items/refining-plates)（成功時消耗 ×1，失敗不扣除）：

| 可突破物品 | 對應精煉板 |
| :--- | :--- |
| 頭盔（含海龜殼） | <img :src="withBase('/textures/item/custom/enchant_breakthrough/plate/helmet.png')" width="22" alt="頭盔精煉板" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> 頭盔精煉板 |
| 胸甲 | <img :src="withBase('/textures/item/custom/enchant_breakthrough/plate/chestplate.png')" width="22" alt="胸甲精煉板" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> 胸甲精煉板 |
| 護腿 | <img :src="withBase('/textures/item/custom/enchant_breakthrough/plate/leggings.png')" width="22" alt="護腿精煉板" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> 護腿精煉板 |
| 靴子 | <img :src="withBase('/textures/item/custom/enchant_breakthrough/plate/boots.png')" width="22" alt="靴子精煉板" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> 靴子精煉板 |

## 獲取方式

**迷你化附魔石**（稀有度：**稀有**，金框、青色名稱）可透過以下管道取得：

- **[首領試煉](/mechanics/mode/boss-trial)**：通關後開啟 **[結算寶箱](/items/boss-trial-chest)** 依難度機率掉落。
- **[賽季獎勵](/mechanics/rank-live/rank)**：換季結算達 **王者（3,000 點以上）** 牌位時，系統會透過信件發放 **隨機附魔石 × 2**。

取得附魔石後，須於 [**附魔突破台**](/items/enchant-breakthrough-table) 進行突破才能將迷你化附魔套用至裝備上。

## 衝突與注意事項

- **互斥附魔**：與 [**巨大化**](/mechanics/special-enchants/giganticize) 互斥。若目標裝備已附有巨大化，突破前會跳出覆蓋確認提示；**成功時移除巨大化**並覆蓋為迷你化，**失敗時則保留**。
- **鐵砧與砂輪限制**：特殊附魔無法使用鐵砧合併、升級或轉移，且使用 **砂輪會直接磨除** 特殊附魔。

---

相關頁面：[**特殊附魔**](/mechanics/special-enchants)｜[**突破**](/mechanics/breakthrough)｜[**突破模擬器**](/tools/breakthrough-simulator)｜[**附魔突破台**](/items/enchant-breakthrough-table)｜[**精煉板**](/items/refining-plates)｜[**附魔石**](/items/enchant-stones)

<script setup>
import { withBase } from 'vitepress'
</script>
