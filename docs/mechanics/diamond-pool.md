# 鑽泉

點擊主選單「更多」第二排的 <img :src="withBase('/textures/item/menu/root/diamond_pool.png')" width="18" alt="鑽泉" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **鑽泉**，即可開啟全服共用的鑽石交易池，將 <img :src="withBase('/textures/emoji/diamond.png')" width="16" alt="鑽石" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> 鑽石賣入換取 <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **貓幣**，或以貓幣買入鑽石／<img :src="withBase('/textures/emoji/diamond_block.png')" width="16" alt="鑽石方塊" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> 鑽石方塊。

## 鑽泉介面

<CatRealmDiamondPoolGui />

## 交易規則與定價機制

- **動態庫存定價**：鑽泉的價格隨池內現有庫存變動（有人賣出時價格下跌、有人買入時價格上漲）。單次買賣的數量越多，平均每顆越不划算；越接近被買空或賣空時價格變化越快，但**不會歸零**。
- **3% 手續費**：每筆交易固定收取 **3%** 手續費（賣出時扣在鑽石上、買入時加在貓幣上），選單顯示的價格皆已計入。
- **報價確認與防搶單**：點選「賣出鑽石」、「買入鑽石」或「買入鑽石方塊」並輸入數量後，系統會先顯示實際價格，確定了才會成交；若有人搶先成交導致價格變差，系統會再次詢問確認。
- **鑽石扣除來源**：賣出時會從背包與副手扣除，放在背包內的界伏盒與束口袋裡也算；鑽石不夠時會自動拆解鑽石方塊並將多餘的鑽石還你，**僅接受原版鑽石**。
- **最低門檻與溢出掉落**：賣出數量太少導致換不到 **1 貓幣**時，系統會提示至少須賣出幾顆；買入時若背包放不下，多出的物品會掉落於腳下。
- **冷卻與紀錄**：每筆交易完成後須等待 **3 秒**才能再次交易；可於鑽泉內查看你最近 **200 筆**交易紀錄。
- **暫時背包限制**：在換上暫時背包的模式裡（例如 **[日本麻將](/mechanics/mode/japanese-mahjong)**），無法買賣鑽泉。

<script setup>
import { withBase } from 'vitepress'
</script>
