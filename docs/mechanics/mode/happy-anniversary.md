# 周年快樂

開驚喜盒蒐集金幣，結束時全部換成 <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **貓幣**！

<div class="mc-mode-guide-gallery">
  <figure class="mc-mode-guide-card">
    <img :src="withBase('/textures/image/mode_guide/happy_anniversary_0.png')" alt="周年快樂：開啟驚喜盒" />
    <figcaption>在活動場地內尋找並開啟黃色「?」驚喜盒</figcaption>
  </figure>
  <figure class="mc-mode-guide-card">
    <img :src="withBase('/textures/image/mode_guide/happy_anniversary_1.png')" alt="周年快樂：驚喜盒內容物機率" />
    <figcaption>驚喜盒機率：80% 開出金幣、15% 道具、5% TNT</figcaption>
  </figure>
  <figure class="mc-mode-guide-card">
    <img :src="withBase('/textures/image/mode_guide/happy_anniversary_2.png')" alt="周年快樂：金幣換貓幣與參加獎勵" />
    <figcaption>結束時金幣 1:1 換成貓幣，參加即贈 1 天月卡</figcaption>
  </figure>
</div>

## 玩法

- **舉辦時間與分流**：只在周年慶當週舉辦（**10 月 11 日所在那週的週一到週日**；非活動週在「慶典」分類仍看得到並標註下次開放週次），每天 **21:15**（伺服器時間，與「聖誕快樂」同時間）開始，開始前 **3 分鐘**全服廣播。時間到時仍在列隊的房間才能進場，最多 **4 人**，共有 **5 個分流**（編號 `0～4`，未選隨機；房主可在「編輯房間配置」選分流），開始時各分流依隨機順序每隔 **15 秒**進場。
- **進行流程與開盒**：前 **20 秒**為旁觀者觀察，接著以**冒險模式**在城堡小鎮裡進行 **5 分鐘**。地上散布著黃色「**?**」驚喜盒，**不要潛行**，直接對它按右鍵就能打開（打開後變為「損壞的驚喜盒」）。

## 規則

- **門檻與狀態保護**：須達 <img :src="withBase('/textures/item/menu/rank/iron_rank.png')" width="18" alt="鐵牌" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **鐵牌（500 點）以上**才能參加；死亡在出生點重生，物品不會掉落；**場內沒有禁止玩家互相攻擊**；隊友離 **4 格以上**會標出名字與距離。進場時背包是空的並戴上彩色頭帶，飽食度不會下降，結束後恢復原本的背包與資料。
- **驚喜盒機率與內容**：
  - **80%**：掉落 **1～2 枚金幣**
  - **15%**：掉落道具（為 **8 顆終界珍珠**、**16 個風彈**，或**跳躍 II／迅捷 II 飛濺藥水**其中之一）
  - **5%**：冒出點燃的 **TNT**，**2 秒後**爆炸（**會炸傷附近的人，但不會炸壞地圖**）

## 獎勵

- **貓幣兌換**：時間結束時公布全場金幣報表，背包裡的每 1 枚金幣會換成 **1** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **貓幣**（金幣帶不出場，**20 秒後散場**）。
- **參加固定獎勵**：**只要參加，每人固定獲得 [月卡](/mechanics/pass/) 1 天**。

## 小提示

- 用終界珍珠、風彈和藥水移動得更快，就能多開幾個盒子。
- 打開盒子後聽到點燃聲就快跑，TNT **2 秒**就會爆炸。
- 只有結束時還在背包裡的金幣才算數，別把它們丟掉；盒子開出的金幣和道具只有打開的人撿得起來。

<script setup>
import { withBase } from 'vitepress'
</script>
