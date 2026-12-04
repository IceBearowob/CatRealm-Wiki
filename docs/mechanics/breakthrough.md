---
dataVersion: '26.12.2'
---

# 突破

透過**附魔突破台**搭配對應類型的**精煉板**與**附魔石**，可以為武器、工具與防具突破上特殊附魔。

想查看各精煉板與附魔石的詳細效果、可突破裝備、互斥附魔與取得來源，請參閱 **[突破圖鑑](/guide/enchant)**。

## 突破台介面與 UI

<CatRealmBreakthroughTable />

### 圖示解釋

| 圖示 | 介面元素 | 說明 |
| :---: | :--- | :--- |
| <img :src="withBase('/textures/item/menu/enchant_breakthrough/plate/mace.png')" width="22" alt="精煉板槽位" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **精煉板槽位** | 放入與目標裝備類型相符的精煉板（例如劍需搭配「劍精煉板」）；僅於**突破成功時消耗 ×1**，失敗不扣除 |
| <img :src="withBase('/textures/item/menu/enchant_breakthrough/tool/mace.png')" width="22" alt="裝備槽位" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **裝備槽位** | 放入欲突破特殊附魔的目標裝備（支援工具、武器、盔甲、鞘翅與盾牌） |
| <img :src="withBase('/textures/item/menu/enchant_breakthrough/stone.png')" width="22" alt="附魔石槽位" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **附魔石槽位** | 放入欲突破的特殊附魔石；僅於**突破成功時消耗 ×1**，失敗不扣除 |
| <img :src="withBase('/textures/item/diamond.png')" width="22" alt="鑽石" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> <img :src="withBase('/textures/item/menu/enchant_breakthrough/diamonds_short.png')" width="22" alt="鑽石不足" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **鑽石消耗** | 顯示本次突破所需扣除的鑽石數量（背包內的鑽石與鑽石方塊皆會計入）；不足時圖示會變灰 |
| <img :src="withBase('/textures/item/menu/enchant_breakthrough/arrow/0.png')" width="22" alt="開始精煉" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> <img :src="withBase('/textures/item/menu/enchant_breakthrough/arrow/error.png')" width="22" alt="資源不足" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **突破箭頭** | 放齊材料後點擊即可開始精煉；若鑽石或經驗等級不足，箭頭會顯示紅色叉號而無法啟動 |
| <img :src="withBase('/textures/item/menu/enchant_breakthrough/levels.png')" width="22" alt="經驗等級" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> <img :src="withBase('/textures/item/menu/enchant_breakthrough/levels_short.png')" width="22" alt="等級不足" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **等級消耗** | 顯示本次突破所需扣除的經驗等級；不足時圖示會變灰 |
| <img :src="withBase('/textures/item/menu/enchant_breakthrough/chance/6.png')" width="22" alt="成功率圓餅圖" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **成功率圓餅圖** | 以圓餅圖顯示本次突破的成功機率，懸浮可查看精確百分比數值 |
| <img :src="withBase('/textures/item/netherite_sword.png')" width="22" alt="突破預覽槽" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **突破預覽槽** | 預覽突破成功後的裝備與附魔結果（僅供確認，需點擊上方箭頭才會實際進行精煉） |

---

## 核心規則與注意事項

### 消耗與失敗機制
- **每次突破皆會扣除**：每次嘗試突破都會扣除對應數量的**鑽石**（包含背包內的鑽石與鑽石方塊）與**經驗等級**。
- **失敗懲罰說明**：突破失敗時**不會降級**，也**不會扣除精煉板與附魔石**；精煉板與附魔石僅於突破成功時消耗各 1 個。
- **無保底機制**：突破系統**沒有保底**，每次精煉皆依當前顯示的成功率獨立判定。

### 互斥附魔覆蓋規則
- 若目標裝備上已附有與該特殊附魔互斥的附魔，在啟動突破前系統會彈出覆蓋確認提示。
- **突破成功時會移除原本互斥的附魔**並覆蓋為新的特殊附魔；**突破失敗時不會移除**原有附魔。

> [!WARNING] 鐵砧與砂輪限制
> - 特殊附魔**不能透過鐵砧合成或升級**，僅能使用附魔突破台進行突破。
> - 使用**砂輪會把特殊附魔直接磨掉**，整理裝備或重置原版附魔時請務必留意。

---

## 各特殊附魔突破數值一覽

以下列出全部 **28 種特殊附魔**在附魔突破台的原始數值參數。多等級附魔隨等級提升會依各自倍率遞增消耗並遞減成功率；等級上限為 `I` 的單級附魔沒有後續倍率，欄位以 `–` 表示。

| 圖示 | 特殊附魔 | 上限 | 成功率 | 起始鑽石 | 鑽石倍率 | 起始等級 | 等級倍率 |
| :---: | :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/overclocking.png')" width="20" alt="超頻" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **超頻** | V | 65% →<br>最後&nbsp;6% | 96 | ×2.1 | 6 | ×1.7 |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/ore_refining.png')" width="20" alt="礦石熔煉" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **礦石熔煉** | I | 60% | 256 | – | 15 | – |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/critical_chance.png')" width="20" alt="爆擊可能" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **爆擊可能** | IV | 70% →<br>最後&nbsp;15% | 64 | ×2.1 | 5 | ×1.6 |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/bloodsucking.png')" width="20" alt="吸血" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **吸血** | IV | 70% →<br>最後&nbsp;15% | 48 | ×2.1 | 5 | ×1.6 |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/wisdom.png')" width="20" alt="智慧" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **智慧** | V | 75% →<br>最後&nbsp;15% | 48 | ×1.9 | 3 | ×1.6 |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/frozen.png')" width="20" alt="冰凍" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **冰凍** | III | 75% →<br>最後&nbsp;30% | 48 | ×1.9 | 4 | ×1.5 |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/miniaturize.png')" width="20" alt="迷你化" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **迷你化** | I | 75% | 96 | – | 6 | – |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/giganticize.png')" width="20" alt="巨大化" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **巨大化** | II | 75% →<br>最後&nbsp;40% | 64 | ×2.0 | 5 | ×1.6 |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/sacrifice_experience.png')" width="20" alt="獻祭經驗" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **獻祭經驗** | I | 80% | 64 | – | 5 | – |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/knockback_resistance.png')" width="20" alt="擊退保護" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **擊退保護** | II | 80% →<br>最後&nbsp;45% | 40 | ×2.0 | 4 | ×1.5 |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/delicacy.png')" width="20" alt="美食" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **美食** | III | 85% →<br>最後&nbsp;45% | 24 | ×1.8 | 3 | ×1.4 |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/action_sound_kizuna_akari.png')" width="20" alt="紲星燈" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **紲星燈** | I | 80% | 128 | – | 5 | – |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/action_sound_yuzuki_yukari.png')" width="20" alt="結月緣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **結月緣** | I | 80% | 128 | – | 5 | – |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/action_sound_kotonoha_akane.png')" width="20" alt="琴葉茜" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **琴葉茜** | I | 80% | 128 | – | 5 | – |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/action_sound_kotonoha_aoi.png')" width="20" alt="琴葉葵" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **琴葉葵** | I | 80% | 128 | – | 5 | – |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/healthy.png')" width="20" alt="健康" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **健康** | III | 70% →<br>最後&nbsp;25% | 64 | ×2.0 | 5 | ×1.6 |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/stubborn.png')" width="20" alt="倔強" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **倔強** | IV | 75% →<br>最後&nbsp;25% | 40 | ×1.9 | 4 | ×1.5 |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/fragile.png')" width="20" alt="脆弱" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **脆弱** | III | 60% →<br>最後&nbsp;15% | 160 | ×2.2 | 8 | ×1.7 |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/steady_sneak.png')" width="20" alt="穩重潛行" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **穩重潛行** | III | 80% →<br>最後&nbsp;35% | 32 | ×1.8 | 3 | ×1.5 |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/light_speed.png')" width="20" alt="逐光疾走" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **逐光疾走** | III | 70% →<br>最後&nbsp;20% | 96 | ×2.0 | 6 | ×1.6 |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/multi_jump.png')" width="20" alt="連跳" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **連跳** | V | 70% →<br>最後&nbsp;10% | 64 | ×2.1 | 5 | ×1.6 |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/nimble.png')" width="20" alt="靈巧" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **靈巧** | III | 85% →<br>最後&nbsp;50% | 32 | ×1.7 | 3 | ×1.4 |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/gale.png')" width="20" alt="疾風" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **疾風** | III | 85% →<br>最後&nbsp;50% | 32 | ×1.7 | 3 | ×1.4 |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/wind_blast.png')" width="20" alt="風擊" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **風擊** | V | 80% →<br>最後&nbsp;20% | 32 | ×1.9 | 4 | ×1.5 |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/auto_repair.png')" width="20" alt="自動修補" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **自動修補** | III | 55% →<br>最後&nbsp;8% | 256 | ×2.4 | 12 | ×1.9 |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/break_recovery.png')" width="20" alt="損毀救援" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **損毀救援** | I | 90% | 96 | – | 5 | – |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/eternal.png')" width="20" alt="不滅" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **不滅** | I | 35% | 1,024 | – | 40 | – |
| <img :src="withBase('/textures/item/custom/enchant_breakthrough/stone/infinite_durability.png')" width="20" alt="無限耐久" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **無限耐久** | I | 5% | 4,096 | – | 100 | – |

> [!NOTE]
> 「無限耐久」附魔石目前尚未開放取得；各特殊附魔的詳細效果、適用裝備、互斥附魔與取得方式請參閱 **[突破圖鑑](/guide/enchant)**。

<script setup>
import { withBase } from 'vitepress'
</script>
