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

緊急任務於每天 **21:00**（伺服器時間）舉行，開始前 **3 分鐘**會全服廣播，只有 **21:00** 時正在列隊的房間才能進場。場地共有 **2 個分流**（編號 `0`、`1`，未選隨機），房主可在「編輯房間配置」選擇分流；同一分流的所有玩家會一起討伐同一隻 Boss。

進場後須沿通道下至大廳，等待 **15 秒**後開打，最多進行 **10 分鐘**（Boss 倒下或時間到即結束，結算 **15 秒後**散場）。每場會從 **3 隻 Boss**（**噬界獄顎**、**狂刃蹦魔**、**萬瞳蹺魔**）中隨機出現一隻，血量為**每位參加者 `2,000`**。

## 規則

玩家會使用自己的背包進行戰鬥，每隊最多 **4 人**。死亡不掉落物品，旁觀 **15 秒**後會在出生平台重生（動作列有倒數；**已造成的傷害照算，全員倒下也不會提前結束**）；**不死圖騰**使用後有 **30 秒**冷卻。

每位玩家每 **0.5 秒**最多造成一次傷害，且只有自己的攻擊才算數，寵物和召喚物不算。場內會關閉輔助功能的「顯示血量」與「透視」，且無法攻擊其他玩家。

**噴濺與滯留藥水有效**（只影響自己、同場存活的隊友與 Boss），但**藥水箭效果及蛀蝕、結網、滲漿、蘊風無效**。Boss 免疫持續傷害與持續回血，且**立即治療幫 Boss 補多少血，就會從施放者的傷害貢獻扣回多少**（最多扣到自己的貢獻歸零，結算時按扣回後的貢獻計算獎勵）。射中方塊的箭會直接消失撿不回來，**三叉戟**則不受影響；Boss 只會攻擊大廳裡的人，也只有站在大廳裡打 Boss 才算數。

## 獎勵

只要參加緊急任務，每人固定獲得 **50** <img :src="withBase('/textures/emoji/rank.png')" width="16" alt="牌位點數" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **牌位點數**。

貓幣獎池為 **參加人數 × 20** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **貓幣**，每人獲得 `獎池 × 你們隊的平均傷害 ÷ 全場總傷害`（捨去小數），同隊拿一樣多。**獎勵不看有沒有打死 Boss**，結算時會公布全場傷害報表。

## Boss 與招式機制

三隻 Boss 皆為**不死生物**（不死剋星照原版增傷），被打時不會變紅，僅攻擊者看得到星光（弱點紅色）。大招（衝撞、暴衝、翻滾、獄顎咬、蹦魔重砸正中、蹺魔跳砸圈）約有 **1/3 傷害穿透盔甲與保護附魔**，其餘照盔甲減傷；撞牆暈約 **2 秒**（受 2 倍傷）。多人圍毆時獄顎與蹦魔會亂打一圈，蹺魔會以骨腳戳地（預警僅約 **0.35 秒**）。創造模式生怪蛋於有生成許可領地會生成在半徑約 30 格火圈內戰鬥（每位參戰者 2,000 血、無獎勵）。

完整招式細節、發狂強化與生怪蛋資訊請參閱 **[緊急任務 Boss](/creatures/emergency-task-bosses/)**，或直接查看各 Boss 頁面：

| Boss | 主要招式與發狂強化 |
| :--- | :--- |
| **[噬界獄顎](/creatures/emergency-task-bosses/gorge)** | 連續衝撞、噴火與熔岩團、跳咬；**40% 血發狂**後連撞變多、邊衝邊吐熔岩 |
| **[狂刃蹦魔](/creatures/emergency-task-bosses/bouncer)** | 彈跳、反彈鋸刃、高跳重砸、暴衝；**40% 血發狂**後跳次數加倍、落地 50% 甩鋸刃、多彈一次 |
| **[萬瞳蹺魔](/creatures/emergency-task-bosses/strider)** | 眼球彈與三連發、翻滾輾壓、跳砸一圈；**40% 血發狂**後多兩道長 **34 格**的旋轉眼光 |

## 小提示

- 穩定地每 **0.5 秒**攻擊一次就好，狂點並不會多算傷害。
- Boss 撞牆暈眩或重砸後踉蹌時會受到 **2 倍傷害**，是全力輸出的好機會。
- 地上出現預警圈時要快跑開，這類大招有部分傷害會穿透盔甲；Boss 剩餘 **40% 血量**時會發狂、出招更快。

<script setup>
import { withBase } from 'vitepress'
</script>
