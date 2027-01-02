# 紲星燈

最高可突破至 **I 級**。配戴於頭盔時，進行多種遊戲內動作會發出紲星燈語音。

## 附魔效果與機制

- **生效位置**：頭盔（含海龜殼）配戴時生效，限 **I 級**；盔甲座或其他生物戴著時也會出聲。
- **觸發動作**：發出 **紲星燈** 語音，包括攻擊與受傷（分小／一般／大）、跳躍與連跳、放置與破壞方塊、裝滿或倒空桶子、撿起與丟棄物品、投擲與射擊、物品損壞、吃生肉或腐肉等難吃食物、吃到飽、遠距離或跨世界傳送、不死圖騰救命、打開戰利品箱與和村民交易。
- **自發語音**：每 **30 秒**有 **10%** 機率自發播放語音。

## 各等級數值與突破消耗

以下為在附魔突破台的單次突破消耗與成功率（單級附魔）：

| 等級 | 效果 | 鑽石消耗 | 經驗等級消耗 | 成功率 |
| :---: | :--- | :---: | :---: | :---: |
| **I** | 配戴時多種行為發出紲星燈語音 | 128 | 5 | 80% |

## 可突破物品與對應精煉板

突破時須放入與目標裝備類型相符的 [**精煉板**](/items/refining-plates)（成功時消耗 ×1，失敗不扣除）：

| 可突破物品 | 對應精煉板 |
| :--- | :--- |
| 頭盔（含海龜殼） | <img :src="withBase('/textures/item/custom/enchant_breakthrough/plate/helmet.png')" width="22" alt="頭盔精煉板" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> 頭盔精煉板 |

## 獲取方式

**動作音效 紲星燈附魔石**（稀有度：**一般**，鐵框、黃色名稱）可透過以下管道取得：

- **[首領試煉](/mechanics/mode/boss-trial)**：通關後開啟 **[結算寶箱](/items/boss-trial-chest)** 依難度機率掉落。
- **[賽季獎勵](/mechanics/rank-live/rank)**：換季結算達 **王者（3,000 點以上）** 牌位時，系統會透過信件發放 **隨機附魔石 × 2**。

取得附魔石後，須於 [**附魔突破台**](/items/enchant-breakthrough-table) 進行突破才能將紲星燈附魔套用至裝備上。

## 衝突與注意事項

- **互斥附魔**：與 [**結月緣**](/mechanics/special-enchants/action_sound_yuzuki_yukari)、[**琴葉茜**](/mechanics/special-enchants/action_sound_kotonoha_akane)、[**琴葉葵**](/mechanics/special-enchants/action_sound_kotonoha_aoi) 互斥。若目標裝備已附有上述附魔，突破前會跳出覆蓋確認提示；**成功時移除原有互斥附魔**並覆蓋為紲星燈，**失敗時則保留**。
- **鐵砧與砂輪限制**：特殊附魔無法使用鐵砧合併、升級或轉移，且使用 **砂輪會直接磨除** 特殊附魔。

---

相關頁面：[**特殊附魔**](/mechanics/special-enchants)｜[**突破**](/mechanics/breakthrough)｜[**突破模擬器**](/tools/breakthrough-simulator)｜[**附魔突破台**](/items/enchant-breakthrough-table)｜[**精煉板**](/items/refining-plates)｜[**附魔石**](/items/enchant-stones)

<script setup>
import { withBase } from 'vitepress'
</script>
