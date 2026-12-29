# 擬人化盔甲座

<div class="mc-item-overview">
<div class="mc-item-intro">

擬人化盔甲座改造道具由 [**商店（零售）**](/mechanics/shop/retail) 販售，可將原版盔甲座改造為以**自身皮膚呈現的玩家模型**。若想讓擬人化盔甲座活動起來，請搭配安裝 [**擬人化盔甲座靈魂**](/items/humanoid-armor-stand-spirit)。

<div class="mc-block-showcase-group">
  <figure class="mc-block-showcase">
    <img :src="withBase('/textures/item/custom/armor_stand_arms.png')" width="64" height="64" alt="盔甲座手臂" style="width:64px;height:64px" />
    <figcaption>盔甲座手臂</figcaption>
  </figure>
  <figure class="mc-block-showcase">
    <img :src="withBase('/textures/item/custom/armor_stand_miniaturize.png')" width="64" height="64" alt="盔甲座迷你化" style="width:64px;height:64px" />
    <figcaption>盔甲座迷你化</figcaption>
  </figure>
  <figure class="mc-block-showcase">
    <img :src="withBase('/textures/item/custom/humanoid_armor_stand.png')" width="64" height="64" alt="盔甲座擬人化" style="width:64px;height:64px" />
    <figcaption>盔甲座擬人化</figcaption>
  </figure>
</div>

</div>
<div class="mc-item-infobox">

| 項目 | 資料 |
| :--- | :--- |
| 類型 | 實體改造道具 |
| 可堆疊數量 | 64 |
| 正常遊玩是否可以獲得 | 可以 |

</div>
</div>

## 獲取方式

- [**商店（零售）**](/mechanics/shop/retail) 使用貓幣購買（亦可使用 [`/shop`](/commands/shop) 指令購買）。

## 使用方法

- **改造流程**：先使用**盔甲座手臂** → （選用）**盔甲座迷你化** → **盔甲座擬人化** → （選用）安裝 **1 個** [**擬人化盔甲座靈魂**](/items/humanoid-armor-stand-spirit)。
- **生命與受傷規則**：不會被推動，擁有 **15 點生命**；僅玩家攻擊、箭、三叉戟、火球、爆炸、火焰、重錘等傷害能造成傷害，**怪物近戰打不傷**。
- **破壞與返還**：被打掉時，**盔甲座本體、手臂、擬人化、迷你化（若有）、靈魂與裝備**皆會完整掉落歸還。
- **姿勢互動**：持 [**貓薄荷**](/items/catnip) 對擬人化盔甲座右鍵，第一次**蹲下**、第二次**躺平**（裝有靈魂者 **20 秒**後會起身繼續活動）。
- **創造模式**：改造道具在創造模式下使用不會消耗數量。

## 其他

### 改造道具一覽

| 圖示 | 名稱 | 零售價 | 使用方式與效果 |
| :---: | :--- | :---: | :--- |
| <img :src="withBase('/textures/item/custom/armor_stand_arms.png')" width="24" alt="盔甲座手臂" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **盔甲座手臂** | **100** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | 對無手臂的盔甲座右鍵安裝手臂（須「**使用實體**」權限）；擬人化的前置道具，打掉盔甲座會掉落歸還 |
| <img :src="withBase('/textures/item/custom/armor_stand_miniaturize.png')" width="24" alt="盔甲座迷你化" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **盔甲座迷你化** | **100** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | 對一般大小的盔甲座右鍵縮小為迷你體型（須「**使用實體**」權限）；擬人化後會維持縮小體型，打掉會掉落歸還 |
| <img :src="withBase('/textures/item/custom/humanoid_armor_stand.png')" width="24" alt="盔甲座擬人化" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **盔甲座擬人化** | **200** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | 對**已裝手臂**的盔甲座右鍵轉換為自身皮膚的玩家模型（須「**使用實體**」與「**生成實體**」權限），保留裝備、名稱與迷你體型 |

## 物品 ID

<div class="mc-data-table">

| 物品 | 物品 ID |
| :--- | :--- |
| <img :src="withBase('/textures/item/custom/armor_stand_arms.png')" width="24" alt="盔甲座手臂" /> **盔甲座手臂** | `armor_stand_arms` |
| <img :src="withBase('/textures/item/custom/armor_stand_miniaturize.png')" width="24" alt="盔甲座迷你化" /> **盔甲座迷你化** | `armor_stand_miniaturize` |
| <img :src="withBase('/textures/item/custom/humanoid_armor_stand.png')" width="24" alt="盔甲座擬人化" /> **盔甲座擬人化** | `humanoid_armor_stand` |

</div>

---

相關頁面：[**擬人化盔甲座靈魂**](/items/humanoid-armor-stand-spirit)｜[**商店（零售）**](/mechanics/shop/retail)｜[**貓薄荷**](/items/catnip)｜[**領地設定**](/mechanics/land/config)

<script setup>
import { withBase } from 'vitepress'
</script>
