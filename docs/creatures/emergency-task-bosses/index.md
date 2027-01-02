# 緊急任務 Boss

**[緊急任務](/mechanics/mode/emergency-task)** 每晚伺服器時間 **21:00** 開打，同一分流的所有玩家會共同討伐隨機出現的一隻瘋魔 Boss，目前共有 **噬界獄顎**、**狂刃蹦魔**、**萬瞳蹺魔** 三隻。

## 共通規則與戰鬥機制

三隻瘋魔會持續跑跳、衝撞與射擊，不會站在原地施法，且只會攻擊大廳圓牆內的玩家。

- **血量與屬性**：血量依該分流參戰人數計算，為**每位參加者 `2,000`**；三隻皆屬於**不死生物**，**不死剋星**附魔可照原版增傷。
- **傷害與受擊判定**：每位玩家每 **0.5 秒**最多計算一次傷害（只有自身攻擊算數，寵物與召喚物不算），且必須站在大廳內攻擊才有效。被打時不會變紅，僅攻擊者會看到打擊星光（**打在弱點時為紅色**）。
- **抗擊退與抗控**：不會被擊退或彈開，也不受 [**貓龍**](/creatures/nekodragon) 大絕的冰住、捲起或吸引影響。
- **藥水與回血**：噴濺／滯留藥水有效（僅影響自己、存活隊友與 Boss）；藥水箭及**蛀蝕、結網、滲漿、蘊風**無效。Boss 免疫持續傷害與回血；用**立即治療**補血會從施放者的傷害貢獻等量扣除（最多歸零）。
- **大招與預警**：地面像素圓長滿即攻擊，依範圍跑開。衝撞、暴衝、翻滾，以及獄顎跳咬、蹦魔重砸正中與蹺魔跳砸圈為**大招**（約 **1/3 傷害穿透盔甲與保護**），其餘照盔甲減傷。
- **破綻與防圍毆**：撞牆暈眩約 **2 秒**（蹦魔重砸後另有 **1.2 秒**踉蹌），期間受 **2 倍傷害**。身邊人太多時會反制（獄顎／蹦魔亂打一圈、蹺魔骨腳戳地）。
- **生怪蛋（創造模式）**：於具生成權限的領地放置，會在半徑約 **30 格**火圈內開戰（每位參戰者 `2,000` 血量，無掉落與獎勵）。

## Boss 一覽

<div class="mc-creature-grid">
  <a class="mc-creature-card" :href="withBase('/creatures/emergency-task-bosses/gorge.html')">
    <img :src="withBase('/images/creatures/emergency_gorge.png')" alt="噬界獄顎" />
    <span class="mc-creature-card-title">噬界獄顎</span>
    <span class="mc-creature-card-desc">雙巨臂大嘴｜連續衝撞、熔岩團與跳咬</span>
  </a>
  <a class="mc-creature-card" :href="withBase('/creatures/emergency-task-bosses/bouncer.html')">
    <img :src="withBase('/images/creatures/emergency_bouncer.png')" alt="狂刃蹦魔" />
    <span class="mc-creature-card-title">狂刃蹦魔</span>
    <span class="mc-creature-card-desc">單腿彈跳｜反彈鋸刃、重砸震波與暴衝</span>
  </a>
  <a class="mc-creature-card" :href="withBase('/creatures/emergency-task-bosses/strider.html')">
    <img :src="withBase('/images/creatures/emergency_strider.png')" alt="萬瞳蹺魔" />
    <span class="mc-creature-card-title">萬瞳蹺魔</span>
    <span class="mc-creature-card-desc">三高蹺快跑｜眼球彈、翻滾輾壓與旋轉眼光</span>
  </a>
</div>

| Boss | 外觀特徵 | 主要招式 | 40% 血量發狂強化 |
| :--- | :--- | :--- | :--- |
| **[噬界獄顎](/creatures/emergency-task-bosses/gorge)** | 兩條巨臂的一張大嘴 | 連續衝撞、噴火與熔岩團、跳咬 | 連撞次數變多、邊衝邊吐熔岩 |
| **[狂刃蹦魔](/creatures/emergency-task-bosses/bouncer)** | 單腿彈跳與旋轉刀臂 | 彈跳、反彈鋸刃、高跳重砸、暴衝 | 跳次數加倍、落地 50% 甩鋸刃、鋸刃多彈一次 |
| **[萬瞳蹺魔](/creatures/emergency-task-bosses/strider)** | 踩著三根高蹺 | 眼球彈、三連發、翻滾輾壓、跳砸一圈 | 多兩道持續旋轉、長 **34 格**的眼光 |

## 相關連結

關於進場時間、分流選擇、傷害計算與獎勵發放規則，請參閱 **[緊急任務](/mechanics/mode/emergency-task)**；管理員測試與指定 Boss 指令請見 **[`/room config`](/commands/room-config#emergency-task)**。

<script setup>
import { withBase } from 'vitepress'
</script>
