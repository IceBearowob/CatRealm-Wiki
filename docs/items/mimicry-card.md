---
aside: false
pageClass: mc-wide-doc
---

# 能力卡

<div class="mc-item-overview">
<div class="mc-item-intro">

能力卡是可以借用原版生物能力的專屬裝備道具，共收錄 **18 種**，透過開啟 **能力卡包** 隨機抽出。每張卡皆有專屬外觀、冷卻時間與耐久消耗，部分卡片在主手持有時還附帶被動能力或屬性弱點。

<div class="mc-block-showcase-group">
  <figure class="mc-block-showcase">
    <img :src="withBase('/textures/item/custom/mimicry_card_draw.png')" width="64" height="64" alt="能力卡包" style="width:64px;height:64px" />
    <figcaption>能力卡包</figcaption>
  </figure>
</div>

</div>
<div class="mc-item-infobox">

| 項目 | 資料 |
| :--- | :--- |
| 類型 | 裝備／消耗卡包 |
| 可堆疊數量 | 1 |
| 底材 | 獄髓劍（耐久 **1,001**） |
| 使用期限 | 無期限 |
| 正常遊玩是否可以獲得 | 可以 |

</div>
</div>

## 獲取方式

| 取得管道 | 價格／條件 | 綁定狀態 | 說明 |
| :--- | :--- | :---: | :--- |
| [**商店・零售**](/mechanics/shop/retail) | **1,000** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> 貓幣 | 未綁定 | 可透過 `/shop` 或指令購買，未綁定可轉贈他人 |
| [**新手初始化**](/mechanics/newbie-starter) | 首次登入迎新信件 | 綁定本人 | 隨「歡迎來到貓域！」[**信件**](/mechanics/mail) 附贈 × 1 |
| [**積分賽季王者獎勵**](/mechanics/rank-live/rank) | 換季結算達 **王者（3,000 點以上）** | 綁定本人 | 第 1～3 賽季結算信件附贈 × 1 |

### 開包稀有度機率

| 稀有度 | 機率 | 卡片數量 | 單張機率 | 收錄卡片 |
| :---: | :---: | :---: | :---: | :--- |
| **少見**（黃色） | **95%** | **9 種** | 約 `10.6%` | 烈焰使者、洞穴蜘蛛、苦力怕、遠古深海守衛、深海守衛、岩漿立方怪、蠹魚、史萊姆、蜘蛛 |
| **稀有**（水藍色） | **4%** | **6 種** | 約 `0.67%` | 旋風使者、終界使者、喚魔者、地獄幽靈、界伏蚌、凋零骷髏 |
| **史詩**（紫色） | **1%** | **3 種** | 約 `0.33%` | 終界龍、伏守者、凋零怪 |

> [!NOTE]
> 同一稀有度內每張卡片的出現權重相同。

## 使用方法

### 開啟能力卡包

- **開包方式**：主手拿著 **能力卡包** 按右鍵，卡包會直接變成抽到的能力卡。
- **綁定限制**：抽出的能力卡會**綁定開啟卡包的玩家**，他人持有不會產生任何效果；已綁定他人的卡包也僅限本人開啟。
- **場地限制**：在背包被隔離的場地（例如新手場地）內**無法開啟卡包**。
- **期限與堆疊**：能力卡**無使用期限**。

### 使用限制、耐久與鐵砧修復

- **僅限主手**：能力卡必須拿在**主手**才會生效（包含主動技能、近戰觸發與被動能力）。
- **冷卻與耐久**：每次發動會進入該卡片的獨立冷卻並扣除耐久度（上限 **1,001**）。剩餘耐久不足時會提示「`耐久度不足`」且無法發動；**創造模式不消耗耐久**。
- **底材與修復**：能力卡底材為 **獄髓劍**，可在鐵砧上使用 **獄髓錠** 修復（每個 **+250** 耐久）或透過 **修補** 附魔回填。

> [!WARNING] 鐵砧合併與誤食風險
> - **兩張能力卡不可在鐵砧或砂輪上合併。**
> - **切勿將獄髓劍放在鐵砧左格、能力卡放在右格**，否則能力卡會被當成材料直接消耗掉。

### 觸發方式分類

| 觸發方式 | 數量 | 能力卡 |
| :--- | :---: | :--- |
| **右鍵即時施放** | 9 種 | 烈焰使者、旋風使者、終界使者、喚魔者、地獄幽靈、界伏蚌、終界龍、伏守者、凋零怪 |
| **按住右鍵蓄力／引爆** | 3 種 | 苦力怕（1.5 秒引爆）、深海守衛（4 秒雷射）、遠古深海守衛（4 秒雷射） |
| **近戰命中觸發**（無右鍵技能） | 6 種 | 洞穴蜘蛛、岩漿立方怪、蠹魚、史萊姆、蜘蛛、凋零骷髏 |

## 其他

### 生物能力卡圖鑑

可使用稀有度篩選或輸入關鍵字搜尋名稱、技能效果、被動特性（如「摔落」、「氧氣」、「橫掃」、「生成實體」）與物品 ID（完整物品 ID 請見頁底）：

<CatRealmItemCatalog kind="mimicry-card" />

## 物品 ID

<div class="mc-data-table">

| 物品 | 物品 ID |
| :--- | :--- |
| <img :src="withBase('/textures/item/custom/mimicry_card_draw.png')" width="24" alt="能力卡包" /> **能力卡包** | `mimicry_card_draw` |

</div>

<CatRealmItemIds kind="mimicry-card" summary="展開查看生物能力卡物品 ID" />

---

相關頁面：[**商店・零售**](/mechanics/shop/retail)｜[**新手初始化**](/mechanics/newbie-starter)｜[**牌位**](/mechanics/rank-live/rank)｜[**知識指導**](/mechanics/knowledge)｜[**`/shop`**](/commands/shop)

<script setup>
import { withBase } from 'vitepress'
</script>
