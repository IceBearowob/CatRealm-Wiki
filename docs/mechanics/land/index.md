# 領地

玩家可透過主選單中的「領地」介面進行管理與傳送。

本頁面介紹領地的基本規格與領地操作；其餘功能請參閱各子頁面：

| 子頁面 | 內容說明 |
| :--- | :--- |
| **[一格空島](/mechanics/land/one-block-island)** | 每位玩家保底的初始領地、方塊再生與區塊解鎖說明 |
| **[領地設定](/mechanics/land/config)** | 領地群組、領地配置與玩家權限說明 |
| **[領地綁定](/mechanics/land/bind)** | 主世界與地獄／終界跨維度綁定規則 |
| **[區塊解鎖](/mechanics/land/chunk-unlock)** | 領地向外擴充區塊的方式 |
| **[領地飛行](/mechanics/land/flight)** | 領地飛行體力上限、恢復速率 |
| **[足跡](/mechanics/land/trail)** | 離開領地後的限時足跡傳回與權限限制 |
| **[生物分離](/mechanics/land/detached)** | 區塊生物數量上限保護與鑽石擴充階梯表 |
| **[領地抽選](/mechanics/land/odds)** | 隨機領地抽選介面、空島出現機率、尺寸與維度分布 |
| **[特殊空島](/mechanics/land/special-islands)** | 迷你終界主島等特殊空島取得與規則 |
| **[空島圖鑑](/guide/island)** | 收錄各維度生態域空島圖鑑與解鎖進度 |

## 領地主介面

<CatRealmLandGui view="main" />

### 圖示說明

| 圖示 | 介面項目 | 說明 |
| :---: | :--- | :--- |
| <img :src="withBase('/textures/block/grass_block.png')" width="22" alt="草地方塊" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> <img :src="withBase('/textures/block/bedrock.png')" width="22" alt="基岩" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **領地槽位** | 每頁最多顯示 `9 × 4`（36 格）領地；會依所選材質顯示，點擊可傳送或操作領地 |
| <img :src="withBase('/textures/item/menu/add_on.png')" width="22" alt="生成新的隨機領地" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **生成新的隨機領地** | 消耗 **1,000 貓幣**抽選生態域或結構空島，可於 **[領地抽選](/mechanics/land/odds)** 介面查看各空島機率 |
| <img :src="withBase('/textures/item/menu/location_on.png')" width="22" alt="所在領地狀態" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **所在領地狀態** | 顯示目前所在領地的座標（`LX / LZ`）、已賦予權限的玩家數量，以及各項領地配置的開關狀態，點選可以調整當前位置領地群組配置與玩家權限（詳見 **[領地設定](/mechanics/land/config)**） |
| <img :src="withBase('/textures/item/menu/option.png')" width="22" alt="領地群組" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **領地群組** | 開啟領地群組列表，管理各群組的配置與玩家權限（詳見 **[領地設定](/mechanics/land/config)**） |
| <img :src="withBase('/textures/item/menu/last_page_off.png')" width="22" alt="領地上頁" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> <img :src="withBase('/textures/item/menu/next_page_on.png')" width="22" alt="領地下頁" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **上頁 / 下頁** | 切換瀏覽不同分頁的領地列表 |

## 基本規格與限制

主世界、地獄與終界三個維度全為純虛空（沒有自然生成的地形、礦脈或結構）；各塊領地之間相隔一整格空領地格（**中心相距 `2,048` 格**），方塊、流體、生物與其他實體永久隔離。領地內會顯示以中心為基準、寬 `1,024` 格的世界邊界，無法走或飛到別塊領地，須透過傳送往來；無領地處一般玩家不可停留且不會生成生物。

單塊領地範圍為 `1,024 × 1,024` 格（相當於 `64 × 64` 個區塊），每位玩家最多可擁有 **200 個**領地。每次生成隨機領地需消耗 **1,000** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **貓幣**，且同時間僅能生成一塊領地，須待生成與準備完成後方可傳送或生成下一塊。若待在別人的領地時失去「傳送到此處」權限，玩家會被遣返至重生點所在或最早建立的領地。

> [!WARNING] 長期未登入清除機制
> 帳號若超過 **365 天**未登入，名下的領地將會被系統自動清除；超過 **350 天**未上線時，Discord 群組會發出領地即將重置的提醒，並標記「已綁定 Discord、為其朋友且在該領地有管理員權限」的玩家。

## 領地操作 {#land-operations}

選取單塊領地後可進行以下操作：

| 操作 | 說明 |
| :--- | :--- |
| **傳送到領地** | 倒數 **5 秒**後傳送至該領地的中心點 |
| **修改領地圖示** | 開啟圖示選擇介面（不再隨機更換）：物品依創造模式分類排列，點進分類後用上頁、下頁瀏覽；並設有「家具」、「玩偶」、「魔法」、「海鮮」與「賽季武器」等貓域特殊物品分類 |
| **修改領地備註** | 編輯顯示於該領地上的自訂備註文字 |
| **切換領地群組** | 將該領地移至指定領地群組，套用該群組的配置與玩家權限（詳見 **[領地設定](/mechanics/land/config)**） |
| **開始/結束追蹤領地** | 開始/結束追蹤領地方向並顯示距離格數 |
| **提高分離上限** | 消耗鑽石提高該領地每個區塊的生物分離上限（詳見 **[生物分離](/mechanics/land/detached)**） |
| **綁定地獄的領地** | 將主世界領地與地獄領地綁定以互通地獄傳送門（已綁定時會改為「解除綁定地獄的領地」，詳見 **[領地綁定](/mechanics/land/bind)**） |
| **綁定終界的領地** | 將主世界領地與終界領地綁定以互通終界傳送門（已綁定時會改為「解除綁定終界的領地」，詳見 **[領地綁定](/mechanics/land/bind)**） |
| **刪除領地** | 刪除該塊領地（刪除後**不會退還**生成費用與已購買的生物分離上限） |

若為舊版隨機空島，選單另會提供「**重新生成領地**」，可免費重新抽選一次（維度也會重抽；生成完成後原領地與其上物品、建築皆會刪除，原有綁定亦會解除，但原本的**群組、備註、自訂圖示與分離上限會保留**）。

<script setup>
import { withBase } from 'vitepress'
</script>
