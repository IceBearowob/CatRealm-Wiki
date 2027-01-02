# 結算寶箱

<div class="mc-item-overview">
<div class="mc-item-intro">

結算寶箱是 **[首領試煉](/mechanics/mode/boss-trial)** 通關後於場地中央出現的全隊共享戰利品自訂方塊，外觀為白色大理石獎盃台座，具有開啟前的**結算寶箱**（金色紋飾）與開啟後的**空的結算寶箱**（灰色紋飾）兩種狀態。

<div class="mc-block-showcase-group">
  <figure class="mc-block-showcase">
    <img :src="withBase('/textures/block/custom/boss_trial_chest.png')" width="96" height="96" alt="結算寶箱" />
    <figcaption>結算寶箱（開啟前）</figcaption>
  </figure>
  <figure class="mc-block-showcase">
    <img :src="withBase('/textures/block/custom/boss_trial_empty_chest.png')" width="96" height="96" alt="空的結算寶箱" />
    <figcaption>空的結算寶箱（開啟後）</figcaption>
  </figure>
</div>

</div>
<div class="mc-item-infobox">

| 項目 | 資料 |
| :--- | :--- |
| 類型 | 自訂戰利品方塊 |
| 可堆疊數量 | 1 |
| 是否可以挖（敲）掉 | 實戰不可（場地為冒險模式；本體可挖，斧最快） |
| 正常遊玩是否可以獲得 | 不可以（僅創造模式／管理員） |

</div>
</div>

## 獲取方式

打倒 **[首領試煉](/mechanics/mode/boss-trial)** 主首領後，結算寶箱會自動生成於場地中央。

生存模式無法正常取得此方塊物品，僅創造模式或管理員可取得；手動放置的結算寶箱僅作裝飾用途，右鍵不會觸發開啟或掉落。

其方塊底層為蘑菇方塊（紅色蘑菇方塊），本體可被空手或任意工具挖起並掉落方塊本身（使用**斧**挖掘速度最快），但因首領試煉場地為冒險模式且一般玩家在生存模式無法取得，實戰中無法挖走；**爆炸與活塞皆無法破壞或推動**。

## 使用方法

隊伍中任何人皆可右鍵開啟。開啟後須待抽選動畫跑完才會揭曉是否有掉落，並於動畫結束後切換為**空的結算寶箱**；有掉落時物品會往上噴出，由隊伍自行分配。

> [!WARNING] 領取時限
> 打倒主 Boss 後僅有 **2 分鐘**可以開寶箱；**散場時還沒開啟的寶箱與地上沒撿的掉落物都會消失**，中途離場的隊友亦無法獲得該場掉落。

## 其他

### 掉落次數與死亡扣減

**每場判定 3～4 次**，每次依全隊當前掉落率決定是否有掉落（隊伍人數 **1～4 人**不影響掉落次數）；全隊每死一次扣一份，累計達上限時掉落率歸零（歸零後仍可打完）。

| 難度 | 初始掉落率 | 歸零死亡次數（每次扣除） | 無人死亡平均掉落件數 |
| :--- | :---: | :---: | :---: |
| **簡單** | 40% | 8 次（每死扣 1/8） | 約 1.2 件 |
| **普通** | 70% | 6 次（每死扣 1/6） | 約 2.4 件 |
| **困難** | 100% | 4 次（每死扣 1/4） | 約 3.6 件 |

### 各難度單一物品掉落機率

結算寶箱中**每一件掉落皆各自獨立抽取**，難度越高越容易出現稀有附魔石與附魔突破台（稀有附魔石與附魔突破台的機率皆為**獨立計算**，並非從一般附魔石的機率中切分出來）。

| 物品類型 | 簡單 | 普通 | 困難 |
| :--- | :---: | :---: | :---: |
| [**精煉板**](/items/refining-plates) | 68% | 53% | 42% |
| [**一般附魔石**](/items/enchant-stones) | 30% | 40% | 45% |
| [**稀有附魔石**](/items/enchant-stones) | 1% | 5% | 10% |
| [**附魔突破台**](/items/enchant-breakthrough-table) | 1% | 2% | 3% |

#### 掉落特定物品的機率

抽到**精煉板**後，系統會從共 **20 格**的精煉板池中等機率抽一格，其中**道具精煉板佔 4 格**（`4/20`），其餘 **16 種精煉板各佔 1 格**（`1/20`）。附魔石池若以池內等機率均分計算，單一掉落抽到**指定某一件特定物品**的機率如下（稀有附魔石為金框、青色名稱的「**超頻、迷你化、巨大化、連跳、自動修補**」共 5 種；頂級附魔石「無限耐久」為天魔滅世各分流冠軍獎勵（限房主），不計入掉落池）：

| 物品類型 | 可掉落種類 | 簡單 | 普通 | 困難 |
| :--- | :---: | :---: | :---: | :---: |
| **道具精煉板** | 1 種（佔 4/20 格） | 13.60% | 10.60% | 8.40% |
| **其他指定精煉板** | 16 種（各佔 1/20 格） | 3.40% | 2.65% | 2.10% |
| **指定一般附魔石** | 22 種 | 約 1.36% | 約 1.82% | 約 2.05% |
| **指定稀有附魔石** | 5 種 | 0.20% | 1.00% | 2.00% |
| **附魔突破台** | 1 種 | 1.00% | 2.00% | 3.00% |

> [!NOTE]
> 以上獎勵皆對應 **[突破](/mechanics/breakthrough)** 系統，各精煉板與附魔石的詳細效果請參閱 **[突破圖鑑](/guide/enchant)**。

## 物品 ID

<div class="mc-data-table">

| 物品 | 物品 ID |
| :--- | :--- |
| <img :src="withBase('/textures/block/custom/boss_trial_chest.png')" width="24" alt="結算寶箱" /> **結算寶箱** | `boss_trial.chest` |
| <img :src="withBase('/textures/block/custom/boss_trial_empty_chest.png')" width="24" alt="空的結算寶箱" /> **空的結算寶箱** | `boss_trial.empty_chest` |

</div>

---

相關頁面：[**首領試煉**](/mechanics/mode/boss-trial)｜[**首領 Boss**](/creatures/boss-trial-bosses/)｜[**附魔突破台**](/items/enchant-breakthrough-table)｜[**精煉板**](/items/refining-plates)｜[**附魔石**](/items/enchant-stones)

<script setup>
import { withBase } from 'vitepress'
</script>
