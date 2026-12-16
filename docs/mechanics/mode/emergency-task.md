# 緊急任務

每天一次全服討伐 Boss，傷害越高 <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **貓幣**越多！

<div class="mc-mode-guide-gallery">
  <figure class="mc-mode-guide-card">
    <img :src="withBase('/textures/image/mode_guide/emergency_task_0.png')" alt="緊急任務：全服討伐 Boss 示意一" />
    <figcaption>每日開啟全服共同討伐的緊急任務 Boss 戰</figcaption>
  </figure>
  <figure class="mc-mode-guide-card">
    <img :src="withBase('/textures/image/mode_guide/emergency_task_1.png')" alt="緊急任務：全服討伐 Boss 示意二" />
    <figcaption>面對不同類型的強敵協力輸出傷害</figcaption>
  </figure>
  <figure class="mc-mode-guide-card">
    <img :src="withBase('/textures/image/mode_guide/emergency_task_2.png')" alt="緊急任務：依傷害比例發放貓幣" />
    <figcaption>依對 Boss 造成的傷害發放對應比例的貓幣獎勵</figcaption>
  </figure>
</div>

## 玩法

- **舉辦時間與進場**：每天 **21:00**（伺服器時間）舉行，開始前 **3 分鐘**會全服廣播；只有 **21:00** 時正在列隊的房間才能進場，也可直接輸入公告裡的 `/room mode emergency_task` 快速切換模式。
- **分流設定**：共 **2 個分流**，同一分流的所有玩家一起討伐同一隻 Boss；房主可在「編輯房間配置」選擇分流。
- **戰鬥時程**：進場等待 **15 秒**後開打，最多進行 **10 分鐘**（Boss 倒下或時間到即結束）；每場會從 **3 隻 Boss**（**噬界獄顎**、**狂刃蹦魔**、**萬瞳蹺魔**）中隨機出現一隻，血量依參加人數增加。

## 規則

- **裝備與復活**：使用自己的背包，每隊最多 **4 人**；死亡不掉落物品，旁觀 **15 秒**後會在出生平台重生。**不死圖騰**使用後有 **30 秒**冷卻。
- **傷害與寵物限制**：每位玩家每 **0.5 秒**最多造成一次傷害，且只有自己的攻擊才算數，寵物和召喚物不算。
- **藥水、投射物與領域**：只有自己喝下的藥水有效（噴濺、滯留藥水與藥水箭都沒有作用），也無法攻擊玩家。射中方塊的箭會直接消失撿不回來，**三叉戟**則不受影響。Boss 只會攻擊大廳裡的人，也只有站在大廳裡打 Boss 才算數。

## 獎勵

- **參加固定獎勵**：只要參加，每人固定獲得 **50** <img :src="withBase('/textures/emoji/rank.png')" width="16" alt="牌位點數" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **牌位點數**。
- **貓幣獎池分配**：**貓幣獎池 = 參加人數 × 20** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **貓幣**，依各隊造成的傷害佔全場的比例分配，同一隊的隊員拿到一樣多（大家出力差不多時，每人約可拿 **20 貓幣**）。

## 小提示

- 穩定地每 **0.5 秒**攻擊一次就好，狂點並不會多算傷害。
- Boss 撞牆暈眩或重砸後踉蹌時會受到 **2 倍傷害**，是全力輸出的好機會。
- 地上出現預警圈時要快跑開，這類大招有部分傷害會穿透盔甲；Boss 剩餘 **40% 血量**時會發狂、出招更快。

<script setup>
import { withBase } from 'vitepress'
</script>
