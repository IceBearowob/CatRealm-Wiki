---
dataVersion: '26.12.17'
---

# 領地飛行

在具備權限的領地內可使用仿創造模式的領地飛行功能。

## 飛行條件

- 在擁有 <img :src="withBase('/textures/item/menu/land/license/fly_on.png')" width="18" alt="自由飛行" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **自由飛行**權限的領地內，即可進行仿創造模式飛行（領地擁有者永遠擁有全部權限；所有人預設權限中的「自由飛行」預設為開啟）。

## 領地飛行體力

- **體力上限**：**10 分鐘**（飛行期間會持續消耗領地飛行體力）。
- **恢復速率**：未飛行時每 **5 秒恢復 1 秒**。
- **介面顯示**：可於 TAB 或主選單查看剩餘領地飛行體力，並可在設定中選擇簡化顯示剩餘時間。

## 月卡

- 持有**[月卡](/mechanics/pass/)**可享**無限的領地飛行體力**，於領地內飛行時不會消耗體力，體力會顯示無限。

<script setup>
import { withBase } from 'vitepress'
</script>
