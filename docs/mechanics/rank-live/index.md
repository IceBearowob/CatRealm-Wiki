# 牌位與直播

點擊主選單第三排最左側的 <img :src="withBase('/textures/item/menu/rank/king_rank.png')" width="18" alt="牌位與直播" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **牌位與直播** 圓球（固定顯示目前牌位，上鏡時亮紅燈），選擇開啟「牌位與直播」或購買牌位點數；亦可直接輸入 `/menu live` 或 `/live` 開啟此介面。

## 牌位與直播介面

上方七枚徽章代表七階牌位，中間的星空橫幅為「**允許上鏡**」（預設關閉），下方按鈕為「**快看我！**」搖鈴。點擊牌位圖示或直播區域可前往對應子頁面：

<CatRealmStaticGui preset="rank-live" />

## 子頁面導覽

本頁分為兩個子頁面。**[牌位](/mechanics/rank-live/rank)** 介紹 7 階牌位門檻、點數取得與消耗、禮品代碼門檻、邀請新人獎勵，以及每月積分賽季結算與王者獎勵；**[直播](/mechanics/rank-live/live)** 則說明允許上鏡設定與告知事項、畫面可見／隱藏範圍、「快看我！」搖鈴狀態、綠色直播頻道與系統貓互動、開播公告與觀看網址指令，以及 AI 主播「系統貓」記憶管理。

<script setup>
import { withBase } from 'vitepress'
</script>
