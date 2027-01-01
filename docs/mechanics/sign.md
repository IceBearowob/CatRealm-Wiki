# 簽到

輸入 `/sign` 或點擊主選單最底排資訊列或「更多」第一排的 <img :src="withBase('/textures/item/menu/root/sign.png')" width="18" alt="簽到" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **簽到**，即可開啟簽到簿清單並點選對應簽到簿進行簽到。

<CatRealmSignGui view="select" />

## 簽到簿預覽 {#sign-sheet-preview}

<CatRealmSignGui view="sheet" />

## 簽到規則

每本簽到簿**每天**（依伺服器時間日期計算）可簽到 **1 次**，依累積次數一格一格往下推進，**漏簽不會歸零**。登入時（非模式場地內）會自動彈出當天尚可簽到的簽到簿；若不希望登入時跳出視窗，可至 **[設定](/mechanics/config)** 關閉「**登入時顯示簽到對話框**」。

## 各簽到簿獎勵細節

### 常態簽到

一輪共有 **45 格**，領完後自動從頭開始：

| 格數 | 獎勵 |
| :--- | :--- |
| 一般格 | **5** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> + **20** <img :src="withBase('/textures/emoji/rank.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> |
| 第 **9、18、27、36** 格 | **20** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> + **20** <img :src="withBase('/textures/emoji/rank.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> |
| 第 **45** 格 | **50** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> ＋ **3 天** **[月卡](/mechanics/pass/)** + **20** <img :src="withBase('/textures/emoji/rank.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> |
| 一輪合計 | **330** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> + **900** <img :src="withBase('/textures/emoji/rank.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> |

> [!NOTE]
> 常態簽到中，累計簽到達 **5、30、100、300、1,000 次**皆有對應 **[進度](/mechanics/advancements)**。

### 月內簽到

每個月共 **24 格**，換月自動重置。須在當天**午夜前**完成 **2 個**每日 **[任務](/mechanics/task)**（持有月卡者 3 個任務完成其中 2 個亦可）才可簽到；完成當天第 2 個每日任務時系統會自動彈出月內簽到視窗（每天一次；於 **[設定](/mechanics/config)** 關閉「登入時顯示簽到對話框」則不彈出）。

累計簽到第 **6、12、18、24 天**時，各會寄送一件本月主題家具（一般物品、不綁定）到你的 **[信件](/mechanics/mail)**，其餘格子沒有獎品。2027 年 1 月的四件主題家具為**糖果盒、宮燈、鞭炮串、新春大鼓**（每月皆從 0 開始；2026 年 12 月起始預設已簽 5 天為特例）。若當月主題家具尚未公布，仍可正常簽到累計天數，公布後系統會依照該月已簽天數補寄；歷月主題家具一覽請參閱 **[每月簽到家具](/tools/monthly-sign-furniture)**。

### 新手衝刺

共 **18 格**，領完不會重置。第 1 格可獲得 **100** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" />、第 2 格 **20** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" />、第 3～17 格各 **10** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" />、第 18 格 **100** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" />，合計 **370** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **貓幣**。第 1、2、4 格各額外增加 **[朋友](/mechanics/friend)** 容量 **+2** 與 **[信標](/mechanics/beacon)** 容量 **+1**，第 6、8、10 格各額外增加 **[朋友](/mechanics/friend)** 容量 **+1**（合計朋友容量 **+9**、信標容量 **+3**）。

### 王者奉獻

當你本賽季的牌位點數達到 **3,500 以上**時可進行簽到；每一格會扣除一定牌位點數來兌換 **1 次** **[貓幣抽獎](/mechanics/raffle/coin)**（**會累積保底券**）。一個月最多可簽 **27 格**，換月後自動重新開始。第 `n` 格（`1 ≤ n ≤ 27`）扣除牌位點數為 `floor(200 + 300 × (n - 1) / 26)`（無條件捨去至整數），由第 1 格 **200 點**（第 2 格 **211 點**）逐格遞增至第 27 格 **500 點**，簽滿 27 格合計消耗 **9,438 點**。

::: details 查看第 1～27 天消耗明細

| 天數 | 扣除點數 | 天數 | 扣除點數 | 天數 | 扣除點數 |
| :---: | :---: | :---: | :---: | :---: | :---: |
| 第 1 天 | **200** | 第 10 天 | **303** | 第 19 天 | **407** |
| 第 2 天 | **211** | 第 11 天 | **315** | 第 20 天 | **419** |
| 第 3 天 | **223** | 第 12 天 | **326** | 第 21 天 | **430** |
| 第 4 天 | **234** | 第 13 天 | **338** | 第 22 天 | **442** |
| 第 5 天 | **246** | 第 14 天 | **350** | 第 23 天 | **453** |
| 第 6 天 | **257** | 第 15 天 | **361** | 第 24 天 | **465** |
| 第 7 天 | **269** | 第 16 天 | **373** | 第 25 天 | **476** |
| 第 8 天 | **280** | 第 17 天 | **384** | 第 26 天 | **488** |
| 第 9 天 | **292** | 第 18 天 | **396** | 第 27 天 | **500** |

:::

> [!TIP]
> 2026 年 10 月有限時開放的「開服慶典」簽到簿，目前已經結束。

<script setup>
import { withBase } from 'vitepress'
</script>
