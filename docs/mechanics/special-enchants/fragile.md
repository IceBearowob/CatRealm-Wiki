# 脆弱

最高可突破至 **III 級**。以大幅降低最大生命值為代價，換取高額的常駐攻擊傷害加成。

## 附魔效果與機制

- **生效位置**：胸甲穿著時生效。
- **數值取捨**：1～3 級最大生命值減少 **6／12／18**（3／6／9 顆心），同時攻擊傷害增加 **3／6／9**。

## 各等級數值與突破消耗

以下為各等級的實際效果與在附魔突破台的單次突破消耗／成功率（鑽石倍率 `×2.2`、經驗等級倍率 `×1.7`）：

| 等級 | 最大生命值 | 攻擊傷害 | 鑽石消耗 | 經驗等級消耗 | 成功率 |
| :---: | :---: | :---: | :---: | :---: | :---: |
| **I** | -6（3 顆心） | +3 | 160 | 8 | 60% |
| **II** | -12（6 顆心） | +6 | 352 | 14 | 30% |
| **III** | -18（9 顆心） | +9 | 774 | 23 | 15% |

## 可突破物品與對應精煉板

突破時須放入與目標裝備類型相符的 [**精煉板**](/items/refining-plates)（成功時消耗 ×1，失敗不扣除）：

| 可突破物品 | 對應精煉板 |
| :--- | :--- |
| 胸甲 | <img :src="withBase('/textures/item/custom/enchant_breakthrough/plate/chestplate.png')" width="22" alt="胸甲精煉板" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> 胸甲精煉板 |

## 獲取方式

**脆弱附魔石**（稀有度：**一般**，鐵框、黃色名稱）可透過以下管道取得：

- **[首領試煉](/mechanics/mode/boss-trial)**：通關後開啟 **[結算寶箱](/items/boss-trial-chest)** 依難度機率掉落。
- **[賽季獎勵](/mechanics/rank-live/rank)**：換季結算達 **王者（3,000 點以上）** 牌位時，系統會透過信件發放 **隨機附魔石 × 2**。

取得附魔石後，須於 [**附魔突破台**](/items/enchant-breakthrough-table) 進行突破才能將脆弱附魔套用至裝備上。

## 衝突與注意事項

- **互斥附魔**：無互斥附魔。
- **鐵砧與砂輪限制**：特殊附魔無法使用鐵砧合併、升級或轉移，且使用 **砂輪會直接磨除** 特殊附魔。

---

相關頁面：[**特殊附魔**](/mechanics/special-enchants)｜[**突破**](/mechanics/breakthrough)｜[**突破模擬器**](/tools/breakthrough-simulator)｜[**附魔突破台**](/items/enchant-breakthrough-table)｜[**精煉板**](/items/refining-plates)｜[**附魔石**](/items/enchant-stones)

<script setup>
import { withBase } from 'vitepress'
</script>
