# 龍蛋孵化機

<div class="mc-item-overview">
<div class="mc-item-intro">

龍蛋孵化機是用來孵化專屬跟隨寵物 [**貓龍**](/creatures/nekodragon) 的方塊裝置。伺服器內**直接放置原版龍蛋不會孵化**，必須透過龍蛋孵化機放置於符合條件的領地並等待孵化完成。

<div class="mc-block-showcase-group">
  <figure class="mc-block-showcase">
    <img :src="withBase('/textures/block/custom/nekodragon_incubator.png')" width="64" height="64" alt="龍蛋孵化機" style="width:64px;height:64px" />
    <figcaption>龍蛋孵化機</figcaption>
  </figure>
  <figure class="mc-block-showcase">
    <img :src="withBase('/textures/block/dragon_egg.png')" width="64" height="64" alt="龍蛋" style="width:64px;height:64px" />
    <figcaption>龍蛋（原版）</figcaption>
  </figure>
  <figure class="mc-block-showcase">
    <img :src="withBase('/textures/item/custom/nekodragon/egg_shell.png')" width="64" height="64" alt="龍蛋殼" style="width:64px;height:64px" />
    <figcaption>龍蛋殼（孵化後掉落）</figcaption>
  </figure>
</div>

</div>
<div class="mc-item-infobox">

| 項目 | 資料 |
| :--- | :--- |
| 類型 | 自訂功能方塊 |
| 稀有度 | 史詩 |
| 可堆疊數量 | 1（不可堆疊） |
| 是否可以挖（敲）掉 | 可以（挖掉進度歸零） |
| 正常遊玩是否可以獲得 | 可以（工作台合成） |

</div>
</div>

## 獲取方式

- 於工作台依序合成：**四角放附魔金蘋果、四邊放終界水晶，正中間放龍蛋**（龍蛋取得方式詳見下方 [**龍蛋獲取方法**](#龍蛋獲取方法)）。

<CatRealmCraftingRecipe
  :slots="[
    { icon: '/textures/item/enchanted_golden_apple.png', name: '附魔金蘋果' },
    { icon: '/textures/item/end_crystal.png', name: '終界水晶' },
    { icon: '/textures/item/enchanted_golden_apple.png', name: '附魔金蘋果' },
    { icon: '/textures/item/end_crystal.png', name: '終界水晶' },
    { icon: '/textures/block/dragon_egg.png', name: '龍蛋' },
    { icon: '/textures/item/end_crystal.png', name: '終界水晶' },
    { icon: '/textures/item/enchanted_golden_apple.png', name: '附魔金蘋果' },
    { icon: '/textures/item/end_crystal.png', name: '終界水晶' },
    { icon: '/textures/item/enchanted_golden_apple.png', name: '附魔金蘋果' }
  ]"
  :output="{ icon: '/textures/block/custom/nekodragon_incubator.png', name: '龍蛋孵化機' }"
/>

## 使用方法

1. **領地權限**：將龍蛋孵化機放置在具備「**建造方塊**」權限的領地上（見 [**領地設定**](/mechanics/land/config)）。
2. **區塊載入計時**：孵化時間為 **20 分鐘**，僅在該區塊有載入時才會計時；**看著孵化機即可顯示剩餘時間**。
3. **孵化完成**：時間一到會孵出一隻坐著的 **小貓龍**（幼態，0 份成長餐），同時掉出記著該隻貓龍的 **龍蛋殼**。
4. **合成龍哨子**：將掉落的 **龍蛋殼** 放入工作台，即可合成綁定該隻貓龍的 [**龍哨子**](/items/nekodragon-whistle)。

### 放置保護與例外處理

- **挖掉歸零**：挖掘會掉回龍蛋孵化機本身，但**孵化進度會歸零**。
- **方塊保護**：**活塞推不動**、**爆炸炸不掉**。
- **生成受阻**：若貓龍生成被擋下而無法孵出，會自動**退回最後 1 分鐘**再重新嘗試。

> [!TIP] 龍蛋殼掉落保護
> 掉落的**龍蛋殼**不會自然消失且免疫爆炸、火焰與岩漿，但**落入虛空會永久消失**；完整特性詳見 [**龍哨子・物品特性與掉落保護**](/items/nekodragon-whistle#其他)。

## 其他

### 龍蛋獲取方法

貓域三個維度皆為虛空，無法用終界之眼尋找自然生成的要塞與終界主島，須改透過領地與 [**迷你終界主島**](/mechanics/land/special-islands) 取得：

1. **抽到含終界傳送門的領地**：於領地選單生成隨機空島，抽到主世界結構「**要塞**」（總機率 **`4.49%`**，詳見 [**領地抽選機率**](/mechanics/land/odds)；大型結構僅切入部分，須含終界傳送門）。
2. **換取迷你終界主島**：由**領地擁有者**啟動並親自踏進該自有主世界領地的終界傳送門，選擇花費 **1,000 貓幣** 建立一座 [**迷你終界主島**](/mechanics/land/special-islands)（無開啟指令，每塊領地限換一次）。
3. **擊敗迷你終界龍**：每座迷你終界主島**首次**打倒島上的**迷你終界龍**（血量 **200**，體型、距離與速度皆為原版一半；先打破黑曜石柱頂的終界水晶避免補血，僅打頭與脖子吃全額傷害，停在台座時會彈箭），中央台座頂端會出現 **1 顆龍蛋**並給予 **12,000 經驗**（之後再召喚擊敗不再掉落龍蛋）。

> [!NOTE] 龍蛋補充說明
> - 直接放置原版龍蛋**不會孵化**，須用於上方配方合成龍蛋孵化機。
> - 於一般領地使用創造模式生怪蛋召喚的迷你終界龍，打倒後**不會**掉落龍蛋、經驗或進度。

### 孵化屬性色系機率

物品說明標示各屬性孵化機率為**火焰、冰凍、風暴、雷暴、土石合計 95%**（各 **19%**）、**虛空 5%**；遇見各屬性貓龍即可解鎖 [**生物圖鑑**](/guide/creature) 對應條目。六種色系的招式、大絕與生怪蛋外觀請參閱 [**貓龍・六種屬性招式與大絕一覽**](/creatures/nekodragon#六種屬性招式與大絕一覽)。

## 物品 ID

<div class="mc-data-table">

| 物品 | 物品 ID |
| :--- | :--- |
| <img :src="withBase('/textures/block/custom/nekodragon_incubator.png')" width="24" alt="龍蛋孵化機" /> **龍蛋孵化機** | `nekodragon_incubator` |

</div>

---

相關頁面：[**貓龍**](/creatures/nekodragon)｜[**龍哨子**](/items/nekodragon-whistle)｜[**貓龍成長餐**](/items/nekodragon-feed)｜[**生物圖鑑**](/guide/creature)｜[**特殊空島**](/mechanics/land/special-islands)｜[**領地設定**](/mechanics/land/config)

<script setup>
import { withBase } from 'vitepress'
</script>
