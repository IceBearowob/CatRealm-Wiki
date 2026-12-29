# 三相術士

<figure class="mc-creature-showcase">
  <img :src="withBase('/images/creatures/boss_trial_mage.png')" alt="三相術士" />
  <figcaption>三相術士</figcaption>
</figure>

三相術士是 **[首領試煉](/mechanics/mode/boss-trial)** 的三組首領之一。術士本身不算強，力量來自祭壇上的三位元素使者；玩家須先處理使者與元素核、打破護盾後，才能有效輸出。

| 項目 | 數值／說明 |
| :--- | :--- |
| **血量（簡單／普通／困難）** | 1,520 ／ 2,533 ／ 3,800 |
| **隨行使者（簡單／普通／困難）** | 隨機出現 1 ／ 2 ／ 3 位（焰、霜、風相） |
| **撤離點** | 大廳東北角 |
| **階段轉折** | 60% 血 ／ 20% 血 |

## 護盾與元素核

場上只要仍有**使者存活**或**元素核尚未敲碎**，術士就會保有護盾，幾乎無法造成傷害（**施放元素奧義期間例外**）。

- 打倒使者會掉落**元素核**並慢慢飄向術士，須攻擊 **3 下**敲碎（**同一名玩家每 0.5 秒只計算 1 下**）。
- 若未能在飄到術士前敲碎，該名使者會在祭壇以**半血復活**，同時術士回復 **5%** 血量。
- 當所有使者都被打倒且掉落的元素核全數敲碎後，術士會**破盾 25 秒**，此時為主要輸出窗口；時間結束後會重新召喚全部使者。

## 元素奧義與攻擊模式

每位使者都會拉出一條光束連向術士為其充能。**站進光束即可擋下充能**，但阻擋者會被燒傷、冰凍或吹開。

充能滿時，術士會升空並在頭上顯示**驚嘆號**，施放對應元素的奧義。**10 秒後**沒躲好的玩家會被秒殺（**不死圖騰可救回**）：

| 奧義類型 | 躲避方式 |
| :--- | :--- |
| **火之奧義** | 站進場地上的**風眼** |
| **冰之奧義** | 站進場地上的**火區** |
| **風之奧義** | 躲到**冰牆後方**擋住術士的視線 |

站對安全位置時，**眼前那圈粒子會變成綠色**。除了走位躲避外，全隊也可以在 **10 秒內打掉術士總血量的 3%**，直接打斷奧義並使其暈眩 **3 秒**。平時術士則會輪流施放元素彈，以及瞬移到玩家身邊近戰；**飛在空中的玩家會被他從頭上砸下來**。

## 階段轉折

- **60% 血量**：立刻召回全部使者。
- **20% 血量「三相合一」**：吸收使者，**不再有護盾、不再回血**，出招速度加快，且每 **25 秒**固定照 **火 → 風 → 冰** 的順序施放奧義。

## 隨行小怪（三位元素使者）

簡單／普通／困難隨機出現 **1 ／ 2 ／ 3 位**。打倒任一使者皆掉落元素核；擋下充能光束的玩家會承受對應負面效果。生怪蛋規則見 **[首領 Boss](/creatures/boss-trial-bosses/)**。

<div class="mc-creature-grid">
  <figure class="mc-creature-card">
    <img :src="withBase('/images/creatures/boss_trial_envoy_fire.png')" alt="焰相使者" />
    <figcaption>焰相使者</figcaption>
    <span class="mc-creature-card-desc">隕火留下火區（躲冰奧義）；擋光束灼燒</span>
  </figure>
  <figure class="mc-creature-card">
    <img :src="withBase('/images/creatures/boss_trial_envoy_frost.png')" alt="霜相使者" />
    <figcaption>霜相使者</figcaption>
    <span class="mc-creature-card-desc">冰牆（擋風奧義）與緩速雪地；擋光束冰凍</span>
  </figure>
  <figure class="mc-creature-card">
    <img :src="withBase('/images/creatures/boss_trial_envoy_wind.png')" alt="風相使者" />
    <figcaption>風相使者</figcaption>
    <span class="mc-creature-card-desc">風眼（躲火奧義）、拉下高處、彈開遠程須近戰；擋光束吹開</span>
  </figure>
</div>

---

返回 **[首領 Boss](/creatures/boss-trial-bosses/)**｜查看模式規則與掉落率：**[首領試煉](/mechanics/mode/boss-trial)**

<script setup>
import { withBase } from 'vitepress'
</script>
