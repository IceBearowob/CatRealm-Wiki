# 領地

玩家可透過主選單中的「領地」或 `/land` 介面進行管理與傳送。

本頁面介紹領地的基本規格與領地操作；其餘功能請參閱各子頁面：

- **[一格空島](/mechanics/land/one-block-island)**：每位玩家保底的初始領地、方塊再生與區塊解鎖說明
- **[領地設定](/mechanics/land/config)**：領地群組、領地配置與玩家權限說明
- **[領地綁定](/mechanics/land/bind)**：主世界與地獄／終界跨維度綁定規則
- **[區塊解鎖](/mechanics/land/chunk-unlock)**：領地向外擴充區塊的方式
- **[領地飛行](/mechanics/land/flight)**：領地飛行體力上限、恢復速率
- **[足跡](/mechanics/land/trail)**：離開領地後的限時足跡傳回與權限限制
- **[生物分離](/mechanics/land/detached)**：區塊生物數量上限保護與鑽石擴充階梯表
- **[領地抽選](/mechanics/land/odds)**：隨機領地抽選介面、空島出現機率、尺寸與維度分布
- **[特殊空島](/mechanics/land/special-islands)**：迷你終界主島等特殊空島取得與規則
- **[空島圖鑑](/guide/island)**：收錄各維度生態域空島圖鑑與解鎖進度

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

- **單塊領地範圍**：`1,024 × 1,024` 格（相當於 `64 × 64` 個區塊）。
- **持有數量上限**：每位玩家最多可擁有 **200 個**領地。
- **生成隨機領地費用**：每次需消耗 **1,000** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **貓幣**；同時間僅能生成一塊領地，須待生成與準備完成後方可傳送或生成下一塊。

> [!WARNING] 長期未登入清除機制
> 帳號若**超過一年未登入**，名下的領地將會被系統自動清除。

## 領地操作 {#land-operations}

選取單塊領地後可進行以下操作：

1. **傳送到領地**：傳送至該領地的中心點。
2. **修改領地圖示**：修改領地主介面中顯示的材質圖示。
3. **修改領地備註**：編輯顯示於該領地上的自訂備註文字。
4. **切換領地群組**：將該領地移至指定領地群組，套用該群組的配置與玩家權限（詳見 **[領地設定](/mechanics/land/config)**）。
5. **開始/結束追蹤領地**：開始/結束追蹤領地方向並顯示距離格數。
6. **提高分離上限**：消耗鑽石提高該領地每個區塊的生物分離上限（詳見 **[生物分離](/mechanics/land/detached)**）。
7. **綁定地獄的領地**：將主世界領地與地獄領地綁定以互通地獄傳送門（已綁定時會改為「解除綁定地獄的領地」，詳見 **[領地綁定](/mechanics/land/bind)**）。
8. **綁定終界的領地**：將主世界領地與終界領地綁定以互通終界傳送門（已綁定時會改為「解除綁定終界的領地」，詳見 **[領地綁定](/mechanics/land/bind)**）。
9. **刪除領地**：刪除該塊領地（刪除後**不會退還**生成費用與已購買的生物分離上限）。

若為舊版隨機空島，選單另會提供「**重新生成領地**」，可免費重新抽選一次（生成完成後原領地與其上物品、建築皆會刪除，原有綁定亦會解除）。

## 常用指令

以下為領地系統常用的指令一覽；其中 `<座標>` 參數格式為 `維度,X,Z`（例如 `normal,2,0`）：

- `/land`：開啟領地主介面。
- `/land create`：生成新的隨機領地。
- `/land total`：查看目前名下擁有的領地總數。
- `/land go <座標>`：倒數 **5 秒**後傳送至指定領地。
- `/land track <座標>`：開始或結束追蹤指定領地方向與距離。
- `/land remove <座標>`：刪除指定領地。
- `/land bind` / `/land unbind`：進行領地跨維度綁定或解除綁定。
- `/land groups`：檢視領地群組列表。
- `/land group <座標> <編號>`：將指定領地切換至對應編號的群組。
- `/land license` / `/land config`：調整領地權限或領地配置。
- `/land detached` / `/land odds`：查看生物分離數量或隨機領地抽選機率。

<script setup>
import { withBase } from 'vitepress'
</script>
