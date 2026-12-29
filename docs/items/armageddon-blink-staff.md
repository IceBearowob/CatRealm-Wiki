# 傳送法杖

> [!WARNING] 資料變動提醒
> 資料仍會調整，遊戲內容有可能變動。

<div class="mc-item-overview">
<div class="mc-item-intro">

傳送法杖是 [**天魔滅世**](/mechanics/mode/armageddon) 場內發放的機動與自救法杖。依照準星瞄準的**方塊面**施放紫色法陣，短暫預警後傳送過去；掉下空島時須瞄準能站立的方塊**頂面**才能拉回島上。

<figure class="mc-block-showcase">
  <img :src="withBase('/textures/item/custom/armageddon_war/blink.png')" width="64" height="64" alt="傳送法杖" style="width:64px;height:64px" />
  <figcaption>傳送法杖</figcaption>
</figure>

</div>
<div class="mc-item-infobox">

| 項目 | 資料 |
| :--- | :--- |
| 類型 | 模式專屬道具 |
| 施放距離 | **20 格內**方塊面 |
| 預警時間 | **0.8 秒**（紫色法陣） |
| 冷卻時間 | 每名開場隊員 **1.5 秒** |
| 耐久度 | 無限 |
| 正常遊玩是否可以獲得 | 不可以（僅限模式場內發放） |

</div>
</div>

## 獲取方式

- 進入 [**天魔滅世**](/mechanics/mode/armageddon) 模式後由系統統一發放，欄位固定，不需準備魔力。
- 玩家原本的背包不會帶進場內，對戰結束後即會恢復，場內法杖無法帶出場外。

## 使用方法

- 瞄準 **20 格內**的方塊面使用，會在目標位置放出**紫色法陣**，並於 **0.8 秒**預警後傳送過去。
- **依瞄準面判定落點**：瞄準方塊的**側面或底面**會傳送到該面外側，若腳下懸空就會繼續下墜；想回到島上，請瞄準能站立的**方塊頂面**。
- **取消與退還冷卻**：預警期間若目標方塊崩落或落點被擋住，會**取消傳送並退還冷卻**。
- **少人加成**：冷卻時間依開場隊員人數計算，**每名開場隊員 1.5 秒**（人數越少冷卻越短）；加成在開場時決定，中途有人倒下也不會改變。

---

相關頁面：[**天魔滅世**](/mechanics/mode/armageddon)｜[**擊退法杖**](/items/armageddon-push-staff)｜[**超級擊退法杖**](/items/armageddon-super-staff)｜[**神晶**](/items/armageddon-crystal)

<script setup>
import { withBase } from 'vitepress'
</script>
