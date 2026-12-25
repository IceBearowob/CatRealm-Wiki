# 信標

點擊主選單第三排的 <img :src="withBase('/textures/item/menu/root/beacon.png')" width="18" alt="信標" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **信標**，可開啟個人信標清單，用來儲存座標記號並於日後快速傳送或追蹤位置。

> [!NOTE]
> 此系統為玩家個人的位置傳送與追蹤記號功能，**並非** Minecraft 原版的烽火台方塊。

## 信標介面

<CatRealmStaticGui preset="beacon" />

## 新增與管理信標

在信標清單點擊「**將當前位置加入信標**」，即可將當下站立的位置存成信標。信標名稱**不可包含空格**、上限 **60 字**，且不可與自己既有的信標名稱重複。點擊清單中的任一信標，即可選擇**傳送到此信標**、**修改信標名稱**、**修改信標圖示**、**修改信標備註**、**開始／結束追蹤信標**或**移除信標**。

選擇「**修改信標圖示**」時會開啟新的圖示選擇介面（不再隨機更換）：物品依創造模式分類排列，點進分類後可使用上頁、下頁瀏覽，並提供「家具」、「玩偶」、「魔法」、「海鮮」與「賽季武器」等貓域特殊物品分類。

## 容量與擴充

每位玩家預設擁有 **2 格**信標容量。若需更多欄位，可在信標清單中點擊超出目前容量的格子購買擴充，每格需 **100** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **貓幣**，上限最多 **1,000 格**。此外，新手衝刺 **[簽到](/mechanics/sign)** 的前 10 格中另包含共 **3 格**信標容量獎勵。

## 傳送、追蹤與限制

開始傳送至信標會倒數 **5 秒**；系統**不會檢查目的地是否安全**，請自行確認落點環境。追蹤功能方面，同時最多可追蹤 **20 個**信標；當你與正在追蹤的信標位於**同一塊領地**內時，畫面上會顯示該信標的名稱與距離。

### 領地權限與場地限制

新增信標時，須於所在領地擁有「**設置傳送點**」權限（見 **[領地設定](/mechanics/land/config)**），且無法於副本場地內新增。傳送至信標時，則須於目的地領地擁有「**傳送到此處**」權限；若正在參加副本，或目的地位於副本場地內，皆無法傳送。

## 死亡位置自動紀錄

<img :src="withBase('/textures/item/menu/beacon/death.png')" width="22" alt="死亡信標" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> 當 **[輔助](/mechanics/buff)** 選單中的「**紀錄死亡位置**」為開啟狀態時（預設開啟），玩家死亡後系統會自動儲存一個以「`💀:x/y/z`」命名的死亡位置信標。若遇到信標容量已滿、位於模式場地內，或於該領地沒有「**設置傳送點**」權限時，將無法記錄並會收到系統提示。

<script setup>
import { withBase } from 'vitepress'
</script>
