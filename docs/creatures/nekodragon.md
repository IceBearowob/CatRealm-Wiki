# 貓龍

貓龍是透過 [**龍蛋孵化機**](/items/nekodragon-incubator) 孵出的專屬跟隨寵物，共有 **6 種屬性色系**與 **3 種成長型態**（小貓龍、龍女、龍態）。成年後的龍態可騎乘飛行，並能搭配 [**龍哨子**](/items/nekodragon-whistle) 與副手 [**魔力水晶**](/items/mana-orb) 參與戰鬥與副本助戰。

<CatRealmNekodragonGallery />

## 孵化與取得

- **孵化流程**：須以 [**龍蛋孵化機**](/items/nekodragon-incubator) 孵化，產出**小貓龍**與綁定用的**龍蛋殼**，再以龍蛋殼合成 [**龍哨子**](/items/nekodragon-whistle)（詳見各物品頁）。
- **色系機率**：**火焰、冰凍、風暴、雷暴、土石**各 **19%**、**虛空 5%**；遇見各屬性可解鎖 [**生物圖鑑**](/guide/creature)。
- **命名**：可用原版**命名牌**取名，切換型態或收納後保留。

## 三種型態與成長

餵食 [**貓龍成長餐**](/items/nekodragon-feed) 可讓貓龍成長，最多吃滿 **50 份**；取得機率、餵食限制、進度顯示與回血規則請見 [**貓龍成長餐**](/items/nekodragon-feed)。

| 型態 | 解鎖門檻 | 特性與能力 |
| :--- | :---: | :--- |
| **小貓龍**（迷你幼態） | 剛孵出（0 份） | 不受傷、不參戰；會像原版貓一樣嚇跑苦力怕，上床睡覺時會窩在腳邊並有機會叼來晨禮 |
| **龍女**（類人型） | 吃滿 **20 份** | 不受傷、不參戰；可使用 [**龍哨子**](/items/nekodragon-whistle) 自由切換已解鎖型態 |
| **龍**（龍態） | 吃滿 **40 份** | 可騎乘飛行、自動護主與下令施法；每份成長餐皆提升體型、最大血量（**40～200**）與招式威力／範圍／距離，龍態進食還會額外回復 **1/4** 血量 |
| **龍態大絕解鎖** | 吃滿 **50 份** | 滿足戰鬥與目標條件時自動施放該屬性大絕 |

## 召喚、跟隨與騎乘

以 [**龍哨子**](/items/nekodragon-whistle) 召喚、收納、切換型態或下令（完整按鍵見物品頁）。

- **召喚與限制**：領地內須有「**生成實體**」權限（見 [**領地設定**](/mechanics/land/config)）；[**首領試煉**](/mechanics/mode/boss-trial) 與 [**迷宮遠征**](/mechanics/mode/infinite-labyrinth) 開戰後可同時召喚多隻助戰，但**不可騎乘**。下線、死亡、交出哨子、進入無權限區域或進出副本會自動收納。
- **跟隨與防卡點**：依步行速度跟隨，離太遠會傳送回身邊；龍態卡在牆後約 **3 秒**也會傳送回可見處。
- **受傷與倒下**：僅**龍態**會受傷（飛行時免疫投擲物與無攻擊者的環境傷害；打頭頸為全額傷害）。倒下須等 **10 分鐘**才能再喚回，歸來時滿血且體型不變。
- **騎乘（僅龍態）**：攜帶哨子、**未蹲下**且主手非哨子／肉／刷子／貓薄荷時，右鍵即可騎乘。操作同快樂惡魂（視線飛行、跳躍上升、衝刺加速、蹲下下龍），騎乘時主人攻擊與投擲物不會傷到她。

## 戰鬥與六種屬性招式

只有**龍態**會參與戰鬥，小貓龍與龍女皆不參戰。

### 戰鬥與魔力規則

- **自動護主**：僅用咬擊與甩尾（**不消耗魔力**），不會攻擊非敵對生物、玩家、盔甲座與其他貓龍。
- **下令施法**：用 [**龍哨子**](/items/nekodragon-whistle) 指著目標右鍵即可下令（之後可切回武器）；攻擊受領地「**攻擊非敵對實體**」權限與 [**紀錄**](/mechanics/log) 約束。
- **共用魔力水晶**：所有貓龍共用主人副手的 [**魔力水晶**](/items/mana-orb)，普通招式 **6 點**、大絕 **40 點**；不足或屬性不符時改用近戰。

### 六種屬性招式與大絕一覽

各色系招式的傷害、作用範圍與攻擊距離皆隨吃過的成長餐份數成長（普通招式 **6 魔力**、大絕 **40 魔力**），所有招式皆**不會破壞方塊**。

| 色系 | 普通招式 | 大絕 | 招式效果 |
| :--- | :--- | :--- | :--- |
| <img :src="withBase('/textures/image/magic_system/element/fire.png')" width="20" alt="火焰" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **火焰龍** | 火焰槍式吐息 | 焚天火環 | 朝目標噴射 **1.5 秒**火焰並使其著火（對迷你終界主島首領龍打不痛） |
| <img :src="withBase('/textures/image/magic_system/element/ice.png')" width="20" alt="冰凍" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **冰凍龍** | 寒氣吐息 | 永凍領域 | 噴吐寒氣並施加冷凍效果 |
| <img :src="withBase('/textures/image/magic_system/element/storm.png')" width="20" alt="風暴" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **風暴龍** | 風刃 | 颶風之眼 | 放出交叉成 X 形的風刃，穿透沿途生物並擊退 |
| <img :src="withBase('/textures/image/magic_system/element/thunder.png')" width="20" alt="雷暴" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **雷暴龍** | 落雷 | 萬雷天降 | 於目標頭頂聚集雷雲後落雷，傷害目標與周圍 |
| <img :src="withBase('/textures/image/magic_system/element/earth.png')" width="20" alt="土石" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **土石龍** | 隕石 | 隕石雨 | 召喚隕石自目標頭頂砸落，對周圍造成傷害並彈開 |
| <img :src="withBase('/textures/image/magic_system/element/void.png')" width="20" alt="虛空" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **虛空龍** | 虛空能量球 | 虛空黑洞 | 蓄力吐出略帶追蹤效果的能量球，命中後炸開並擊退 |

### 大絕發動條件與首領抗控

- **大絕條件**（冷卻 **60 秒**）：已吃滿 **50 份**成長餐、處於戰鬥中，且目標為**首領／血量 100 以上敵人**，或目標 **8 格內有 3 隻以上**敵人。
- **首領抗控**：首領類與血量 **100 以上**敵人（如伏守者、劫毀獸）仍會受傷與異常狀態，但**免疫擊退、彈開、冰住、捲起與吸引**。

## 照顧、點心與好感度

- **撫摸與點心**：主手空著／非食物右鍵可撫摸（龍態須蹲下右鍵，亦可用刷子）。點心只增加心情與好感，**不推進成長**。

| 型態 | 喜歡的點心與互動道具 | 額外效果 |
| :--- | :--- | :--- |
| **小貓龍** | 生鱈魚、生鮭魚 | 丟**線／羽毛**會撲抓；同睡早上有 **70%** 機率叼來晨禮 |
| **龍女** | 餅乾、蘋果、甜莓、發光漿果、西瓜片、南瓜派、麵包、胡蘿蔔、乾海帶 | 可贈送**小花** |
| **龍態** | 生／熟牛肉、豬肉、羊肉、雞肉、兔肉 | 進食回少量血；叼回丟出的**木棒／骨頭** |

- **貓薄荷**：攜帶哨子右鍵餵食 [**貓薄荷**](/items/catnip)（龍態須在地面且無人騎乘），會興奮玩耍 **25～60 秒**，之後冷卻 **10～20 分鐘**（約 **1/3** 天生無感不消耗）。
- **好感度**：分為 **冷淡 → 普通 → 親近（≥3 天）→ 最喜歡（≥10 天）**，每日增長有上限。**10 秒內連打 3 下**會降好感，但最低為 **0**，不會攻擊主人或影響指令；她在身旁醒著時會替主人攔下部分箭矢與近戰／爆炸傷害。

## 生怪蛋物品 ID

<div class="mc-data-table">

| 物品 | 物品 ID |
| :--- | :--- |
| <img :src="withBase('/textures/item/custom/nekodragon/spawn_egg_fire.png')" width="24" alt="火焰貓龍生怪蛋" /> **火焰貓龍生怪蛋** | `nekodragon_spawn_egg_fire` |
| <img :src="withBase('/textures/item/custom/nekodragon/spawn_egg_ice.png')" width="24" alt="冰凍貓龍生怪蛋" /> **冰凍貓龍生怪蛋** | `nekodragon_spawn_egg_ice` |
| <img :src="withBase('/textures/item/custom/nekodragon/spawn_egg_storm.png')" width="24" alt="風暴貓龍生怪蛋" /> **風暴貓龍生怪蛋** | `nekodragon_spawn_egg_storm` |
| <img :src="withBase('/textures/item/custom/nekodragon/spawn_egg_thunder.png')" width="24" alt="雷暴貓龍生怪蛋" /> **雷暴貓龍生怪蛋** | `nekodragon_spawn_egg_thunder` |
| <img :src="withBase('/textures/item/custom/nekodragon/spawn_egg_earth.png')" width="24" alt="土石貓龍生怪蛋" /> **土石貓龍生怪蛋** | `nekodragon_spawn_egg_earth` |
| <img :src="withBase('/textures/item/custom/nekodragon/spawn_egg_void.png')" width="24" alt="虛空貓龍生怪蛋" /> **虛空貓龍生怪蛋** | `nekodragon_spawn_egg_void` |

</div>

---

相關頁面：[**龍哨子**](/items/nekodragon-whistle)｜[**龍蛋孵化機**](/items/nekodragon-incubator)｜[**貓龍成長餐**](/items/nekodragon-feed)｜[**魔力水晶**](/items/mana-orb)｜[**生物圖鑑**](/guide/creature)｜[**鑽石抽獎**](/mechanics/raffle/diamond)｜[**領地設定**](/mechanics/land/config)｜[**首領試煉**](/mechanics/mode/boss-trial)｜[**迷宮遠征**](/mechanics/mode/infinite-labyrinth)

<script setup>
import { withBase } from 'vitepress'
</script>
