---
aside: false
pageClass: commands-page
---

# /randomisland

生成指定生態域、結構或魔力空島（OP 測試用）。

> [!WARNING] 管理員專用測試指令
> 此指令僅限具備管理員（OP）權限者用於測試，一般玩家無法執行。

<div class="cmd-top-toc">
  <div class="cmd-top-toc-title">本頁目錄</div>
  <div class="cmd-top-toc-links">
    <a href="#info">基本資訊</a>
    <a href="#usage">指令用法</a>
    <a href="#biomes">生態域代碼（43 種）</a>
    <a href="#structures">結構代碼（14 種）</a>
    <a href="#mana">魔力空島</a>
  </div>
</div>

## 基本資訊 {#info}

| 項目 | 內容 |
| :--- | :--- |
| **權限** | 管理員（OP 測試用） |
| **所屬插件** | `randomisland` |
| **完整／別名指令** | `/randomisland:randomisland` |
| **相關頁面** | [**領地抽選**](/mechanics/land/odds)、[**特殊空島**](/mechanics/land/special-islands) |

## 指令用法 {#usage}

| 語法 | 說明 |
| :--- | :--- |
| `/randomisland biome <biome> [medium\|large] [<player>]` | 生成指定生態域的隨機空島（可指定尺寸與目標玩家） |
| `/randomisland structure <structure> [medium\|large] [<player>]` | 生成帶有指定結構的隨機空島（可指定尺寸與目標玩家） |
| `/randomisland mana [medium\|large] [<player>]` | 生成魔力空島（可指定尺寸與目標玩家） |

## 生態域代碼（`/randomisland biome`，共 43 種） {#biomes}

| 生態域代碼 | 遊戲內顯示名稱 | 生態域代碼 | 遊戲內顯示名稱 |
| :--- | :--- | :--- | :--- |
| `badlands` | 惡地 | `bamboo_jungle` | 竹林 |
| `birch_forest` | 樺木森林 | `cherry_grove` | 櫻花樹林 |
| `dappled_forest` | 斑駁森林 | `dark_forest` | 黑森林 |
| `deep_dark` | 深淵 | `desert` | 沙漠 |
| `dripstone_caves` | 鐘乳石洞窟 | `eroded_badlands` | 侵蝕惡地 |
| `flower_forest` | 繁花森林 | `forest` | 森林 |
| `frozen_peaks` | 霜凍山峰 | `grove` | 雪林 |
| `ice_caves` | 寒冰洞窟 | `ice_spikes` | 冰刺 |
| `jagged_peaks` | 尖峭山峰 | `jungle` | 叢林 |
| `lush_caves` | 蒼鬱洞窟 | `mangrove_swamp` | 紅樹林沼澤 |
| `meadow` | 草甸 | `mushroom_fields` | 蘑菇地 |
| `old_growth_birch_forest` | 原生樺木森林 | `old_growth_pine_taiga` | 原生松木針葉林 |
| `old_growth_spruce_taiga` | 原生杉木針葉林 | `pale_garden` | 蒼白之園 |
| `plains` | 平原 | `savanna` | 莽原 |
| `savanna_plateau` | 莽原高地 | `snowy_plains` | 雪原 |
| `snowy_slopes` | 雪坡 | `snowy_taiga` | 冰雪針葉林 |
| `sparse_jungle` | 稀疏叢林 | `stony_peaks` | 裸岩山峰 |
| `sulfur_caves` | 硫磺洞窟 | `sunflower_plains` | 向日葵平原 |
| `swamp` | 沼澤 | `taiga` | 針葉林 |
| `windswept_forest` | 風蝕森林 | `windswept_gravelly_hills` | 風蝕礫質丘陵 |
| `windswept_hills` | 風蝕丘陵 | `windswept_savanna` | 風蝕莽原 |
| `wooded_badlands` | 疏林惡地 |  |  |

## 結構代碼（`/randomisland structure`，共 14 種） {#structures}

| 結構代碼 | 遊戲內顯示名稱 | 結構代碼 | 遊戲內顯示名稱 |
| :--- | :--- | :--- | :--- |
| `ancient_city` | 遠古城市 | `bastion_remnant` | 堡壘遺蹟 |
| `desert_pyramid` | 沙漠神殿 | `end_city` | 終界城 |
| `fortress` | 地獄要塞 | `jungle_pyramid` | 叢林神廟 |
| `mansion` | 綠林府邸 | `monument` | 海底神殿 |
| `pillager_outpost` | 掠奪者前哨站 | `stronghold` | 要塞 |
| `swamp_hut` | 沼澤小屋 | `trail_ruins` | 古蹟廢墟 |
| `trial_chambers` | 試煉密室 | `village` | 村莊 |

## 魔力空島（`/randomisland mana`） {#mana}

| 尺寸代碼 | 說明 |
| :--- | :--- |
| `medium` | 中型 |
| `large` | 大型 |
