# 商店

點擊主選單「更多」第二排的 <img :src="withBase('/textures/item/menu/root/shop.png')" width="18" alt="商店" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **商店**，會先進入選擇畫面：左側為每週開標的 **競標**，右側為以貓幣直接購買特殊道具的 **零售**。

## 零售商店（貓幣直購）

於零售介面點擊欲購買的商品、輸入數量並確認付款即可購入，單次可購買 **1 個**至該物品的最大堆疊數；購入的物品會放進背包，背包滿格時會掉落於腳邊。部分模式的場地內無法購買商品。

### 一般特殊道具（15 項）

| 圖示 | 道具名稱 | 單價（貓幣） | 用途與說明 |
| :---: | :--- | :---: | :--- |
| <img :src="withBase('/textures/item/custom/catnip.png')" width="22" alt="貓薄荷" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **貓薄荷** | **1** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | 可食用（不餓時亦可，回 1 點飢餓值、噁心 5 秒、幸運約 39 秒並原地坐下，受傷或蹲下站起）；對野生或自己養的貓右鍵使牠趴下 **40～60 秒**；對擬人化盔甲座右鍵可蹲下／躺平或暫停靈魂 **20 秒**（須有「使用實體」權限）；持有龍哨子時也可讓對應貓龍玩耍 |
| <img :src="withBase('/textures/block/custom/arrow_block__up__off.png')" width="24" alt="箭頭方塊" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **箭頭方塊** | **5** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | 裝飾方塊。放置時依視線決定朝向（往下看朝上、往上看朝下、平視朝面向的反方向）；通上紅石訊號時會發亮 |
| <img :src="withBase('/textures/item/custom/map_uncopyable_ingredient.png')" width="22" alt="地圖不可複製化材料" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **地圖不可複製化材料** | **10** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | 於工作台與已繪製地圖合成（不限格位），使地圖加上「不可複製」標記，此後無法於工作台、製圖台或合成器複製 |
| <img :src="withBase('/textures/item/custom/item_frame_transparent_masking.png')" width="22" alt="物品展示框透明遮罩" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **物品展示框透明遮罩** | **50** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | 對已放入物品的展示框（含發光展示框）右鍵使其透明（須有「使用實體」權限）；無法再轉動展示物，不蹲下右鍵可直接開啟後方容器（依原版與領地權限限制）；打掉物品或展示框時退回遮罩 |
| <img :src="withBase('/textures/item/custom/silent_mob_needle.png')" width="22" alt="生物靜音針" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **生物靜音針** | **50** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | 對生物右鍵使其不再發出聲音（須有「使用實體」權限，不可對玩家或已靜音生物使用）；插上後無法拔除，僅在該生物死亡時掉落歸還 |
| <img :src="withBase('/textures/block/custom/command_proxy__off.png')" width="24" alt="指令代理器" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **指令代理器** | **100** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | 放置前須先於鐵砧改名為欲執行的指令（開頭斜線可有可無）；不蹲下右鍵時會跳出確認視窗，確認後以點擊者自身身分執行（離開方塊 **16 格**以上取消），執行成功會亮一下；挖起保留名稱 |
| <img :src="withBase('/textures/item/custom/armor_stand_arms.png')" width="22" alt="盔甲座手臂" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **盔甲座手臂** | **100** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | 對無手臂的盔甲座右鍵安裝手臂（須有「使用實體」權限，打掉盔甲座會掉落）；是將盔甲座**擬人化**的前置道具 |
| <img :src="withBase('/textures/item/custom/armor_stand_miniaturize.png')" width="22" alt="盔甲座迷你化" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **盔甲座迷你化** | **100** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | 對一般大小的盔甲座右鍵縮小為小盔甲座（須有「使用實體」權限，打掉時掉落）；擬人化後也會維持縮小體型 |
| <img :src="withBase('/textures/block/custom/power_disable_alarm__off.png')" width="24" alt="電源中斷警報器" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **電源中斷警報器** | **100** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | 免接紅石自動閃爍方塊：伺服器排定重啟且倒數剩 **3 分鐘以內**時，每 **0.5 秒**亮暗交替閃爍 |
| <img :src="withBase('/textures/block/custom/power_enable_alarm__off.png')" width="24" alt="電源恢復警報器" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **電源恢復警報器** | **100** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | 免接紅石自動閃爍方塊：伺服器開機超過 **3 分鐘**且無重啟倒數時持續閃爍 |
| <img :src="withBase('/textures/item/custom/humanoid_armor_stand.png')" width="22" alt="盔甲座擬人化" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **盔甲座擬人化** | **200** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | 對已裝手臂的盔甲座右鍵轉換為以自身皮膚呈現的擬人化模型，保留裝備、名稱與迷你體型（須有「使用實體」與「生成實體」權限）；擁有 **15 點生命**，怪物近戰打不傷，被打掉時會掉回所有加裝道具、靈魂與裝備 |
| <img :src="withBase('/textures/block/custom/bat_exile_core__off.png')" width="24" alt="蝙蝠放逐核心" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **蝙蝠放逐核心** | **300** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | 放置後暗約 4 秒、亮約 1 秒輪流循環；亮起時移除 **64 格**內最近一隻**未命名**的蝙蝠（無掉落物與經驗，並拉出粒子線），全維度有效 |
| <img :src="withBase('/textures/block/custom/landmark__off.png')" width="24" alt="地標" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **地標** | **300** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | 放置前可於鐵砧改名作為顯示文字；通上紅石訊號後，**64 格**內玩家可隔牆看到方塊上方 3 格的圖示與水藍色名稱（4 格內不顯示、4～8 格漸顯；挖起保留名稱） |
| <img :src="withBase('/textures/block/custom/enderman_exile_core__off.png')" width="24" alt="終界使者放逐核心" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **終界使者放逐核心** | **500** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | 放置後約每 **5 秒**亮起一次，移除 **64 格**內最近一隻**未命名**的終界使者（無掉落物與經驗，拉出靈魂火焰粒子線）；**終界內不會作用** |
| <img :src="withBase('/textures/item/custom/mimicry_card_draw.png')" width="22" alt="能力卡包" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **能力卡包** | **1,000** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | 抽出 **18 種**生物能力卡之一（詳見下方說明） |

> [!TIP]
> 除「能力卡包」外，其餘對實體或盔甲座使用的消耗型道具，在**創造模式**下不會消耗數量。

### 擬人化盔甲座靈魂（8 種）

對**擬人化盔甲座**右鍵安裝靈魂即可賦予個性並開始活動（須有「使用實體」與「生成實體」權限）。每座僅能裝 **1 個**靈魂（打掉盔甲座可收回並更換）；以安裝處為「家」於 **32 格**內活動，僅會理會生存或冒險模式的玩家。

| 圖示 | 靈魂個性 | 單價（貓幣） | 行為說明 |
| :---: | :--- | :---: | :--- |
| <img :src="withBase('/textures/item/custom/humanoid_armor_stand_spirit_watchful.png')" width="22" alt="擬人化盔甲座靈魂（目視）" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **目視** | **100** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | 站在家中注視附近的玩家 |
| <img :src="withBase('/textures/item/custom/humanoid_armor_stand_spirit_wandering.png')" width="22" alt="擬人化盔甲座靈魂（閒逛）" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **閒逛** | **300** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | 在家的附近四處走動、東張西望 |
| <img :src="withBase('/textures/item/custom/humanoid_armor_stand_spirit_mischievous.png')" width="22" alt="擬人化盔甲座靈魂（調皮）" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **調皮** | **300** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | 繞到未注視它的玩家背後偷襲一下後逃跑，被看到時也會逃開 |
| <img :src="withBase('/textures/item/custom/humanoid_armor_stand_spirit_timid.png')" width="22" alt="擬人化盔甲座靈魂（膽小）" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **膽小** | **300** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | 附近有玩家就會逃跑，被逼到角落時會發抖 |
| <img :src="withBase('/textures/item/custom/humanoid_armor_stand_spirit_enthusiastic.png')" width="22" alt="擬人化盔甲座靈魂（熱情）" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **熱情** | **300** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | 跟隨在最近玩家身邊約 **2 格**處，被注視時會開心地跳躍 |
| <img :src="withBase('/textures/item/custom/humanoid_armor_stand_spirit_grumpy.png')" width="22" alt="擬人化盔甲座靈魂（討厭）" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **討厭** | **300** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | 會故意擋在玩家前進方向前方，遭玩家攻擊時會還手一下 |
| <img :src="withBase('/textures/item/custom/humanoid_armor_stand_spirit_guardian.png')" width="22" alt="擬人化盔甲座靈魂（守衛）" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **守衛** | **700** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | 平常站守家中，會主動攻擊範圍內的敵對生物，被打時也會還手 |
| <img :src="withBase('/textures/item/custom/humanoid_armor_stand_spirit_hostile.png')" width="22" alt="擬人化盔甲座靈魂（敵對）" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | **敵對** | **700** <img :src="withBase('/textures/emoji/currency.png')" width="16" alt="貓幣" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> | 平常站在家中，會主動攻擊範圍內的玩家，被打時也會還手 |

- 攻擊時會使用手上持有的武器，傷害、附魔與耐久消耗皆依武器本身計算；空手攻擊傷害為 **1 點**。對裝有靈魂的擬人化盔甲座使用**貓薄荷**會使其暫停活動 **20 秒**。

### 能力卡包與能力卡

主手持**能力卡包**按右鍵即可直接抽出 **18 種**生物能力卡之一（於背包隔離的新手等場地內無法開啟）：

| 稀有度 | 總機率 | 單張機率 | 包含生物能力卡 |
| :--- | :---: | :---: | :--- |
| **黃色**（9 種） | **95%** | 約 **10.6%** | 烈焰使者、洞穴蜘蛛、苦力怕、遠古深海守衛、深海守衛、岩漿立方怪、蠹魚、史萊姆、蜘蛛 |
| **水藍色**（6 種） | **4%** | 約 **0.67%** | 旋風使者、終界使者、喚魔者、地獄幽靈、界伏蚌、凋零骷髏 |
| **紫色**（3 種） | **1%** | 約 **0.33%** | 終界龍、伏守者、凋零怪 |

- **綁定與使用**：抽出的卡片會**綁定開啟卡包的玩家**，其他人持有無任何效果（已綁定他人的卡包亦僅該玩家可開啟）。僅拿在**主手**有效，多為右鍵施放技能（少數於近戰命中觸發，部分另帶被動效果），沒有使用期限。
- **耐久與修補**：每次發動會進入冷卻並消耗耐久（上限 **1001**，創造模式不扣耐久），耐久不足時無法發動。能力卡以獄髓劍為基底，可在鐵砧用**獄髓錠**修復（每錠回復 **250 點**）或靠**修補**附魔回復；兩張能力卡不可於鐵砧或砂輪合併，且**切勿**將獄髓劍放鐵砧左側、能力卡放右側，否則能力卡會被當作材料消耗。

## 每週競標（暗標）

- **開標時間**：每週一輪，固定於**每週日 20:30** 截標並開標，同時開啟下一輪；每輪開始時及截止前 **10 分鐘**會全服廣播該輪競標物品。
- **品項與預告**：每輪共 **1～9 件**物品，各有得標名額與底價；**第 1、2 件以鑽石出價**，其餘以**貓幣**出價。清單第一列為開放中（或上輪得標結果），下方四列為之後四輪預告；**錯過的品項原則上不會再出現**。
- **暗標出價規則**：
  - 採暗標制，只顯示出價人數與名額，不公開他人出價金額。
  - 出價當下即預扣款項；可加價（僅扣差額），但**不可撤回、不可改低**，亦不可低於底價。
  - 鑽石出價會依序從背包、副手及直接置於背包內的界伏盒／束口袋扣除（僅計算原版鑽石，不足時自動拆解鑽石方塊找零；部分模式場地禁止以鑽石出價）。
- **結算與退款**：截標時依出價金額由高到低錄取對應名額（同額時先出到該金額者優先），得標者依自身出價付款。結果不作全服廣播；**得標物品**與**未得標的全額退款**皆寄送至 **[信件](/mechanics/mail)**（退還的鑽石會換算為鑽石方塊加零頭，數量過多時分多封寄出）。

## 鑽泉、錢包與玩家交易

### <img :src="withBase('/textures/item/menu/root/diamond_pool.png')" width="18" alt="鑽泉" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> 鑽泉

點擊主選單「更多」中的 **鑽泉**，可進入全服共用的鑽石交易池，將 <img :src="withBase('/textures/emoji/diamond.png')" width="16" alt="鑽石" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> 鑽石賣入換取貓幣，或以貓幣買入鑽石／<img :src="withBase('/textures/emoji/diamond_block.png')" width="16" alt="鑽石方塊" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> 鑽石方塊。

- **動態定價**：價格隨池內庫存浮動（有人賣出即下跌、有人買入即上漲），單筆數量越大平均單價越不划算，接近買空或賣空時價格變化越快，但不會歸零。
- **手續費與流程**：每筆交易收取 **3% 手續費**（選單報價已計入）；選擇交易項目與數量後會先顯示實際報價，確認後才成交（若確認前因他人搶先成交導致價格變差，系統會再次詢問）。賣出所得不足 1 貓幣時會提示最低賣出顆數；買入放不下時物品掉在腳下。
- **冷卻時間**：每筆交易完成後須等待 **3 秒**才能進行下一筆。

### <img :src="withBase('/textures/item/menu/root/wallet.png')" width="18" alt="錢包" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> 錢包與貓幣儲值

點擊主選單「更多」中的 **錢包** 可檢視總餘額與其中的付費餘額（花費貓幣時優先扣除付費餘額）以及滿額進度與購買紀錄。

- **購買管道**：
  - **台灣超商（7-11 ibon / 全家 FamiPort）**：限定台灣地區且須結帳系統開放（預設關閉），提供 300／600／2,000／4,000 元對應 3,000／6,000／20,000／40,000 貓幣，須填寫正確電子郵件接收電子發票並於 **24 小時內**付款（兩次建立訂單間隔 **20 秒**）。
  - **Tebex 商店**：不受地區限制，可從官網 `https://catrealm.net` 的「貓幣」→「Tebex」輸入登入過伺服器的 Minecraft ID 進入（Java 版亦可透過暫停選單「伺服器連結...」開啟；基岩版 ID 目前無法自動登入）。
- **儲值滿額好禮**（皆寄送至 **[信件](/mechanics/mail)**）：
  - **累計儲值（不重置）**：累計達 `3,000`、`9,000`、`30,000`、`60,000`、`100,000`、`200,000`、`400,000` 貓幣，依序寄送「貓掌寶箱 I」～「貓掌寶箱 VII」。
  - **月內儲值（每月重置，台北時間）**：當月儲值滿 `6,000`、`20,000` 貓幣各寄一件當月主題家具。
- **免費取得貓幣**：可透過每日**[簽到](/mechanics/sign)**、每日**[任務](/mechanics/task)**、禮品代碼、**[鑽泉](/mechanics/shop#鑽泉)**賣鑽石、**[緊急任務](/mechanics/mode/emergency-task)**、**[小遊戲場](/mechanics/mode/mini-games)**、**[周年快樂](/mechanics/mode/happy-anniversary)**、**[聖誕快樂](/mechanics/mode/merry-christmas)**、**[賽季與牌位](/mechanics/season-rank)**王者獎勵及 Discord 商店販售物品取得。

### 玩家交易注意事項

> [!WARNING]
> 貓域沒有系統性的玩家擺攤商店，且**嚴禁**使用現實金錢／外部貨幣交易、代儲或買賣帳號。

- 玩家間買賣需自行協議交貨與付款（例如透過 **[信件](/mechanics/mail)** 寄送貓幣／附件、持有 **[月卡](/mechanics/pass/)** 於 Discord 以 `/sale` 上架物品，或當面交易），伺服器不負責擔保交易。
- 若使用其他玩家以**指令代理器**製作的付款按鈕，跳出確認視窗時會顯示即將以**你自己的身分**執行的指令；寄出的貓幣無法自動退回，確認前請務必核對收款人與金額。

<script setup>
import { withBase } from 'vitepress'
</script>
