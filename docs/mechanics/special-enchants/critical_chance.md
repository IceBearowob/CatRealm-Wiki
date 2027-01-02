# 爆擊可能

最高可突破至 **IV 級**。使用斧頭進行近戰攻擊時，有機率觸發雙倍傷害爆擊。

## 附魔效果與機制

- **生效位置**：主手使用斧頭近戰攻擊時生效。
- **觸發效果**：1～4 級分別有 **8%／12%／16%／20%** 機率造成 **200%** 傷害，觸發時會有音效與電火花特效。
- **限制條件**：橫掃攻擊不算，身上有 **虛弱** 效果時不會觸發；**魔法武器的招式不會觸發**。

## 各等級數值與突破消耗

以下為各等級的實際效果與在附魔突破台的單次突破消耗／成功率（鑽石倍率 `×2.1`、經驗等級倍率 `×1.6`）：

| 等級 | 爆擊機率 | 爆擊傷害 | 鑽石消耗 | 經驗等級消耗 | 成功率 |
| :---: | :---: | :---: | :---: | :---: | :---: |
| **I** | 8% | 200% | 64 | 5 | 70% |
| **II** | 12% | 200% | 134 | 8 | 42% |
| **III** | 16% | 200% | 282 | 13 | 25% |
| **IV** | 20% | 200% | 593 | 20 | 15% |

## 可突破物品與對應精煉板

突破時須放入與目標裝備類型相符的 [**精煉板**](/items/refining-plates)（成功時消耗 ×1，失敗不扣除）：

| 可突破物品 | 對應精煉板 |
| :--- | :--- |
| 斧 | <img :src="withBase('/textures/item/custom/enchant_breakthrough/plate/axe.png')" width="22" alt="斧精煉板" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> 斧精煉板 |

## 獲取方式

**爆擊可能附魔石**（稀有度：**一般**，鐵框、黃色名稱）可透過以下管道取得：

- **[首領試煉](/mechanics/mode/boss-trial)**：通關後開啟 **[結算寶箱](/items/boss-trial-chest)** 依難度機率掉落。
- **[賽季獎勵](/mechanics/rank-live/rank)**：換季結算達 **王者（3,000 點以上）** 牌位時，系統會透過信件發放 **隨機附魔石 × 2**。

取得附魔石後，須於 [**附魔突破台**](/items/enchant-breakthrough-table) 進行突破才能將爆擊可能附魔套用至裝備上。

## 衝突與注意事項

- **互斥附魔**：無互斥附魔。
- **鐵砧與砂輪限制**：特殊附魔無法使用鐵砧合併、升級或轉移，且使用 **砂輪會直接磨除** 特殊附魔。

---

相關頁面：[**特殊附魔**](/mechanics/special-enchants)｜[**突破**](/mechanics/breakthrough)｜[**突破模擬器**](/tools/breakthrough-simulator)｜[**附魔突破台**](/items/enchant-breakthrough-table)｜[**精煉板**](/items/refining-plates)｜[**附魔石**](/items/enchant-stones)

<script setup>
import { withBase } from 'vitepress'
</script>
