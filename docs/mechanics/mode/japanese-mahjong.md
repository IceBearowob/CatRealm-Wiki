# 日本麻將

照立直麻將規則打東風戰，三人或四人都可以！

<div class="mc-mode-guide-gallery">
  <figure class="mc-mode-guide-card">
    <img :src="withBase('/textures/image/mode_guide/japanese_mahjong_0.png')" alt="日本麻將：操作與鳴牌介面" />
    <figcaption>雙擊手牌出牌，並透過下方按鈕執行吃／碰／槓／立直等操作</figcaption>
  </figure>
  <figure class="mc-mode-guide-card">
    <img :src="withBase('/textures/image/mode_guide/japanese_mahjong_1.png')" alt="日本麻將：四麻／三麻與真人／機器人／教學" />
    <figcaption>支援四麻與三麻、真人對戰、機器人補位以及新手教學</figcaption>
  </figure>
  <figure class="mc-mode-guide-card">
    <img :src="withBase('/textures/image/mode_guide/japanese_mahjong_2.png')" alt="日本麻將：鑽石入場與終局點數結算" />
    <figcaption>真人對戰每人入場 100 鑽石，終局依點數比例分回（含 1% 消耗）</figcaption>
  </figure>
</div>

## 玩法

- **房間設定**：房主在「編輯房間配置」選擇**三人桌**或**四人桌**，再選擇對手（**真人、簡單機器人或困難機器人**）；第一次遊玩也可以先選單人的**新手教學**。
- **出牌與鳴牌**：輪到你時摸一張、打一張，點一下手牌將它選起來，再點一次即可打出（不能打的手牌會變暗，指著不會浮起來、也選不起來）；吃、碰、槓、立直與和牌的按鈕會浮在手牌上方，快捷欄亦有對應按鈕。
- **和牌與知識庫**：湊齊四組面子加一對雀頭，且至少有一個役就能和牌；規則不熟時可使用 `/mahjong guide` 打開知識庫。

## 規則

- **真人配桌與防作弊**：與真人對戰時，只能**單人列隊**（全服配桌），或整個房間**剛好坐滿一桌**（3 人或 4 人），人數不足不能列隊以避免串通。單人列隊時，同一個 IP 或 **10 分鐘內同房的玩家不會被配在同一桌**；且伺服器不會將別人的手牌傳送到客戶端，開透視也看不到。
- **機器人桌**：一個人以上就能開局，機器人只會補空位；若房間剛好坐滿一桌（三人桌 3 人、四人桌 4 人）則全為真人，也不收鑽石。
- **暫時背包限制**：日本麻將會換上暫時背包，場內**無法買賣 [鑽泉](/mechanics/diamond-pool)**，也**無法花鑽石提高領地的 [生物分離](/mechanics/land/detached) 上限**。
- **讀秒與代打**：每一步都有讀秒，時間到會自動摸切、不鳴牌也不和牌；中途離開或斷線也照這樣代打至終局。
- **日麻賽制**：採用標準日本麻將規則（**東風戰**，若無人超過 **30,000 點**會進入南場）：起始 **25,000 點**（三麻 **35,000 點**），有赤寶牌與食斷，有人點數被打到負數即結束。

## 獎勵

- **真人對戰結算**：每人入場 **100** <img :src="withBase('/textures/emoji/diamond.png')" width="18" alt="鑽石" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **鑽石**，終局依點數比例分回獎池（負分拿 0，發出去的總數不會超過獎池）；分到的鑽石扣除 **1% 手續費**（直接銷毀）後直接發到背包（超過一組會換成鑽石方塊）。
- **無鑽石模式**：與機器人對戰或進行新手教學不收也不發鑽石。
- **役滿廣播**：與真人對戰時和出**役滿以上**牌型，會全服廣播你和出了什麼役滿。

## 小提示

- 提示列會顯示**向聽數、進張與聽的牌（剩餘張數）**；把一張牌選起來，就能預覽打掉它之後的聽牌變化。
- **寶牌與赤寶牌**會發出金光提示；出現**振聽或無役**無法榮和時，提示列也會提醒你。
- 打完的對局可以用 `/mahjong history` 重播並分享給朋友。

<script setup>
import { withBase } from 'vitepress'
</script>
