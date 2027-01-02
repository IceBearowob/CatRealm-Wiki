# 自動修補

最高可突破至 **III 級**。手持或裝備中會定期消耗經驗點數，自動修復裝備的損傷耐久。

## 附魔效果與機制

- **生效位置**：手持或裝備中生效，**僅對玩家有效**。
- **修復頻率與消耗**：1～3 級分別每 **3／2／1 秒**修復目前損傷的 **5%**（無條件進位），每修 **1 點**耐久消耗 **5／4／3 點**經驗；經驗不足時只修付得起的部分（沒經驗不修）。
- **限制條件**：主手正在挖方塊時，主手物品會暫停自動修復。

## 各等級數值與突破消耗

以下為各等級的實際效果與在附魔突破台的單次突破消耗／成功率（鑽石倍率 `×2.4`、經驗等級倍率 `×1.9`）：

| 等級 | 修復間隔 | 修復量 | 每點耐久經驗消耗 | 鑽石消耗 | 經驗等級消耗 | 成功率 |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **I** | 3 秒 | 目前損傷 5% | 5 點 | 256 | 12 | 55% |
| **II** | 2 秒 | 目前損傷 5% | 4 點 | 614 | 23 | 21% |
| **III** | 1 秒 | 目前損傷 5% | 3 點 | 1,475 | 43 | 8% |

## 可突破物品與對應精煉板

突破時須放入與目標裝備類型相符的 [**精煉板**](/items/refining-plates)（成功時消耗 ×1，失敗不扣除）：

| 可突破物品 | 對應精煉板 |
| :--- | :--- |
| 鎬 | <img :src="withBase('/textures/item/custom/enchant_breakthrough/plate/pickaxe.png')" width="22" alt="鎬精煉板" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> 鎬精煉板 |
| 斧 | <img :src="withBase('/textures/item/custom/enchant_breakthrough/plate/axe.png')" width="22" alt="斧精煉板" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> 斧精煉板 |
| 鏟 | <img :src="withBase('/textures/item/custom/enchant_breakthrough/plate/shovel.png')" width="22" alt="鏟精煉板" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> 鏟精煉板 |
| 鋤 | <img :src="withBase('/textures/item/custom/enchant_breakthrough/plate/hoe.png')" width="22" alt="鋤精煉板" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> 鋤精煉板 |
| 剪刀、釣竿、打火石、刷子、網子、[魔法武器](/items/magic-weapons) | <img :src="withBase('/textures/item/custom/enchant_breakthrough/plate/tool.png')" width="22" alt="道具精煉板" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> 道具精煉板 |
| 劍 | <img :src="withBase('/textures/item/custom/enchant_breakthrough/plate/sword.png')" width="22" alt="劍精煉板" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> 劍精煉板 |
| 矛 | <img :src="withBase('/textures/item/custom/enchant_breakthrough/plate/spear.png')" width="22" alt="矛精煉板" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> 矛精煉板 |
| 重錘 | <img :src="withBase('/textures/item/custom/enchant_breakthrough/plate/mace.png')" width="22" alt="重錘精煉板" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> 重錘精煉板 |
| 弓 | <img :src="withBase('/textures/item/custom/enchant_breakthrough/plate/bow.png')" width="22" alt="弓精煉板" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> 弓精煉板 |
| 弩 | <img :src="withBase('/textures/item/custom/enchant_breakthrough/plate/crossbow.png')" width="22" alt="弩精煉板" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> 弩精煉板 |
| 三叉戟 | <img :src="withBase('/textures/item/custom/enchant_breakthrough/plate/trident.png')" width="22" alt="三叉戟精煉板" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> 三叉戟精煉板 |
| 頭盔（含海龜殼） | <img :src="withBase('/textures/item/custom/enchant_breakthrough/plate/helmet.png')" width="22" alt="頭盔精煉板" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> 頭盔精煉板 |
| 胸甲 | <img :src="withBase('/textures/item/custom/enchant_breakthrough/plate/chestplate.png')" width="22" alt="胸甲精煉板" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> 胸甲精煉板 |
| 護腿 | <img :src="withBase('/textures/item/custom/enchant_breakthrough/plate/leggings.png')" width="22" alt="護腿精煉板" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> 護腿精煉板 |
| 靴子 | <img :src="withBase('/textures/item/custom/enchant_breakthrough/plate/boots.png')" width="22" alt="靴子精煉板" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> 靴子精煉板 |
| 鞘翅 | <img :src="withBase('/textures/item/custom/enchant_breakthrough/plate/elytra.png')" width="22" alt="鞘翅精煉板" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> 鞘翅精煉板 |
| 盾牌 | <img :src="withBase('/textures/item/custom/enchant_breakthrough/plate/shield.png')" width="22" alt="盾牌精煉板" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> 盾牌精煉板 |

## 獲取方式

**自動修補附魔石**（稀有度：**稀有**，金框、青色名稱）可透過以下管道取得：

- **[首領試煉](/mechanics/mode/boss-trial)**：通關後開啟 **[結算寶箱](/items/boss-trial-chest)** 依難度機率掉落。
- **[賽季獎勵](/mechanics/rank-live/rank)**：換季結算達 **王者（3,000 點以上）** 牌位時，系統會透過信件發放 **隨機附魔石 × 2**。

取得附魔石後，須於 [**附魔突破台**](/items/enchant-breakthrough-table) 進行突破才能將自動修補附魔套用至裝備上。

## 衝突與注意事項

- **互斥附魔**：與 **修補**、[**無限耐久**](/mechanics/special-enchants/infinite_durability) 互斥。若目標裝備已附有上述附魔，突破前會跳出覆蓋確認提示；**成功時移除原有互斥附魔**並覆蓋為自動修補，**失敗時則保留**。
- **鐵砧與砂輪限制**：特殊附魔無法使用鐵砧合併、升級或轉移，且使用 **砂輪會直接磨除** 特殊附魔。

---

相關頁面：[**特殊附魔**](/mechanics/special-enchants)｜[**突破**](/mechanics/breakthrough)｜[**突破模擬器**](/tools/breakthrough-simulator)｜[**附魔突破台**](/items/enchant-breakthrough-table)｜[**精煉板**](/items/refining-plates)｜[**附魔石**](/items/enchant-stones)

<script setup>
import { withBase } from 'vitepress'
</script>
