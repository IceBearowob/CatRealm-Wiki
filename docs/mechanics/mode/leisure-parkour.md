# 休閒跑酷

躍過重重阻礙，任一成員到終點就全隊通關！

<div class="mc-mode-guide-gallery">
  <figure class="mc-mode-guide-card">
    <img :src="withBase('/textures/image/mode_guide/leisure_parkour_0.png')" alt="休閒跑酷：空中跑酷關卡" />
    <figcaption>與隊友挑戰空中跑酷，任一人抵達終點即全隊通關</figcaption>
  </figure>
  <figure class="mc-mode-guide-card">
    <img :src="withBase('/textures/image/mode_guide/leisure_parkour_1.png')" alt="休閒跑酷：通關與離開區域" />
    <figcaption>可於大廳集合或透過離開傳點結束跑酷模式</figcaption>
  </figure>
</div>

## 玩法

- **房間與地圖**：房主選擇此模式並開始列隊，最多 **4 人**；可在「編輯房間配置」選擇地圖（共有**中型地下城、天空遺跡、太空船、石柱簇**四張，也可以選隨機）。
- **計時與通關**：場內為獨立的**冒險模式**存檔（頭上戴的裝飾帽會複製一份進來）；有人離開起點 **4 格**即開始計時（動作欄顯示耗時），**紅色圖釘**會浮在下一個路線站點上方（僅自己可見、隔牆可見，繞過站點會自動換下一站）；任一成員抵達浮空的「**終點**」即全隊通關。
- **快捷欄道具**（不可丟棄或移動）：拿在手上按右鍵，或打開背包直接點擊都能使用：
  - `1`：退出跑酷
  - `2`：記錄當前位置
  - `3～8`：返回紀錄位置
  - `9`：前往隊友位置（有隊友時）

## 規則

- **房主權限**：只有房主有「**退出跑酷**」，確認後全隊一起結束；房主離線**超過 5 分鐘**才會自動交棒給線上的隊友。
- **存檔點限制**：記錄位置時腳下須有方塊，每次間隔 **0.5 秒**，最多保留 **6 個紀錄點**。
- **重生與傷害**：死亡會在最新的紀錄點重生（沒有紀錄點就回起點）。場內沒有近戰、橫掃和摔落傷害，但**虛空和熔岩一樣危險**。
- **狀態保護**：飽食度不會下降，結束後所有資料會恢復成參加前的狀態。

## 獎勵

- **成績紀錄與完美進度**：通關後房主會收到記錄耗時的信件，全服也會公告你們的成績。若**全隊**全程皆未用過返回紀錄點／前往隊友，也沒有在紀錄點重生即通關，由**在線隊員**獲得該地圖的**完美進度**。
- **成就進度**：四張地圖都完美通關，可獲得進度「**矯若游龍**」。

## 小提示

- 每過一個難關就記錄一次位置，失手時才能馬上回來。
- 落後時可用「前往隊友位置」追上，但該場就拿不到完美進度了。
- 每日任務有時會要求完成休閒跑酷，全隊通關就算數，可得 **20** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **貓幣**與 **80** <img :src="withBase('/textures/emoji/rank.png')" width="16" alt="牌位點數" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **牌位點數**。
- 隊友會顯示在經驗值定位條上；離你 **6 格以上**時，身上還會標出名字與距離。

<script setup>
import { withBase } from 'vitepress'
</script>
