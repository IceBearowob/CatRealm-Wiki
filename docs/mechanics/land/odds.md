# 領地抽選

玩家在領地主介面消耗 **1,000 貓幣**「生成新的隨機領地」時，系統會從全部 **58 種隨機領地**（**43 種生態域空島**、**14 種結構空島**與 **1 種魔力空島**）中依機率抽選維度、主題與空島尺寸。   
若想實際體驗抽選動畫與統計抽到的空島，請前往 **[領地抽選模擬器](/tools/land-draw-simulator)**。

## 領地抽選介面

<CatRealmLandGui view="draw" />

### 圖示說明

| 圖示 | 介面項目 | 說明 |
| :---: | :--- | :--- |
| <img :src="withBase('/textures/item/menu/ticket_on.png')" width="22" alt="開始抽選" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> <img :src="withBase('/textures/item/menu/ticket_off.png')" width="22" alt="無法抽選" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **抽選按鈕** | 消耗 **1,000 貓幣**啟動抽選，中間格為最終抽中的空島；餘額不足、達 200 個領地上限或已有領地生成中時呈灰色無法點擊 |
| <img :src="withBase('/textures/item/menu/list_on.png')" width="22" alt="抽選機率" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **抽選機率清單** | 開啟全部 58 種空島的抽選機率介面（見下方） |

## 抽選機率介面 {#land-odds-gui}

將滑鼠懸浮或手機點擊各槽位可查看出現機率，懸浮／點擊下方 `?` 可查看總機率分布，點擊右下角箭頭可切換第 1～2 頁：

<CatRealmLandOdds />

## 總機率與空島尺寸規則

### 維度與類型總覽

| 項目 | 總出現機率 | 組成說明 |
| :--- | :---: | :--- |
| **主世界 隨機空島** | **91.50%** | 生態域空島 `45.75%`（43 種）＋ 結構空島 `45.75%`（11 種） |
| **地獄 隨機空島** | **6.00%** | 結構空島 `6.00%`（2 種） |
| **終界 隨機空島** | **2.00%** | 結構空島 `2.00%`（1 種） |
| **主世界 魔力空島** | **0.50%** | 特殊空島 `0.50%`（1 種，詳見 **[特殊空島](/mechanics/land/special-islands#魔力空島)**） |

### 空島尺寸與機率比例

- **中型島（佔 80%）**：最大約 **`80 × 112 × 80`** 格
- **大型島（佔 20%）**：約 **`112 × 144 × 112`** 格
- **特例（綠林府邸）**：**綠林府邸**沒有中型島，僅會以**大型島**生成（出現機率 **`0.83%`**）。

### 生成與結構保留規則

- **獨立抽選**：每次抽選彼此獨立，可重複抽到相同生態域或結構；43 種生態域為地表與洞穴生態域（**海洋、河流、海灘不會抽到**）。
- **結構完整度**：沙漠神殿、叢林神廟、沼澤小屋、海底神殿與綠林府邸會**整座放進島**；村莊、要塞、地獄要塞、終界城等大型結構只會切入部分，**終界船很少放得進島**。
- **原版實體與生怪**：島上保留原版實體（動物、村民、物品展示框）、箱子、生怪磚、試煉生怪磚、寶庫與**結構起點**（開啟生物生成時，凋零骷髏、烈焰使者等結構專屬生物會照原版生成）。
- **不在抽選清單的結構**：廢棄礦坑、沉船、海底廢墟、埋藏的寶藏、廢棄傳送門、地獄化石、雪屋、廢棄營地無法透過隨機空島取得戰利品。
- **生態域與解鎖**：生態域空島的整塊領地生態域即為抽到的生態域，結構空島為島上佔比最多的生態域。生成完成後會自動傳送過去，且島所在的區塊預設已解鎖。

---

## 各空島抽選機率彙整

### 生態域空島（43 種）

- 全數位於**主世界**，43 種生態域空島的出現機率皆相同：
  - **出現機率**：**`1.06%`**（中型 `0.85%` ／ 大型 `0.21%`）

### 結構空島（14 種）

| 圖示 | 結構空島 | 所屬維度 | 出現機率 | 中型機率 | 大型機率 |
| :---: | :--- | :---: | :---: | :---: | :---: |
| <img :src="withBase('/textures/item/random_island/structure/village.png')" width="20" alt="村莊" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **村莊** | 主世界 | 4.49% | 3.66% | 0.83% |
| <img :src="withBase('/textures/item/random_island/structure/desert_pyramid.png')" width="20" alt="沙漠神殿" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **沙漠神殿** | 主世界 | 4.49% | 3.66% | 0.83% |
| <img :src="withBase('/textures/item/random_island/structure/jungle_pyramid.png')" width="20" alt="叢林神廟" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **叢林神廟** | 主世界 | 4.49% | 3.66% | 0.83% |
| <img :src="withBase('/textures/item/random_island/structure/swamp_hut.png')" width="20" alt="沼澤小屋" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **沼澤小屋** | 主世界 | 4.49% | 3.66% | 0.83% |
| <img :src="withBase('/textures/item/random_island/structure/pillager_outpost.png')" width="20" alt="掠奪者前哨站" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **掠奪者前哨站** | 主世界 | 4.49% | 3.66% | 0.83% |
| <img :src="withBase('/textures/item/random_island/structure/trail_ruins.png')" width="20" alt="古蹟廢墟" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **古蹟廢墟** | 主世界 | 4.49% | 3.66% | 0.83% |
| <img :src="withBase('/textures/item/random_island/structure/stronghold.png')" width="20" alt="要塞" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **要塞** | 主世界 | 4.49% | 3.66% | 0.83% |
| <img :src="withBase('/textures/item/random_island/structure/trial_chambers.png')" width="20" alt="試煉密室" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **試煉密室** | 主世界 | 4.49% | 3.66% | 0.83% |
| <img :src="withBase('/textures/item/random_island/structure/ancient_city.png')" width="20" alt="遠古城市" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **遠古城市** | 主世界 | 4.49% | 3.66% | 0.83% |
| <img :src="withBase('/textures/item/random_island/structure/mansion.png')" width="20" alt="綠林府邸" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **綠林府邸** | 主世界 | 0.83% | – | 0.83% |
| <img :src="withBase('/textures/item/random_island/structure/monument.png')" width="20" alt="海底神殿" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **海底神殿** | 主世界 | 4.49% | 3.66% | 0.83% |
| <img :src="withBase('/textures/item/random_island/structure/fortress.png')" width="20" alt="地獄要塞" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **地獄要塞** | 地獄 | 3.00% | 2.40% | 0.60% |
| <img :src="withBase('/textures/item/random_island/structure/bastion_remnant.png')" width="20" alt="堡壘遺蹟" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **堡壘遺蹟** | 地獄 | 3.00% | 2.40% | 0.60% |
| <img :src="withBase('/textures/item/random_island/structure/end_city.png')" width="20" alt="終界城" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **終界城** | 終界 | 2.00% | 1.60% | 0.40% |

### 魔力空島（1 種）

| 圖示 | 空島名稱 | 所屬維度 | 出現機率 | 中型機率 | 大型機率 |
| :---: | :--- | :---: | :---: | :---: | :---: |
| <img :src="withBase('/textures/item/field_guide/island/mana_island.png')" width="20" alt="魔力空島" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **[魔力空島](/mechanics/land/special-islands#魔力空島)** | 主世界 | 0.50% | 0.40% | 0.10% |

<script setup>
import { withBase } from 'vitepress'
</script>
