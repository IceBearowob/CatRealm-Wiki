# 信件

點擊主選單第三排的 <img :src="withBase('/textures/item/menu/root/mail.png')" width="18" alt="信箱" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **信箱**，即可開啟信箱介面收發個人信件、系統獎勵、競標物品與朋友／房間邀請。

<CatRealmMailGui view="inbox" />

## 信件規格與介面圖示

每封信件可包含**標題**、**內文**、<img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **貓幣**以及最多 **9 樣物品**；系統或互動類信件（如朋友申請、房間邀請）還會附帶可直接執行的指令按鈕。

| 圖示 | 項目／狀態 | 說明 |
| :---: | :--- | :--- |
| <img :src="withBase('/textures/item/menu/mail/entry_unread.png')" width="22" alt="未讀郵件" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **未讀信件** | 尚未打開閱讀的一般純文字信件 |
| <img :src="withBase('/textures/item/menu/mail/entry_read.png')" width="22" alt="已讀郵件" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **已讀信件** | 已經開啟過的一般信件 |
| <img :src="withBase('/textures/item/menu/mail/entry_attach_unread.png')" width="22" alt="含附件郵件" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **含貓幣／物品附件** | 內含貓幣或道具附件，點擊信件可查看內容並領取附件 |
| <img :src="withBase('/textures/item/menu/mail/entry_command_unread.png')" width="22" alt="附帶指令郵件" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **附帶指令信件** | 如朋友申請或房間邀請，點擊即可執行同意／拒絕等操作 |
| <img :src="withBase('/textures/item/menu/mail/alert_on.png')" width="22" alt="郵件通知" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **郵件通知開關** | 開啟時所有新郵件皆會播放音效；關閉時僅剩系統郵件播放音效 |
| <img :src="withBase('/textures/item/menu/mail/history.png')" width="22" alt="寄信紀錄" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **寄信紀錄** | 查看歷史寄出紀錄，系統最多保留 **400 筆** |

## 寄信與收件規則

<CatRealmMailGui view="detail" />

- 不論收件人目前是否上線皆可正常寄出信件
- 純寄貓幣或純文字郵件不可寄給自己
- 閱讀其他語言玩家寄來的信件時，可在信件內選擇「**翻譯郵件標題**」或「**翻譯郵件內文**」
- **寫信流程**：點擊信箱左下角 **新郵件** 開啟撰寫介面，點選上方信紙編輯標題與內文、**編輯收件人**、**編輯要發送的金額**，並於中間 **9 格**附件欄點擊背包中要附帶的物品，確認後點擊 **發送郵件** 寄出（物品會立即從背包扣除）。
- **領取附件**：於收信介面點擊左下方 <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> 可領取貓幣，物品附件則直接於中間 **9 格**取出；背包空間不足時會掉落於腳邊。
> [!TIP]
> 在部分模式的場地內禁止放入或取出物品附件

## 通知與批次管理

- **新信通知**：收到新信件時聊天欄會顯示提示；音效提示可由信箱內的「**郵件通知**」切換。
- **更多郵件操作**：信箱提供「多重選擇」、「全部快速取出附件」、「全部標記為已讀」以及「全部刪除」等批次功能。

> [!WARNING] 附件遺失與清空警告
> - 刪除郵件時，信內**尚未取出的貓幣或物品附件會一併消失**。
> - 執行清除全部郵件時，須先輸入畫面上顯示的**解除安全鎖數字**才會執行，清除後**無法復原**。
> - 已被你加入 **[屏蔽](/mechanics/shield)** 名單的玩家寄來的任何信件（包含內附的貓幣、物品與朋友申請）皆會被**直接銷毀**。

<script setup>
import { withBase } from 'vitepress'
</script>
