# 朋友

點擊主選單第三排的 <img :src="withBase('/textures/item/menu/root/friend.png')" width="18" alt="朋友" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **朋友**，可開啟朋友清單管理好友、傳送至朋友身邊、追蹤位置或調整通知與勿打擾設定。

## 朋友介面

<CatRealmFriendGui />

## 成為朋友與容量限制

- **朋友申請**：對玩家送出朋友申請後，對方會收到一封附帶指令的 **[信件](/mechanics/mail)**；對方執行同意即可成為朋友，執行拒絕或直接刪除該信件則為拒絕。**4 小時內**對同一位玩家重複發起申請不會再次寄信。
- **容量上限與擴充**：
  - 初始上限為 **4 位**朋友；每次擴充花費 **100** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **貓幣**可增加 **1 格**，最高可擴充至 **500 格**。
  - 新手衝刺 **[簽到](/mechanics/sign)** 的前 10 格另會額外贈送共 **9 格**朋友容量。
  - 對方同意成為朋友時，**雙方的人數容量皆不可已滿**；日後解除朋友關係時，雙方名單會同時解除。

## 朋友清單與互動功能

點擊清單中的任一位朋友，可進行以下操作：

- **傳送到朋友身邊**（亦可使用 `/go <朋友>`）：
  - 傳送前會倒數 **5 秒**，**倒數期間只要移動就會取消**。
  - 僅限傳送到在線上的朋友（例外：在 **[陪玩](/mechanics/companion)** 過程中若徵求者開啟「允許傳送到身邊」，受理者亦可傳送過去）。
  - 若對方開啟「**朋友勿打擾模式**」、任一方正在模式的場地內，或你在對方所在的領地沒有「**傳送到此處**」權限，皆無法傳送。
- **追蹤位置**：同時最多可追蹤 **20 位**朋友；當朋友與你位於**同一塊領地**且距離超過 **26 格**時，畫面上會標出對方位置。
- **顯示玩家狀態**：開啟該玩家的資訊頁，檢視本季與歷史最高 **[賽季與牌位](/mechanics/season-rank)**、歷季牌位與最後上線時間。
- **設定備註／移除朋友**：替朋友撰寫個人備註，或解除朋友關係。

## 朋友偏好設定

朋友清單下方可切換兩項個人偏好開關：

| 圖示 | 設定名稱 | 預設 | 說明 |
| :---: | :--- | :---: | :--- |
| <img :src="withBase('/textures/item/menu/friend/online_and_offline_alert_on.png')" width="22" alt="朋友上線和離線通知" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **朋友上線和離線通知** | 開啟 | 當清單中的朋友上線或離線時接收通知（對方是否通知受 **[輔助](/mechanics/buff)** 的「進出入通知」影響） |
| <img :src="withBase('/textures/item/menu/friend/do_not_disturb_mode_on.png')" width="22" alt="朋友勿打擾模式" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **朋友勿打擾模式** | 關閉 | 開啟後其他朋友無法傳送至你身邊，也無法追蹤你的位置 |

## 玩家資訊頁

透過朋友清單的「顯示玩家狀態」（或從組隊、聊天等處開啟任意玩家的資訊頁），可查看對方在本季與歷史最高的牌位、以前各賽季的牌位紀錄，以及離線玩家最後上線距今的時間；同時也能直接在資訊頁發起**申請朋友**、**加入[屏蔽](/mechanics/shield)**、**發送私人訊息**、**寄信**或**邀請至組隊房間**。

<script setup>
import { withBase } from 'vitepress'
</script>
