# 卡頓測試

與隊友一同測試換層與大量生物時是否會卡頓。

<div class="mc-mode-guide-gallery">
  <figure class="mc-mode-guide-card">
    <img :src="withBase('/textures/image/mode_guide/lag_test_0.png')" alt="卡頓測試：換層距離測試" />
    <figcaption>兩個起點相距 384 格，試試換層時是否會卡</figcaption>
  </figure>
  <figure class="mc-mode-guide-card">
    <img :src="withBase('/textures/image/mode_guide/lag_test_1.png')" alt="卡頓測試：實體數量感受" />
    <figcaption>從一隻到一群，走動並轉頭感受差異</figcaption>
  </figure>
  <figure class="mc-mode-guide-card">
    <img :src="withBase('/textures/image/mode_guide/lag_test_2.png')" alt="卡頓測試：評分與補報" />
    <figcaption>每段評 1～5 分，1～2 分會停止，斷線可重登補報</figcaption>
  </figure>
</div>

## 玩法

### 選擇場地與測試項目

本模式位於房間模式選單的「**廣場**」分類（也可輸入 `/room mode lag_test`），支援 **1～4 人**組隊進場。房主可先選擇**場地位置**（一般副本分配、靠近原點、遠端角落、固定遠 X 靠近 Z 原點；實際座標以入場後顯示為準）與**測試項目**：

| 測試項目 | 段數與時間 | 說明 |
| :--- | :--- | :--- |
| **快速測試**（預設） | **5 段**（約 1 分鐘） | 每批最多 50 隻，含殘骸與兩次換層 |
| **完整測試** | **14 段**（約 5 分鐘） | 每批最多 50 隻，包含連續換層與反覆生成 |
| **極限測試** | 單批自訂 | 另選實體數量、模型複雜度與生成方式，只跑一批 |

### 移動與評分

入場後依提示移動並轉動視角，每段結束後為順暢度評 **1～5 分**：

- **5 分**：非常順暢
- **4 分**：偶爾掉幀
- **3 分**：明顯卡頓
- **2 分**：嚴重卡頓
- **1 分**：畫面卡死

## 規則

- 測試可能造成畫面停格或遊戲閃退；系統只會記錄本次測試設定、操作間隔、評分及可用的效能數據。
- 評 **1～2 分**時會自動停止測試；測試期間任何隊員都能隨時停止（也可輸入 `/room config lag_test stop` 結束測試）。
- 若中途斷線或閃退，重新登入時可以補報中斷原因（未完成的測試不會自動重開）。
- 場內聊天訊息顯示為與房間訊息相同的**水藍色**。

## 獎勵

測試**沒有獎勵**、**沒有冷卻**，也不會消耗道具。

## 小提示

- 比較不同場地遠近的差異時，請保持相同的裝置、視距與隊伍。

---

相關頁面：[**`/room config`**](/commands/room-config)｜[**模式**](/mechanics/mode/)

<script setup>
import { withBase } from 'vitepress'
</script>
