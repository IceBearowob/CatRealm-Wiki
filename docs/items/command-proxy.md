# 指令代理器

<div class="mc-item-overview">
<div class="mc-item-intro">

指令代理器是 [**商店（零售）**](/mechanics/shop/retail) 販售的自訂方塊，玩家可透過鐵砧改名綁定指令，讓其他玩家右鍵點擊並確認後以自身身分執行。

<figure class="mc-block-showcase">
  <img :src="withBase('/textures/block/custom/command_proxy__off.png')" width="64" height="64" alt="指令代理器" style="width:64px;height:64px" />
  <figcaption>指令代理器</figcaption>
</figure>

</div>
<div class="mc-item-infobox">

| 項目 | 資料 |
| :--- | :--- |
| 類型 | 自訂功能方塊 |
| 零售價 | **100** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> 貓幣 |
| 可堆疊數量 | 64 |
| 是否可以挖（敲）掉 | 可以（挖起保留名稱） |
| 正常遊玩是否可以獲得 | 可以 |

</div>
</div>

## 獲取方式

- [**商店（零售）**](/mechanics/shop/retail) 或 [`/shop command_proxy buy`](/commands/shop)（**100** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> 貓幣）。

## 使用方法

- **綁定指令**：放置前須先於**鐵砧**將方塊改名為要執行的指令（開頭斜線 `/` 可加可不加）；挖起後會保留原本的名稱。
- **懸浮提示**：上方懸浮文字會顯示「**執行指令**」與指令內容；未改名時則顯示「`需要重新命名成指令內容才能執行`」。
- **確認執行**：玩家**不蹲下右鍵**時，會跳出「要執行指令代理器的指令嗎？」確認視窗（確認期間離開方塊 **16 格以上**會自動取消）。
- **執行權限**：按下確定後會以**點擊者自身身分**執行該指令（原本不能用的指令同樣無法執行）；執行成功時方塊會亮一下。

> [!WARNING] 交易與指令安全提醒
> 點擊他人設置的指令代理器執行轉帳或付款類指令前，請務必確認視窗內的指令內容、對象與金額（見 [**貓幣**](/mechanics/cat-coin)）。

## 物品 ID

<div class="mc-data-table">

| 物品 | 物品 ID |
| :--- | :--- |
| <img :src="withBase('/textures/block/custom/command_proxy__off.png')" width="24" alt="指令代理器" /> **指令代理器** | `command_proxy` |

</div>

---

相關頁面：[**商店（零售）**](/mechanics/shop/retail)｜[**貓幣**](/mechanics/cat-coin)｜[**`/shop`**](/commands/shop)

<script setup>
import { withBase } from 'vitepress'
</script>
