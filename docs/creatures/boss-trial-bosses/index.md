# 首領 Boss

**[首領試煉](/mechanics/mode/boss-trial)** 進場時會隨機抽選一組首領與對應場地，目前共有 **三相術士**、**戰旗統領**、**晶簇巨像** 三組首領。擊倒主首領後，場地中央會出現全隊共享的 [結算寶箱](/items/boss-trial-chest)。

## 共通規則與難度倍率

隊伍人數（**1～4 人**）**不影響 Boss 血量與寶箱掉落次數**。進場後等待 **15 秒**開打，須於 **15 分鐘**內擊倒主首領；場內為冒險模式（部分場地可用鎬敲掉特定方塊），**不死圖騰**冷卻為 **30 秒**，且三組首領皆有反制滯空或高處的招式。生怪蛋僅存在於創造模式物品欄，於具生成權限的領地放置時照**普通**難度開戰（無掉落）。

| 難度 | 血量倍率 | 傷害倍率 |
| :--- | :---: | :---: |
| **簡單** | 0.6× | 0.6× |
| **普通** | 1.0× | 1.0× |
| **困難** | 1.5× | 1.4× |

## 首領一覽

<div class="mc-creature-grid">
  <a class="mc-creature-card" :href="withBase('/creatures/boss-trial-bosses/tri-mage.html')">
    <img :src="withBase('/images/creatures/boss_trial_mage.png')" alt="三相術士" />
    <span class="mc-creature-card-title">三相術士</span>
    <span class="mc-creature-card-desc">焰／霜／風相使者｜護盾與元素奧義</span>
  </a>
  <a class="mc-creature-card" :href="withBase('/creatures/boss-trial-bosses/banner-warlord.html')">
    <img :src="withBase('/images/creatures/boss_trial_warlord.png')" alt="戰旗統領" />
    <span class="mc-creature-card-title">戰旗統領</span>
    <span class="mc-creature-card-desc">斧兵與弩手｜戰旗減傷與雙形態</span>
  </a>
  <a class="mc-creature-card" :href="withBase('/creatures/boss-trial-bosses/crystal-colossus.html')">
    <img :src="withBase('/images/creatures/boss_trial_colossus.png')" alt="晶簇巨像" />
    <span class="mc-creature-card-title">晶簇巨像</span>
    <span class="mc-creature-card-desc">單體首領｜三層晶殼與共鳴爆裂</span>
  </a>
</div>

| 首領 | 簡單血量 | 普通血量 | 困難血量 | 隨行小怪 | 撤離點 |
| :--- | :---: | :---: | :---: | :--- | :--- |
| **[三相術士](/creatures/boss-trial-bosses/tri-mage)** | 1,520 | 2,533 | 3,800 | 焰／霜／風相使者（1／2／3 位） | 大廳東北角 |
| **[戰旗統領](/creatures/boss-trial-bosses/banner-warlord)** | 3,000 | 5,000 | 7,500 | 斧兵＋弩手（2+1／4+2／6+3） | 北邊高台頂 |
| **[晶簇巨像](/creatures/boss-trial-bosses/crystal-colossus)** | 2,640 | 4,400 | 6,600 | 無（單體） | 東北角 |

## 結算與相關連結

通關後開啟場地中央的 [結算寶箱](/items/boss-trial-chest)，有機會取得 **[附魔突破台](/items/enchant-breakthrough-table)**、**[精煉板](/items/refining-plates)** 與 **[附魔石](/items/enchant-stones)**。關於房間建立、難度解鎖與掉落率計算，請參閱 **[首領試煉](/mechanics/mode/boss-trial)**。

<script setup>
import { withBase } from 'vitepress'
</script>
