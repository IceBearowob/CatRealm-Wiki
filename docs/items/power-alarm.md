# 電源警報器

電源警報器是 [**商店（零售）**](/mechanics/shop/retail) 販售的免紅石狀態指示方塊，包含**電源中斷警報器**與**電源恢復警報器**，會依照伺服器重啟倒數與運行狀態自動亮暗閃爍。

<div class="mc-block-showcase-group">
  <figure class="mc-block-showcase">
    <img :src="withBase('/textures/block/custom/power_disable_alarm__off.png')" width="64" height="64" alt="電源中斷警報器" style="width:64px;height:64px" />
    <figcaption>電源中斷警報器</figcaption>
  </figure>
  <figure class="mc-block-showcase">
    <img :src="withBase('/textures/block/custom/power_enable_alarm__off.png')" width="64" height="64" alt="電源恢復警報器" style="width:64px;height:64px" />
    <figcaption>電源恢復警報器</figcaption>
  </figure>
</div>

## 種類與觸發條件

| 圖示 | 名稱 | 零售價 | 物品 ID | 閃爍條件 |
| :---: | :--- | :---: | :--- | :--- |
| <img :src="withBase('/textures/block/custom/power_disable_alarm__off.png')" width="24" alt="電源中斷警報器" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **電源中斷警報器** | **100** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | `power_disable_alarm` | 伺服器排定重啟且倒數剩 **3 分鐘以內**時，每 **0.5 秒**亮暗交替閃爍 |
| <img :src="withBase('/textures/block/custom/power_enable_alarm__off.png')" width="24" alt="電源恢復警報器" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **電源恢復警報器** | **100** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | `power_enable_alarm` | 伺服器開機超過 **3 分鐘**且無重啟倒數時，持續閃爍 |

## 取得方式

- [**商店（零售）**](/mechanics/shop/retail) 使用貓幣購買（亦可使用 [`/shop`](/commands/shop) 指令購買）。

---

相關頁面：[**商店（零售）**](/mechanics/shop/retail)｜[**`/shop`**](/commands/shop)｜[**`/special item`**](/commands/special-items#general)

<script setup>
import { withBase } from 'vitepress'
</script>
