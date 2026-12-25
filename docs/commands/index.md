---
aside: false
pageClass: commands-page
---

# 指令

本分類收錄貓域伺服器（CatRealm）全部 **71 個** 自訂插件指令（另含 `/?` 作為 [`/help`](/commands/help) 別名），依英文字母 **A–Z** 排序，並標示一般玩家、測試服限定與管理員（OP）權限。

<div class="cmd-top-toc">
  <div class="cmd-top-toc-title">本頁目錄與字母索引</div>
  <div class="cmd-top-toc-links">
    <a href="#perm-overview">權限分類總覽</a>
    <a href="#syntax-notes">語法記號說明</a>
    <a href="#a">A</a>
    <a href="#b">B</a>
    <a href="#c">C</a>
    <a href="#d">D</a>
    <a href="#e">E</a>
    <a href="#f">F</a>
    <a href="#g">G</a>
    <a href="#h">H</a>
    <a href="#i">I</a>
    <a href="#k">K</a>
    <a href="#l">L</a>
    <a href="#m">M</a>
    <a href="#p">P</a>
    <a href="#r">R</a>
    <a href="#s">S</a>
    <a href="#t">T</a>
    <a href="#u">U</a>
    <a href="#v">V</a>
  </div>
</div>

## 權限分類總覽 {#perm-overview}

| 權限類別 | 數量 | 說明 |
| :--- | :---: | :--- |
| **一般玩家** | 42 | 正式服所有玩家皆可直接使用的指令 |
| **一般玩家（含管理員子指令）** | 5 | 主要功能開放一般玩家，另有部分管理員（OP）專用子指令（[`/code`](/commands/code)、[`/companion`](/commands/companion)、[`/event`](/commands/event)、[`/pool`](/commands/pool)、[`/room`](/commands/room)） |
| **測試服限定** | 2 | 僅於測試伺服器開放玩家使用的測試指令（[`/mode`](/commands/mode)、[`/special`](/commands/special)） |
| **管理員（OP）** | 22 | 限管理員執行之維護、診斷與測試指令 |

## 語法記號說明 {#syntax-notes}

- `<參數>`：必填參數，實際輸入時不需輸入尖括號。
- `[參數]`：選填參數，可省略不填；實際輸入時不需輸入方括號。
- `<a|b>` 或 `[a|b]`：從列出的固定關鍵字中擇一填入。
- `~`：在部分領地指令中代表目前腳下所在的領地。

## A

| 指令 | 權限 | 說明 | 相關頁面 |
| :--- | :--- | :--- | :--- |
| [`/adless`](/commands/adless) | 一般玩家 | 暫時屏蔽廣告頻道的訊息。 | [頻道](/mechanics/channel) |
| [`/advancements`](/commands/advancements) | 一般玩家 | 查看自己的進度。 | [進度](/mechanics/advancements) |
| [`/armageddon`](/commands/armageddon) | 一般玩家 | 天魔滅世的操作：中途離開。 | [天魔滅世](/mechanics/mode/armageddon) |
| [`/auction`](/commands/auction) | 一般玩家 | 查看每週的競標，對這一輪的物品出價或加價。 | [競標](/mechanics/shop/auction) |
| [`/award`](/commands/award) | 一般玩家 | 查看各積分賽季達到王者的獎勵。 | [牌位](/mechanics/rank-live/rank) |

## B

| 指令 | 權限 | 說明 | 相關頁面 |
| :--- | :--- | :--- | :--- |
| [`/ban-day`](/commands/ban-day) | 管理員（OP） | 封鎖指定玩家數天。 | — |
| [`/beacon`](/commands/beacon) | 一般玩家 | 管理信標，記錄位置以便傳送與追蹤。 | [信標](/mechanics/beacon) |
| [`/broadcast`](/commands/broadcast) | 管理員（OP） | 設定或結束循環廣播。 | — |
| [`/buff`](/commands/buff) | 一般玩家 | 開啟或設定輔助功能。 | [輔助](/mechanics/buff) |

## C

| 指令 | 權限 | 說明 | 相關頁面 |
| :--- | :--- | :--- | :--- |
| [`/code`](/commands/code) | 一般玩家／含 OP 子指令 | 兌換禮品代碼；管理員可新增、移除與查詢代碼使用狀況。 | — |
| [`/coin`](/commands/coin) | 一般玩家 | 購買貓幣、查看購買紀錄與滿額進度。 | [錢包](/mechanics/wallet) |
| [`/companion`](/commands/companion) | 一般玩家／含 OP 子指令 | 開啟陪玩選單：找老玩家陪你玩，或去陪剛來的新玩家。 | [陪玩](/mechanics/companion) |
| [`/config`](/commands/config) | 一般玩家 | 開啟設定或修改個人偏好。 | [設定](/mechanics/config) |

## D

| 指令 | 權限 | 說明 | 相關頁面 |
| :--- | :--- | :--- | :--- |
| [`/detached`](/commands/detached) | 一般玩家 | 查看當前區塊已分離的生物數量。 | [生物分離](/mechanics/land/detached) |

## E

| 指令 | 權限 | 說明 | 相關頁面 |
| :--- | :--- | :--- | :--- |
| [`/erase`](/commands/erase) | 管理員（OP） | 移除周圍指定半徑內的實體。 | — |
| [`/event`](/commands/event) | 一般玩家／含 OP 子指令 | 前往正在舉辦的活動；管理員可以設定或清除活動位置。 | — |

## F

| 指令 | 權限 | 說明 | 相關頁面 |
| :--- | :--- | :--- | :--- |
| [`/fishing`](/commands/fishing) | 一般玩家 | 悠閒釣魚的操作：開啟分流清單、進入或離開分流。 | [悠閒釣魚](/mechanics/mode/leisure-fishing) |
| [`/friend`](/commands/friend) | 一般玩家 | 管理朋友、邀請與備註。 | [朋友](/mechanics/friend) |

## G

| 指令 | 權限 | 說明 | 相關頁面 |
| :--- | :--- | :--- | :--- |
| [`/global`](/commands/global) | 一般玩家 | 開啟或關閉公共頻道。 | [頻道](/mechanics/channel) |
| [`/go`](/commands/go) | 一般玩家 | 傳送至朋友所在位置。 | [朋友](/mechanics/friend) |
| [`/guide`](/commands/guide) | 一般玩家 | 開啟圖鑑：查看生物、素材、食譜、突破、飾品、玩偶與空島的解鎖進度。 | [圖鑑](/guide/) |

## H

| 指令 | 權限 | 說明 | 相關頁面 |
| :--- | :--- | :--- | :--- |
| [`/help`](/commands/help) | 一般玩家 | 提供指令清單與單一指令的說明。 | — |
| [`/hide`](/commands/hide) | 管理員（OP） | 切換玩家隱藏狀態。 | — |

## I

| 指令 | 權限 | 說明 | 相關頁面 |
| :--- | :--- | :--- | :--- |
| [`/img`](/commands/img) | 一般玩家 | 查看最近收到的聊天圖片。 | [頻道](/mechanics/channel) |
| [`/inspect`](/commands/inspect) | 管理員（OP） | 輪流觀察在線玩家。 | — |

## K

| 指令 | 權限 | 說明 | 相關頁面 |
| :--- | :--- | :--- | :--- |
| [`/knowledge`](/commands/knowledge) | 一般玩家 | 進入或離開知識指導，向 system_cat 提問遊戲與伺服器的事。 | [知識指導](/mechanics/knowledge) |

## L

| 指令 | 權限 | 說明 | 相關頁面 |
| :--- | :--- | :--- | :--- |
| [`/land`](/commands/land) | 一般玩家 | 管理領地、配置與成員權限。 | [領地](/mechanics/land/) |
| [`/linkdiscord`](/commands/linkdiscord) | 一般玩家 | 綁定 Discord 帳號。 | [綁定](/mechanics/binding) |
| [`/live`](/commands/live) | 一般玩家 | 開啟牌位與直播介面、關閉允許上鏡、搖鈴提醒主播，或取得 YouTube／Twitch 觀看網址。 | [直播](/mechanics/rank-live/live) |
| [`/log`](/commands/log) | 一般玩家 | 搜尋附近方塊的操作紀錄。 | [紀錄](/mechanics/log) |
| [`/lucky`](/commands/lucky) | 管理員（OP） | 取得印有指定玩家印記的幸運草。 | — |

## M

| 指令 | 權限 | 說明 | 相關頁面 |
| :--- | :--- | :--- | :--- |
| [`/magic`](/commands/magic) | 管理員（OP 測試） | 魔法系統的測試指令（OP 測試用）。 | [魔法武器](/items/magic-weapons) |
| [`/mahjong`](/commands/mahjong) | 一般玩家 | 日本麻將的操作：開啟知識庫、對局紀錄與重播、快速列隊，或中途離開牌桌。 | [日本麻將](/mechanics/mode/japanese-mahjong) |
| [`/mail`](/commands/mail) | 一般玩家 | 檢視、寄送與管理郵件。 | [信件](/mechanics/mail) |
| [`/menu`](/commands/menu) | 一般玩家 | 開啟主選單：組隊房間、信標、領地、朋友、信箱與更多功能。 | [機制與系統](/mechanics/) |
| [`/mini`](/commands/mini) | 一般玩家 | 小遊戲的操作：出局後提前離開。 | [小遊戲場](/mechanics/mode/mini-games) |
| [`/mode`](/commands/mode) | 測試服 | 在測試服切換創造模式與生存模式。 | — |
| [`/msg`](/commands/msg) | 一般玩家 | 傳送私人訊息給線上玩家。 | [頻道](/mechanics/channel) |

## P

| 指令 | 權限 | 說明 | 相關頁面 |
| :--- | :--- | :--- | :--- |
| [`/parkour`](/commands/parkour) | 一般玩家 | 休閒跑酷的操作：中途退出或前往隊友的位置。 | [休閒跑酷](/mechanics/mode/leisure-parkour) |
| [`/pass`](/commands/pass) | 一般玩家 | 購買月卡或查看月卡剩餘時間。 | [月卡](/mechanics/pass/) |
| [`/player`](/commands/player) | 一般玩家 | 檢視與管理玩家資料。 | [玩家狀態](/mechanics/player-status) |
| [`/pool`](/commands/pool) | 一般玩家／含 OP 子指令 | 用鑽石與貓幣互相兌換，價格隨池中的庫存變動。 | [鑽泉](/mechanics/diamond-pool) |
| [`/provide`](/commands/provide) | 管理員（OP） | 手動替玩家完成一筆貓幣交易、發放貓幣，或查看與調整累計儲值。 | [錢包](/mechanics/wallet) |
| [`/pvp`](/commands/pvp) | 一般玩家 | 對戰訓練的操作：進出分流、投票決定場地規則或切換觀察者。 | [對戰訓練](/mechanics/mode/pvp-training) |

## R

| 指令 | 權限 | 說明 | 相關頁面 |
| :--- | :--- | :--- | :--- |
| [`/raffle`](/commands/raffle) | 一般玩家 | 開啟鑽石抽獎或貓幣抽獎：抽獎、查看獎品清單，或用保底券兌換獎品。 | [抽獎](/mechanics/raffle/) |
| [`/randomisland`](/commands/randomisland) | 管理員（OP 測試） | 生成指定生態域、結構或魔力空島（OP 測試用）。 | [領地抽選](/mechanics/land/odds) |
| [`/rank`](/commands/rank) | 一般玩家 | 檢視與管理牌位。 | [牌位](/mechanics/rank-live/rank) |
| [`/reboot`](/commands/reboot) | 管理員（OP） | 開始或取消伺服器的重啟、關閉與停電倒數。 | — |
| [`/recycle`](/commands/recycle) | 管理員（OP） | 管理要回收的物品 SN 清單。 | — |
| [`/region`](/commands/region) | 管理員（OP） | 統計所在區域的實體數量。 | — |
| [`/renewbie`](/commands/renewbie) | 管理員（OP） | 讓玩家重新進行新手初始化。 | [新手初始化](/mechanics/newbie-starter) |
| [`/resave`](/commands/resave) | 管理員（OP） | 檢視與還原玩家快照。 | — |
| [`/resn`](/commands/resn) | 管理員（OP） | 重新產生手上物品的 SN 編號。 | — |
| [`/room`](/commands/room) | 一般玩家／含 OP 子指令 | 管理組隊房間：邀請成員、選擇模式與列隊。 | [模式](/mechanics/mode/) |
| [`/rule`](/commands/rule) | 一般玩家 | 查看伺服器規則。 | [規則](/mechanics/rules) |

## S

| 指令 | 權限 | 說明 | 相關頁面 |
| :--- | :--- | :--- | :--- |
| [`/shield`](/commands/shield) | 一般玩家 | 管理屏蔽名單。 | [屏蔽](/mechanics/shield) |
| [`/shop`](/commands/shop) | 一般玩家 | 用貓幣購買商店的商品。 | [零售](/mechanics/shop/retail) |
| [`/sign`](/commands/sign) | 一般玩家 | 開啟簽到簿、進行簽到，或查看簽到進度與累計次數。 | [簽到](/mechanics/sign) |
| [`/sn`](/commands/sn) | 管理員（OP） | 查看手上物品的 SN 編號。 | — |
| [`/sort`](/commands/sort) | 一般玩家 | 整理面前的容器，沒有面向容器時整理背包。 | [輔助](/mechanics/buff) |
| [`/soul`](/commands/soul) | 一般玩家 | 進入或離開靈魂出竅。 | [輔助](/mechanics/buff) |
| [`/space`](/commands/space) | 管理員（OP） | 儲存附近的區塊空間，或把空間檔案載入到所在世界。 | — |
| [`/special`](/commands/special) | 測試服 | 取得自訂物品或生成自訂實體。 | — |
| [`/syscat`](/commands/syscat) | 管理員（OP） | 取得刻上指定文字的系統貓砲。 | — |

## T

| 指令 | 權限 | 說明 | 相關頁面 |
| :--- | :--- | :--- | :--- |
| [`/task`](/commands/task) | 一般玩家 | 查看今天的每日任務、進度與獎勵。 | [任務](/mechanics/task) |
| [`/testland`](/commands/testland) | 管理員（OP 測試） | 建立或刪除超平坦測試領地（OP 測試用）。 | [領地](/mechanics/land/) |
| [`/to`](/commands/to) | 一般玩家 | 設定或清除公共傳送點，或傳送到其他玩家的公共傳送點。 | [公共傳點](/mechanics/public-warp) |
| [`/trail`](/commands/trail) | 一般玩家 | 查看離開過的領地留下的足跡，並傳送回去。 | [足跡](/mechanics/land/trail) |
| [`/transferland`](/commands/transferland) | 管理員（OP） | 把領地轉給另一位玩家（OP 用，幫帳號被盜的玩家拿回領地）。 | [領地](/mechanics/land/) |

## U

| 指令 | 權限 | 說明 | 相關頁面 |
| :--- | :--- | :--- | :--- |
| [`/unmap`](/commands/unmap) | 管理員（OP） | 清理指定編號的地圖。 | — |

## V

| 指令 | 權限 | 說明 | 相關頁面 |
| :--- | :--- | :--- | :--- |
| [`/vitality`](/commands/vitality) | 管理員（OP） | 列出在線玩家的活力值。 | — |
