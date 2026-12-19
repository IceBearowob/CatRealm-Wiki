# 競標

由主選單「更多」中的 <img :src="withBase('/textures/item/menu/root/shop.png')" width="18" alt="商店" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **商店** 左側進入 **競標**，即可瀏覽當輪開放中的競標品與後續四輪預告並進行暗標出價。

## 競標介面

清單第 1 列為目前開放中的該輪競標品（若尚未開新輪則顯示上一輪的得標結果），下方 4 列依序為之後四輪的預告；**錯過的品項原則上不會再出現**：

<CatRealmAuctionGui />

> [!NOTE]
> 上方清單資料已保留結標價格與出價人數欄位，後續可搭配獨立的歷史競標紀錄小工具查閱過往各輪明細。

## 競標規則

- **開標與廣播**：每週一輪，固定於 **每週日 20:30** 截標並開標，同一時刻開啟下一輪；每輪開始時與截止前 **10 分鐘**皆會全服廣播該輪有哪些物品。
- **品項與貨幣**：每輪有 **1～9 件**物品，各自設有得標名額與底價；**第 1、2 件以 <img :src="withBase('/textures/emoji/diamond.png')" width="16" alt="鑽石" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> 鑽石出價**，其餘以 <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **貓幣**出價。
- **暗標出價**：看不到別人出價多少，只看得到目前已出價人數與名額。出價當下即先扣除金額；可再加價（僅補扣差額），但**不能撤回或改低**，且不得低於底價。
- **鑽石扣除方式**：使用鑽石出價時，會依序從背包、副手，以及直接放在背包內的界伏盒／束口袋扣除（僅計算原版鑽石，不足時自動拆解鑽石方塊找零；在部分模式的場地內不可用鑽石出價）。
- **結算與退還**：截止時每一件依出價金額由高到低錄取對應名額（同額時先出到該金額者排在前面），得標者依自身出價付款。結果不會全服廣播，也不公開各人出價；**得標物品**與**未得標的全額退款**皆寄送至 **[信件](/mechanics/mail)**（鑽石退款會換算成鑽石方塊加零頭，數量過多時會分成多封寄出）。

## 已排程輪次與底價規格

- **得標名額**：一般家具每件 **10 個**，劍座類每件 **2 個**。
- **底價計算**：依家具佔地格數計算，每格 **64 顆** <img :src="withBase('/textures/emoji/diamond.png')" width="16" alt="鑽石" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> 鑽石或 **100** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> 貓幣。

| 截標日期（週日 20:30） | 主題 | 該輪家具內容 |
| :--- | :--- | :--- |
| **2026-12-06** | 海邊與霜誓・天穹 | 海洋魚缸、旗魚標本、船錨、浮標燈、釣具架、霜誓・天穹（劍座） |
| **2026-12-13** | 貓咪家居與焚天・獄心 | 貓草盆栽、貓掌燈、貓跳台、貓耳碗架、貓耳籃窩、焚天・獄心（劍座） |
| **2026-12-20** | 冬日聖誕與噬淵・魂顎 | 聖誕樹、紅磚壁爐、薑餅屋、聖誕雪橇、噬淵・魂顎（劍座） |
| **2026-12-27** | 海邊 | 海灘躺椅、船舵、瓶中船、貝殼燈、救生圈掛架 |
| **2027-01-03** | 模式紀念品 | 驚喜盒、訓練假人、獄顎頭骨、TNT RUN 三層台、扭蛋機 |
| **2027-01-10** | 模式紀念品 | — |

<script setup>
import { withBase } from 'vitepress'
</script>
