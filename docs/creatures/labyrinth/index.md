# 迷宮遠征生物

> [!WARNING] 資料變動提醒
> 資料仍會調整，遊戲內容有可能變動。

[**迷宮遠征**](/mechanics/mode/infinite-labyrinth) 共分為 **7 大區域、35 層**（每 5 層切換一個區域），收錄 **67 種**專屬生物：包含 **24 種**可捕捉帶回家的奇幻生物（各有一般與異色外觀，共 **48 個**圖鑑條目）、**35 種**區域一般怪物與 **1 種**出口特殊敵人（寶箱怪），以及鎮守各區第 5 層的 **7 位**精英 Boss。

## 生物分類

<div class="mc-creature-grid">
  <a class="mc-creature-card" :href="withBase('/creatures/labyrinth/fantasy.html')">
    <img :src="withBase('/images/creatures/labyrinth_creature_crystal_cat.png')" alt="奇幻生物" />
    <span class="mc-creature-card-title">奇幻生物</span>
    <span class="mc-creature-card-desc">24 種 × 一般／異色｜捕捉瓶帶回領地</span>
  </a>
  <a class="mc-creature-card" :href="withBase('/creatures/labyrinth/hostile.html')">
    <img :src="withBase('/images/creatures/labyrinth_warden.png')" alt="敵對生物" />
    <span class="mc-creature-card-title">敵對生物</span>
    <span class="mc-creature-card-desc">35 種一般怪物＋寶箱怪｜清怪開啟出口</span>
  </a>
  <a class="mc-creature-card" :href="withBase('/creatures/labyrinth/bosses.html')">
    <img :src="withBase('/images/creatures/labyrinth_curator.png')" alt="Boss 生物" />
    <span class="mc-creature-card-title">Boss 生物</span>
    <span class="mc-creature-card-desc">7 位區域精英｜第 5 層鎮守與通關關主</span>
  </a>
</div>

## 七大區域生物總覽

| 區域 | 樓層 | 奇幻生物 | 一般敵對生物 | Boss（第 5 層精英） |
| :--- | :---: | :--- | :--- | :--- |
| **藏書迷廊** | 第 1～5 層 | 燈籠蝠、碎石犰狳、灰燼兔、水晶貓 | 書蠹、飛頁、守書傀儡、提燈館員、裝訂匠 | **典藏館長**（第 5 層） |
| **根脈洞窟** | 第 6～10 層 | 苔光蛙、葉羽鸚鵡、菇菇小牛、遺跡貓 | 根鬚掘者、孢子菇人、苔甲蟲、根蜈蚣、孢蕈母 | **古根守衛**（第 10 層） |
| **齒輪機關** | 第 11～15 層 | 螢蘚狐、銅鏽犰狳、寶石蛙、金脈兔 | 發條鑽頭工、齒輪弩手、巡邏哨兵、引信甲蟲、修繕機 | **蒸汽巨像**（第 15 層） |
| **迴響墓穴** | 第 16～20 層 | 伏聆蛙、迴響蝠、靜默悅靈 | 霜骨守墓人、迴聲幽魂、聽聲盲獸、鍊棺人、骨鈴獵手 | **墓穴主祭**（第 20 層） |
| **熔爐深處** | 第 21～25 層 | 餘燼兔、暖爐熾足獸、火羽鸚鵡 | 熔渣小鬼、鐵砧獸、渣鰻、鑄鐵盾衛、火種侍者 | **熔爐巨匠**（第 25 層） |
| **星海迴廊** | 第 26～30 層 | 虛空悅靈、星塵狐、迷你快樂幽靈 | 星屑精、虛空織者、星位術士、共鳴晶柱、環蝕蛇 | **天穹守望者**（第 30 層） |
| **無光之境** | 第 31～35 層 | 影子貓、夢遊貓熊、遠古小嗅探獸 | 影行者、盲眼潛伏者、噬光蛾、影縛者、無面者 | **無光君主**（第 35 層） |

另有全區普通層出口有機率出現的特殊敵人 **寶箱怪**（出口第二個寶箱 **25%** 機率）。

## 共通規則速查

- **清怪與紅光提示**：奇幻生物不算敵人；每層只須擊倒所有敵對生物即可開啟出口與傳送陣，剩餘 **3 隻以內**時敵人會出現紅色外框。
- **魔力球回復**：首次進場會補滿隨身魔力水晶；之後打倒小怪回復副手水晶 **9.6 點**、寶箱怪或一般精英 **19.2 點**、最終關主（無光君主）**80 點**，清完一層則額外回復 **48 點**。
- **帶出限制**：迷宮內取得的金幣、魔法裝備、遺物與瓶裝奇幻生物，都必須在精英層站上撤離陣**成功撤離**才能帶回家。

---

相關頁面：[**迷宮遠征**](/mechanics/mode/infinite-labyrinth)｜[**生物圖鑑**](/guide/creature)

<script setup>
import { withBase } from 'vitepress'
</script>
