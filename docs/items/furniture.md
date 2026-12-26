---
aside: false
pageClass: mc-wide-doc
---

# 家具

家具是貓域伺服器中的立體擺飾物品，可透過每週 **[競標](/mechanics/shop/auction)**、每月 **[簽到](/mechanics/sign)**／**[累儲](/mechanics/wallet)**、**[陪玩](/mechanics/companion)** 引路人獎盃與 **[聖誕快樂](/mechanics/mode/merry-christmas)** 等管道取得。

## 擺放與拆除規則

- 家具只有模型、沒有碰撞；對 **方塊頂面右鍵** 即可擺在上一格並面向自己（共 **8 個方向**），擺不下時動作列會提示「這裡放不下」。
- 僅 **生存或創造模式** 可擺放與拆除：領地內擺放須具備「**建造方塊**」權限，拆除他人家具須具備「**破壞方塊**」權限（自己擺的隨時可拆）；領地外皆可。
- **0.25 秒內連按兩下左鍵** 即可拆下並掉落原物。
- 腳下空了會往下掉，被方塊擠入會彈回物品；**區塊被重置（例如場地收掉、領地清空）時會直接消失，不會歸還**。
- 擺放與拆除家具都會記入 [**紀錄**](/mechanics/log)（記錄座標為家具最下面那一格的方塊放置／破壞）。

## 取得來源總覽

| 來源 | 目前數量 | 說明 |
| :--- | :---: | :--- |
| **[競標](/mechanics/shop/auction)** | 32 件 | 每週日 20:30 截標並換輪（一般家具 10 名額、劍座 2 名額）；歷輪明細請見 [**歷史競標紀錄**](/tools/auction-history) |
| **[月內簽到](/mechanics/sign)** | 4 件／月 | 當月累計簽到第 6、12、18、24 天寄送；歷月紀錄請見 [**每月簽到家具**](/tools/monthly-sign-furniture) |
| **[月內儲值滿額](/mechanics/wallet)** | 2 件／月 | 當月儲值滿 6,000、20,000 貓幣寄送；歷月紀錄請見 [**每月累儲家具**](/tools/monthly-recharge-furniture) |
| **[陪玩・引路人獎盃](/mechanics/companion#guide-trophy)** | 3 座 | 帶過的新人留下來滿 1／3／10 位時贈送（不重置） |
| **[累計儲值滿額](/mechanics/wallet)** | 7 件 | 累計滿 3,000～400,000 貓幣依序贈送「貓掌寶箱 I～VII」（不重置） |
| **[聖誕快樂](/mechanics/mode/merry-christmas)** | 1 件 | 活動各分流積分第一名獲得限定家具「小雪人」（可重複獲得） |

## 已知特殊互動與外觀

- **三座劍座**（競標）：**霜誓・天穹**、**焚天・獄心**、**噬淵・魂顎** 上的劍會浮空旋轉，右鍵（冒險模式亦可）會翻一圈砸在台上。
- **貓掌寶箱 I～VII**（累計儲值滿額）：台座正面銘牌刻著收到獎品的玩家名字（誰都能擺）；**IV～VII** 上的零件會轉動／浮動。
- **引路人銅／銀／金獎盃**（陪玩）：台座正面銘牌刻著受理者名字（誰都能擺）；**引路人金獎盃** 上的零件會轉動／浮動。

## 已收錄家具圖鑑（41 件）

以下收錄站內已有圖示的 **41 件** 家具（競標 32 件、2026 年 12 月每月主題 6 件、引路人獎盃 3 座），可使用來源與關鍵字篩選（完整物品 ID 請見頁底）：

<CatRealmItemCatalog kind="furniture" />

## 尚未收錄圖示之已公布家具（8 件）

以下家具站內已記載取得條件，但暫無獨立貼圖檔案（物品 ID 請見頁底）：

### 累儲系列：貓掌寶箱 I～VII

| 門檻（貓幣） | 名稱 | 備註 |
| :---: | :--- | :--- |
| `3,000` | **貓掌寶箱 I** | 銘牌刻有獲獎者名字 |
| `9,000` | **貓掌寶箱 II** | 銘牌刻有獲獎者名字 |
| `30,000` | **貓掌寶箱 III** | 銘牌刻有獲獎者名字 |
| `60,000` | **貓掌寶箱 IV** | 零件會轉動／浮動；銘牌刻有獲獎者名字 |
| `100,000` | **貓掌寶箱 V** | 零件會轉動／浮動；銘牌刻有獲獎者名字 |
| `200,000` | **貓掌寶箱 VI** | 零件會轉動／浮動；銘牌刻有獲獎者名字 |
| `400,000` | **貓掌寶箱 VII** | 零件會轉動／浮動；銘牌刻有獲獎者名字 |

### 活動限定

| 名稱 | 取得方式 |
| :--- | :--- |
| **小雪人** | [**聖誕快樂**](/mechanics/mode/merry-christmas) 各分流積分最高且有得分者（可重複獲得，對地面右鍵擺下） |

## 其他 `/special item` 家具代碼參考（30 件）

以下項目存在於 [**`/special item`**](/commands/special-items#furniture) 清單中，目前站內尚未收錄取得方式與貼圖，完整物品 ID 請見頁底：

<details>
<summary>展開查看 30 件未公布取得方式之家具名稱</summary>

- `garden`：**鳥屋**、**櫻花盆景**、**澆水壺**、**園藝花車**、**雛菊花箱**、**花園噴泉**
- `lunar`：**糖果盒**、**新春大鼓**、**鞭炮串**、**年年有餘魚缸**、**宮燈**、**搖錢樹**
- `seaside`：**救生圈與船錨**、**沙堡**、**小燈塔**、**沙灘椅與陽傘**、**沙桶與鏟子**、**小帆船**
- `valentine`：**愛心蛋糕**、**巧克力禮盒**、**燭光晚餐桌**、**愛心雙人椅**、**情書信箱**、**玫瑰花瓶**
- `witch`：**掃帚架**、**魔女大釜**、**水晶球**、**魔法書台**、**落地魔鏡**、**魔藥架**

</details>

## 物品 ID

<CatRealmItemIds kind="furniture" summary="展開查看已收錄圖示的 41 件家具物品 ID" />

<details>
<summary>展開查看其他 38 件家具物品 ID（累儲、活動與未公布取得方式）</summary>

<div class="mc-data-table">

| 物品 | 物品 ID |
| :--- | :--- |
| **貓掌寶箱 I** | `furniture.paw_chest_tier.1` |
| **貓掌寶箱 II** | `furniture.paw_chest_tier.2` |
| **貓掌寶箱 III** | `furniture.paw_chest_tier.3` |
| **貓掌寶箱 IV** | `furniture.paw_chest_tier.4` |
| **貓掌寶箱 V** | `furniture.paw_chest_tier.5` |
| **貓掌寶箱 VI** | `furniture.paw_chest_tier.6` |
| **貓掌寶箱 VII** | `furniture.paw_chest_tier.7` |
| **小雪人** | `furniture.little_snowman` |
| **鳥屋** | `furniture.garden_birdhouse` |
| **櫻花盆景** | `furniture.garden_bonsai` |
| **澆水壺** | `furniture.garden_can` |
| **園藝花車** | `furniture.garden_cart` |
| **雛菊花箱** | `furniture.garden_daisies` |
| **花園噴泉** | `furniture.garden_fountain` |
| **糖果盒** | `furniture.lunar_candy` |
| **新春大鼓** | `furniture.lunar_drum` |
| **鞭炮串** | `furniture.lunar_firecrackers` |
| **年年有餘魚缸** | `furniture.lunar_koi` |
| **宮燈** | `furniture.lunar_lantern` |
| **搖錢樹** | `furniture.lunar_money_tree` |
| **救生圈與船錨** | `furniture.seaside_buoy` |
| **沙堡** | `furniture.seaside_castle` |
| **小燈塔** | `furniture.seaside_lighthouse` |
| **沙灘椅與陽傘** | `furniture.seaside_lounger` |
| **沙桶與鏟子** | `furniture.seaside_pail` |
| **小帆船** | `furniture.seaside_sailboat` |
| **愛心蛋糕** | `furniture.valentine_cake` |
| **巧克力禮盒** | `furniture.valentine_chocolates` |
| **燭光晚餐桌** | `furniture.valentine_dinner` |
| **愛心雙人椅** | `furniture.valentine_loveseat` |
| **情書信箱** | `furniture.valentine_mailbox` |
| **玫瑰花瓶** | `furniture.valentine_roses` |
| **掃帚架** | `furniture.witch_broom` |
| **魔女大釜** | `furniture.witch_cauldron` |
| **水晶球** | `furniture.witch_crystal` |
| **魔法書台** | `furniture.witch_lectern` |
| **落地魔鏡** | `furniture.witch_mirror` |
| **魔藥架** | `furniture.witch_potions` |

</div>

</details>

---

相關頁面：[**競標**](/mechanics/shop/auction)｜[**歷史競標紀錄**](/tools/auction-history)｜[**每月簽到家具**](/tools/monthly-sign-furniture)｜[**每月累儲家具**](/tools/monthly-recharge-furniture)｜[**陪玩**](/mechanics/companion#guide-trophy)｜[**錢包**](/mechanics/wallet)｜[**聖誕快樂**](/mechanics/mode/merry-christmas)
