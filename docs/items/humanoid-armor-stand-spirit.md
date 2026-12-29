# 擬人化盔甲座靈魂

<div class="mc-item-overview">
<div class="mc-item-intro">

擬人化盔甲座靈魂由 [**商店（零售）**](/mechanics/shop/retail) 販售，對 [**擬人化盔甲座**](/items/humanoid-armor-stand) 右鍵安裝後，即可賦予個性並開始活動（須具備「**使用實體**」與「**生成實體**」權限）。

</div>
<div class="mc-item-infobox">

| 項目 | 資料 |
| :--- | :--- |
| 類型 | 實體改造道具（靈魂） |
| 可堆疊數量 | 64 |
| 正常遊玩是否可以獲得 | 可以 |

</div>
</div>

## 獲取方式

- [**商店（零售）**](/mechanics/shop/retail) 使用貓幣購買（亦可使用 [`/shop`](/commands/shop) 指令購買）。

## 使用方法

- **安裝與更換**：每座僅能安裝 **1 個**靈魂；想更換時須先打掉盔甲座收回靈魂。
- **活動範圍與對象**：以安裝位置為「家」，僅在**家周圍 32 格內**活動，且只會理會**生存或冒險模式**的玩家。
- **攻擊計算**：攻擊時使用手持武器，傷害、附魔與耐久消耗皆依武器本身計算；空手攻擊傷害為 **1 點**。
- **暫停活動**：持 [**貓薄荷**](/items/catnip) 對裝有靈魂的擬人化盔甲座右鍵，會使其暫停活動 **20 秒**後起身繼續活動。
- **創造模式**：在創造模式下安裝靈魂不會消耗數量。

## 其他

### 靈魂圖鑑

| 圖示 | 名稱 | 零售價 | 行為與個性 |
| :---: | :--- | :---: | :--- |
| <img :src="withBase('/textures/item/custom/humanoid_armor_stand_spirit_guardian.png')" width="24" alt="守衛" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **守衛** | **700** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | 平常站守家中，主動攻擊範圍內的敵對生物（依生物當下是否敵對判定，不會誤攻具怪物外形的寵物／中立角色）；被打會還手 |
| <img :src="withBase('/textures/item/custom/humanoid_armor_stand_spirit_hostile.png')" width="24" alt="敵對" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **敵對** | **700** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | 平常站在家中，主動攻擊範圍內的玩家；被打會還手 |
| <img :src="withBase('/textures/item/custom/humanoid_armor_stand_spirit_wandering.png')" width="24" alt="閒逛" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **閒逛** | **300** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | 在家附近四處走動、東張西望 |
| <img :src="withBase('/textures/item/custom/humanoid_armor_stand_spirit_mischievous.png')" width="24" alt="調皮" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **調皮** | **300** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | 繞到未注視牠的玩家背後偷襲一下後逃跑，被看到時也會逃開 |
| <img :src="withBase('/textures/item/custom/humanoid_armor_stand_spirit_timid.png')" width="24" alt="膽小" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **膽小** | **300** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | 附近有玩家就會逃跑，被逼到角落時會發抖 |
| <img :src="withBase('/textures/item/custom/humanoid_armor_stand_spirit_enthusiastic.png')" width="24" alt="熱情" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **熱情** | **300** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | 跟隨在最近玩家身邊約 **2 格**處，被注視時會開心地跳躍 |
| <img :src="withBase('/textures/item/custom/humanoid_armor_stand_spirit_grumpy.png')" width="24" alt="討厭" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **討厭** | **300** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | 故意擋在玩家前進方向前方，遭玩家攻擊時會還手一下 |
| <img :src="withBase('/textures/item/custom/humanoid_armor_stand_spirit_watchful.png')" width="24" alt="目視" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **目視** | **100** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | 站在家中注視附近的玩家 |

## 物品 ID

<div class="mc-data-table">

| 物品 | 物品 ID |
| :--- | :--- |
| <img :src="withBase('/textures/item/custom/humanoid_armor_stand_spirit_guardian.png')" width="24" alt="守衛" /> **守衛** | `humanoid_armor_stand_spirit_guardian` |
| <img :src="withBase('/textures/item/custom/humanoid_armor_stand_spirit_hostile.png')" width="24" alt="敵對" /> **敵對** | `humanoid_armor_stand_spirit_hostile` |
| <img :src="withBase('/textures/item/custom/humanoid_armor_stand_spirit_wandering.png')" width="24" alt="閒逛" /> **閒逛** | `humanoid_armor_stand_spirit_wandering` |
| <img :src="withBase('/textures/item/custom/humanoid_armor_stand_spirit_mischievous.png')" width="24" alt="調皮" /> **調皮** | `humanoid_armor_stand_spirit_mischievous` |
| <img :src="withBase('/textures/item/custom/humanoid_armor_stand_spirit_timid.png')" width="24" alt="膽小" /> **膽小** | `humanoid_armor_stand_spirit_timid` |
| <img :src="withBase('/textures/item/custom/humanoid_armor_stand_spirit_enthusiastic.png')" width="24" alt="熱情" /> **熱情** | `humanoid_armor_stand_spirit_enthusiastic` |
| <img :src="withBase('/textures/item/custom/humanoid_armor_stand_spirit_grumpy.png')" width="24" alt="討厭" /> **討厭** | `humanoid_armor_stand_spirit_grumpy` |
| <img :src="withBase('/textures/item/custom/humanoid_armor_stand_spirit_watchful.png')" width="24" alt="目視" /> **目視** | `humanoid_armor_stand_spirit_watchful` |

</div>

---

相關頁面：[**擬人化盔甲座**](/items/humanoid-armor-stand)｜[**商店（零售）**](/mechanics/shop/retail)｜[**貓薄荷**](/items/catnip)｜[**領地設定**](/mechanics/land/config)

<script setup>
import { withBase } from 'vitepress'
</script>
