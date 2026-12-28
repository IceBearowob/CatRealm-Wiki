# 緊急任務 Boss

**[緊急任務](/mechanics/mode/emergency-task)** 每晚伺服器時間 **21:00** 開打，同一分流的所有玩家會共同討伐隨機出現的一隻瘋魔 Boss，目前共有 **噬界獄顎**、**狂刃蹦魔**、**萬瞳蹺魔** 三隻。

## 共通規則與戰鬥機制

三隻瘋魔會持續跑跳、衝撞與射擊，不會站在原地施法，且只會攻擊大廳圓牆內的玩家。

- **血量與屬性**：血量依該分流參戰人數計算，為**每位參加者 `2,000`**；三隻皆屬於**不死生物**，**不死剋星**附魔可照原版增傷。
- **傷害與受擊判定**：每位玩家每 **0.5 秒**最多計算一次傷害（只有自身攻擊算數，寵物與召喚物不算），且必須站在大廳內攻擊才有效。被打時不會變紅，僅攻擊者會看到打擊星光（**打在弱點時為紅色**）。
- **抗擊退與抗控**：不會被擊退或彈開，[**貓龍**](/creatures/nekodragon) 的大絕也無法將其冰住、捲起或吸引。
- **藥水與回血限制**：噴濺與滯留藥水有效（僅影響自己、同場存活隊友與 Boss），但藥水箭效果及**蛀蝕、結網、滲漿、蘊風**無效。Boss 免疫持續傷害與持續回血；若用**立即治療**幫 Boss 補血，補多少就會從施放者的傷害貢獻扣回多少（最多扣到歸零）。
- **大招與預警**：地上的像素圓會從中心向外長滿，長滿瞬間即落下攻擊，依圓圈大小跑開即可閃避。衝撞、暴衝、翻滾，以及獄顎的咬、蹦魔重砸正中與蹺魔跳砸圈屬於**大招**，約有 **1/3 傷害穿透盔甲與保護附魔**，其餘招式皆照盔甲減傷。
- **硬直破綻**：Boss 撞到牆會暈眩約 **2 秒**（狂刃蹦魔重砸後另有約 **1.2 秒**踉蹌），期間受到 **2 倍傷害**。
- **多人圍毆反制**：身邊聚集太多玩家時，噬界獄顎與狂刃蹦魔會亂打一圈，萬瞳蹺魔則會用骨腳戳地（預警僅約 **0.35 秒**）。
- **創造模式生怪蛋**：三隻瘋魔各有一顆生怪蛋，僅存在於創造模式物品欄。於具備生成權限的領地放置時，會在半徑約 **30 格**的火圈內展開完整戰鬥（每位參戰者 `2,000` 血量，擊倒無掉落與獎勵）。

## Boss 一覽

<div class="mc-creature-grid">
  <a class="mc-creature-card" :href="withBase('/creatures/emergency-task-bosses/gorge')">
    <img :src="withBase('/images/creatures/emergency_gorge.png')" alt="噬界獄顎" />
    <span class="mc-creature-card-title">噬界獄顎</span>
    <span class="mc-creature-card-desc">雙巨臂大嘴｜連續衝撞、熔岩團與跳咬</span>
  </a>
  <a class="mc-creature-card" :href="withBase('/creatures/emergency-task-bosses/bouncer')">
    <img :src="withBase('/images/creatures/emergency_bouncer.png')" alt="狂刃蹦魔" />
    <span class="mc-creature-card-title">狂刃蹦魔</span>
    <span class="mc-creature-card-desc">單腿彈跳｜反彈鋸刃、重砸震波與暴衝</span>
  </a>
  <a class="mc-creature-card" :href="withBase('/creatures/emergency-task-bosses/strider')">
    <img :src="withBase('/images/creatures/emergency_strider.png')" alt="萬瞳蹺魔" />
    <span class="mc-creature-card-title">萬瞳蹺魔</span>
    <span class="mc-creature-card-desc">三高蹺快跑｜眼球彈、翻滾碾壓與旋轉眼光</span>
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
