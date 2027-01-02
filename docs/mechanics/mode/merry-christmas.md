# 聖誕快樂

往前走滾動自己的雪球吸收積雪，依積分比例瓜分 <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **貓幣**，各分流第一名獲得限定家具「**小雪人**」！

<div class="mc-mode-guide-gallery">
  <figure class="mc-mode-guide-card">
    <img :src="withBase('/textures/image/mode_guide/merry_christmas_0.png')" alt="聖誕快樂：往前走滾動自己的雪球" />
    <figcaption>往前走，滾動自己的雪球</figcaption>
  </figure>
  <figure class="mc-mode-guide-card">
    <img :src="withBase('/textures/image/mode_guide/merry_christmas_1.png')" alt="聖誕快樂：積雪越厚雪球長得越多" />
    <figcaption>積雪越厚，雪球長得越多</figcaption>
  </figure>
  <figure class="mc-mode-guide-card">
    <img :src="withBase('/textures/image/mode_guide/merry_christmas_2.png')" alt="聖誕快樂：每格積雪只能吸收一次" />
    <figcaption>每格積雪只能吸收一次</figcaption>
  </figure>
  <figure class="mc-mode-guide-card">
    <img :src="withBase('/textures/image/mode_guide/merry_christmas_3.png')" alt="聖誕快樂：按積分分貓幣與冠軍獎勵" />
    <figcaption>按積分分貓幣，冠軍得小雪人</figcaption>
  </figure>
</div>

## 玩法

### 舉辦時間與分流

本模式於每年**包含 12 月 25 日的那一週**（週一到週日，如 12 月 21 日至 27 日）舉辦，每晚 **21:15**（伺服器時間）在「聖誕小鎮」開場。開場前 **3 分鐘**會進行全服廣播（登入時不再另外提醒當天場次），開場前到「慶典」選擇「聖誕快樂」並保持列隊，也可以輸入 `/room mode merry_christmas`。每隊最多 **4 人**，共有 **3 個分流**（房主可在「編輯房間配置」選分流，和朋友選同一個就會在同一場），開始時各分流會依隨機順序每隔 **15 秒**進場。

### 進行流程與滾雪球得分

進場後先用 **20 秒**觀察地形，接著在聖誕小鎮裡進行 **5 分鐘**個人「**滾雪球**」搶積雪。往前走就會自動把腳下前方的積雪捲進雪球，停下來便會停住。全場共用地面上的積雪，**每格有 1 到 8 層，每層算 1 分**，由先滾過的人取得，露出地面後**不會再長回來**。

## 規則

參加者須達 <img :src="withBase('/textures/item/menu/rank/iron_rank.png')" width="18" alt="鐵牌" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **鐵牌（500 點）以上**，死亡時物品不會掉落。進場後會戴上聖誕帽且飽食度不會下降，散場後會恢復原本的背包和資料。

雪球不管長得多大，都**只會吸收前方腳下的一格**，而且雪球之間可以**互相穿過**，不會撞開別人。三個分流會**各自計分**，並採個人單獨計分，組隊不會合併積分。

場內附有專屬背景音樂，音量由遊戲設定的「**音樂**」滑桿控制。

## 獎勵

分流內每多一個人得分，該分流的獎池就會增加 **100** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **貓幣**，最後按每個人的積分佔分流總分的比例分配。

每個分流積分最高且有得分的玩家都能收到限定家具「**小雪人**」（並列第一也有），會寄到信箱且**可以重複獲得**，對著地面按右鍵就能擺下。**全場都沒得分時不發獎。**

## 小提示

- 自己的雪球會顯示為**空心外框**，方便透過線框看清前方地面。
- 尋找**較厚的積雪**，同樣走一步能拿更多分；看到地面已經露出來就換一條路線。
- 動作列的灰字百分比顯示雪球大小；雪球直徑一格時顯示為 **100.0%**，超過 100% 還能繼續長大。

---

相關頁面：[**家具**](/items/furniture)｜[**頭飾**](/items/headgear)｜[**牌位**](/mechanics/rank-live/rank)｜[**信件**](/mechanics/mail)｜[**模式**](/mechanics/mode/)

<script setup>
import { withBase } from 'vitepress'
</script>
