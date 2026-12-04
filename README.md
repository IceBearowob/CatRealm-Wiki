# CatRealm-Wiki

Minecraft 貓域伺服器 (CatRealm) 非官方百科指南，使用 VitePress 建置並以 1:1 像素比例重現遊戲內圖鑑與機制介面。

- **線上百科**：https://icebearowob.github.io/CatRealm-Wiki/

## 收錄內容

- **圖鑑系統（共 7 大分類、842 筆條目）**
  - 生物圖鑑（196 種）：原版生物、貓龍與悠閒釣魚海洋生物
  - 素材圖鑑（153 種）：礦物、染料、鍛造模板與自訂工具
  - 食譜圖鑑（148 種）：原版食物、飲品與烤海洋生物料理
  - 突破圖鑑（46 種）：附魔突破台、17 種精煉板與 28 種附魔石
  - 飾品圖鑑（154 種）：原版裝備與小遊戲場、貓幣抽獎造型
  - 玩偶圖鑑（89 種）：鑽石抽獎生物與系統貓玩偶
  - 空島圖鑑（56 種）：主世界、地獄與終界生態域空島
- **機制說明**
  - 突破機制：附魔突破台互動 UI、規則限制與 28 種特殊附魔數值參數

## 本地開發與驗證

需要 Node.js 20 以上版本：

```bash
npm install      # 安裝依賴
npm run dev      # 啟動本地開發伺服器
npm run check    # 驗證圖鑑資料、頁面版本標記與貼圖資源完整性
npm run build    # 建置靜態網站至 docs/.vitepress/dist
npm run preview  # 本地預覽建置後的靜態網站
```

## 授權

本專案採用 [MIT License](https://opensource.org/licenses/MIT) 授權。
