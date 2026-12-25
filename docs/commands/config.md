---
aside: false
pageClass: commands-page
---

# /config

開啟設定或修改個人偏好。

<div class="cmd-top-toc">
  <div class="cmd-top-toc-title">本頁目錄</div>
  <div class="cmd-top-toc-links">
    <a href="#sec-1">基本資訊</a>
    <a href="#sec-2">指令用法</a>
    <a href="#sec-3">可設定項目一覽</a>
  </div>
</div>

## 基本資訊 {#sec-1}

| 項目 | 內容 |
| :--- | :--- |
| **權限** | 一般玩家 |
| **所屬插件** | `globalconfig` |
| **完整／別名指令** | `/globalconfig:config` |
| **相關頁面** | [**設定**](/mechanics/config) |

## 指令用法 {#sec-2}

| 語法 | 說明 |
| :--- | :--- |
| `/config` | 開啟個人設定選單 |
| `/config <設定鍵> <true\|false\|def>` | 修改指定個人偏好設定（`true` 啟用、`false` 停用、`def` 恢復預設） |

## 可設定項目一覽 {#sec-3}

輸入 `/config <設定鍵> <true|false|def>` 可修改以下 **19 項** 個人偏好設定（`true` 為啟用、`false` 為停用、`def` 為預設）：

| 設定鍵 | 遊戲內顯示名稱 | 可選值 |
| :--- | :--- | :--- |
| `automatic_translation_chat_message` | 自動翻譯聊天訊息 | `true` / `false` / `def` |
| `automatic_translation_sign_text` | 自動翻譯告示牌文字 | `true` / `false` / `def` |
| `discord_product_sale_notification` | Discord 商品售出通知 | `true` / `false` / `def` |
| `ignore_sleeping_notifications` | 忽略正在睡覺通知 | `true` / `false` / `def` |
| `locator_bar` | 經驗值定位條 | `true` / `false` / `def` |
| `logging_sing_dialog` | 登入時顯示簽到對話框 | `true` / `false` / `def` |
| `player_head_display_language` | 玩家頭頂展示語系 | `true` / `false` / `def` |
| `player_head_display_name` | 玩家頭頂展示名稱 | `true` / `false` / `def` |
| `player_head_display_ping` | 玩家頭頂展示延遲 | `true` / `false` / `def` |
| `player_head_display_rank` | 玩家頭頂展示牌位 | `true` / `false` / `def` |
| `preview_chat_message_image` | 預覽聊天訊息圖片 | `true` / `false` / `def` |
| `private_message_sound_notice` | 私人訊息音效通知 | `true` / `false` / `def` |
| `restart_countdown_broadcast` | 重啟倒數廣播訊息 | `true` / `false` / `def` |
| `root_information_row` | 主選單資訊列 | `true` / `false` / `def` |
| `tab_flight_stamina_simplifier` | 簡化 TAB 的領地飛行剩餘時間 | `true` / `false` / `def` |
| `tab_pass_remaining_simplifier` | 簡化 TAB 的月卡剩餘時間 | `true` / `false` / `def` |
| `tab_unfriend_players_simplifier` | 簡化 TAB 的非好友清單 | `true` / `false` / `def` |
| `temporarily_shield_broadcast_notice` | 暫時屏蔽廣播通知 | `true` / `false` / `def` |
| `temporarily_shield_unfriended_message` | 暫時屏蔽非好友訊息 | `true` / `false` / `def` |
