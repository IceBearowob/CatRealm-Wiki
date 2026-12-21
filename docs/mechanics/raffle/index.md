# 抽獎

玩家可透過主選單「更多」第一排的 <img :src="withBase('/textures/item/menu/root/raffle.png')" width="18" alt="抽獎" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **抽獎** 開啟抽獎選單，依照使用的貨幣與獎池選擇進入 **[鑽石抽獎](/mechanics/raffle/diamond)** 或 **[貓幣抽獎](/mechanics/raffle/coin)**。

- **共通規則**：轉輪轉動期間兩種抽獎皆無法再抽；部分模式場地內無法抽獎；背包放不下時獎品會掉在腳邊；開啟自動循環抽獎後約 **0.75 秒**自動續抽，餘額或鑽石不足即自動停止。

若想直接體驗抽選動畫與模擬機率統計，可前往 **[鑽石抽獎模擬器](/tools/diamond-raffle-simulator)** 或 **[貓幣抽獎模擬器](/tools/coin-raffle-simulator)**。

## 抽獎選單介面

將滑鼠懸浮或手機點擊左右兩側橫幅可查看對應規則，點擊即可前往該抽獎子頁面：

<CatRealmRaffleGui view="select" />


<script setup>
import { withBase } from 'vitepress'
</script>
