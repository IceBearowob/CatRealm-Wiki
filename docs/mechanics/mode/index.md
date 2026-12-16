# 模式

玩家可透過主選單中的「**模式**」開啟模式選單，點擊左側分類按鈕切換分類，並點擊右側模式橫幅進入對應模式或查看各模式說明。

## 模式介面

<CatRealmModeGui />

## 房間與列隊系統

- **預設房間**：每位玩家進入伺服器後即擁有自己的房間（預設模式為**小遊戲場**），無須另外建立。
- **邀請與加入**：房主可輸入 `/room invite <玩家>` 或點擊主選單成員區的空格邀請朋友；收到邀請的玩家執行信中的 `/room join <邀請碼>` 即可加入房間。
- **切換模式與房主管理**：房主可透過主選單或 `/room mode <模式>` 切換模式、`/room config <模式>` 編輯房間配置、`/room transfer <玩家>` 轉交房主。
- **列隊與中斷條件**：房主輸入 `/room queue` 或點擊主選單左上角開始列隊，滿 **5 秒**後由該模式安排開場；列隊期間若有成員離線、進入其他場地、房主下線或更換模式，列隊會自動結束並通知全房間。
- **常用指令**：`/room invite`、`/room join`、`/room exit`、`/room kick`、`/room transfer`、`/room mode`、`/room config`、`/room queue`、`/room stop`、`/room waiting`、`/room members`、`/room total`、`/room capacity`、`/room help`。

## 模式一覽

### PvE

- **[首領試煉](/mechanics/mode/boss-trial)**：打倒隨機一組首領，開啟全隊共享的寶箱
- **[迷宮遠征（實驗性）](/mechanics/mode/infinite-labyrinth)**：闖得越深，怪物越強、寶物也越好

### PvP

- **[小遊戲場](/mechanics/mode/mini-games)**：每 10 分鐘一輪 3 局，總分最高的人獲勝
- **[對戰訓練](/mechanics/mode/pvp-training)**：隨時進出練習對戰，規則由玩家投票決定
- **[日本麻將](/mechanics/mode/japanese-mahjong)**：照立直麻將規則打東風戰，三人或四人都可以

### 任務與休閒

- **[緊急任務](/mechanics/mode/emergency-task)**：每天一次全服討伐 Boss，傷害越高貓幣越多
- **[悠閒釣魚](/mechanics/mode/leisure-fishing)**：在大海上抓海洋生物，帶回家養或煮來吃
- **[休閒跑酷](/mechanics/mode/leisure-parkour)**：躍過重重阻礙，任一成員到終點就全隊通關

### 節慶

- **[周年快樂](/mechanics/mode/happy-anniversary)**：開驚喜盒蒐集金幣，結束時全部換成貓幣
- **[聖誕快樂](/mechanics/mode/merry-christmas)**：雪球打中聖誕貓就有禮物，金幣結束時全部換成貓幣
