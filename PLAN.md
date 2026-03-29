# AdBoard.tw — 執行計畫

**專案**：台灣戶外廣告目錄平台
**決策日期**：2026-03-15
**狀態**：MVP 已完成，進入資料收集 + SEO 驗證階段

---

## Phase 0: MVP 建站（已完成）

- [x] Astro 靜態站 + React islands + Tailwind
- [x] Zod schema + 51 tests passing
- [x] 12 筆種子看板資料（台北/新北/台中/高雄）
- [x] 20 個靜態頁面（首頁、列表、4 城市頁、12 詳情頁、費用指南、關於）
- [x] Client-side 篩選（城市 × 類型）
- [x] 詢價表單（React + Formspree）
- [x] 費用計算機（React，4 城市 × 4 類型 × 4 時長）
- [x] Schema.org structured data（WebSite, ItemList, Product）
- [x] 自動 sitemap

---

## Phase 1: 資料收集 + SEO 種子（Month 1，目標：50+ listings）

### Week 1-2: 台北市看板資料收集
- [ ] Google Maps 搜尋「廣告看板」「戶外廣告」標記台北市版位
- [ ] 看板王（k8.housetube.tw）交叉驗證現有 listings
- [ ] K廣告（kad.tw）提取公開版位資訊
- [ ] 目標：30 筆台北市看板資料（含座標、類型、預估價格）
- [ ] 每筆資料需包含：id, name, type, city, district, address, lat/lng

### Week 3-4: 擴展到其他城市 + 部署
- [ ] 新北市 10 筆
- [ ] 台中市 5 筆
- [ ] 高雄市 5 筆
- [ ] 部署到 Cloudflare Pages 或 Netlify
- [ ] 設定 Google Search Console
- [ ] 提交 sitemap
- [ ] 設定 Google Analytics 4

### Month 1 成功指標
- [ ] 50+ listings 上線
- [ ] Google 開始索引（Search Console 確認）
- [ ] 網站可正常訪問

---

## Phase 2: SEO 內容 + 擴量（Month 2，目標：150+ listings, 200 UV/月）

### 內容生產
- [ ] 發布「2026 台灣戶外廣告費用完整指南」（已有框架，擴充為 3,000+ 字）
- [ ] 每個城市寫 1 篇「[城市] 廣告看板出租攻略」
- [ ] 類型指南：「T霸廣告費用與效果分析」「LED電視牆出租完整指南」
- [ ] 比較文：「戶外廣告 vs Google Ads：哪個更適合你？」

### Programmatic SEO
- [ ] 擴展行政區頁面（信義區、大安區、中山區...）
- [ ] 目標：200+ 索引頁面
- [ ] Long-tail 關鍵字頁面：「[地點] 附近廣告看板」

### 地推
- [ ] 聯繫蝦皮/Yahoo 拍賣上的 10 個看板出租者
- [ ] 拜訪 3-5 家台北中型看板公司
- [ ] 提供：免費上架 6 個月，幫他們填資料

### Month 2 成功指標
- [ ] 150+ listings
- [ ] 500+ 索引頁面
- [ ] 200 UV/月（organic traffic）
- [ ] 3 個 target 關鍵字進入 Google 前 20

---

## Phase 3: 驗證 + 首收入（Month 3，目標：10+ leads, 1 付費客戶）

### 轉換驗證
- [ ] 追蹤詢價表單提交數量
- [ ] 手動媒合第一批廣告主 → 看板主
- [ ] 訪談 3-5 個廣告主了解搜尋行為

### 收費測試
- [ ] 向首批看板主提出：Lead fee TWD 2,000-3,000/case
- [ ] 或 Featured Listing TWD 500-1,000/月
- [ ] 記錄付費意願和反饋

### 備案
- [ ] 若 organic leads < 5：啟動 Google Ads 測試（TWD 10,000 預算）
- [ ] 若仍無 conversion：考慮 pivot 到 B2B SaaS

### Month 3 成功指標
- [ ] 300+ listings
- [ ] 500+ UV/月
- [ ] 10+ 廣告主詢價 leads
- [ ] 至少 1 個付費客戶或 letter of intent
- [ ] NPS 質性回饋正面

---

## Phase 4: 規模化（Month 4-6，條件：Phase 3 通過）

### 產品迭代
- [ ] 看板主自助後台（登入、上架、照片上傳、詢價管理）
- [ ] Stripe 付費訂閱整合
- [ ] Leaflet.js 地圖瀏覽頁面
- [ ] 看板主 dashboard（流量、詢價統計）

### 定價實施
| 方案 | 月費（TWD） | 內容 |
|------|------------|------|
| Free | 0 | 基本頁面、1 照片、≤3 詢價/月 |
| Enhanced | 990 | 無限詢價、5 照片、價格公開、SEO 優化 |
| Premium | 2,490 | Enhanced + 精選曝光、流量報表 |

### 內容擴展
- [ ] 案例研究：「XX 品牌如何用 AdBoard 找到完美看板」
- [ ] 業者訪談系列
- [ ] 季度價格報告

---

## 關鍵指標追蹤

| 指標 | Month 1 | Month 2 | Month 3 | Month 6 |
|------|---------|---------|---------|---------|
| Listings | 50 | 150 | 300 | 500+ |
| 索引頁面 | 30+ | 500+ | 800+ | 1,000+ |
| Organic UV/月 | - | 200 | 500 | 2,000 |
| Leads/月 | - | - | 10 | 50 |
| 付費客戶 | 0 | 0 | 1 | 10 |
| MRR (TWD) | 0 | 0 | 990 | 15,000 |

---

## 風險與緩解

| 風險 | 機率 | 緩解策略 |
|------|------|---------|
| SEO 起效太慢 | 中 | 費用計算機先打 backlink + 少量 Google Ads |
| 看板主不願上架 | 中 | 幫他們填資料、免費 6 個月、找代理商背書 |
| 廣告主不透過目錄詢問 | 低中 | 多種接觸方式（表單+LINE+電話）|
| 資料準確性下降 | 中 | 季度人工驗證 + 看板主 claim 更新 |

---

## 技術備註

- **Tech stack**: Astro 6 + React + Tailwind 3 + Vitest + Zod
- **Hosting**: Cloudflare Pages（免費靜態）
- **Forms**: Formspree（免費 50 次/月）
- **Analytics**: GA4
- **資料格式**: JSON（Phase 4 遷移到 Supabase）
- **Tests**: 51 tests（schema 15 + utils 27 + data integrity 9）
