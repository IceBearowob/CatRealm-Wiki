---
aside: false
pageClass: mc-wide-doc
---

# 特殊附魔

貓域伺服器共有 **28 種特殊附魔**，無法透過附魔台、鐵砧、村民交易或一般戰利品取得，僅能透過 **[突破](/mechanics/breakthrough)** 系統在 [**附魔突破台**](/items/enchant-breakthrough-table) 搭配對應 [**精煉板**](/items/refining-plates) 與 [**附魔石**](/items/enchant-stones) 突破獲得。

想檢視所有精煉板與附魔石的遊戲內說明，請參閱 **[突破圖鑑](/guide/enchant)**；若想試算各等級的鑽石與等級消耗及成功率，請前往 **[突破模擬器](/tools/breakthrough-simulator)**。

## 特殊附魔一覽

下表依突破圖鑑順序排列，點擊附魔名稱即可前往該附魔的獨立詳細頁面；<span class="mc-enchant-gold">**金色名稱**</span>代表該附魔在物品說明上以金色顯示。「獲取方式」欄位標註對應 [**附魔石**](/items/enchant-stones) 的取得來源，所有特殊附魔實際套用至裝備時皆須於附魔突破台進行突破。

<div class="mc-enchant-table">

| 附魔 | 最高等級 | 附魔內容 | 衝突附魔 | 可突破物品 | 獲取方式 |
| :--- | :---: | :--- | :--- | :--- | :--- |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/overclocking.png')" width="20" alt="超頻" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> [**超頻**](/mechanics/special-enchants/overclocking) | V | 挖掘工具方塊破壞速度 **+20%～100%**；魔法武器蓄力時間 **-4%～20%** | 耐久、絲綢之觸、幸運 | 鎬、斧、鏟、鋤、剪刀、網子、魔法武器 | [首領試煉](/mechanics/mode/boss-trial)、[賽季獎勵](/mechanics/rank-live/rank) |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/ore_refining.png')" width="20" alt="礦石熔煉" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> [**礦石熔煉**](/mechanics/special-enchants/ore_refining) | I | 挖掘指定礦石直接掉落熔煉後成品（保留幸運加成） | 絲綢之觸 | 鎬 | [首領試煉](/mechanics/mode/boss-trial)、[賽季獎勵](/mechanics/rank-live/rank) |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/critical_chance.png')" width="20" alt="爆擊可能" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> [**爆擊可能**](/mechanics/special-enchants/critical_chance) | IV | 斧近戰有 **8%～20%** 機率造成 **200%** 傷害（虛弱時不觸發） | 無 | 斧 | [首領試煉](/mechanics/mode/boss-trial)、[賽季獎勵](/mechanics/rank-live/rank) |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/bloodsucking.png')" width="20" alt="吸血" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> [**吸血**](/mechanics/special-enchants/bloodsucking) | IV | 近戰造成傷害的 **4%～10%** 回復為生命值 | 鋒利、節肢剋星、不死剋星 | 劍、矛 | [首領試煉](/mechanics/mode/boss-trial)、[賽季獎勵](/mechanics/rank-live/rank) |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/wisdom.png')" width="20" alt="智慧" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> [**智慧**](/mechanics/special-enchants/wisdom) | V | 擊殺生物掉落經驗值 **+10%～50%**（不適用 Boss） | 無 | 劍、矛 | [首領試煉](/mechanics/mode/boss-trial)、[賽季獎勵](/mechanics/rank-live/rank) |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/frozen.png')" width="20" alt="冰凍" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> [**冰凍**](/mechanics/special-enchants/frozen) | III | 近戰命中使目標結冰，等級越高持續越久 | 燃燒 | 劍、矛、重錘 | [首領試煉](/mechanics/mode/boss-trial)、[賽季獎勵](/mechanics/rank-live/rank) |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/miniaturize.png')" width="20" alt="迷你化" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> [**迷你化**](/mechanics/special-enchants/miniaturize) | I | 每件縮小 **10%** 體型（全套共 **-40%**） | 巨大化 | 頭盔、胸甲、護腿、靴子 | [首領試煉](/mechanics/mode/boss-trial)、[賽季獎勵](/mechanics/rank-live/rank) |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/giganticize.png')" width="20" alt="巨大化" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> [**巨大化**](/mechanics/special-enchants/giganticize) | II | 每件放大 **15%～30%** 體型（全套共 **+60%～120%**） | 迷你化 | 頭盔、胸甲、護腿、靴子 | [首領試煉](/mechanics/mode/boss-trial)、[賽季獎勵](/mechanics/rank-live/rank) |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/sacrifice_experience.png')" width="20" alt="獻祭經驗" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> [**獻祭經驗**](/mechanics/special-enchants/sacrifice_experience) | I | 有經驗時每件減傷 **3%**（全套 **12%**），受傷依比例扣除經驗值 | 尖刺 | 頭盔、胸甲、護腿、靴子 | [首領試煉](/mechanics/mode/boss-trial)、[賽季獎勵](/mechanics/rank-live/rank) |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/knockback_resistance.png')" width="20" alt="擊退保護" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> [**擊退保護**](/mechanics/special-enchants/knockback_resistance) | II | 每件減少 **4%～8%** 所受擊退（全套共 **-16%～32%**） | 無 | 頭盔、胸甲、護腿、靴子 | [首領試煉](/mechanics/mode/boss-trial)、[賽季獎勵](/mechanics/rank-live/rank) |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/delicacy.png')" width="20" alt="美食" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> [**美食**](/mechanics/special-enchants/delicacy) | III | 食用食物額外回復 **20%～30%** 飢餓值（飢餓時不觸發） | 無 | 頭盔 | [首領試煉](/mechanics/mode/boss-trial)、[賽季獎勵](/mechanics/rank-live/rank) |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/action_sound_kizuna_akari.png')" width="20" alt="紲星燈" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> [**紲星燈**](/mechanics/special-enchants/action_sound_kizuna_akari) | I | 配戴時多種行為發出紲星燈語音 | 結月緣、琴葉茜、琴葉葵 | 頭盔 | [首領試煉](/mechanics/mode/boss-trial)、[賽季獎勵](/mechanics/rank-live/rank) |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/action_sound_yuzuki_yukari.png')" width="20" alt="結月緣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> [**結月緣**](/mechanics/special-enchants/action_sound_yuzuki_yukari) | I | 配戴時多種行為發出結月緣語音 | 紲星燈、琴葉茜、琴葉葵 | 頭盔 | [首領試煉](/mechanics/mode/boss-trial)、[賽季獎勵](/mechanics/rank-live/rank) |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/action_sound_kotonoha_akane.png')" width="20" alt="琴葉茜" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> [**琴葉茜**](/mechanics/special-enchants/action_sound_kotonoha_akane) | I | 配戴時多種行為發出琴葉茜語音 | 紲星燈、結月緣、琴葉葵 | 頭盔 | [首領試煉](/mechanics/mode/boss-trial)、[賽季獎勵](/mechanics/rank-live/rank) |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/action_sound_kotonoha_aoi.png')" width="20" alt="琴葉葵" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> [**琴葉葵**](/mechanics/special-enchants/action_sound_kotonoha_aoi) | I | 配戴時多種行為發出琴葉葵語音 | 紲星燈、結月緣、琴葉茜 | 頭盔 | [首領試煉](/mechanics/mode/boss-trial)、[賽季獎勵](/mechanics/rank-live/rank) |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/healthy.png')" width="20" alt="健康" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> [**健康**](/mechanics/special-enchants/healthy) | III | 正面狀態時效 **+20%～40%**；負面狀態時效 **-10%～30%** | 無 | 胸甲 | [首領試煉](/mechanics/mode/boss-trial)、[賽季獎勵](/mechanics/rank-live/rank) |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/stubborn.png')" width="20" alt="倔強" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> [**倔強**](/mechanics/special-enchants/stubborn) | IV | 剩餘生命值少於 **6**（3 顆心）時，攻擊傷害 **+2～5** | 無 | 胸甲 | [首領試煉](/mechanics/mode/boss-trial)、[賽季獎勵](/mechanics/rank-live/rank) |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/fragile.png')" width="20" alt="脆弱" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> [**脆弱**](/mechanics/special-enchants/fragile) | III | 最大生命值 **-6～18**（3～9 顆心），攻擊傷害 **+3～9** | 無 | 胸甲 | [首領試煉](/mechanics/mode/boss-trial)、[賽季獎勵](/mechanics/rank-live/rank) |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/steady_sneak.png')" width="20" alt="穩重潛行" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> [**穩重潛行**](/mechanics/special-enchants/steady_sneak) | III | 潛行時減傷 **10%～20%**、移速 **-60%**（虛弱時不觸發） | 迅捷潛行 | 護腿 | [首領試煉](/mechanics/mode/boss-trial)、[賽季獎勵](/mechanics/rank-live/rank) |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/light_speed.png')" width="20" alt="逐光疾走" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> [**逐光疾走**](/mechanics/special-enchants/light_speed) | III | 處於亮度 **≥ 10** 空間時，移動速度 **+25%～40%** | 靈魂疾走 | 靴子 | [首領試煉](/mechanics/mode/boss-trial)、[賽季獎勵](/mechanics/rank-live/rank) |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/multi_jump.png')" width="20" alt="連跳" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> [**連跳**](/mechanics/special-enchants/multi_jump) | V | 空中可連續跳躍 **1～5 次**，落地後重置 | 無 | 靴子 | [首領試煉](/mechanics/mode/boss-trial)、[賽季獎勵](/mechanics/rank-live/rank) |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/nimble.png')" width="20" alt="靈巧" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> [**靈巧**](/mechanics/special-enchants/nimble) | III | 安全摔落高度增加 **10～30 格** | 無 | 鞘翅 | [首領試煉](/mechanics/mode/boss-trial)、[賽季獎勵](/mechanics/rank-live/rank) |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/gale.png')" width="20" alt="疾風" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> [**疾風**](/mechanics/special-enchants/gale) | III | 鞘翅滑翔時煙火加速持續時間延長 **20%～40%** | 無 | 鞘翅 | [首領試煉](/mechanics/mode/boss-trial)、[賽季獎勵](/mechanics/rank-live/rank) |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/wind_blast.png')" width="20" alt="風擊" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> [**風擊**](/mechanics/special-enchants/wind_blast) | V | 舉盾擋下近戰攻擊時有 **20%～100%** 機率產生風暴 | 無 | 盾牌 | [首領試煉](/mechanics/mode/boss-trial)、[賽季獎勵](/mechanics/rank-live/rank) |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/auto_repair.png')" width="20" alt="自動修補" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> [**自動修補**](/mechanics/special-enchants/auto_repair) | III | 手持或裝備時每 **3～1 秒**修復 **5%** 損傷耐久（每點扣 **5～3** 經驗） | 修補、無限耐久 | 所有能突破的裝備 | [首領試煉](/mechanics/mode/boss-trial)、[賽季獎勵](/mechanics/rank-live/rank) |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/break_recovery.png')" width="20" alt="損毀救援" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> [<span class="mc-enchant-gold">**損毀救援**</span>](/mechanics/special-enchants/break_recovery) | I | 物品即將損毀時立即回滿耐久並消耗此附魔 | 無限耐久 | 所有能突破的裝備 | [首領試煉](/mechanics/mode/boss-trial)、[賽季獎勵](/mechanics/rank-live/rank) |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/eternal.png')" width="20" alt="不滅" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> [<span class="mc-enchant-gold">**不滅**</span>](/mechanics/special-enchants/eternal) | I | 掉落物不自然消失，免疫火、熔岩、仙人掌、爆炸與虛空 | 無 | 所有能突破的裝備 | [首領試煉](/mechanics/mode/boss-trial)、[賽季獎勵](/mechanics/rank-live/rank) |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/infinite_durability.png')" width="20" alt="無限耐久" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> [<span class="mc-enchant-gold">**無限耐久**</span>](/mechanics/special-enchants/infinite_durability) | I | 使用時不消耗任何耐久度 | 修補、自動修補、耐久、損毀救援 | 所有能突破的裝備 | 天魔滅世冠軍獎勵（限房主） |

</div>

## 共通規則與限制

所有特殊附魔皆須於 [**附魔突破台**](/items/enchant-breakthrough-table) 突破（不可用鐵砧合併／轉移，砂輪會磨除）；消耗公式、成功率、互斥覆蓋規則與鐵砧／砂輪限制詳見 **[突破](/mechanics/breakthrough)**，可突破的裝備分類與道具精煉板對應詳見 **[精煉板](/items/refining-plates)**。

此外，<span class="mc-enchant-gold">**損毀救援**</span>、<span class="mc-enchant-gold">**不滅**</span> 與 <span class="mc-enchant-gold">**無限耐久**</span> 在裝備說明上會以金色顯示。

<script setup>
import { withBase } from 'vitepress'
</script>
