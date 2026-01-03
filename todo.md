
- [x] Update eClass PIA information to highlight Gen functions (Gen Audio, Gen Image, Gen Worksheet, Gen Media Summary, Gen Interactive Material, Gen Infographic, Gen Video Subtitle)
- [x] Add visual connections from eClass PIA to Teacher Pillar tools (green energy beams)
- [x] Move eClass PIA from Manage stage to Create stage in Growth Journey
- [x] Update Create stage to include eClass PIA as a key tool for teachers

- [x] Remove the 7 Gen feature cards, keep only Teaching Creativity and Admin Efficiency boxes

- [x] Redesign About page with three core concepts
- [x] Add eClass PIA for eAdmin and eLearning section
- [x] Add Bring Your Own AI Device vision (Pave@MacStudio, Estha@Mac)
- [x] Add AI-ECMD Journey concept explanation

- [x] Generate visual images for three core concepts on About page
- [x] Add "Learn More" button linking to Growth Journey page in AI-ECMD section

- [x] Update Blueprint page with new UCC AI Blueprint image

- [x] Change ECMD layout from linear to 2x2 grid (EC on top, MD on bottom)

- [x] Create new Government Funding page with two AI grant programs details
- [x] Add alignment points showing how UCC AI Blueprint meets program requirements
- [x] Add link to the new page in Resources section

- [x] Add PDF download links for both funding programs

- [x] Replace Blueprint image with new 3D visualization

- [x] Replace AI-ECMD Journey Framework image on About page with calligraphy style ECMD image

- [x] Add ECMD stage labels to tools on Blueprint page

- [x] Unify all tool card formats to "Function + Powered by Platform" style

- [x] Add AI Vocab Platform link to Resources section on About page

- [x] Add AI Vocab Platform link to Footer Resources section on all pages

- [x] Analyze EDB AI Education article and compare with UCC AI Blueprint
- [x] Create comparison report showing alignment with government policy

- [x] Create Digital Education Policy page with EDB policy highlights
- [x] Add link to Digital Education Policy page in Resources section

- [x] 在數字教育政策頁面添加「展望未來」區塊（包含三大重點：自評循環、教師培訓、AI融入教學設計）
- [x] 在數字教育政策頁面添加「提升學生的數字素養」區塊（包含三大方向：融入課程、多元學習內容、九個學習範疇）

## 教師 AI 應用問卷系統開發

### 階段一：數據庫和權限系統
- [x] 設計並建立問卷相關數據表（surveys, survey_tool_usage, survey_scenarios, survey_challenges, survey_digital_literacy）
- [x] 建立白名單管理表（authorized_teachers）
- [x] 設計權限驗證邏輯（@ucc.edu.hk + Gmail 白名單）

### 階段二：Google OAuth 登入
- [x] 實現 Google OAuth 登入流程（使用現有系統）
- [x] 建立白名單驗證中間件
- [x] 實現登入後權限檢查

### 階段三：問卷填寫介面
- [x] 建立多步驟問卷頁面（7個步驟）
- [x] 實現 ECMD 階段視覺化選擇器
- [ ] 完成步驟 3-7 的表單內容
- [x] 實現進度儲存和草稿功能
- [x] 建立問卷提交 API

### 階段四：管理後台
- [x] 建立白名單管理介面（新增/刪除/批量匯入）
- [ ] 建立問卷編輯器（視覺化編輯問題和選項）（可選功能）
- [ ] 實現問題順序調整功能（可選功能）

### 階段五：數據儀表板
- [x] 建立統計儀表板頁面
- [x] 實現 ECMD 階段分佈圖表（進度條圖）
- [x] 顯示最近回應列表
- [x] 建立數據匯出功能（CSV）

### 階段六：測試與優化
- [x] 測試登入和權限控制
- [x] 測試問卷填寫流程
- [x] 測試管理後台功能
- [x] 優化使用體驗和響應式設計

## 導航欄更新
- [x] 在主導航欄中添加「教師 AI 問卷」連結
- [x] 測試導航功能

## 導航欄修復
- [x] 檢查「教師 AI 問卷」連結是否正確顯示
- [x] 添加移動端漢堡選單
- [x] 確保所有導航項目在手機上可訪問
- [x] 測試響應式導航功能

## 問卷系統 UX 優化
- [x] 添加問卷頁面載入骨架屏
- [x] 實現自動儲存提示（定期顯示「已自動儲存」）
- [x] 建立問卷完成頁面（感謝訊息 + ECMD 徽章）
- [x] 測試所有優化功能

## AILit Framework 22 Competences 展示
- [x] 在 ECMD Journey 頁面創建獨立的 22 項能力框架區塊
- [x] 使用標籤頁切換 E/C/M/D 四階段
- [x] 在 About 頁面添加能力框架摘要卡片（7-5-5-5 分佈）
- [x] 添加連結從 About 跳轉到 ECMD Journey
- [x] 測試所有功能

## 問卷內容更新（根據 PDF）
- [x] 更新步驟 1：科目選項、教學年資選項
- [x] 更新步驟 2：ECMD 各階段檢查項目
- [x] 更新步驟 3：工具使用情況問題和選項
- [x] 測試所有修改

## Digital Education Policy 頁面 - 負責任使用 AI 區塊
- [x] 添加「負責任使用 AI 的五大原則」區塊
- [x] 展示 Google 5 個原則（卡片式設計）
- [x] 添加 UCC 實踐方式說明（工具、教師、學生、評估四層面）
- [x] 測試響應式設計和視覺效果

## 首頁添加政策頁面入口
- [x] 在首頁添加 Digital Education Policy 快速入口
- [x] 設計醒目的視覺元素
- [x] 測試連結和響應式設計

## 改善「負責任使用 AI 的五大原則」區塊設計
- [x] 分析現有設計問題（配色、排版、視覺風格）
- [x] 統一使用 ECMD 四色系統配色
- [x] 應用玻璃擬態設計風格（glass-card）
- [x] 優化卡片排版和視覺層次
- [x] 確保與其他頁面設計一致性
- [x] 測試響應式設計

## 移除 About 頁面的 Resources 區塊
- [x] 找到並刪除 Resources 區塊代碼
- [x] 測試頁面顯示效果
- [ ] 創建 checkpoint
