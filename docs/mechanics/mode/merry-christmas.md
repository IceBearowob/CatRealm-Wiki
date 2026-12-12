# 聖誕快樂

雪球打中聖誕貓就有禮物，金幣結束時全部換成 <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **貓幣**！

<div class="mc-mode-guide-gallery">
  <figure class="mc-mode-guide-card">
    <img :src="withBase('/textures/image/mode_guide/merry_christmas_0.png')" alt="聖誕快樂：向聖誕貓投擲雪球" />
    <figcaption>使用雪球瞄準並擊中場上的聖誕貓</figcaption>
  </figure>
  <figure class="mc-mode-guide-card">
    <img :src="withBase('/textures/image/mode_guide/merry_christmas_1.png')" alt="聖誕快樂：擊中掉落禮物" />
    <figcaption>打中聖誕貓即可獲得掉落的聖誕禮物</figcaption>
  </figure>
  <figure class="mc-mode-guide-card">
    <img :src="withBase('/textures/image/mode_guide/merry_christmas_2.png')" alt="聖誕快樂：聖誕樹階段金幣雙倍" />
    <figcaption>聖誕貓爬上聖誕樹期間，擊中可享 ×2 金幣加成</figcaption>
  </figure>
  <figure class="mc-mode-guide-card">
    <img :src="withBase('/textures/image/mode_guide/merry_christmas_3.png')" alt="聖誕快樂：金幣換貓幣與第一名獎勵" />
    <figcaption>金幣 1:1 換成貓幣，各分流第一名可獲「小雪人」</figcaption>
  </figure>
</div>

## 玩法

- **舉辦時間與分流**：每年在**包含 12 月 25 日的那一週**（週一到週日）舉辦，每天 **21:15**（伺服器時間）開始。開始前須讓房間保持列隊，最多 **4 人**；共有 **3 個分流**，房主可在「編輯房間配置」選分流（和朋友選同一個就會在同一場），開始時各分流依隨機順序每隔 **15 秒**進場。
- **進行流程**：先觀察 **20 秒**，接著在聖誕小鎮裡進行 **5 分鐘**。
- **追擊聖誕貓**：每個分流有一隻發著金光的聖誕貓在小鎮的地標之間跑來跑去、偶爾跳上屋頂。用雪球打中牠，牠就會朝你丟一個寫著你名字的禮物盒（只有你打得開）；**最後 60 秒**牠會爬上廣場的大聖誕樹，這時丟出的禮物金幣**加倍**。

## 規則

- **門檻與狀態保護**：須達 <img :src="withBase('/textures/item/menu/rank/iron_rank.png')" width="18" alt="鐵牌" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **鐵牌（500 點）以上**才能參加；死亡時物品不會掉落。進場時背包裡會有 **16 顆雪球**並戴上聖誕帽，飽食度不會下降，結束後恢復原本的背包與資料。
- **雪球與禮物冷卻**：雪球每秒補 1 顆、最多 **16 顆**；只對聖誕貓有用，打到玩家沒有作用。同一個人 **2 秒內**最多拿到一個禮物，禮物 **30 秒**沒打開就會消失。
- **禮物盒機率與內容**：
  - **85%**：**1～3 枚金幣**
  - **15%**：道具（打開後直接放進背包，為 **8 顆終界珍珠**、**16 個風彈**，或**跳躍 II／迅捷 II 飛濺藥水**其中之一）

## 獎勵

- **貓幣兌換**：時間結束時，背包裡的每 1 枚金幣都會換成 **1** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **貓幣**。
- **分流第一名限定獎勵**：每一場、每個分流金幣最多的人（同分都算）送一個限定的「**小雪人**」，寄到信箱且可重複領取；對著地面按右鍵就能擺下。

## 小提示

- 看金色的發光外框找聖誕貓，隔著房子和樹葉也看得到。
- 牠停下來的時候最好打；跑起來跟玩家疾跑一樣快。
- 牠在樹上或屋頂上時退到外面往上丟，站在正下方會被擋住。
- 禮物落在你丟雪球的地方旁邊，記得在 **30 秒內**打開。

<script setup>
import { withBase } from 'vitepress'
</script>
