# 使用範例

> [!WARNING] 草案狀態
> 本文件內容為**草案**。介面與協定尚未發布，定案前都可能修改。

本頁收錄 `CatrealmGateway` 常見整合情境的 Java 範例。入口方法與專案設定請參閱 **[模組 API](/api/gateway/)**，各欄位定義請參閱 **[資料型別與模式進度](/api/gateway/types)**。

## 朋友上線時提示

```java
import cat.realm.gateway.api.CatrealmGateway;
import net.minecraft.client.Minecraft;
import net.minecraft.client.player.LocalPlayer;
import net.minecraft.network.chat.Component;

public final class FriendAlert {
    public static void register() {
        CatrealmGateway.get().friends().onUpdated((before, after) -> {
            LocalPlayer player = Minecraft.getInstance().player;
            if (player != null && !before.online() && after.online()) {
                player.sendOverlayMessage(Component.literal(after.name() + " 上線了"));
            }
        });
    }
}
```

## 判斷自己是不是站在自己的領地裡

```java
import cat.realm.gateway.api.CatrealmGateway;
import cat.realm.gateway.api.Land;
import cat.realm.gateway.api.LandPos;
import net.minecraft.client.Minecraft;
import net.minecraft.client.player.LocalPlayer;

import java.util.Optional;

public final class CurrentLand {
    public static Optional<Land> find() {
        LocalPlayer player = Minecraft.getInstance().player;
        if (player == null) {
            return Optional.empty();
        }
        return CatrealmGateway.get().lands().find(LandPos.of(player.level().dimension(), player.blockPosition()));
    }
}
```

## 顯示模式進度

```java
import cat.realm.gateway.api.CatrealmGateway;
import cat.realm.gateway.api.ModeProgress;
import cat.realm.gateway.api.Venue;

import java.time.Duration;
import java.time.Instant;

public final class ProgressText {
    public static String describe() {
        ModeProgress progress = CatrealmGateway.get().venue().get().map(Venue::progress).orElse(null);
        return switch (progress) {
            case null -> "";
            case ModeProgress.Labyrinth labyrinth -> "第 " + labyrinth.floor() + " 層";
            case ModeProgress.Party party -> "第 " + party.round() + "／" + party.rounds() + " 局 " + left(party.endsAt());
            case ModeProgress.Trial trial -> "掉落率 " + Math.round(trial.dropRate() * 100) + "% " + left(trial.endsAt());
            default -> "";
        };
    }

    private static String left(Instant endsAt) {
        return endsAt == null ? "" : "剩 " + Math.max(0, Duration.between(Instant.now(), endsAt).toSeconds()) + " 秒";
    }
}
```

## 取得自訂物品

```java
import cat.realm.gateway.api.CatrealmGateway;

public final class ItemCount {
    public static void print() {
        CatrealmGateway gateway = CatrealmGateway.get();
        gateway.items().request().whenComplete((done, error) -> {
            if (error != null) {
                System.out.println("拿不到自訂物品：" + error);
            } else {
                System.out.println("自訂物品共 " + gateway.items().all().size() + " 種");
            }
        });
    }
}
```

## 用方塊狀態找自訂方塊、查眼前的生物

```java
import cat.realm.gateway.api.CatrealmGateway;
import cat.realm.gateway.api.CustomBlock;
import cat.realm.gateway.api.CustomItem;
import cat.realm.gateway.api.MobLook;
import net.minecraft.network.chat.Component;
import net.minecraft.world.entity.Entity;
import net.minecraft.world.item.ItemStack;
import net.minecraft.world.level.block.state.BlockState;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.function.Consumer;

public final class CustomLookup {
    private static Map<BlockState, CustomBlock> blocks = Map.of();

    public static void register() {
        CatrealmGateway gateway = CatrealmGateway.get();
        // 每次進入貓域都要重新請求；之後內容有變動時伺服器會自己再送，onLoaded 會再被呼叫
        gateway.onReady(() -> {
            gateway.items().request();
            gateway.blocks().request();
        });
        gateway.blocks().onLoaded(() -> {
            Map<BlockState, CustomBlock> next = new HashMap<>();
            for (CustomBlock block : gateway.blocks().all()) {
                next.putIfAbsent(block.state(), block);
            }
            blocks = next;
        });
        gateway.onClosed(() -> blocks = Map.of());
    }

    /** 客戶端看到的方塊狀態代表哪個自訂方塊。 */
    public static Optional<CustomBlock> block(BlockState state) {
        return Optional.ofNullable(blocks.get(state));
    }

    /** 某個自訂物品，連同只在搜尋裡出現的款式。 */
    public static List<ItemStack> itemWithVariants(String key) {
        return CatrealmGateway.get().items().find(key)
                .map(item -> {
                    List<ItemStack> stacks = new java.util.ArrayList<>(item.variants());
                    stacks.addFirst(item.stack());
                    return stacks;
                })
                .orElse(List.of());
    }

    /** 查眼前的實體；結果在主執行緒。 */
    public static void describe(Entity entity, Consumer<Component> show) {
        CatrealmGateway.get().lookMob(entity.getUUID()).whenComplete((look, error) -> {
            if (error != null || look.isEmpty()) {
                return; // 沒有連上、不支援、逾時，或不是自訂生物
            }
            MobLook mob = look.get();
            Component name = mob.name() != null ? mob.name() : entity.getName();
            show.accept(Component.empty().append(name).append(" " + mob.health() + "／" + mob.maxHealth()));
        });
    }

    /** 自訂物品的數量，沒有請求過時是 0。 */
    public static int itemCount() {
        List<CustomItem> items = CatrealmGateway.get().items().all();
        return items.size();
    }
}
```

## 替玩家開啟指令

```java
import cat.realm.gateway.api.Beacon;
import net.minecraft.client.Minecraft;
import net.minecraft.client.player.LocalPlayer;

public final class BeaconTeleport {
    /** 在玩家按下按鈕時呼叫：等同玩家自己輸入指令，權限、費用與冷卻都照伺服器原本的規則。 */
    public static void go(Beacon beacon) {
        LocalPlayer player = Minecraft.getInstance().player;
        if (player != null) {
            player.connection.sendCommand("beacon go " + beacon.name());
        }
    }
}
```
