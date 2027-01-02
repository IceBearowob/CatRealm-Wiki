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

### 房間與地圖

由房主選擇此模式並開始列隊，每場最多容納 **4 人**。房主可在「編輯房間配置」中挑選地圖，共有**中型地下城、天空遺跡、太空船、石柱簇**四張可選，也可以設定為隨機。

### 計時與通關

場內使用獨立的**冒險模式**存檔（頭上戴的裝飾帽會複製一份進來）。當有成員離開起點 **4 格**時便會開始計時，動作欄會顯示目前耗時；**紅色圖釘**會浮在下一個路線站點上方（僅自己可見、隔牆可見，繞過站點會自動換到下一站）。只要任一成員抵達浮空的「**終點**」，就算全隊通關。

### 快捷欄道具

快捷欄道具不可丟棄或移動，拿在手上按右鍵，或是打開背包直接點擊都能使用：

| 快捷欄 | 功能 |
| :---: | :--- |
| `1` | 退出跑酷 |
| `2` | 記錄當前位置 |
| `3～8` | 返回紀錄位置 |
| `9` | 前往隊友位置（有隊友時） |

## 規則

只有房主持有「**退出跑酷**」道具，確認後全隊會一起結束；若房主離線**超過 5 分鐘**，房主身分才會自動交棒給線上的隊友。記錄位置時腳下必須有方塊，每次記錄間隔 **0.5 秒**，每人最多保留 **6 個紀錄點**。

死亡時會在最新的紀錄點重生（若沒有紀錄點就回到起點）。場內沒有近戰、橫掃和摔落傷害，但**虛空和熔岩一樣危險**。此外，場內的飽食度不會下降，模式結束後所有資料都會恢復成參加前的狀態。

## 獎勵

通關後房主會收到記錄耗時的信件，全服也會公告隊伍的成績。若**全隊**在全程中皆未用過返回紀錄點／前往隊友，也沒有在紀錄點重生即完成通關，則由**在線隊員**獲得該地圖的**完美進度**。當四張地圖都達成完美通關時，可獲得成就進度「**矯若游龍**」。

## 小提示

- 每過一個難關就記錄一次位置，失手時才能馬上回來。
- 落後時可用「前往隊友位置」追上，但該場就拿不到完美進度了。
- 每日任務有時會要求完成休閒跑酷，全隊通關就算數，可得 **20** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **貓幣**與 **80** <img :src="withBase('/textures/emoji/rank.png')" width="16" alt="牌位點數" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **牌位點數**。
- 隊友會顯示在經驗值定位條上；離你 **6 格以上**時，身上還會標出名字與距離。

---

相關頁面：[**`/parkour`**](/commands/parkour)｜[**進度**](/mechanics/advancements)｜[**任務**](/mechanics/task)｜[**模式**](/mechanics/mode/)

<script setup>
import { withBase } from 'vitepress'
</script>
