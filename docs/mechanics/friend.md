# 朋友

輸入 `/friend` 或點擊主選單第三排的 <img :src="withBase('/textures/item/menu/root/friend.png')" width="18" alt="朋友" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **朋友**，可開啟朋友清單管理好友、傳送至朋友身邊、追蹤位置或調整通知與勿打擾設定。

<CatRealmFriendGui />

## 朋友介面操作

- **申請成為朋友**：點擊左下角 <img :src="withBase('/textures/item/menu/add_on.png')" width="18" alt="申請成為朋友" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> 選擇目標玩家，對方會收到一封附帶指令的 **[信件](/mechanics/mail)**；執行該指令即可成為朋友，刪除該信件則為拒絕。**4 小時內**對同一位玩家重複發起申請不會再次寄信。

> [!TIP]
> 對方同意成為朋友時，**雙方的人數容量皆不可已滿**。

- **購買朋友容量**：點擊清單中的 <img :src="withBase('/textures/item/menu/locked.png')" width="18" alt="購買朋友容量" style="image-rendering:pixelated;display:inline;vertical-align:middle" />，每次花費 **100** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **貓幣**增加 **1 格**容量
- **選擇操作（管理已加入朋友）**：點擊清單中的玩家頭像可開啟操作選單
  - **傳送到朋友身邊**（`/go <朋友>`）：
    - 傳送前會倒數 **5 秒**，**倒數期間只要移動就會取消**。
    - 僅限傳送到在線上的朋友（例外：**[陪玩](/mechanics/companion)** 中徵求者開著「允許傳送到身邊」時，受理者即使不是朋友也能 `/go` 過去）。
    - 若對方開啟「**朋友勿打擾模式**」、任一方正在模式的場地內，或你在對方所在的領地沒有「**傳送到此處**」權限，皆無法傳送。
  - **開始追蹤朋友／結束追蹤朋友**：同時最多可追蹤 **20 位**朋友；當朋友與你位於**同一塊領地**且距離超過 **26 格**時，畫面上會標出對方位置。
  - **顯示玩家狀態**：開啟該玩家的資訊頁（`/player show <玩家>`，可在內申請朋友、加入屏蔽、發送私人訊息、寄信與邀請至組隊房間；另可用 `/player last <玩家>` 查詢最後上線時間）。
  - **修改朋友備註**：替朋友撰寫個人備註。
  - **移除朋友**：解除朋友關係（雙方名單會同時解除）。
- **切換頁數**：朋友名單超過單頁時，可點擊右下角「**朋友上頁**」／「**朋友下頁**」翻頁檢視。

## 容量與擴充

- **初始容量**：每位玩家一開始可加入 **4 位**朋友。
- **擴充容量**：每次花費 **100** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **貓幣**增加 **1 格**，最高可擴充至 **500 格**。
- **簽到贈送**：新手衝刺 **[簽到](/mechanics/sign)** 的前 10 格另會額外贈送共 **9 格**朋友容量。

## 朋友偏好設定

朋友清單下方可切換兩項個人偏好開關：

| 圖示 | 設定名稱 | 預設 | 說明 |
| :---: | :--- | :---: | :--- |
| <img :src="withBase('/textures/item/menu/friend/online_and_offline_alert_on.png')" width="22" alt="朋友上線和離線通知" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **朋友上線和離線通知** | 開啟 | 朋友線上狀態改變時播放通知音效（對方是否通知受 **[輔助](/mechanics/buff)** 的「進出入通知」影響） |
| <img :src="withBase('/textures/item/menu/friend/do_not_disturb_mode_on.png')" width="22" alt="朋友勿打擾模式" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **朋友勿打擾模式** | 關閉 | 開啟後朋友無法追蹤位置或 `/go` 過來 |

<script setup>
import { withBase } from 'vitepress'
</script>
