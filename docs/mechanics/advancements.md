# 進度

輸入 `/advancements` 或點擊主選單「更多」第三排的 <img :src="withBase('/textures/item/menu/root/advancements.png')" width="18" alt="進度" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **進度**，即可開啟伺服器的進度介面。

<CatRealmAdvancementsGui view="tabs" />

## 進度樹預覽 {#advancement-tree}

<CatRealmAdvancementsGui view="tree" />

### 遊戲內進度樹操作與顯示說明

- 遊戲內**未完成**的項目顯示為**灰色框**，**已完成**的項目顯示為**金色框**；**Java 版與基岩版共用同一個選單**（基岩版沒有 `/geyser advancements`）。
- 分頁顯示根進度與「已完成 `x / y`」；尚未完成任何進度的分頁會顯示黑色輪廓「`？？？`」且無法點擊。
- 僅繪製看得到的進度（已完成的進度往下看得到**兩層**，隱藏進度完成前不顯示）；開著介面時完成新進度不會即時更新，須關掉重開。
- 將游標停在圖示上可查看標題、說明，以及「已完成」、「未完成」或「進度 `x / y`」。
- 若進度樹超出單一畫面大小，點擊畫面上下左右邊緣的區塊即可往該方向移動視角（點正中間不動，按 `Esc` 回到分頁）。

## 貓域進度

貓域分頁收錄了伺服器專屬的[簽到](/mechanics/sign)、[休閒跑酷](/mechanics/mode/leisure-parkour)與[陪玩](/mechanics/companion)等進度里程碑：

| 圖示 | 進度名稱 | 達成條件 |
| :---: | :--- | :--- |
| <img :src="withBase('/textures/item/menu/advancement/check_in_5d.png')" width="22" alt="日復一日" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **日復一日** | 「常態簽到」累計 **5 次** |
| <img :src="withBase('/textures/item/menu/advancement/check_in_30d.png')" width="22" alt="日積月累" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **日積月累** | 「常態簽到」累計 **30 次** |
| <img :src="withBase('/textures/item/menu/advancement/check_in_100d.png')" width="22" alt="經年累月" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **經年累月** | 「常態簽到」累計 **100 次** |
| <img :src="withBase('/textures/item/menu/advancement/check_in_300d.png')" width="22" alt="初心不忘" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **初心不忘** | 「常態簽到」累計 **300 次** |
| <img :src="withBase('/textures/item/menu/advancement/check_in_1000d.png')" width="22" alt="歷久彌堅" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **歷久彌堅** | 「常態簽到」累計 **1,000 次** |
| <img :src="withBase('/textures/block/stone_bricks.png')" width="22" alt="完美的「天空遺跡」跑酷" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **完美的「天空遺跡」跑酷** | 完全沒有使用傳送功能通關「休閒跑酷」的「**天空遺跡**」地圖 |
| <img :src="withBase('/textures/block/stone.png')" width="22" alt="完美的「石柱簇」跑酷" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **完美的「石柱簇」跑酷** | 完全沒有使用傳送功能通關「休閒跑酷」的「**石柱簇**」地圖 |
| <img :src="withBase('/textures/block/sculk.png')" width="22" alt="完美的「太空船」跑酷" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **完美的「太空船」跑酷** | 完全沒有使用傳送功能通關「休閒跑酷」的「**太空船**」地圖 |
| <img :src="withBase('/textures/block/mossy_cobblestone.png')" width="22" alt="完美的「中型地下城」跑酷" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **完美的「中型地下城」跑酷** | 完全沒有使用傳送功能通關「休閒跑酷」的「**中型地下城**」地圖 |
| <img :src="withBase('/textures/item/menu/advancement/perfect_parkours.png')" width="22" alt="矯若游龍" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **矯若游龍** | 完全沒有使用傳送功能通關「休閒跑酷」的**所有地圖** |
| <img :src="withBase('/textures/item/menu/advancement/companioned.png')" width="22" alt="結伴同行" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **結伴同行** | 第一次有人真的陪你玩 |
| <img :src="withBase('/textures/item/menu/advancement/accompany_1.png')" width="22" alt="伸出援手" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **伸出援手** | 第一次真的陪到 **1 位**玩家 |
| <img :src="withBase('/textures/item/menu/advancement/accompany_5.png')" width="22" alt="熱心嚮導" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **熱心嚮導** | 真的陪過 **5 位**不同的玩家 |
| <img :src="withBase('/textures/item/menu/advancement/accompany_20.png')" width="22" alt="識途老貓" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **識途老貓** | 真的陪過 **20 位**不同的玩家 |
| <img :src="withBase('/textures/item/menu/advancement/accompany_50.png')" width="22" alt="良師益友" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **良師益友** | 真的陪過 **50 位**不同的玩家 |
| <img :src="withBase('/textures/item/menu/advancement/accompany_100.png')" width="22" alt="貓域引路人" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **貓域引路人** | 真的陪過 **100 位**不同的玩家 |

> [!TIP]
> 「真的陪到」須在配對後兩人於 **48 格**內累積一起待滿 **10 分鐘**，且**雙方至少各發言 1 句**才會成立。

<script setup>
import { withBase } from 'vitepress'
</script>
