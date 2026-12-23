---
outline: [2, 3]
---

# 模組 API

> [!WARNING] 草案狀態
> 本文件內容為**草案**。介面與協定尚未發布，定案前都可能修改。

貓域伺服器會把玩家自己原本就看得到的資料（朋友、領地、信標、設定、房間、模式進度等）送到客戶端。`CatrealmGateway` 是接收這些資料的 Fabric 模組，其他模組透過它的 API 讀取，不需要自己處理通道。

- 只適用貓域。貓芽是另一個模組 `CatbudGateway`（套件 `cat.bud.gateway.api`），兩邊的型別不能混用，可以同時安裝。
- 只會送出玩家自己原本就看得到的資料（別人隱身時當作離線）；`EmojiSync` 與 `SpecialSync` 皆透過本模組取得資料（貓草啟動器已內建，自行安裝須一併安裝，缺少時啟動會提示）。
- JAR **沒有混淆**，開發者可直接引用。
- 沒有安裝任何模組的玩家（包含所有基岩版玩家）不會收到資料，遊玩不受影響。
- 資料只能讀。要改變資料（加朋友、改備註、傳送）請讓玩家執行原本的指令。

本系列其他頁面如下：

| 頁面 | 說明 |
| :--- | :--- |
| **[資料型別與模式進度](/api/gateway/types)** | `record`、列舉、模式鍵與 `ModeProgress` 完整欄位。 |
| **[使用範例](/api/gateway/examples)** | 朋友上線提示、領地判斷、模式進度、自訂物品／方塊、查詢生物與觸發指令等 Java 範例。 |
| **[底層通訊協定](/api/gateway/protocol)** | 給不使用 `CatrealmGateway`、需要自行接收封包的開發者。 |

## 加入專案

環境需求：**Minecraft `26.4.1`**、**Java `25`**、**Fabric Loader `0.20.1` 以上**、**Fabric API**。

### 方式一：本地 JAR

把 jar 放進專案的 `libs/`：

```gradle
dependencies {
    implementation files('libs/CatrealmGateway-26.12.2-26.4.1.jar')
}
```

### 方式二：Maven Local

也可以使用 Maven 座標 `cat.realm:CatrealmGateway:26.12.2-26.4.1`：在這個模組的原始碼執行 `./gradlew publishToMavenLocal` 裝進本機的 Maven，再這樣引用。發布的 jar 跟上面的一樣，沒有列任何相依，Minecraft、Fabric Loader、Fabric API 的版本由自己的專案決定。

```gradle
repositories {
    mavenLocal()
}

dependencies {
    implementation 'cat.realm:CatrealmGateway:26.12.2-26.4.1'
}
```

### 宣告相依

在自己的 `fabric.mod.json` 宣告相依：

```json
{
  "depends": {
    "catrealm_gateway": ">=26.12.1"
  }
}
```

> [!CAUTION] 套件使用限制
> 只能使用 `cat.realm.gateway.api` 套件。其他套件（例如 `cat.realm.gateway.internal`）隨時會改，不要引用。

## 快速開始

```java
import cat.realm.gateway.api.CatrealmGateway;
import net.fabricmc.api.ClientModInitializer;

public class ExampleMod implements ClientModInitializer {
    @Override
    public void onInitializeClient() {
        CatrealmGateway gateway = CatrealmGateway.get();

        // 進入貓域、資料收完時
        gateway.onReady(() -> System.out.println("朋友共 " + gateway.friends().all().size() + " 位"));

        // 加了新朋友時（不論是用指令還是選單）
        gateway.friends().onAdded(friend -> System.out.println("新朋友：" + friend.name()));
    }
}
```

## 基本規則

1. 入口是 `CatrealmGateway.get()`，整個遊戲期間都是同一個實例。
2. 讀取前請先考慮「沒有資料」的情況；在沒有連在貓域、還沒收完，或切換伺服器之後，清單與 `Optional` 都會是空的，不會丟例外。
3. 每筆資料都不可變，收到變動時會換成新的物件，請不要長期留著舊的；需要最新資料時重新讀取即可。
4. 讀取操作可以在任何執行緒進行，但監聽器與 `CompletableFuture` 的結果都會在客戶端主執行緒執行，請勿在裡面做會卡住的事。
5. 監聽器只要在模組初始化時登記一次即可，切換伺服器不會取消；不再需要時呼叫回傳的 `Subscription.cancel()` 取消登記。
6. 時間型別一律是 `java.time.Instant`。倒數與經過的時間已經換算成這台電腦的時鐘，會有一點誤差；只差一秒以內時不會呼叫 `onChanged`。
7. 玩家欄位中 `name` 是玩家名稱，`nick` 是暱稱（沒有時是 `null`），基岩版玩家的名稱以 `.` 開頭。分辨玩家請使用 `uuid`，不要用名稱。
8. 資料內含玩家的座標、備註與朋友名單，**請勿在玩家不知情時送到別的地方**。

## 入口 CatrealmGateway

各欄位型別的詳細定義請參閱 **[資料型別與模式進度](/api/gateway/types)**。

| 方法 | 回傳 | 說明 |
| :--- | :--- | :--- |
| `get()` | `CatrealmGateway` | 靜態方法，取得實例 |
| `isReady()` | `boolean` | 正連在貓域，而且自動送來的類別都收完了 |
| `onReady(Runnable)` | `Subscription` | 收完時呼叫，每次進入伺服器一次；登記時已經收完會立刻補一次 |
| `onClosed(Runnable)` | `Subscription` | 離開或切換伺服器、資料清空之後 |
| `friends()` | `ListSection<UUID, Friend>` | 朋友（[`Friend`](/api/gateway/types#friend)） |
| `shields()` | `ListSection<UUID, Shield>` | 自己屏蔽的玩家（[`Shield`](/api/gateway/types#shield)） |
| `lands()` | `ListSection<LandPos, Land>` | 自己的領地（[`LandPos`](/api/gateway/types#landpos)、[`Land`](/api/gateway/types#land)） |
| `landGroups()` | `ListSection<Integer, LandGroup>` | 自己的領地群組，鍵是編號，從 1 開始（[`LandGroup`](/api/gateway/types#landgroup)） |
| `beacons()` | `ListSection<String, Beacon>` | 自己的信標（路標），鍵是名稱（[`Beacon`](/api/gateway/types#beacon)） |
| `configs()` | `ListSection<String, Toggle>` | 個人配置（`/config`，詳見 **[設定](/mechanics/config)**，[`Toggle`](/api/gateway/types#toggle)） |
| `assists()` | `ListSection<String, Toggle>` | 輔助功能（`/buff`，詳見 **[輔助](/mechanics/buff)**，[`Toggle`](/api/gateway/types#toggle)） |
| `room()` | `ValueSection<Room>` | 自己所在的組隊房間（[`Room`](/api/gateway/types#room)） |
| `venue()` | `ValueSection<Venue>` | 自己正在參加的場地與模式進度（[`Venue`](/api/gateway/types#venue)） |
| `items()` | `ListSection<String, CustomItem>` | 自訂物品，**要先 `request()`**（[`CustomItem`](/api/gateway/types#customitem)） |
| `blocks()` | `ListSection<String, CustomBlock>` | 自訂方塊，**要先 `request()`**（[`CustomBlock`](/api/gateway/types#customblock)） |
| `emojis()` | `ListSection<Long, Emoji>` | Discord 表情符號與貼圖，**要先 `request()`**（[`Emoji`](/api/gateway/types#emoji)） |
| `lookMob(UUID)` | `CompletableFuture<Optional<MobLook>>` | 查詢眼前自訂生物的名稱與血量（[`MobLook`](/api/gateway/types#moblook)） |

## 類別與查詢介面

### Section（所有類別共用）

| 方法 | 說明 |
| :--- | :--- |
| `String name()` | 協定裡的類別名稱 |
| `boolean isLoaded()` | 已經收到完整資料 |
| `Subscription onLoaded(Runnable)` | 每次收到完整資料時；登記時已經載入會立刻補一次 |
| `CompletableFuture<Void> request()` | 向伺服器要一次完整資料；30 秒內重複呼叫共用同一次的結果 |

`request()` 可能在下列情況失敗：

| 失敗情況 | 例外 |
| :--- | :--- |
| 沒有連上貓域，或等待途中離開、切換伺服器 | `IllegalStateException` |
| 伺服器沒有提供這個類別 | `UnsupportedOperationException` |
| 10 秒沒有回應 | `TimeoutException` |

### 按需請求的類別（`items`、`blocks`、`emojis`）

- 登入時不會自動送來，要先呼叫一次 `request()`。同一次連線裡內容有變動時，伺服器會自己再送一次完整的資料：清單整個換掉，再呼叫一次 `onLoaded`。這三個類別**不會**呼叫 `onAdded`、`onUpdated`、`onRemoved`，要跟著更新請用 `onLoaded`。
- 切換伺服器後要重新 `request()`（可以在 `onReady` 裡呼叫）。
- 清單很大（幾千個物品）時在背景執行緒解讀，完成後才一次換上，所以 `request()` 完成或 `onLoaded` 被呼叫時資料已經全部可以讀，監聽器照樣在主執行緒。
- 壞掉的一筆（物品或方塊狀態解讀不了、網址不合規範等）只略過那一筆，記一行警告；`CustomItem.variants()` 裡壞的一個只略過那一個。
- 數量上限方面，`items`、`blocks` 各 16,384 筆，`emojis` 8,192 筆（表情符號與貼圖合計），每個物品的款式 64 個；超過的部分略過。

### ListSection（清單）

型別簽章為 `ListSection<K, V>`。

| 方法 | 說明 |
| :--- | :--- |
| `List<V> all()` | 全部，不可修改；順序不保證與選單相同 |
| `Optional<V> find(K)` | 用鍵找一筆 |
| `OptionalInt capacity()` | 容量上限；沒有上限時是空的。朋友、屏蔽、信標有 |
| `Subscription onAdded(Consumer<V>)` | 多了一筆 |
| `Subscription onUpdated(BiConsumer<V, V>)` | 一筆有變動：變動前、變動後 |
| `Subscription onRemoved(Consumer<V>)` | 少了一筆：移除前的資料 |

收到完整資料時只會呼叫 `onLoaded`，不會替每一筆呼叫 `onAdded`。

### ValueSection（單一資料）

型別簽章為 `ValueSection<V>`。

| 方法 | 說明 |
| :--- | :--- |
| `Optional<V> get()` | 目前的資料；沒有時是空的 |
| `Subscription onChanged(BiConsumer<Optional<V>, Optional<V>>)` | 有變動：變動前、變動後；收到完整資料也會呼叫，而且在 `onLoaded` 之前 |

### 查詢眼前自訂生物（`lookMob`）

`lookMob(UUID)` 用於查詢眼前的自訂生物。貓域有些生物在客戶端上是互動實體（`minecraft:interaction`），看不出名稱與血量，用它查。

- 同一個實體半秒內重複呼叫，共用同一次的結果，不會多送。
- 每秒最多送出 40 個查詢；超過的排隊，等到有空檔照呼叫的順序再送。
- 結果是空的 `Optional`：不是自訂生物，或自己看不到它。
`lookMob(UUID)` 查詢可能因下列情況失敗：

| 失敗情況 | 例外 |
| :--- | :--- |
| 沒有連上貓域，或等待途中離開、切換伺服器 | `IllegalStateException` |
| 伺服器沒有提供這項查詢 | `UnsupportedOperationException` |
| 從呼叫時起 5 秒內沒有回應（包含排隊的時間） | `TimeoutException` |
