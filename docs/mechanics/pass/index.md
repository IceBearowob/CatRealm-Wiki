# 月卡

玩家可透過主選單「更多」第一排的 <img :src="withBase('/textures/item/menu/root/pass.png')" width="18" alt="月卡" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **月卡** 開啟月卡介面，購買月卡並查看月卡福利與操作 **[公共傳點](/mechanics/pass/public-warp)**。

## 月卡介面

<CatRealmPassGui />

## 取得方式與規格

- **購買價格**：每 **30 天**需消耗 **3,000** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **貓幣**。
- **天數疊加**：重複購買月卡可直接**疊加剩餘天數**。
- **簽到獎勵**：常態簽到每累計簽到 **45 天**，即可獲得 **3 天月卡**。
- **新手邀請獎勵**：新手初始化綁定邀請人可獲得 **7 天月卡**（沒有月卡且遊玩超過 **12 小時**者，登入時會看到提醒）。

## 月卡福利

持有月卡期間內可享受到以下 8 項福利：

1. **無限的領地飛行體力**：於領地內進行自由飛行時不會消耗體力（詳見 **[領地飛行](/mechanics/land/flight)**）。
2. **最遠視野距離提升**：視野距離上限由 **6 區塊**提升至 **18 區塊**（實際不會超過用戶端本身的設定）。
3. **活躍載入距離提升**：活躍載入距離由 **6 區塊**提升至 **8 區塊**。
4. **每日任務數量提升**：每日任務可接取數量由 **2** 提升至 **3**。
5. **每日免費抽獎 1 次**：每日可享有 1 次免費 **[貓幣抽獎](/mechanics/raffle/coin)**（**不會累積保底券**）。
6. **遊戲暱稱與 Discord 暱稱同步**：遊戲內的顯示暱稱將與 Discord 暱稱保持同步。
7. **設定 `/to by` 開放所有人傳送**：可設定個人專屬的公共傳送點供全服玩家傳送（詳見 **[公共傳點](/mechanics/pass/public-warp)**）。
8. **Discord 商店建立快速銷售**：可在 Discord 允許販售的頻道透過 `/sale amount:<價格>`（價格須 `> 0`）建立快速銷售（須持有月卡、綁定 Discord、人於遊戲內且**不在模式場地內**；會立即扣走慣用手該組物品並產生含縮圖與購買按鈕的訊息，買家須綁定 Discord 且人在遊戲內，物品直進背包、滿則掉腳邊，賣家自按為下架退還）。

<script setup>
import { withBase } from 'vitepress'
</script>
