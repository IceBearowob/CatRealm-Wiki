# 商店

點擊主選單「更多」第二排的 <img :src="withBase('/textures/item/menu/root/shop.png')" width="18" alt="商店" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **商店**，會先進入模式選擇畫面，可選擇參與每週截標的 **[競標](/mechanics/shop/auction)**，或使用貓幣直接購買特殊道具的 **[零售](/mechanics/shop/retail)**。

## 商店模式介面

將滑鼠懸浮或手機點擊左右兩側卡片可查看說明，點擊即可進入對應子頁面：

<CatRealmShopGui view="select" />

## 商店類型一覽

| 類型 | 使用貨幣 | 商品內容 | 特色說明 |
| :--- | :--- | :--- | :--- |
| **[競標](/mechanics/shop/auction)** | <img :src="withBase('/textures/emoji/diamond.png')" width="16" alt="鑽石" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> 鑽石（前 2 件）<br><img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> 貓幣（其餘） | 每輪 **1～9 件**主題家具與限定武器座 | **每週日 20:30** 截標並開標；採暗標出價，錯過原則上不再復刻 |
| **[零售](/mechanics/shop/retail)** | <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> 貓幣 | **15 項**特殊道具與 **8 種**擬人化盔甲座靈魂 | 依定價隨時直接購入，單次可購 **1 個**至該物品最大堆疊數 |

## 相關經濟系統

- **[鑽泉](/mechanics/diamond-pool)**：全服共用的鑽石交易池，可將鑽石賣出換貓幣或以貓幣買入鑽石／鑽石方塊。
- **[錢包](/mechanics/wallet)**：檢視貓幣餘額與付費餘額、儲值滿額好禮進度，以及玩家間交易注意事項。

<script setup>
import { withBase } from 'vitepress'
</script>
