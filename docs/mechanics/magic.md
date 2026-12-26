# 魔法

> [!WARNING] 資料變動提醒
> 資料仍會調整，遊戲內容有可能變動。

魔法系統是貓域伺服器結合 [**魔法武器**](/items/magic-weapons)、[**魔力水晶**](/items/mana-orb)、[**魔力球**](/creatures/mana-ball)、[**魔力瓶**](/items/mana-bottle) 與 [**魔力塊**](/items/mana-block) 的戰鬥機制。目前魔法武器與魔力水晶主要於 **[迷宮遠征](/mechanics/mode/infinite-labyrinth)** 中取得，全服共收錄 **6 種屬性、45 把魔法武器（100 招技能）與 63 種魔力水晶屬性組合**。

## 屬性分類

魔法系統涵蓋以下 **6 種屬性**，另有同時消耗多種屬性的 **跨屬性** 武器：

| 屬性 | 英文 | 專屬武器數 | 招式總數 |
| :--- | :---: | :---: | :---: |
| <img :src="withBase('/textures/image/magic_system/element/fire.png')" width="20" alt="火焰" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **火焰** | Fire | 5 把 | 10 招 |
| <img :src="withBase('/textures/image/magic_system/element/ice.png')" width="20" alt="冰凍" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **冰凍** | Ice | 6 把 | 12 招 |
| <img :src="withBase('/textures/image/magic_system/element/storm.png')" width="20" alt="風暴" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **風暴** | Storm | 6 把 | 12 招 |
| <img :src="withBase('/textures/image/magic_system/element/thunder.png')" width="20" alt="雷暴" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **雷暴** | Thunder | 6 把 | 12 招 |
| <img :src="withBase('/textures/image/magic_system/element/earth.png')" width="20" alt="土石" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **土石** | Earth | 6 把 | 12 招 |
| <img :src="withBase('/textures/image/magic_system/element/void.png')" width="20" alt="虛空" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **虛空** | Void | 6 把 | 12 招 |
| **跨屬性** | Cross | 10 把 | 30 招 |

完整 45 把武器與 100 招技能效果可至 [**魔法武器**](/items/magic-weapons) 頁面篩選查詢。

## 核心組成與取得方式

| 項目 | 類型 | 簡述 | 取得方式 |
| :--- | :---: | :--- | :--- |
| [**魔法武器**](/items/magic-weapons) | 武器 | 共 45 把／100 招；星級（1～5 ★）影響傷害，品階決定技能數（一般 1／稀有 2／傳說與神話 3 招） | [**迷宮遠征**](/mechanics/mode/infinite-labyrinth) 寶箱與精英掉落（須成功撤離帶出） |
| [**魔力水晶**](/items/mana-orb) | 容器 | 共 63 種屬性組合；施法時須放於副手，各屬性獨立儲存魔力 | [**迷宮遠征**](/mechanics/mode/infinite-labyrinth) 寶箱與精英掉落（須成功撤離帶出） |
| [**魔力球**](/creatures/mana-ball) | 實體 | 場地回復實體（小／中／大）；主手或副手拿魔力水晶靠近即自動吸附補魔 | 迷宮遠征擊殺／清層、投擲魔力瓶、站立於魔力空島 |
| [**魔力瓶**](/items/mana-bottle) | 道具 | 投擲碎裂後在落點掉出魔力球，適合外出或副本補給 | 1 個魔力塊合成 9 個；迷宮遠征寶箱、罐子與遺骸 |
| [**魔力塊**](/items/mana-block) | 方塊 | 動態發光方塊，可作建材或合成魔力瓶（帶離魔力空島不會自動回魔） | [**魔力空島**](/mechanics/land/special-islands#魔力空島) 挖掘取得 |

## 施法、蓄力與貓龍共用

- **副手裝備要求**：主手持 [**魔法武器**](/items/magic-weapons)，副手必須裝備含足夠對應屬性魔力的 [**魔力水晶**](/items/mana-orb)；未放置時動作列會提示「副手沒有魔力水晶」。若招式需要多種屬性，每一種屬性都必須足夠才能施法（「萬象法典」的「萬象」需六種屬性各 **15 點**，僅有**全能魔力水晶**能供得起）。
- **資源消耗**：每次施法會同時扣除對應屬性的魔力與**武器耐久**。
- **蓄力段數**：輕按使用鍵施放第 1 招；按住等待光球變色、聽到提示音後放開即可施放更高段招式。未附魔時，蓄力 **0.4 秒**施放第 2 招、**1.2 秒**施放第 3 招。放完第 1 招即可馬上蓄力下一招，其他招式仍在冷卻時也能先蓄力。
- **貓龍共用**：龍態貓龍會共用主人副手的魔力水晶施法，普通元素招式消耗 **6 點**、大絕消耗 **40 點**（詳見 [**迷宮遠征**](/mechanics/mode/infinite-labyrinth)）。

## 魔法戰鬥與破綻規則

- **破綻機制**：對非玩家敵人施加**緩速、冰凍或麻痺**，會使其出現最多 **2 秒**破綻；下一刻起任何人命中破綻的**魔法傷害提高 25%**（「蝕影咒印」重算部分除外）。重複控制僅延長時間，部分免控首領仍會出現破綻；單純推開或拉近不觸發，玩家不會出現破綻。
- **PvP 與隊友保護**：對玩家施放魔法時，雙方皆須在受擊者所在領地擁有「玩家攻擊玩家」權限且不在同一個房間（召喚物、追蹤與連鎖招式同規，出手後加入同隊也不會命中隊友）；副本內不可用魔法打玩家，創造與旁觀模式不會成為目標。
- **召喚上限**：同一召喚技能同時只能維持 **1 隻**召喚物。

## 魔力水晶星級與回魔機制

### 星級容量與掉落

新掉落的 [**魔力水晶**](/items/mana-orb) 初始魔力為**半滿**，分為 **1～5 ★** 五個星級；不論哪種迷宮寶箱，**星級越高都越少見**（4 星與 5 星機率維持不變：傳說寶箱與關主掉落 **5 星**為 **0.5%**、神話寶箱為 **2%**）。

| 星級 | 標示 | 每種屬性上限 | 初始魔力（半滿） |
| :---: | :---: | :---: | :---: |
| **1 星** | `★` | **80 點** | 40 點 |
| **2 星** | `★★` | **120 點** | 60 點 |
| **3 星** | `★★★` | **160 點** | 80 點 |
| **4 星** | `★★★★` | **220 點** | 110 點 |
| **5 星** | `★★★★★` | **320 點** | 160 點 |

過去未帶星級的舊水晶會依原有容量平均值自動補星（`< 100` → 1 星、`100～未滿 140` → 2 星、`≥ 140` → 3 星），詳見 [**魔力水晶**](/items/mana-orb)。

### 回魔來源

- **迷宮遠征進場與泉水**：首次進場會**補滿隨身所有魔力水晶**；右鍵飲用場內**泉水**（每處限一次）會補滿副手水晶。
- **迷宮遠征戰鬥掉落**：打倒一般小怪掉落 **9.6 點**、寶箱怪或一般精英 **19.2 點**、最終關主（無光君主）**80 點**，清完一層額外 **48 點** [**魔力球**](/creatures/mana-ball)。
- **魔力瓶補給**：投擲 [**魔力瓶**](/items/mana-bottle) 碎裂後會掉出魔力球（1 個 [**魔力塊**](/items/mana-block) 可合成 9 個）。
- **魔力空島**：站在 [**魔力空島**](/mechanics/land/special-islands#魔力空島) 領地上（包含別人的）時，每 **4 秒**會在身邊冒出一顆 **40 點**的魔力球，附近最多 **5 顆**；以魔法打中目標後 **10 秒**內不會冒出新的。

> [!TIP] 魔力球規則速查
> 主手或副手拿著魔力水晶靠近即可自動吸附，且**只補充缺少的魔力**，剩餘會留在地上；多顆靠近時會自動合併、會被水流推動，掉落超過 **5 分鐘**即消失。

## 鐵砧與附魔突破

魔法武器可視同**剪刀**進行原版附魔與 **[突破](/mechanics/breakthrough)**：

- **鐵砧**：可使用同款魔法武器或附魔書合成，適用剪刀的原版附魔（例如**效率、耐久、修補**等）。
- **附魔突破台**：在 [**附魔突破台**](/items/enchant-breakthrough-table) 使用「[**道具精煉板**](/items/refining-plates)」，即可突破剪刀適用的 [**附魔石**](/items/enchant-stones) 與 **[特殊附魔](/mechanics/special-enchants)**（例如 [**超頻**](/mechanics/special-enchants#enchant-overclocking)、自動修補、損毀救援、不滅等）。
- **冷卻與蓄力縮短**：
  - 原版「**效率**」每級讓技能冷卻縮短 **4%**（5 級共縮短 **20%**）。
  - 特殊附魔「[**超頻**](/mechanics/special-enchants#enchant-overclocking)」每級讓蓄力時間縮短 **4%**（5 級共縮短 **20%**）。

---

相關頁面：[**魔法武器**](/items/magic-weapons)｜[**魔力水晶**](/items/mana-orb)｜[**魔力瓶**](/items/mana-bottle)｜[**魔力塊**](/items/mana-block)｜[**魔力球**](/creatures/mana-ball)｜[**迷宮遠征**](/mechanics/mode/infinite-labyrinth)｜[**魔力空島**](/mechanics/land/special-islands#魔力空島)｜[**`/magic`（管理員）**](/commands/magic)

<script setup>
import { withBase } from 'vitepress'
</script>
