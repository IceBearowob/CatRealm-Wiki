# 零售

由主選單「更多」中的 <img :src="withBase('/textures/item/menu/root/shop.png')" width="18" alt="商店" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **商店** 右側進入 **零售**，即可使用貓幣直接購買伺服器專屬特殊道具與擬人化盔甲座靈魂。

## 零售介面

<CatRealmShopGui view="retail" />

## 購買規則

- 點擊欲購買的商品後輸入數量並確認付款即可購入，單次可購買 **1 個**至該物品的最大堆疊數。
- 買到的道具會直接放入背包，背包放不下時會掉落於腳邊。
- 在部分模式的場地內無法購買商店道具。

## 零售商品一覽（23 項）

| 圖示 | 商品名稱 | 單價（貓幣） | 用途與說明 |
| :---: | :--- | :---: | :--- |
| <img :src="withBase('/textures/item/custom/catnip.png')" width="22" alt="貓薄荷" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **貓薄荷** | **1** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | 可食用（不餓時亦可，回 1 點飢餓值、噁心 5 秒、幸運約 39 秒；站在地上吃才會原地坐下，受傷或蹲下站起）；對野生或自己養的貓右鍵（別人養的不行）使牠趴下 **40～60 秒**；對擬人化盔甲座右鍵第一次蹲下、第二次躺平（有靈魂的 **20 秒**後起來繼續活動；須有「使用實體」權限）；持有 [**龍哨子**](/items/nekodragon-whistle) 時也可讓對應 [**貓龍**](/creatures/nekodragon) 玩耍 |
| <img :src="withBase('/textures/item/custom/mimicry_card_draw.png')" width="22" alt="能力卡包" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **能力卡包** | **1,000** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | 未綁定，抽出 **18 種**生物能力卡之一（詳見 [**能力卡**](/items/mimicry-card)） |
| <img :src="withBase('/textures/block/custom/command_proxy__off.png')" width="24" alt="指令代理器" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **指令代理器** | **100** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | 放置前須先於鐵砧改名為欲執行的指令（開頭斜線可有可無；上方懸浮文字顯示「執行指令」與指令內容，未改名顯示「需要重新命名成指令內容才能執行」）；不蹲下右鍵時會跳出確認視窗，確認後以點擊者自身身分執行（離開方塊 **16 格**以上取消），執行成功會亮一下；挖起保留名稱 |
| <img :src="withBase('/textures/block/custom/enderman_exile_core__off.png')" width="24" alt="終界使者放逐核心" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **終界使者放逐核心** | **500** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | 放置後約每 **5 秒**亮起一次，移除 **64 格**內最近一隻**未命名**的終界使者（無掉落物與經驗，拉出靈魂火焰粒子線）；**終界內不會作用** |
| <img :src="withBase('/textures/block/custom/bat_exile_core__off.png')" width="24" alt="蝙蝠放逐核心" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **蝙蝠放逐核心** | **300** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | 放置後暗約 4 秒、亮約 1 秒輪流循環；亮起時移除 **64 格**內最近一隻**未命名**的蝙蝠（無掉落物與經驗，並拉出粒子線），全維度有效 |
| <img :src="withBase('/textures/item/custom/humanoid_armor_stand.png')" width="22" alt="盔甲座擬人化" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **盔甲座擬人化** | **200** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | 對已裝手臂的盔甲座右鍵轉換為以自身皮膚呈現的擬人化模型，保留裝備、名稱與迷你體型（須有「使用實體」與「生成實體」權限）；**不會被推動**，擁有 **15 點生命**，僅玩家攻擊、箭、三叉戟、火球、爆炸、火焰、重錘等傷害打得傷（怪物近戰打不傷），被打掉時連**盔甲座本身**及加裝道具、靈魂與裝備都會掉回 |
| <img :src="withBase('/textures/item/custom/armor_stand_arms.png')" width="22" alt="盔甲座手臂" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **盔甲座手臂** | **100** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | 對無手臂的盔甲座右鍵安裝手臂（須有「使用實體」權限，打掉盔甲座會掉落）；是將盔甲座**擬人化**的前置道具 |
| <img :src="withBase('/textures/item/custom/armor_stand_miniaturize.png')" width="22" alt="盔甲座迷你化" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **盔甲座迷你化** | **100** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | 對一般大小的盔甲座右鍵縮小為小盔甲座（須有「使用實體」權限，打掉時掉落）；擬人化後也會維持縮小體型 |
| <img :src="withBase('/textures/item/custom/item_frame_transparent_masking.png')" width="22" alt="物品展示框透明遮罩" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **物品展示框透明遮罩** | **50** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | 對已放入物品的展示框（含發光展示框）右鍵使其透明（須有「使用實體」權限）；無法再轉動展示物，不蹲下右鍵可直接開啟後方容器（在他人領地開容器須「**使用方塊**」權限，拿放物品才須「**改變容器**」權限）；打掉物品時展示框會**變回看得見**並退回遮罩（創造模式不掉），打掉整個展示框也會退回 |
| <img :src="withBase('/textures/item/custom/map_uncopyable_ingredient.png')" width="22" alt="地圖不可複製化材料" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **地圖不可複製化材料** | **10** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | 於工作台與已繪製地圖合成（不限格位），使地圖多一行紅字「不可複製」，此後無法於工作台、製圖台或合成器複製，也**不能再拿去合成一次** |
| <img :src="withBase('/textures/item/custom/humanoid_armor_stand_spirit_guardian.png')" width="22" alt="擬人化盔甲座靈魂（守衛）" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **擬人化盔甲座靈魂（守衛）** | **700** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | 平常站守家中，會主動攻擊範圍內的敵對生物（依生物當下是否敵對判定，不會因寵物／中立角色具怪物外形而攻擊），被打時也會還手 |
| <img :src="withBase('/textures/item/custom/humanoid_armor_stand_spirit_hostile.png')" width="22" alt="擬人化盔甲座靈魂（敵對）" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **擬人化盔甲座靈魂（敵對）** | **700** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | 平常站在家中，會主動攻擊範圍內的玩家，被打時也會還手 |
| <img :src="withBase('/textures/item/custom/humanoid_armor_stand_spirit_wandering.png')" width="22" alt="擬人化盔甲座靈魂（閒逛）" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **擬人化盔甲座靈魂（閒逛）** | **300** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | 在家的附近四處走動、東張西望 |
| <img :src="withBase('/textures/item/custom/humanoid_armor_stand_spirit_mischievous.png')" width="22" alt="擬人化盔甲座靈魂（調皮）" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **擬人化盔甲座靈魂（調皮）** | **300** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | 繞到未注視它的玩家背後偷襲一下後逃跑，被看到時也會逃開 |
| <img :src="withBase('/textures/item/custom/humanoid_armor_stand_spirit_timid.png')" width="22" alt="擬人化盔甲座靈魂（膽小）" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **擬人化盔甲座靈魂（膽小）** | **300** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | 附近有玩家就會逃跑，被逼到角落時會發抖 |
| <img :src="withBase('/textures/item/custom/humanoid_armor_stand_spirit_enthusiastic.png')" width="22" alt="擬人化盔甲座靈魂（熱情）" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **擬人化盔甲座靈魂（熱情）** | **300** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | 跟隨在最近玩家身邊約 **2 格**處，被注視時會開心地跳躍 |
| <img :src="withBase('/textures/item/custom/humanoid_armor_stand_spirit_grumpy.png')" width="22" alt="擬人化盔甲座靈魂（討厭）" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **擬人化盔甲座靈魂（討厭）** | **300** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | 會故意擋在玩家前進方向前方，遭玩家攻擊時會還手一下 |
| <img :src="withBase('/textures/item/custom/humanoid_armor_stand_spirit_watchful.png')" width="22" alt="擬人化盔甲座靈魂（目視）" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **擬人化盔甲座靈魂（目視）** | **100** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | 站在家中注視附近的玩家 |
| <img :src="withBase('/textures/block/custom/power_disable_alarm__off.png')" width="24" alt="電源中斷警報器" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **電源中斷警報器** | **100** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | 免接紅石自動閃爍方塊：伺服器排定重啟且倒數剩 **3 分鐘以內**時，每 **0.5 秒**亮暗交替閃爍 |
| <img :src="withBase('/textures/block/custom/power_enable_alarm__off.png')" width="24" alt="電源恢復警報器" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **電源恢復警報器** | **100** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | 免接紅石自動閃爍方塊：伺服器開機超過 **3 分鐘**且無重啟倒數時持續閃爍 |
| <img :src="withBase('/textures/block/custom/landmark__off.png')" width="24" alt="地標" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **地標** | **300** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | 放置前可於鐵砧改名作為顯示文字；通上紅石訊號後，**64 格**內玩家可隔牆看到方塊上方 3 格上下跳的圖示與水藍色名稱（未改名顯示「地標」；4 格內不顯示、4～8 格漸顯；挖起保留名稱） |
| <img :src="withBase('/textures/block/custom/arrow_block__up__off.png')" width="24" alt="箭頭方塊" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **箭頭方塊** | **5** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | 裝飾方塊。放置時依視線決定朝向（往下看朝上、往上看朝下、平視朝面向的反方向）；通上紅石訊號時會發亮 |
| <img :src="withBase('/textures/item/custom/silent_mob_needle.png')" width="22" alt="生物靜音針" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **生物靜音針** | **50** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | 對生物右鍵使其不再發出聲音（須有「使用實體」權限，不可對玩家或已靜音生物使用）；插上後無法拔除，僅在該生物死亡時掉落歸還 |

> [!TIP]
> 除「能力卡包」外，其餘對實體或盔甲座使用的消耗型道具，在**創造模式**下不會消耗數量。

### 擬人化盔甲座靈魂共通規則

- 對**擬人化盔甲座**右鍵安裝靈魂即可賦予個性並開始活動（須有「使用實體」與「生成實體」權限）。每座僅能裝 **1 個**靈魂（打掉盔甲座可收回並更換）；以安裝處為「家」於 **32 格**內活動，僅會理會生存或冒險模式的玩家。
- 攻擊時會使用手上持有的武器，傷害、附魔與耐久消耗皆依武器本身計算；空手攻擊傷害為 **1 點**。對裝有靈魂的擬人化盔甲座使用**貓薄荷**會使其暫停活動 **20 秒**。

## 能力卡系統

商店售出的**能力卡包**（**未綁定**、可轉贈他人）主手右鍵即可抽出 **18 種**生物能力卡之一；完整的開包規則、稀有度機率、綁定與耐久限制、鐵砧修復風險及全部卡片效果一覽，請參閱 [**能力卡**](/items/mimicry-card)。

<script setup>
import { withBase } from 'vitepress'
</script>
