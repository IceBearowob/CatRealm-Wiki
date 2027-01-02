# 風擊

最高可突破至 **V 級**。舉盾擋下近戰攻擊時，有機率在前方引爆一顆風彈反擊。

## 附魔效果與機制

- **生效位置**：主手或副手舉盾擋下近戰攻擊時生效（完全或部分擋掉傷害皆算）。
- **反擊效果**：1～5 級分別有 **20%／40%／60%／80%／100%** 機率在面前放出一顆風彈爆開。
- **限制條件**：箭等投射物與盾牌冷卻中（如被斧頭破防）不觸發；與原版重錘附魔「風爆」不同。

## 各等級數值與突破消耗

以下為各等級的實際效果與在附魔突破台的單次突破消耗／成功率（鑽石倍率 `×1.9`、經驗等級倍率 `×1.5`）：

| 等級 | 觸發機率 | 鑽石消耗 | 經驗等級消耗 | 成功率 |
| :---: | :---: | :---: | :---: | :---: |
| **I** | 20% | 32 | 4 | 80% |
| **II** | 40% | 61 | 6 | 57% |
| **III** | 60% | 116 | 9 | 40% |
| **IV** | 80% | 219 | 14 | 28% |
| **V** | 100% | 417 | 20 | 20% |

## 可突破物品與對應精煉板

突破時須放入與目標裝備類型相符的 [**精煉板**](/items/refining-plates)（成功時消耗 ×1，失敗不扣除）：

| 可突破物品 | 對應精煉板 |
| :--- | :--- |
| 盾牌 | <img :src="withBase('/textures/item/custom/enchant_breakthrough/plate/shield.png')" width="22" alt="盾牌精煉板" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> 盾牌精煉板 |

## 獲取方式

**風擊附魔石**（稀有度：**一般**，鐵框、黃色名稱）可透過以下管道取得：

- **[首領試煉](/mechanics/mode/boss-trial)**：通關後開啟 **[結算寶箱](/items/boss-trial-chest)** 依難度機率掉落。
- **[賽季獎勵](/mechanics/rank-live/rank)**：換季結算達 **王者（3,000 點以上）** 牌位時，系統會透過信件發放 **隨機附魔石 × 2**。

取得附魔石後，須於 [**附魔突破台**](/items/enchant-breakthrough-table) 進行突破才能將風擊附魔套用至裝備上。

## 衝突與注意事項

- **互斥附魔**：無互斥附魔。
- **鐵砧與砂輪限制**：特殊附魔無法使用鐵砧合併、升級或轉移，且使用 **砂輪會直接磨除** 特殊附魔。

---

相關頁面：[**特殊附魔**](/mechanics/special-enchants)｜[**突破**](/mechanics/breakthrough)｜[**突破模擬器**](/tools/breakthrough-simulator)｜[**附魔突破台**](/items/enchant-breakthrough-table)｜[**精煉板**](/items/refining-plates)｜[**附魔石**](/items/enchant-stones)

<script setup>
import { withBase } from 'vitepress'
</script>
