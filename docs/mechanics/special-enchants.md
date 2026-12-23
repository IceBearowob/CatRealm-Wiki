---
aside: false
pageClass: mc-wide-doc
---

# 特殊附魔

貓域伺服器共有 **28 種特殊附魔**，無法透過附魔台、鐵砧、村民交易或一般戰利品取得，僅能透過 **[突破](/mechanics/breakthrough)** 系統在[**附魔突破台**](/items/enchant-breakthrough-table)搭配對應[**精煉板**](/items/refining-plates)與[**附魔石**](/items/enchant-stones)突破獲得。

想檢視所有精煉板與附魔石的遊戲內說明，請參閱 **[突破圖鑑](/guide/enchant)**；若想試算各等級的鑽石與等級消耗及成功率，請前往 **[突破模擬器](/tools/breakthrough-simulator)**。

## 特殊附魔一覽

下表依突破圖鑑順序排列，點擊附魔名稱可跳轉至下方詳細機制；<span class="mc-enchant-gold">**金色名稱**</span>代表該附魔在物品說明上以金色顯示。「獲取方式」欄位標註對應[**附魔石**](/items/enchant-stones)的取得來源，所有特殊附魔實際套用至裝備時皆須於附魔突破台進行突破。

<div class="mc-enchant-table">

| 附魔 | 最高等級 | 附魔內容 | 衝突附魔 | 可突破物品 | 獲取方式 |
| :--- | :---: | :--- | :--- | :--- | :--- |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/overclocking.png')" width="20" alt="超頻" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> [**超頻**](#enchant-overclocking) | V | 挖掘工具方塊破壞速度 **+20%～100%**；魔法武器蓄力時間 **-4%～20%** | 耐久、絲綢之觸、幸運 | 鎬、斧、鏟、鋤、剪刀、網子、魔法武器 | [首領試煉](/mechanics/mode/boss-trial)、[賽季獎勵](/mechanics/rank-live/rank) |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/ore_refining.png')" width="20" alt="礦石熔煉" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> [**礦石熔煉**](#enchant-ore_refining) | I | 挖掘指定礦石直接掉落熔煉後成品（保留幸運加成） | 絲綢之觸 | 鎬 | [首領試煉](/mechanics/mode/boss-trial)、[賽季獎勵](/mechanics/rank-live/rank) |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/critical_chance.png')" width="20" alt="爆擊可能" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> [**爆擊可能**](#enchant-critical_chance) | IV | 斧近戰有 **8%～20%** 機率造成 **200%** 傷害（虛弱時不觸發） | 無 | 斧 | [首領試煉](/mechanics/mode/boss-trial)、[賽季獎勵](/mechanics/rank-live/rank) |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/bloodsucking.png')" width="20" alt="吸血" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> [**吸血**](#enchant-bloodsucking) | IV | 近戰造成傷害的 **4%～10%** 回復為生命值 | 鋒利、節肢剋星、不死剋星 | 劍、矛 | [首領試煉](/mechanics/mode/boss-trial)、[賽季獎勵](/mechanics/rank-live/rank) |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/wisdom.png')" width="20" alt="智慧" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> [**智慧**](#enchant-wisdom) | V | 擊殺生物掉落經驗值 **+10%～50%**（不適用 Boss） | 無 | 劍、矛 | [首領試煉](/mechanics/mode/boss-trial)、[賽季獎勵](/mechanics/rank-live/rank) |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/frozen.png')" width="20" alt="冰凍" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> [**冰凍**](#enchant-frozen) | III | 近戰命中使目標結冰，等級越高持續越久 | 燃燒 | 劍、矛、重錘 | [首領試煉](/mechanics/mode/boss-trial)、[賽季獎勵](/mechanics/rank-live/rank) |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/miniaturize.png')" width="20" alt="迷你化" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> [**迷你化**](#enchant-miniaturize) | I | 每件縮小 **10%** 體型（全套共 **-40%**） | 巨大化 | 頭盔、胸甲、護腿、靴子 | [首領試煉](/mechanics/mode/boss-trial)、[賽季獎勵](/mechanics/rank-live/rank) |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/giganticize.png')" width="20" alt="巨大化" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> [**巨大化**](#enchant-giganticize) | II | 每件放大 **15%～30%** 體型（全套共 **+60%～120%**） | 迷你化 | 頭盔、胸甲、護腿、靴子 | [首領試煉](/mechanics/mode/boss-trial)、[賽季獎勵](/mechanics/rank-live/rank) |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/sacrifice_experience.png')" width="20" alt="獻祭經驗" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> [**獻祭經驗**](#enchant-sacrifice_experience) | I | 有經驗時每件減傷 **3%**（全套 **12%**），受傷依比例扣除經驗值 | 尖刺 | 頭盔、胸甲、護腿、靴子 | [首領試煉](/mechanics/mode/boss-trial)、[賽季獎勵](/mechanics/rank-live/rank) |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/knockback_resistance.png')" width="20" alt="擊退保護" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> [**擊退保護**](#enchant-knockback_resistance) | II | 每件減少 **4%～8%** 所受擊退（全套共 **-16%～32%**） | 無 | 頭盔、胸甲、護腿、靴子 | [首領試煉](/mechanics/mode/boss-trial)、[賽季獎勵](/mechanics/rank-live/rank) |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/delicacy.png')" width="20" alt="美食" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> [**美食**](#enchant-delicacy) | III | 食用食物額外回復 **20%～30%** 飢餓值（飢餓時不觸發） | 無 | 頭盔 | [首領試煉](/mechanics/mode/boss-trial)、[賽季獎勵](/mechanics/rank-live/rank) |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/action_sound_kizuna_akari.png')" width="20" alt="紲星燈" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> [**紲星燈**](#enchant-action_sound_kizuna_akari) | I | 配戴時多種行為發出紲星燈語音 | 結月緣、琴葉茜、琴葉葵 | 頭盔 | [首領試煉](/mechanics/mode/boss-trial)、[賽季獎勵](/mechanics/rank-live/rank) |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/action_sound_yuzuki_yukari.png')" width="20" alt="結月緣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> [**結月緣**](#enchant-action_sound_yuzuki_yukari) | I | 配戴時多種行為發出結月緣語音 | 紲星燈、琴葉茜、琴葉葵 | 頭盔 | [首領試煉](/mechanics/mode/boss-trial)、[賽季獎勵](/mechanics/rank-live/rank) |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/action_sound_kotonoha_akane.png')" width="20" alt="琴葉茜" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> [**琴葉茜**](#enchant-action_sound_kotonoha_akane) | I | 配戴時多種行為發出琴葉茜語音 | 紲星燈、結月緣、琴葉葵 | 頭盔 | [首領試煉](/mechanics/mode/boss-trial)、[賽季獎勵](/mechanics/rank-live/rank) |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/action_sound_kotonoha_aoi.png')" width="20" alt="琴葉葵" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> [**琴葉葵**](#enchant-action_sound_kotonoha_aoi) | I | 配戴時多種行為發出琴葉葵語音 | 紲星燈、結月緣、琴葉茜 | 頭盔 | [首領試煉](/mechanics/mode/boss-trial)、[賽季獎勵](/mechanics/rank-live/rank) |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/healthy.png')" width="20" alt="健康" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> [**健康**](#enchant-healthy) | III | 正面狀態時效 **+20%～40%**；負面狀態時效 **-10%～30%** | 無 | 胸甲 | [首領試煉](/mechanics/mode/boss-trial)、[賽季獎勵](/mechanics/rank-live/rank) |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/stubborn.png')" width="20" alt="倔強" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> [**倔強**](#enchant-stubborn) | IV | 剩餘生命值少於 **6**（3 顆心）時，攻擊傷害 **+2～5** | 無 | 胸甲 | [首領試煉](/mechanics/mode/boss-trial)、[賽季獎勵](/mechanics/rank-live/rank) |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/fragile.png')" width="20" alt="脆弱" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> [**脆弱**](#enchant-fragile) | III | 最大生命值 **-6～18**（3～9 顆心），攻擊傷害 **+3～9** | 無 | 胸甲 | [首領試煉](/mechanics/mode/boss-trial)、[賽季獎勵](/mechanics/rank-live/rank) |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/steady_sneak.png')" width="20" alt="穩重潛行" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> [**穩重潛行**](#enchant-steady_sneak) | III | 潛行時減傷 **10%～20%**、移速 **-60%**（虛弱時不觸發） | 迅捷潛行 | 護腿 | [首領試煉](/mechanics/mode/boss-trial)、[賽季獎勵](/mechanics/rank-live/rank) |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/light_speed.png')" width="20" alt="逐光疾走" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> [**逐光疾走**](#enchant-light_speed) | III | 處於亮度 **≥ 10** 空間時，移動速度 **+25%～40%** | 靈魂疾走 | 靴子 | [首領試煉](/mechanics/mode/boss-trial)、[賽季獎勵](/mechanics/rank-live/rank) |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/multi_jump.png')" width="20" alt="連跳" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> [**連跳**](#enchant-multi_jump) | V | 空中可連續跳躍 **1～5 次**，落地後重置 | 無 | 靴子 | [首領試煉](/mechanics/mode/boss-trial)、[賽季獎勵](/mechanics/rank-live/rank) |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/nimble.png')" width="20" alt="靈巧" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> [**靈巧**](#enchant-nimble) | III | 安全摔落高度增加 **10～30 格** | 無 | 鞘翅 | [首領試煉](/mechanics/mode/boss-trial)、[賽季獎勵](/mechanics/rank-live/rank) |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/gale.png')" width="20" alt="疾風" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> [**疾風**](#enchant-gale) | III | 鞘翅滑翔時煙火加速持續時間延長 **20%～40%** | 無 | 鞘翅 | [首領試煉](/mechanics/mode/boss-trial)、[賽季獎勵](/mechanics/rank-live/rank) |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/wind_blast.png')" width="20" alt="風擊" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> [**風擊**](#enchant-wind_blast) | V | 舉盾擋下近戰攻擊時有 **20%～100%** 機率產生風暴 | 無 | 盾牌 | [首領試煉](/mechanics/mode/boss-trial)、[賽季獎勵](/mechanics/rank-live/rank) |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/auto_repair.png')" width="20" alt="自動修補" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> [**自動修補**](#enchant-auto_repair) | III | 手持或裝備時每 **3～1 秒**修復 **5%** 損傷耐久（每點扣 **5～3** 經驗） | 修補、無限耐久 | 所有能突破的裝備 | [首領試煉](/mechanics/mode/boss-trial)、[賽季獎勵](/mechanics/rank-live/rank) |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/break_recovery.png')" width="20" alt="損毀救援" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> [<span class="mc-enchant-gold">**損毀救援**</span>](#enchant-break_recovery) | I | 物品即將損毀時立即回滿耐久並消耗此附魔 | 無限耐久 | 所有能突破的裝備 | [首領試煉](/mechanics/mode/boss-trial)、[賽季獎勵](/mechanics/rank-live/rank) |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/eternal.png')" width="20" alt="不滅" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> [<span class="mc-enchant-gold">**不滅**</span>](#enchant-eternal) | I | 掉落物不自然消失，免疫火、熔岩、仙人掌、爆炸與虛空 | 無 | 所有能突破的裝備 | [首領試煉](/mechanics/mode/boss-trial)、[賽季獎勵](/mechanics/rank-live/rank) |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/infinite_durability.png')" width="20" alt="無限耐久" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> [<span class="mc-enchant-gold">**無限耐久**</span>](#enchant-infinite_durability) | I | 使用時不消耗任何耐久度 | 損毀救援、修補、自動修補、耐久 | 所有能突破的裝備 | 暫無 |

</div>

## 附魔細節

### 共通規則與限制

- **突破取得與材料**：須於[**附魔突破台**](/items/enchant-breakthrough-table)搭配對應[**精煉板**](/items/refining-plates)與[**附魔石**](/items/enchant-stones)突破；消耗公式、成功率與突破台操作詳見 **[突破](/mechanics/breakthrough)**，材料掉落機率與道具精煉板細節請參閱各物品頁。
- **互斥與覆蓋**：同一裝備可同時突破多種不互斥的附魔；若與現有附魔衝突，突破**成功時會覆蓋舊附魔**，失敗則保留原有附魔。
- **「所有能突破的裝備」範圍**：涵蓋 20 種原版分類（鎬、斧、鏟、鋤、剪刀、釣竿含胡蘿蔔／扭曲蕈菇釣竿、打火石、刷子、劍、矛、重錘、弓、弩、三叉戟、頭盔含海龜殼、胸甲、護腿、靴子、鞘翅、盾牌），以及**網子**與**魔法武器**（突破時視同剪刀）。
- **金色附魔名稱**：<span class="mc-enchant-gold">**損毀救援**</span>、<span class="mc-enchant-gold">**不滅**</span>、<span class="mc-enchant-gold">**無限耐久**</span> 在裝備說明上以金色顯示。

> [!WARNING] 鐵砧與砂輪限制
> - 特殊附魔**不可透過鐵砧合併、升級或轉移**。
> - 使用**砂輪會將特殊附魔一併磨除**，整理裝備或重置原版附魔時請務必留意。

### 工具與近戰武器附魔

- <span id="enchant-overclocking" class="mc-enchant-anchor"></span>**超頻**：主手生效，1～5 級方塊破壞速度增加 **20%／40%／60%／80%／100%**，**僅對玩家有效**。魔法武器也能使用「道具精煉板」突破超頻，每級縮短蓄力時間 **4%**（5 級縮短 **20%**）；若想縮短技能冷卻則須附原版「效率」。
- <span id="enchant-ore_refining" class="mc-enchant-anchor"></span>**礦石熔煉**：主手生效，僅作用於以下方塊並直接掉落熔煉後成品（數量不變，保留幸運加成）：**鐵礦、銅礦、金礦**（含深板岩變體）→ 對應礦錠；**鐵／銅／金原礦方塊** → 鐵／銅／金方塊；**地獄金礦** → 無論掉幾粒皆統一換成 **1 個金錠**；**遠古遺骸** → 獄髓碎片。其他方塊不受影響。
- <span id="enchant-critical_chance" class="mc-enchant-anchor"></span>**爆擊可能**：主手近戰生效，1～4 級有 **8%／12%／16%／20%** 機率造成兩倍傷害，觸發時會有音效與電火花；橫掃攻擊不算，身上有**虛弱**效果時不會觸發。
- <span id="enchant-bloodsucking" class="mc-enchant-anchor"></span>**吸血**：近戰打中時（含矛的衝刺），1～4 級分別將造成傷害的 **4%／6%／8%／10%** 回復為生命值；攻擊被擋下或取消時不回血，弓箭等遠程攻擊不算。
- <span id="enchant-wisdom" class="mc-enchant-anchor"></span>**智慧**：主手生效，擊殺生物時 1～5 級掉落經驗值增加 **10%／20%／30%／40%／50%**（四捨五入）；**終界龍與凋零怪**不適用。
- <span id="enchant-frozen" class="mc-enchant-anchor"></span>**冰凍**：近戰打中一下即凍滿（如同陷在粉雪裡會變慢、凍滿時持續受傷），含重錘的下墜重擊；弓箭及被擋下或取消的攻擊不算。1～3 級每下延長結冰時間約 **5／6.25／7.5 秒**，可累加至最多約 **23.5 秒**。

### 盔甲、鞘翅與盾牌附魔

- <span id="enchant-miniaturize" class="mc-enchant-anchor"></span>**迷你化**：穿著生效，每件縮小 **10%** 體型，四件全套共縮小 **40%**；盔甲座、玩家模型與撿了裝備的怪物穿上皆有效。
- <span id="enchant-giganticize" class="mc-enchant-anchor"></span>**巨大化**：穿著生效，每件增加 **15%（1 級）／30%（2 級）** 體型，四件皆 2 級時共增加 **120%**；盔甲座、玩家模型與撿了裝備的怪物穿上皆有效。
- <span id="enchant-sacrifice_experience" class="mc-enchant-anchor"></span>**獻祭經驗**：有經驗時每穿一件減少 **3%** 所受傷害（四件共 **12%**）。減傷在扣完盔甲與保護附魔後計算，不減摔落、溺水、飢餓、魔法等無視盔甲的傷害；與「穩重潛行」同時穿著時兩者減傷相乘。每次受傷扣除經驗點數為 `實際傷害 × 件數 × 1.6%`（無條件進位，通常 1 點），致命傷不扣；經驗耗盡時無效，**僅對玩家有效**。
- <span id="enchant-knockback_resistance" class="mc-enchant-anchor"></span>**擊退保護**：穿著生效，每件減少 **4%（1 級）／8%（2 級）** 所受擊退，四件皆 2 級時共減少 **32%**；盔甲座、玩家模型與撿了裝備的怪物穿上皆有效。
- <span id="enchant-delicacy" class="mc-enchant-anchor"></span>**美食**：頭盔（含海龜殼）配戴生效，吃東西增加飢餓值時，1～3 級額外加上本次增加量的 **20%／25%／30%**（四捨五入），最多加到 **20**（例如牛排原回 **8** 點，1～3 級皆變為 **10** 點；麵包原回 **5** 點，1～3 級變為 **6／6／7** 點）；身上有**飢餓**效果時不會觸發。
- <span id="enchant-action_sound_kizuna_akari" class="mc-enchant-anchor"></span><span id="enchant-action_sound_yuzuki_yukari" class="mc-enchant-anchor"></span><span id="enchant-action_sound_kotonoha_akane" class="mc-enchant-anchor"></span><span id="enchant-action_sound_kotonoha_aoi" class="mc-enchant-anchor"></span>**動作音效（紲星燈／結月緣／琴葉茜／琴葉葵）**：頭盔（含海龜殼）配戴生效，限 **1 級**，四種彼此互斥。觸發動作包括：攻擊與受傷（分小／一般／大）、跳躍與連跳、放置與破壞方塊、裝滿或倒空桶子、撿起與丟棄物品、投擲與射擊、物品損壞、吃生肉或腐肉等難吃食物、吃到飽、遠距離或跨世界傳送、不死圖騰救命、打開戰利品箱與和村民交易；另每 **30 秒**有 **10%** 機率自發語音。盔甲座或其他生物戴著時也會出聲。
- <span id="enchant-healthy" class="mc-enchant-anchor"></span>**健康**：胸甲穿著生效，1～3 級正面狀態效果延長 **20%／30%／40%**、負面狀態效果縮短 **10%／20%／30%**；指令或伺服器玩法直接給予的效果及無限時間效果不算。
- <span id="enchant-stubborn" class="mc-enchant-anchor"></span>**倔強**：胸甲穿著生效，剩餘生命值少於 **6**（3 顆心）時，1～4 級攻擊傷害增加 **2／3／4／5**。
- <span id="enchant-fragile" class="mc-enchant-anchor"></span>**脆弱**：胸甲穿著生效，1～3 級最大生命值減少 **6／12／18**（3／6／9 顆心），同時攻擊傷害增加 **3／6／9**。
- <span id="enchant-steady_sneak" class="mc-enchant-anchor"></span>**穩重潛行**：護腿穿著並潛行時生效，1～3 級減傷 **10%／15%／20%** 並減少 **60%** 移動速度。減傷在扣完盔甲與保護附魔後計算，不減摔落、溺水、飢餓、魔法等無視盔甲的傷害；與「獻祭經驗」同時穿著時兩者減傷相乘，身上有**虛弱**效果時不會觸發。
- <span id="enchant-light_speed" class="mc-enchant-anchor"></span>**逐光疾走**：靴子穿著生效，站在亮度 **≥ 10** 處時，1～3 級移動速度增加 **25%／32.5%／40%**；速度會在約 **1.7～2.7 秒**內漸進增加或消退。
- <span id="enchant-multi_jump" class="mc-enchant-anchor"></span>**連跳**：靴子穿著生效，空中可再跳躍 **1～5 次**（等同等級），落地後重置。每次力道約平常起跳 **2 倍**，按方向鍵會往該方向推進，受跳躍提升效果加成；飛行或鞘翅滑翔中不可用，**僅對玩家有效**。
- <span id="enchant-nimble" class="mc-enchant-anchor"></span>**靈巧**：鞘翅穿著即生效（無須滑翔），1～3 級安全摔落高度增加 **10／20／30 格**。
- <span id="enchant-gale" class="mc-enchant-anchor"></span>**疾風**：穿著鞘翅滑翔時生效，1～3 級煙火加速推進時間延長 **20%／30%／40%**。
- <span id="enchant-wind_blast" class="mc-enchant-anchor"></span>**風擊**：主手或副手舉盾擋下近戰攻擊時（完全或部分擋掉傷害皆算），1～5 級有 **20%／40%／60%／80%／100%** 機率在面前放出一顆風彈爆開。箭等投射物與盾牌冷卻中（如被斧頭破防）不觸發；與原版重錘附魔「風爆」不同。

### 通用附魔

- <span id="enchant-auto_repair" class="mc-enchant-anchor"></span>**自動修補**：手持或裝備中生效，1～3 級分別每 **3／2／1 秒**修復目前損傷的 **5%**（無條件進位），每修 **1 點**耐久消耗 **5／4／3 點**經驗；經驗不足時只修付得起的部分（沒經驗不修）。主手正在挖方塊時主手物品先不修；**僅對玩家有效**。
- <span id="enchant-break_recovery" class="mc-enchant-anchor"></span><span class="mc-enchant-gold">**損毀救援**</span>：耐久即將歸零的那一下不扣耐久並直接回滿，同時此附魔消失（之後可再突破）；鞘翅在即將變成破損狀態時觸發。
- <span id="enchant-eternal" class="mc-enchant-anchor"></span><span class="mc-enchant-gold">**不滅**</span>：掉落物不會自然消失，並免疫火、熔岩、仙人掌與爆炸；**掉進虛空時會從同位置的世界頂端重新掉落循環**，直到被方塊接住或撿走；丟出插在地上的三叉戟也不會消失。
- <span id="enchant-infinite_durability" class="mc-enchant-anchor"></span><span class="mc-enchant-gold">**無限耐久**</span>：物品不會消耗任何耐久度，已有損傷的物品在下一次消耗耐久時會直接回滿；**僅對玩家使用的物品有效**。

<script setup>
import { withBase } from 'vitepress'
</script>
