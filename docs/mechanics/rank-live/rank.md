# 牌位

點擊主選單第三排最左側的 <img :src="withBase('/textures/item/menu/rank/king_rank.png')" width="18" alt="牌位與直播" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **牌位與直播** 圓球（固定顯示目前牌位，上鏡時亮紅燈），可選擇開啟 **[牌位與直播](/mechanics/rank-live/)** 或直接購買牌位點數；主選單上也會顯示目前進行中的積分賽季編號。

## 牌位等級一覽

牌位會依照你在本積分賽季累計的**牌位點數**自動判定，圖示會顯示在 TAB 清單的玩家名稱前方（名單依點數排序）。若想切換是否於其他玩家頭頂顯示牌位，可前往 **[設定](/mechanics/config)** 調整「**玩家頭頂展示牌位**」。

| 圖示 | 牌位名稱 | 所需牌位點數 |
| :---: | :--- | :--- |
| <img :src="withBase('/textures/item/menu/rank/copper_rank.png')" width="22" alt="銅牌" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **銅牌** | **0** 點起 |
| <img :src="withBase('/textures/item/menu/rank/iron_rank.png')" width="22" alt="鐵牌" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **鐵牌** | **500** 點以上 |
| <img :src="withBase('/textures/item/menu/rank/gold_rank.png')" width="22" alt="金牌" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **金牌** | **1,000** 點以上 |
| <img :src="withBase('/textures/item/menu/rank/emerald_rank.png')" width="22" alt="綠牌" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **綠牌** | **1,500** 點以上 |
| <img :src="withBase('/textures/item/menu/rank/diamond_rank.png')" width="22" alt="鑽牌" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **鑽牌** | **2,000** 點以上 |
| <img :src="withBase('/textures/item/menu/rank/master_rank.png')" width="22" alt="大師" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **大師** | **2,500** 點以上 |
| <img :src="withBase('/textures/item/menu/rank/king_rank.png')" width="22" alt="王者" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **王者** | **3,000** 點以上 |

## 牌位點數取得與消耗

### 取得來源

| 途徑 | 獲得點數 | 說明 |
| :--- | :--- | :--- |
| **常態簽到** | **20** 點／次 | 見 **[簽到](/mechanics/sign)** |
| **每日任務** | **20～120** 點／個 | 依任務項目而定，見 **[任務](/mechanics/task)** |
| **緊急任務** | **50** 點／場 | 參加 **[緊急任務](/mechanics/mode/emergency-task)** 獲得 |
| **貓幣購買** | **1～10,000** 點／次 | 每點 **10** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> 貓幣。透過 `/rank` 介面購買時付款前會再確認；直接輸入 `/rank buy <點數>` 則**不會再確認、立即扣款** |

### 扣減時機

牌位點數平常**不會減少**，僅於以下兩種情況變動：

1. 在 **[簽到](/mechanics/sign)** 進行「**王者奉獻**」兌換貓幣抽獎時扣除對應點數。
2. 每個月換季結算時依規則重置縮減。

## 牌位相關功能與邀請獎勵

### 禮品代碼兌換門檻

領取管理員發放的禮品代碼時，須於聊天欄輸入 `/code <代碼>` 兌換對應的貓幣（直接進入錢包）。兌換者至少須達 **鐵牌（500 點）** 才可兌換，銅牌將無法領取。

每位玩家每個代碼限用一次且須在有效期限內。代碼區分大小寫，若含有中文、空白等非英數字元，須使用英文雙引號括起來（例如 `/code "代碼"`）。

### 邀請新人獎勵

新玩家於新手初始化時回答「是否由其他人邀請而來」，選擇「是」並輸入來過伺服器的玩家名稱（離線亦可，不可填自己）與確認後即完成綁定，該名新玩家也會獲得 **7 天** **[月卡](/mechanics/pass/)**。選「否」或完成綁定後皆無法修改。

此後受邀的新玩家每**首次**升上一個新牌位，邀請人便會收到一封「你邀請的 XXX 首次達到 Y！」的 **[信件](/mechanics/mail)** 並附帶貓幣獎勵（同一位受邀玩家每個牌位僅發放一次，合計最多 **1,000** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> 貓幣）：

| 受邀者首次達成牌位 | 邀請人獲得貓幣 |
| :--- | :--- |
| **鐵牌**／**金牌**／**綠牌**／**鑽牌**／**大師** | 各 **100** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> 貓幣 |
| **王者** | **500** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> 貓幣 |

## 積分賽季與換季結算

積分賽季每個月一季，固定於**每月 1 日**換季；**2026 年 10 月**為第 1 賽季，之後每月遞增 1。

換季結算時，**250 點以下**直接歸零；超過 250 點者先以 **3,500 點為上限**，再保留 **25%** 帶入下一季，因此最多可繼承 **875 點**進入新賽季。上一季的點數、歷史最高牌位與歷季牌位紀錄皆會保存於玩家資訊頁中（可透過 `/player show <玩家>` 或於 **[朋友](/mechanics/friend)** 介面檢視）。

## 賽季王者結算獎勵

<CatRealmAwardGui />

換季結算時牌位為 **王者（3,000 點以上）** 的玩家，系統會透過 **[信件](/mechanics/mail)** 寄送當季王者獎勵：

| 圖示 | 獎勵項目 | 說明 |
| :---: | :--- | :--- |
| <img :src="withBase('/textures/emoji/currency.png')" width="20" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **200 貓幣** | 所有賽季皆會發放的基本獎勵 |
| <img :src="withBase('/textures/item/custom/mimicry_card_draw.png')" width="22" alt="能力卡包" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **能力卡包 × 1** | 綁定本人開啟的 [**能力卡**](/items/mimicry-card) 卡包 |
| <img :src="withBase('/textures/item/menu/award/random_plate.png')" width="22" alt="隨機精煉板" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **隨機精煉板 × 1** | 可用於 **[突破](/mechanics/breakthrough)** 的精煉板 |
| <img :src="withBase('/textures/item/menu/award/random_stone.png')" width="22" alt="隨機附魔石" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **隨機附魔石 × 2** | 隨機發放（不包含「無限耐久」） |
| <img :src="withBase('/textures/item/menu/award/secrecy.png')" width="22" alt="賽季限定武器" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | [**當季限定賽季武器**](/items/season-weapons) | 記有持有人名稱並註明「賽季 N 限定」；尚未定義武器的賽季獎勵僅發放 **200 貓幣**，預覽介面顯示「秘密」 |

### 當季賽季限定武器

| 賽季 | 期間 | 限定武器 |
| :--- | :--- | :--- |
| 第 3 賽季 | 2026 年 12 月 | 無名的矛、無名的劍 |

歷季與當季限定武器，請參閱 **[歷史賽季武器](/tools/season-award-history)**；在遊戲內輸入 `/award` 切換賽季也能預覽武器外觀。

<script setup>
import { withBase } from 'vitepress'
</script>
