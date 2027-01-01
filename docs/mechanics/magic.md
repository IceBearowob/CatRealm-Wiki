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

## 施法、蓄力與強化

- **副手魔力水晶**：主手持 [**魔法武器**](/items/magic-weapons)、副手裝備含足夠對應屬性魔力的 [**魔力水晶**](/items/mana-orb) 即可施法，每次施法同時消耗對應屬性魔力與武器耐久；龍態 [**貓龍**](/creatures/nekodragon) 亦共用副手水晶施法（普招 **6 點**、大絕 **40 點**）。
- **蓄力與武器強化**：武器品階決定招式數量（1～3 招），輕按與蓄力段數、鐵砧附魔（**效率**縮短冷卻）與 [**附魔突破台**](/items/enchant-breakthrough-table)（**超頻**縮短蓄力）細則請見 [**魔法武器**](/items/magic-weapons)。

## 魔法戰鬥與破綻規則

- **破綻機制**：對非玩家敵人施加**緩速、冰凍或麻痺**，會使其出現最多 **2 秒**破綻；下一刻起任何人命中破綻的**魔法傷害提高 25%**（「蝕影咒印」重算部分除外，且蝕影咒印爆發時的回聲傷害上限為 **60 點**）。一般重複控制可延長時間，但部分技能有例外（「**雪鴞**」打出的破綻結束前不可再延長，須到期後重新開啟；「**凜冬暴雪**」同一場暴雪對每個目標只開一次破綻）；部分免控首領仍會出現破綻，單純推開或拉近不觸發，玩家不會出現破綻。
- **PvP 與隊友保護**：對玩家施放魔法時，雙方皆須在受擊者所在領地擁有「玩家攻擊玩家」權限且不在同一個房間（召喚物、追蹤與連鎖招式同規，出手後加入同隊也不會命中隊友）；[**對戰訓練**](/mechanics/mode/pvp-training) 依場內分隊判定敵我（大亂鬥可攻擊其他參賽者），其他未開放 PvP 的副本不可用魔法打玩家；創造模式、觀察者與受出生保護的玩家不會成為目標。
- **特殊附魔不觸發**：魔法武器的招式命中**不會觸發**手上武器的「爆擊可能」、「吸血」或「冰凍」附魔。
- **召喚上限**：同一召喚技能同時只能維持 **1 隻**召喚物。

## 魔力水晶與回魔總覽

- **星級與屬性組合**：[**魔力水晶**](/items/mana-orb) 分為 **1～5 ★** 五個星級（初始半滿，單屬性上限 80～320 點）與 63 種屬性組合，完整容量表、掉落機率與舊水晶補星規則請見 [**魔力水晶**](/items/mana-orb)。
- **迷宮與隨身回魔**：迷宮首次進場補滿隨身水晶、飲用泉水補滿副手水晶；戰鬥掉落、[**魔力瓶**](/items/mana-bottle) 與 [**魔力空島**](/mechanics/land/special-islands#魔力空島) 皆透過 [**魔力球**](/creatures/mana-ball) 補魔，完整點數與吸附／合併／消失規則請見 [**魔力球**](/creatures/mana-ball)。

---

相關頁面：[**魔法武器**](/items/magic-weapons)｜[**魔力水晶**](/items/mana-orb)｜[**魔力瓶**](/items/mana-bottle)｜[**魔力塊**](/items/mana-block)｜[**魔力球**](/creatures/mana-ball)｜[**迷宮遠征**](/mechanics/mode/infinite-labyrinth)｜[**魔力空島**](/mechanics/land/special-islands#魔力空島)｜[**`/magic`（測試服限定）**](/commands/magic)

<script setup>
import { withBase } from 'vitepress'
</script>
