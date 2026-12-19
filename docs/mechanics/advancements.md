# 進度

點擊主選單「更多」第三排的 <img :src="withBase('/textures/item/menu/root/advancements.png')" width="18" alt="進度" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **進度**，即可開啟伺服器的進度介面。Java 版與基岩版玩家看到的是同一套選單介面（基岩版不提供 `/geyser advancements`）。

## 分頁與進度樹介面

### 分頁總覽

<CatRealmAdvancementsGui view="tabs" />

進入進度選單的第一層共分為 **6 個分頁**：

- **Minecraft（故事）**、**地獄**、**終界**、**冒險**、**農牧**，以及 <img :src="withBase('/textures/item/menu/advancement/root.png')" width="18" alt="貓域進度" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **貓域**。
- 每個分頁會顯示對應的根進度與目前進度「已完成 `x / y`」；若某個分頁尚未完成任何進度，圖示會顯示為黑色輪廓的「`？？？`」，且暫時無法點入。

### 進度樹操作與顯示規則

- **版面與連線**：點入分頁後整個箱子介面即為該分頁的進度樹，根進度固定在最左側，並依照 Java 版進度畫面順序逐格排列與以線條連接。
- **圖示外框與狀態**：**未完成**的項目顯示為**灰色框**，**已完成**的項目顯示為**金色框**；將游標停在圖示上可查看標題、說明，以及「已完成」、「未完成」或「進度 `x / y`」。
- **畫面平移與返回**：若進度樹超出單一畫面大小，點擊畫面上下左右邊緣的區塊即可往該方向移動視角（正中央保持不動）；按 `Esc` 可返回分頁列表。
- **可見範圍與更新時機**：介面只會繪製目前看得到的進度（已完成的進度往下可看見兩層，隱藏進度在完成前不會顯示）；若在進度畫面開啟期間達成新進度，畫面不會即時更新，關閉後重新開啟才會看到最新狀態。

## 貓域專屬進度一覽

### 貓域專屬進度樹 {#catrealm-tree}

<CatRealmAdvancementsGui view="catrealm" />

貓域分頁收錄了伺服器專屬的簽到、休閒跑酷與陪玩等進度里程碑：

### 常態簽到系列（[簽到](/mechanics/sign)）

| 圖示 | 進度名稱 | 達成條件 |
| :---: | :--- | :--- |
| <img :src="withBase('/textures/item/menu/advancement/check_in_5d.png')" width="22" alt="日復一日" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **日復一日** | 「常態簽到」累計 **5 次** |
| <img :src="withBase('/textures/item/menu/advancement/check_in_30d.png')" width="22" alt="日積月累" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **日積月累** | 「常態簽到」累計 **30 次** |
| <img :src="withBase('/textures/item/menu/advancement/check_in_100d.png')" width="22" alt="經年累月" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **經年累月** | 「常態簽到」累計 **100 次** |
| <img :src="withBase('/textures/item/menu/advancement/check_in_300d.png')" width="22" alt="初心不忘" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **初心不忘** | 「常態簽到」累計 **300 次** |
| <img :src="withBase('/textures/item/menu/advancement/check_in_1000d.png')" width="22" alt="歷久彌堅" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **歷久彌堅** | 「常態簽到」累計 **1,000 次** |

### 休閒跑酷系列（[休閒跑酷](/mechanics/mode/leisure-parkour)）

| 圖示 | 進度名稱 | 達成條件 |
| :---: | :--- | :--- |
| <img :src="withBase('/textures/item/menu/advancement/perfect_parkours.png')" width="22" alt="矯若游龍" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **完美的各張地圖跑酷** | 完全沒有使用傳送功能通關「休閒跑酷」的單張地圖（包含**中型地下城**、**天空遺跡**、**太空船**、**石柱簇**） |
| <img :src="withBase('/textures/item/menu/advancement/perfect_parkours.png')" width="22" alt="矯若游龍" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **矯若游龍** | 完全沒有使用傳送功能通關「休閒跑酷」的**所有地圖** |

### 陪玩系列（[陪玩](/mechanics/companion)）

| 圖示 | 進度名稱 | 達成條件 |
| :---: | :--- | :--- |
| <img :src="withBase('/textures/item/menu/advancement/companioned.png')" width="22" alt="結伴同行" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **結伴同行** | 第一次有人真的陪你玩 |
| <img :src="withBase('/textures/item/menu/advancement/accompany_1.png')" width="22" alt="伸出援手" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **伸出援手** | 第一次真的陪到 **1 位**玩家 |
| <img :src="withBase('/textures/item/menu/advancement/accompany_5.png')" width="22" alt="熱心嚮導" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **熱心嚮導** | 真的陪過 **5 位**不同的玩家 |
| <img :src="withBase('/textures/item/menu/advancement/accompany_20.png')" width="22" alt="識途老貓" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **識途老貓** | 真的陪過 **20 位**不同的玩家 |
| <img :src="withBase('/textures/item/menu/advancement/accompany_50.png')" width="22" alt="良師益友" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **良師益友** | 真的陪過 **50 位**不同的玩家 |
| <img :src="withBase('/textures/item/menu/advancement/accompany_100.png')" width="22" alt="貓域引路人" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **貓域引路人** | 真的陪過 **100 位**不同的玩家 |

> [!TIP]
> 「真的陪到」須在配對後兩人於 **48 格**內累積一起待滿 **10 分鐘**，且**雙方至少各發言 1 句**才會成立（詳見 **[陪玩](/mechanics/companion)**）。

<script setup>
import { withBase } from 'vitepress'
</script>
