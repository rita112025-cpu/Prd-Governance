# Compass — PRD Governance MVP

以 Next.js 16、TypeScript、Tailwind CSS、Drizzle 與 Zod 建立的 PRD 治理工作台原型。

## 啟動

1. `npm install`
2. `npm run dev`
3. 開啟 `http://localhost:3000`

## 架構原則

- Modular Monolith，功能程式碼集中於 `src/features/governance/`
- Drizzle schema 與 Supabase RLS 草稿保留於根目錄，供後續資料庫階段使用
- 所有 AI 結構化輸出先經 Zod 與商業規則驗證，不直接寫入資料庫
- Gate Engine 採確定性規則，AI 僅提供建議
- `requirement_versions` 保存 JSONB 快照，支援歷程與 diff

## 目前範圍

這版是可互動的前端 MVP，內建示範資料與 Markdown 匯出；尚未接上 Supabase Auth、資料庫及持久化 API。

原始的單檔互動稿保留於 `Prd-Mvp.html`，作為畫面與資料比對基準。
