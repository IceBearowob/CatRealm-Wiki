---
aside: false
pageClass: commands-page
---

# /magic 參數代碼一覽

本頁列出 [`/magic`](/commands/magic) 測試指令支援的全部 **45 把魔法武器**、**100 招技能**與 **63 種魔力水晶屬性組合** 代碼與遊戲內顯示名稱，皆依英文字母 **A–Z** 排序。

> [!WARNING] 管理員專用測試指令
> `/magic` 僅限具備管理員（OP）權限者用於測試，一般玩家無法執行。

<div class="cmd-top-toc">
  <div class="cmd-top-toc-title">本頁目錄</div>
  <div class="cmd-top-toc-links">
    <a href="#weapons">魔法武器（45 把）</a>
    <a href="#skills">技能代碼（100 招）</a>
    <a href="#orbs">魔力水晶組合（63 種）</a>
  </div>
</div>

## 魔法武器代碼（`/magic weapon <weapon>`） {#weapons}

共 **45 把** 魔法武器（詳細數值與招式請見 [**魔法武器**](/items/magic-weapons)）：

| 代碼（`<weapon>`） | 遊戲內顯示名稱 | 稀有度 | 屬性 |
| :--- | :--- | :--- | :--- |
| `absolute_zero_scroll` | 絕對零度古卷 | 神話 | 冰凍 |
| `abyss_jaw` | 深淵顎骨 | 稀有 | 虛空 |
| `afterecho_staff` | 殘響杖 | 一般 | 虛空 |
| `allwinds_scepter` | 萬風權杖 | 神話 | 風暴 |
| `astral_compass` | 星界羅盤 | 稀有 | 虛空 |
| `boulder_javelin` | 磐石投矛 | 一般 | 土石 |
| `cinderwing_staff` | 燼羽杖 | 傳說 | 火焰 |
| `darkflame_blade` | 冥火魔刃 | 傳說 | 火焰、虛空 |
| `deepwinter_codex` | 凜冬法典 | 傳說 | 冰凍 |
| `echo_chime` | 回音風鈴 | 稀有 | 風暴 |
| `eclipse_star_staff` | 蝕星杖 | 傳說 | 虛空 |
| `ember_wand` | 餘燼短杖 | 一般 | 火焰 |
| `falcon_staff` | 翔隼之杖 | 傳說 | 風暴 |
| `finality_scroll` | 終焉古卷 | 神話 | 虛空 |
| `fire_tornado_codex` | 火龍捲法典 | 傳說 | 火焰、風暴 |
| `firefeather_bow` | 燎羽魔弓 | 稀有 | 火焰 |
| `flame_serpent_whip` | 炎蛇鞭 | 一般 | 火焰 |
| `forked_lightning_staff` | 叉雷杖 | 一般 | 雷暴 |
| `frostflame_twin_staff` | 霜燄雙生杖 | 傳說 | 火焰、冰凍 |
| `frostshard_wand` | 霜晶短杖 | 一般 | 冰凍 |
| `frostwing_staff` | 霜翼杖 | 稀有 | 冰凍 |
| `gale_wand` | 疾風短杖 | 一般 | 風暴 |
| `golem_staff` | 投石傀儡杖 | 傳說 | 土石 |
| `gravity_device` | 星隕重力儀 | 傳說 | 土石、虛空 |
| `heavens_wrath_scroll` | 天罰古卷 | 神話 | 雷暴 |
| `hurricane_bow` | 颶風魔弓 | 稀有 | 風暴 |
| `icefang_bow` | 冰牙魔弓 | 稀有 | 冰凍 |
| `landslide_hammer` | 山崩戰錘 | 稀有 | 土石 |
| `lodestone_ballista` | 天磁弩砲 | 傳說 | 雷暴、土石 |
| `mountain_scroll` | 山嶽古卷 | 神話 | 土石 |
| `omni_codex` | 萬象法典 | 神話 | 火焰、冰凍、風暴、雷暴、土石、虛空 |
| `pebble_wand` | 礫石短杖 | 一般 | 土石 |
| `rockcrystal_bow` | 岩晶魔弓 | 稀有 | 土石 |
| `shade_wand` | 幽影短杖 | 一般 | 虛空 |
| `skyburn_scroll` | 焚天古卷 | 神話 | 火焰 |
| `snowflake_chakram` | 雪花輪刃 | 一般 | 冰凍 |
| `snowgale_horn` | 雪嵐號角 | 傳說 | 冰凍、風暴 |
| `static_wand` | 靜電短杖 | 一般 | 雷暴 |
| `superconductor_lance` | 超導長槍 | 傳說 | 冰凍、雷暴 |
| `thousand_blade_fan` | 千刃風扇 | 一般 | 風暴 |
| `thunder_marten_staff` | 雷貂之杖 | 傳說 | 雷暴 |
| `thunderflash_blade` | 霆光魔刃 | 稀有 | 雷暴 |
| `thundergale_codex` | 雷嵐法典 | 傳說 | 風暴、雷暴 |
| `thunderstring_bow` | 雷弦魔弓 | 稀有 | 雷暴 |
| `volcano_scepter` | 火山權杖 | 傳說 | 火焰、土石 |

## 技能代碼（`/magic cast <skill>`） {#skills}

共 **100 招** 技能，免持武器即可直接測試施放：

| 代碼（`<skill>`） | 遊戲內顯示名稱 | 所屬武器 | 施放段數 |
| :--- | :--- | :--- | :--- |
| `absolute_zero` | 絕對零度 | 絕對零度古卷（`absolute_zero_scroll`） | 滿蓄力（第 3 招） |
| `abyss_maw` | 深淵之口 | 深淵顎骨（`abyss_jaw`） | 輕按（第 1 招） |
| `afterecho` | 殘響 | 殘響杖（`afterecho_staff`） | 輕按（第 1 招） |
| `all_things` | 萬象 | 萬象法典（`omni_codex`） | 滿蓄力（第 3 招） |
| `all_winds` | 萬風 | 萬風權杖（`allwinds_scepter`） | 滿蓄力（第 3 招） |
| `annihilation` | 湮滅 | 蝕星杖（`eclipse_star_staff`） | 輕按（第 1 招） |
| `antimatter_orb` | 反物質球 | 終焉古卷（`finality_scroll`） | 中蓄力（第 2 招） |
| `aurora_refraction` | 極光折射 | 凜冬法典（`deepwinter_codex`） | 輕按（第 1 招） |
| `ball_lightning` | 球狀閃電 | 天磁弩砲（`lodestone_ballista`） | 滿蓄力（第 3 招） |
| `blast_rune` | 爆炎符文 | 焚天古卷（`skyburn_scroll`） | 輕按（第 1 招） |
| `blizzard` | 凜冬暴雪 | 凜冬法典（`deepwinter_codex`） | 滿蓄力（第 3 招） |
| `boulder_spear` | 磐石矛 | 磐石投矛（`boulder_javelin`） | 輕按（第 1 招） |
| `chain_lightning` | 連鎖閃電 | 雷貂之杖（`thunder_marten_staff`） | 輕按（第 1 招） |
| `cold_breath` | 寒息 | 雪嵐號角（`snowgale_horn`） | 中蓄力（第 2 招） |
| `crimson_slash` | 緋焰斬 | 火龍捲法典（`fire_tornado_codex`） | 輕按（第 1 招） |
| `crystal_arrow` | 岩晶矢 | 岩晶魔弓（`rockcrystal_bow`） | 中蓄力（第 2 招） |
| `darkflame` | 冥火 | 冥火魔刃（`darkflame_blade`） | 輕按（第 1 招） |
| `downdraft` | 蒼穹墜流 | 火龍捲法典（`fire_tornado_codex`） | 中蓄力（第 2 招） |
| `dragon_breath` | 龍息 | 冥火魔刃（`darkflame_blade`） | 滿蓄力（第 3 招） |
| `echo_shot` | 回音彈 | 回音風鈴（`echo_chime`） | 輕按（第 1 招） |
| `eclipse_star` | 蝕星 | 蝕星杖（`eclipse_star_staff`） | 中蓄力（第 2 招） |
| `ember_bolt` | 餘燼彈 | 餘燼短杖（`ember_wand`） | 輕按（第 1 招） |
| `eruption` | 火山噴發 | 火山權杖（`volcano_scepter`） | 滿蓄力（第 3 招） |
| `falcon` | 風隼 | 翔隼之杖（`falcon_staff`） | 中蓄力（第 2 招） |
| `finality` | 終焉洪流 | 終焉古卷（`finality_scroll`） | 滿蓄力（第 3 招） |
| `fire_tornado` | 火龍捲 | 火龍捲法典（`fire_tornado_codex`） | 滿蓄力（第 3 招） |
| `fire_volley` | 連珠火彈 | 燎羽魔弓（`firefeather_bow`） | 輕按（第 1 招） |
| `firebird` | 火飛鳥 | 燼羽杖（`cinderwing_staff`） | 中蓄力（第 2 招） |
| `firefeather_arrow` | 燎羽箭 | 燎羽魔弓（`firefeather_bow`） | 中蓄力（第 2 招） |
| `fissure` | 地裂 | 山崩戰錘（`landslide_hammer`） | 中蓄力（第 2 招） |
| `flame_burst` | 炎爆彈 | 霜燄雙生杖（`frostflame_twin_staff`） | 中蓄力（第 2 招） |
| `forked_lightning` | 叉雷 | 叉雷杖（`forked_lightning_staff`） | 輕按（第 1 招） |
| `fossil_fang` | 化石之牙 | 投石傀儡杖（`golem_staff`） | 輕按（第 1 招） |
| `frost_shard` | 霜晶錐 | 霜晶短杖（`frostshard_wand`） | 輕按（第 1 招） |
| `frostfall` | 霜降 | 絕對零度古卷（`absolute_zero_scroll`） | 中蓄力（第 2 招） |
| `frostflame_twins` | 霜燄雙生 | 霜燄雙生杖（`frostflame_twin_staff`） | 輕按（第 1 招） |
| `frostguard_ring` | 霜衛晶環 | 霜燄雙生杖（`frostflame_twin_staff`） | 滿蓄力（第 3 招） |
| `gale_blade` | 疾風刃 | 疾風短杖（`gale_wand`） | 輕按（第 1 招） |
| `gale_cannon` | 轟風砲 | 颶風魔弓（`hurricane_bow`） | 中蓄力（第 2 招） |
| `gaze` | 凝視 | 萬象法典（`omni_codex`） | 輕按（第 1 招） |
| `giant_fist` | 巨人之拳 | 投石傀儡杖（`golem_staff`） | 滿蓄力（第 3 招） |
| `glacier_lance` | 冰川槍 | 超導長槍（`superconductor_lance`） | 中蓄力（第 2 招） |
| `gravel_rain` | 礫雨 | 岩晶魔弓（`rockcrystal_bow`） | 輕按（第 1 招） |
| `gravity_well` | 重力場 | 星隕重力儀（`gravity_device`） | 滿蓄力（第 3 招） |
| `hawkeye_shot` | 鷹眼風彈 | 雪嵐號角（`snowgale_horn`） | 輕按（第 1 招） |
| `headwind` | 逆風 | 回音風鈴（`echo_chime`） | 中蓄力（第 2 招） |
| `heavens_wrath` | 天罰 | 天罰古卷（`heavens_wrath_scroll`） | 滿蓄力（第 3 招） |
| `ice_prison` | 冰牢 | 凜冬法典（`deepwinter_codex`） | 中蓄力（第 2 招） |
| `ice_scatter` | 碎冰散射 | 冰牙魔弓（`icefang_bow`） | 輕按（第 1 招） |
| `icebreaker` | 裂冰彈 | 霜翼杖（`frostwing_staff`） | 輕按（第 1 招） |
| `icefang_arrow` | 冰牙箭 | 冰牙魔弓（`icefang_bow`） | 中蓄力（第 2 招） |
| `iceflower_slash` | 冰華斬 | 絕對零度古卷（`absolute_zero_scroll`） | 輕按（第 1 招） |
| `judgment_lance` | 審判雷槍 | 超導長槍（`superconductor_lance`） | 滿蓄力（第 3 招） |
| `landslide` | 山崩 | 山崩戰錘（`landslide_hammer`） | 輕按（第 1 招） |
| `lava_pool` | 熔岩池 | 火山權杖（`volcano_scepter`） | 輕按（第 1 招） |
| `leyline_tremor` | 地脈震波 | 星隕重力儀（`gravity_device`） | 輕按（第 1 招） |
| `lightning_needle` | 引雷針 | 雷貂之杖（`thunder_marten_staff`） | 中蓄力（第 2 招） |
| `lodestone_shot` | 天磁轟擊 | 天磁弩砲（`lodestone_ballista`） | 中蓄力（第 2 招） |
| `meteor` | 隕火 | 燼羽杖（`cinderwing_staff`） | 滿蓄力（第 3 招） |
| `meteor_flail` | 流星錘 | 天磁弩砲（`lodestone_ballista`） | 輕按（第 1 招） |
| `mountainfall` | 山嶽 | 山嶽古卷（`mountain_scroll`） | 滿蓄力（第 3 招） |
| `nihil_arrow` | 虛無箭 | 冥火魔刃（`darkflame_blade`） | 中蓄力（第 2 招） |
| `obsidian_prism` | 黑曜稜柱 | 星隕重力儀（`gravity_device`） | 中蓄力（第 2 招） |
| `overload` | 過載 | 雷弦魔弓（`thunderstring_bow`） | 輕按（第 1 招） |
| `pebble_shot` | 礫石彈 | 礫石短杖（`pebble_wand`） | 輕按（第 1 招） |
| `quicksand` | 流沙 | 山嶽古卷（`mountain_scroll`） | 中蓄力（第 2 招） |
| `rift` | 裂隙 | 終焉古卷（`finality_scroll`） | 輕按（第 1 招） |
| `rolling_boulder` | 滾岩 | 火山權杖（`volcano_scepter`） | 中蓄力（第 2 招） |
| `scorch_brand` | 灼痕烙印 | 燼羽杖（`cinderwing_staff`） | 輕按（第 1 招） |
| `serpent_lash` | 炎蛇鞭掃 | 炎蛇鞭（`flame_serpent_whip`） | 輕按（第 1 招） |
| `shade_bolt` | 幽影彈 | 幽影短杖（`shade_wand`） | 輕按（第 1 招） |
| `singularity` | 奇點 | 蝕星杖（`eclipse_star_staff`） | 滿蓄力（第 3 招） |
| `skyburn_sun` | 焚天烈日 | 焚天古卷（`skyburn_scroll`） | 滿蓄力（第 3 招） |
| `snow_owl` | 雪鴞 | 霜翼杖（`frostwing_staff`） | 中蓄力（第 2 招） |
| `snowflake_blade` | 雪花刃 | 雪花輪刃（`snowflake_chakram`） | 輕按（第 1 招） |
| `snowgale` | 雪嵐 | 雪嵐號角（`snowgale_horn`） | 滿蓄力（第 3 招） |
| `stalagmite_rune` | 石筍符文 | 山嶽古卷（`mountain_scroll`） | 輕按（第 1 招） |
| `stardust` | 星屑 | 星界羅盤（`astral_compass`） | 輕按（第 1 招） |
| `starfall` | 墜星 | 星界羅盤（`astral_compass`） | 中蓄力（第 2 招） |
| `static_arc` | 靜電弧 | 靜電短杖（`static_wand`） | 輕按（第 1 招） |
| `static_net` | 靜電網 | 雷嵐法典（`thundergale_codex`） | 中蓄力（第 2 招） |
| `stone_golem` | 投石傀儡 | 投石傀儡杖（`golem_staff`） | 中蓄力（第 2 招） |
| `storm_cloud` | 積雲 | 天罰古卷（`heavens_wrath_scroll`） | 中蓄力（第 2 招） |
| `storm_eye` | 風暴之眼 | 翔隼之杖（`falcon_staff`） | 滿蓄力（第 3 招） |
| `superconductor` | 超導 | 超導長槍（`superconductor_lance`） | 輕按（第 1 招） |
| `sylph_feathers` | 風精之羽 | 翔隼之杖（`falcon_staff`） | 輕按（第 1 招） |
| `thousand_blades` | 千刃 | 千刃風扇（`thousand_blade_fan`） | 輕按（第 1 招） |
| `three_embers` | 三燼環繞 | 萬象法典（`omni_codex`） | 中蓄力（第 2 招） |
| `thunder_arrow` | 雷矢 | 雷弦魔弓（`thunderstring_bow`） | 中蓄力（第 2 招） |
| `thunder_marten` | 雷貂 | 雷貂之杖（`thunder_marten_staff`） | 滿蓄力（第 3 招） |
| `thunderbolt` | 落雷 | 天罰古卷（`heavens_wrath_scroll`） | 輕按（第 1 招） |
| `thunderclap` | 雷鳴 | 霆光魔刃（`thunderflash_blade`） | 中蓄力（第 2 招） |
| `thunderflash` | 霆光刺 | 霆光魔刃（`thunderflash_blade`） | 輕按（第 1 招） |
| `thundergale` | 雷嵐 | 雷嵐法典（`thundergale_codex`） | 滿蓄力（第 3 招） |
| `triple_gale` | 三連風矢 | 颶風魔弓（`hurricane_bow`） | 輕按（第 1 招） |
| `umbral_sigil` | 蝕影咒印 | 深淵顎骨（`abyss_jaw`） | 中蓄力（第 2 招） |
| `whirlwind` | 旋風 | 萬風權杖（`allwinds_scepter`） | 中蓄力（第 2 招） |
| `wildfire_wave` | 燎原火浪 | 焚天古卷（`skyburn_scroll`） | 中蓄力（第 2 招） |
| `windcutter` | 風切 | 萬風權杖（`allwinds_scepter`） | 輕按（第 1 招） |
| `windsong` | 風語音刃 | 雷嵐法典（`thundergale_codex`） | 輕按（第 1 招） |

## 魔力水晶屬性組合（`/magic orb <elements>`） {#orbs}

共 **63 種** 單屬性與複合屬性組合（另可用 `all` 取得全屬性水晶；詳細機制請見 [**魔力水晶**](/items/mana-orb)）：

| 代碼（`<elements>`） | 遊戲內顯示名稱 | 包含屬性 |
| :--- | :--- | :--- |
| `earth` | 土石魔力水晶 | 土石 |
| `earth_void` | 星隕魔力水晶 | 土石、虛空 |
| `fire` | 火焰魔力水晶 | 火焰 |
| `fire_earth` | 熔岩魔力水晶 | 火焰、土石 |
| `fire_earth_void` | 三相魔力水晶 | 火焰、土石、虛空 |
| `fire_ice` | 霜燄魔力水晶 | 火焰、冰凍 |
| `fire_ice_earth` | 三相魔力水晶 | 火焰、冰凍、土石 |
| `fire_ice_earth_void` | 四象魔力水晶 | 火焰、冰凍、土石、虛空 |
| `fire_ice_storm` | 三相魔力水晶 | 火焰、冰凍、風暴 |
| `fire_ice_storm_earth` | 四象魔力水晶 | 火焰、冰凍、風暴、土石 |
| `fire_ice_storm_earth_void` | 五曜魔力水晶 | 火焰、冰凍、風暴、土石、虛空 |
| `fire_ice_storm_thunder` | 四象魔力水晶 | 火焰、冰凍、風暴、雷暴 |
| `fire_ice_storm_thunder_earth` | 五曜魔力水晶 | 火焰、冰凍、風暴、雷暴、土石 |
| `fire_ice_storm_thunder_earth_void` | 全能魔力水晶 | 火焰、冰凍、風暴、雷暴、土石、虛空 |
| `fire_ice_storm_thunder_void` | 五曜魔力水晶 | 火焰、冰凍、風暴、雷暴、虛空 |
| `fire_ice_storm_void` | 四象魔力水晶 | 火焰、冰凍、風暴、虛空 |
| `fire_ice_thunder` | 三相魔力水晶 | 火焰、冰凍、雷暴 |
| `fire_ice_thunder_earth` | 四象魔力水晶 | 火焰、冰凍、雷暴、土石 |
| `fire_ice_thunder_earth_void` | 五曜魔力水晶 | 火焰、冰凍、雷暴、土石、虛空 |
| `fire_ice_thunder_void` | 四象魔力水晶 | 火焰、冰凍、雷暴、虛空 |
| `fire_ice_void` | 三相魔力水晶 | 火焰、冰凍、虛空 |
| `fire_storm` | 燎風魔力水晶 | 火焰、風暴 |
| `fire_storm_earth` | 三相魔力水晶 | 火焰、風暴、土石 |
| `fire_storm_earth_void` | 四象魔力水晶 | 火焰、風暴、土石、虛空 |
| `fire_storm_thunder` | 三相魔力水晶 | 火焰、風暴、雷暴 |
| `fire_storm_thunder_earth` | 四象魔力水晶 | 火焰、風暴、雷暴、土石 |
| `fire_storm_thunder_earth_void` | 五曜魔力水晶 | 火焰、風暴、雷暴、土石、虛空 |
| `fire_storm_thunder_void` | 四象魔力水晶 | 火焰、風暴、雷暴、虛空 |
| `fire_storm_void` | 三相魔力水晶 | 火焰、風暴、虛空 |
| `fire_thunder` | 熾雷魔力水晶 | 火焰、雷暴 |
| `fire_thunder_earth` | 三相魔力水晶 | 火焰、雷暴、土石 |
| `fire_thunder_earth_void` | 四象魔力水晶 | 火焰、雷暴、土石、虛空 |
| `fire_thunder_void` | 三相魔力水晶 | 火焰、雷暴、虛空 |
| `fire_void` | 冥火魔力水晶 | 火焰、虛空 |
| `ice` | 冰凍魔力水晶 | 冰凍 |
| `ice_earth` | 凍土魔力水晶 | 冰凍、土石 |
| `ice_earth_void` | 三相魔力水晶 | 冰凍、土石、虛空 |
| `ice_storm` | 雪嵐魔力水晶 | 冰凍、風暴 |
| `ice_storm_earth` | 三相魔力水晶 | 冰凍、風暴、土石 |
| `ice_storm_earth_void` | 四象魔力水晶 | 冰凍、風暴、土石、虛空 |
| `ice_storm_thunder` | 三相魔力水晶 | 冰凍、風暴、雷暴 |
| `ice_storm_thunder_earth` | 四象魔力水晶 | 冰凍、風暴、雷暴、土石 |
| `ice_storm_thunder_earth_void` | 五曜魔力水晶 | 冰凍、風暴、雷暴、土石、虛空 |
| `ice_storm_thunder_void` | 四象魔力水晶 | 冰凍、風暴、雷暴、虛空 |
| `ice_storm_void` | 三相魔力水晶 | 冰凍、風暴、虛空 |
| `ice_thunder` | 霜雷魔力水晶 | 冰凍、雷暴 |
| `ice_thunder_earth` | 三相魔力水晶 | 冰凍、雷暴、土石 |
| `ice_thunder_earth_void` | 四象魔力水晶 | 冰凍、雷暴、土石、虛空 |
| `ice_thunder_void` | 三相魔力水晶 | 冰凍、雷暴、虛空 |
| `ice_void` | 寒淵魔力水晶 | 冰凍、虛空 |
| `storm` | 風暴魔力水晶 | 風暴 |
| `storm_earth` | 砂塵魔力水晶 | 風暴、土石 |
| `storm_earth_void` | 三相魔力水晶 | 風暴、土石、虛空 |
| `storm_thunder` | 雷嵐魔力水晶 | 風暴、雷暴 |
| `storm_thunder_earth` | 三相魔力水晶 | 風暴、雷暴、土石 |
| `storm_thunder_earth_void` | 四象魔力水晶 | 風暴、雷暴、土石、虛空 |
| `storm_thunder_void` | 三相魔力水晶 | 風暴、雷暴、虛空 |
| `storm_void` | 幽嵐魔力水晶 | 風暴、虛空 |
| `thunder` | 雷暴魔力水晶 | 雷暴 |
| `thunder_earth` | 磁石魔力水晶 | 雷暴、土石 |
| `thunder_earth_void` | 三相魔力水晶 | 雷暴、土石、虛空 |
| `thunder_void` | 冥雷魔力水晶 | 雷暴、虛空 |
| `void` | 虛空魔力水晶 | 虛空 |
