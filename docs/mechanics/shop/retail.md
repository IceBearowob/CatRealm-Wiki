# 零售

由主選單「更多」中的 <img :src="withBase('/textures/item/menu/root/shop.png')" width="18" alt="商店" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **商店** 右側進入 **零售**，即可使用貓幣直接購買伺服器專屬特殊道具與擬人化盔甲座靈魂。

## 零售介面

<CatRealmShopGui view="retail" />

## 購買規則

- 點擊欲購買的商品後輸入數量並確認付款即可購入，單次可購買 **1 個**至該物品的最大堆疊數。
- 買到的道具會直接放入背包，背包放不下時會掉落於腳邊。
- 在部分模式的場地內無法購買商店道具。

## 零售商品一覽（23 項）

各類商品的完整機制、權限條件、返還規則與物品 ID 請點選商品名稱前往對應專頁查看：

| 圖示 | 商品名稱 | 單價（貓幣） | 用途簡述 |
| :---: | :--- | :---: | :--- |
| <img :src="withBase('/textures/item/custom/catnip.png')" width="22" alt="貓薄荷" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | [**貓薄荷**](/items/catnip) | **1** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | 可食用，或與貓、擬人化盔甲座及 [**貓龍**](/creatures/nekodragon) 互動 |
| <img :src="withBase('/textures/item/custom/mimicry_card_draw.png')" width="22" alt="能力卡包" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | [**能力卡包**](/items/mimicry-card) | **1,000** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | 未綁定，抽出 **18 種**生物能力卡之一 |
| <img :src="withBase('/textures/block/custom/command_proxy__off.png')" width="24" alt="指令代理器" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | [**指令代理器**](/items/command-proxy) | **100** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | 鐵砧改名綁定指令，玩家確認後以自身身分執行 |
| <img :src="withBase('/textures/block/custom/enderman_exile_core__off.png')" width="24" alt="終界使者放逐核心" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | [**終界使者放逐核心**](/items/exile-core) | **500** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | 定期移除 **64 格**內未命名終界使者（終界無效） |
| <img :src="withBase('/textures/block/custom/bat_exile_core__off.png')" width="24" alt="蝙蝠放逐核心" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | [**蝙蝠放逐核心**](/items/exile-core) | **300** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | 定期移除 **64 格**內未命名蝙蝠（全維度有效） |
| <img :src="withBase('/textures/item/custom/humanoid_armor_stand.png')" width="22" alt="盔甲座擬人化" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | [**盔甲座擬人化**](/items/humanoid-armor-stand) | **200** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | 將已裝手臂的盔甲座轉為自身皮膚的玩家模型 |
| <img :src="withBase('/textures/item/custom/armor_stand_arms.png')" width="22" alt="盔甲座手臂" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | [**盔甲座手臂**](/items/humanoid-armor-stand) | **100** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | 為盔甲座安裝手臂（擬人化前置道具） |
| <img :src="withBase('/textures/item/custom/armor_stand_miniaturize.png')" width="22" alt="盔甲座迷你化" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | [**盔甲座迷你化**](/items/humanoid-armor-stand) | **100** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | 將一般盔甲座縮小為迷你體型 |
| <img :src="withBase('/textures/item/custom/item_frame_transparent_masking.png')" width="22" alt="物品展示框透明遮罩" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | [**物品展示框透明遮罩**](/items/utility-items) | **50** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | 使展示框透明，可直接穿透開啟後方容器 |
| <img :src="withBase('/textures/item/custom/map_uncopyable_ingredient.png')" width="22" alt="地圖不可複製化材料" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | [**地圖不可複製化材料**](/items/utility-items) | **10** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | 與已繪製地圖合成，使其無法被複製 |
| <img :src="withBase('/textures/item/custom/humanoid_armor_stand_spirit_guardian.png')" width="22" alt="擬人化盔甲座靈魂（守衛）" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | [**擬人化盔甲座靈魂（守衛）**](/items/humanoid-armor-stand-spirit) | **700** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | 站守家中，主動攻擊範圍內的敵對生物 |
| <img :src="withBase('/textures/item/custom/humanoid_armor_stand_spirit_hostile.png')" width="22" alt="擬人化盔甲座靈魂（敵對）" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | [**擬人化盔甲座靈魂（敵對）**](/items/humanoid-armor-stand-spirit) | **700** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | 站在家中，主動攻擊範圍內的玩家 |
| <img :src="withBase('/textures/item/custom/humanoid_armor_stand_spirit_wandering.png')" width="22" alt="擬人化盔甲座靈魂（閒逛）" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | [**擬人化盔甲座靈魂（閒逛）**](/items/humanoid-armor-stand-spirit) | **300** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | 在家附近四處走動、東張西望 |
| <img :src="withBase('/textures/item/custom/humanoid_armor_stand_spirit_mischievous.png')" width="22" alt="擬人化盔甲座靈魂（調皮）" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | [**擬人化盔甲座靈魂（調皮）**](/items/humanoid-armor-stand-spirit) | **300** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | 偷襲未注視牠的玩家後逃跑 |
| <img :src="withBase('/textures/item/custom/humanoid_armor_stand_spirit_timid.png')" width="22" alt="擬人化盔甲座靈魂（膽小）" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | [**擬人化盔甲座靈魂（膽小）**](/items/humanoid-armor-stand-spirit) | **300** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | 見到附近玩家就逃跑，被逼到角落會發抖 |
| <img :src="withBase('/textures/item/custom/humanoid_armor_stand_spirit_enthusiastic.png')" width="22" alt="擬人化盔甲座靈魂（熱情）" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | [**擬人化盔甲座靈魂（熱情）**](/items/humanoid-armor-stand-spirit) | **300** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | 跟隨最近玩家，被注視時會跳躍 |
| <img :src="withBase('/textures/item/custom/humanoid_armor_stand_spirit_grumpy.png')" width="22" alt="擬人化盔甲座靈魂（討厭）" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | [**擬人化盔甲座靈魂（討厭）**](/items/humanoid-armor-stand-spirit) | **300** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | 擋在玩家前進方向前方，被打會還手 |
| <img :src="withBase('/textures/item/custom/humanoid_armor_stand_spirit_watchful.png')" width="22" alt="擬人化盔甲座靈魂（目視）" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | [**擬人化盔甲座靈魂（目視）**](/items/humanoid-armor-stand-spirit) | **100** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | 站在家中注視附近的玩家 |
| <img :src="withBase('/textures/block/custom/power_disable_alarm__off.png')" width="24" alt="電源中斷警報器" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | [**電源中斷警報器**](/items/power-alarm) | **100** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | 重啟倒數 **3 分鐘內**自動閃爍 |
| <img :src="withBase('/textures/block/custom/power_enable_alarm__off.png')" width="24" alt="電源恢復警報器" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | [**電源恢復警報器**](/items/power-alarm) | **100** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | 開機超過 **3 分鐘**且無重啟倒數時持續閃爍 |
| <img :src="withBase('/textures/block/custom/landmark__off.png')" width="24" alt="地標" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | [**地標**](/items/utility-items) | **300** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | 通紅石後隔牆顯示上方圖示與名稱 |
| <img :src="withBase('/textures/block/custom/arrow_block__up__off.png')" width="24" alt="箭頭方塊" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | [**箭頭方塊**](/items/utility-items) | **5** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | 依視線決定朝向的裝飾方塊，通紅石發亮 |
| <img :src="withBase('/textures/item/custom/silent_mob_needle.png')" width="22" alt="生物靜音針" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | [**生物靜音針**](/items/utility-items) | **50** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | 使生物靜音，死亡時掉落歸還 |

> [!TIP]
> 除「能力卡包」外，其餘對實體或盔甲座使用的消耗型道具，在**創造模式**下不會消耗數量。

## 靈魂與能力卡

- **擬人化盔甲座靈魂**：安裝限制、活動範圍、攻擊與貓薄荷暫停規則請參閱 [**擬人化盔甲座靈魂**](/items/humanoid-armor-stand-spirit)。
- **能力卡系統**：商店售出的**能力卡包**（**未綁定**、可轉贈他人）主手右鍵即可抽出 **18 種**生物能力卡之一；完整規則與卡表請參閱 [**能力卡**](/items/mimicry-card)。

<script setup>
import { withBase } from 'vitepress'
</script>
