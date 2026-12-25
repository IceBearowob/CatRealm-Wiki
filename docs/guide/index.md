# 貓域圖鑑

歡迎來到貓域伺服器的**圖鑑系統**！本系統收錄伺服器中所有的自訂生物、素材、食譜、附魔突破、裝備、裝飾與空島世界。

將滑鼠懸浮在選單上的各個圖鑑圖示上方可查看名稱，**點擊項目可進入對應的子圖鑑頁面**：

<CatRealmStaticGui preset="field-guide-menu" />

---

## 圖鑑分類導覽

伺服器圖鑑共包含 **7 大核心分類**（合計 **1,048 種**條目）：

| 圖示 | 分類名稱 | 條目數 | 內容說明 |
| :---: | :--- | :---: | :--- |
| <img :src="withBase('/textures/item/menu/field_guide/creature.png')" width="24" alt="生物圖鑑" style="image-rendering:pixelated;display:inline" /> | **[生物圖鑑](./creature.md)** | 285 | 記錄伺服器內所有原版生物、迷宮奇幻生物、貓龍與悠閒釣魚海洋生物 |
| <img :src="withBase('/textures/item/menu/field_guide/material.png')" width="24" alt="素材圖鑑" style="image-rendering:pixelated;display:inline" /> | **[素材圖鑑](./material.md)** | 154 | 記錄伺服器內所有原物料、礦物、鍛造模板與自訂工具 |
| <img :src="withBase('/textures/item/menu/field_guide/recipe.png')" width="24" alt="食譜圖鑑" style="image-rendering:pixelated;display:inline" /> | **[食譜圖鑑](./recipe.md)** | 188 | 記錄伺服器內所有原版食物、飲品與烤海洋生物料理 |
| <img :src="withBase('/textures/item/menu/field_guide/enchant.png')" width="24" alt="突破圖鑑" style="image-rendering:pixelated;display:inline" /> | **[突破圖鑑](./enchant.md)** | 46 | 與突破系統相關的圖鑑，包含附魔突破台、裝備精煉板與附魔石 |
| <img :src="withBase('/textures/item/menu/field_guide/accessory.png')" width="24" alt="裝備圖鑑" style="image-rendering:pixelated;display:inline" /> | **[裝備圖鑑](./accessory.md)** | 180 | 記錄伺服器內所有原版裝備、貓幣抽獎造型與魔法武器 |
| <img :src="withBase('/textures/item/menu/field_guide/plush.png')" width="24" alt="裝飾圖鑑" style="image-rendering:pixelated;display:inline" /> | **[裝飾圖鑑](./plush.md)** | 137 | 記錄伺服器內所有鑽石抽獎玩偶、小遊戲場限定帽與迷宮遠征遺物擺飾 |
| <img :src="withBase('/textures/item/menu/field_guide/island.png')" width="24" alt="空島圖鑑" style="image-rendering:pixelated;display:inline" /> | **[空島圖鑑](./island.md)** | 58 | 記錄伺服器內所有主世界、地獄與終界的生態域空島及魔力空島 |

## 解鎖與介面規則

### 解鎖判定

不同分類的圖鑑各自有不同的解鎖方式，但處於旁觀模式時拿到物品或踏上領地皆不會觸發解鎖。

| 分類 | 解鎖條件 |
| :--- | :--- |
| **生物** | 出現在附近且畫面載入即解鎖（迷宮奇幻生物的一般與異色外觀分開記錄）。 |
| **素材／裝備／裝飾** | 首次取得原版物品本體進入背包即解鎖（含創造模式，但**造型自訂物品不會解鎖其原版底材**；迷宮遺物與魔法武器須**成功帶回家**才算，先前帶回家的魔法武器放進背包即可解鎖）。 |
| **食譜** | 吃下或喝下即可解鎖（**蛋糕須放在地上吃**）。 |
| **空島** | 站在任何領地地面依腳下生態域解鎖（別人的領地也算；一格空島為平原，魔力空島踏上即解鎖）。 |

### 介面與進度

未解鎖的條目會以黑輪廓「`？？？`」顯示（非原版條目在未解鎖時即會顯示用途或取得方式），解鎖時則會在動作欄顯示提示並播放音效。單一分類全部解鎖後會換成金色裱框，所有分類皆完成後還會更換主選單的圖鑑圖示；**進度百分比採無條件捨去，全部解鎖才顯示 `100%`**。

<script setup>
import { withBase } from 'vitepress'
</script>
