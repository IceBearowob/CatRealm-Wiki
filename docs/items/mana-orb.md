---
aside: false
pageClass: mc-wide-doc
---

# 魔力水晶

魔力水晶是貓域伺服器施放 [**魔法武器**](/items/magic-weapons) 招式時必備的魔力容器。每顆水晶可包含 **1～6 種屬性**（全數共有 **63 種**屬性組合），各屬性獨立儲存魔力，施法時必須將水晶放在**副手**。

<div class="mc-block-showcase-group">
  <figure class="mc-block-showcase">
    <img :src="withBase('/textures/item/custom/magic_system/orb/fire.png')" width="64" height="64" alt="火焰魔力水晶" style="width:64px;height:64px" />
    <figcaption>單屬性範例：火焰魔力水晶</figcaption>
  </figure>
  <figure class="mc-block-showcase">
    <img :src="withBase('/textures/item/custom/magic_system/orb/fire_ice.png')" width="64" height="64" alt="霜燄魔力水晶" style="width:64px;height:64px" />
    <figcaption>雙屬性範例：霜燄魔力水晶</figcaption>
  </figure>
  <figure class="mc-block-showcase">
    <img :src="withBase('/textures/item/custom/magic_system/orb/fire_ice_storm_thunder_earth_void.png')" width="64" height="64" alt="全能魔力水晶" style="width:64px;height:64px" />
    <figcaption>六屬性：全能魔力水晶</figcaption>
  </figure>
</div>

## 使用與施法規則

- **副手裝備**：施放 [**魔法武器**](/items/magic-weapons) 時，**魔力水晶必須放在副手**（未放置時動作列會提醒「副手沒有魔力水晶」）。每顆水晶可含一種或多種屬性，各自存放魔力，招式所需的**每一種屬性皆須足夠**才能施法。
- **貓龍共用**：龍態貓龍也會共用主人副手的魔力水晶施法，普通元素招式消耗 **6 點**、大絕消耗 **40 點**（詳見 **[迷宮遠征](/mechanics/mode/infinite-labyrinth)**）。
- **萬象限制**：「萬象法典」的蓄力二段招式「萬象」需同時消耗六種屬性各 **15 點**，僅有**全能魔力水晶**能供得起。

## 星級容量與取得方式

魔力水晶目前僅能於 **[迷宮遠征](/mechanics/mode/infinite-labyrinth)** 的寶箱與精英掉落中取得，須**成功撤離**才能帶回家。

- **新掉落水晶**：初始魔力為**半滿**，分為 **1～5 ★** 五個星級，**每種屬性**各自擁有的魔力容量上限如下：

| 星級 | 標示 | 每種屬性上限 | 初始魔力（半滿） |
| :---: | :---: | :---: | :---: |
| **1 星** | `★` | **80 點** | 40 點 |
| **2 星** | `★★` | **120 點** | 60 點 |
| **3 星** | `★★★` | **160 點** | 80 點 |
| **4 星** | `★★★★` | **220 點** | 110 點 |
| **5 星** | `★★★★★` | **320 點** | 160 點 |

- **五星掉落機率**：抽選時會先決定是否抽到魔法裝備，再決定星數；「傳說寶箱」與關主掉落 **5 星**機率為 **0.5%**，「神話寶箱」為 **2%**。
- **舊水晶自動補星**：過去未帶星級的舊水晶，會依原有各屬性容量上限的平均值自動補星，每種屬性的上限會一併調整，原有魔力僅在超過新上限時扣至上限（已有星級者不受影響）：
  - 平均 `< 100` → 補 **1 星**（上限 80）
  - 平均 `100～未滿 140` → 補 **2 星**（上限 120）
  - 平均 `≥ 140` → 補 **3 星**（上限 160）

## 回魔方式

### 迷宮遠征內

- **首次進場**：進入 **[迷宮遠征](/mechanics/mode/infinite-labyrinth)** 時，**隨身的所有魔力水晶會全部補滿**。
- **泉水**：右鍵飲用場內泉水（每處限一次）會回滿血、獲得 30 秒力量，並**補滿副手魔力水晶**。
- **魔力球**：打倒怪物或清完一層會掉落「[**魔力球**](/creatures/mana-ball)」（取代原本直接回復魔力），各來源回復數值為：一般小怪 **9.6 點**、寶箱怪或一般精英 **19.2 點**、最終關主（無光君主）**80 點**、清完一層額外 **48 點**。

### 魔力球與其他回魔管道

<div class="mc-block-showcase-group">
  <figure class="mc-block-showcase">
    <img :src="withBase('/textures/item/custom/magic_system/mana_ball/s.png')" width="48" height="48" alt="魔力球（小）" style="width:48px;height:48px" />
    <figcaption>魔力球（小）</figcaption>
  </figure>
  <figure class="mc-block-showcase">
    <img :src="withBase('/textures/item/custom/magic_system/mana_ball/m.png')" width="48" height="48" alt="魔力球（中）" style="width:48px;height:48px" />
    <figcaption>魔力球（中）</figcaption>
  </figure>
  <figure class="mc-block-showcase">
    <img :src="withBase('/textures/item/custom/magic_system/mana_ball/l.png')" width="48" height="48" alt="魔力球（大）" style="width:48px;height:48px" />
    <figcaption>魔力球（大）</figcaption>
  </figure>
</div>

- **吸收魔力球**：**主手或副手**拿著魔力水晶靠近魔力球就會自動吸附，且**只補缺少的魔力**，剩餘的部分會留在地上（施放魔法時水晶仍須放副手）。魔力球靠近時會自動合併，也會被水流推動，超過 **5 分鐘**就會消失。
- [**魔力瓶**](/items/mana-bottle)：**1 個** [**魔力塊**](/items/mana-block) 可合成 **9 個魔力瓶**；丟出去碎開後會掉出魔力球。在迷宮遠征的寶箱、罐子和遺骸裡也能找到。
- [**魔力空島**](/mechanics/land/special-islands#魔力空島)：站在魔力空島領地上（包含別人的）時，身邊每 **4 秒**會冒出一顆 **40 點**的魔力球，附近最多 **5 顆**（取代原本每秒回復 5 點；魔法命中目標後 **10 秒**內不會冒出新的）。

## 魔力水晶組合一覽（63 種）

六種屬性共有 `2⁶ − 1 = 63` 種非空組合。**單屬性（6 種）** 與 **雙屬性（15 種）** 各有專屬名稱；三／四／五屬性在遊戲內依序統一顯示為 **三相／四象／五曜魔力水晶**，六屬性則為 **全能魔力水晶**。

<CatRealmManaOrbs />

## 資料

以下列出遊戲內具獨立顯示名稱的 25 個魔力水晶語系鍵（三～五屬性共用階級名稱）：

<details>
<summary>展開查看 25 個魔力水晶語系鍵</summary>

<div class="mc-data-table">

| 名稱 | 屬性數 | 語系鍵 |
| :--- | :---: | :--- |
| <img :src="withBase('/textures/item/custom/magic_system/orb/fire.png')" width="24" alt="火焰魔力水晶" /> **火焰魔力水晶** | 1 | `items.magic_system.orb.fire` |
| <img :src="withBase('/textures/item/custom/magic_system/orb/ice.png')" width="24" alt="冰凍魔力水晶" /> **冰凍魔力水晶** | 1 | `items.magic_system.orb.ice` |
| <img :src="withBase('/textures/item/custom/magic_system/orb/storm.png')" width="24" alt="風暴魔力水晶" /> **風暴魔力水晶** | 1 | `items.magic_system.orb.storm` |
| <img :src="withBase('/textures/item/custom/magic_system/orb/thunder.png')" width="24" alt="雷暴魔力水晶" /> **雷暴魔力水晶** | 1 | `items.magic_system.orb.thunder` |
| <img :src="withBase('/textures/item/custom/magic_system/orb/earth.png')" width="24" alt="土石魔力水晶" /> **土石魔力水晶** | 1 | `items.magic_system.orb.earth` |
| <img :src="withBase('/textures/item/custom/magic_system/orb/void.png')" width="24" alt="虛空魔力水晶" /> **虛空魔力水晶** | 1 | `items.magic_system.orb.void` |
| <img :src="withBase('/textures/item/custom/magic_system/orb/fire_ice.png')" width="24" alt="霜燄魔力水晶" /> **霜燄魔力水晶** | 2 | `items.magic_system.orb.fire_ice` |
| <img :src="withBase('/textures/item/custom/magic_system/orb/fire_storm.png')" width="24" alt="燎風魔力水晶" /> **燎風魔力水晶** | 2 | `items.magic_system.orb.fire_storm` |
| <img :src="withBase('/textures/item/custom/magic_system/orb/fire_thunder.png')" width="24" alt="熾雷魔力水晶" /> **熾雷魔力水晶** | 2 | `items.magic_system.orb.fire_thunder` |
| <img :src="withBase('/textures/item/custom/magic_system/orb/fire_earth.png')" width="24" alt="熔岩魔力水晶" /> **熔岩魔力水晶** | 2 | `items.magic_system.orb.fire_earth` |
| <img :src="withBase('/textures/item/custom/magic_system/orb/fire_void.png')" width="24" alt="冥火魔力水晶" /> **冥火魔力水晶** | 2 | `items.magic_system.orb.fire_void` |
| <img :src="withBase('/textures/item/custom/magic_system/orb/ice_storm.png')" width="24" alt="雪嵐魔力水晶" /> **雪嵐魔力水晶** | 2 | `items.magic_system.orb.ice_storm` |
| <img :src="withBase('/textures/item/custom/magic_system/orb/ice_thunder.png')" width="24" alt="霜雷魔力水晶" /> **霜雷魔力水晶** | 2 | `items.magic_system.orb.ice_thunder` |
| <img :src="withBase('/textures/item/custom/magic_system/orb/ice_earth.png')" width="24" alt="凍土魔力水晶" /> **凍土魔力水晶** | 2 | `items.magic_system.orb.ice_earth` |
| <img :src="withBase('/textures/item/custom/magic_system/orb/ice_void.png')" width="24" alt="寒淵魔力水晶" /> **寒淵魔力水晶** | 2 | `items.magic_system.orb.ice_void` |
| <img :src="withBase('/textures/item/custom/magic_system/orb/storm_thunder.png')" width="24" alt="雷嵐魔力水晶" /> **雷嵐魔力水晶** | 2 | `items.magic_system.orb.storm_thunder` |
| <img :src="withBase('/textures/item/custom/magic_system/orb/storm_earth.png')" width="24" alt="砂塵魔力水晶" /> **砂塵魔力水晶** | 2 | `items.magic_system.orb.storm_earth` |
| <img :src="withBase('/textures/item/custom/magic_system/orb/storm_void.png')" width="24" alt="幽嵐魔力水晶" /> **幽嵐魔力水晶** | 2 | `items.magic_system.orb.storm_void` |
| <img :src="withBase('/textures/item/custom/magic_system/orb/thunder_earth.png')" width="24" alt="磁石魔力水晶" /> **磁石魔力水晶** | 2 | `items.magic_system.orb.thunder_earth` |
| <img :src="withBase('/textures/item/custom/magic_system/orb/thunder_void.png')" width="24" alt="冥雷魔力水晶" /> **冥雷魔力水晶** | 2 | `items.magic_system.orb.thunder_void` |
| <img :src="withBase('/textures/item/custom/magic_system/orb/earth_void.png')" width="24" alt="星隕魔力水晶" /> **星隕魔力水晶** | 2 | `items.magic_system.orb.earth_void` |
| <img :src="withBase('/textures/item/custom/magic_system/orb/fire_ice_storm.png')" width="24" alt="三相魔力水晶" /> **三相魔力水晶**（20 種組合共用） | 3 | `items.magic_system.orb.tri` |
| <img :src="withBase('/textures/item/custom/magic_system/orb/fire_ice_storm_thunder.png')" width="24" alt="四象魔力水晶" /> **四象魔力水晶**（15 種組合共用） | 4 | `items.magic_system.orb.quad` |
| <img :src="withBase('/textures/item/custom/magic_system/orb/fire_ice_storm_thunder_earth.png')" width="24" alt="五曜魔力水晶" /> **五曜魔力水晶**（6 種組合共用） | 5 | `items.magic_system.orb.penta` |
| <img :src="withBase('/textures/item/custom/magic_system/orb/fire_ice_storm_thunder_earth_void.png')" width="24" alt="全能魔力水晶" /> **全能魔力水晶** | 6 | `items.magic_system.orb.omni` |

</div>

</details>

---

相關頁面：[**魔法武器**](/items/magic-weapons)｜[**魔力瓶**](/items/mana-bottle)｜[**魔力球**](/creatures/mana-ball)｜[**魔力塊**](/items/mana-block)｜[**迷宮遠征**](/mechanics/mode/infinite-labyrinth)｜[**魔力空島**](/mechanics/land/special-islands#魔力空島)

<script setup>
import { withBase } from 'vitepress'
</script>
