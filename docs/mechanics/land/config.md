# 領地設定

領地的保護規則與成員權限皆是透過**領地群組**統一管理，可於領地主介面內調整。

## 領地群組

領地的「配置」與「權限」以**領地群組**為單位共用；將多塊領地指定到同一個群組，即可一次套用相同設定。玩家初始擁有 **1 個**群組（新取得的領地預設放在第 1 個群組），最多可持有 **64 個**群組，購買新群組每組需消耗 **100 貓幣**。群組可以隨時重新命名，單塊領地也能切換至不同群組，但**群組不能刪除**。

## 領地配置

領地配置控制領地內的環境與生物互動規則；圖示帶有金色外框代表**開啟**、灰色代表**關閉**。須具備管理員權限才能調整。下圖為新建領地群組的預設狀態：

<CatRealmLandGui view="config" />

| 圖示 | 配置名稱 | 預設狀態 | 說明 |
| :---: | :--- | :---: | :--- |
| <img :src="withBase('/textures/item/menu/land/config/safe_bound_on.png')" width="22" alt="隔離的空間" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **隔離的空間** | **開啟** | 傳送進出時不能帶實體（肩上鸚鵡會放下、坐騎與乘客會分開、拴繩在原地斷掉）；須兩邊領地皆關閉時，才能帶著寵物、坐騎、肩上的鸚鵡與拴繩牽著的生物移動 |
| <img :src="withBase('/textures/item/menu/land/config/fire_tick_on.png')" width="22" alt="火蔓延及自然熄滅" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **火蔓延及自然熄滅** | **關閉** | 關閉時火不會蔓延、不會燒壞方塊、雷不會引火，且已放的火不會自然熄滅 |
| <img :src="withBase('/textures/item/menu/land/config/do_insomnia_on.png')" width="22" alt="夜魅在夜晚生成" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **夜魅在夜晚生成** | **開啟** | 控制夜晚未入睡時是否會在領地內自然生成夜魅 |
| <img :src="withBase('/textures/item/menu/land/config/mob_spawning_on.png')" width="22" alt="生物生成" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **生物生成** | **開啟** | 控制領地內的自然生物生成（不包含生怪磚與伏守者） |
| <img :src="withBase('/textures/item/menu/land/config/mob_build_on.png')" width="22" alt="生物建造" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **生物建造** | **開啟** | 允許村民種植農作物、雪人造雪與終界使者放置方塊 |
| <img :src="withBase('/textures/item/menu/land/config/mob_destroy_on.png')" width="22" alt="生物破壞" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **生物破壞** | **開啟** | 允許村民採收農作物、凋零怪破壞方塊、終界使者拿取方塊，以及箭等投擲物打壞懸掛物（包含玩家射出的投擲物） |
| <img :src="withBase('/textures/item/menu/land/config/do_explodes_on.png')" width="22" alt="爆炸" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **爆炸** | **關閉** | 關閉時 TNT 與苦力怕不會破壞方塊，也不會炸傷受保護的生物 |
| <img :src="withBase('/textures/item/menu/land/config/trample_farmland_on.png')" width="22" alt="踩踏耕地" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **踩踏耕地** | **開啟** | 控制玩家或實體踩踏耕地時是否會將耕地踏回泥土 |
| <img :src="withBase('/textures/item/menu/land/config/do_snowpack_on.png')" width="22" alt="自然積雪" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **自然積雪** | **開啟** | 控制下雪天氣時領地地表是否自然堆積雪層 |

## 領地權限

領地權限分為**所有人預設權限**與**個別玩家權限**兩層設定。所有人預設權限套用於所有未單獨覆寫權限的訪客玩家，共 12 項可調，預設僅開啟「傳送到此處」與「自由飛行」；個別玩家權限則可針對特定玩家單獨開啟、關閉或恢復「使用預設值」，也能點擊右側 <img :src="withBase('/textures/item/menu/delete_on.png')" width="18" alt="撤銷全部權限" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **撤銷全部權限**。第 13 項「管理員」**僅提供於個別玩家權限中**，不包含在所有人預設權限內。

領地擁有者永遠擁有該領地的全部權限。生物保護方面，沒取名的敵對生物誰都能打，其餘生物則受保護；自己馴服的寵物不需權限即可互動，而寵物龍（[**貓龍**](/creatures/nekodragon)）替主人出手時會照主人權限計算（攻擊受保護生物須「攻擊非敵對實體」權限且主人在線）。

可於上方按鈕切換檢視**所有人預設權限**與**特定玩家權限**：

<CatRealmLandGui view="license" />

| 圖示 | 權限名稱 | 所有人預設 | 說明 |
| :---: | :--- | :---: | :--- |
| <img :src="withBase('/textures/item/menu/land/license/build_on.png')" width="22" alt="建造方塊" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **建造方塊** | **關閉** | 允許於領地內放置方塊（含點火） |
| <img :src="withBase('/textures/item/menu/land/license/use_on.png')" width="22" alt="使用方塊" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **使用方塊** | **關閉** | 允許開啟容器、按下按鈕、切換控制桿、開啟**透明物品展示框後方容器**，以及使用工作台、附魔台、鐵砧、鍛造台、砂輪、切石機、製圖台、織布機等不留存物品的方塊 |
| <img :src="withBase('/textures/item/menu/land/license/attack_on.png')" width="22" alt="攻擊非敵對實體" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **攻擊非敵對實體** | **關閉** | 允許攻擊友善／中立生物、破壞盔甲座與使用水桶撈魚 |
| <img :src="withBase('/textures/item/menu/land/license/teleport_on.png')" width="22" alt="傳送到此處" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **傳送到此處** | **開啟** | 允許透過傳送功能或死亡重生來到此領地；**沒有此權限時無法待在別人的領地** |
| <img :src="withBase('/textures/item/menu/land/license/destroy_on.png')" width="22" alt="破壞方塊" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **破壞方塊** | **關閉** | 允許於領地內挖掘與破壞方塊 |
| <img :src="withBase('/textures/item/menu/land/license/spawn_on.png')" width="22" alt="生成實體" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **生成實體** | **關閉** | 允許於領地內使用生怪蛋、放置船隻／礦車或召喚 [**貓龍**](/creatures/nekodragon) 等生成實體 |
| <img :src="withBase('/textures/item/menu/land/license/interact_on.png')" width="22" alt="使用實體" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **使用實體** | **關閉** | 允許與村民交易、為綿羊剪羊毛等實體互動 |
| <img :src="withBase('/textures/item/menu/land/license/fly_on.png')" width="22" alt="自由飛行" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **自由飛行** | **開啟** | 允許於領地內進行仿創造模式飛行（會消耗領地飛行體力） |
| <img :src="withBase('/textures/item/menu/land/license/container_on.png')" width="22" alt="改變容器" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **改變容器** | **關閉** | 允許從容器取出或放入物品、更改告示牌內容，以及**設定原版信標（烽火台）效果** |
| <img :src="withBase('/textures/item/menu/land/license/drop_on.png')" width="22" alt="丟出物品" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **丟出物品** | **關閉** | 允許於領地內丟棄物品 |
| <img :src="withBase('/textures/item/menu/land/license/pvp_on.png')" width="22" alt="玩家攻擊玩家" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **玩家攻擊玩家** | **關閉** | 雙方玩家皆須在受擊者所在領地擁有此權限才能互相攻擊（含魔法攻擊，同房隊友不會互傷） |
| <img :src="withBase('/textures/item/menu/land/license/waypoint_on.png')" width="22" alt="設置傳送點" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **設置傳送點** | **關閉** | 允許使用床、重生錨、信標等設置傳送點 |
| <img :src="withBase('/textures/item/menu/land/license/admin_on.png')" width="22" alt="管理員" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **管理員** | **關閉** | 允許編輯群組的成員與配置、提高分離上限、解鎖空島的區塊（只能在玩家權限設置） |

<script setup>
import { withBase } from 'vitepress'
</script>
