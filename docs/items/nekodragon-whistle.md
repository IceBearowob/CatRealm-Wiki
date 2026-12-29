# 龍哨子

<div class="mc-item-overview">
<div class="mc-item-intro">

龍哨子是綁定並指揮單一 [**貓龍**](/creatures/nekodragon) 的專屬工具，**誰身上帶著該支哨子，誰就能召喚與指揮對應的貓龍**。龍哨子由孵化時掉落的**龍蛋殼**合成而來，六種屬性各有專屬的出場與收納外觀。

<div class="mc-block-showcase-group">
  <figure class="mc-block-showcase">
    <img :src="withBase('/textures/item/custom/nekodragon/egg_shell.png')" width="64" height="64" alt="龍蛋殼" style="width:64px;height:64px" />
    <figcaption>龍蛋殼（合成材料）</figcaption>
  </figure>
  <figure class="mc-block-showcase">
    <img :src="withBase('/textures/item/custom/nekodragon/whistle.png')" width="64" height="64" alt="龍哨子（舊版外觀）" style="width:64px;height:64px" />
    <figcaption>龍哨子（舊版外觀）</figcaption>
  </figure>
</div>

</div>
<div class="mc-item-infobox">

| 項目 | 資料 |
| :--- | :--- |
| 類型 | 寵物召喚工具 |
| 稀有度 | 史詩（龍哨子）／普通（龍蛋殼） |
| 可堆疊數量 | 1（不可堆疊） |
| 正常遊玩是否可以獲得 | 可以（由龍蛋殼合成） |

</div>
</div>

## 獲取方式

- **龍蛋殼**：由 [**龍蛋孵化機**](/items/nekodragon-incubator) 孵出小貓龍時一併掉落，記著該隻貓龍的資料（完整孵化流程與條件請見 [**龍蛋孵化機**](/items/nekodragon-incubator)）。
- **合成龍哨子**：於工作台放入該顆**龍蛋殼**，即可合成綁定該隻貓龍的**龍哨子**。

<CatRealmCraftingRecipe
  shapeless
  :slots="[
    { icon: '/textures/item/custom/nekodragon/egg_shell.png', name: '龍蛋殼' },
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null
  ]"
  :output="{ icon: '/textures/item/custom/nekodragon/whistle.png', name: '龍哨子' }"
/>

## 使用方法

主手拿著綁定的龍哨子即可依情境操作；物品說明內附各項操作的圖示，手持時動作列也會即時顯示**現在按右鍵會執行的指令**、**貓龍血量（5 顆心）**與**三種型態解鎖狀態**，貓龍頭頂亦會冒出當前指令的泡泡。

| 貓龍狀態 | 操作方式 | 執行效果 |
| :--- | :--- | :--- |
| **收納中** | 主手拿哨子按**右鍵（使用）** | **召喚**貓龍至身邊（領地須具「**生成實體**」權限，或於 [**首領試煉**](/mechanics/mode/boss-trial)／[**迷宮遠征**](/mechanics/mode/infinite-labyrinth) 開戰後召喚；倒下後須等 **10 分鐘**才能再喚回） |
| **出場中** | **避開貓龍本身**，**蹲下右鍵** | **收納**該哨子對應的貓龍（同時召喚多隻時，收納一隻不會收走其他貓龍） |
| **出場中** | **直接對貓龍右鍵** | 切換 **坐下／跟隨** |
| **出場中** | **蹲下對貓龍右鍵** | 切換 **已解鎖型態**（小貓龍／龍女／龍態） |
| **出場中** | 對**方塊頂面右鍵** | 指示貓龍**前往**該位置 |
| **出場中** | 指著**生物右鍵** | 指示龍態貓龍**攻擊**該目標（下令後可切回武器，哨子留在背包即可；不會攻擊玩家、盔甲座與貓龍） |
| **出場中** | 對**空中、牆面或天花板右鍵** | 將貓龍**叫回**身邊 |

> [!TIP] 多隻貓龍與副手施法
> 領地內或副本開戰後可使用不同龍哨子同時召喚多隻貓龍；下令攻擊時全部龍態貓龍共用副手 [**魔力水晶**](/items/mana-orb)（普招 **6 點**、大絕 **40 點**），完整戰鬥與招式說明請參閱 [**貓龍**](/creatures/nekodragon#戰鬥與六種屬性招式)。

### 自動收納條件

- **移出或交出哨子**：立即收起該哨子對應的那隻貓龍。
- **下線、死亡、進入無權限區域或進出副本**：**全數收納**目前出場中的所有貓龍。

## 其他

### 屬性外觀一覽

六種屬性皆有專屬龍哨子外觀，並會依該隻貓龍目前處於**出場中**或**收納中**自動切換圖示；過去取得的舊版哨子外觀仍可繼續正常使用。

| 屬性 | 出場中 | 收納中 |
| :--- | :---: | :---: |
| <img :src="withBase('/textures/image/magic_system/element/fire.png')" width="20" alt="火焰" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **火焰** | <img :src="withBase('/textures/item/custom/nekodragon/whistle_fire.png')" width="32" alt="火焰龍哨子（出場中）" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | <img :src="withBase('/textures/item/custom/nekodragon/whistle_fire_stored.png')" width="32" alt="火焰龍哨子（收納中）" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> |
| <img :src="withBase('/textures/image/magic_system/element/ice.png')" width="20" alt="冰凍" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **冰凍** | <img :src="withBase('/textures/item/custom/nekodragon/whistle_ice.png')" width="32" alt="冰凍龍哨子（出場中）" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | <img :src="withBase('/textures/item/custom/nekodragon/whistle_ice_stored.png')" width="32" alt="冰凍龍哨子（收納中）" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> |
| <img :src="withBase('/textures/image/magic_system/element/storm.png')" width="20" alt="風暴" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **風暴** | <img :src="withBase('/textures/item/custom/nekodragon/whistle_storm.png')" width="32" alt="風暴龍哨子（出場中）" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | <img :src="withBase('/textures/item/custom/nekodragon/whistle_storm_stored.png')" width="32" alt="風暴龍哨子（收納中）" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> |
| <img :src="withBase('/textures/image/magic_system/element/thunder.png')" width="20" alt="雷暴" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **雷暴** | <img :src="withBase('/textures/item/custom/nekodragon/whistle_thunder.png')" width="32" alt="雷暴龍哨子（出場中）" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | <img :src="withBase('/textures/item/custom/nekodragon/whistle_thunder_stored.png')" width="32" alt="雷暴龍哨子（收納中）" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> |
| <img :src="withBase('/textures/image/magic_system/element/earth.png')" width="20" alt="土石" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **土石** | <img :src="withBase('/textures/item/custom/nekodragon/whistle_earth.png')" width="32" alt="土石龍哨子（出場中）" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | <img :src="withBase('/textures/item/custom/nekodragon/whistle_earth_stored.png')" width="32" alt="土石龍哨子（收納中）" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> |
| <img :src="withBase('/textures/image/magic_system/element/void.png')" width="20" alt="虛空" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **虛空** | <img :src="withBase('/textures/item/custom/nekodragon/whistle_void.png')" width="32" alt="虛空龍哨子（出場中）" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | <img :src="withBase('/textures/item/custom/nekodragon/whistle_void_stored.png')" width="32" alt="虛空龍哨子（收納中）" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> |

### 物品特性與掉落保護

| 項目 | 龍哨子 | 龍蛋殼 |
| :--- | :--- | :--- |
| **稀有度** | 史詩 | 普通 |
| **最大堆疊數** | **1**（不可堆疊） | **1**（不可堆疊） |
| **創造物品欄取得** | 否（須由綁定龍蛋殼合成） | 否（須由龍蛋孵化機孵出） |
| **掉落物保護** | 不會消失，免疫爆炸、火與岩漿；**落入虛空會遺失** | 不會消失，免疫爆炸、火與岩漿；**落入虛空會遺失** |

> [!WARNING] 注意虛空遺失風險
> 龍哨子與龍蛋殼雖然不會自然消失且免疫爆炸、火焰與岩漿，但一旦**掉入虛空即會永久消失**，請在空島邊緣操作時多加留意。

---

相關頁面：[**貓龍**](/creatures/nekodragon)｜[**龍蛋孵化機**](/items/nekodragon-incubator)｜[**貓龍成長餐**](/items/nekodragon-feed)｜[**魔力水晶**](/items/mana-orb)｜[**領地設定**](/mechanics/land/config)｜[**首領試煉**](/mechanics/mode/boss-trial)｜[**迷宮遠征**](/mechanics/mode/infinite-labyrinth)

<script setup>
import { withBase } from 'vitepress'
</script>
