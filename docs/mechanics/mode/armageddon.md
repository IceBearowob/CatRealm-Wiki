# 天魔滅世

隊伍生存戰，活到最後的隊伍是冠軍！

<div class="mc-mode-guide-gallery">
  <figure class="mc-mode-guide-card">
    <img :src="withBase('/textures/image/mode_guide/armageddon_war_0.png')" alt="天魔滅世：說明圖解 1" />
    <figcaption>用法陣把對手推下空島</figcaption>
  </figure>
  <figure class="mc-mode-guide-card">
    <img :src="withBase('/textures/image/mode_guide/armageddon_war_1.png')" alt="天魔滅世：說明圖解 2" />
    <figcaption>善用擊退、傳送與超級擊退法杖</figcaption>
  </figure>
  <figure class="mc-mode-guide-card">
    <img :src="withBase('/textures/image/mode_guide/armageddon_war_2.png')" alt="天魔滅世：說明圖解 3" />
    <figcaption>留意主神與魔王的預警圈與崩落邊緣</figcaption>
  </figure>
  <figure class="mc-mode-guide-card">
    <img :src="withBase('/textures/image/mode_guide/armageddon_war_3.png')" alt="天魔滅世：說明圖解 4" />
    <figcaption>活到最後的隊伍獲得冠軍獎勵</figcaption>
  </figure>
</div>

> [!IMPORTANT] 開放資格
> 「天魔滅世」於**每月最後一個星期日 21:30**（伺服器時間）舉行，開放 <img :src="withBase('/textures/item/menu/rank/king_rank.png')" width="18" alt="王者" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **王者（3,000 點）** 玩家組隊參加（原週末測試場已移除，請改選 `/room mode armageddon_war`）。

## 玩法

### 舉辦時間與資格

於每月最後一個星期日 **21:30**（伺服器時間）舉行，開始前 **3 分鐘**會進行全服廣播；只有 **21:30 時正在列隊**的房間能進場（每個分流至少 **2 隊**才開場，人多時約 **40 人**分一場，整隊分在一起）。一個房間就是一隊，最多 **4 人**，且**列隊和開場時每位隊員都要達到王者牌位（3,000 點）**。

### 準備與戰鬥方式

進場後有 **20 秒**準備時間。開戰後**不能直接攻擊**其他玩家，必須運用場內發放的三把法杖（**不用準備魔力**，瞄準地面使用，法陣會在短暫預警後生效，**不會推動隊友和自己**）把對手推下島，活到最後的隊伍就是冠軍：

- <img :src="withBase('/textures/item/custom/armageddon_war/push.png')" width="20" alt="擊退法杖" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> [**擊退法杖**](/items/armageddon-push-staff)：瞄準 **18 格內**的地面放出**綠色法陣**，**1.2 秒**後把圈內的對手往外推，冷卻 **8 秒**。
- <img :src="withBase('/textures/item/custom/armageddon_war/blink.png')" width="20" alt="傳送法杖" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> [**傳送法杖**](/items/armageddon-blink-staff)：瞄準 **20 格內**的方塊面放出**紫色法陣**，**0.8 秒**後依所瞄準的面傳送（瞄準側面／底面會傳到外側，回島須瞄準**頂面**；預警期間若方塊崩落或落點被擋，會取消傳送並退還冷卻）。
- <img :src="withBase('/textures/item/custom/armageddon_war/super.png')" width="20" alt="超級擊退法杖" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> [**超級擊退法杖**](/items/armageddon-super-staff)：放出**金色雙圈法陣**，**1.5 秒**後生效，範圍和推力都更大；每把只能使用一次，最多攜帶 **2 把**，與擊退法杖共用冷卻。前 **6 分鐘**在島上碰到浮在半空的金色「<img :src="withBase('/textures/item/custom/armageddon_war/crystal.png')" width="20" alt="神晶" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> [**神晶**](/items/armageddon-crystal)」（跟著 <img :src="withBase('/textures/item/custom/armageddon_war/crystal_beam.png')" width="12" height="20" alt="神晶光柱" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **金色光柱**即可找到）就能獲得 **1 把**；此外，入場牌位點數排**前 1/4** 的玩家開場會多拿 **1 把**（名額無條件進位，壓線同分也算）。

同時，空島會從外圈往內崩落，能站的地方越來越小，掉下島就會出局。

### 兩神對轟

戰鬥期間，**主神**和**魔王**會隔著空島互相轟炸，法術也會落到島上：**紅圈中央會出現閃爍的驚嘆號**，命中即出局；**白圈**只會把人彈飛，**不會顯示驚嘆號**。

## 規則

### 每人一條命與少人加成

每個人只有 **1 條命**，倒下（掉下島或踩中紅圈）即出局並改為觀戰；全隊最後一人撐得越久（出局越晚），隊伍名次越高，擊倒對手僅計入戰績。

**開場隊員越少，擊退法陣越大，傳送冷卻也越短（每名開場隊員 1.5 秒）。** 加成在開場時決定，中途有人倒下也不會改變。

### 統一裝備與背包保護

場內發放的「**擊退法杖**」與「**傳送法杖**」耐久無限且欄位固定，不需準備魔力。玩家自己的背包不會帶進場內，結束後即會恢復。

### 滅世降臨與空島崩落

已取消全場扣血與延長賽。開戰第 **6 分鐘**進入「**滅世降臨**」後，空島會進一步縮小；第 **8 分鐘**起整座島逐步崩落，直到只剩虛空。

### 斷線判定與冠軍慶祝

開戰後斷線累計滿 **60 秒**即算出局；「滅世降臨」後，剩餘的斷線時間最多 **10 秒**。冠軍隊伍還活著的隊員會登上空中的平台，一起放煙火慶祝。

### 背景音樂

場內收錄 **4 首**背景音樂：**三個階段各有一首**，冠軍隊伍登上空中平台慶祝時另有專屬的一首；音量由遊戲設定的「**音樂**」滑桿控制。

## 獎勵

**各分流分別選出冠軍**，冠軍隊伍的**房主**會在**信箱**收到 **1 顆「無限耐久」附魔石**。

貓幣獎池同樣於**每個分流各算一次**，計算方式為**每隊 100 加每人 50** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **貓幣**。冠軍隊拿走**一半**，之後每名依序減半；各隊按**開場人數**平分，個人所得**無條件捨去**。隊伍出局後可以留下來觀戰，也可以輸入 `/armageddon quit` 提前離開，獎勵仍會照常發放。

## 小提示

- **終局所有存活玩家都會發光**，對手也看得到你的位置。
- **島緣出現橘色波紋**時代表那一圈快要崩落，先往島中央移動。
- **隊友頭上有名字和距離**，走散時照著標記會合。

<script setup>
import { withBase } from 'vitepress'
</script>
