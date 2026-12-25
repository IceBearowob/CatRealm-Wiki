# 競標

由主選單「更多」中的 <img :src="withBase('/textures/item/menu/root/shop.png')" width="18" alt="商店" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **商店** 左側進入 **競標**，即可瀏覽當輪開放中的競標品與後續四輪預告並進行暗標出價。

## 競標介面

清單第 1 列為目前開放中的該輪競標品（若尚未開新輪則顯示上一輪的得標結果），下方 4 列依序為之後四輪的預告；**錯過的品項原則上不會再出現**：

<CatRealmStaticGui preset="auction" />

## 競標規則

- 每週一輪，固定於 **每週日 20:30** 截標並開標，同一時刻開啟下一輪；每輪開始時與截止前 **10 分鐘**皆會全服廣播該輪有哪些物品。
- 每輪有 **1～9 件**物品，各自設有得標名額與底價；**第 1、2 件以 <img :src="withBase('/textures/emoji/diamond.png')" width="16" alt="鑽石" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> 鑽石出價**，其餘以 <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **貓幣**出價。
- 看不到別人出價多少，只看得到目前已出價人數與名額。出價當下即先扣除金額；可再加價（僅補扣差額），但**不能撤回或改低**，且不得低於底價。
- 使用鑽石出價時，會依序從背包、副手，以及直接放在背包內的界伏盒／束口袋扣除（僅計算原版鑽石，不足時自動拆解鑽石方塊找零；在部分模式的場地內不可用鑽石出價）。
- 截止時每一件依出價金額由高到低錄取對應名額（同額時先出到該金額者排在前面），得標者依自身出價付款。結果不會全服廣播，也不公開各人出價
- **得標物品**與**未得標的全額退款**皆寄送至 **[信件](/mechanics/mail)**（鑽石退款會換算成鑽石方塊加零頭，數量過多時會分成多封寄出）。

## 名額與底價

一般家具每件提供 **10 個**得標名額，劍座類則是每件 **2 個**。其中霜誓・天穹、焚天・獄心、噬淵・魂顎三座劍座上的劍會浮空旋轉，右鍵（冒險模式亦可）會翻一圈砸在台上。

底價依家具佔地格數計算，每格為 **64 顆** <img :src="withBase('/textures/emoji/diamond.png')" width="16" alt="鑽石" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> 鑽石或 **100** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> 貓幣。

## 家具擺放與拆除規則

- 家具只有模型、沒有碰撞；對**方塊頂面右鍵**會擺在上一格並面向自己（共 **8 個方向**），擺不下時動作列提示「這裡放不下」。
- 僅**生存或創造模式**可擺放與拆除：領地內擺放須「**建造方塊**」權限、拆除他人家具須「**破壞方塊**」權限（自己擺的隨時可拆），領地外皆可。
- **0.25 秒內連按兩下左鍵**即可拆下並掉落原物。
- 腳下空了會往下掉，被方塊擠入會彈回物品；**區塊被重置（例如場地收掉、領地清空）時會直接消失、不會歸還**。

> [!NOTE]
> 過往與已排程各輪的家具品項、名額與底價明細請前往 **[歷史競標紀錄](/tools/auction-history)** 查閱。

<script setup>
import { withBase } from 'vitepress'
</script>
