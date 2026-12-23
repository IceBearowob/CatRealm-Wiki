# 突破

透過[**附魔突破台**](/items/enchant-breakthrough-table)搭配對應類型的[**精煉板**](/items/refining-plates)與[**附魔石**](/items/enchant-stones)，可以為武器、工具與防具突破上特殊附魔。

想查看各精煉板與附魔石的遊戲內說明，請參閱 **[突破圖鑑](/guide/enchant)**；想直接瀏覽全部 28 種特殊附魔的總表與機制細節，請前往 **[特殊附魔](/mechanics/special-enchants)**；   
若想直接試算各等級消耗與成功率，請前往 **[突破模擬器](/tools/breakthrough-simulator)**。

## 突破台介面與 UI

<CatRealmBreakthroughTable />

### 圖示解釋

| 圖示 | 介面元素 | 說明 |
| :---: | :--- | :--- |
| <img :src="withBase('/textures/item/menu/enchant_breakthrough/plate/mace.png')" width="22" alt="精煉板槽位" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **精煉板槽位** | 放入與目標物品類型相符的精煉板（例如劍需搭配「劍精煉板」）；僅於**突破成功時消耗 ×1**，失敗不扣除 |
| <img :src="withBase('/textures/item/menu/enchant_breakthrough/tool/mace.png')" width="22" alt="物品槽位" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **物品欄位** | 從**背包或快捷欄**點選欲突破特殊附魔的目標物品（穿在身上的不算；支援工具、武器、盔甲、鞘翅與盾牌） |
| <img :src="withBase('/textures/item/menu/enchant_breakthrough/stone.png')" width="22" alt="附魔石槽位" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **附魔石槽位** | 放入欲突破的特殊附魔石；僅於**突破成功時消耗 ×1**，失敗不扣除 |
| <img :src="withBase('/textures/item/diamond.png')" width="22" alt="鑽石" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> <img :src="withBase('/textures/item/menu/enchant_breakthrough/diamonds_short.png')" width="22" alt="鑽石不足" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **鑽石消耗** | 顯示本次突破所需扣除的鑽石數量（含背包內界伏盒與束口袋裡的鑽石，鑽石方塊算 **9 顆並找零**）；不足時圖示會變灰 |
| <img :src="withBase('/textures/item/menu/enchant_breakthrough/arrow/0.png')" width="22" alt="突破箭頭" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> <img :src="withBase('/textures/item/menu/enchant_breakthrough/arrow/error.png')" width="22" alt="資源不足" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **突破箭頭** | 顯示精煉進度動畫；若鑽石或經驗等級不足，箭頭會顯示紅色叉號而無法啟動 |
| <img :src="withBase('/textures/item/menu/enchant_breakthrough/levels.png')" width="22" alt="經驗等級" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> <img :src="withBase('/textures/item/menu/enchant_breakthrough/levels_short.png')" width="22" alt="等級不足" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **等級消耗** | 顯示本次突破所需扣除的經驗等級；不足時圖示會變灰 |
| <img :src="withBase('/textures/item/menu/enchant_breakthrough/chance/6.png')" width="22" alt="成功率圓餅圖" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **成功率圓餅圖** | 以圓餅圖顯示本次突破的成功機率，懸浮可查看精確百分比數值 |
| <img :src="withBase('/textures/item/netherite_sword.png')" width="22" alt="突破預覽槽" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **突破預覽** | 預覽突破成功後的物品與附魔結果，放齊材料且資源足夠時點擊此處即可開始精煉 |

## 核心規則與注意事項

### 消耗與失敗機制
- **唯一取得途徑**：貓域的 **28 種特殊附魔**不能從附魔台、鐵砧、交易或戰利品取得，只能在**附魔突破台**上突破。
- **每次升一級與扣除項目**：每次突破皆會升 **1 級**（最高至該附魔上限），並扣除對應數量的**鑽石**（含背包內界伏盒與束口袋裡的鑽石，鑽石方塊算 **9 顆並找零**）與**經驗等級**（扣除的是等級，不是經驗點數）。
- **精煉時間與冷卻**：啟動後精煉需 **3 秒**，完成後冷卻 **3 秒**。
- **失敗懲罰說明**：突破失敗時**不會降級**，也**不會扣除精煉板與附魔石**；精煉板與附魔石僅於突破成功時消耗各 1 個。
- **無保底機制**：突破系統**沒有保底**，每次精煉皆依當前顯示的成功率獨立判定。

### 成功率計算（非官方驗證）
- **單級附魔**（等級上限為 `I`）：固定採用下方參數表所列之成功率。
- **多等級附魔**（等級上限 `N ≥ 2`）：突破至目標等級 `L`（`1 ≤ L ≤ N`）時，成功率會由起始成功率等比遞減至最後成功率並四捨五入：
  - `P(L) = round(P₁ × (Pₙ / P₁)^((L - 1) / (N - 1)))`
  - `P₁`：起始成功率（第 `I` 級）
  - `Pₙ`：最後成功率（第 `N` 級）
  - `L`：本次欲突破的目標等級
  - `N`：該特殊附魔的等級上限
- **計算範例**：以**智慧**（`N = 5`、`P₁ = 75%`、`P₅ = 15%`）為例，各級成功率依序為 `I：75%` → `II：50%` → `III：34%` → `IV：22%` → `V：15%`。
- **特例**：**連跳**不套用上述等比公式，各級成功率固定為 `I：70%` → `II：45%` → `III：28%` → `IV：17%` → `V：10%`。

### 互斥附魔覆蓋規則
- 同一件裝備可同時突破多種**不互斥**的特殊附魔。
- 若目標物品上已附有與該特殊附魔互斥的附魔，在啟動突破前系統會彈出覆蓋確認提示。
- **突破成功時會移除原本互斥的附魔**並覆蓋為新的特殊附魔；**突破失敗時不會移除**原有附魔。

> [!WARNING] 鐵砧與砂輪限制
> - 特殊附魔**不能用鐵砧合併、升級或轉移**，僅能使用附魔突破台進行突破。
> - 使用**砂輪會把特殊附魔直接磨掉**，整理物品或重置原版附魔時請務必留意。

### 材料取得與規則
- **[附魔突破台](/items/enchant-breakthrough-table)**：僅從 **[首領試煉](/mechanics/mode/boss-trial)** 的結算寶箱掉落，可重複使用不消耗（堆疊上限 **64**）；挖掘方式、操作距離與時限等細節請見方塊頁。
- **[精煉板](/items/refining-plates)**（共 17 種）：依目標裝備類型對應放入，僅突破成功時消耗 ×1；取得來源、裝備對應與道具精煉板規則請見物品頁。
- **[附魔石](/items/enchant-stones)**（共 28 種）：決定欲突破的特殊附魔，僅突破成功時消耗 ×1；取得來源與三級稀有度分級請見物品頁。

## 特殊附魔突破所需資源

以下列出全部 **28 種特殊附魔**在附魔突破台的起始鑽石、鑽石倍率、起始等級與等級倍率；單級附魔沒有後續倍率，欄位以 `–` 表示。突破至第 `L` 級的消耗公式為 `round(起始數值 × 倍率^(L - 1))`：

::: details 點擊展開

| 圖示 | 特殊附魔 | 起始鑽石 | 鑽石倍率 | 起始等級 | 等級倍率 |
| :---: | :--- | :---: | :---: | :---: | :---: |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/overclocking.png')" width="20" alt="超頻" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **超頻** | 96 | ×2.1 | 6 | ×1.7 |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/ore_refining.png')" width="20" alt="礦石熔煉" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **礦石熔煉** | 256 | – | 15 | – |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/critical_chance.png')" width="20" alt="爆擊可能" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **爆擊可能** | 64 | ×2.1 | 5 | ×1.6 |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/bloodsucking.png')" width="20" alt="吸血" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **吸血** | 48 | ×2.1 | 5 | ×1.6 |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/wisdom.png')" width="20" alt="智慧" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **智慧** | 48 | ×1.9 | 3 | ×1.6 |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/frozen.png')" width="20" alt="冰凍" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **冰凍** | 48 | ×1.9 | 4 | ×1.5 |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/miniaturize.png')" width="20" alt="迷你化" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **迷你化** | 96 | – | 6 | – |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/giganticize.png')" width="20" alt="巨大化" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **巨大化** | 64 | ×2.0 | 5 | ×1.6 |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/sacrifice_experience.png')" width="20" alt="獻祭經驗" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **獻祭經驗** | 64 | – | 5 | – |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/knockback_resistance.png')" width="20" alt="擊退保護" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **擊退保護** | 40 | ×2.0 | 4 | ×1.5 |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/delicacy.png')" width="20" alt="美食" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **美食** | 24 | ×1.8 | 3 | ×1.4 |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/action_sound_kizuna_akari.png')" width="20" alt="動作音效 紲星燈" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **動作音效 紲星燈** | 128 | – | 5 | – |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/action_sound_yuzuki_yukari.png')" width="20" alt="動作音效 結月緣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **動作音效 結月緣** | 128 | – | 5 | – |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/action_sound_kotonoha_akane.png')" width="20" alt="動作音效 琴葉茜" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **動作音效 琴葉茜** | 128 | – | 5 | – |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/action_sound_kotonoha_aoi.png')" width="20" alt="動作音效 琴葉葵" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **動作音效 琴葉葵** | 128 | – | 5 | – |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/healthy.png')" width="20" alt="健康" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **健康** | 64 | ×2.0 | 5 | ×1.6 |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/stubborn.png')" width="20" alt="倔強" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **倔強** | 40 | ×1.9 | 4 | ×1.5 |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/fragile.png')" width="20" alt="脆弱" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **脆弱** | 160 | ×2.2 | 8 | ×1.7 |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/steady_sneak.png')" width="20" alt="穩重潛行" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **穩重潛行** | 32 | ×1.8 | 3 | ×1.5 |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/light_speed.png')" width="20" alt="逐光疾走" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **逐光疾走** | 96 | ×2.0 | 6 | ×1.6 |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/multi_jump.png')" width="20" alt="連跳" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **連跳** | 64 | ×2.1 | 5 | ×1.6 |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/nimble.png')" width="20" alt="靈巧" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **靈巧** | 32 | ×1.7 | 3 | ×1.4 |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/gale.png')" width="20" alt="疾風" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **疾風** | 32 | ×1.7 | 3 | ×1.4 |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/wind_blast.png')" width="20" alt="風擊" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **風擊** | 32 | ×1.9 | 4 | ×1.5 |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/auto_repair.png')" width="20" alt="自動修補" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **自動修補** | 256 | ×2.4 | 12 | ×1.9 |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/break_recovery.png')" width="20" alt="損毀救援" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **損毀救援** | 96 | – | 5 | – |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/eternal.png')" width="20" alt="不滅" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **不滅** | 1,024 | – | 40 | – |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/infinite_durability.png')" width="20" alt="無限耐久" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **無限耐久** | 4,096 | – | 100 | – |

:::

## 特殊附魔突破成功率

以下列出全部 **28 種特殊附魔**的等級上限與各等級突破成功率（未達該等級以 `–` 表示；**連跳**為特例數值）。

::: details 點擊展開

| 圖示 | 特殊附魔 | 上限 | I | II | III | IV | V |
| :---: | :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/overclocking.png')" width="20" alt="超頻" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **超頻** | V | 65% | 36% | 20% | 11% | 6% |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/ore_refining.png')" width="20" alt="礦石熔煉" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **礦石熔煉** | I | 60% | – | – | – | – |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/critical_chance.png')" width="20" alt="爆擊可能" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **爆擊可能** | IV | 70% | 42% | 25% | 15% | – |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/bloodsucking.png')" width="20" alt="吸血" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **吸血** | IV | 70% | 42% | 25% | 15% | – |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/wisdom.png')" width="20" alt="智慧" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **智慧** | V | 75% | 50% | 34% | 22% | 15% |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/frozen.png')" width="20" alt="冰凍" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **冰凍** | III | 75% | 47% | 30% | – | – |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/miniaturize.png')" width="20" alt="迷你化" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **迷你化** | I | 75% | – | – | – | – |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/giganticize.png')" width="20" alt="巨大化" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **巨大化** | II | 75% | 40% | – | – | – |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/sacrifice_experience.png')" width="20" alt="獻祭經驗" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **獻祭經驗** | I | 80% | – | – | – | – |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/knockback_resistance.png')" width="20" alt="擊退保護" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **擊退保護** | II | 80% | 45% | – | – | – |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/delicacy.png')" width="20" alt="美食" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **美食** | III | 85% | 62% | 45% | – | – |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/action_sound_kizuna_akari.png')" width="20" alt="動作音效 紲星燈" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **動作音效 紲星燈** | I | 80% | – | – | – | – |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/action_sound_yuzuki_yukari.png')" width="20" alt="動作音效 結月緣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **動作音效 結月緣** | I | 80% | – | – | – | – |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/action_sound_kotonoha_akane.png')" width="20" alt="動作音效 琴葉茜" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **動作音效 琴葉茜** | I | 80% | – | – | – | – |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/action_sound_kotonoha_aoi.png')" width="20" alt="動作音效 琴葉葵" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **動作音效 琴葉葵** | I | 80% | – | – | – | – |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/healthy.png')" width="20" alt="健康" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **健康** | III | 70% | 42% | 25% | – | – |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/stubborn.png')" width="20" alt="倔強" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **倔強** | IV | 75% | 52% | 36% | 25% | – |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/fragile.png')" width="20" alt="脆弱" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **脆弱** | III | 60% | 30% | 15% | – | – |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/steady_sneak.png')" width="20" alt="穩重潛行" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **穩重潛行** | III | 80% | 53% | 35% | – | – |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/light_speed.png')" width="20" alt="逐光疾走" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **逐光疾走** | III | 70% | 37% | 20% | – | – |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/multi_jump.png')" width="20" alt="連跳" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **連跳** | V | 70% | 45% | 28% | 17% | 10% |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/nimble.png')" width="20" alt="靈巧" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **靈巧** | III | 85% | 65% | 50% | – | – |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/gale.png')" width="20" alt="疾風" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **疾風** | III | 85% | 65% | 50% | – | – |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/wind_blast.png')" width="20" alt="風擊" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **風擊** | V | 80% | 57% | 40% | 28% | 20% |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/auto_repair.png')" width="20" alt="自動修補" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **自動修補** | III | 55% | 21% | 8% | – | – |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/break_recovery.png')" width="20" alt="損毀救援" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **損毀救援** | I | 90% | – | – | – | – |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/eternal.png')" width="20" alt="不滅" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **不滅** | I | 35% | – | – | – | – |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/infinite_durability.png')" width="20" alt="無限耐久" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **無限耐久** | I | 5% | – | – | – | – |

:::

> [!NOTE]
> 「無限耐久」附魔石目前尚未開放取得（來源暫無）；各特殊附魔的總表與詳細機制請參閱 **[特殊附魔](/mechanics/special-enchants)**，遊戲內物品說明請參閱 **[突破圖鑑](/guide/enchant)**。

<script setup>
import { withBase } from 'vitepress'
</script>
