---
dataVersion: '26.12.17'
---

# 知識指導

「知識指導」是 **system_cat** 的個人獨立問答房間。玩家可點擊主選單「更多」右下角的 <img :src="withBase('/textures/item/menu/root/knowledge.png')" width="18" alt="知識" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **知識** 或輸入 `/knowledge` 進入房間，在內向 `system_cat` 提問或觀看各項機制的現場示範。

<figure style="text-align:center;margin:20px 0;">
  <img :src="withBase('/images/knowledge/system_cat.png')" alt="知識指導房間中的 system_cat" style="max-width:560px;width:100%;border-radius:8px;display:block;margin:0 auto;border:1px solid var(--vp-c-divider);" />
  <figcaption style="margin-top:8px;font-size:0.875rem;color:var(--vp-c-text-2);">知識指導房間中的 system_cat</figcaption>
</figure>

## 進入與離開方式

- **進入房間**：點擊主選單「更多」右下角的 <img :src="withBase('/textures/item/menu/root/knowledge.png')" width="18" alt="知識" style="image-rendering:pixelated;display:inline;vertical-align:middle" /> **知識**，或直接輸入 `/knowledge`。
- **個人獨立房間**：房間內只會有玩家本人，所有示範都不會對玩家造成傷害或影響。
- **離開房間**：走到背後的「**離開**」區域等待倒數完成（倒數時 `system_cat` 會揮手道別，道別的話會浮在牠頭上），或再次輸入 `/knowledge` 離開。

## 提問方式與回答範圍

- **提問方式**：可直接在聊天欄（區域頻道）打字提問，或使用快捷列的**詢問卡**發問。
- **回答範圍**：
  - **會回答**：本台貓域伺服器目前的 Java 版遊戲內容（包含模式、附魔、物品、系統功能、領地與資源取得方式），以及原版 Minecraft 的合成、數值與機制。
  - **不回答**：遊戲以外的事情、以前的版本、還沒推出的更新、其他伺服器與模組。

## 詢問卡

進入房間後，快捷列會多出 **9 張「詢問卡」**，拿著卡片即可免打字向 `system_cat` 提問。

- **使用方式**：拿著卡片按右鍵、拿著卡片對 `system_cat` 按右鍵，或打開背包點擊快捷列上的卡片皆可發問；所有詢問卡共用 **3 秒**冷卻時間。
- **卡片內容**：
  - **第一組（固定常見問題）**：
    1. 前期怎麼玩？
    2. 怎麼賺貓幣？
    3. 空島的資源怎麼取得？
    4. 怎麼得到更多領地？
    5. 怎麼邀請朋友到領地？
    6. 首領試煉怎麼玩？
    7. 附魔突破是什麼？
    8. 你會示範什麼？
    9. 再說一次
  - **後續自動更新**：每次回答完畢後，詢問卡會自動更換為 `system_cat` 建議接著詢問的問題（最多 **9 題**）。
- **使用特性**：透過詢問卡提出的問題**不會出現在聊天欄**；卡片拿在手上時**不會擋住畫面**，也**無法帶出房間**。

## 現場示範

詢問特定主題時，`system_cat` 會在房間內親自演練一遍並邊演邊講解，目前共支援 **24 種**示範主題；直接問「**你會示範什麼**」，牠就會依照類別列出清單供挑選。

| 類別 | 支援示範主題 |
| :--- | :--- |
| **空島與生存** | **[一格空島](/mechanics/land/one-block-island)**、空島的資源怎麼取得、**[綁定領地](/mechanics/land/bind)**、能力卡、**[隨機空島](/mechanics/land/odds)** |
| **附魔** | **[附魔突破](/mechanics/breakthrough)**、礦石熔煉、吸血、冰凍、爆擊可能、損毀救援、巨大化、迷你化、自動修補、超頻、無限耐久 |
| **模式** | 小遊戲場、鐵砧雨、TNT RUN、方塊遊戲、掘落雪地、跳火線、休閒跑酷、首領試煉 |

- **示範控制**：示範進行中，可隨時在聊天欄輸入「**先停**」、「**繼續**」、「**再來一次**」、「**從頭**」或「**不看了**」。
- **語速與重聽**：一般對話若覺得講太快可說「**講慢一點**」，沒聽清楚可說「**再說一次**」。

## 互動細節與機制

- **進房招呼**：進入房間時，`system_cat` 會等畫面載入完成後才打招呼。
- **主動提示**：打完招呼後若一直沒有發問，`system_cat` 會主動提示可以問什麼（最多 **3 句**）；一旦說過話或點過詢問卡便不再提示。
- **連續發問**：連續發問時，`system_cat` 會將正在說的那一句講完就接著回答新的問題，不必等上一個回答全部講完。
- **回覆逾時保護**：若回答一直沒有回來，最多 **60 秒**後便會請玩家再問一次，不會一直等下去。

<script setup>
import { withBase } from 'vitepress'
</script>
